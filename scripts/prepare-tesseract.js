"use strict";

// Builds build/tesseract: the smallest Tesseract the installer needs.
//
//   node scripts/prepare-tesseract.js
//
// Source: an installed Tesseract 5 for Windows (UB Mannheim build), found at
// TESSERACT_DIR or C:\Program Files\Tesseract-OCR. Only tesseract.exe and the
// DLLs it loads are copied (about 116 MB instead of 300+; the training tools'
// pango/cairo/icu libraries are left out). Language data comes from ./tessdata
// when present, otherwise from the source listed in LANGUAGES; either way it
// must match the SHA-256 of the files the app was tested with.
//
// The copy is then run with a PATH that holds only Windows itself, so a
// missing DLL fails here and not on someone else's computer.

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const ROOT = path.join(__dirname, "..");
const SOURCE = process.env.TESSERACT_DIR || "C:\\Program Files\\Tesseract-OCR";
const TARGET = path.join(ROOT, "build", "tesseract");
// The language data the app is tested with, and where each file comes from.
const LANGUAGES = {
  swe: {
    url: "https://github.com/tesseract-ocr/tessdata/raw/main/swe.traineddata",
    sha256: "24e2dd15cc0088d211c5f1bd49971e600317f201502deadbc417f0ffd6c9a6f8",
  },
  eng: {
    url: "https://github.com/tesseract-ocr/tessdata_fast/raw/main/eng.traineddata",
    sha256: "7d4322bd2a7749724879683fc3912cb542f19906c83bcc1a52132556427170b2",
  },
  // Fraktur (frk, 4.0.0_best_int), the model tesseract.js uses.
  frk: {
    url: "https://cdn.jsdelivr.net/npm/@tesseract.js-data/frk@1.0.0/4.0.0_best_int/frk.traineddata.gz",
    gzip: true,
    sha256: "7b01cf1d4cb42155411f1a5ed1886142807eb1f333b4578f09c6bc9432b0dddf",
  },
  osd: {
    url: "https://github.com/tesseract-ocr/tessdata_fast/raw/main/osd.traineddata",
    sha256: "9cf5d576fcc47564f11265841e5ca839001e7e6f38ff7f7aacf46d15a96b00ff",
  },
};

// What tesseract.exe loads (measured with a clean PATH).
const DLLS = [
  "libLerc.dll", "libarchive-13.dll", "libb2-1.dll", "libbz2-1.dll", "libcrypto-3-x64.dll",
  "libdeflate.dll", "libexpat-1.dll", "libgcc_s_seh-1.dll", "libgif-7.dll", "libiconv-2.dll",
  "libjbig-0.dll", "libjpeg-8.dll", "libleptonica-6.dll", "liblz4.dll", "liblzma-5.dll",
  "libopenjp2-7.dll", "libpng16-16.dll", "libsharpyuv-0.dll", "libstdc++-6.dll", "libtesseract-5.dll",
  "libtiff-6.dll", "libwebp-7.dll", "libwebpmux-3.dll", "libwinpthread-1.dll", "libzstd.dll", "zlib1.dll",
];

// Libraries only the training tools (text2image and friends) load.
const TRAINING_ONLY = /^lib(pango|cairo|glib|gobject|gio|gmodule|harfbuzz|fontconfig|freetype|icu|pixman|fribidi|graphite|pcre|intl|ffi|thai|datrie|brotli)/i;

function copy(from, to) {
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.copyFileSync(from, to);
}

function sha256(file) {
  return require("crypto").createHash("sha256").update(fs.readFileSync(file)).digest("hex");
}

async function fetchTraineddata(source, dest) {
  console.log(`  downloading ${source.url}`);
  const response = await fetch(source.url, { redirect: "follow" });
  if (!response.ok) throw new Error(`${source.url}: HTTP ${response.status}`);
  let data = Buffer.from(await response.arrayBuffer());
  if (source.gzip) data = require("zlib").gunzipSync(data);
  fs.writeFileSync(dest, data);
}

async function main() {
  const exe = path.join(SOURCE, "tesseract.exe");
  if (!fs.existsSync(exe)) {
    throw new Error(`tesseract.exe not found in ${SOURCE}. Install Tesseract 5 or set TESSERACT_DIR.`);
  }
  fs.rmSync(TARGET, { recursive: true, force: true });
  fs.mkdirSync(path.join(TARGET, "tessdata"), { recursive: true });

  console.log(`Copying Tesseract from ${SOURCE}`);
  copy(exe, path.join(TARGET, "tesseract.exe"));
  const missing = DLLS.filter((dll) => !fs.existsSync(path.join(SOURCE, dll)));
  let dlls = DLLS;
  if (missing.length) {
    // Another Tesseract build: take every DLL except the training tools' libraries.
    // The clean-PATH run below still proves the result loads.
    console.warn(`Not the measured build (missing ${missing.join(", ")}); copying all runtime DLLs instead.`);
    dlls = fs.readdirSync(SOURCE).filter((name) => /\.dll$/i.test(name) && !TRAINING_ONLY.test(name));
  }
  dlls.forEach((dll) => copy(path.join(SOURCE, dll), path.join(TARGET, dll)));

  // Licences travel with the binaries.
  for (const name of ["LICENSE", "AUTHORS", "README.md"]) {
    const from = path.join(SOURCE, "doc", name);
    if (fs.existsSync(from)) copy(from, path.join(TARGET, "doc", name));
  }

  console.log("Language data:");
  for (const [code, source] of Object.entries(LANGUAGES)) {
    const dest = path.join(TARGET, "tessdata", `${code}.traineddata`);
    const local = path.join(ROOT, "tessdata", `${code}.traineddata`);
    if (fs.existsSync(local)) {
      console.log(`  ${code} from ./tessdata`);
      copy(local, dest);
    } else {
      await fetchTraineddata(source, dest);
    }
    if (sha256(dest) !== source.sha256) {
      throw new Error(`${code}.traineddata is not the tested file (SHA-256 differs).`);
    }
  }

  // Run the copy with nothing but Windows on PATH.
  const systemRoot = process.env.SystemRoot || "C:\\Windows";
  const env = { SystemRoot: systemRoot, PATH: `${path.join(systemRoot, "System32")};${systemRoot}` };
  const version = execFileSync(path.join(TARGET, "tesseract.exe"), ["--version"], { env, encoding: "utf8" }).split(/\r?\n/)[0];
  const langs = execFileSync(path.join(TARGET, "tesseract.exe"), ["--list-langs", "--tessdata-dir", path.join(TARGET, "tessdata")], { env, encoding: "utf8" });
  let bytes = 0;
  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).forEach((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else bytes += fs.statSync(full).size;
    });
  walk(TARGET);
  console.log(`OK: ${version}, ${langs.trim().split(/\r?\n/).slice(1).join(" ")}; ${(bytes / 1048576).toFixed(0)} MB in ${TARGET}`);
}

main().catch((error) => {
  console.error(String(error && error.message ? error.message : error));
  process.exit(1);
});
