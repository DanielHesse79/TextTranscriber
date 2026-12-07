#!/usr/bin/env python3
"""Local server for Textgranskning.

Serves the app and lets it use OCR engines installed on this computer:

  * Tesseract (tesseract.exe), with traineddata from ./tessdata or Tesseract's own folder
  * GLM-OCR through Ollama (glm-ocr:latest by default)

Everything stays on this machine: the server only listens on 127.0.0.1 and
forwards images to the local Tesseract program and the local Ollama.

    python server.py                 # http://127.0.0.1:8791
    python server.py --port 8000
    python server.py --tessdata "C:\\path\\to\\tessdata"

Standard library only; no packages to install.
"""

from __future__ import annotations

import argparse
import base64
import csv
import io
import json
import os
import posixpath
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
MAX_BODY = 60 * 1024 * 1024  # a full-page PNG at 600 dpi fits comfortably
DEFAULT_TESSERACT = r"C:\Program Files\Tesseract-OCR\tesseract.exe"
GLM_PROMPT = "Text Recognition:"  # GLM-OCR's own recognition prompt
# Only the app itself is served, never the rest of the folder (.git, .claude, tessdata ...).
PUBLIC_FILES = {"/", "/index.html", "/styles.css", "/app.js", "/page-xml.js"}
PUBLIC_DIRS = ("/fonts/", "/vendor/", "/tests/")


def find_tesseract(explicit: str | None) -> str | None:
    for candidate in (explicit, os.environ.get("TESSERACT_EXE"), DEFAULT_TESSERACT, shutil.which("tesseract")):
        if candidate and Path(candidate).is_file():
            return str(candidate)
    return None


def find_tessdata(explicit: str | None, tesseract: str | None) -> str | None:
    candidates = [explicit, os.environ.get("TESSDATA_PREFIX"), str(ROOT / "tessdata")]
    if tesseract:
        candidates.append(str(Path(tesseract).parent / "tessdata"))
    for candidate in candidates:
        if candidate and Path(candidate).is_dir() and any(Path(candidate).glob("*.traineddata")):
            return str(candidate)
    return None


def decode_image(data_url: str) -> bytes:
    if "," in data_url:
        data_url = data_url.split(",", 1)[1]
    return base64.b64decode(data_url)


class Engines:
    def __init__(self, args: argparse.Namespace) -> None:
        self.tesseract = find_tesseract(args.tesseract)
        self.tessdata = find_tessdata(args.tessdata, self.tesseract)
        self.ollama = args.ollama.rstrip("/")
        self.glm_model = args.glm_model

    # ---------- Tesseract ----------

    def tesseract_languages(self) -> list[str]:
        if not self.tessdata:
            return []
        return sorted(p.stem for p in Path(self.tessdata).glob("*.traineddata") if p.stem != "osd")

    def tesseract_version(self) -> str:
        if not self.tesseract:
            return ""
        try:
            out = subprocess.run([self.tesseract, "--version"], capture_output=True, text=True, timeout=10)
            return (out.stdout or out.stderr).splitlines()[0].strip()
        except (OSError, subprocess.SubprocessError, IndexError):
            return ""

    def run_tesseract(self, image: bytes, lang: str, psm: int) -> dict:
        if not self.tesseract or not self.tessdata:
            raise RuntimeError("Tesseract or its language data was not found.")
        missing = [code for code in lang.split("+") if code not in self.tesseract_languages()]
        if missing:
            raise RuntimeError(f"Missing Tesseract language data: {', '.join(missing)}")
        cmd = [
            self.tesseract, "stdin", "stdout",
            "--tessdata-dir", self.tessdata,
            "-l", lang, "--psm", str(int(psm)),
            "-c", "preserve_interword_spaces=1",
            # Set directly rather than through the "tsv" config file, which only
            # exists in Tesseract's own tessdata/configs folder.
            "-c", "tessedit_create_tsv=1",
        ]
        started = time.time()
        out = subprocess.run(cmd, input=image, capture_output=True, timeout=300)
        if out.returncode != 0:
            raise RuntimeError(out.stderr.decode("utf-8", "replace").strip() or "Tesseract failed.")
        return parse_tsv(out.stdout.decode("utf-8", "replace"), time.time() - started)

    # ---------- GLM-OCR via Ollama ----------

    def ollama_models(self) -> list[str]:
        try:
            with urllib.request.urlopen(f"{self.ollama}/api/tags", timeout=3) as response:
                data = json.load(response)
            return [m.get("name", "") for m in data.get("models", [])]
        except (OSError, urllib.error.URLError, ValueError):
            return []

    def run_glm(self, image: bytes, prompt: str | None) -> dict:
        body = {
            "model": self.glm_model,
            "stream": False,
            "options": {"temperature": 0, "num_ctx": 16384},
            "messages": [{"role": "user", "content": prompt or GLM_PROMPT, "images": [base64.b64encode(image).decode("ascii")]}],
        }
        request = urllib.request.Request(
            f"{self.ollama}/api/chat",
            data=json.dumps(body).encode("utf-8"),
            headers={"Content-Type": "application/json"},
        )
        started = time.time()
        try:
            with urllib.request.urlopen(request, timeout=600) as response:
                data = json.load(response)
        except urllib.error.HTTPError as error:
            raise RuntimeError(f"Ollama: {error.read().decode('utf-8', 'replace')[:300]}") from error
        except urllib.error.URLError as error:
            raise RuntimeError(f"Ollama is not reachable at {self.ollama}.") from error
        text = (data.get("message") or {}).get("content", "")
        return {"text": text, "seconds": round(time.time() - started, 2), "model": self.glm_model}

    def status(self) -> dict:
        models = self.ollama_models()
        return {
            "tesseract": {
                "available": bool(self.tesseract and self.tessdata),
                "path": self.tesseract or "",
                "version": self.tesseract_version(),
                "tessdata": self.tessdata or "",
                "languages": self.tesseract_languages(),
            },
            "glm": {
                "available": self.glm_model in models,
                "model": self.glm_model,
                "ollama": self.ollama,
                "ollamaRunning": bool(models),
            },
        }


def parse_tsv(tsv: str, seconds: float) -> dict:
    """Tesseract TSV to the word/line shape the app already uses (tesseract.js-like)."""
    words: list[dict] = []
    lines: dict[tuple, dict] = {}
    for row in csv.DictReader(io.StringIO(tsv), delimiter="\t", quoting=csv.QUOTE_NONE):
        if row.get("level") != "5":
            continue
        text = row.get("text") or ""
        if not text.strip():
            continue
        left, top = int(row["left"]), int(row["top"])
        width, height = int(row["width"]), int(row["height"])
        conf = max(0.0, float(row.get("conf") or 0))
        bbox = {"x0": left, "y0": top, "x1": left + width, "y1": top + height}
        key = (int(row["block_num"]), int(row["par_num"]), int(row["line_num"]))
        words.append({"text": text, "confidence": conf, "bbox": bbox, "line": key})
        line = lines.setdefault(key, {"words": [], "confs": [], "bbox": dict(bbox)})
        line["words"].append(text)
        line["confs"].append(conf)
        line["bbox"] = {
            "x0": min(line["bbox"]["x0"], bbox["x0"]),
            "y0": min(line["bbox"]["y0"], bbox["y0"]),
            "x1": max(line["bbox"]["x1"], bbox["x1"]),
            "y1": max(line["bbox"]["y1"], bbox["y1"]),
        }
    ordered = [lines[k] for k in sorted(lines)]
    # Line confidence: the mean of its words, so a line's reading can be kept with it.
    out_lines = [
        {
            "text": " ".join(line["words"]),
            "bbox": line["bbox"],
            "confidence": round(sum(line["confs"]) / len(line["confs"]), 2),
        }
        for line in ordered
    ]
    for word in words:
        word.pop("line", None)
    confidence = sum(w["confidence"] for w in words) / len(words) if words else 0
    return {
        "text": "\n".join(line["text"] for line in out_lines),
        "confidence": confidence,
        "words": words,
        "lines": out_lines,
        "seconds": round(seconds, 2),
    }


class Handler(SimpleHTTPRequestHandler):
    engines: Engines
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript",
        ".js": "text/javascript",
        ".wasm": "application/wasm",
        ".woff2": "font/woff2",
    }

    def log_message(self, fmt: str, *args) -> None:  # quieter console: only API calls and errors
        if "/api/" in (self.path or "") or (args and str(args[1])[:1] in "45"):
            super().log_message(fmt, *args)

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_json(self, status: int, payload: dict) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def is_public(self) -> bool:
        path = posixpath.normpath(unquote(urlsplit(self.path).path))
        if self.path.split("?")[0].endswith("/") and path != "/":
            path += "/"
        return path in PUBLIC_FILES or (path.startswith(PUBLIC_DIRS) and ".." not in path)

    def do_GET(self) -> None:
        if self.path.split("?")[0] == "/api/engines":
            self.send_json(200, self.engines.status())
            return
        if not self.is_public():
            self.send_error(404)
            return
        super().do_GET()

    def do_HEAD(self) -> None:
        if not self.is_public():
            self.send_error(404)
            return
        super().do_HEAD()

    def do_POST(self) -> None:
        route = self.path.split("?")[0]
        if route not in ("/api/tesseract", "/api/glm"):
            self.send_json(404, {"error": "Unknown endpoint."})
            return
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > MAX_BODY:
            self.send_json(413, {"error": "Image missing or too large."})
            return
        try:
            payload = json.loads(self.rfile.read(length))
            image = decode_image(str(payload.get("image") or ""))
            if route == "/api/tesseract":
                result = self.engines.run_tesseract(image, str(payload.get("lang") or "swe"), int(payload.get("psm") or 4))
            else:
                result = self.engines.run_glm(image, payload.get("prompt"))
            self.send_json(200, result)
        except Exception as error:  # report any engine failure to the page instead of dropping the request
            self.send_json(500, {"error": str(error)})


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--port", type=int, default=8791)
    parser.add_argument("--tesseract", help=f"path to tesseract.exe (default {DEFAULT_TESSERACT} or PATH)")
    parser.add_argument("--tessdata", help="folder with *.traineddata (default ./tessdata, then Tesseract's own)")
    parser.add_argument("--ollama", default=os.environ.get("OLLAMA_HOST", "http://127.0.0.1:11434"))
    parser.add_argument("--glm-model", default="glm-ocr:latest")
    args = parser.parse_args()
    if not args.ollama.startswith("http"):
        args.ollama = f"http://{args.ollama}"

    engines = Engines(args)
    Handler.engines = engines
    status = engines.status()
    tess, glm = status["tesseract"], status["glm"]
    print(f"Textgranskning: http://127.0.0.1:{args.port}")
    print(f"  Tesseract: {tess['version'] or 'not found'}  languages: {', '.join(tess['languages']) or '-'}  ({tess['tessdata'] or 'no tessdata'})")
    print(f"  GLM-OCR:   {glm['model']} {'ready' if glm['available'] else 'not found'} via {glm['ollama']}")
    server = ThreadingHTTPServer(("127.0.0.1", args.port), partial(Handler, directory=str(ROOT)))
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    sys.exit(main())
