// PAGE XML reader: turns a PAGE XML file (2010, 2013, 2017 or 2019 schema,
// e.g. a Transkribus export) into the app's page -> region -> line model.
//
// Text is taken exactly as written in TextEquiv/Unicode. Nothing is trimmed,
// normalised or recomposed, so long s (ſ), r rotunda (ꝛ) and combining marks
// arrive in the galley as the recognising engine wrote them.
//
// Exposed as window.PageXml (browser) and module.exports (Node, given a DOMParser).
(function (root) {
  "use strict";

  // Public Transkribus models whose ID we can name when the metadata only
  // carries the number. Add entries only for models we have verified.
  const KNOWN_MODELS = {
    546757: "SWE Fraktur v1.9.2",
  };

  function elementChildren(el) {
    return Array.from(el.childNodes || []).filter((node) => node.nodeType === 1);
  }

  function childrenNamed(el, name) {
    return elementChildren(el).filter((node) => node.localName === name);
  }

  function firstChildNamed(el, name) {
    return childrenNamed(el, name)[0] || null;
  }

  function descendantsNamed(el, name) {
    return Array.from(el.getElementsByTagNameNS("*", name));
  }

  function attr(el, name) {
    return el && el.hasAttribute(name) ? el.getAttribute(name) : null;
  }

  // Transkribus writes extra structure in a custom attribute, e.g.
  // custom="readingOrder {index:3;} structure {type:heading;}".
  function parseCustom(value) {
    const out = {};
    if (!value) {
      return out;
    }
    const groupRe = /([A-Za-z_][\w-]*)\s*\{([^}]*)\}/g;
    let group;
    while ((group = groupRe.exec(value))) {
      const fields = {};
      group[2].split(";").forEach((pair) => {
        const at = pair.indexOf(":");
        if (at > 0) {
          fields[pair.slice(0, at).trim()] = pair.slice(at + 1).trim();
        }
      });
      out[group[1]] = fields;
    }
    return out;
  }

  function customIndex(el) {
    const index = parseCustom(attr(el, "custom")).readingOrder?.index;
    const number = Number(index);
    return index !== undefined && Number.isFinite(number) ? number : null;
  }

  // Coords/Baseline: points="x,y x,y ..." (2013+) or <Point x y/> children (2010).
  function readPoints(el) {
    if (!el) {
      return null;
    }
    const raw = attr(el, "points");
    let points = [];
    if (raw !== null) {
      points = raw
        .trim()
        .split(/\s+/)
        .map((pair) => pair.split(",").map(Number))
        .filter((pair) => pair.length === 2 && pair.every(Number.isFinite));
    } else {
      points = childrenNamed(el, "Point")
        .map((p) => [Number(attr(p, "x")), Number(attr(p, "y"))])
        .filter((pair) => pair.every(Number.isFinite));
    }
    if (!points.length) {
      return null;
    }
    return {
      raw: raw !== null ? raw : points.map((p) => p.join(",")).join(" "),
      points,
    };
  }

  function boundsOf(points) {
    if (!points || !points.length) {
      return null;
    }
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    points.forEach(([x, y]) => {
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    });
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  function unionBounds(boxes) {
    const present = boxes.filter(Boolean);
    if (!present.length) {
      return null;
    }
    const corners = [];
    present.forEach((b) => {
      corners.push([b.x, b.y], [b.x + b.w, b.y + b.h]);
    });
    return boundsOf(corners);
  }

  // Pick the line's own TextEquiv (lowest index when there are several).
  function pickTextEquiv(el) {
    const equivs = childrenNamed(el, "TextEquiv");
    if (!equivs.length) {
      return null;
    }
    const ranked = equivs
      .map((eq, order) => ({ eq, order, index: attr(eq, "index") === null ? Infinity : Number(attr(eq, "index")) }))
      .sort((a, b) => a.index - b.index || a.order - b.order);
    return ranked[0].eq;
  }

  function unicodeOf(equiv) {
    const unicode = equiv ? firstChildNamed(equiv, "Unicode") : null;
    return unicode ? unicode.textContent : null;
  }

  function readLineText(lineEl) {
    const equiv = pickTextEquiv(lineEl);
    const text = unicodeOf(equiv);
    if (text !== null) {
      const conf = Number(attr(equiv, "conf"));
      return { text, from: "line", conf: Number.isFinite(conf) ? conf : null };
    }
    // Some exports only fill in word level; join those words with single spaces.
    const words = childrenNamed(lineEl, "Word")
      .map((word) => unicodeOf(pickTextEquiv(word)))
      .filter((value) => value !== null);
    if (words.length) {
      return { text: words.join(" "), from: "words", conf: null };
    }
    return { text: "", from: "none", conf: null };
  }

  function sortByCustomIndex(elements) {
    const indices = elements.map(customIndex);
    if (!indices.every((value) => value !== null)) {
      return elements;
    }
    return elements
      .map((el, order) => ({ el, order, index: indices[order] }))
      .sort((a, b) => a.index - b.index || a.order - b.order)
      .map((item) => item.el);
  }

  // Region IDs in the order given by ReadingOrder (OrderedGroup children are
  // sorted by their index attribute; UnorderedGroup keeps document order).
  function readingOrderRefs(pageEl) {
    const readingOrder = firstChildNamed(pageEl, "ReadingOrder");
    if (!readingOrder) {
      return [];
    }
    const refs = [];
    const walk = (groupEl) => {
      let kids = elementChildren(groupEl);
      if (/^OrderedGroup/.test(groupEl.localName)) {
        kids = kids
          .map((kid, order) => ({ kid, order, index: attr(kid, "index") === null ? Infinity : Number(attr(kid, "index")) }))
          .sort((a, b) => a.index - b.index || a.order - b.order)
          .map((item) => item.kid);
      }
      kids.forEach((kid) => {
        const ref = attr(kid, "regionRef");
        if (ref) {
          refs.push(ref);
        }
        if (/Group/.test(kid.localName)) {
          walk(kid);
        }
      });
    };
    walk(readingOrder);
    return refs;
  }

  function orderRegions(pageEl, regionEls) {
    const byId = new Map();
    regionEls.forEach((el) => {
      const id = attr(el, "id");
      if (id && !byId.has(id)) {
        byId.set(id, el);
      }
    });
    const ordered = [];
    const seen = new Set();
    readingOrderRefs(pageEl).forEach((ref) => {
      const el = byId.get(ref);
      if (el && !seen.has(el)) {
        ordered.push(el);
        seen.add(el);
      }
    });
    if (ordered.length) {
      regionEls.forEach((el) => {
        if (!seen.has(el)) {
          ordered.push(el);
        }
      });
      return { regions: ordered, source: "ReadingOrder" };
    }
    const sorted = sortByCustomIndex(regionEls);
    return { regions: sorted, source: sorted === regionEls ? "document" : "custom" };
  }

  function metadataStrings(metadataEl) {
    if (!metadataEl) {
      return [];
    }
    const strings = [];
    const visit = (el) => {
      Array.from(el.attributes || []).forEach((a) => strings.push(`${a.name}=${a.value}`));
      elementChildren(el).forEach(visit);
      Array.from(el.childNodes || [])
        .filter((node) => node.nodeType === 3 && node.nodeValue.trim())
        .forEach((node) => strings.push(node.nodeValue.trim()));
    };
    visit(metadataEl);
    return strings;
  }

  function describeEngine(rootEl, pageEl) {
    const metadataEl = firstChildNamed(rootEl, "Metadata");
    const creatorEl = metadataEl ? firstChildNamed(metadataEl, "Creator") : null;
    const creator = creatorEl ? creatorEl.textContent.trim() : "";
    const blob = metadataStrings(metadataEl).join("\n");
    const isTranskribus =
      /transkribus/i.test(blob) ||
      Boolean(metadataEl && descendantsNamed(metadataEl, "TranskribusMetadata").length) ||
      Boolean(pageEl && descendantsNamed(pageEl, "TranskribusMetadata").length);

    const idMatch = blob.match(/\b(?:model[_-]?id|htr[_-]?id|modelId|htrId)\s*[=:]\s*"?(\d+)/i);
    const modelId = idMatch ? idMatch[1] : null;
    const nameMatch = blob.match(/\b(?:model[_-]?name|htr[_-]?name|modelName|htrName)\s*[=:]\s*"?([^";\n]+?)"?\s*(?:[;\n]|$)/i);
    const modelName = (modelId && KNOWN_MODELS[modelId]) || (nameMatch ? nameMatch[1].trim() : null);

    let label = "";
    if (isTranskribus) {
      const model = modelName || (modelId ? `model ${modelId}` : "");
      label = model ? `Transkribus · ${model}` : "Transkribus";
    } else if (creator) {
      label = creator.split(/\r?\n/)[0].trim();
    }
    return { label, creator, isTranskribus, modelId, modelName };
  }

  function makeError(code, message) {
    const error = new Error(message);
    error.code = code;
    return error;
  }

  function parse(xmlText, DOMParserImpl) {
    const Parser = DOMParserImpl || (typeof DOMParser !== "undefined" ? DOMParser : null);
    if (!Parser) {
      throw makeError("xml", "No DOMParser available.");
    }
    const doc = new Parser().parseFromString(String(xmlText), "application/xml");
    if (!doc || !doc.documentElement || doc.getElementsByTagName("parsererror").length) {
      throw makeError("xml", "The file is not well-formed XML.");
    }
    const rootEl = doc.documentElement;
    const pageEl = rootEl.localName === "PcGts" ? firstChildNamed(rootEl, "Page") : null;
    if (!pageEl) {
      throw makeError("notPage", "No PcGts/Page element found.");
    }

    const namespace = rootEl.namespaceURI || "";
    const versionMatch = namespace.match(/pagecontent\/(\d{4}-\d{2}-\d{2})/);

    const imageWidth = Number(attr(pageEl, "imageWidth"));
    const imageHeight = Number(attr(pageEl, "imageHeight"));

    const regionEls = descendantsNamed(pageEl, "TextRegion");
    const { regions: orderedRegionEls, source: orderSource } = orderRegions(pageEl, regionEls);

    const counts = { wordsJoined: 0, emptyLines: 0, noCoords: 0 };
    const regions = orderedRegionEls.map((regionEl) => {
      const regionCoords = readPoints(firstChildNamed(regionEl, "Coords"));
      const custom = parseCustom(attr(regionEl, "custom"));
      const lines = sortByCustomIndex(childrenNamed(regionEl, "TextLine")).map((lineEl) => {
        const coords = readPoints(firstChildNamed(lineEl, "Coords"));
        const baseline = readPoints(firstChildNamed(lineEl, "Baseline"));
        const { text, from, conf } = readLineText(lineEl);
        if (from === "words") counts.wordsJoined += 1;
        if (text === "") counts.emptyLines += 1;
        const bbox = boundsOf(coords?.points) || null;
        if (!bbox) counts.noCoords += 1;
        return {
          id: attr(lineEl, "id"),
          text,
          textFrom: from,
          conf,
          coords,
          baseline,
          bbox,
          structureType: parseCustom(attr(lineEl, "custom")).structure?.type || null,
        };
      });
      return {
        id: attr(regionEl, "id"),
        type: attr(regionEl, "type") || custom.structure?.type || null,
        coords: regionCoords,
        bbox: boundsOf(regionCoords?.points) || unionBounds(lines.map((line) => line.bbox)),
        lines,
      };
    });

    const warnings = Object.entries(counts)
      .filter(([, count]) => count > 0)
      .map(([code, count]) => ({ code, count }));

    return {
      version: versionMatch ? versionMatch[1] : null,
      namespace,
      engine: describeEngine(rootEl, pageEl),
      image: {
        filename: attr(pageEl, "imageFilename") || "",
        width: Number.isFinite(imageWidth) && imageWidth > 0 ? imageWidth : null,
        height: Number.isFinite(imageHeight) && imageHeight > 0 ? imageHeight : null,
      },
      readingOrderSource: orderSource,
      regions,
      lineCount: regions.reduce((sum, region) => sum + region.lines.length, 0),
      warnings,
    };
  }

  const api = { parse, parseCustom, KNOWN_MODELS };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.PageXml = api;
  }
})(typeof window !== "undefined" ? window : null);
