// @ts-nocheck

// <define:__MERCURY_DIRECT_EDIT_ELEMENT_CATEGORY_BY_TAG__>
var define_MERCURY_DIRECT_EDIT_ELEMENT_CATEGORY_BY_TAG_default = { a: "Text", abbr: "Text", address: "Text", area: "Div", article: "Div", aside: "Div", audio: "Div", b: "Text", base: "Div", bdi: "Text", bdo: "Text", blockquote: "Text", body: "Div", br: "Div", button: "Div", canvas: "Div", caption: "Text", cite: "Text", code: "Text", col: "Div", colgroup: "Div", data: "Text", datalist: "Div", dd: "Text", del: "Text", details: "Div", dfn: "Text", dialog: "Div", div: "Div", dl: "Div", dt: "Text", em: "Text", embed: "Div", fieldset: "Div", figcaption: "Text", figure: "Div", footer: "Div", form: "Div", h1: "Text", h2: "Text", h3: "Text", h4: "Text", h5: "Text", h6: "Text", head: "Div", header: "Div", hgroup: "Text", hr: "Div", html: "Div", i: "Text", iframe: "Div", img: "Image", input: "Div", ins: "Text", kbd: "Text", label: "Text", legend: "Div", li: "Text", link: "Div", main: "Div", map: "Div", mark: "Text", menu: "Div", meta: "Div", meter: "Div", nav: "Div", noscript: "Div", object: "Div", ol: "Div", optgroup: "Div", option: "Div", output: "Text", p: "Text", picture: "Div", pre: "Text", progress: "Div", q: "Text", rp: "Text", rt: "Text", ruby: "Text", s: "Text", samp: "Text", script: "Div", search: "Div", section: "Div", select: "Text", slot: "Text", small: "Text", source: "Div", span: "Text", strong: "Text", style: "Div", sub: "Text", summary: "Text", sup: "Text", table: "Div", tbody: "Div", td: "Text", template: "Div", textarea: "Text", tfoot: "Div", th: "Text", thead: "Div", time: "Text", title: "Div", tr: "Div", track: "Div", u: "Text", ul: "Div", var: "Text", video: "Video", wbr: "Div", svg: "Svg" };

// <define:__MERCURY_INLINE_PLACEHOLDER_INPUT_TYPES__>
var define_MERCURY_INLINE_PLACEHOLDER_INPUT_TYPES_default = ["text", "search", "url", "tel", "email", "password", "number"];

// packages/bridge/src/mercury-bridge.ts
import { toSvg } from "html-to-image";

// packages/shared/src/commentCursor.ts
var COMMENT_CURSOR_ARROW = "M0 0L0 13.5L3.2 10.6L5.6 16.4L8 15.4L5.7 9.7L9.9 9.7Z";
var COMMENT_CURSOR_SILHOUETTE = "M6.781 19q-.15 0-.293-.06c-.277-.118-.457-.39-.457-.69V15H4.75C2.682 15 1 13.317 1 11.25v-5.5C1 3.683 2.682 2 4.75 2h10.5C17.318 2 19 3.683 19 5.75v5.5c0 2.067-1.682 3.75-3.75 3.75h-4.012l-3.937 3.79c-.142.138-.33.21-.52.21";
var COMMENT_CURSOR_GLYPH = "M6.781 19q-.15 0-.293-.06c-.277-.118-.457-.39-.457-.69V15H4.75C2.682 15 1 13.317 1 11.25v-5.5C1 3.683 2.682 2 4.75 2h10.5C17.318 2 19 3.683 19 5.75v5.5c0 2.067-1.682 3.75-3.75 3.75h-4.012l-3.937 3.79c-.142.138-.33.21-.52.21M4.75 3.5C3.51 3.5 2.5 4.51 2.5 5.75v5.5c0 1.24 1.01 2.25 2.25 2.25h2.031c.414 0 .75.336.75.75v2.237l2.885-2.777c.14-.135.326-.21.52-.21h4.314c1.24 0 2.25-1.01 2.25-2.25v-5.5c0-1.24-1.01-2.25-2.25-2.25zM12.25 10.5h-5.5c-.414 0-.75-.336-.75-.75S6.336 9 6.75 9h5.5c.414 0 .75.336.75.75s-.336.75-.75.75M13.25 7.5h-6.5c-.414 0-.75-.336-.75-.75S6.336 6 6.75 6h6.5c.414 0 .75.336.75.75s-.336.75-.75.75";
var COMMENT_CURSOR_SIZE = 24;
var COMMENT_CURSOR_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${COMMENT_CURSOR_SIZE}" height="${COMMENT_CURSOR_SIZE}" viewBox="0 0 ${COMMENT_CURSOR_SIZE} ${COMMENT_CURSOR_SIZE}"><path d="${COMMENT_CURSOR_ARROW}" fill="#ffffff" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/><path d="${COMMENT_CURSOR_ARROW}" fill="#292929"/><g transform="translate(13,13) scale(0.54)"><path d="${COMMENT_CURSOR_SILHOUETTE}" fill="#ffffff"/><path d="${COMMENT_CURSOR_GLYPH}" fill="#292929"/></g></svg>`
);
var COMMENT_TOOL_CURSOR = `url("data:image/svg+xml,${COMMENT_CURSOR_SVG}") 0 0, default`;

// packages/shared/src/directEditFontPolicy.ts
function isDirectEditFontMetadataFamily(family) {
  return /^[A-Za-z0-9][A-Za-z0-9 .&'+-]{0,99}$/.test(family);
}
function isDirectEditFontWeight(weight, source = "google", hasStylesheetHref = false) {
  return Number.isInteger(weight) && weight >= 100 && weight <= 1e3 && (source === "adobe" || hasStylesheetHref || weight % 100 === 0);
}
function isAllowedFontStylesheetHref(href, allowStagingKits = false) {
  return /^https:\/\/fonts\.googleapis\.com\/css2\?/.test(href) || (allowStagingKits ? /^https:\/\/use(?:-staging)?\.typekit\.net\/[a-z0-9]{7}\.css(?:\?v=\d+)?$/ : /^https:\/\/use\.typekit\.net\/[a-z0-9]{7}\.css(?:\?v=\d+)?$/).test(href);
}

// packages/shared/src/drawAnnotations.ts
var MAX_CAPTURE_RASTER_EDGE = 4096;
var MAX_CAPTURE_RASTER_PIXELS = 16777216;

// packages/shared/src/dynamicControls.ts
var DYNAMIC_CONTROLS_ATTRIBUTE = "data-mercury-controls";
var DYNAMIC_CONTROLS_MAX_LENGTH = 8192;
var DYNAMIC_CONTROL_PREFIX = "--mercury-control-";
var DYNAMIC_CONTROLS_SOURCE_ATTRIBUTE = "data-oid-controls";
var DYNAMIC_FEATURE_LIMIT = 64;
function isDynamicControlBinding(value) {
  return typeof value === "string" && new RegExp("var\\(\\s*" + DYNAMIC_CONTROL_PREFIX, "i").test(value);
}
var object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
var label = (v) => typeof v === "string" && v.trim().length > 0 && v.length <= 80;
var finite = (v) => typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= 1e5;
var fontFamily = (v) => typeof v === "string" && v === v.trim() && /^[a-zA-Z][a-zA-Z0-9 -]{0,63}$/.test(v) && !/^(inherit|initial|unset|revert|revert-layer|default)$/i.test(v);
var token = (v) => typeof v === "string" && v === v.trim() && /^[a-zA-Z0-9#.,% _-]{1,64}$/.test(v);
var TYPE_ALIASES = { slider: "number", select: "choice" };
function parseDynamicControls(raw) {
  if (typeof raw !== "string" || raw.length > DYNAMIC_CONTROLS_MAX_LENGTH) return null;
  try {
    const doc = JSON.parse(raw);
    if (!object(doc) || doc.version !== 1 && doc.version !== 2 || !label(doc.title) || !Array.isArray(doc.controls) || doc.controls.length < 1 || doc.controls.length > 8) return null;
    const ids = /* @__PURE__ */ new Set();
    const properties = /* @__PURE__ */ new Set();
    const controls = [];
    for (const c of doc.controls) {
      if (!object(c) || typeof c.id !== "string" || !/^[a-z][a-z0-9-]{0,39}$/.test(c.id) || !label(c.label) || typeof c.property !== "string" || !/^--mercury-control-[a-z][a-z0-9-]{0,39}$/.test(c.property) || ids.has(c.id) || properties.has(c.property)) return null;
      ids.add(c.id);
      properties.add(c.property);
      const type = TYPE_ALIASES[String(c.type)] ?? c.type;
      const base = { id: c.id, label: c.label, property: c.property };
      if (type === "number") {
        if (!finite(c.min) || !finite(c.max) || !finite(c.step) || c.min >= c.max || c.step <= 0 || c.step > c.max - c.min || Math.abs((c.max - c.min) / c.step - Math.round((c.max - c.min) / c.step)) >= 1e-5 || !["", "px", "s", "ms", "deg", "%"].includes(String(c.unit))) return null;
        controls.push({ ...base, type, min: c.min, max: c.max, step: c.step, unit: c.unit });
      } else if (type === "choice" || type === "font") {
        const valid = type === "font" ? fontFamily : token;
        if (!Array.isArray(c.options) || c.options.length < 2 || c.options.length > 12 || c.options.some((o) => !object(o) || !label(o.label) || !valid(o.value))) return null;
        const options = c.options.map((o) => ({ label: o.label, value: o.value }));
        if (new Set(options.map((o) => type === "font" ? o.value.toLowerCase() : o.value)).size !== options.length) return null;
        controls.push({ ...base, type, options });
      } else if (type === "color" || type === "easing") {
        controls.push({ ...base, type });
      } else return null;
    }
    return { version: doc.version, title: doc.title, controls };
  } catch {
    return null;
  }
}

// packages/shared/src/ephemeralTargetContract.ts
var MERCURY_OID_ANCHOR_RE = /^a_[a-f0-9]{10}_[a-f0-9]{16}_\d+$/;

// packages/shared/src/previewViewer.ts
var PREVIEW_VIEWER = {
  source: "mercury-viewer",
  hello: "hello",
  state: "state",
  // Sent by a published page's share overlay in reply to hello: its baked frame/message ids.
  shareContext: "share-context",
  // Below CloudFront's 8192-byte URL ceiling; reserve space for the outer
  // host, /builder prefix and mercury-preview-share query parameter.
  maxUrlLength: 7500,
  maxTitleLength: 512
};

// packages/types/src/text-segment-source.ts
function isDynamicTextSourceToken(token2) {
  return token2 === "text" || /^element:[a-z][a-z0-9-]*$/.test(token2) || /^expression:[a-f0-9]{12}$/.test(token2);
}
function dynamicTextSourceTargetForSegment(tokens, textSegmentIndex) {
  if (!Number.isInteger(textSegmentIndex) || textSegmentIndex < 0 || !tokens.every(isDynamicTextSourceToken)) return null;
  let currentTextIndex = 0;
  for (let sourceIndex = 0; sourceIndex < tokens.length; sourceIndex += 1) {
    const token2 = tokens[sourceIndex];
    if (!token2 || token2.startsWith("element:")) continue;
    if (currentTextIndex === textSegmentIndex) {
      return {
        token: token2,
        sourceIndex,
        sourceKind: token2 === "text" ? "text" : "expression"
      };
    }
    currentTextIndex += 1;
  }
  return null;
}

// packages/bridge/src/hit-testing/intent-raycaster.ts
var SVG_NAMESPACE_URI = "http://www.w3.org/2000/svg";
var activeHitTestLensFilter = null;
function setHitTestLensFilter(filter) {
  activeHitTestLensFilter = filter;
  invalidateHitTestSpatialCache();
}
function invalidateHitTestSpatialCache() {
  const cache = spatialCache;
  spatialCache = null;
  cache?.detach();
}
var INSPECT_TRAVERSAL_MAX_NODES = 750;
var INSPECT_TRAVERSAL_MAX_DEPTH = 60;
var INSPECT_TRAVERSAL_MAX_MS = 8;
var POINTER_NONE_SCAN_MAX_NODES = 5e3;
var POINTER_NONE_CACHE_TTL_MS = 100;
var CYCLE_POINT_TOLERANCE_PX = 6;
var ATOMIC_ICON_MAX_PX = 48;
var DIAGRAM_INNER_SHAPE_TAGS = /* @__PURE__ */ new Set([
  "g",
  "path",
  "rect",
  "circle",
  "text",
  "ellipse",
  "line",
  "polygon",
  "polyline"
]);
var COVER_SURFACE_TAGS = /* @__PURE__ */ new Set([
  "IMG",
  "VIDEO",
  "PICTURE",
  "CANVAS",
  "SVG"
]);
var COVER_CONTENT_TAGS = /* @__PURE__ */ new Set([
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "P",
  "SPAN",
  "BLOCKQUOTE",
  "FIGCAPTION"
]);
var STRETCHED_LINK_CHILD_TAGS = /* @__PURE__ */ new Set([
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "P",
  "IMG",
  "VIDEO",
  "PICTURE",
  "SVG",
  "SPAN",
  "TIME",
  "FIGCAPTION",
  "CODE",
  "STRONG",
  "EM"
]);
function readElementClassName(node) {
  const raw = node.className;
  if (typeof raw === "string") return raw;
  return typeof node.getAttribute === "function" ? node.getAttribute("class") ?? "" : "";
}
function readComputedStyleSafe(node, pseudoElt) {
  try {
    if (typeof window !== "undefined" && typeof window.getComputedStyle === "function") {
      return window.getComputedStyle(node, pseudoElt ?? void 0);
    }
    if (typeof getComputedStyle === "function") {
      return getComputedStyle(node, pseudoElt ?? void 0);
    }
  } catch {
  }
  return {};
}
function isInteractiveInspectTarget(node) {
  const tagName = node.tagName.toLowerCase();
  if (tagName === "button" || tagName === "a" || tagName === "input" || tagName === "select" || tagName === "textarea" || tagName === "summary") return true;
  const role = typeof node.getAttribute === "function" ? node.getAttribute("role") : null;
  if (role === "button" || role === "link" || role === "menuitem" || role === "option" || role === "tab") return true;
  if (node.tabIndex >= 0 || typeof node.hasAttribute === "function" && node.hasAttribute("onclick")) return true;
  const className = typeof node.className === "string" ? node.className : typeof node.getAttribute === "function" ? node.getAttribute("class") ?? "" : "";
  if (/(?:^|\s)cursor-pointer(?:\s|$)/.test(className) || node.style?.cursor === "pointer") return true;
  try {
    const reactPropsKey = Object.keys(node).find((key) => key.startsWith("__reactProps$"));
    const reactProps = reactPropsKey ? node[reactPropsKey] : null;
    if (reactProps && typeof reactProps === "object") {
      const props = reactProps;
      return typeof props.onClick === "function" || typeof props.onPointerDown === "function" || typeof props.onMouseDown === "function" || typeof props.onKeyDown === "function";
    }
  } catch {
  }
  return false;
}
function findSvgVisualRoot(start) {
  const element = start;
  if (!element || element.nodeType !== 1 || element.namespaceURI !== SVG_NAMESPACE_URI) return null;
  return element.tagName.toLowerCase() === "svg" ? element : element.ownerSVGElement ?? null;
}
function findStampedSvgRoot(start) {
  let svg = findSvgVisualRoot(start);
  while (svg?.ownerSVGElement) svg = svg.ownerSVGElement;
  return svg?.hasAttribute?.("data-oid") ? svg : null;
}
function isAtomicSvgIcon(svgRoot) {
  if (svgRoot.namespaceURI !== SVG_NAMESPACE_URI && svgRoot.tagName.toUpperCase() !== "SVG") return false;
  const className = readElementClassName(svgRoot);
  if (/\blucide(?:-|\b)/i.test(className)) return true;
  if (typeof svgRoot.getAttribute === "function") {
    if (svgRoot.getAttribute("data-slot") === "icon") return true;
    if (svgRoot.getAttribute("data-lucide") !== null) return true;
  }
  if (typeof svgRoot.getBoundingClientRect === "function") {
    const rect = svgRoot.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      return rect.width <= ATOMIC_ICON_MAX_PX && rect.height <= ATOMIC_ICON_MAX_PX;
    }
  }
  return true;
}
function collectDiagramInnerShapes(start, svgRoot, budget) {
  if (typeof svgRoot.getAttribute === "function" && svgRoot.getAttribute("aria-hidden") === "true") {
    return [];
  }
  const shapes = [];
  let current = start;
  while (current && current !== svgRoot && current.namespaceURI === SVG_NAMESPACE_URI) {
    if (current.hasAttribute?.("data-oid") && DIAGRAM_INNER_SHAPE_TAGS.has(current.tagName.toLowerCase()) && isRenderedInspectCandidate(current, budget)) {
      shapes.push(current);
    }
    current = current.parentElement;
  }
  return shapes;
}
function resolveStampedOidOwner(node) {
  let current = node;
  let depth = 0;
  while (current && current !== document.body && current !== document.documentElement && depth < INSPECT_TRAVERSAL_MAX_DEPTH) {
    if (current.hasAttribute?.("data-oid")) return current;
    if (current.namespaceURI === SVG_NAMESPACE_URI) {
      const svgRoot = findStampedSvgRoot(current);
      if (svgRoot) return svgRoot;
    }
    current = current.parentElement;
    depth += 1;
  }
  return null;
}
function createInspectTraversalBudget() {
  return {
    visited: 0,
    deadlineAt: Date.now() + INSPECT_TRAVERSAL_MAX_MS,
    exhausted: false,
    hiddenCache: /* @__PURE__ */ new Map()
  };
}
function consumeInspectTraversalNode(budget, depth) {
  if (budget.exhausted || budget.visited >= INSPECT_TRAVERSAL_MAX_NODES || depth > INSPECT_TRAVERSAL_MAX_DEPTH || Date.now() > budget.deadlineAt) {
    budget.exhausted = true;
    return false;
  }
  budget.visited += 1;
  return true;
}
function isInspectSubtreeHidden(node, budget) {
  if (typeof node.closest === "function" && node.closest("[data-mercury-overlay]")) return true;
  let ownVisibility;
  try {
    ownVisibility = getComputedStyle(node).visibility;
  } catch {
  }
  if (ownVisibility === "hidden" || ownVisibility === "collapse") return true;
  const cached = budget?.hiddenCache.get(node);
  if (cached !== void 0) return cached;
  const visited = [];
  let current = node;
  let depth = 0;
  let hidden = false;
  while (current) {
    const currentCached = budget?.hiddenCache.get(current);
    if (currentCached !== void 0) {
      hidden = currentCached;
      break;
    }
    if (budget && depth > 60) {
      budget.exhausted = true;
      hidden = true;
      break;
    }
    visited.push(current);
    if (typeof activeHitTestLensFilter !== "undefined" && activeHitTestLensFilter?.isPeekHidden(current)) {
      hidden = true;
      break;
    }
    let style = {};
    try {
      style = getComputedStyle(current);
    } catch {
    }
    const opacity = style.opacity !== void 0 ? Number.parseFloat(style.opacity) : 1;
    if (style.display === "none" || Number.isFinite(opacity) && opacity <= 0) {
      hidden = true;
      break;
    }
    current = current.parentElement;
    depth += 1;
  }
  if (budget) {
    for (const visitedNode of visited) budget.hiddenCache.set(visitedNode, hidden);
  }
  return hidden;
}
function isRenderedInspectCandidate(node, budget) {
  if (typeof node.closest === "function" && node.closest("[data-mercury-overlay]")) return false;
  if (typeof node.getBoundingClientRect === "function") {
    const rect = node.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
  }
  return !isInspectSubtreeHidden(node, budget);
}
function safelyContains(container, child) {
  if (container === child) return true;
  if (typeof container.contains === "function") {
    try {
      if (container.contains(child)) return true;
    } catch {
    }
  }
  let current = child.parentElement;
  let depth = 0;
  while (current && depth < INSPECT_TRAVERSAL_MAX_DEPTH) {
    if (current === container) return true;
    current = current.parentElement;
    depth += 1;
  }
  return false;
}
function pointInsideRectList(rects, clientX, clientY) {
  for (let i = 0; i < rects.length; i += 1) {
    const rect = rects[i];
    if (rect.width > 0 && rect.height > 0 && clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
      return true;
    }
  }
  return false;
}
function pointInsideElementRects(node, clientX, clientY) {
  if (typeof node.getClientRects === "function") {
    const rects = Array.from(node.getClientRects());
    if (rects.length > 0) {
      return pointInsideRectList(rects, clientX, clientY);
    }
  }
  if (typeof node.getBoundingClientRect === "function") {
    return pointInsideRectList([node.getBoundingClientRect()], clientX, clientY);
  }
  return true;
}
function demoteTextOverflowTopHit(paintedNodes, clientX, clientY) {
  const top = paintedNodes[0];
  if (!top || typeof document.createRange !== "function" || pointInsideElementRects(top, clientX, clientY)) {
    return paintedNodes;
  }
  const range = document.createRange();
  const textHoldsPoint = Array.from(top.childNodes).some((node) => {
    if (node.nodeType !== 3) return false;
    range.selectNodeContents(node);
    return pointInsideRectList(Array.from(range.getClientRects()), clientX, clientY);
  });
  if (!textHoldsPoint) return paintedNodes;
  const ownerIndex = paintedNodes.findIndex(
    (node, index) => index > 0 && !safelyContains(node, top) && pointInsideElementRects(node, clientX, clientY)
  );
  if (ownerIndex < 0) return paintedNodes;
  return [...paintedNodes.slice(1, ownerIndex + 1), top, ...paintedNodes.slice(ownerIndex + 1)];
}
var spatialCache = null;
var raycastProbeSheet = null;
function isAppMutation(records) {
  return records.some((record) => {
    const target = record.target;
    const el = typeof Element !== "undefined" && target instanceof Element ? target : target?.parentElement ?? null;
    if (!el || el === document.documentElement) return false;
    return typeof el.closest === "function" ? !el.closest("[data-mercury-overlay]") : true;
  });
}
function createSpatialCache(entries, now, bodyPointerEvents) {
  if (typeof window === "undefined" || typeof window.addEventListener !== "function" || typeof MutationObserver !== "function" || !document.documentElement) {
    return null;
  }
  let observer = null;
  let timer;
  const cache = {
    entries,
    expiresAt: now + POINTER_NONE_CACHE_TTL_MS,
    bodyPointerEvents,
    detach: () => {
      window.removeEventListener("scroll", invalidate, true);
      window.removeEventListener("resize", invalidate);
      observer?.disconnect();
      clearTimeout(timer);
    }
  };
  const invalidate = () => {
    if (spatialCache === cache) invalidateHitTestSpatialCache();
  };
  window.addEventListener("scroll", invalidate, true);
  window.addEventListener("resize", invalidate);
  timer = setTimeout(invalidate, Math.max(0, cache.expiresAt - Date.now()));
  try {
    observer = new MutationObserver((records) => {
      if (isAppMutation(records)) invalidate();
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class", "hidden", "data-state"]
    });
  } catch {
    cache.detach();
    return null;
  }
  return cache;
}
function ensureRaycastProbeSheet() {
  const sheets = document.adoptedStyleSheets;
  if (raycastProbeSheet) {
    if (sheets && typeof sheets.includes === "function" && !sheets.includes(raycastProbeSheet)) {
      document.adoptedStyleSheets = [...sheets, raycastProbeSheet];
    }
    return raycastProbeSheet;
  }
  if (typeof CSSStyleSheet !== "function" || !sheets) {
    return null;
  }
  try {
    raycastProbeSheet = new CSSStyleSheet();
    document.adoptedStyleSheets = [...sheets, raycastProbeSheet];
    return raycastProbeSheet;
  } catch {
    raycastProbeSheet = null;
    return null;
  }
}
function getPointerEventsNoneAtPoint(clientX, clientY, budget, bodyLocked) {
  const bodyPointerEvents = document.body?.style?.pointerEvents ?? "";
  const now = Date.now();
  let entries;
  if (spatialCache && spatialCache.expiresAt > now && spatialCache.bodyPointerEvents === bodyPointerEvents) {
    entries = spatialCache.entries;
  } else {
    invalidateHitTestSpatialCache();
    entries = [];
    if (typeof document.querySelectorAll === "function") {
      const sheet = bodyLocked ? ensureRaycastProbeSheet() : null;
      if (sheet) sheet.replaceSync("body { pointer-events: auto !important; }");
      try {
        const allOidNodes = document.querySelectorAll("[data-oid]");
        const limit = Math.min(allOidNodes.length, POINTER_NONE_SCAN_MAX_NODES);
        for (let i = 0; i < limit; i += 1) {
          const el = allOidNodes[i];
          if (!el) continue;
          if (activeHitTestLensFilter?.isClickLocked(el) || activeHitTestLensFilter?.isPeekHidden(el)) continue;
          const style = readComputedStyleSafe(el);
          if (style.pointerEvents !== "none") continue;
          const rects = typeof el.getClientRects === "function" ? Array.from(el.getClientRects()) : typeof el.getBoundingClientRect === "function" ? [el.getBoundingClientRect()] : [];
          const nonZeroRects = rects.filter((r) => r.width > 0 && r.height > 0);
          if (nonZeroRects.length > 0) {
            entries.push({ node: el, rects: nonZeroRects });
          }
        }
      } finally {
        if (sheet) sheet.replaceSync("");
      }
    }
    spatialCache = createSpatialCache(entries, now, bodyPointerEvents);
  }
  const hits = [];
  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i];
    if (pointInsideRectList(entry.rects, clientX, clientY) && !isInspectSubtreeHidden(entry.node, budget)) {
      hits.push(entry.node);
    }
  }
  return hits;
}
function sampleElementsFromPointWithRecovery(clientX, clientY, budget) {
  const recoveredSet = /* @__PURE__ */ new Set();
  if (typeof document.elementsFromPoint !== "function" || !Number.isFinite(clientX) || !Number.isFinite(clientY)) {
    return { paintedNodes: [], recoveredSet };
  }
  const bodyLocked = document.body?.style?.pointerEvents === "none";
  const candidates = getPointerEventsNoneAtPoint(clientX, clientY, budget, bodyLocked);
  for (const node of candidates) recoveredSet.add(node);
  const selectors = [];
  if (bodyLocked) selectors.push("body");
  for (const el of candidates) {
    if (activeHitTestLensFilter?.isClickLocked(el) || activeHitTestLensFilter?.isPeekHidden(el)) continue;
    const oid = el.getAttribute?.("data-oid");
    if (!oid) continue;
    const escaped = CSS.escape(oid);
    selectors.push(
      `[data-oid="${escaped}"]:not([data-mercury-click-locked="true"]):not([data-mercury-peek-hidden="true"]), [data-oid="${escaped}"]:not([data-mercury-click-locked="true"]):not([data-mercury-peek-hidden="true"]) *`
    );
  }
  const sheet = selectors.length > 0 ? ensureRaycastProbeSheet() : null;
  if (!sheet) {
    return { paintedNodes: document.elementsFromPoint(clientX, clientY), recoveredSet };
  }
  try {
    sheet.replaceSync(`${selectors.join(", ")} { pointer-events: auto !important; }`);
    return { paintedNodes: document.elementsFromPoint(clientX, clientY), recoveredSet };
  } finally {
    sheet.replaceSync("");
  }
}
function collectStampedAncestorsFromNode(start, drillDown, budget) {
  const element = start;
  if (!element || element.nodeType !== 1) return [];
  if (isInspectSubtreeHidden(element, budget)) return [];
  const immediateOwner = resolveStampedOidOwner(element);
  if (immediateOwner && activeHitTestLensFilter?.isClickLocked(immediateOwner)) {
    return [];
  }
  const results = [];
  const pushUnique = (target) => {
    if (!activeHitTestLensFilter?.isClickLocked(target) && isRenderedInspectCandidate(target, budget) && !results.includes(target)) {
      results.push(target);
    }
  };
  if (element.namespaceURI === SVG_NAMESPACE_URI) {
    const svgRoot = findStampedSvgRoot(element);
    if (svgRoot) {
      const atomic = isAtomicSvgIcon(svgRoot);
      const innerShapes = !atomic ? collectDiagramInnerShapes(element, svgRoot, budget) : [];
      if (drillDown && innerShapes.length > 0) {
        for (const shape of innerShapes) pushUnique(shape);
        pushUnique(svgRoot);
      } else {
        pushUnique(svgRoot);
        for (const shape of innerShapes) pushUnique(shape);
      }
      let parent = svgRoot.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        if (parent.hasAttribute?.("data-oid")) pushUnique(parent);
        parent = parent.parentElement;
      }
      return results;
    }
  }
  let current = element;
  let depth = 0;
  while (current && current !== document.body && current !== document.documentElement && depth < INSPECT_TRAVERSAL_MAX_DEPTH) {
    if (current.namespaceURI === SVG_NAMESPACE_URI) {
      const svgRoot = findStampedSvgRoot(current);
      if (svgRoot) pushUnique(svgRoot);
    } else if (current.hasAttribute?.("data-oid")) {
      pushUnique(current);
    }
    current = current.parentElement;
    depth += 1;
  }
  return results;
}
function hasDirectNonWhitespaceText(node) {
  if (node.childNodes && node.childNodes.length > 0) {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === 3 && Boolean(child.nodeValue?.trim())) return true;
    }
    return false;
  }
  return (node.childElementCount ?? 0) === 0 && Boolean(node.textContent?.trim());
}
var PAINTED_TEXT_MAX_CHILD_NODES = 16;
var NAMED_STAMPED_HEADING_SELECTOR = ':is(h1, h2, h3, h4, h5, h6, [role="heading"])[data-oid]:is([aria-label]:not([aria-label=""]), [aria-labelledby]:not([aria-labelledby=""]))';
function directTextHoldsPoint(node, clientX, clientY) {
  const range = node.ownerDocument?.createRange?.();
  if (typeof range?.selectNodeContents !== "function" || typeof range.getClientRects !== "function") return false;
  const children = node.childNodes ?? [];
  const limit = Math.min(children.length, PAINTED_TEXT_MAX_CHILD_NODES);
  for (let i = 0; i < limit; i += 1) {
    const child = children[i];
    if (child.nodeType !== 3 || !child.nodeValue?.trim()) continue;
    range.selectNodeContents(child);
    if (pointInsideRectList(Array.from(range.getClientRects()), clientX, clientY)) return true;
  }
  return false;
}
var ZERO_ALPHA_COLOR = /^(?:transparent|rgba?\((?:[^,/()]+,){3}\s*0(?:\.0+)?%?\s*\)|(?:rgba?|color|lab|lch|oklab|oklch)\([^/()]*\/\s*0(?:\.0+)?%?\s*\))$/;
var TEXT_CLIP_ANCESTOR_LIMIT = 24;
function hasUnpaintedTextFill(node, style) {
  const fill = style.webkitTextFillColor || style.color;
  if (!fill || !ZERO_ALPHA_COLOR.test(fill)) return false;
  if (parseFloat(style.webkitTextStrokeWidth ?? "0") !== 0 || (style.textShadow ?? "none") !== "none") return false;
  let current = node;
  for (let depth = 0; current; depth += 1) {
    if (depth > TEXT_CLIP_ANCESTOR_LIMIT) return false;
    const own = depth === 0 ? style : readComputedStyleSafe(current);
    if (`${own.backgroundClip ?? ""} ${own.webkitBackgroundClip ?? ""}`.includes("text")) return false;
    if ((own.textDecorationLine ?? "none") !== "none") return false;
    current = current.parentElement;
  }
  return true;
}
function hasReactEventHandlerProps(node) {
  try {
    const propsKey = Object.keys(node).find((key) => key.startsWith("__reactProps$"));
    const props = propsKey ? node[propsKey] : null;
    if (props && typeof props === "object") {
      return Object.entries(props).some(
        ([name, value]) => name.startsWith("on") && typeof value === "function"
      );
    }
  } catch {
  }
  return false;
}
function hasRenderedChildAtPoint(node, clientX, clientY, budget) {
  if (!node.children || node.children.length === 0) return false;
  for (const child of Array.from(node.children)) {
    if (isRenderedInspectCandidate(child, budget) && pointInsideElementRects(child, clientX, clientY)) {
      return true;
    }
  }
  return false;
}
function hasAccessibleSemantics(node) {
  const attrNames = typeof node.getAttributeNames === "function" ? node.getAttributeNames() : [];
  for (const name of attrNames) {
    if (name === "title" || name === "contenteditable" || name === "tabindex" || name.startsWith("on")) return true;
    if (name === "role") {
      const role = node.getAttribute("role");
      if (role !== "presentation" && role !== "none") return true;
    }
    if (name.startsWith("aria-")) {
      if (name !== "aria-hidden" || node.getAttribute("aria-hidden") !== "true") return true;
    }
  }
  return false;
}
function isSelectableForegroundBadgeOrIcon(node, isAriaHidden) {
  if (isAriaHidden) return false;
  if (node.tagName.toUpperCase() === "IMG") return true;
  if (isInteractiveInspectTarget(node) || hasAccessibleSemantics(node)) {
    return true;
  }
  if (isAtomicSvgIcon(node)) return true;
  if (Boolean(node.textContent?.trim())) return true;
  if (node.tagName.toUpperCase() === "SPAN" && (node.childElementCount ?? 0) === 0 && typeof node.getBoundingClientRect === "function") {
    const rect = node.getBoundingClientRect();
    if (rect.width > 0 && rect.width <= ATOMIC_ICON_MAX_PX && rect.height > 0 && rect.height <= ATOMIC_ICON_MAX_PX) {
      return true;
    }
  }
  return false;
}
function isDecorativeCoverLayer(node, clientX = 0, clientY = 0, budget, wasPointerEventsNone = false) {
  if (isInteractiveInspectTarget(node) || hasReactEventHandlerProps(node) || hasAccessibleSemantics(node)) {
    return false;
  }
  if (node.tagName.toLowerCase() === "svg" && isAtomicSvgIcon(node)) return false;
  const isAriaHidden = typeof node.getAttribute === "function" && node.getAttribute("aria-hidden") === "true";
  if (isAriaHidden && !wasPointerEventsNone && hasDirectNonWhitespaceText(node) && !(typeof node.matches === "function" && node.matches("video, audio, canvas, iframe, object"))) {
    const style2 = readComputedStyleSafe(node);
    const position = style2.position;
    const namedHeading = node.parentElement?.closest?.(NAMED_STAMPED_HEADING_SELECTOR);
    if (position !== "absolute" && position !== "fixed" && // Hidden letters of a named heading defer to the heading, which a click selects as one layer;
    // a child that holds the whole heading text is the wordmark itself and stays editable.
    (!namedHeading || namedHeading.textContent?.trim() === node.textContent?.trim()) && directTextHoldsPoint(node, clientX, clientY) && !hasUnpaintedTextFill(node, style2)) return false;
  }
  if (wasPointerEventsNone || isAriaHidden) {
    return !isSelectableForegroundBadgeOrIcon(node, isAriaHidden);
  }
  const tag = node.tagName.toUpperCase();
  if (tag !== "DIV" && tag !== "SPAN") return false;
  if (hasDirectNonWhitespaceText(node)) return false;
  if ((node.childElementCount ?? 0) > 0 && hasRenderedChildAtPoint(node, clientX, clientY, budget ?? createInspectTraversalBudget())) {
    return false;
  }
  const style = readComputedStyleSafe(node);
  return style.position === "absolute" || style.position === "fixed";
}
function rectIntersectionArea(a, b) {
  const width = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const height = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  return width * height;
}
function isCoverableUnderlyingTarget(cover, underlying, authorDecorative) {
  if (authorDecorative) return true;
  if (safelyContains(underlying, cover)) return false;
  const underlyingTag = underlying.tagName.toUpperCase();
  if (COVER_SURFACE_TAGS.has(underlyingTag)) return true;
  const underlyingStyle = readComputedStyleSafe(underlying);
  if (underlyingStyle.backgroundImage && underlyingStyle.backgroundImage !== "none") return true;
  return COVER_CONTENT_TAGS.has(underlyingTag);
}
function coverOverlapsUnderlying(cover, underlying, authorDecorative) {
  if (typeof cover.getBoundingClientRect !== "function" || typeof underlying.getBoundingClientRect !== "function") {
    return false;
  }
  const coverRect = cover.getBoundingClientRect();
  const targetRect = underlying.getBoundingClientRect();
  const coverArea = coverRect.width * coverRect.height;
  const targetArea = targetRect.width * targetRect.height;
  if (coverArea <= 0 || targetArea <= 0) return false;
  const overlap = rectIntersectionArea(coverRect, targetRect);
  if (overlap <= 0) return false;
  if (authorDecorative) return true;
  if (overlap < targetArea * 0.9) return false;
  if (overlap >= coverArea * 0.9) return true;
  const parent = cover.parentElement;
  if (parent && parent !== document.body && safelyContains(parent, underlying) && typeof parent.getBoundingClientRect === "function") {
    const parentRect = parent.getBoundingClientRect();
    const parentArea = parentRect.width * parentRect.height;
    const parentOverlap = rectIntersectionArea(coverRect, parentRect);
    if (parentArea > 0 && parentOverlap >= parentArea * 0.9 && parentOverlap >= coverArea * 0.9) {
      return true;
    }
  }
  return false;
}
function findStretchedPseudoContainingBlock(node, pseudoPosition) {
  if (pseudoPosition === "fixed") return null;
  let current = node;
  let depth = 0;
  while (current && current !== document.body && current !== document.documentElement && depth < INSPECT_TRAVERSAL_MAX_DEPTH) {
    const position = readComputedStyleSafe(current).position;
    if (position && position !== "static") return current;
    current = current.parentElement;
    depth += 1;
  }
  return null;
}
function readStretchedPseudoPosition(node) {
  const ownRect = typeof node.getBoundingClientRect === "function" ? node.getBoundingClientRect() : null;
  const ownArea = ownRect ? ownRect.width * ownRect.height : 0;
  for (const pseudo of ["::after", "::before"]) {
    const style = readComputedStyleSafe(node, pseudo);
    const content = style.content;
    if (!content || content === "none" || content === "normal") continue;
    if (style.pointerEvents === "none" || style.display === "none" || style.visibility === "hidden") continue;
    if (style.position !== "absolute" && style.position !== "fixed") continue;
    const width = Number.parseFloat(style.width ?? "0");
    const height = Number.parseFloat(style.height ?? "0");
    const pseudoArea = width * height;
    if (width >= 40 && height >= 24 && (ownArea <= 0 || pseudoArea >= ownArea * 0.8)) {
      return style.position;
    }
  }
  return null;
}
function resolveStretchedLinkPassThrough(topNode, stack, clientX, clientY, mode, recoveredSet, budget) {
  const tag = topNode.tagName.toUpperCase();
  if (tag !== "A" && tag !== "BUTTON") return null;
  const pseudoPosition = readStretchedPseudoPosition(topNode);
  if (!pseudoPosition) return null;
  const insideLinkOwnBox = pointInsideElementRects(topNode, clientX, clientY);
  const passThroughScope = insideLinkOwnBox ? topNode : findStretchedPseudoContainingBlock(topNode, pseudoPosition);
  let distinctChild = null;
  for (let i = 1; i < stack.length; i += 1) {
    const candidate = stack[i];
    if (safelyContains(candidate, topNode)) continue;
    if (passThroughScope && !safelyContains(passThroughScope, candidate)) continue;
    if (STRETCHED_LINK_CHILD_TAGS.has(candidate.tagName.toUpperCase()) && pointInsideElementRects(candidate, clientX, clientY) && !isDecorativeCoverLayer(candidate, clientX, clientY, budget, recoveredSet.has(candidate))) {
      distinctChild = candidate;
      break;
    }
  }
  if (!distinctChild) return null;
  const rest = stack.filter((item) => item !== distinctChild && item !== topNode);
  if (mode === "comment") {
    const promoted = resolveStampedOidOwner(topNode) ?? topNode;
    return {
      primaryTarget: topNode,
      oidTarget: promoted,
      hitStack: [topNode, distinctChild, ...rest]
    };
  }
  return {
    primaryTarget: distinctChild,
    oidTarget: resolveStampedOidOwner(distinctChild) ?? distinctChild,
    hitStack: [distinctChild, topNode, ...rest]
  };
}
function isInsideDecorativeCover(stack, index, recoveredSet, clientX, clientY, budget) {
  const node = stack[index];
  for (let j = index + 1; j < stack.length; j += 1) {
    const host = stack[j];
    if (!safelyContains(host, node) || host.getAttribute?.("aria-hidden") !== "true") continue;
    const position = readComputedStyleSafe(host).position;
    if (position !== "absolute" && position !== "fixed") return false;
    const underlying = stack.slice(j + 1).find(
      (candidate) => !safelyContains(host, candidate) && !safelyContains(candidate, host)
    );
    if (!underlying) return false;
    return isDecorativeCoverLayer(host, clientX, clientY, budget, recoveredSet.has(host)) && coverOverlapsUnderlying(host, underlying, true);
  }
  return false;
}
var UNTAGGED_CONTENT_SELECTOR = "img, picture, video, canvas, iframe, input, textarea, select, button, a[href]";
function findUntaggedContentLeaf(rawTop, owner, budget) {
  const node = rawTop;
  if (!node || node.nodeType !== 1 || node === owner || node.hasAttribute?.("data-oid")) return null;
  if (node.namespaceURI === SVG_NAMESPACE_URI) return null;
  if (resolveStampedOidOwner(node) !== owner || !isRenderedInspectCandidate(node, budget)) return null;
  const isContent = hasDirectNonWhitespaceText(node) || typeof node.matches === "function" && node.matches(UNTAGGED_CONTENT_SELECTOR);
  return isContent ? node : null;
}
function promoteCommentOidTarget(start) {
  const svgRoot = findStampedSvgRoot(start);
  if (svgRoot) return svgRoot;
  let current = start;
  let nearest = start.hasAttribute?.("data-oid") ? start : null;
  let depth = 0;
  while (current && current !== document.body && current !== document.documentElement && depth < INSPECT_TRAVERSAL_MAX_DEPTH) {
    if (current.hasAttribute?.("data-oid") && !activeHitTestLensFilter?.isClickLocked(current)) {
      if (!nearest) nearest = current;
      if (isInteractiveInspectTarget(current)) return current;
    }
    current = current.parentElement;
    depth += 1;
  }
  return nearest ?? start;
}
function resolveHitStackAtPoint(clientX, clientY, mode = "inspect", options = {}) {
  const drillDown = options.drillDown === true;
  const rawStart = options.startTarget ?? null;
  const startTarget = rawStart && rawStart.nodeType === 3 ? rawStart.parentElement : rawStart;
  const budget = createInspectTraversalBudget();
  const sample = sampleElementsFromPointWithRecovery(clientX, clientY, budget);
  const { recoveredSet } = sample;
  const paintedNodes = demoteTextOverflowTopHit(sample.paintedNodes, clientX, clientY);
  const hasPaintedNodes = paintedNodes.length > 0;
  const startEl = startTarget;
  const isSyntheticClick = !drillDown && options.isTrusted === false && startEl?.nodeType === 1;
  const syntheticTarget = isSyntheticClick && startEl && !activeHitTestLensFilter?.isClickLocked(startEl) && !isInspectSubtreeHidden(startEl, budget) ? collectStampedAncestorsFromNode(startEl, false, budget)[0] ?? (startEl.hasAttribute?.("data-oid") ? startEl : null) : null;
  if (syntheticTarget) {
    const normalized = syntheticTarget;
    const oidOwner = resolveStampedOidOwner(normalized) ?? normalized;
    return {
      primaryTarget: normalized,
      oidTarget: mode === "comment" ? promoteCommentOidTarget(oidOwner) : oidOwner,
      hitStack: [normalized]
    };
  }
  const orderedInputs = [];
  if (startTarget && (!hasPaintedNodes || safelyContains(paintedNodes[0], startTarget))) {
    orderedInputs.push(startTarget);
  }
  for (const painted of paintedNodes) {
    if (!orderedInputs.includes(painted)) orderedInputs.push(painted);
  }
  if (startTarget && !orderedInputs.includes(startTarget)) {
    orderedInputs.push(startTarget);
  }
  const stack = [];
  const ancestorsByNode = /* @__PURE__ */ new Map();
  const ancestorsFor = (rawNode) => {
    const cached = ancestorsByNode.get(rawNode);
    if (cached) return cached;
    const computed = collectStampedAncestorsFromNode(rawNode, drillDown, budget);
    ancestorsByNode.set(rawNode, computed);
    return computed;
  };
  for (const input of orderedInputs) {
    const nearest = ancestorsFor(input)[0];
    if (nearest && !stack.includes(nearest)) {
      stack.push(nearest);
    }
  }
  for (const input of orderedInputs) {
    const ancestors = ancestorsFor(input);
    for (let i = 1; i < ancestors.length; i += 1) {
      const candidate = ancestors[i];
      if (!stack.includes(candidate)) {
        if (!hasPaintedNodes || pointInsideElementRects(candidate, clientX, clientY)) {
          stack.push(candidate);
        }
      }
    }
  }
  if (stack.length === 0) {
    return { primaryTarget: null, oidTarget: null, hitStack: [] };
  }
  let primaryIndex = 0;
  while (primaryIndex + 1 < stack.length) {
    if (isInsideDecorativeCover(stack, primaryIndex, recoveredSet, clientX, clientY, budget)) {
      primaryIndex += 1;
      continue;
    }
    const cover = stack[primaryIndex];
    const underlying = stack[primaryIndex + 1];
    const wasPointerNone = recoveredSet.has(cover);
    const authorDecorative = wasPointerNone || cover.getAttribute?.("aria-hidden") === "true";
    if (mode === "comment" && !authorDecorative) break;
    if (!isDecorativeCoverLayer(cover, clientX, clientY, budget, wasPointerNone) || !isCoverableUnderlyingTarget(cover, underlying, authorDecorative) || !coverOverlapsUnderlying(cover, underlying, authorDecorative)) {
      break;
    }
    primaryIndex += 1;
  }
  const covers = stack.slice(0, primaryIndex);
  const uncovered = stack.slice(primaryIndex);
  const stretched = resolveStretchedLinkPassThrough(
    uncovered[0],
    uncovered,
    clientX,
    clientY,
    mode,
    recoveredSet,
    budget
  );
  if (stretched) {
    return {
      ...stretched,
      hitStack: [stretched.hitStack[0], ...covers, ...stretched.hitStack.slice(1)]
    };
  }
  if (primaryIndex > 0) {
    const selectedAfterCover = stack[primaryIndex];
    const hitStack2 = [
      selectedAfterCover,
      ...stack.slice(0, primaryIndex),
      ...stack.slice(primaryIndex + 1)
    ];
    const baseOidOwner2 = resolveStampedOidOwner(selectedAfterCover) ?? selectedAfterCover;
    const oidTarget2 = mode === "comment" ? promoteCommentOidTarget(baseOidOwner2) : baseOidOwner2;
    return { primaryTarget: selectedAfterCover, oidTarget: oidTarget2, hitStack: hitStack2 };
  }
  const untaggedLeaf = mode === "inspect" ? findUntaggedContentLeaf(orderedInputs[0], stack[0], budget) : null;
  if (untaggedLeaf && drillDown) {
    return { primaryTarget: untaggedLeaf, oidTarget: stack[0], hitStack: [untaggedLeaf, ...stack] };
  }
  if (mode === "inspect" && drillDown && stack.length > 1) {
    const top = stack[0];
    let best = top;
    for (let i = 1; i < stack.length; i += 1) {
      const candidate = stack[i];
      const candPointerNone = recoveredSet.has(candidate);
      if (safelyContains(best, candidate) && !isDecorativeCoverLayer(candidate, clientX, clientY, budget, candPointerNone)) {
        best = candidate;
      }
    }
    if (best !== top) {
      const hitStack2 = [best, ...stack.filter((item) => item !== best)];
      const oidTarget2 = resolveStampedOidOwner(best) ?? best;
      return { primaryTarget: best, oidTarget: oidTarget2, hitStack: hitStack2 };
    }
  }
  const primaryTarget = stack[0];
  const baseOidOwner = resolveStampedOidOwner(primaryTarget) ?? primaryTarget;
  const oidTarget = mode === "comment" ? promoteCommentOidTarget(baseOidOwner) : baseOidOwner;
  const orderedStack = oidTarget !== primaryTarget && stack.includes(oidTarget) ? [oidTarget, ...stack.filter((item) => item !== oidTarget)] : stack;
  const hitStack = untaggedLeaf ? [orderedStack[0], untaggedLeaf, ...orderedStack.slice(1)] : orderedStack;
  return { primaryTarget, oidTarget, hitStack };
}
var activeCycleSession = null;
var latestHitStackCount = null;
function countOverlappingLayers(target, hitStack) {
  const overlapping = hitStack.filter(
    (layer) => layer !== target && !safelyContains(layer, target) && !safelyContains(target, layer)
  );
  return overlapping.length + 1;
}
function recordTargetHitStackCount(target, hitStack) {
  latestHitStackCount = target ? { target, count: countOverlappingLayers(target, hitStack) } : null;
}
function getTargetHitStackCount(target) {
  return target && latestHitStackCount?.target === target ? latestHitStackCount.count : 0;
}
function resetHitStackCycle() {
  activeCycleSession = null;
}
function cycleHitStackAtPoint(clientX, clientY, currentSelected, reverse = false) {
  const hitStack = resolveHitStackAtPoint(clientX, clientY, "inspect").hitStack;
  if (hitStack.length === 0) {
    activeCycleSession = null;
    return null;
  }
  const withinPoint = Boolean(
    activeCycleSession && Math.hypot(clientX - activeCycleSession.x, clientY - activeCycleSession.y) <= CYCLE_POINT_TOLERANCE_PX
  );
  const lastTarget = withinPoint ? activeCycleSession?.lastTarget ?? null : null;
  const selectedIdx = currentSelected ? hitStack.indexOf(currentSelected) : -1;
  const anchor = selectedIdx >= 0 ? currentSelected : lastTarget && hitStack.includes(lastTarget) ? lastTarget : null;
  const established = anchor !== null && anchor === lastTarget;
  const top = hitStack[0];
  const overrideIdx = !reverse && !established && currentSelected !== null && selectedIdx > 0 && safelyContains(currentSelected, top) ? hitStack.findIndex((layer) => !safelyContains(layer, top) && !safelyContains(top, layer)) : -1;
  const anchorIdx = anchor ? hitStack.indexOf(anchor) : -1;
  const nextIndex = reverse ? (anchorIdx > 0 ? anchorIdx : hitStack.length) - 1 : overrideIdx >= 0 ? overrideIdx : anchorIdx >= 0 ? (anchorIdx + 1) % hitStack.length : hitStack.length > 1 ? 1 : 0;
  const target = hitStack[nextIndex] ?? null;
  activeCycleSession = {
    x: clientX,
    y: clientY,
    lastTarget: target
  };
  if (target) recordTargetHitStackCount(target, hitStack);
  return target;
}

// packages/bridge/src/session-lens/editor-lens-state.ts
var EDITOR_LENS_PEEK_ATTR = "data-mercury-peek-hidden";
var EDITOR_LENS_LOCK_ATTR = "data-mercury-click-locked";
var EDITOR_LENS_CSS = [
  'html[data-mercury-inspect-mode="true"] [' + EDITOR_LENS_PEEK_ATTR + '="true"] {',
  "  visibility: hidden !important;",
  "  pointer-events: none !important;",
  "}",
  // A descendant with its own `visibility: visible` would otherwise paint again.
  'html[data-mercury-inspect-mode="true"] [' + EDITOR_LENS_PEEK_ATTR + '="true"] * {',
  "  visibility: hidden !important;",
  "}",
  'html[data-mercury-inspect-mode="true"] [' + EDITOR_LENS_LOCK_ATTR + '="true"] {',
  "  pointer-events: none !important;",
  "}"
].join("\n");
var peekTargetKeys = /* @__PURE__ */ new Set();
var lockTargetKeys = /* @__PURE__ */ new Set();
var peekHiddenNodes = /* @__PURE__ */ new WeakSet();
var clickLockedNodes = /* @__PURE__ */ new WeakSet();
var markedNodes = /* @__PURE__ */ new Set();
var liveHiddenCount = 0;
var liveLockedCount = 0;
var lensInspectActive = false;
var editorLensSheet = null;
var editorLensStyleEl = null;
function formatLensKey(oid, instanceIndex) {
  return oid + ":" + String(instanceIndex);
}
function parseLensKey(key) {
  const sep = key.lastIndexOf(":");
  if (sep <= 0) return null;
  const oid = key.slice(0, sep);
  const instanceIndex = Number.parseInt(key.slice(sep + 1), 10);
  if (!oid || !Number.isInteger(instanceIndex) || instanceIndex < 0) return null;
  return { oid, instanceIndex };
}
function ensureEditorLensStyles() {
  if (typeof document === "undefined") return;
  const sheets = document.adoptedStyleSheets;
  if (editorLensSheet) {
    if (sheets && typeof sheets.includes === "function" && !sheets.includes(editorLensSheet)) {
      document.adoptedStyleSheets = [...sheets, editorLensSheet];
    }
    return;
  }
  if (typeof CSSStyleSheet === "function" && sheets) {
    try {
      editorLensSheet = new CSSStyleSheet();
      editorLensSheet.replaceSync(EDITOR_LENS_CSS);
      document.adoptedStyleSheets = [...sheets, editorLensSheet];
      return;
    } catch {
      editorLensSheet = null;
    }
  }
  if (!editorLensStyleEl && typeof document.createElement === "function" && document.head) {
    try {
      const el = document.createElement("style");
      el.setAttribute("data-mercury-overlay", "editor-lens-style");
      el.textContent = EDITOR_LENS_CSS;
      document.head.appendChild(el);
      editorLensStyleEl = el;
    } catch {
    }
  }
}
function clearMarkedAttributes() {
  for (const node of markedNodes) {
    try {
      node.removeAttribute?.(EDITOR_LENS_PEEK_ATTR);
      node.removeAttribute?.(EDITOR_LENS_LOCK_ATTR);
    } catch {
    }
  }
  markedNodes.clear();
}
function isElementPeekHidden(node) {
  if (!lensInspectActive) return false;
  if (peekHiddenNodes.has(node)) return true;
  return typeof node.getAttribute === "function" && node.getAttribute(EDITOR_LENS_PEEK_ATTR) === "true";
}
function isElementInPeekHiddenSubtree(node) {
  for (let cur = node; cur; cur = cur.parentElement) {
    if (isElementPeekHidden(cur)) return true;
  }
  return false;
}
function isElementClickLocked(node) {
  if (!lensInspectActive) return false;
  if (clickLockedNodes.has(node)) return true;
  return typeof node.getAttribute === "function" && node.getAttribute(EDITOR_LENS_LOCK_ATTR) === "true";
}
function isEditorLensTargetActive(kind, oid, instanceIndex) {
  const key = formatLensKey(oid, instanceIndex);
  return kind === "peek" ? peekTargetKeys.has(key) : lockTargetKeys.has(key);
}
function syncEditorLensTargets(resolveNodes, inspectActive) {
  lensInspectActive = inspectActive;
  clearMarkedAttributes();
  peekHiddenNodes = /* @__PURE__ */ new WeakSet();
  clickLockedNodes = /* @__PURE__ */ new WeakSet();
  liveHiddenCount = 0;
  liveLockedCount = 0;
  if (!inspectActive || peekTargetKeys.size === 0 && lockTargetKeys.size === 0) {
    return;
  }
  ensureEditorLensStyles();
  const resolvedCache = /* @__PURE__ */ new Map();
  const lookup = (oid, instanceIndex) => {
    let list = resolvedCache.get(oid);
    if (!list) {
      list = resolveNodes(oid);
      resolvedCache.set(oid, list);
    }
    const target = list[instanceIndex] ?? null;
    if (!target || target.isConnected === false) return null;
    return target;
  };
  for (const key of peekTargetKeys) {
    const parsed = parseLensKey(key);
    if (!parsed) continue;
    const el = lookup(parsed.oid, parsed.instanceIndex);
    if (!el) continue;
    peekHiddenNodes.add(el);
    el.setAttribute?.(EDITOR_LENS_PEEK_ATTR, "true");
    markedNodes.add(el);
    liveHiddenCount += 1;
  }
  for (const key of lockTargetKeys) {
    const parsed = parseLensKey(key);
    if (!parsed) continue;
    const el = lookup(parsed.oid, parsed.instanceIndex);
    if (!el) continue;
    clickLockedNodes.add(el);
    el.setAttribute?.(EDITOR_LENS_LOCK_ATTR, "true");
    markedNodes.add(el);
    liveLockedCount += 1;
  }
}
function setEditorLensTarget(kind, oid, instanceIndex, active, resolveNodes, inspectActive) {
  if (!oid || !Number.isInteger(instanceIndex) || instanceIndex < 0) return;
  const key = formatLensKey(oid, instanceIndex);
  const bucket = kind === "peek" ? peekTargetKeys : lockTargetKeys;
  if (active) bucket.add(key);
  else bucket.delete(key);
  syncEditorLensTargets(resolveNodes, inspectActive);
}
function resetEditorLensState(_resolveNodes) {
  const hadAny = peekTargetKeys.size > 0 || lockTargetKeys.size > 0 || markedNodes.size > 0;
  peekTargetKeys.clear();
  lockTargetKeys.clear();
  clearMarkedAttributes();
  peekHiddenNodes = /* @__PURE__ */ new WeakSet();
  clickLockedNodes = /* @__PURE__ */ new WeakSet();
  liveHiddenCount = 0;
  liveLockedCount = 0;
  lensInspectActive = false;
  return hadAny;
}
function getEditorLensSummary() {
  return {
    hiddenCount: liveHiddenCount,
    lockedCount: liveLockedCount
  };
}

// packages/bridge/src/fiber-scene/fiber-lineage.ts
var FIBER_KEY_PREFIXES = ["__reactFiber$", "__reactInternalInstance$"];
var INSTANCE_PATH_MAX_DEPTH = 40;
function fiberFromNode(el) {
  try {
    for (const key of Object.keys(el)) {
      for (const prefix of FIBER_KEY_PREFIXES) {
        if (key.startsWith(prefix)) {
          return el[key] ?? null;
        }
      }
    }
  } catch {
    return null;
  }
  return null;
}
function fiberDisplayName(fiber) {
  const candidate = fiber.type ?? fiber.elementType;
  if (typeof candidate === "string") return candidate;
  if (typeof candidate === "function") {
    const fn = candidate;
    return fn.displayName || fn.name || null;
  }
  if (candidate && typeof candidate === "object") {
    const obj = candidate;
    return obj.displayName || obj.render?.name || null;
  }
  return null;
}
function computeReactInstancePath(el) {
  const start = fiberFromNode(el);
  if (!start) return null;
  const segments = [];
  let current = start;
  let depth = 0;
  try {
    while (current && depth < INSTANCE_PATH_MAX_DEPTH) {
      const name = fiberDisplayName(current);
      if (name && /^[A-Z]/.test(name)) {
        const discriminator = current.key != null && current.key !== "" ? "k" + current.key : String(current.index ?? 0);
        segments.push(name + ":" + discriminator);
      }
      current = current.return;
      depth += 1;
    }
  } catch {
    return null;
  }
  if (segments.length === 0) return null;
  return segments.reverse().join("/");
}
function sitePathKey(instancePath) {
  const parts = instancePath.split("/");
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const cut = part.indexOf(":");
    if (cut >= 0) parts[i] = part.slice(0, cut);
  }
  return parts.join("/");
}
function siteLocalIndexIsRecoverable(paths) {
  if (paths.length < 2) return true;
  const columns = paths[0].split("/").length;
  let varying = 0;
  for (let i = 0; i < columns; i++) {
    const seen = {};
    let distinct = 0;
    for (let j = 0; j < paths.length; j++) {
      const segment = paths[j].split("/")[i];
      if (segment === void 0) return false;
      const cut = segment.indexOf(":");
      const disc = cut >= 0 ? segment.slice(cut + 1) : "";
      if (!seen[disc]) {
        seen[disc] = true;
        distinct++;
      }
    }
    if (distinct > 1) varying++;
    if (varying > 1) return false;
  }
  return true;
}
var LOOP_KEYS_MAX_DEPTH = 16;
var LOOP_KEY_MAX_LENGTH = 128;
var LOOP_KEYS_MAX_FIBERS = 2e3;
function parseLoopKeys(value) {
  if (!Array.isArray(value) || value.length === 0 || value.length > LOOP_KEYS_MAX_DEPTH) return void 0;
  for (const key of value) {
    if (typeof key !== "string" || key.length === 0 || key.length > LOOP_KEY_MAX_LENGTH) return void 0;
  }
  return value.slice();
}
function computeLoopKeys(el) {
  let current = fiberFromNode(el);
  if (!current) return null;
  const keys = [];
  try {
    for (let depth = 0; current && depth < LOOP_KEYS_MAX_FIBERS; depth++) {
      const key = current.key;
      if (typeof key === "string" && key !== "") {
        if (key.length > LOOP_KEY_MAX_LENGTH || keys.length === LOOP_KEYS_MAX_DEPTH) return null;
        keys.push(key);
      }
      current = current.return;
    }
  } catch {
    return null;
  }
  if (current) return null;
  return keys.reverse();
}

// packages/bridge/src/bento-layers/bento-scene-builder.ts
var BENTO_SCENE_MAX_NODES = 750;
var BENTO_SCENE_MAX_DEPTH = 60;
var BENTO_MAX_INTERACTIVE_VIEWS = 24;
var BENTO_MAX_LABEL_LENGTH = 80;
var BENTO_MAX_URL_LENGTH = 2048;
var BENTO_MAX_DATA_IMAGE_LENGTH = 32768;
var BENTO_DELETED_MARK_ATTR = "data-mercury-deleted";
var BENTO_IGNORED_TAGS = /* @__PURE__ */ new Set([
  "SCRIPT",
  "STYLE",
  "LINK",
  "META",
  "NOSCRIPT",
  "TEMPLATE"
]);
var BENTO_SEMANTIC_LANDMARKS = /* @__PURE__ */ new Set([
  "header",
  "nav",
  "main",
  "section",
  "article",
  "aside",
  "footer",
  "form",
  "dialog"
]);
var SAFE_DATA_IMAGE_RE = /^data:image\/(?:png|jpe?g|webp|gif|avif);base64,[a-z0-9+/=\s]+$/i;
function hasAsciiControlChars(value) {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (code <= 31 || code === 127) return true;
  }
  return false;
}
function sanitizeBentoImageUrl(rawSrc, baseHref) {
  if (typeof rawSrc !== "string") return null;
  const trimmed = rawSrc.trim();
  if (!trimmed || hasAsciiControlChars(trimmed)) return null;
  if (trimmed.startsWith("//") || trimmed.includes("\\")) return null;
  if (/^data:/i.test(trimmed)) {
    if (trimmed.length > BENTO_MAX_DATA_IMAGE_LENGTH) return null;
    return SAFE_DATA_IMAGE_RE.test(trimmed) ? trimmed : null;
  }
  if (trimmed.length > BENTO_MAX_URL_LENGTH) return null;
  if (trimmed.startsWith("/")) {
    if (typeof baseHref === "string" && /^https?:\/\//i.test(baseHref)) {
      try {
        const base = new URL(baseHref);
        const resolved = new URL(trimmed, base);
        if ((resolved.protocol === "https:" || resolved.protocol === "http:") && resolved.origin === base.origin) {
          return resolved.href;
        }
        return null;
      } catch {
        return null;
      }
    }
    return trimmed;
  }
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      return null;
    }
  }
  return null;
}
function clipLabel(value, max = BENTO_MAX_LABEL_LENGTH) {
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) return "";
  return normalized.length <= max ? normalized : normalized.slice(0, max - 1).trimEnd() + "\u2026";
}
function readFiberOwnerName(el) {
  const start = fiberFromNode(el);
  if (!start) return null;
  let current = start.return;
  let depth = 0;
  while (current && depth < 12) {
    const candidate = current.type ?? current.elementType;
    let name = null;
    if (typeof candidate === "function") {
      const fn = candidate;
      name = fn.displayName || fn.name || null;
    } else if (candidate && typeof candidate === "object") {
      const obj = candidate;
      name = obj.displayName || obj.render?.name || null;
    }
    if (name && /^[A-Z]/.test(name) && !/^(Provider|Consumer|Context|Fragment|Suspense|Slot|Portal|Primitive)/.test(name)) {
      return clipLabel(name, 40);
    }
    current = current.return;
    depth += 1;
  }
  return null;
}
function classifyBentoRegion(el, tagName) {
  const role = (el.getAttribute?.("role") ?? "").toLowerCase();
  if (tagName === "header" || role === "banner") return "header";
  if (tagName === "nav" || role === "navigation") return "nav";
  if (tagName === "aside" || role === "complementary") return "sidebar";
  if (tagName === "footer" || role === "contentinfo") return "footer";
  if (tagName === "main" || role === "main") return "main";
  if (tagName === "form" || role === "form" || role === "search") return "form";
  if (tagName === "img" || tagName === "picture" || tagName === "video" || tagName === "svg" || tagName === "canvas") {
    return "media";
  }
  if (tagName === "button" || tagName === "a" || tagName === "input" || tagName === "select" || tagName === "textarea" || role === "button" || role === "link" || role === "tab" || role === "dialog") {
    return "interactive";
  }
  if (/^h[1-6]$/.test(tagName) || tagName === "p" || tagName === "span" || tagName === "label" || tagName === "blockquote") {
    return "text";
  }
  if (tagName === "article") return "card";
  if (tagName === "section" || role === "region") {
    const aria = (el.getAttribute?.("aria-label") ?? "").toLowerCase();
    const id = (el.getAttribute?.("id") ?? "").toLowerCase();
    if (aria.includes("hero") || id.includes("hero")) return "hero";
    return "section";
  }
  return "block";
}
var DEFAULT_REGION_LABELS = {
  header: "Header",
  nav: "Navigation",
  sidebar: "Sidebar",
  hero: "Hero",
  main: "Main",
  section: "Section",
  card: "Card",
  media: "Media",
  form: "Form",
  footer: "Footer",
  interactive: "Action",
  text: "Text",
  block: "Group"
};
function deriveBentoLabel(el, tagName, regionKind, componentName) {
  const attrLabel = el.getAttribute?.("aria-label") || el.getAttribute?.("alt") || el.getAttribute?.("placeholder") || el.getAttribute?.("title");
  if (attrLabel) {
    const clipped = clipLabel(attrLabel);
    if (clipped) return clipped;
  }
  let directText = "";
  const childNodes = el.childNodes ?? [];
  for (let i = 0; i < childNodes.length; i += 1) {
    const child = childNodes[i];
    if (child && child.nodeType === 3 && child.nodeValue) {
      directText += child.nodeValue + " ";
    }
  }
  const normalizedDirect = clipLabel(directText);
  if (normalizedDirect) return normalizedDirect;
  if (BENTO_SEMANTIC_LANDMARKS.has(tagName) || regionKind === "card" || tagName === "button" || tagName === "a") {
    if (typeof el.querySelector === "function") {
      try {
        const heading = el.querySelector("h1, h2, h3, h4");
        const headingText = heading?.textContent ? clipLabel(heading.textContent, 48) : "";
        if (headingText) return headingText;
      } catch {
      }
    }
    if ((tagName === "button" || tagName === "a") && el.textContent) {
      const buttonText = clipLabel(el.textContent, 48);
      if (buttonText) return buttonText;
    }
  }
  if (componentName) return componentName;
  const id = el.getAttribute?.("id");
  if (id && !/^radix-|^react-aria-/.test(id)) {
    const cleanId = clipLabel(id.replace(/[-_]+/g, " "), 40);
    if (cleanId) return cleanId;
  }
  if (tagName === "svg") return "Vector graphic";
  if (tagName === "img") return "Image";
  return DEFAULT_REGION_LABELS[regionKind] || tagName;
}
function readNodeRect(el) {
  if (typeof el.getBoundingClientRect !== "function") return null;
  try {
    const r = el.getBoundingClientRect();
    if (!Number.isFinite(r.width) || !Number.isFinite(r.height)) return null;
    return {
      x: Math.round(r.left * 10) / 10,
      y: Math.round(r.top * 10) / 10,
      width: Math.max(0, Math.round(r.width * 10) / 10),
      height: Math.max(0, Math.round(r.height * 10) / 10)
    };
  } catch {
    return null;
  }
}
function isUnstyledWrapperElement(el, tagName, style, childCount, hasDirectText) {
  if (childCount < 1 || hasDirectText) return false;
  if (tagName !== "div" && tagName !== "span") return false;
  if (BENTO_SEMANTIC_LANDMARKS.has(tagName)) return false;
  const role = el.getAttribute?.("role");
  if (role && role !== "none" && role !== "presentation") return false;
  if (el.getAttribute?.("aria-label") || isInteractiveInspectTarget(el)) return false;
  const bg = style.backgroundColor ?? "";
  if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") return false;
  if (style.backgroundImage && style.backgroundImage !== "none") return false;
  const hasBorder = [style.borderTopWidth, style.borderRightWidth, style.borderBottomWidth, style.borderLeftWidth].some((width) => Number.parseFloat(width ?? "0") > 0);
  if (hasBorder) return false;
  if (style.boxShadow && style.boxShadow !== "none") return false;
  return true;
}
function groupIntoRowsByYOverlap(children, outOfFlowIds) {
  const inFlow = [];
  const floating = [];
  for (const child of children) {
    if (!outOfFlowIds.has(child.id) && child.rect && child.rect.width > 0 && child.rect.height > 0) {
      inFlow.push(child);
    } else {
      floating.push(child);
    }
  }
  inFlow.sort((a, b) => {
    const ay = a.rect.y;
    const by = b.rect.y;
    if (Math.abs(ay - by) > 2) return ay - by;
    return a.rect.x - b.rect.x;
  });
  const rows = [];
  for (const item of inFlow) {
    const r = item.rect;
    const top = r.y;
    const bottom = r.y + r.height;
    const current = rows[rows.length - 1];
    if (current) {
      const bandHeight = Math.max(1, current.bottom - current.top);
      const overlap = Math.min(current.bottom, bottom) - Math.max(current.top, top);
      const minHeight = Math.max(1, Math.min(bandHeight, r.height));
      if (overlap >= 0.5 * minHeight) {
        current.items.push(item);
        current.top = Math.min(current.top, top);
        current.bottom = Math.max(current.bottom, bottom);
        continue;
      }
    }
    rows.push({ top, bottom, items: [item] });
  }
  let rowIndex = 0;
  const ordered = [];
  for (const row of rows) {
    row.items.sort((a, b) => a.rect.x - b.rect.x);
    const count = row.items.length;
    if (count === 1) {
      row.items[0].grid = { row: rowIndex, colSpan: 12 };
    } else if (count > 4) {
      for (const item of row.items) {
        item.grid = { row: rowIndex, colSpan: 3, wrapRow: true };
      }
    } else {
      const totalWidth = row.items.reduce((sum, item) => sum + Math.max(1, item.rect.width), 0);
      const spans = row.items.map(
        (item) => Math.max(2, Math.min(10, Math.round(Math.max(1, item.rect.width) / totalWidth * 12)))
      );
      let spanSum = spans.reduce((a, b) => a + b, 0);
      while (spanSum !== 12) {
        if (spanSum < 12) {
          let bestIdx = 0;
          for (let i = 1; i < spans.length; i += 1) {
            if (row.items[i].rect.width > row.items[bestIdx].rect.width) bestIdx = i;
          }
          spans[bestIdx] = spans[bestIdx] + 1;
          spanSum += 1;
        } else {
          let widestIdx = 0;
          for (let i = 1; i < spans.length; i += 1) {
            if (spans[i] > spans[widestIdx]) widestIdx = i;
          }
          if (spans[widestIdx] <= 1) break;
          spans[widestIdx] = spans[widestIdx] - 1;
          spanSum -= 1;
        }
      }
      for (let i = 0; i < row.items.length; i += 1) {
        row.items[i].grid = { row: rowIndex, colSpan: spans[i] };
      }
    }
    ordered.push(...row.items);
    rowIndex += 1;
  }
  for (const floatItem of floating) {
    floatItem.grid = { row: rowIndex, colSpan: 12 };
    ordered.push(floatItem);
    rowIndex += 1;
  }
  children.length = 0;
  children.push(...ordered);
}
var interactiveViewElements = /* @__PURE__ */ new Map();
function getInteractiveViewElement(viewId) {
  const el = interactiveViewElements.get(viewId) ?? null;
  return el && el.isConnected !== false ? el : null;
}
function isRenderedViewCandidate(el) {
  if (el.hidden || el.getAttribute?.("aria-hidden") === "true") return false;
  const rect = readNodeRect(el);
  if (!rect || rect.width <= 0 || rect.height <= 0) return false;
  try {
    const style = getComputedStyle(el);
    return style.display !== "none" && style.visibility !== "hidden";
  } catch {
    return true;
  }
}
function discoverInteractiveViews(canonicalInstanceIndex) {
  interactiveViewElements.clear();
  if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") {
    return [];
  }
  const views = [];
  const seenTriggers = /* @__PURE__ */ new Set();
  const seenControlledIds = /* @__PURE__ */ new Set();
  let candidates = [];
  try {
    candidates = Array.from(
      document.querySelectorAll(
        '[aria-haspopup="dialog"], [aria-haspopup="menu"], [aria-haspopup="listbox"], [role="tab"], [role="dialog"], [role="alertdialog"]'
      )
    );
  } catch {
    return [];
  }
  for (const raw of candidates) {
    if (views.length >= BENTO_MAX_INTERACTIVE_VIEWS) break;
    const el = raw;
    if (typeof el.closest === "function" && (el.closest("[data-mercury-overlay]") || el.closest("[" + BENTO_DELETED_MARK_ATTR + "]"))) {
      continue;
    }
    if (seenTriggers.has(el)) continue;
    seenTriggers.add(el);
    if (!isRenderedViewCandidate(el)) continue;
    const role = (el.getAttribute?.("role") ?? "").toLowerCase();
    const hasPopup = (el.getAttribute?.("aria-haspopup") ?? "").toLowerCase();
    const controlledId = el.getAttribute?.("aria-controls") || null;
    if (role === "dialog" || role === "alertdialog") {
      const id = el.getAttribute?.("id") || null;
      if (id && seenControlledIds.has(id)) continue;
      const oid2 = el.getAttribute?.("data-oid") ?? null;
      const instanceIndex2 = oid2 ? canonicalInstanceIndex.get(el) ?? 0 : null;
      const label3 = deriveBentoLabel(el, el.tagName.toLowerCase(), "interactive", null);
      const viewId2 = id ? "portal:" + id : oid2 ? `portal-oid:${oid2}:${instanceIndex2 ?? 0}` : `portal:${views.length}`;
      interactiveViewElements.set(viewId2, el);
      views.push({
        viewId: viewId2,
        kind: "dialog",
        label: label3 === "Action" ? "Dialog" : label3,
        isOpen: true,
        triggerOid: oid2,
        triggerInstanceIndex: instanceIndex2,
        controlledId: id
      });
      continue;
    }
    if (controlledId) seenControlledIds.add(controlledId);
    const kind = role === "tab" ? "tab" : hasPopup === "menu" ? "menu" : hasPopup === "listbox" ? "popover" : "dialog";
    const isOpen = el.getAttribute?.("aria-expanded") === "true" || el.getAttribute?.("data-state") === "open" || role === "tab" && (el.getAttribute?.("aria-selected") === "true" || el.getAttribute?.("data-state") === "active");
    const oid = el.getAttribute?.("data-oid") ?? null;
    const instanceIndex = oid ? canonicalInstanceIndex.get(el) ?? 0 : null;
    const label2 = deriveBentoLabel(el, el.tagName.toLowerCase(), "interactive", null);
    const viewId = oid ? `trigger:${oid}:${instanceIndex ?? 0}` : controlledId ? `controls:${controlledId}` : `view:${views.length}`;
    interactiveViewElements.set(viewId, el);
    views.push({
      viewId,
      kind,
      label: label2,
      isOpen,
      triggerOid: oid,
      triggerInstanceIndex: instanceIndex,
      controlledId
    });
  }
  return views;
}
function buildBentoScene() {
  let totalCount = 0;
  let serializedCount = 0;
  let truncated = false;
  let domSeq = 0;
  const baseHref = typeof location !== "undefined" && typeof location.href === "string" ? location.href : null;
  const viewportWidth = typeof window !== "undefined" && window.innerWidth || typeof document !== "undefined" && document.documentElement?.clientWidth || 0;
  const viewportHeight = typeof window !== "undefined" && window.innerHeight || typeof document !== "undefined" && document.documentElement?.clientHeight || 0;
  const canonicalInstanceIndex = /* @__PURE__ */ new WeakMap();
  const perOidTotal = /* @__PURE__ */ new Map();
  if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") {
    const all = document.querySelectorAll("[data-oid]");
    for (let i = 0; i < all.length; i += 1) {
      const node = all[i];
      const nodeOid = node.getAttribute?.("data-oid");
      if (!nodeOid) continue;
      if (typeof node.closest === "function" && node.closest("[" + BENTO_DELETED_MARK_ATTR + "]")) continue;
      const idx = perOidTotal.get(nodeOid) ?? 0;
      canonicalInstanceIndex.set(node, idx);
      perOidTotal.set(nodeOid, idx + 1);
    }
  }
  const visit = (el, depth, parentOutOfFlowIds) => {
    if (typeof el.closest === "function") {
      if (el.closest("[data-mercury-overlay]")) return null;
      if (el.closest("[" + BENTO_DELETED_MARK_ATTR + "]")) return null;
    }
    if (BENTO_IGNORED_TAGS.has(el.tagName)) return null;
    const oid = el.getAttribute?.("data-oid") ?? null;
    const instanceIndex = oid ? canonicalInstanceIndex.get(el) ?? 0 : null;
    const peekHidden = isElementPeekHidden(el) || oid !== null && instanceIndex !== null && isEditorLensTargetActive("peek", oid, instanceIndex);
    const clickLocked = isElementClickLocked(el) || oid !== null && instanceIndex !== null && isEditorLensTargetActive("lock", oid, instanceIndex);
    let style = {};
    try {
      style = getComputedStyle(el);
    } catch {
      return null;
    }
    if (style.display === "none") return null;
    if (!peekHidden && (style.visibility === "hidden" || style.visibility === "collapse")) {
      return null;
    }
    totalCount += 1;
    if (depth > BENTO_SCENE_MAX_DEPTH || serializedCount >= BENTO_SCENE_MAX_NODES) {
      truncated = true;
      const rawChildren = el.children ?? [];
      for (let i = 0; i < rawChildren.length; i += 1) {
        visit(rawChildren[i], depth + 1, /* @__PURE__ */ new Set());
      }
      return null;
    }
    serializedCount += 1;
    const tagName = el.tagName.toLowerCase();
    const nodeId = oid !== null && instanceIndex !== null ? `${oid}:${instanceIndex}` : `dom:${domSeq++}`;
    if (style.position === "fixed" || style.position === "absolute") {
      parentOutOfFlowIds.add(nodeId);
    }
    const children = [];
    const childOutOfFlowIds = /* @__PURE__ */ new Set();
    const isSvgRoot = tagName === "svg";
    if (isSvgRoot) {
      const visitForeignObjectHtml = (svgNode) => {
        const svgChildren = svgNode.children ?? [];
        for (let i = 0; i < svgChildren.length; i += 1) {
          const child = svgChildren[i];
          if (child.namespaceURI === SVG_NAMESPACE_URI) {
            visitForeignObjectHtml(child);
            continue;
          }
          const childNode = visit(child, depth + 1, childOutOfFlowIds);
          if (childNode) children.push(childNode);
        }
      };
      visitForeignObjectHtml(el);
    } else {
      const rawChildren = el.children ?? [];
      for (let i = 0; i < rawChildren.length; i += 1) {
        const childNode = visit(rawChildren[i], depth + 1, childOutOfFlowIds);
        if (childNode) children.push(childNode);
      }
    }
    if (children.length > 0) {
      groupIntoRowsByYOverlap(children, childOutOfFlowIds);
    }
    const componentName = readFiberOwnerName(el);
    const regionKind = classifyBentoRegion(el, tagName);
    const label2 = deriveBentoLabel(el, tagName, regionKind, componentName);
    const rect = readNodeRect(el);
    let hasDirectText = false;
    const cNodes = el.childNodes ?? [];
    for (let i = 0; i < cNodes.length; i += 1) {
      if (cNodes[i]?.nodeType === 3 && Boolean(cNodes[i]?.nodeValue?.trim())) {
        hasDirectText = true;
        break;
      }
    }
    const isWrapper = isUnstyledWrapperElement(el, tagName, style, children.length, hasDirectText);
    let thumbUrl = null;
    if (tagName === "img") {
      const rawImgSrc = el.currentSrc || el.getAttribute?.("src") || null;
      thumbUrl = sanitizeBentoImageUrl(rawImgSrc, baseHref);
    }
    const totalForOid = oid ? perOidTotal.get(oid) ?? 0 : 0;
    const isSharedAttr = el.getAttribute?.("data-oid-shared") === "true";
    const repeatCount = totalForOid > 1 ? totalForOid : isSharedAttr && totalForOid === 1 ? 1 : void 0;
    return {
      id: nodeId,
      tagName,
      oid,
      instanceIndex,
      label: label2,
      ...componentName ? { componentName } : {},
      regionKind,
      rect,
      grid: { row: 0, colSpan: 12 },
      ...thumbUrl ? { thumbUrl } : {},
      ...isWrapper ? { isWrapper: true } : {},
      ...repeatCount && repeatCount > 1 && instanceIndex !== null ? { repeatCount, repeatIndex: instanceIndex + 1 } : {},
      ...peekHidden ? { peekHidden: true } : {},
      ...clickLocked ? { clickLocked: true } : {},
      children
    };
  };
  const rootOutOfFlow = /* @__PURE__ */ new Set();
  const root = typeof document !== "undefined" && document.body ? visit(document.body, 0, rootOutOfFlow) : null;
  return {
    nodes: root ? [root] : [],
    totalCount,
    truncated,
    viewport: { width: viewportWidth, height: viewportHeight },
    interactiveViews: discoverInteractiveViews(canonicalInstanceIndex),
    lens: getEditorLensSummary()
  };
}

// packages/bridge/src/interaction/freeze-controller.ts
var DISMISS_POINTER_OUTSIDE_EVENT = "dismissableLayer.pointerDownOutside";
var DISMISS_FOCUS_OUTSIDE_EVENT = "dismissableLayer.focusOutside";
var OPEN_RADIX_LAYER_SELECTOR = '[data-radix-popper-content-wrapper] > [data-state="open"], :is([role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"])[data-state="open"]';
var DISMISS_LAYER_UPDATE_EVENT = "dismissableLayer.update";
var ACTIVE_RADIX_LAYER_SELECTOR = '[data-radix-popper-content-wrapper] > [data-state]:not([data-state="closed"]), :is([role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"])[data-state="open"]';
var CLOSED_RADIX_LAYER_SELECTOR = '[data-radix-popper-content-wrapper] > [data-state="closed"], :is([role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"])[data-state="closed"]';
var UNFREEZE_STEP_TIMEOUT_MS = 1500;
var RADIX_EXIT_LIVE_ATTR = "data-mercury-radix-exit";
var interactionFrozen = false;
var freezeShieldsInstalled = false;
var dispatchingUnfreezeEscape = false;
var freezeHudEl = null;
var freezePostCallback = null;
var freezeSettleMotion = null;
var cancelUnfreezeCascade = null;
var exitLiveSweepTimer;
function notifyFreezeStateChanged(frozen, unfreezeGroup = false) {
  freezePostCallback?.({
    source: "mercury-bridge",
    type: "freeze-state-changed",
    frozen,
    ...unfreezeGroup ? { unfreezeGroup } : {}
  });
}
function ensureFreezeHud() {
  if (freezeHudEl) return freezeHudEl;
  if (typeof document === "undefined" || typeof document.createElement !== "function") return null;
  const container = document.createElement("div");
  container.setAttribute("data-mercury-overlay", "freeze-hud");
  container.style.position = "fixed";
  container.style.top = "8px";
  container.style.right = "8px";
  container.style.zIndex = "2147483647";
  container.style.display = "none";
  container.style.alignItems = "center";
  container.style.borderRadius = "999px";
  container.style.background = "#3b63fb";
  container.style.color = "#ffffff";
  container.style.fontFamily = "Adobe Clean Spectrum VF, Adobe Clean, sans-serif";
  container.style.fontSize = "12px";
  container.style.lineHeight = "16px";
  container.style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.18)";
  container.style.pointerEvents = "auto";
  const stopHudPointer = (event) => {
    event.stopPropagation();
    event.stopImmediatePropagation();
  };
  container.addEventListener("pointerdown", stopHudPointer);
  container.addEventListener("mousedown", stopHudPointer);
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Unfreeze";
  button.setAttribute("aria-label", "Unfreeze");
  button.style.border = "0";
  button.style.borderRadius = "999px";
  button.style.background = "transparent";
  button.style.color = "#ffffff";
  button.style.padding = "4px 12px";
  button.style.font = "inherit";
  button.style.fontWeight = "700";
  button.style.cursor = "pointer";
  button.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    unfreezeInspectInteraction();
  });
  container.appendChild(button);
  document.documentElement?.appendChild(container);
  freezeHudEl = container;
  return container;
}
function setFreezeHudVisible(visible) {
  if (!visible && !freezeHudEl) return;
  const hud = ensureFreezeHud();
  if (!hud) return;
  hud.style.display = visible ? "flex" : "none";
}
function hasOpenRadixLayer() {
  return typeof document !== "undefined" && typeof document.querySelector === "function" && document.querySelector(OPEN_RADIX_LAYER_SELECTOR) !== null;
}
function openRadixLayerOf(node) {
  const el = node;
  return typeof el?.closest === "function" ? el.closest(OPEN_RADIX_LAYER_SELECTOR) : null;
}
function isInspectInteractionFrozen() {
  return interactionFrozen;
}
function isSyntheticUnfreezeEscape() {
  return dispatchingUnfreezeEscape;
}
function installInspectFreezeShields(postFn, settleMotion) {
  freezePostCallback = postFn;
  freezeSettleMotion = settleMotion ?? null;
  if (freezeShieldsInstalled) return;
  freezeShieldsInstalled = true;
  const shieldDismissEvent = (event) => {
    if (!interactionFrozen) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  };
  const shieldFocusEvent = (event) => {
    if (!interactionFrozen) return;
    const { target, relatedTarget } = event;
    const [from, to] = event.type === "focusin" ? [relatedTarget, target] : [target, relatedTarget];
    if (!to) return;
    const layer = openRadixLayerOf(to);
    if (layer && layer === openRadixLayerOf(from)) return;
    event.stopImmediatePropagation();
  };
  if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
    window.addEventListener(DISMISS_POINTER_OUTSIDE_EVENT, shieldDismissEvent, true);
    window.addEventListener(DISMISS_FOCUS_OUTSIDE_EVENT, shieldDismissEvent, true);
  }
  if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
    document.addEventListener("focusin", shieldFocusEvent, true);
    document.addEventListener("focusout", shieldFocusEvent, true);
  }
}
function finiteCssAnimations(layer) {
  if (typeof CSSAnimation === "undefined" || typeof layer.getAnimations !== "function") return [];
  return layer.getAnimations().filter((animation) => animation instanceof CSSAnimation && (animation.pending || animation.playState !== "finished" && animation.playState !== "idle") && Number.isFinite(animation.effect?.getComputedTiming().endTime));
}
function hasLiveFiniteExit(layer) {
  return layer.isConnected && layer.getAttribute("data-state") === "closed" && finiteCssAnimations(layer).some((animation) => animation.playState !== "paused");
}
function sweepExitLive() {
  let hasLiveExit = false;
  for (const layer of document.querySelectorAll("[" + RADIX_EXIT_LIVE_ATTR + "]")) {
    if (hasLiveFiniteExit(layer)) {
      hasLiveExit = true;
    } else {
      layer.removeAttribute(RADIX_EXIT_LIVE_ATTR);
    }
  }
  if (hasLiveExit) exitLiveSweepTimer = setTimeout(sweepExitLive, UNFREEZE_STEP_TIMEOUT_MS);
}
function armExitLive(layers = openRadixLayers()) {
  if (layers.length === 0) return;
  for (const layer of layers) layer.setAttribute(RADIX_EXIT_LIVE_ATTR, "");
  clearTimeout(exitLiveSweepTimer);
  exitLiveSweepTimer = setTimeout(sweepExitLive, UNFREEZE_STEP_TIMEOUT_MS);
}
function dispatchUnfreezeEscape() {
  freezeSettleMotion?.();
  if (typeof document === "undefined" || typeof document.dispatchEvent !== "function") return;
  armExitLive();
  dispatchingUnfreezeEscape = true;
  try {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: false, cancelable: true }));
  } catch {
  } finally {
    dispatchingUnfreezeEscape = false;
  }
}
function openRadixLayers() {
  return Array.from(document.querySelectorAll(ACTIVE_RADIX_LAYER_SELECTOR));
}
function isExitingRadixLayer(layer) {
  return layer.isConnected && layer.getAttribute("data-state") === "closed" && typeof layer.getAnimations === "function" && layer.getAnimations().some((animation) => animation.playState !== "finished" && animation.playState !== "idle");
}
function exitingRadixLayers() {
  return Array.from(document.querySelectorAll(CLOSED_RADIX_LAYER_SELECTOR)).filter(isExitingRadixLayer);
}
function startUnfreezeCascade() {
  cancelUnfreezeCascade?.();
  const open = typeof document === "undefined" ? [] : openRadixLayers();
  const exiting = typeof document === "undefined" ? [] : exitingRadixLayers();
  if (open.length === 0 || open.length < 2 && exiting.length === 0) return dispatchUnfreezeEscape();
  let connectedAtLastDispatch = open.length;
  let sent = false;
  let step;
  let timeout;
  const cancel = () => {
    clearTimeout(timeout);
    clearTimeout(step);
    document.removeEventListener(DISMISS_LAYER_UPDATE_EVENT, onUpdate);
    if (cancelUnfreezeCascade === cancel) cancelUnfreezeCascade = null;
  };
  const dispatchStep = (connectedCount) => {
    sent = true;
    connectedAtLastDispatch = connectedCount;
    clearTimeout(step);
    step = void 0;
    clearTimeout(timeout);
    timeout = setTimeout(onDeadline, UNFREEZE_STEP_TIMEOUT_MS);
    dispatchUnfreezeEscape();
  };
  const onDeadline = () => {
    const exitPending = step !== void 0 || open.some(hasLiveFiniteExit);
    if (!exitPending) return cancel();
    timeout = setTimeout(cancel, UNFREEZE_STEP_TIMEOUT_MS);
  };
  const next = (grace = false) => {
    const connected = open.filter((layer) => layer.isConnected);
    if (!connected.some((layer) => layer.getAttribute("data-state") !== "closed")) return cancel();
    if (openRadixLayers().some((layer) => !open.includes(layer))) return cancel();
    if (!sent && !grace && exiting.some((layer) => layer.isConnected)) return;
    if (sent && (connected.length >= connectedAtLastDispatch || connected.some(isExitingRadixLayer))) return;
    dispatchStep(connected.length);
  };
  const onUpdate = () => {
    clearTimeout(step);
    step = setTimeout(() => {
      step = void 0;
      next();
    }, 0);
  };
  document.addEventListener(DISMISS_LAYER_UPDATE_EVENT, onUpdate);
  cancelUnfreezeCascade = cancel;
  if (exiting.length === 0) return dispatchStep(open.length);
  armExitLive(exiting.filter((layer) => finiteCssAnimations(layer).length > 0));
  freezeSettleMotion?.();
  timeout = setTimeout(() => {
    if (step === void 0 && !exiting.some(hasLiveFiniteExit)) return next(true);
    timeout = setTimeout(() => next(true), UNFREEZE_STEP_TIMEOUT_MS);
  }, UNFREEZE_STEP_TIMEOUT_MS);
}
function unfreezeInspectInteraction() {
  if (!interactionFrozen) return false;
  interactionFrozen = false;
  setFreezeHudVisible(false);
  notifyFreezeStateChanged(false, true);
  startUnfreezeCascade();
  return true;
}
function syncInspectFreezeOnModeChange(wasTesting, nowTesting, inspectActive) {
  if (nowTesting !== wasTesting || nowTesting || !inspectActive) cancelUnfreezeCascade?.();
  if (nowTesting || !inspectActive) {
    if (interactionFrozen) {
      interactionFrozen = false;
      setFreezeHudVisible(false);
      notifyFreezeStateChanged(false);
    }
    return;
  }
  if (wasTesting && hasOpenRadixLayer()) {
    interactionFrozen = true;
    setFreezeHudVisible(true);
    notifyFreezeStateChanged(true);
  }
}

// packages/bridge/src/mercury-bridge.ts
var INLINE_PLACEHOLDER_INPUT_TYPES = new Set(
  define_MERCURY_INLINE_PLACEHOLDER_INPUT_TYPES_default
);
var DIRECT_EDIT_ELEMENT_CATEGORY_BY_TAG = define_MERCURY_DIRECT_EDIT_ELEMENT_CATEGORY_BY_TAG_default;
var BRIDGE_VERSION = "7cd087b33c91";
var inspectEnabled = false;
var demoKeepAnimationsRunning = false;
var cursorMode = "inspect";
var animationFreezeGranted = false;
var commentPointerEngaged = false;
var inspectMoveEnabled = false;
var inspectResizeEnabled = false;
var inlineTextEditEnabled = false;
var inspectSpacePanActive = false;
var MERCURY_NATIVE_FRAME_SCHEDULER_KEY = "__mercuryNativeFrameScheduler_v1__";
var frameSchedulerWindow = window;
var existingNativeFrameScheduler = frameSchedulerWindow[MERCURY_NATIVE_FRAME_SCHEDULER_KEY];
var nativeBridgeRequestAnimationFrame = existingNativeFrameScheduler?.request ?? window.requestAnimationFrame;
var nativeBridgeCancelAnimationFrame = existingNativeFrameScheduler?.cancel ?? window.cancelAnimationFrame;
if (!existingNativeFrameScheduler) {
  frameSchedulerWindow[MERCURY_NATIVE_FRAME_SCHEDULER_KEY] = {
    request: nativeBridgeRequestAnimationFrame,
    cancel: nativeBridgeCancelAnimationFrame
  };
}
var bridgeRequestAnimationFrame = (callback) => nativeBridgeRequestAnimationFrame.call(window, callback);
var bridgeCancelAnimationFrame = (id) => nativeBridgeCancelAnimationFrame.call(window, id);
var hmrRevision = 0;
var hmrDocumentId = Math.random().toString(36).slice(2) + "-" + Date.now().toString(36);
var BRIDGE_DOC_ID_KEY = "__mercuryBridgeDocId__";
var docIdHolder = window;
var bridgeDocId = docIdHolder[BRIDGE_DOC_ID_KEY] ?? (docIdHolder[BRIDGE_DOC_ID_KEY] = Math.random().toString(36).slice(2) + Date.now().toString(36));
var REQUEST_ID_MAX_LENGTH = 128;
var hmrLayersPublished = false;
var EDIT_HMR_APPLY_TIMEOUT_MS = 4e3;
var EDIT_HMR_MARKER_MAX_AGE_MS = 6e5;
var EDIT_HMR_FULL_RELOAD_STORAGE_KEY = "__mercury_edit_hmr_full_reload_v1__";
var EDIT_HMR_FULL_RELOAD_MAX_AGE_MS = 15e3;
var EDIT_HMR_VERIFICATION_ID_RE = /^[a-zA-Z0-9_:-]{16,128}$/;
var EDIT_HMR_MARKER_ID_RE = /^mercury-hmr-[a-z0-9]+-[a-z0-9]+$/;
var editHmrMarkerReceipts = /* @__PURE__ */ new Map();
var editHmrMarkerBatches = /* @__PURE__ */ new Map();
var pendingEditHmrSignals = /* @__PURE__ */ new Map();
var pinnedRoutePath = null;
var routinePagesListSuppressed = false;
var hoverOutlineEl = null;
var hoverLabelEl = null;
var hoverLayerPillEl = null;
var hoverLayerCount = 0;
var lastHoverTarget = null;
var OPTIMISTIC_HANDOFF_TIMEOUT_MS = 1e3;
var selectedOverlayEntries = [];
var interactionPreview = false;
var layersShortcutEnabled = false;
var dynamicControlsEnabled = false;
var registeredAnimationsLive = false;
var selectedTarget = null;
var suppressNextClickTarget = null;
var altCycleClickPending = false;
var lastInspectPressWasMouse = false;
var selectedResizeObs = null;
var selectedMutationObs = null;
var selectedPropsRefreshTimer = null;
var activeInspectResize = null;
var inspectStyleHandoffs = /* @__PURE__ */ new WeakMap();
var activeInspectMove = null;
var activeInlineTextEdit = null;
var inlineTextHistorySequence = 0;
var repositionRafPending = false;
var commentTargetScrollRafPending = false;
var inspectCursorStyleEl = null;
var drawCursorStyleEl = null;
var drawCursorValue = null;
var drawAnnotationEnabled = false;
var activeDrawAnnotationPointer = null;
var annotationScrollRaf = null;
var ANNOTATION_REVEAL_SETTLE_MS = 300;
var annotationRevealUntil = 0;
var annotationScrollContainer = null;
var pageMeasureViewportStyleEl = null;
var pageMeasureViewportDynamicStyleEl = null;
var nativePushState = history.pushState.bind(history);
var nativeReplaceState = history.replaceState.bind(history);
var mercuryRouteChangeDepth = 0;
var APP_BASE_PATH = (() => {
  const raw = import.meta.env?.BASE_URL ?? "/";
  const trimmed = raw.replace(/\/+$/g, "");
  return trimmed === "" ? "" : trimmed;
})();
function appRelativePath(p) {
  let raw = p == null || p === "" ? "/" : p;
  if (APP_BASE_PATH) {
    if (raw === APP_BASE_PATH) {
      raw = "/";
    } else if (raw.startsWith(APP_BASE_PATH + "/")) {
      raw = raw.slice(APP_BASE_PATH.length) || "/";
    }
  }
  if (raw.length > 1) raw = raw.replace(/\/+$/g, "") || "/";
  return raw;
}
function appAbsolutePath(p) {
  if (!APP_BASE_PATH) return p;
  if (p === "/" || p === "") return APP_BASE_PATH + "/";
  return p.startsWith(APP_BASE_PATH + "/") || p === APP_BASE_PATH ? p : APP_BASE_PATH + p;
}
function routeUpdateNeedsRenderWindow(shouldPinRoute, routeWillChange, expandedRouteActive) {
  return routeWillChange || shouldPinRoute !== expandedRouteActive;
}
function pathFromHistoryUrl(url) {
  if (url == null) return appRelativePath(location.pathname);
  try {
    const next = new URL(String(url), location.href);
    if (next.origin !== location.origin) return null;
    return appRelativePath(next.pathname);
  } catch {
    return null;
  }
}
function isPinnedCrossRoute(path) {
  return mercuryRouteChangeDepth === 0 && Boolean(pinnedRoutePath && path && path !== pinnedRoutePath);
}
function postLinkClick(toPath) {
  post({ source: "mercury-bridge", type: "link-click", toPath });
}
function normalizePagePath(path) {
  const relativePath = appRelativePath(path || "/").replace(/\/{2,}/g, "/");
  if (relativePath.length <= 1) return "/";
  return relativePath.replace(/\/+$/g, "");
}
function isInspectPointRouteRendered(expectedRoutePath) {
  if (typeof expectedRoutePath !== "string" || !expectedRoutePath) return true;
  return location.pathname === appAbsolutePath(normalizePagePath(expectedRoutePath));
}
var originalAppRoutePath = normalizePagePath(location.pathname);
var routePathBeforePin = originalAppRoutePath;
var PAGE_MEASURE_MIN_HEIGHT = 900;
var PAGE_MEASURE_BOTTOM_PADDING = 48;
var PAGE_MEASURE_MAX_HEIGHT = 12e3;
var PAGE_MEASURE_VIEWPORT_FEEDBACK_EPSILON = 96;
var PAGE_MEASURE_STABLE_CHANGE_EPSILON = 8;
var PAGE_MEASURE_STABLE_CHANGE_COUNT = 3;
var PAGE_MEASURE_MAX_SETTLE_ATTEMPTS = 25;
var PAGE_MEASURE_VIEWPORT_RULE_SYNC_INTERVAL_MS = 250;
var PAGE_SIZE_HMR_SETTLE_MS = 1500;
var PAGE_SIZE_HMR_MAX_FREEZE_MS = 5e3;
var PAGE_MEASURE_TAGS = /* @__PURE__ */ new Set([
  "A",
  "AUDIO",
  "BUTTON",
  "CANVAS",
  "DETAILS",
  "EMBED",
  "FIELDSET",
  "FIGURE",
  "FORM",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "IFRAME",
  "IMG",
  "INPUT",
  "LABEL",
  "LEGEND",
  "LI",
  "METER",
  "OBJECT",
  "OL",
  "OPTION",
  "OUTPUT",
  "PICTURE",
  "PROGRESS",
  "SELECT",
  "SUMMARY",
  "SVG",
  "TABLE",
  "TBODY",
  "TD",
  "TEXTAREA",
  "TFOOT",
  "TH",
  "THEAD",
  "TR",
  "UL",
  "VIDEO"
]);
var originalViewportHeight = Math.max(
  1,
  window.innerHeight || 0,
  window.visualViewport?.height || 0,
  document.documentElement?.clientHeight || 0,
  PAGE_MEASURE_MIN_HEIGHT
);
var originalViewportWidth = Math.max(
  1,
  window.innerWidth || 0,
  window.visualViewport?.width || 0,
  document.documentElement?.clientWidth || 0
);
var pageMeasureViewportBaselineWidth = originalViewportWidth;
var pageMeasureViewportBaselineHeight = originalViewportHeight;
var mercuryOwnStyleWriteDepth = 0;
function withMercuryOwnStyleWrite(operation) {
  mercuryOwnStyleWriteDepth += 1;
  try {
    operation();
  } finally {
    queueMicrotask(() => {
      mercuryOwnStyleWriteDepth -= 1;
    });
  }
}
function applyViewportBaselineVars() {
  withMercuryOwnStyleWrite(() => {
    const style = document.documentElement.style;
    style.setProperty("--mercury-virtual-viewport-width", pageMeasureViewportBaselineWidth + "px");
    style.setProperty("--mercury-virtual-viewport-height", pageMeasureViewportBaselineHeight + "px");
    style.setProperty("--mercury-vh", pageMeasureViewportBaselineHeight / 100 + "px");
    style.setProperty("--mercury-vw", pageMeasureViewportBaselineWidth / 100 + "px");
  });
}
function clearViewportBaselineVars() {
  withMercuryOwnStyleWrite(() => {
    const style = document.documentElement.style;
    style.removeProperty("--mercury-virtual-viewport-width");
    style.removeProperty("--mercury-virtual-viewport-height");
    style.removeProperty("--mercury-vh");
    style.removeProperty("--mercury-vw");
  });
}
var stablePageHeights = /* @__PURE__ */ new Map();
var pageMeasureSettleStates = /* @__PURE__ */ new Map();
var pageSizeHostFrozen = true;
var pageSizeHmrFrozen = false;
var pageSizeHmrSettleTimer = null;
var pageSizeHmrWatchdogTimer = null;
var pageMeasureViewportRuleLastSyncAt = 0;
var pageMeasureViewportRuleSyncTimer = null;
var expandedScrollingShells = /* @__PURE__ */ new Map();
var expandedScrollOffsets = /* @__PURE__ */ new Map();
var expandedScrollRestoreTimer = null;
var PAGE_MEASURE_VIEWPORT_STATIC_RULES = [
  /*
   * Expanded tiles are taller than the app's original viewport so Mercury can
   * show the whole page at once. Without this virtual viewport contract,
   * generated apps that use vh / h-screen / h-full treat the tall tile as the
   * real browser viewport and inflate hero sections or background images.
   */
  'html[data-mercury-expanded-route="true"] {',
  "  width: var(--mercury-virtual-viewport-width) !important;",
  "  min-width: var(--mercury-virtual-viewport-width) !important;",
  "  height: var(--mercury-virtual-viewport-height) !important;",
  "  min-height: var(--mercury-virtual-viewport-height) !important;",
  "  overflow: visible !important;",
  "  scrollbar-width: none !important;",
  "}",
  'html[data-mercury-expanded-route="true"]::-webkit-scrollbar,',
  'html[data-mercury-expanded-route="true"] body::-webkit-scrollbar {',
  "  display: none !important;",
  "  width: 0 !important;",
  "  height: 0 !important;",
  "}",
  'html[data-mercury-expanded-route="true"] body {',
  "  width: var(--mercury-virtual-viewport-width) !important;",
  "  min-width: var(--mercury-virtual-viewport-width) !important;",
  "  min-height: var(--mercury-virtual-viewport-height) !important;",
  "  overflow: visible !important;",
  "  scrollbar-width: none !important;",
  "}",
  'html[data-mercury-expanded-route="true"] body.h-full,',
  'html[data-mercury-expanded-route="true"] body[class*=" h-full"] {',
  "  height: var(--mercury-virtual-viewport-height) !important;",
  "}",
  'html[data-mercury-expanded-route="true"] #root,',
  'html[data-mercury-expanded-route="true"] #__next,',
  'html[data-mercury-expanded-route="true"] [data-reactroot] {',
  "  width: var(--mercury-virtual-viewport-width) !important;",
  "  min-width: var(--mercury-virtual-viewport-width) !important;",
  "  min-height: var(--mercury-virtual-viewport-height) !important;",
  "  overflow: visible !important;",
  "}",
  /*
   * Class-based fallbacks force the full virtual size, which is only right for
   * CSS that still uses native viewport units. CSS rewritten by the
   * mercury-viewport-units plugin already resolves against the virtual
   * viewport, including min()/max()/clamp()/calc() caps and responsive
   * overrides, so these apply only while syncViewportClassFallbackGate() finds
   * native viewport CSS in the document; unreadable CSS alone enables only
   * the named ones. :where() keeps the gate out of their specificity, so the
   * scroll-shell overrides still outrank them.
   */
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .min-h-screen,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .min-h-dvh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .min-h-svh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .min-h-lvh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class^="min-h-["][class*="vh"],',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class*=" min-h-["][class*="vh"] {',
  "  min-height: var(--mercury-virtual-viewport-height) !important;",
  "}",
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .h-screen,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .h-dvh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .h-svh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .h-lvh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class^="h-["][class*="vh"],',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class*=" h-["][class*="vh"] {',
  "  height: var(--mercury-virtual-viewport-height) !important;",
  "}",
  'html[data-mercury-expanded-route="true"] [data-mercury-expanded-scroll-shell][data-mercury-expanded-scroll-shell] {',
  "  height: auto !important;",
  "  max-height: none !important;",
  "  min-height: var(--mercury-virtual-viewport-height) !important;",
  "}",
  'html[data-mercury-expanded-route="true"] [data-mercury-expanded-scroll-main][data-mercury-expanded-scroll-main] {',
  "  height: auto !important;",
  "  max-height: none !important;",
  "  overflow: visible !important;",
  "}",
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .max-h-screen,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .max-h-dvh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .max-h-svh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .max-h-lvh,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class^="max-h-["][class*="vh"],',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class*=" max-h-["][class*="vh"] {',
  "  max-height: var(--mercury-virtual-viewport-height) !important;",
  "}",
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .w-screen,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class^="w-["][class*="vw"],',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class*=" w-["][class*="vw"] {',
  "  width: var(--mercury-virtual-viewport-width) !important;",
  "}",
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .min-w-screen,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class^="min-w-["][class*="vw"],',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class*=" min-w-["][class*="vw"] {',
  "  min-width: var(--mercury-virtual-viewport-width) !important;",
  "}",
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css]) .max-w-screen,',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class^="max-w-["][class*="vw"],',
  'html[data-mercury-expanded-route="true"]:where([data-mercury-native-viewport-css="all"]) [class*=" max-w-["][class*="vw"] {',
  "  max-width: var(--mercury-virtual-viewport-width) !important;",
  "}"
];
function ensurePageMeasureViewportStyle() {
  if (pageMeasureViewportStyleEl && pageMeasureViewportStyleEl.isConnected) return pageMeasureViewportStyleEl;
  const existing = document.getElementById("mercury-expanded-viewport-stabilizer");
  if (existing instanceof HTMLStyleElement) {
    pageMeasureViewportStyleEl = existing;
    return existing;
  }
  const el = document.createElement("style");
  el.id = "mercury-expanded-viewport-stabilizer";
  el.textContent = PAGE_MEASURE_VIEWPORT_STATIC_RULES.join("\n");
  (document.head || document.documentElement).appendChild(el);
  pageMeasureViewportStyleEl = el;
  return el;
}
function ensurePageMeasureViewportDynamicStyle() {
  if (pageMeasureViewportDynamicStyleEl && pageMeasureViewportDynamicStyleEl.isConnected) {
    return pageMeasureViewportDynamicStyleEl;
  }
  const existing = document.getElementById("mercury-expanded-viewport-dynamic-stabilizer");
  if (existing instanceof HTMLStyleElement) {
    pageMeasureViewportDynamicStyleEl = existing;
    return existing;
  }
  const el = document.createElement("style");
  el.id = "mercury-expanded-viewport-dynamic-stabilizer";
  (document.head || document.documentElement).appendChild(el);
  pageMeasureViewportDynamicStyleEl = el;
  return el;
}
function escapeCssClassToken(token2) {
  const css = window.CSS;
  if (typeof css?.escape === "function") return css.escape(token2);
  return token2.replace(/[^a-zA-Z0-9_-]/g, (char) => "\\" + char);
}
function decodeTailwindArbitraryValue(value) {
  return value.replace(/\\_/g, "\0").replace(/_/g, " ").replace(/\u0000/g, "_");
}
function replaceVirtualViewportUnits(value) {
  let changed = false;
  const next = value.replace(
    /(-?\d*\.?\d+)(dvh|svh|lvh|vh|dvw|svw|lvw|vw)\b/g,
    (match, amountText, unit) => {
      const amount = Number(amountText);
      if (!Number.isFinite(amount)) return match;
      const basis = unit.endsWith("w") ? pageMeasureViewportBaselineWidth : pageMeasureViewportBaselineHeight;
      changed = true;
      return (basis * amount / 100).toFixed(3).replace(/\.0+$/g, "").replace(/(\.\d*?)0+$/g, "$1") + "px";
    }
  );
  return changed ? next : null;
}
function propertyForViewportClass(kind) {
  switch (kind) {
    case "h":
      return "height";
    case "min-h":
      return "min-height";
    case "max-h":
      return "max-height";
    case "w":
      return "width";
    case "min-w":
      return "min-width";
    case "max-w":
      return "max-width";
    default:
      return null;
  }
}
function eligibleExpandedScrollingShell(candidate) {
  const { overflowX, overflowY } = window.getComputedStyle(candidate);
  if (overflowY !== "auto" && overflowY !== "scroll" || candidate.scrollHeight <= candidate.clientHeight + 1) return null;
  if ((overflowX === "auto" || overflowX === "scroll") && candidate.scrollWidth > candidate.clientWidth + 1) return null;
  const parent = candidate.parentElement;
  if (!parent) return null;
  const shells = [parent, parent.parentElement];
  for (const shell of shells) {
    if (!shell) continue;
    if (shell !== parent && window.getComputedStyle(parent).display !== "flex") continue;
    const height = Number.parseFloat(window.getComputedStyle(shell).height);
    if (Math.abs(height - pageMeasureViewportBaselineHeight) > 2) continue;
    return shell;
  }
  return null;
}
function restoreExpandedScrollOffsets() {
  for (const [main, offset] of expandedScrollOffsets) {
    if (!main.isConnected) {
      expandedScrollOffsets.delete(main);
      continue;
    }
    if (main.hasAttribute("data-mercury-expanded-scroll-main")) continue;
    main.scrollTop = offset.top;
    main.scrollLeft = offset.left;
    if (main.scrollTop === offset.top && main.scrollLeft === offset.left) {
      expandedScrollOffsets.delete(main);
    }
  }
}
function syncExpandedScrollingShells() {
  for (const [shell, main] of expandedScrollingShells) {
    shell.removeAttribute("data-mercury-expanded-scroll-shell");
    main.removeAttribute("data-mercury-expanded-scroll-main");
    if (shell.isConnected && main.isConnected && eligibleExpandedScrollingShell(main) === shell) {
      shell.setAttribute("data-mercury-expanded-scroll-shell", "");
      main.setAttribute("data-mercury-expanded-scroll-main", "");
    } else {
      expandedScrollingShells.delete(shell);
    }
  }
  for (const candidate of document.querySelectorAll("main")) {
    if (!(candidate instanceof HTMLElement)) continue;
    if (candidate.hasAttribute("data-mercury-expanded-scroll-main")) continue;
    const shell = eligibleExpandedScrollingShell(candidate);
    if (!shell || expandedScrollingShells.has(shell)) continue;
    if (!expandedScrollOffsets.has(candidate) && (candidate.scrollTop || candidate.scrollLeft)) {
      expandedScrollOffsets.set(candidate, { top: candidate.scrollTop, left: candidate.scrollLeft });
    }
    shell.setAttribute("data-mercury-expanded-scroll-shell", "");
    candidate.setAttribute("data-mercury-expanded-scroll-main", "");
    expandedScrollingShells.set(shell, candidate);
  }
  restoreExpandedScrollOffsets();
}
function hasNativeViewportUnit(value) {
  return /\d[dsl]?v[hw]\b/i.test(value.replace(/var\(--mercury-v[hw],[^)]*\)/g, ""));
}
function cssMediaApplies(media) {
  return !media?.mediaText || window.matchMedia(media.mediaText).matches;
}
function cssRuleConditionHolds(rule) {
  if (rule instanceof CSSSupportsRule) return CSS.supports(rule.conditionText);
  return cssMediaApplies(rule.media);
}
function cssRulesStyleViewportFallbackTargetsNatively(rules, scan) {
  const fallbackTarget = /\.((?:min-|max-)?[hw])-(?:(?:screen|[dsl]vh)(?![\w-]|\\)|\\\[)/g;
  for (let i = 0; i < rules.length; i++) {
    const rule = rules[i];
    if (!cssRuleConditionHolds(rule)) continue;
    if (rule.styleSheet && styleSheetStylesViewportFallbackTargetsNatively(rule.styleSheet, scan)) return true;
    if (rule.selectorText && rule.style) {
      for (const [, kind] of rule.selectorText.matchAll(fallbackTarget)) {
        const property = propertyForViewportClass(kind);
        if (property && hasNativeViewportUnit(rule.style.getPropertyValue(property))) return true;
      }
    }
    if (rule.cssRules && cssRulesStyleViewportFallbackTargetsNatively(rule.cssRules, scan)) return true;
  }
  return false;
}
function styleSheetStylesViewportFallbackTargetsNatively(sheet, scan) {
  if (sheet.disabled || !cssMediaApplies(sheet.media)) return false;
  let rules;
  try {
    rules = sheet.cssRules;
  } catch {
    if (!sheet.href || !sheet.href.startsWith("https://fonts.googleapis.com/") && !isAllowedFontStylesheetHref(sheet.href, true)) {
      scan.unreadable = true;
    }
    return false;
  }
  return cssRulesStyleViewportFallbackTargetsNatively(rules, scan);
}
function inlineStylesKeepViewportFallbackTargetsNative() {
  const coveredClass = /^((?:min-|max-)?[hw])-(?:(?:screen|[dsl]vh)$|\[)/;
  return Array.from(document.querySelectorAll("[class][style]")).some(
    (el) => Array.from(el.classList).some((token2) => {
      const property = propertyForViewportClass(coveredClass.exec(token2)?.[1] ?? "");
      return property !== null && hasNativeViewportUnit(el.style.getPropertyValue(property));
    })
  );
}
function syncViewportClassFallbackGate() {
  const scan = { unreadable: false };
  const native = [...Array.from(document.styleSheets), ...document.adoptedStyleSheets ?? []].some(
    (sheet) => styleSheetStylesViewportFallbackTargetsNatively(sheet, scan)
  ) || inlineStylesKeepViewportFallbackTargetsNative();
  const level = native ? "all" : scan.unreadable ? "named" : null;
  const html = document.documentElement;
  const attribute = "data-mercury-native-viewport-css";
  if (level === null) html.removeAttribute(attribute);
  else if (html.getAttribute(attribute) !== level) html.setAttribute(attribute, level);
  return native;
}
function syncVirtualViewportClassRules() {
  if (document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") return;
  const native = syncViewportClassFallbackGate();
  syncExpandedScrollingShells();
  const rules = /* @__PURE__ */ new Map();
  const elements = native ? document.body?.querySelectorAll("[class]") ?? [] : [];
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    for (const token2 of Array.from(el.classList)) {
      const match = /^(min-h|max-h|h|min-w|max-w|w)-\[(.+)\]$/.exec(token2);
      if (!match) continue;
      const property = propertyForViewportClass(match[1]);
      if (!property) continue;
      const value = replaceVirtualViewportUnits(decodeTailwindArbitraryValue(match[2]));
      if (!value) continue;
      rules.set(
        token2 + property,
        'html[data-mercury-expanded-route="true"] .' + escapeCssClassToken(token2) + " { " + property + ": " + value + " !important; }"
      );
    }
  }
  ensurePageMeasureViewportDynamicStyle().textContent = Array.from(rules.values()).join("\n");
  pageMeasureViewportRuleLastSyncAt = Date.now();
}
function scheduleVirtualViewportClassRulesSync() {
  if (document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") return;
  const elapsed = Date.now() - pageMeasureViewportRuleLastSyncAt;
  if (elapsed >= PAGE_MEASURE_VIEWPORT_RULE_SYNC_INTERVAL_MS) {
    if (pageMeasureViewportRuleSyncTimer != null) {
      window.clearTimeout(pageMeasureViewportRuleSyncTimer);
      pageMeasureViewportRuleSyncTimer = null;
    }
    syncVirtualViewportClassRules();
    return;
  }
  if (pageMeasureViewportRuleSyncTimer != null) return;
  pageMeasureViewportRuleSyncTimer = window.setTimeout(() => {
    pageMeasureViewportRuleSyncTimer = null;
    syncVirtualViewportClassRules();
  }, PAGE_MEASURE_VIEWPORT_RULE_SYNC_INTERVAL_MS - elapsed);
}
function setExpandedViewportBaseline(enabled) {
  if (enabled) {
    if (expandedScrollRestoreTimer != null) {
      window.clearTimeout(expandedScrollRestoreTimer);
      expandedScrollRestoreTimer = null;
    }
    ensurePageMeasureViewportStyle();
    applyViewportBaselineVars();
    document.documentElement.setAttribute("data-mercury-expanded-route", "true");
    syncVirtualViewportClassRules();
    syncAnimationPauseState();
    return;
  }
  cancelViewportAnimationSettleUnlessInspectOwned();
  document.documentElement.removeAttribute("data-mercury-expanded-route");
  for (const [shell, main] of expandedScrollingShells) {
    shell.removeAttribute("data-mercury-expanded-scroll-shell");
    main.removeAttribute("data-mercury-expanded-scroll-main");
  }
  expandedScrollingShells.clear();
  document.documentElement.removeAttribute("data-mercury-native-viewport-css");
  clearViewportBaselineVars();
  if (pageMeasureViewportRuleSyncTimer != null) {
    window.clearTimeout(pageMeasureViewportRuleSyncTimer);
    pageMeasureViewportRuleSyncTimer = null;
  }
  if (pageMeasureViewportDynamicStyleEl) pageMeasureViewportDynamicStyleEl.textContent = "";
  restoreExpandedScrollOffsets();
  expandedScrollRestoreTimer = window.setTimeout(() => {
    expandedScrollOffsets.clear();
    expandedScrollRestoreTimer = null;
  }, 2e3);
  syncAnimationPauseState();
  if (!inspectEnabled) clearInspectRevealSnapshots();
}
function updatePageMeasureViewportBaseline(width, height) {
  if (typeof width === "number" && Number.isFinite(width)) {
    pageMeasureViewportBaselineWidth = Math.max(1, Math.ceil(width));
  }
  if (typeof height === "number" && Number.isFinite(height)) {
    pageMeasureViewportBaselineHeight = Math.max(1, Math.ceil(height));
  }
  if (document.documentElement.getAttribute("data-mercury-expanded-route") === "true") {
    applyViewportBaselineVars();
    syncVirtualViewportClassRules();
  }
}
function hasDirectVisibleText(el) {
  for (let i = 0; i < el.childNodes.length; i++) {
    const node = el.childNodes[i];
    if (node.nodeType === Node.TEXT_NODE && node.textContent?.trim()) return true;
  }
  return false;
}
function measureDirectVisibleTextBottom(el, scrollY) {
  let bottom = null;
  for (let i = 0; i < el.childNodes.length; i++) {
    const node = el.childNodes[i];
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent?.trim()) continue;
    const range = document.createRange();
    try {
      range.selectNodeContents(node);
      const rect = range.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const elementBottom = rect.bottom + scrollY;
        if (Number.isFinite(elementBottom)) {
          bottom = Math.max(bottom ?? 0, elementBottom);
        }
      }
    } finally {
      range.detach();
    }
  }
  return bottom == null ? null : Math.ceil(bottom);
}
function isPageMeasureSemanticTarget(el) {
  const tag = el.tagName;
  if (PAGE_MEASURE_TAGS.has(tag)) return true;
  if (el.isContentEditable) return true;
  const role = el.getAttribute("role");
  if (role === "img" || role === "button" || role === "link" || role === "form" || role === "list" || role === "listitem" || role === "textbox") {
    return true;
  }
  return false;
}
function isPageMeasureTarget(el) {
  return isPageMeasureSemanticTarget(el) || hasDirectVisibleText(el);
}
function isDecorativeMediaMeasureTarget(el, rect, style) {
  const tag = el.tagName;
  const role = el.getAttribute("role");
  const isMedia = tag === "CANVAS" || tag === "IMG" || tag === "PICTURE" || tag === "VIDEO" || tag === "SVG" || role === "img";
  if (!isMedia) return false;
  if (el.getAttribute("aria-hidden") === "true") return true;
  if (role === "presentation" || role === "none") return true;
  if (style.position === "absolute" || style.pointerEvents === "none") {
    return true;
  }
  const viewportHeight = Math.max(
    1,
    window.innerHeight || 0,
    window.visualViewport?.height || 0,
    document.documentElement?.clientHeight || 0
  );
  const fillsViewportHeight = rect.height >= viewportHeight * 0.78 && rect.top <= viewportHeight * 0.25;
  if (!fillsViewportHeight) return false;
  const objectFit = style.objectFit;
  const behavesLikeBackground = objectFit === "cover" || objectFit === "fill";
  return behavesLikeBackground;
}
function currentViewportHeight() {
  return Math.max(
    1,
    window.innerHeight || 0,
    window.visualViewport?.height || 0,
    document.documentElement?.clientHeight || 0
  );
}
function documentScrollHeight() {
  return Math.max(
    1,
    document.documentElement?.scrollHeight || 0,
    document.body?.scrollHeight || 0
  );
}
function isViewportFeedbackHeight(contentBottom) {
  const viewportHeight = currentViewportHeight();
  if (viewportHeight <= pageMeasureViewportBaselineHeight * 1.25) return false;
  return documentScrollHeight() <= viewportHeight + PAGE_MEASURE_VIEWPORT_FEEDBACK_EPSILON && contentBottom >= viewportHeight * 0.75;
}
function hasViewportExpandedFromInitial() {
  return currentViewportHeight() > pageMeasureViewportBaselineHeight + PAGE_MEASURE_VIEWPORT_FEEDBACK_EPSILON;
}
function measureContentBottom() {
  const scrollY = window.scrollY || window.pageYOffset || 0;
  let bottom = 0;
  const elements = document.body?.querySelectorAll("*") ?? [];
  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    const tag = el.tagName;
    if (tag === "SCRIPT" || tag === "STYLE" || tag === "LINK" || tag === "META") continue;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) continue;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden") continue;
    if (style.position === "fixed") continue;
    if (isDecorativeMediaMeasureTarget(el, rect, style)) continue;
    if (!isPageMeasureTarget(el)) continue;
    const directTextBottom = measureDirectVisibleTextBottom(el, scrollY);
    const elementBottom = directTextBottom != null && !isPageMeasureSemanticTarget(el) ? directTextBottom : rect.bottom + scrollY;
    if (Number.isFinite(elementBottom)) bottom = Math.max(bottom, elementBottom);
  }
  return Math.ceil(bottom);
}
function clampPageMeasureHeight(height) {
  if (document.documentElement.getAttribute("data-mercury-expanded-route") === "true") {
    const measured = Number.isFinite(height) ? Math.min(PAGE_MEASURE_MAX_HEIGHT, Math.ceil(height)) : 0;
    return Math.max(pageMeasureViewportBaselineHeight, measured);
  }
  if (!Number.isFinite(height)) return PAGE_MEASURE_MIN_HEIGHT;
  return Math.min(
    PAGE_MEASURE_MAX_HEIGHT,
    Math.max(PAGE_MEASURE_MIN_HEIGHT, Math.ceil(height))
  );
}
function resolveExpandedRouteHeight(path, measuredHeight, stableRouteHeight) {
  const candidateHeight = clampPageMeasureHeight(
    measuredHeight || pageMeasureViewportBaselineHeight
  );
  if (stableRouteHeight != null && Math.abs(candidateHeight - stableRouteHeight) <= PAGE_MEASURE_STABLE_CHANGE_EPSILON) {
    pageMeasureSettleStates.delete(path);
    return stableRouteHeight;
  }
  const previous = pageMeasureSettleStates.get(path);
  const attempts = (previous?.attempts ?? 0) + 1;
  const minHeight = previous ? Math.min(previous.minHeight, candidateHeight) : candidateHeight;
  const maxHeight = previous ? Math.max(previous.maxHeight, candidateHeight) : candidateHeight;
  const remainsInSettleRange = maxHeight - minHeight <= PAGE_MEASURE_STABLE_CHANGE_EPSILON;
  const nextState = remainsInSettleRange ? {
    minHeight,
    maxHeight,
    count: (previous?.count ?? 0) + 1,
    attempts,
    exhausted: attempts >= PAGE_MEASURE_MAX_SETTLE_ATTEMPTS
  } : {
    minHeight: candidateHeight,
    maxHeight: candidateHeight,
    count: 1,
    attempts,
    exhausted: attempts >= PAGE_MEASURE_MAX_SETTLE_ATTEMPTS
  };
  pageMeasureSettleStates.set(path, nextState);
  if (nextState.count >= PAGE_MEASURE_STABLE_CHANGE_COUNT) {
    stablePageHeights.set(path, candidateHeight);
    pageMeasureSettleStates.delete(path);
    return candidateHeight;
  }
  if (!nextState.exhausted) schedulePageSizePublish(80);
  return stableRouteHeight ?? null;
}
function measurePageSize() {
  const doc = document.documentElement;
  const body = document.body;
  const path = normalizePagePath(pinnedRoutePath ?? location.pathname ?? "/");
  const width = Math.max(
    1,
    window.innerWidth || 0,
    window.visualViewport?.width || 0,
    doc?.clientWidth || 0,
    body?.clientWidth || 0
  );
  const viewportExpanded = hasViewportExpandedFromInitial();
  const contentBottom = measureContentBottom();
  let expandedShellBottom = 0;
  for (const shell of expandedScrollingShells.keys()) {
    if (shell.isConnected) {
      expandedShellBottom = Math.max(
        expandedShellBottom,
        shell.getBoundingClientRect().bottom + (window.scrollY || window.pageYOffset || 0)
      );
    }
  }
  const layoutHeight = documentScrollHeight();
  const stableRouteHeight = stablePageHeights.get(path);
  const contentHeight = Math.max(contentBottom, expandedShellBottom) > 0 ? Math.max(contentBottom, expandedShellBottom) + PAGE_MEASURE_BOTTOM_PADDING : 0;
  const emptyPageFeedback = contentHeight === 0 && doc?.getAttribute("data-mercury-expanded-route") === "true" && layoutHeight <= currentViewportHeight() + PAGE_MEASURE_VIEWPORT_FEEDBACK_EPSILON;
  const viewportFeedback = isViewportFeedbackHeight(contentBottom) && expandedShellBottom <= (stableRouteHeight ?? pageMeasureViewportBaselineHeight) || emptyPageFeedback;
  const measuredHeight = contentHeight || layoutHeight + PAGE_MEASURE_BOTTOM_PADDING;
  let rawHeight;
  if (viewportExpanded) {
    rawHeight = viewportFeedback ? stableRouteHeight ?? null : resolveExpandedRouteHeight(path, measuredHeight, stableRouteHeight);
  } else if (viewportFeedback) {
    rawHeight = stableRouteHeight ?? (contentHeight || pageMeasureViewportBaselineHeight);
  } else {
    rawHeight = measuredHeight;
  }
  if (rawHeight == null) {
    return null;
  }
  const height = clampPageMeasureHeight(rawHeight);
  if (!viewportExpanded && !viewportFeedback) {
    stablePageHeights.set(path, height);
    pageMeasureSettleStates.set(path, {
      minHeight: height,
      maxHeight: height,
      count: 0,
      attempts: 0,
      exhausted: false
    });
  }
  return {
    path,
    width: Math.ceil(width),
    height: Math.ceil(height)
  };
}
function publishPageSize() {
  try {
    scheduleVirtualViewportClassRulesSync();
    restoreExpandedScrollOffsets();
    if (pageSizeHostFrozen || pageSizeHmrFrozen) return;
    const pageSize = measurePageSize();
    if (pageSize) post({ source: "mercury-bridge", type: "page-size", ...pageSize });
  } catch {
  }
}
var pageSizePublishTimers = /* @__PURE__ */ new Map();
function cancelScheduledPageSizePublishes() {
  for (const timer of pageSizePublishTimers.values()) window.clearTimeout(timer);
  pageSizePublishTimers.clear();
}
function schedulePageSizePublish(delay = 80) {
  const existing = pageSizePublishTimers.get(delay);
  if (existing != null) clearTimeout(existing);
  const timer = window.setTimeout(() => {
    pageSizePublishTimers.delete(delay);
    bridgeRequestAnimationFrame(() => {
      publishPageSize();
      schedulePositionSync();
    });
  }, delay);
  pageSizePublishTimers.set(delay, timer);
}
function scheduleSettledPageSizePublish() {
  schedulePageSizePublish(80);
  schedulePageSizePublish(250);
  schedulePageSizePublish(600);
  schedulePageSizePublish(1200);
}
function freezePageSizeForHmr() {
  pageSizeHmrFrozen = true;
  if (pageSizeHmrSettleTimer != null) {
    window.clearTimeout(pageSizeHmrSettleTimer);
    pageSizeHmrSettleTimer = null;
  }
  if (pageSizeHmrWatchdogTimer != null) window.clearTimeout(pageSizeHmrWatchdogTimer);
  pageSizeHmrWatchdogTimer = window.setTimeout(() => {
    pageSizeHmrWatchdogTimer = null;
    releasePageSizeAfterHmr();
  }, PAGE_SIZE_HMR_MAX_FREEZE_MS);
  cancelScheduledPageSizePublishes();
}
function releasePageSizeAfterHmr() {
  if (pageSizeHmrSettleTimer != null) {
    window.clearTimeout(pageSizeHmrSettleTimer);
    pageSizeHmrSettleTimer = null;
  }
  if (pageSizeHmrWatchdogTimer != null) {
    window.clearTimeout(pageSizeHmrWatchdogTimer);
    pageSizeHmrWatchdogTimer = null;
  }
  if (!pageSizeHmrFrozen) return;
  pageSizeHmrFrozen = false;
  if (pageSizeHostFrozen) return;
  const path = normalizePagePath(pinnedRoutePath ?? location.pathname ?? "/");
  pageMeasureSettleStates.delete(path);
  scheduleSettledPageSizePublish();
}
function settlePageSizeAfterHmr() {
  if (!pageSizeHmrFrozen) return;
  if (pageSizeHmrSettleTimer != null) window.clearTimeout(pageSizeHmrSettleTimer);
  pageSizeHmrSettleTimer = window.setTimeout(() => {
    pageSizeHmrSettleTimer = null;
    releasePageSizeAfterHmr();
  }, PAGE_SIZE_HMR_SETTLE_MS);
}
function trimRuntimeString(value, maxLength = 500) {
  if (typeof value !== "string") return void 0;
  const normalized = value.trim().replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ");
  return normalized ? normalized.slice(0, maxLength) : void 0;
}
function runtimeErrorFields(value) {
  if (value instanceof Error) {
    return {
      name: trimRuntimeString(value.name, 120),
      message: trimRuntimeString(value.message, 500)
    };
  }
  if (value && typeof value === "object") {
    const record = value;
    return {
      name: trimRuntimeString(record.name, 120),
      message: trimRuntimeString(record.message, 500) ?? trimRuntimeString(String(value), 500)
    };
  }
  return {
    name: typeof value,
    message: trimRuntimeString(String(value), 500)
  };
}
function postRuntimeError(kind, value, locationFields = {}) {
  const fields = runtimeErrorFields(value);
  post({
    source: "mercury-bridge",
    type: "runtime-error",
    kind,
    name: fields.name,
    message: fields.message,
    filename: trimRuntimeString(locationFields.filename, 256),
    lineno: typeof locationFields.lineno === "number" && Number.isFinite(locationFields.lineno) ? Math.max(0, Math.floor(locationFields.lineno)) : void 0,
    colno: typeof locationFields.colno === "number" && Number.isFinite(locationFields.colno) ? Math.max(0, Math.floor(locationFields.colno)) : void 0,
    routePath: appRelativePath(location.pathname)
  });
}
function runMercuryRouteChange(fn) {
  mercuryRouteChangeDepth += 1;
  try {
    fn();
  } finally {
    mercuryRouteChangeDepth -= 1;
  }
}
var TRUSTED_LOCAL_PARENT_HOSTS = /* @__PURE__ */ new Set([
  "localhost",
  "127.0.0.1",
  "[::1]",
  "local.mercury.adobe.com",
  "localhost.adobe.com"
]);
function isTrustedAppParentOrigin(origin) {
  try {
    const parsed = new URL(origin);
    if (parsed.origin !== origin) return false;
    if (parsed.protocol === "https:" && (parsed.hostname === "adobe.com" || parsed.hostname.endsWith(".adobe.com"))) return true;
    return (parsed.protocol === "http:" || parsed.protocol === "https:") && TRUSTED_LOCAL_PARENT_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}
var viewerParentOrigin = null;
var viewerTitleObserver = null;
var lastViewerState = "";
function publishViewerState() {
  if (!viewerParentOrigin) return;
  const state = {
    source: PREVIEW_VIEWER.source,
    type: PREVIEW_VIEWER.state,
    pathname: location.pathname,
    search: location.search,
    hash: location.hash,
    title: document.title.slice(0, PREVIEW_VIEWER.maxTitleLength)
  };
  if (state.pathname.length + state.search.length + state.hash.length > PREVIEW_VIEWER.maxUrlLength) return;
  const serialized = JSON.stringify(state);
  if (serialized === lastViewerState) return;
  try {
    window.parent.postMessage(state, viewerParentOrigin);
    lastViewerState = serialized;
  } catch {
  }
}
function onViewerMessage(e) {
  if (window.parent === window || e.source !== window.parent || !isTrustedAppParentOrigin(e.origin)) return;
  const data = e.data;
  if (!data || typeof data !== "object" || data.source !== PREVIEW_VIEWER.source || data.type !== PREVIEW_VIEWER.hello) return;
  if (viewerParentOrigin !== null && viewerParentOrigin !== e.origin) return;
  viewerParentOrigin = e.origin;
  if (!viewerTitleObserver) {
    viewerTitleObserver = new MutationObserver(publishViewerState);
    viewerTitleObserver.observe(document.head || document.documentElement, { subtree: true, childList: true, characterData: true });
  }
  lastViewerState = "";
  publishViewerState();
}
var trustedParentOrigin = null;
var publishPageStateAfterParentPin = null;
var answerPagesListRequest = null;
var schedulePagesListScan = null;
function postToParent(msg) {
  if (!trustedParentOrigin) return;
  try {
    window.parent?.postMessage(msg, trustedParentOrigin);
  } catch {
  }
}
function post(msg) {
  postToParent(msg);
}
function postBridgeReady() {
  try {
    window.parent?.postMessage({
      source: "mercury-bridge",
      type: "ready",
      version: BRIDGE_VERSION,
      pluginVersion: document.querySelector('meta[name="mercury-viewport-plugin"]')?.getAttribute("content") ?? null,
      // The ready ping uses targetOrigin='*', so expose only the non-sensitive
      // fact the parent needs to repair a satellite full reload. The concrete
      // generated-app route remains private until the parent is authenticated.
      bootedAtHome: originalAppRoutePath === "/",
      docId: bridgeDocId,
      capabilities: {
        elementResizeHandles: true,
        elementMoveReorder: true,
        resizeFeatureGate: true,
        directManipulationGestures: true,
        componentCallSiteMetadata: true,
        // The phone Preview handshake and scroll relay. The name is kept: the web reads it to tell a
        // current bridge from one it should refresh.
        mobilePreviewNavigation: true,
        // True only when the Vite viewport plugin injected the synchronous head font-preview script.
        fontPreview: Boolean(document.querySelector("script[data-mercury-font-preview]"))
      }
    }, "*");
  } catch {
  }
}
function postHmrSettled(editVerificationId) {
  cleanupCommittedSvgPreviews();
  hmrRevision += 1;
  post({
    source: "mercury-bridge",
    type: "hmr-settled",
    documentId: hmrDocumentId,
    revision: hmrRevision,
    routePath: appRelativePath(location.pathname),
    ...editVerificationId ? { editVerificationId } : {}
  });
  if (inspectEnabled && !hmrLayersPublished) {
    hmrLayersPublished = true;
    publishBentoScene();
  }
}
function postHmrRevisionSnapshot() {
  post({
    source: "mercury-bridge",
    type: "hmr-settled",
    documentId: hmrDocumentId,
    revision: hmrRevision,
    routePath: appRelativePath(location.pathname)
  });
}
function clearEditHmrBridgeState(editVerificationId) {
  const pending = pendingEditHmrSignals.get(editVerificationId);
  if (pending) clearTimeout(pending.timer);
  pendingEditHmrSignals.delete(editVerificationId);
  const receipt = editHmrMarkerReceipts.get(editVerificationId);
  if (receipt) clearTimeout(receipt.expiryTimer);
  editHmrMarkerReceipts.delete(editVerificationId);
  for (const [markerId, batch] of editHmrMarkerBatches) {
    batch.markers = batch.markers.filter((marker) => marker.verificationId !== editVerificationId);
    if (batch.markers.length > 0) continue;
    clearTimeout(batch.expiryTimer);
    editHmrMarkerBatches.delete(markerId);
  }
}
function editHmrMarkerReceipt(editVerificationId) {
  const existing = editHmrMarkerReceipts.get(editVerificationId);
  if (existing) return existing;
  const expiryTimer = setTimeout(() => {
    const current = editHmrMarkerReceipts.get(editVerificationId);
    if (current?.expiryTimer !== expiryTimer) return;
    editHmrMarkerReceipts.delete(editVerificationId);
  }, EDIT_HMR_MARKER_MAX_AGE_MS);
  const created = {
    appliedFiles: /* @__PURE__ */ new Set(),
    failedFiles: /* @__PURE__ */ new Set(),
    expiryTimer
  };
  editHmrMarkerReceipts.set(editVerificationId, created);
  return created;
}
function maybePostCorrelatedHmr(editVerificationId) {
  const pending = pendingEditHmrSignals.get(editVerificationId);
  if (!pending) return;
  if (pending.fullReload) return;
  const receipt = editHmrMarkerReceipts.get(editVerificationId);
  if (!receipt) return;
  for (const file of pending.expectedFiles) {
    if (receipt.failedFiles.has(file)) {
      clearEditHmrBridgeState(editVerificationId);
      post({
        source: "mercury-bridge",
        type: "edit-hmr-unconfirmed",
        editVerificationId,
        routePath: appRelativePath(location.pathname)
      });
      return;
    }
    if (!receipt.appliedFiles.has(file)) return;
  }
  clearEditHmrBridgeState(editVerificationId);
  bridgeRequestAnimationFrame(() => {
    bridgeRequestAnimationFrame(() => postHmrSettled(editVerificationId));
  });
}
function rememberPendingEditHmr(editVerificationId, expectedFiles, fullReload = false) {
  const previous = pendingEditHmrSignals.get(editVerificationId);
  if (previous) clearTimeout(previous.timer);
  const timer = setTimeout(() => {
    if (pendingEditHmrSignals.get(editVerificationId)?.timer !== timer) return;
    clearEditHmrBridgeState(editVerificationId);
  }, EDIT_HMR_APPLY_TIMEOUT_MS);
  pendingEditHmrSignals.set(editVerificationId, {
    expectedFiles: new Set(expectedFiles),
    fullReload,
    timer
  });
  maybePostCorrelatedHmr(editVerificationId);
}
function rememberEditHmrMarkers(payload, failed) {
  const markers = payload && typeof payload === "object" && Array.isArray(payload.markers) ? payload.markers : [];
  const validMarkers = [];
  for (const marker of markers) {
    if (!marker || typeof marker !== "object") continue;
    const verificationId = typeof marker.verificationId === "string" ? marker.verificationId : "";
    const rawFiles = marker.files;
    if (!EDIT_HMR_VERIFICATION_ID_RE.test(verificationId) || !Array.isArray(rawFiles)) continue;
    const files = rawFiles.filter((file) => typeof file === "string" && file.length > 0 && file.length <= 4096);
    if (files.length === 0 || files.length !== rawFiles.length) continue;
    const receipt = editHmrMarkerReceipt(verificationId);
    if (failed) {
      for (const file of files) receipt.failedFiles.add(file);
      maybePostCorrelatedHmr(verificationId);
    } else {
      validMarkers.push({ verificationId, files });
    }
  }
  if (failed || validMarkers.length === 0) return;
  const markerId = payload && typeof payload === "object" && typeof payload.markerId === "string" ? payload.markerId : "";
  if (!EDIT_HMR_MARKER_ID_RE.test(markerId)) return;
  const previous = editHmrMarkerBatches.get(markerId);
  if (previous) clearTimeout(previous.expiryTimer);
  const expiryTimer = setTimeout(() => {
    if (editHmrMarkerBatches.get(markerId)?.expiryTimer === expiryTimer) {
      editHmrMarkerBatches.delete(markerId);
    }
  }, EDIT_HMR_MARKER_MAX_AGE_MS);
  editHmrMarkerBatches.set(markerId, { markers: validMarkers, expiryTimer });
}
function completeQueuedEditHmrMarkers(payload) {
  const markerId = payload && typeof payload === "object" && typeof payload.mercuryEditHmrMarkerId === "string" ? payload.mercuryEditHmrMarkerId : "";
  if (!EDIT_HMR_MARKER_ID_RE.test(markerId)) return;
  const batch = editHmrMarkerBatches.get(markerId);
  if (!batch) return;
  clearTimeout(batch.expiryTimer);
  editHmrMarkerBatches.delete(markerId);
  for (const { verificationId, files } of batch.markers) {
    const receipt = editHmrMarkerReceipt(verificationId);
    for (const file of files) receipt.appliedFiles.add(file);
    maybePostCorrelatedHmr(verificationId);
  }
}
function persistPendingFullReloadEditHmr() {
  const verificationIds = [...pendingEditHmrSignals.entries()].filter(([, pending]) => pending.fullReload).map(([verificationId]) => verificationId);
  if (verificationIds.length === 0) return;
  try {
    sessionStorage.setItem(EDIT_HMR_FULL_RELOAD_STORAGE_KEY, JSON.stringify({
      verificationIds,
      savedAt: Date.now()
    }));
    for (const verificationId of verificationIds) {
      clearEditHmrBridgeState(verificationId);
    }
  } catch {
  }
}
function consumePendingFullReloadEditHmr() {
  try {
    const raw = sessionStorage.getItem(EDIT_HMR_FULL_RELOAD_STORAGE_KEY);
    sessionStorage.removeItem(EDIT_HMR_FULL_RELOAD_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (typeof parsed.savedAt !== "number" || !Number.isFinite(parsed.savedAt) || Date.now() - parsed.savedAt > EDIT_HMR_FULL_RELOAD_MAX_AGE_MS || !Array.isArray(parsed.verificationIds)) return [];
    return [...new Set(parsed.verificationIds.filter(
      (value) => typeof value === "string" && EDIT_HMR_VERIFICATION_ID_RE.test(value)
    ))];
  } catch {
    return [];
  }
}
try {
  import.meta.hot?.on("vite:afterUpdate", (payload) => {
    hmrLayersPublished = false;
    completeQueuedEditHmrMarkers(payload);
    bridgeRequestAnimationFrame(() => {
      bridgeRequestAnimationFrame(() => {
        postHmrSettled();
        settlePageSizeAfterHmr();
      });
    });
  });
  import.meta.hot?.on("vite:beforeUpdate", () => {
    freezePageSizeForHmr();
  });
  import.meta.hot?.on("vite:error", () => {
    settlePageSizeAfterHmr();
  });
  import.meta.hot?.on("vite:beforeFullReload", () => {
    freezePageSizeForHmr();
    persistPendingFullReloadEditHmr();
  });
  import.meta.hot?.on("mercury:edit-hmr-correlation", (payload) => {
    const phase = payload && typeof payload === "object" && typeof payload.phase === "string" ? payload.phase : "";
    if (phase === "before-update" || phase === "vite-error") {
      rememberEditHmrMarkers(payload, phase === "vite-error");
      return;
    }
    const editVerificationId = payload && typeof payload === "object" && typeof payload.verificationId === "string" ? payload.verificationId : null;
    const files = payload && typeof payload === "object" && Array.isArray(payload.files) ? payload.files.filter(
      (file) => typeof file === "string" && file.length > 0 && file.length <= 4096
    ) : [];
    const fullReload = !!payload && typeof payload === "object" && payload.fullReload === true;
    if (phase !== "finish" || !editVerificationId || !EDIT_HMR_VERIFICATION_ID_RE.test(editVerificationId) || !fullReload && files.length === 0) return;
    rememberPendingEditHmr(editVerificationId, files, fullReload);
  });
} catch {
}
for (const editVerificationId of consumePendingFullReloadEditHmr()) {
  bridgeRequestAnimationFrame(() => {
    bridgeRequestAnimationFrame(() => postHmrSettled(editVerificationId));
  });
}
function tailwindColorCustomProperty(value) {
  if (/^(?:(?:slate|gray|neutral|zinc|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)|black|white)$/.test(value)) return "--color-" + value;
  if (/^(?:background|foreground|card(?:-foreground)?|popover(?:-foreground)?|primary(?:-foreground)?|secondary(?:-foreground)?|muted(?:-foreground)?|accent(?:-foreground)?|destructive(?:-foreground)?|border|input|ring|chart-[1-5])$/.test(value)) return "--" + value;
  return "";
}
function resolveBasePaintUtility(el, cs, prefix) {
  const customProperties = Array.from(el.classList).flatMap((token2) => {
    if (!token2.startsWith(prefix) || token2.indexOf(":") !== -1) return [];
    const customProperty = tailwindColorCustomProperty(token2.slice(prefix.length).split("/")[0]);
    return customProperty ? [customProperty] : [];
  });
  if (customProperties.length !== 1) return "";
  return cs.getPropertyValue(customProperties[0]).trim();
}
function resolveBasePaintUtilities(el, cs) {
  const empty = { backgroundColor: "", color: "", borderTopColor: "" };
  if (el.classList.length === 0) return empty;
  return {
    backgroundColor: resolveBasePaintUtility(el, cs, "bg-"),
    color: resolveBasePaintUtility(el, cs, "text-"),
    borderTopColor: resolveBasePaintUtility(el, cs, "border-")
  };
}
function extractCustomProperties(cs) {
  const values = {};
  let count = 0;
  for (let i = 0; i < cs.length && count < 40; i++) {
    const property = cs.item(i);
    if (!property.startsWith("--")) continue;
    values[property] = cs.getPropertyValue(property).trim().slice(0, 512);
    count++;
  }
  return values;
}
var UNIFORM_STYLE_MAX_INSTANCES = 50;
var UNIFORM_STYLE_KEYS = ["opacity", "mixBlendMode"];
function uniformStyleKeysAcrossInstances(el, instances) {
  if (instances.length > UNIFORM_STYLE_MAX_INSTANCES) return [];
  try {
    const own = window.getComputedStyle(el);
    const uniform = new Set(UNIFORM_STYLE_KEYS);
    for (const instance of instances) {
      if (instance === el) continue;
      const other = window.getComputedStyle(instance);
      for (const key of UNIFORM_STYLE_KEYS) {
        if (uniform.has(key) && other[key] !== own[key]) uniform.delete(key);
      }
    }
    return [...uniform];
  } catch {
    return [];
  }
}
function extractComputedStyle(el) {
  try {
    const cs = window.getComputedStyle(el);
    const basePaint = resolveBasePaintUtilities(el, cs);
    return {
      color: cs.color,
      backgroundColor: cs.backgroundColor,
      // Dropped rather than truncated when it exceeds the bound: the panel
      // classifies this string to decide whether a Fill edit may clear the
      // paint, and a truncated tail could hide a `url(...)` raster layer behind
      // a long gradient prefix. Reporting nothing degrades to treating the
      // element as unpainted; reporting a cut value could delete an image.
      backgroundImage: cs.backgroundImage.length > 512 ? "" : cs.backgroundImage,
      backgroundClip: cs.backgroundClip,
      baseBackgroundColor: basePaint.backgroundColor,
      baseColor: basePaint.color,
      baseBorderTopColor: basePaint.borderTopColor,
      borderTopColor: cs.borderTopColor,
      borderTopWidth: cs.borderTopWidth,
      borderTopStyle: cs.borderTopStyle,
      borderTopLeftRadius: cs.borderTopLeftRadius,
      borderTopRightRadius: cs.borderTopRightRadius,
      borderBottomRightRadius: cs.borderBottomRightRadius,
      borderBottomLeftRadius: cs.borderBottomLeftRadius,
      width: cs.width,
      height: cs.height,
      fontSize: cs.fontSize,
      fontFamily: cs.fontFamily,
      fontWeight: cs.fontWeight,
      fontStyle: cs.fontStyle,
      textAlign: cs.textAlign,
      direction: cs.direction,
      boxShadow: cs.boxShadow,
      opacity: cs.opacity,
      mixBlendMode: cs.mixBlendMode,
      overflow: cs.overflow,
      fill: cs.fill,
      objectFit: cs.objectFit,
      scale: cs.scale,
      paddingTop: cs.paddingTop,
      paddingRight: cs.paddingRight,
      paddingBottom: cs.paddingBottom,
      paddingLeft: cs.paddingLeft,
      marginTop: cs.marginTop,
      marginRight: cs.marginRight,
      marginBottom: cs.marginBottom,
      marginLeft: cs.marginLeft,
      customProperties: extractCustomProperties(cs)
    };
  } catch {
    return null;
  }
}
function cachedSvgComputedStyle(element, computedStyles) {
  const existing = computedStyles.get(element);
  if (existing) return existing;
  const computed = getComputedStyle(element);
  computedStyles.set(element, computed);
  return computed;
}
function createSvgExtractionContext(el) {
  return {
    sourceNodes: el.tagName.toLowerCase() === "svg" ? [el, ...Array.from(el.querySelectorAll("*"))] : [el],
    computedStyles: /* @__PURE__ */ new WeakMap()
  };
}
function extractSvgColorFacts(el, context) {
  if (el.tagName.toLowerCase() !== "svg") {
    return { isSingleColorSvg: false, isMultiColorSvg: false };
  }
  try {
    const paintNodes = context.sourceNodes.filter((node) => node !== el && node.matches(
      "path, circle, ellipse, line, polygon, polyline, rect, text, use"
    ));
    const nodes = paintNodes.length > 0 ? paintNodes : [el];
    const colors = /* @__PURE__ */ new Set();
    for (const node of nodes) {
      const fill = cachedSvgComputedStyle(node, context.computedStyles).fill.trim().toLowerCase();
      if (fill && fill !== "none" && fill !== "transparent") colors.add(fill);
    }
    return {
      isSingleColorSvg: colors.size === 1,
      isMultiColorSvg: colors.size > 1
    };
  } catch {
    return { isSingleColorSvg: false, isMultiColorSvg: false };
  }
}
function normalizedFontFamily(value) {
  return value.trim().replace(/^['"]|['"]$/g, "");
}
function normalizedFontWeight(value) {
  const weight = value.trim().toLowerCase();
  const named = {
    normal: "400",
    bold: "700"
  };
  return named[weight] ?? weight;
}
function isNumericFontWeight(value) {
  const numeric = Number(value);
  return Number.isInteger(numeric) && numeric >= 1 && numeric <= 1e3;
}
function extractAvailableTypography(el) {
  try {
    const currentFamily = normalizedFontFamily(
      window.getComputedStyle(el).fontFamily.split(",")[0] || ""
    );
    const families = /* @__PURE__ */ new Set();
    const weights = /* @__PURE__ */ new Set();
    const weightsByFamily = /* @__PURE__ */ new Map();
    if (currentFamily) families.add(currentFamily);
    const renderedNodes = Array.from(document.querySelectorAll("[data-oid]")).slice(0, 1e3);
    for (const node of renderedNodes) {
      const nodeStyle = window.getComputedStyle(node);
      const family = normalizedFontFamily(nodeStyle.fontFamily.split(",")[0] || "");
      if (!family) continue;
      families.add(family);
      const observedWeight = normalizedFontWeight(nodeStyle.fontWeight);
      if (isNumericFontWeight(observedWeight)) {
        const familyWeights = weightsByFamily.get(family) ?? /* @__PURE__ */ new Set();
        familyWeights.add(observedWeight);
        weightsByFamily.set(family, familyWeights);
      }
    }
    const declaredFaces = Array.from(
      document.fonts
    );
    for (const face of declaredFaces) {
      const family = normalizedFontFamily(face.family);
      if (!family) continue;
      const weight = normalizedFontWeight(face.weight);
      if (isNumericFontWeight(weight)) {
        const familyWeights = weightsByFamily.get(family) ?? /* @__PURE__ */ new Set();
        familyWeights.add(weight);
        weightsByFamily.set(family, familyWeights);
      }
      if (family.toLowerCase() === currentFamily.toLowerCase()) {
        if (isNumericFontWeight(weight)) weights.add(weight);
      }
    }
    const currentWeight = normalizedFontWeight(window.getComputedStyle(el).fontWeight);
    if (isNumericFontWeight(currentWeight)) {
      weights.add(currentWeight);
      if (currentFamily) {
        const familyWeights = weightsByFamily.get(currentFamily) ?? /* @__PURE__ */ new Set();
        familyWeights.add(currentWeight);
        weightsByFamily.set(currentFamily, familyWeights);
      }
    }
    const availableFontWeightsByFamily = {};
    for (const family of families) {
      const familyWeights = weightsByFamily.get(family);
      if (familyWeights?.size) {
        availableFontWeightsByFamily[family] = Array.from(familyWeights).sort((a, b) => Number(a) - Number(b));
      }
    }
    return {
      availableFonts: Array.from(families).sort((a, b) => a.localeCompare(b)),
      availableFontWeights: Array.from(weights).sort((a, b) => Number(a) - Number(b)),
      availableFontWeightsByFamily
    };
  } catch {
    return { availableFonts: [], availableFontWeights: [], availableFontWeightsByFamily: {} };
  }
}
function bridgePaintAlpha(color) {
  const value = color.trim().toLowerCase();
  if (!value || value === "transparent") return 0;
  const open = value.indexOf("(");
  const close = value.lastIndexOf(")");
  if (open === -1 || close <= open) return 1;
  const inner = value.slice(open + 1, close);
  const slash = inner.lastIndexOf("/");
  let rawAlpha = "";
  if (slash !== -1) {
    rawAlpha = inner.slice(slash + 1).trim();
  } else {
    const channels = inner.split(",");
    if (channels.length >= 4) rawAlpha = (channels[3] || "").trim();
  }
  if (!rawAlpha) return 1;
  const alpha = rawAlpha.endsWith("%") ? Number(rawAlpha.slice(0, -1)) / 100 : Number(rawAlpha);
  return Number.isFinite(alpha) ? Math.max(0, Math.min(1, alpha)) : 1;
}
function bridgeGradientPaintColor(image) {
  const tokens = image.match(/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)/gi);
  if (!tokens) return null;
  for (const token2 of tokens) {
    if (bridgePaintAlpha(token2) > 0) return token2;
  }
  return null;
}
function extractResolvedBackgroundColor(el) {
  try {
    let current = el;
    while (current) {
      const cs = window.getComputedStyle(current);
      const paintsBox = !cs.backgroundClip.split(",").every((layer) => layer.trim() === "text");
      const image = paintsBox ? cs.backgroundImage.trim() : "none";
      if (image && image !== "none") {
        const raster = image.indexOf("url(");
        const gradient = image.indexOf("gradient(");
        if (raster !== -1 && (gradient === -1 || raster < gradient)) return null;
        const stop = bridgeGradientPaintColor(image);
        if (stop) return stop;
        if (raster !== -1) return null;
      }
      const color = paintsBox ? cs.backgroundColor.trim() : "";
      if (bridgePaintAlpha(color) === 1) return color;
      current = current.parentElement;
    }
  } catch {
  }
  return null;
}
var SELECTION_ATTRIBUTE_NAMES = [
  "id",
  "role",
  "aria-label",
  "aria-labelledby",
  "aria-describedby",
  "aria-current",
  "aria-selected",
  "aria-pressed",
  "aria-checked",
  "data-state",
  "data-selected",
  "data-active",
  "data-variant",
  "href",
  "target",
  "rel",
  "src",
  "alt",
  "title",
  "type",
  "name",
  "value",
  "placeholder",
  // Native intrinsic sizing: an <svg width="24"> is a fixed size the panel has to
  // report as such, and the value lives nowhere else in the selection payload.
  "width",
  "height"
];
function trimSelectionMetadataValue(value) {
  const text = (value ?? "").replace(/\s+/g, " ").trim();
  if (!text) return null;
  return text.length > 240 ? text.slice(0, 239).trimEnd() + "\u2026" : text;
}
function extractAttributes(el) {
  const attrs = {};
  for (const name of SELECTION_ATTRIBUTE_NAMES) {
    const value = trimSelectionMetadataValue(el.getAttribute(name));
    if (value) attrs[name] = value;
  }
  return attrs;
}
var OID_ATTRIBUTE_NAMES = [
  "data-oid",
  "data-oid-shared",
  "data-oid-instance-targetable",
  "data-oid-component-root",
  "data-oid-text-editable",
  "data-oid-text-source",
  "data-oid-style-dynamic",
  "data-oid-classname-dynamic"
];
function extractOidAttributes(el) {
  const attrs = {};
  for (const name of OID_ATTRIBUTE_NAMES) {
    const value = el.getAttribute(name);
    if (value) attrs[name] = value;
  }
  return attrs;
}
function roundRectValue(value) {
  if (!Number.isFinite(value)) return 0;
  return Math.round(value * 100) / 100;
}
function extractRect(el) {
  try {
    const rect = el.getBoundingClientRect();
    return {
      x: roundRectValue(rect.x),
      y: roundRectValue(rect.y),
      width: roundRectValue(rect.width),
      height: roundRectValue(rect.height)
    };
  } catch {
    return null;
  }
}
function extractDomContext(el) {
  const parent = el.parentElement;
  const parentOid = parent?.getAttribute("data-oid") ?? null;
  const parentInstanceIndex = parent && parentOid ? findOidNodes(parentOid).indexOf(parent) : -1;
  let siblingIndex = null;
  let siblingCount = null;
  if (parent) {
    const siblings = Array.from(parent.children);
    siblingCount = siblings.length;
    const index = siblings.indexOf(el);
    siblingIndex = index >= 0 ? index : null;
  }
  return {
    parentTagName: parent ? parent.tagName.toLowerCase() : null,
    parentClassName: parent && typeof parent.className === "string" ? parent.className : null,
    parentOid,
    parentInstanceIndex: parentInstanceIndex >= 0 ? parentInstanceIndex : null,
    childElementCount: el.children.length,
    siblingIndex,
    siblingCount
  };
}
function boundedSemanticText(value) {
  const normalized = value.replace(/\s+/g, " ").trim();
  return normalized ? normalized.slice(0, 512) : void 0;
}
function extractAncestorContext(el) {
  const ancestors = [];
  let current = el.parentElement;
  while (current && current !== document.body && ancestors.length < 4) {
    const oid = current.getAttribute("data-oid");
    if (oid) {
      const directText = boundedSemanticText(readDirectText(current));
      const textContent = boundedSemanticText(current.textContent || "");
      if (directText || textContent) {
        ancestors.push({
          oid,
          tagName: current.tagName.toLowerCase(),
          ...directText ? { directText } : {},
          ...textContent ? { textContent } : {}
        });
      }
    }
    current = current.parentElement;
  }
  return ancestors;
}
function hashLocatorSignature(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return ("00000000" + (hash >>> 0).toString(16)).slice(-8);
}
function elementChildIndex(el) {
  const parent = el.parentElement;
  if (!parent) return -1;
  return Array.prototype.indexOf.call(parent.children, el);
}
function locatorSiblingSignature(parent) {
  return Array.from(parent.children).map((child) => child.tagName.toLowerCase()).join(",");
}
function extractInstanceLocator(el) {
  const path = [];
  const signature = [];
  const sourceSignature = [];
  let ownAnchor = null;
  let current = el;
  while (current && current !== document.body) {
    const parent = current.parentElement;
    if (!parent) break;
    const index = elementChildIndex(current);
    if (index < 0) break;
    path.unshift(index);
    const tag = current.tagName.toLowerCase();
    const rawAnchor = current.getAttribute("data-oid-anchor") ?? "";
    const anchor = MERCURY_OID_ANCHOR_RE.test(rawAnchor) ? rawAnchor : "";
    if (ownAnchor === null && current.getAttribute("data-oid")) ownAnchor = anchor;
    const shape = ":" + index + "|" + locatorSiblingSignature(parent);
    signature.unshift(tag + ":" + (current.getAttribute("data-oid") || "") + shape);
    sourceSignature.unshift(tag + ":" + anchor + shape);
    current = parent;
  }
  const fingerprint = "v1-" + hashLocatorSignature(signature.join("/"));
  if (!ownAnchor) return { path, fingerprint };
  return { path, fingerprint, sourceFingerprint: "s1-" + hashLocatorSignature(sourceSignature.join("/")) };
}
function parseInstanceLocator(value) {
  if (!value || typeof value !== "object") return null;
  const raw = value;
  if (!Array.isArray(raw.path) || raw.path.length > 128) return null;
  if (!raw.path.every((part) => typeof part === "number" && Number.isInteger(part) && part >= 0)) return null;
  if (typeof raw.fingerprint !== "string" || raw.fingerprint.length > 256 || !/^v1-[a-f0-9]{8}$/.test(raw.fingerprint)) return null;
  const loopKeys = parseLoopKeys(raw.loopKeys);
  const sourceFingerprint = typeof raw.sourceFingerprint === "string" && /^s1-[a-f0-9]{8}$/.test(raw.sourceFingerprint) ? raw.sourceFingerprint : void 0;
  return {
    path: raw.path.slice(),
    fingerprint: raw.fingerprint,
    ...sourceFingerprint ? { sourceFingerprint } : {},
    ...loopKeys ? { loopKeys } : {}
  };
}
function findOidInstance(oid, instanceIndex) {
  if (UNTAGGED_TARGET_ID_RE.test(oid)) return resolveUntaggedTarget(oid, instanceIndex);
  const index = typeof instanceIndex === "number" && Number.isInteger(instanceIndex) && instanceIndex >= 0 ? instanceIndex : 0;
  return findOidNodes(oid)[index] ?? null;
}
function collectSvgPreviewFragmentReferences(root) {
  const references = /* @__PURE__ */ new Set();
  const collectValue = (value, allowDirectReference = false) => {
    if (allowDirectReference) {
      const directReference = value.trim();
      const fragmentAt = directReference.lastIndexOf("#");
      if (fragmentAt >= 0 && fragmentAt < directReference.length - 1) {
        references.add(directReference.slice(fragmentAt + 1));
      }
    }
    const urlPattern = /url\(\s*(['"]?)(.*?)\1\s*\)/gi;
    let match;
    while ((match = urlPattern.exec(value)) !== null) {
      const resource = match[2] || "";
      const fragmentAt = resource.lastIndexOf("#");
      if (fragmentAt >= 0 && fragmentAt < resource.length - 1) {
        references.add(resource.slice(fragmentAt + 1));
      }
    }
  };
  for (const element of [root, ...Array.from(root.querySelectorAll("*"))]) {
    for (const attribute of Array.from(element.attributes)) {
      collectValue(attribute.value, attribute.localName.toLowerCase() === "href");
    }
    if (element.tagName.toLowerCase() === "style") collectValue(element.textContent || "");
  }
  return Array.from(references);
}
function appendExternalSvgPreviewResources(preview, sourceRoot) {
  const knownIds = new Set(
    [preview, ...Array.from(preview.querySelectorAll("[id]"))].map((element) => element.getAttribute("id")).filter((id) => Boolean(id))
  );
  const queuedIds = new Set(collectSvgPreviewFragmentReferences(preview));
  const queue = Array.from(queuedIds);
  let resourceDefs = null;
  let resourceCount = 0;
  const MAX_EXTERNAL_SVG_PREVIEW_RESOURCES = 256;
  while (queue.length > 0 && resourceCount < MAX_EXTERNAL_SVG_PREVIEW_RESOURCES) {
    const id = queue.shift();
    if (!id || knownIds.has(id)) continue;
    knownIds.add(id);
    const source = document.getElementById(id);
    if (!(source instanceof SVGElement) || source === sourceRoot || sourceRoot.contains(source)) continue;
    if (!resourceDefs) {
      resourceDefs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
      preview.insertBefore(resourceDefs, preview.firstChild);
    }
    const clone = source.cloneNode(true);
    resourceDefs.appendChild(clone);
    resourceCount += 1;
    for (const nested of [clone, ...Array.from(clone.querySelectorAll("[id]"))]) {
      const nestedId = nested.getAttribute("id");
      if (nestedId) knownIds.add(nestedId);
    }
    for (const referencedId of collectSvgPreviewFragmentReferences(clone)) {
      if (!knownIds.has(referencedId) && !queuedIds.has(referencedId)) {
        queuedIds.add(referencedId);
        queue.push(referencedId);
      }
    }
  }
}
function extractSvgPreviewMarkup(el, context) {
  if (el.tagName.toLowerCase() !== "svg") return null;
  const preview = el.cloneNode(true);
  const originalMarkup = preview.outerHTML;
  const sourceNodes = context.sourceNodes;
  const previewNodes = [preview, ...Array.from(preview.querySelectorAll("*"))];
  const previewStyleProperties = [
    "display",
    "visibility",
    "opacity",
    "fill",
    "fill-opacity",
    "fill-rule",
    "stroke",
    "stroke-width",
    "stroke-opacity",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-dasharray",
    "stroke-dashoffset",
    "paint-order",
    "vector-effect",
    "clip-path",
    "mask",
    "marker-start",
    "marker-mid",
    "marker-end",
    "stop-color",
    "stop-opacity",
    "transform",
    "transform-origin",
    "font-family",
    "font-size",
    "font-style",
    "font-weight",
    "text-anchor"
  ];
  const inheritedPreviewProperties = /* @__PURE__ */ new Set([
    "visibility",
    "fill",
    "fill-opacity",
    "fill-rule",
    "stroke",
    "stroke-width",
    "stroke-opacity",
    "stroke-linecap",
    "stroke-linejoin",
    "stroke-miterlimit",
    "stroke-dasharray",
    "stroke-dashoffset",
    "paint-order",
    "marker-start",
    "marker-mid",
    "marker-end",
    "font-family",
    "font-size",
    "font-style",
    "font-weight",
    "text-anchor"
  ]);
  const previewPropertyDefaults = {
    display: "inline",
    visibility: "visible",
    opacity: "1",
    fill: "rgb(0, 0, 0)",
    "fill-opacity": "1",
    "fill-rule": "nonzero",
    stroke: "none",
    "stroke-width": "1px",
    "stroke-opacity": "1",
    "stroke-linecap": "butt",
    "stroke-linejoin": "miter",
    "stroke-miterlimit": "4",
    "stroke-dasharray": "none",
    "stroke-dashoffset": "0px",
    "paint-order": "normal",
    "vector-effect": "none",
    "clip-path": "none",
    mask: "none",
    "marker-start": "none",
    "marker-mid": "none",
    "marker-end": "none",
    "stop-color": "rgb(0, 0, 0)",
    "stop-opacity": "1",
    transform: "none",
    "transform-origin": "0px 0px",
    "font-style": "normal",
    "font-weight": "400",
    "text-anchor": "start"
  };
  if (sourceNodes.length === previewNodes.length && sourceNodes.length <= 2e3) {
    sourceNodes.forEach((source, index) => {
      const target = previewNodes[index];
      if (!(target instanceof SVGElement)) return;
      const computed = cachedSvgComputedStyle(source, context.computedStyles);
      const parent = source === el ? null : source.parentElement;
      const parentComputed = parent && el.contains(parent) ? cachedSvgComputedStyle(parent, context.computedStyles) : null;
      const renderedTransform = computed.getPropertyValue("transform").trim();
      previewStyleProperties.forEach((property) => {
        const value = computed.getPropertyValue(property).trim();
        if (!value || value.length > 500) return;
        if (property === "transform-origin" && (!renderedTransform || renderedTransform === "none")) return;
        const inheritedValue = inheritedPreviewProperties.has(property) ? parentComputed?.getPropertyValue(property).trim() : "";
        const baseline = inheritedValue || previewPropertyDefaults[property] || "";
        if (value === baseline) return;
        const selfContainedValue = value.replace(
          /url\(\s*(['"]?)(.*?)\1\s*\)/gi,
          (_match, _quote, resource) => {
            const fragmentAt = resource.lastIndexOf("#");
            return fragmentAt >= 0 ? "url(#" + resource.slice(fragmentAt + 1) + ")" : "none";
          }
        );
        target.style.setProperty(property, selfContainedValue);
      });
    });
  }
  appendExternalSvgPreviewResources(preview, el);
  const markup = preview.outerHTML;
  if (markup.length <= 2e5) return markup;
  return originalMarkup.length <= 2e5 ? originalMarkup : null;
}
function dynamicRegistration(el) {
  if (!dynamicControlsEnabled || el.getAttribute(DYNAMIC_CONTROLS_SOURCE_ATTRIBUTE) !== "true" || el.getAttribute("data-oid-shared") === "true" || el.hasAttribute("data-oid-component")) return null;
  const oid = el.getAttribute("data-oid");
  const raw = el.getAttribute(DYNAMIC_CONTROLS_ATTRIBUTE);
  return oid && findOidNodes(oid).length === 1 && parseDynamicControls(raw) ? raw : null;
}
var dynamicFeatureObserver = null;
function syncDynamicFeatureObserver() {
  dynamicFeatureObserver?.disconnect();
  dynamicFeatureObserver = null;
  if (!dynamicControlsEnabled) return;
  dynamicFeatureObserver = new MutationObserver(() => publishDynamicFeatures());
  dynamicFeatureObserver.observe(document.documentElement, {
    subtree: true,
    attributes: true,
    attributeFilter: [DYNAMIC_CONTROLS_ATTRIBUTE, DYNAMIC_CONTROLS_SOURCE_ATTRIBUTE, "data-oid"]
  });
}
var lastDynamicFeatures = "";
function publishDynamicFeatures(force = false) {
  if (!dynamicControlsEnabled) return;
  const features = [];
  const nodes = document.querySelectorAll("[" + DYNAMIC_CONTROLS_SOURCE_ATTRIBUTE + '="true"][' + DYNAMIC_CONTROLS_ATTRIBUTE + "][data-oid]");
  let truncated = false;
  for (const node of nodes) {
    const registration = dynamicRegistration(node);
    const oid = node.getAttribute("data-oid");
    if (!oid || !registration) continue;
    if (features.length === DYNAMIC_FEATURE_LIMIT) {
      truncated = true;
      break;
    }
    features.push({ oid, registration });
  }
  const serialized = JSON.stringify({ features, truncated });
  if (!force && serialized === lastDynamicFeatures) return;
  lastDynamicFeatures = serialized;
  post({ source: "mercury-bridge", type: "dynamic-features", features, truncated });
}
function extractProps(el) {
  const loopKeys = computeLoopKeys(el);
  const instancePathForEl = computeReactInstancePath(el);
  const siteLocal = computeSiteLocalCounts(el, el.getAttribute("data-oid"), instancePathForEl);
  const ancestorContext = extractAncestorContext(el);
  const oid = el.getAttribute("data-oid");
  let instanceCount = 1;
  let instanceNodes = [];
  let instanceIndex = 0;
  if (oid) {
    try {
      const matches = findOidNodes(oid);
      instanceNodes = matches;
      instanceCount = matches.length || 1;
      for (let i = 0; i < matches.length; i++) {
        if (matches[i] === el) {
          instanceIndex = i;
          break;
        }
      }
    } catch {
      instanceCount = 1;
      instanceIndex = 0;
    }
  }
  let hasNonTextChildren = false;
  let directTextBuf = "";
  for (let i = 0; i < el.childNodes.length; i++) {
    const child = el.childNodes[i];
    if (child.nodeType === 1) {
      hasNonTextChildren = true;
    } else if (child.nodeType === 3) {
      directTextBuf += child.nodeValue || "";
    }
  }
  const hasMeaningfulDirectText = directTextBuf.trim().length > 0;
  const MAX_DIRECT_TEXT_CHARS = 1e4;
  const isDirectTextTruncated = hasMeaningfulDirectText && directTextBuf.length > MAX_DIRECT_TEXT_CHARS;
  const directTextSegments = isDirectTextTruncated ? [] : readDirectTextSegments(el);
  const semanticStateVariant = selectedStateVariant(el);
  const svgExtractionContext = createSvgExtractionContext(el);
  const svgColorFacts = extractSvgColorFacts(el, svgExtractionContext);
  const svgPreviewMarkup = extractSvgPreviewMarkup(el, svgExtractionContext);
  const availableTypography = extractAvailableTypography(el);
  return {
    routePath: appRelativePath(location.pathname),
    viewport: { width: window.innerWidth, height: window.innerHeight },
    tagName: el.tagName.toLowerCase(),
    className: el.getAttribute("class"),
    attributes: extractAttributes(el),
    dynamicControls: dynamicRegistration(el),
    oidAttributes: extractOidAttributes(el),
    instanceLocator: { ...extractInstanceLocator(el), ...loopKeys?.length ? { loopKeys } : {} },
    rect: extractRect(el),
    domContext: extractDomContext(el),
    textContent: (el.textContent || "").slice(0, 200),
    ancestorContext,
    hasNonTextChildren,
    directText: hasMeaningfulDirectText && !isDirectTextTruncated ? directTextBuf : null,
    directTextSegments,
    directTextStructure: directTextSegments.length > 0 ? readDirectTextStructure(el) : null,
    textSourceStructure: el.getAttribute("data-oid-text-source"),
    directTextTruncated: isDirectTextTruncated,
    styleText: el.getAttribute("style"),
    computedStyle: extractComputedStyle(el),
    semanticStateActive: semanticStateVariant !== null,
    semanticStateVariant,
    // True when the OID stamper marked this JSX node as emitted inside a
    // loop callback (data-oid-shared="true"). We also fall back to
    // instanceCount > 1 so reused components keep showing the
    // multi-instance warning UX in the panel until the new stamper
    // rolls out everywhere; the edit-routing decision still gates on the
    // explicit attribute via the panel-side isSharedSelection check.
    isShared: el.getAttribute("data-oid-shared") === "true" || instanceCount > 1,
    isLoopShared: el.getAttribute("data-oid-shared") === "true",
    // Stamped server-side from the edit pipeline's own predicates: true only
    // when a single rendered instance can provably be targeted. Absent (older
    // bundles) reads as false so the panel fails closed.
    instanceTargetable: el.getAttribute("data-oid-instance-targetable") === "true",
    // True when deleting this element would blank its whole component.
    isComponentRoot: el.getAttribute("data-oid-component-root") === "true",
    callSiteDeletable: el.getAttribute("data-oid-callsite-deletable") === "true",
    callSiteEditable: el.getAttribute("data-oid-callsite-editable") === "true",
    callSiteRequiresSingleInstance: el.getAttribute("data-oid-callsite-single") === "true",
    unstamped: !el.hasAttribute("data-oid"),
    instanceCount,
    instanceIndex,
    // The OID stamper emits data-oid-text-editable="false" for text-source
    // shapes the panel cannot safely map to a single string edit (mixed
    // text+binding, multiple bindings, spread). Absence means "editable".
    textEditable: el.getAttribute("data-oid-text-editable") !== "false",
    dynamicStyleKeys: (el.getAttribute("data-oid-style-dynamic") || "").split(",").filter(Boolean),
    classNameDynamic: el.getAttribute("data-oid-classname-dynamic") === "true",
    ...svgColorFacts,
    supportsInlineSvgReplacement: el.tagName.toLowerCase() === "svg",
    svgPreviewMarkup,
    ...availableTypography,
    resolvedBackgroundColor: extractResolvedBackgroundColor(el),
    // Shared identity of the component this node was rendered from, present
    // only when PascalCase call-site stamping is on. data-oid addresses this
    // one instance; this addresses every instance of the component, which is
    // what group edit targets. Null → no component-level target, so the panel
    // must not offer group edit.
    componentOid: el.getAttribute("data-oid-component"),
    // Capability tokens proven for this element's call site, e.g.
    // ['class','style','text']. Null means "ordinary DOM element" — the panel
    // then behaves exactly as before. A non-null list is exhaustive: anything
    // absent from it was NOT proven and must not be offered.
    editableCapabilities: readCapabilityTokens(el),
    groupWriteProps: (el.getAttribute("data-oid-group-write") || "").split(",").filter(Boolean),
    uniformStyleKeys: uniformStyleKeysAcrossInstances(el, instanceNodes),
    // Slow-tier identification. Consumed by planCallSiteTarget and the frontend
    // delete gate -- see the contract note above FIBER_KEY_PREFIXES.
    instancePath: instancePathForEl,
    siteLocalIndex: siteLocal ? siteLocal.index : null,
    // How many nodes this ONE call site rendered. A non-loop site renders one per
    // render of its owner, so above one means the owner is duplicated and no
    // single instance can be named -- which the ordinal alone cannot express,
    // since the first of three reads 0 just as the only one of one does.
    siteLocalCount: siteLocal ? siteLocal.count : null
  };
}
var UNTAGGED_TARGET_ID_RE = /^(m_[a-f0-9]{10}_\d{4,8}_[a-f0-9]{8})-u(\d+(?:-\d+)*|c[0-9a-z]+)-h([a-f0-9]{6})$/;
var MAX_UNTAGGED_TARGET_ID_LENGTH = 64;
function untaggedTargetOwner(node) {
  return node.parentElement?.closest("[data-oid]") ?? null;
}
function untaggedTargetFingerprint(node) {
  const attributes = Array.from(node.attributes ?? []).filter((attribute) => !attribute.name.startsWith("data-mercury-")).map((attribute) => attribute.name + "=" + attribute.value).join("\0");
  const text = node.tagName + "\0" + attributes + "\0" + (node.textContent ?? "").slice(0, 200);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) hash = Math.imul(hash ^ text.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(16).padStart(8, "0").slice(0, 6);
}
function untaggedTargetId(node) {
  const owner = untaggedTargetOwner(node);
  const ownerOid = owner?.getAttribute("data-oid");
  if (!owner || !ownerOid) return null;
  const path = [];
  for (let current = node; current !== owner; ) {
    const parent = current.parentElement;
    if (!parent) return null;
    path.unshift(Array.prototype.indexOf.call(parent.children, current));
    current = parent;
  }
  const suffix = "-h" + untaggedTargetFingerprint(node);
  const literal = ownerOid + "-u" + path.join("-") + suffix;
  const id = literal.length <= MAX_UNTAGGED_TARGET_ID_LENGTH || path.some((step) => step >= 36) ? literal : ownerOid + "-uc" + path.map((step) => step.toString(36)).join("") + suffix;
  return UNTAGGED_TARGET_ID_RE.test(id) && id.length <= MAX_UNTAGGED_TARGET_ID_LENGTH ? id : null;
}
function resolveUntaggedTarget(id, ownerInstanceIndex) {
  const match = UNTAGGED_TARGET_ID_RE.exec(id);
  if (!match) return null;
  const steps = match[2].startsWith("c") ? Array.from(match[2].slice(1), (step) => parseInt(step, 36)) : match[2].split("-").map(Number);
  let current = findOidInstance(match[1], ownerInstanceIndex);
  for (const step of steps) current = current?.children[step] ?? null;
  return current instanceof HTMLElement && !current.hasAttribute("data-oid") && untaggedTargetFingerprint(current) === match[3] ? current : null;
}
var DomEvidenceManager = class {
  capture(el) {
    const props = extractProps(el);
    if (!props.unstamped || cursorMode !== "inspect") return props;
    const owner = untaggedTargetOwner(el);
    if (!owner) return props;
    const ownerProps = extractProps(owner);
    return {
      ...props,
      instanceLocator: ownerProps.instanceLocator,
      instanceCount: ownerProps.instanceCount,
      instanceIndex: ownerProps.instanceIndex,
      instancePath: ownerProps.instancePath,
      siteLocalIndex: ownerProps.siteLocalIndex,
      siteLocalCount: ownerProps.siteLocalCount,
      isShared: ownerProps.isShared,
      isLoopShared: ownerProps.isLoopShared
    };
  }
};
var domEvidenceManager = new DomEvidenceManager();
function readCapabilityTokens(el) {
  const raw = el.getAttribute("data-oid-caps");
  if (raw == null) return null;
  const tokens = raw.split(",").map(function(token2) {
    return token2.trim();
  }).filter(function(token2) {
    return token2.length > 0;
  });
  return tokens;
}
function truthyAttr(el, name) {
  const value = el.getAttribute(name);
  if (value == null) return false;
  const normalized = value.trim().toLowerCase();
  return normalized !== "" && normalized !== "false";
}
function safeVariantValue(value) {
  const normalized = (value || "").trim();
  return /^[A-Za-z0-9_-]+$/.test(normalized) ? normalized : null;
}
function selectedAriaCurrentVariant(value) {
  const normalized = safeVariantValue(value)?.toLowerCase() ?? null;
  if (normalized === "page" || normalized === "step" || normalized === "location" || normalized === "date" || normalized === "time" || normalized === "true") {
    return normalized;
  }
  return null;
}
function selectedStateVariant(el) {
  const ariaSelected = el.getAttribute("aria-selected") === "true";
  const ariaPressed = el.getAttribute("aria-pressed") === "true";
  const ariaChecked = el.getAttribute("aria-checked") === "true";
  const ariaCurrent = selectedAriaCurrentVariant(el.getAttribute("aria-current"));
  const dataSelected = truthyAttr(el, "data-selected");
  const dataActive = truthyAttr(el, "data-active");
  const dataChecked = truthyAttr(el, "data-checked");
  const dataPressed = truthyAttr(el, "data-pressed");
  const dataState = safeVariantValue(el.getAttribute("data-state"))?.toLowerCase() ?? null;
  if (ariaSelected) return "aria-selected";
  if (ariaPressed) return "aria-pressed";
  if (ariaChecked) return "aria-checked";
  if (ariaCurrent) return "aria-[current=" + ariaCurrent + "]";
  if (dataState === "active" || dataState === "selected" || dataState === "checked" || dataState === "on") {
    return "data-[state=" + dataState + "]";
  }
  if (dataSelected) return "data-[selected]";
  if (dataActive) return "data-[active]";
  if (dataChecked) return "data-[checked]";
  if (dataPressed) return "data-[pressed]";
  return null;
}
function computeSiteLocalCounts(el, oid, instancePath) {
  if (!oid || !instancePath) return null;
  const matches = findOidNodes(oid);
  const key = sitePathKey(instancePath);
  const group = [];
  let ordinal = null;
  for (let i = 0; i < matches.length; i++) {
    const node = matches[i];
    const otherPath = node === el ? instancePath : computeReactInstancePath(node);
    if (otherPath === null) return null;
    if (sitePathKey(otherPath) !== key) continue;
    if (node === el) ordinal = group.length;
    group.push(otherPath);
  }
  if (ordinal === null) return null;
  if (!siteLocalIndexIsRecoverable(group)) return null;
  return { index: ordinal, count: group.length };
}
function resolveInspectPointFromFractions(fractionX, fractionY) {
  if (typeof fractionX !== "number" || typeof fractionY !== "number" || !Number.isFinite(fractionX) || !Number.isFinite(fractionY) || fractionX < 0 || fractionX > 1 || fractionY < 0 || fractionY > 1) {
    return null;
  }
  const x = Math.min(fractionX * window.innerWidth, window.innerWidth - 1);
  const y = Math.min(fractionY * window.innerHeight, window.innerHeight - 1);
  return { x, y };
}
var COMMENT_VISUAL_TARGET_TAGS = /* @__PURE__ */ new Set([
  "IMG",
  "VIDEO",
  "AUDIO",
  "CANVAS",
  "OBJECT",
  "EMBED",
  "IFRAME"
]);
function findCommentVisualTarget(start, oidTarget) {
  const element = start;
  if (!element || element.nodeType !== 1) return oidTarget;
  if (element.namespaceURI === SVG_NAMESPACE_URI) {
    return findStampedSvgRoot(element) ?? findSvgVisualRoot(element) ?? oidTarget;
  }
  return COMMENT_VISUAL_TARGET_TAGS.has(element.tagName) ? element : oidTarget;
}
function findCommentTarget(start, clientX = Number.NaN, clientY = Number.NaN, isTrusted = true) {
  const resolved = resolveHitStackAtPoint(clientX, clientY, "comment", { startTarget: start, isTrusted });
  const oidTarget = resolved.oidTarget;
  if (!oidTarget) return null;
  const primaryTarget = resolved.primaryTarget;
  const visualStart = primaryTarget && start instanceof Node && primaryTarget.contains(start) ? start : primaryTarget;
  const element = findCommentVisualTarget(visualStart, oidTarget);
  return { element, oidTarget };
}
function formatTargetLabel(target) {
  const tagName = (target.tagName || "element").toLowerCase();
  if (tagName === "input") {
    return target.type === "image" ? "Image" : "Div";
  }
  return DIRECT_EDIT_ELEMENT_CATEGORY_BY_TAG[tagName] ?? "Div";
}
function ensureHoverOutline() {
  if (hoverOutlineEl) return hoverOutlineEl;
  const el = document.createElement("div");
  el.setAttribute("data-mercury-overlay", "hover");
  el.style.position = "fixed";
  el.style.pointerEvents = "none";
  el.style.zIndex = "2147483646";
  el.style.boxSizing = "border-box";
  el.style.border = "1px solid #5681ff";
  el.style.background = "transparent";
  el.style.borderRadius = "2px";
  el.style.display = "none";
  document.documentElement.appendChild(el);
  hoverOutlineEl = el;
  return el;
}
function styleOverlayLabel(el) {
  el.style.position = "fixed";
  el.style.pointerEvents = "none";
  el.style.zIndex = "2147483647";
  el.style.display = "none";
  el.style.boxSizing = "border-box";
  el.style.height = "24px";
  el.style.padding = "3px 10px";
  el.style.borderRadius = "999px";
  el.style.background = "#3b63fb";
  el.style.color = "#ffffff";
  el.style.fontFamily = "Adobe Clean Spectrum VF, Adobe Clean, sans-serif";
  el.style.fontSize = "12px";
  el.style.fontWeight = "400";
  el.style.lineHeight = "16px";
  el.style.boxShadow = "0 2px 8px rgba(15, 23, 42, 0.18)";
}
function ensureHoverLabel() {
  if (hoverLabelEl) return hoverLabelEl;
  const el = document.createElement("div");
  el.setAttribute("data-mercury-overlay", "hover-label");
  styleOverlayLabel(el);
  document.documentElement.appendChild(el);
  hoverLabelEl = el;
  return el;
}
function createSelectedLabel() {
  const el = document.createElement("div");
  el.setAttribute("data-mercury-overlay", "selected-label");
  styleOverlayLabel(el);
  document.documentElement.appendChild(el);
  return el;
}
function positionOverlayLabel(label2, target, rect, gap = 2) {
  const text = formatTargetLabel(target);
  if (label2.textContent !== text) label2.textContent = text;
  label2.style.display = "block";
  label2.style.top = Math.max(4, rect.top - label2.offsetHeight - gap) + "px";
  label2.style.left = Math.max(4, rect.left) + "px";
}
function positionOverlay(target) {
  const overlay = ensureHoverOutline();
  const rect = target.getBoundingClientRect();
  overlay.style.display = "block";
  overlay.style.top = rect.top + "px";
  overlay.style.left = rect.left + "px";
  overlay.style.width = rect.width + "px";
  overlay.style.height = rect.height + "px";
  positionOverlayLabel(ensureHoverLabel(), target, rect);
}
function positionLayerCountPill(pill, owner, label2, count) {
  if (count < 2 || label2.style.display === "none") {
    if (pill) pill.style.display = "none";
    return pill;
  }
  let el = pill;
  if (!el) {
    el = document.createElement("div");
    el.setAttribute("data-mercury-overlay", "stack-count");
    el.setAttribute("data-mercury-stack-owner", owner);
    styleOverlayLabel(el);
    document.documentElement.appendChild(el);
  }
  const text = count + " layers";
  if (el.textContent !== text) el.textContent = text;
  el.style.display = "block";
  el.style.top = label2.style.top;
  const labelLeft = Number.parseFloat(label2.style.left) || 4;
  const right = labelLeft + label2.offsetWidth + 4;
  const left = right + el.offsetWidth > window.innerWidth - 4 ? labelLeft - el.offsetWidth - 4 : right;
  el.style.left = Math.max(4, left) + "px";
  return el;
}
function syncHoverLayerPill() {
  if (hoverLabelEl) hoverLayerPillEl = positionLayerCountPill(hoverLayerPillEl, "hover", hoverLabelEl, hoverLayerCount);
}
function updatePointerHover(target, layerCount) {
  if (target === lastHoverTarget && layerCount === hoverLayerCount) return false;
  lastHoverTarget = target;
  hoverLayerCount = layerCount;
  return true;
}
function hideOverlay() {
  if (hoverOutlineEl) hoverOutlineEl.style.display = "none";
  if (hoverLabelEl) hoverLabelEl.style.display = "none";
  if (hoverLayerPillEl) hoverLayerPillEl.style.display = "none";
  hoverLayerCount = 0;
  lastHoverTarget = null;
}
function createSelectedOutline() {
  const el = document.createElement("div");
  el.setAttribute("data-mercury-overlay", "selected");
  el.style.position = "fixed";
  el.style.boxSizing = "border-box";
  el.style.pointerEvents = "none";
  el.style.zIndex = "2147483645";
  el.style.border = "2px solid #5681ff";
  el.style.borderRadius = "2px";
  el.style.display = "none";
  document.documentElement.appendChild(el);
  return el;
}
function createInspectResizeHandle(handle) {
  const el = document.createElement("div");
  const isCorner = handle.length === 2;
  el.setAttribute("data-mercury-overlay", "resize-handle");
  el.setAttribute("data-mercury-resize-handle", handle);
  el.style.position = "fixed";
  el.style.boxSizing = "border-box";
  el.style.pointerEvents = "auto";
  el.style.touchAction = "none";
  el.style.zIndex = "2147483647";
  el.style.width = isCorner ? "10px" : "8px";
  el.style.height = isCorner ? "10px" : "8px";
  el.style.border = isCorner ? "1px solid #5681ff" : "none";
  el.style.borderRadius = isCorner ? "50%" : "0";
  el.style.background = isCorner ? "#ffffff" : "transparent";
  el.style.boxShadow = "none";
  el.style.cursor = handle === "n" || handle === "s" ? "ns-resize" : handle === "e" || handle === "w" ? "ew-resize" : handle === "nw" || handle === "se" ? "nwse-resize" : "nesw-resize";
  el.style.display = "none";
  document.documentElement.appendChild(el);
  return el;
}
function createInspectResizeHandles() {
  return [
    createInspectResizeHandle("nw"),
    createInspectResizeHandle("n"),
    createInspectResizeHandle("ne"),
    createInspectResizeHandle("e"),
    createInspectResizeHandle("se"),
    createInspectResizeHandle("s"),
    createInspectResizeHandle("sw"),
    createInspectResizeHandle("w")
  ];
}
function createSelectedOverlayEntry(target) {
  const oid = target.getAttribute("data-oid");
  const peers = oid ? findOidNodes(oid) : [];
  return {
    oid,
    instanceIndex: peers.indexOf(target),
    peers: new WeakSet(peers),
    replacement: { root: target, shape: selectedReplacementShape(target), path: [], parent: target.parentNode, previous: target.previousSibling, next: target.nextSibling },
    target,
    outlineEl: createSelectedOutline(),
    labelEl: createSelectedLabel(),
    layerCount: 0,
    layerPillEl: null,
    resizeHandles: []
  };
}
function removeSelectedOverlayEntry(entry) {
  try {
    entry.outlineEl.remove();
  } catch {
  }
  try {
    entry.labelEl.remove();
  } catch {
  }
  try {
    entry.layerPillEl?.remove();
  } catch {
  }
  for (const handle of entry.resizeHandles) {
    try {
      handle.remove();
    } catch {
    }
  }
}
function positionInspectResizeHandles(handles, rect) {
  if (!inspectResizeEnabled) return;
  const positions = {
    nw: { left: rect.left, top: rect.top },
    n: { left: rect.left + rect.width / 2, top: rect.top },
    ne: { left: rect.right, top: rect.top },
    e: { left: rect.right, top: rect.top + rect.height / 2 },
    se: { left: rect.right, top: rect.bottom },
    s: { left: rect.left + rect.width / 2, top: rect.bottom },
    sw: { left: rect.left, top: rect.bottom },
    w: { left: rect.left, top: rect.top + rect.height / 2 }
  };
  for (const handle of handles) {
    const key = handle.getAttribute("data-mercury-resize-handle");
    const position = key ? positions[key] : null;
    if (!key || !position) continue;
    const isCorner = key.length === 2;
    const isHorizontalEdge = key === "n" || key === "s";
    const edgeInset = 6;
    handle.style.display = "block";
    if (isCorner) {
      handle.style.left = position.left - 5 + "px";
      handle.style.top = position.top - 5 + "px";
      handle.style.width = "10px";
      handle.style.height = "10px";
    } else if (isHorizontalEdge) {
      const hitWidth = Math.max(0, rect.width - edgeInset * 2);
      handle.style.left = rect.left + edgeInset + "px";
      handle.style.top = position.top - 4 + "px";
      handle.style.width = hitWidth + "px";
      handle.style.height = "8px";
      handle.style.display = hitWidth > 0 ? "block" : "none";
    } else {
      const hitHeight = Math.max(0, rect.height - edgeInset * 2);
      handle.style.left = position.left - 4 + "px";
      handle.style.top = rect.top + edgeInset + "px";
      handle.style.width = "8px";
      handle.style.height = hitHeight + "px";
      handle.style.display = hitHeight > 0 ? "block" : "none";
    }
  }
}
function syncInspectResizeHandles() {
  const shouldShowResizeHandles = inspectResizeEnabled && selectedOverlayEntries.length === 1;
  for (const entry of selectedOverlayEntries) {
    if (shouldShowResizeHandles && !hasDynamicSizeBinding(entry.target)) {
      if (entry.resizeHandles.length === 0) entry.resizeHandles = createInspectResizeHandles();
      continue;
    }
    for (const handle of entry.resizeHandles) {
      try {
        handle.remove();
      } catch {
      }
    }
    entry.resizeHandles = [];
  }
}
function selectedReplacementShape(root) {
  if (!(root instanceof Element)) return String(root.nodeType);
  return JSON.stringify([root.tagName, root.getAttribute("data-oid")]) + "(" + Array.from(root.childNodes, (node) => selectedReplacementShape(node)).join(",") + ")";
}
function trackSelectedReplacements(records) {
  for (const entry of selectedOverlayEntries) {
    for (const record of records) {
      if (record.type !== "childList") continue;
      const slot = entry.replacement;
      const removed = Array.from(record.removedNodes);
      const removedIndex = slot.root ? removed.findIndex((node) => node === slot.root || node.contains(slot.root)) : -1;
      if (removedIndex >= 0) {
        const root = removed[removedIndex];
        const path = [];
        let node = slot.root;
        while (node !== root && node.parentNode) {
          path.unshift(Array.from(node.parentNode.childNodes).indexOf(node));
          node = node.parentNode;
        }
        entry.replacement = {
          root: record.addedNodes.length === removed.length ? record.addedNodes[removedIndex] : null,
          shape: root instanceof HTMLElement ? selectedReplacementShape(root) : slot.shape,
          path: [...path, ...slot.path],
          parent: record.target,
          previous: record.previousSibling,
          next: record.nextSibling
        };
      } else if (!slot.root && record.target === slot.parent && record.previousSibling === slot.previous && record.nextSibling === slot.next && record.addedNodes.length === 1) {
        slot.root = record.addedNodes[0];
      } else {
        for (const node of Array.from(record.addedNodes)) {
          if (!(node instanceof HTMLElement)) continue;
          if (entry.oid === null) continue;
          if (node.getAttribute("data-oid") === entry.oid) entry.peers.add(node);
          for (const child of Array.from(node.querySelectorAll("[data-oid]"))) {
            if (child.getAttribute("data-oid") === entry.oid) entry.peers.add(child);
          }
        }
      }
    }
    let replacement = entry.replacement.root;
    for (const index of entry.replacement.path) replacement = replacement?.childNodes[index] ?? null;
    if (!entry.target.isConnected && replacement instanceof HTMLElement && replacement.isConnected && entry.replacement.root && selectedReplacementShape(entry.replacement.root) === entry.replacement.shape && replacement.getAttribute("data-oid") === entry.oid && (replacement === entry.target || !entry.peers.has(replacement))) {
      selectedResizeObs?.unobserve(entry.target);
      entry.target = replacement;
      entry.peers.add(replacement);
      entry.replacement = {
        root: replacement,
        shape: selectedReplacementShape(replacement),
        path: [],
        parent: replacement.parentNode,
        previous: replacement.previousSibling,
        next: replacement.nextSibling
      };
      selectedResizeObs?.observe(replacement);
      syncInspectResizeHandles();
    }
  }
}
function positionSelectedOverlayEntry(entry) {
  if (!entry.target.isConnected && !entry.oid) {
    removeSelectedOverlayEntry(entry);
    return false;
  }
  if (!entry.target.isConnected || interactionPreview) {
    entry.outlineEl.style.display = "none";
    entry.labelEl.style.display = "none";
    if (entry.layerPillEl) entry.layerPillEl.style.display = "none";
    for (const handle of entry.resizeHandles) handle.style.display = "none";
    return true;
  }
  const rect = entry.target.getBoundingClientRect();
  entry.outlineEl.style.display = "block";
  entry.outlineEl.style.top = rect.top + "px";
  entry.outlineEl.style.left = rect.left + "px";
  entry.outlineEl.style.width = rect.width + "px";
  entry.outlineEl.style.height = rect.height + "px";
  positionOverlayLabel(entry.labelEl, entry.target, rect, 8);
  entry.layerPillEl = positionLayerCountPill(entry.layerPillEl, "selected", entry.labelEl, entry.layerCount);
  positionInspectResizeHandles(entry.resizeHandles, rect);
  return true;
}
function positionSelectedOverlay() {
  let pruned = false;
  selectedOverlayEntries = selectedOverlayEntries.filter((entry) => {
    const kept = positionSelectedOverlayEntry(entry);
    if (!kept) pruned = true;
    return kept;
  });
  const primaryTarget = selectedOverlayEntries.at(-1)?.target;
  selectedTarget = primaryTarget?.isConnected ? primaryTarget : null;
  if (pruned) {
    syncInspectResizeHandles();
    for (const entry of selectedOverlayEntries) positionSelectedOverlayEntry(entry);
    refreshSelectedObservers();
  }
  positionSvgPreviewOverlays();
  syncBentoAndScopeOverlays();
}
function hideSelectedOverlay() {
  for (const entry of selectedOverlayEntries) removeSelectedOverlayEntry(entry);
  selectedOverlayEntries = [];
  selectedTarget = null;
  for (const el of siblingScopeRingEls) el.style.display = "none";
}
var activeSiblingScopeOid = null;
var siblingScopeRingEls = [];
var activeBentoHighlightContainer = null;
var bentoChildOutlineEls = [];
function createDashedScopeOverlay(kind) {
  const el = document.createElement("div");
  el.setAttribute("data-mercury-overlay", kind);
  el.style.position = "fixed";
  el.style.boxSizing = "border-box";
  el.style.pointerEvents = "none";
  el.style.zIndex = "2147483644";
  el.style.border = kind === "sibling-scope-ring" ? "1.5px dashed #5681ff" : "1px dashed #5681ff";
  el.style.borderRadius = "2px";
  el.style.background = "transparent";
  el.style.display = "none";
  document.documentElement.appendChild(el);
  return el;
}
function clearDashedOverlayPool(pool) {
  for (const el of pool) {
    try {
      el.remove();
    } catch {
    }
  }
  pool.length = 0;
}
function syncDashedOverlayPool(pool, kind, targets) {
  while (pool.length > targets.length) {
    const extra = pool.pop();
    try {
      extra?.remove();
    } catch {
    }
  }
  while (pool.length < targets.length) {
    pool.push(createDashedScopeOverlay(kind));
  }
  for (let i = 0; i < targets.length; i += 1) {
    const rect = targets[i].getBoundingClientRect();
    const box = pool[i];
    box.style.display = "block";
    box.style.top = rect.top + "px";
    box.style.left = rect.left + "px";
    box.style.width = rect.width + "px";
    box.style.height = rect.height + "px";
  }
}
function clearSiblingScopeRings() {
  activeSiblingScopeOid = null;
  clearDashedOverlayPool(siblingScopeRingEls);
}
function clearBentoChildOutlines() {
  activeBentoHighlightContainer = null;
  clearDashedOverlayPool(bentoChildOutlineEls);
}
function syncBentoAndScopeOverlays() {
  if (!inspectEnabled || cursorMode !== "inspect" || interactionPreview) {
    for (const el of siblingScopeRingEls) el.style.display = "none";
    for (const el of bentoChildOutlineEls) el.style.display = "none";
    return;
  }
  const selectedSet = new Set(selectedOverlayEntries.map((e) => e.target));
  const currentSelectedOid = selectedTarget?.getAttribute?.("data-oid") ?? null;
  const scopePeers = activeSiblingScopeOid && currentSelectedOid === activeSiblingScopeOid ? findOidNodes(activeSiblingScopeOid).filter(
    (node) => !selectedSet.has(node) && isRenderedInspectCandidate(node)
  ) : [];
  syncDashedOverlayPool(siblingScopeRingEls, "sibling-scope-ring", scopePeers);
  let directChildren = [];
  if (activeBentoHighlightContainer) {
    const container = findOidNodes(activeBentoHighlightContainer.oid)[activeBentoHighlightContainer.instanceIndex] ?? null;
    if (container && container.isConnected) {
      directChildren = Array.from(container.children).filter(
        (child) => !selectedSet.has(child) && isRenderedInspectCandidate(child)
      );
    }
  }
  syncDashedOverlayPool(bentoChildOutlineEls, "bento-child", directChildren);
}
function ensureInspectCursorStyle() {
  if (inspectCursorStyleEl && inspectCursorStyleEl.isConnected) return inspectCursorStyleEl;
  const existing = document.getElementById("mercury-inspect-cursor-override");
  if (existing instanceof HTMLStyleElement) {
    inspectCursorStyleEl = existing;
    return existing;
  }
  const el = document.createElement("style");
  el.id = "mercury-inspect-cursor-override";
  el.textContent = [
    'html[data-mercury-inspect-mode="true"],',
    'html[data-mercury-inspect-mode="true"] body,',
    'html[data-mercury-inspect-mode="true"] * {',
    "  cursor: crosshair !important;",
    "}",
    'html[data-mercury-inspect-mode="true"] [data-mercury-inline-editing="true"] {',
    "  cursor: text !important;",
    "  user-select: text !important;",
    // The generated app may supply its own focus ring (often using its accent
    // colour). Mercury already keeps the blue Inspect selection overlay around
    // this target, so a native/authored outline would draw a second, ambiguous
    // bounding box for the temporary contenteditable session.
    "  outline: 0 !important;",
    "  outline-offset: 0 !important;",
    // outline alone does not reach shadcn, and generated output is always
    // shadcn: its focus ring is a box-shadow, and the same base class that
    // draws it sets focus-visible:outline-none, so there is no outline left to
    // reset. Zero the ring layers rather than box-shadow itself, which is how
    // Tailwind's own ring-0 works -- blanking box-shadow would also erase the
    // element's real elevation for as long as its text is being edited.
    //
    // Accepted cost, same trade-off one layer down: the ring variables carry
    // authored rings too, so a static `ring-1 ring-inset` used as a border also
    // disappears while the text is edited, and comes back on commit or cancel.
    // CSS cannot tell the focus ring from the authored one -- both are the same
    // variable, the focus-visible variant only assigns it conditionally -- so
    // separating them would mean reading the computed ring before focus and
    // re-asserting it inline for the session. Not worth that machinery for a
    // border that returns the moment editing ends, while an accent focus ring
    // drawn beside Mercury's blue bound is ambiguous for the whole session.
    "  --tw-ring-shadow: 0 0 #0000 !important;",
    "  --tw-ring-offset-shadow: 0 0 #0000 !important;",
    "  --tw-inset-ring-shadow: 0 0 #0000 !important;",
    "}",
    // Mercury draws its own, more visible caret while a text edit is live (see
    // startInlineCaretOverlay), so hide the 1px native one it replaces.
    'html[data-mercury-inline-caret="true"] [data-mercury-inline-editing="true"],',
    'html[data-mercury-inline-caret="true"] [data-mercury-inline-editing="true"] *,',
    'html[data-mercury-inline-caret="true"] mercury-inline-text-editor {',
    "  caret-color: transparent !important;",
    "}",
    "@media (prefers-reduced-motion: reduce) {",
    '  [data-mercury-overlay="inline-caret"] { animation: none !important; }',
    "}",
    "@keyframes mercury-inline-caret-blink {",
    "  0%, 55% { opacity: 1; }",
    "  56%, 100% { opacity: 0; }",
    "}",
    'html[data-mercury-comment-mode="true"],',
    'html[data-mercury-comment-mode="true"] body,',
    'html[data-mercury-comment-mode="true"] * {',
    "  cursor: " + COMMENT_TOOL_CURSOR + " !important;",
    "}"
  ].join("\n");
  (document.head || document.documentElement).appendChild(el);
  inspectCursorStyleEl = el;
  return el;
}
function setInspectCursorOverride(enabled, mode) {
  document.documentElement.removeAttribute("data-mercury-inspect-mode");
  document.documentElement.removeAttribute("data-mercury-comment-mode");
  if (!enabled) return;
  ensureInspectCursorStyle();
  const attr = mode === "comment" ? "data-mercury-comment-mode" : "data-mercury-inspect-mode";
  document.documentElement.setAttribute(attr, "true");
}
function setDrawCursorOverride(enabled, cursor) {
  if (!enabled) {
    drawCursorValue = null;
    document.documentElement.removeAttribute("data-mercury-draw-mode");
    return;
  }
  const value = typeof cursor === "string" ? cursor : "";
  if (!value.startsWith('url("data:image/svg+xml,') || /[{}<>]/.test(value)) return;
  if (!drawCursorStyleEl || !drawCursorStyleEl.isConnected) {
    const existing = document.getElementById("mercury-draw-cursor-override");
    drawCursorStyleEl = existing instanceof HTMLStyleElement ? existing : null;
    if (!drawCursorStyleEl) {
      const el = document.createElement("style");
      el.id = "mercury-draw-cursor-override";
      (document.head || document.documentElement).appendChild(el);
      drawCursorStyleEl = el;
    }
  }
  if (drawCursorValue !== value) {
    drawCursorValue = value;
    drawCursorStyleEl.textContent = [
      'html[data-mercury-draw-mode="true"],',
      'html[data-mercury-draw-mode="true"] body,',
      'html[data-mercury-draw-mode="true"] * {',
      "  cursor: " + value + " !important;",
      "}"
    ].join("\n");
  }
  document.documentElement.setAttribute("data-mercury-draw-mode", "true");
}
function postDrawAnnotationPointer(phase, pointerId, clientX, clientY) {
  post({ source: "mercury-bridge", type: "draw-annotation-pointer", phase, pointerId, clientX, clientY });
}
function stopDrawAnnotationInteraction(event) {
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
}
function onDrawAnnotationInteractionCapture(event) {
  if (!drawAnnotationEnabled) return;
  stopDrawAnnotationInteraction(event);
}
function flushDrawAnnotationPointerMove() {
  const active = activeDrawAnnotationPointer;
  if (!active) return;
  if (active.rafId != null) {
    bridgeCancelAnimationFrame(active.rafId);
    active.rafId = null;
  }
  postDrawAnnotationPointer("move", active.pointerId, active.latestClientX, active.latestClientY);
}
function cancelDrawAnnotationPointer(notifyParent) {
  const active = activeDrawAnnotationPointer;
  if (!active) return;
  if (active.rafId != null) bridgeCancelAnimationFrame(active.rafId);
  activeDrawAnnotationPointer = null;
  try {
    active.captureTarget.releasePointerCapture(active.pointerId);
  } catch {
  }
  if (notifyParent) {
    postDrawAnnotationPointer("cancel", active.pointerId, active.latestClientX, active.latestClientY);
  }
}
function finishDrawAnnotationPointer(clientX, clientY) {
  const active = activeDrawAnnotationPointer;
  if (!active) return;
  flushDrawAnnotationPointerMove();
  activeDrawAnnotationPointer = null;
  try {
    active.captureTarget.releasePointerCapture(active.pointerId);
  } catch {
  }
  postDrawAnnotationPointer("up", active.pointerId, clientX ?? active.latestClientX, clientY ?? active.latestClientY);
}
function onDrawAnnotationPointerDown(event) {
  if (!drawAnnotationEnabled) return;
  stopDrawAnnotationInteraction(event);
  if (activeDrawAnnotationPointer?.pointerId === event.pointerId) finishDrawAnnotationPointer();
  if (!event.isPrimary || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || activeDrawAnnotationPointer) return;
  const captureTarget = event.target instanceof Element ? event.target : document.documentElement;
  try {
    captureTarget.setPointerCapture(event.pointerId);
  } catch {
  }
  activeDrawAnnotationPointer = {
    captureTarget,
    pointerId: event.pointerId,
    latestClientX: event.clientX,
    latestClientY: event.clientY,
    rafId: null
  };
  postDrawAnnotationPointer("down", event.pointerId, event.clientX, event.clientY);
}
function onDrawAnnotationPointerMove(event) {
  if (!drawAnnotationEnabled) return;
  stopDrawAnnotationInteraction(event);
  const active = activeDrawAnnotationPointer;
  if (!active || event.pointerId !== active.pointerId) return;
  if ((event.buttons & 1) === 0) {
    finishDrawAnnotationPointer();
    return;
  }
  active.latestClientX = event.clientX;
  active.latestClientY = event.clientY;
  if (active.rafId != null) return;
  active.rafId = bridgeRequestAnimationFrame(() => {
    if (activeDrawAnnotationPointer !== active) return;
    active.rafId = null;
    postDrawAnnotationPointer("move", active.pointerId, active.latestClientX, active.latestClientY);
  });
}
function onDrawAnnotationPointerUp(event) {
  if (!drawAnnotationEnabled) return;
  stopDrawAnnotationInteraction(event);
  const active = activeDrawAnnotationPointer;
  if (!active || event.pointerId !== active.pointerId) return;
  finishDrawAnnotationPointer(event.clientX, event.clientY);
}
function onDrawAnnotationPointerCancel(event) {
  if (!drawAnnotationEnabled) return;
  stopDrawAnnotationInteraction(event);
  const active = activeDrawAnnotationPointer;
  if (!active || event.pointerId !== active.pointerId) return;
  active.latestClientX = event.clientX;
  active.latestClientY = event.clientY;
  cancelDrawAnnotationPointer(true);
}
function setDrawAnnotationMode(enabled, cursor) {
  if (!enabled) cancelDrawAnnotationPointer(true);
  drawAnnotationEnabled = enabled;
  setDrawCursorOverride(enabled, cursor);
  if (enabled) scheduleAnnotationScroll();
}
function teardownSelectedObservers() {
  if (selectedPropsRefreshTimer !== null) {
    window.clearTimeout(selectedPropsRefreshTimer);
    selectedPropsRefreshTimer = null;
  }
  if (selectedResizeObs) {
    try {
      selectedResizeObs.disconnect();
    } catch {
    }
    selectedResizeObs = null;
  }
  if (selectedMutationObs) {
    try {
      selectedMutationObs.disconnect();
    } catch {
    }
    selectedMutationObs = null;
  }
}
function queueSelectedPropsRefresh() {
  if (selectedOverlayEntries.length !== 1 || selectedPropsRefreshTimer !== null) return;
  selectedPropsRefreshTimer = window.setTimeout(() => {
    selectedPropsRefreshTimer = null;
    if (selectedOverlayEntries.length !== 1) return;
    const target = selectedTarget;
    const oid = target?.getAttribute("data-oid");
    if (!target || !oid || target.isConnected === false) return;
    post({
      source: "mercury-bridge",
      type: "element-props-updated",
      oid,
      props: domEvidenceManager.capture(target)
    });
  }, 50);
}
function refreshSelectedObservers() {
  teardownSelectedObservers();
  if (selectedOverlayEntries.length === 0) return;
  try {
    selectedResizeObs = new ResizeObserver(() => positionSelectedOverlay());
    for (const entry of selectedOverlayEntries) selectedResizeObs.observe(entry.target);
  } catch {
  }
  try {
    selectedMutationObs = new MutationObserver((records) => {
      trackSelectedReplacements(records);
      positionSelectedOverlay();
    });
    selectedMutationObs.observe(document.body, {
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "style"],
      childList: true
    });
  } catch {
  }
}
function isSelectedTarget(target) {
  return selectedOverlayEntries.some((entry) => entry.target === target);
}
function setSelectedTarget(target, append = false, layerCount = 0) {
  if (!target) {
    hideSelectedOverlay();
    teardownSelectedObservers();
    return;
  }
  if (!append) hideSelectedOverlay();
  const existingIndex = selectedOverlayEntries.findIndex((entry) => entry.target === target);
  if (append && existingIndex >= 0) {
    const [existing] = selectedOverlayEntries.splice(existingIndex, 1);
    if (existing) removeSelectedOverlayEntry(existing);
  } else if (existingIndex >= 0) {
    const [existing] = selectedOverlayEntries.splice(existingIndex, 1);
    if (existing) selectedOverlayEntries.push(existing);
  } else {
    selectedOverlayEntries.push(createSelectedOverlayEntry(target));
  }
  const primary = selectedOverlayEntries.at(-1);
  if (primary?.target === target) primary.layerCount = layerCount;
  selectedTarget = selectedOverlayEntries.at(-1)?.target ?? null;
  syncInspectResizeHandles();
  positionSelectedOverlay();
  refreshSelectedObservers();
}
function restoreSelectedTargets(selections) {
  const before = selectedOverlayEntries.map((entry) => entry.target);
  const layerCounts = new Map(selectedOverlayEntries.map((entry) => [entry.target, entry.layerCount]));
  hideSelectedOverlay();
  for (const selection of selections) {
    const target = findOidInstance(selection.oid, selection.instanceIndex);
    if (target) setSelectedTarget(target, true, layerCounts.get(target));
  }
  const after = selectedOverlayEntries.map((entry) => entry.target);
  if (after.length !== before.length || after.some((t, i) => t !== before[i])) resetHitStackCycle();
}
var trackedCommentTargets = [];
var lastPublishedAnchors = "";
var commentAnchorMode = "live";
var commentMutationObs = null;
var commentMutationTimer = null;
var commentObserverNeedsResync = false;
var commentFingerprintByNode = /* @__PURE__ */ new WeakMap();
var highlightedCommentTarget = null;
var commentTargetHighlightOverlay = null;
var commentTargetHighlightLabel = null;
var highlightedCommentTargetSpec = null;
var commentTargetHighlightObserver = null;
function ensureCommentTargetHighlightOverlay() {
  if (commentTargetHighlightOverlay) return commentTargetHighlightOverlay;
  const overlay = document.createElement("div");
  overlay.setAttribute("data-mercury-overlay", "comment-target");
  overlay.style.position = "fixed";
  overlay.style.pointerEvents = "none";
  overlay.style.zIndex = "2147483645";
  overlay.style.boxSizing = "border-box";
  overlay.style.border = "2px solid #5681ff";
  overlay.style.borderRadius = "2px";
  overlay.style.display = "none";
  document.documentElement.appendChild(overlay);
  commentTargetHighlightOverlay = overlay;
  commentTargetHighlightLabel = createSelectedLabel();
  commentTargetHighlightLabel.style.zIndex = "2147483646";
  return overlay;
}
function positionCommentTargetHighlight() {
  const overlay = commentTargetHighlightOverlay;
  const label2 = commentTargetHighlightLabel;
  const element = highlightedCommentTarget;
  if (!overlay) return;
  if (!element || !element.isConnected) {
    overlay.style.display = "none";
    if (label2) label2.style.display = "none";
    return;
  }
  const rect = element.getBoundingClientRect();
  overlay.style.display = "block";
  overlay.style.top = rect.top + "px";
  overlay.style.left = rect.left + "px";
  overlay.style.width = rect.width + "px";
  overlay.style.height = rect.height + "px";
  if (label2) positionOverlayLabel(label2, element, rect, 8);
}
function syncCommentTargetHighlight() {
  if (!highlightedCommentTargetSpec) return;
  highlightedCommentTarget = findCommentAnchorElement(highlightedCommentTargetSpec);
  positionCommentTargetHighlight();
}
function clearCommentTargetHighlight() {
  highlightedCommentTargetSpec = null;
  highlightedCommentTarget = null;
  if (commentTargetHighlightOverlay) commentTargetHighlightOverlay.style.display = "none";
  if (commentTargetHighlightLabel) commentTargetHighlightLabel.style.display = "none";
  if (commentTargetHighlightObserver) {
    commentTargetHighlightObserver.disconnect();
    commentTargetHighlightObserver = null;
  }
}
function setCommentTargetHighlight(target) {
  clearCommentTargetHighlight();
  if (!target) return;
  highlightedCommentTargetSpec = target;
  ensureCommentTargetHighlightOverlay();
  syncCommentTargetHighlight();
  try {
    commentTargetHighlightObserver = new MutationObserver(syncCommentTargetHighlight);
    commentTargetHighlightObserver.observe(document.body, { subtree: true, childList: true });
    commentTargetHighlightObserver.observe(document.head, { subtree: true, childList: true });
  } catch {
  }
  if (lastHoverTarget === highlightedCommentTarget) hideOverlay();
}
function commentAnchorCandidates(node) {
  const descendants = typeof node.querySelectorAll === "function" ? Array.from(node.querySelectorAll("img, svg, video, audio, canvas, object, embed, iframe")) : [];
  return [node, ...descendants];
}
function isCommentAnchorAncestor(ancestor, node) {
  let current = node;
  while (current) {
    if (current === ancestor) return true;
    current = current.parentElement;
  }
  return false;
}
function commentAnchorObservationRoot() {
  const context = createCommentAnchorResolutionContext();
  const nodes = [];
  for (const target of trackedCommentTargets) {
    const node = findCommentAnchorElement(target, context);
    if (!node) return document.documentElement;
    nodes.push(node);
  }
  let common = nodes[0] ?? null;
  while (common && !nodes.every((node) => isCommentAnchorAncestor(common, node))) {
    common = common.parentElement;
  }
  if (!common) return document.documentElement;
  return common.parentElement ?? common;
}
function scheduleCommentAnchorSync(records = []) {
  if (records.some((record) => record.type === "childList")) {
    commentFingerprintByNode = /* @__PURE__ */ new WeakMap();
    commentObserverNeedsResync = true;
  }
  if (commentMutationTimer != null) clearTimeout(commentMutationTimer);
  commentMutationTimer = setTimeout(() => {
    commentMutationTimer = null;
    const needsResync = commentObserverNeedsResync;
    commentObserverNeedsResync = false;
    publishCommentAnchors();
    if (needsResync) syncCommentAnchorObserver();
  }, 120);
}
function syncCommentAnchorObserver() {
  commentObserverNeedsResync = false;
  if (commentMutationObs) {
    commentMutationObs.disconnect();
    commentMutationObs = null;
  }
  if (commentMutationTimer != null) {
    clearTimeout(commentMutationTimer);
    commentMutationTimer = null;
  }
  if (trackedCommentTargets.length === 0 || commentAnchorMode === "closed-views") return;
  try {
    commentMutationObs = new MutationObserver(scheduleCommentAnchorSync);
    commentMutationObs.observe(commentAnchorObservationRoot(), {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["class", "style", "hidden"]
    });
  } catch {
  }
}
function createCommentAnchorResolutionContext() {
  return {
    nodesByOid: /* @__PURE__ */ new Map(),
    fingerprintByNode: commentFingerprintByNode,
    fallbackByLocator: /* @__PURE__ */ new Map()
  };
}
function findElementAtPath(path) {
  let current = document.body;
  for (const index of path) {
    if (!Number.isInteger(index) || index < 0 || index >= current.children.length) return null;
    current = current.children[index];
  }
  return current;
}
function findCommentAnchorElement(target, context = createCommentAnchorResolutionContext()) {
  try {
    const nearestOidTarget = (start) => {
      let node = start;
      while (node && node !== document.body) {
        if (node.hasAttribute?.("data-oid")) return node;
        node = node.parentElement;
      }
      return null;
    };
    const locator = target.instanceLocator;
    const wantedKeys = locator.loopKeys ? locator.loopKeys.join("") : null;
    const loopKeysDisagree = (node) => {
      if (wantedKeys === null) return false;
      const keys = computeLoopKeys(node);
      return keys !== null && keys.join("") !== wantedKeys;
    };
    const pathNode = findElementAtPath(locator.path);
    if (pathNode && nearestOidTarget(pathNode)?.getAttribute("data-oid") === target.oid) {
      const pathLocator = extractInstanceLocator(pathNode);
      context.fingerprintByNode.set(pathNode, pathLocator.fingerprint);
      if (pathLocator.fingerprint === locator.fingerprint && !loopKeysDisagree(pathNode)) return pathNode;
    }
    let nodes = context.nodesByOid.get(target.oid);
    if (!nodes) {
      nodes = findOidNodes(target.oid);
      context.nodesByOid.set(target.oid, nodes);
    }
    if (!nodes.length && pathNode && locator.sourceFingerprint) {
      const liveTarget = nearestOidTarget(pathNode);
      const liveOid = liveTarget?.getAttribute("data-oid");
      const instanceLocator = extractInstanceLocator(pathNode);
      if (!liveOid || instanceLocator.sourceFingerprint !== locator.sourceFingerprint) return null;
      if (wantedKeys !== null && computeLoopKeys(pathNode)?.join("") !== wantedKeys) return null;
      const candidates = findOidNodes(liveOid);
      if (candidates.length !== 1 || candidates[0] !== liveTarget) return null;
      if (locator.loopKeys) instanceLocator.loopKeys = locator.loopKeys;
      context.rebounds ??= /* @__PURE__ */ new Map();
      context.rebounds.set(target, { oid: liveOid, instanceLocator });
      return pathNode;
    }
    const fallbackKey = target.oid + "\0" + locator.fingerprint + "\0" + (wantedKeys ?? "");
    if (context.fallbackByLocator.has(fallbackKey)) return context.fallbackByLocator.get(fallbackKey) ?? null;
    let match = null;
    let matchCount = 0;
    for (const node of nodes) {
      for (const candidate of commentAnchorCandidates(node)) {
        if (nearestOidTarget(candidate)?.getAttribute("data-oid") !== target.oid) continue;
        let fingerprint = context.fingerprintByNode.get(candidate);
        if (!fingerprint) {
          fingerprint = extractInstanceLocator(candidate).fingerprint;
          context.fingerprintByNode.set(candidate, fingerprint);
        }
        if (fingerprint !== locator.fingerprint || loopKeysDisagree(candidate)) continue;
        match = candidate;
        matchCount += 1;
        if (matchCount > 1) {
          match = null;
          break;
        }
      }
      if (matchCount > 1) break;
    }
    context.fallbackByLocator.set(fallbackKey, matchCount === 1 ? match : null);
    return matchCount === 1 ? match : null;
  } catch {
    return null;
  }
}
var commentTargetPortalOwners = /* @__PURE__ */ new Map();
var commentPortalOwnerKeys = /* @__PURE__ */ new WeakMap();
var commentPortalOwnerSeq = 0;
function isCommentPortalOwnerOpen(owner) {
  const live = owner.el.isConnected ? owner.el : owner.id ? document.getElementById(owner.id) : null;
  if (!live) return false;
  const rect = extractRect(live);
  return Boolean(rect && rect.width > 0 && rect.height > 0 && !isInspectSubtreeHidden(live));
}
function findClosedViewTriggerRectForId(controlledId) {
  if (!controlledId) return null;
  try {
    const triggers = document.querySelectorAll("[aria-controls]");
    for (let i = 0; i < triggers.length; i += 1) {
      const trigger = triggers[i];
      if (trigger.getAttribute?.("aria-controls") !== controlledId) continue;
      if (trigger.closest?.("[data-mercury-overlay]") || isInspectSubtreeHidden(trigger)) continue;
      const rect = extractRect(trigger);
      if (rect && rect.width > 0 && rect.height > 0) return rect;
    }
  } catch {
  }
  return null;
}
function publishCommentAnchors() {
  if (trackedCommentTargets.length === 0) return;
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth || 0;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 0;
  const resolutionContext = createCommentAnchorResolutionContext();
  const anchors = trackedCommentTargets.map((target) => {
    const el = findCommentAnchorElement(target, resolutionContext);
    const locator = target.instanceLocator;
    const ownerKey = target.oid + "|" + JSON.stringify(locator ?? null);
    const portal = el && typeof el.closest === "function" ? el.closest('[role="dialog"], [role="alertdialog"], [role="menu"], [role="listbox"], [role="tabpanel"]') : null;
    if (portal && commentTargetPortalOwners.get(ownerKey)?.el !== portal) {
      const id = portal.getAttribute?.("id") || null;
      let key = id ?? commentPortalOwnerKeys.get(portal);
      if (!key) {
        commentPortalOwnerSeq += 1;
        key = "view-" + commentPortalOwnerSeq;
        commentPortalOwnerKeys.set(portal, key);
      }
      commentTargetPortalOwners.set(ownerKey, { el: portal, id, key });
    }
    const rect = el ? extractRect(el) : null;
    const shown = Boolean(el && rect && rect.width > 0 && rect.height > 0 && !isInspectSubtreeHidden(el));
    const owner = shown ? void 0 : commentTargetPortalOwners.get(ownerKey);
    if (owner && !isCommentPortalOwnerOpen(owner)) {
      return {
        oid: target.oid,
        instanceLocator: locator,
        rect: null,
        visible: false,
        viewport: { width: viewportWidth, height: viewportHeight },
        closedView: true,
        closedViewOwner: owner.key,
        triggerRect: findClosedViewTriggerRectForId(owner.id)
      };
    }
    if (!rect) return { oid: target.oid, instanceLocator: locator, rect: null, visible: false, viewport: null };
    const visible = rect.width > 0 && rect.height > 0 && rect.x < viewportWidth && rect.y < viewportHeight && rect.x + rect.width > 0 && rect.y + rect.height > 0;
    const rebound = resolutionContext.rebounds?.get(target);
    return {
      oid: target.oid,
      instanceLocator: locator,
      rect,
      visible,
      viewport: { width: viewportWidth, height: viewportHeight },
      ...rebound ? { rebound } : {}
    };
  });
  const serialised = JSON.stringify(anchors);
  if (serialised === lastPublishedAnchors) return;
  lastPublishedAnchors = serialised;
  post({ source: "mercury-bridge", type: "comment-anchors", mode: commentAnchorMode, anchors });
}
function schedulePositionSync() {
  if (repositionRafPending) return;
  repositionRafPending = true;
  bridgeRequestAnimationFrame(() => {
    repositionRafPending = false;
    if (commentAnchorMode === "live") publishCommentAnchors();
    if (selectedOverlayEntries.length > 0) positionSelectedOverlay();
    else {
      positionSvgPreviewOverlays();
      if (activeBentoHighlightContainer) syncBentoAndScopeOverlays();
    }
    positionCommentTargetHighlight();
    if (lastHoverTarget && !isSelectedTarget(lastHoverTarget)) {
      positionOverlay(lastHoverTarget);
      syncHoverLayerPill();
    }
  });
}
function scheduleCommentTargetScroll() {
  if (!highlightedCommentTarget || commentTargetScrollRafPending) return;
  commentTargetScrollRafPending = true;
  bridgeRequestAnimationFrame(() => {
    commentTargetScrollRafPending = false;
    if (highlightedCommentTarget) {
      post({ source: "mercury-bridge", type: "comment-target-scroll" });
    }
  });
}
function isAnnotationScrollContainer(element) {
  const style = getComputedStyle(element);
  const scrollsX = (style.overflowX === "auto" || style.overflowX === "scroll") && element.scrollWidth > element.clientWidth;
  const scrollsY = (style.overflowY === "auto" || style.overflowY === "scroll") && element.scrollHeight > element.clientHeight;
  return scrollsX || scrollsY;
}
function findAnnotationScrollContainer(bounds) {
  if (!bounds || typeof bounds !== "object") return null;
  const { left, top, width, height } = bounds;
  if (typeof left !== "number" || !Number.isFinite(left) || typeof top !== "number" || !Number.isFinite(top) || typeof width !== "number" || !Number.isFinite(width) || typeof height !== "number" || !Number.isFinite(height)) return null;
  const target = document.elementFromPoint(
    left + width / 2 - window.scrollX,
    top + height / 2 - window.scrollY
  );
  let element = target instanceof HTMLElement ? target : null;
  while (element) {
    if (isAnnotationScrollContainer(element)) return element;
    element = element.parentElement;
  }
  return null;
}
function annotationScrollPosition() {
  const container = annotationScrollContainer;
  if (container && container.isConnected && isAnnotationScrollContainer(container)) {
    return { x: container.scrollLeft, y: container.scrollTop, container: "element" };
  }
  annotationScrollContainer = null;
  return { x: window.scrollX, y: window.scrollY, container: "window" };
}
function postAnnotationScroll() {
  annotationScrollRaf = null;
  post({ source: "mercury-bridge", type: "annotation-scroll", ...annotationScrollPosition(), route: captureRouteSnapshot() });
}
function scheduleAnnotationScroll() {
  if (annotationScrollRaf != null) return;
  annotationScrollRaf = bridgeRequestAnimationFrame(postAnnotationScroll);
}
function annotationScrollReporting() {
  return drawAnnotationEnabled || Date.now() < annotationRevealUntil;
}
function reportAnnotationRouteChange() {
  if (drawAnnotationEnabled) scheduleAnnotationScroll();
}
function scrollToAnnotation(data) {
  if (annotationScrollPosition().container !== "element") {
    annotationScrollContainer = findAnnotationScrollContainer(data.annotationBounds);
  }
  const current = annotationScrollPosition();
  const x = typeof data.x === "number" && Number.isFinite(data.x) ? Math.max(0, data.x) : current.x;
  const y = typeof data.y === "number" && Number.isFinite(data.y) ? Math.max(0, data.y) : current.y;
  (annotationScrollContainer ?? window).scrollTo({ left: x, top: y, behavior: "smooth" });
  annotationRevealUntil = Date.now() + ANNOTATION_REVEAL_SETTLE_MS;
  scheduleAnnotationScroll();
}
function onFrameScroll(event) {
  const target = event.target;
  if (target instanceof HTMLElement && isAnnotationScrollContainer(target)) {
    annotationScrollContainer = target;
  } else if (target === document) {
    annotationScrollContainer = null;
  }
  if (annotationScrollReporting()) {
    if (!drawAnnotationEnabled) annotationRevealUntil = Date.now() + ANNOTATION_REVEAL_SETTLE_MS;
    scheduleAnnotationScroll();
  }
  scheduleCommentTargetScroll();
  schedulePositionSync();
}
function onPointerMove(e) {
  if (!inspectEnabled) return;
  if (isInlineTextEventTarget(e.target)) return;
  if (cursorMode === "comment") setCommentPointerEngaged(true);
  stopInspectInteraction(e);
  if (activeInspectResize) {
    if (e.pointerId !== activeInspectResize.pointerId) return;
    activeInspectResize.latestClientX = e.clientX;
    activeInspectResize.latestClientY = e.clientY;
    activeInspectResize.latestShiftKey = e.shiftKey;
    scheduleInspectResizeFrame();
    return;
  }
  if (activeInspectMove) {
    if (e.pointerId !== activeInspectMove.pointerId) return;
    activeInspectMove.latestClientX = e.clientX;
    activeInspectMove.latestClientY = e.clientY;
    scheduleInspectMoveFrame();
    return;
  }
  const commentTarget = cursorMode === "comment" ? findCommentTarget(e.target, e.clientX, e.clientY) : null;
  const inspectHit = cursorMode === "comment" ? null : resolveHitStackAtPoint(e.clientX, e.clientY, "inspect", { startTarget: e.target, isTrusted: e.isTrusted });
  const target = commentTarget?.element ?? inspectHit?.primaryTarget ?? null;
  if (!target) {
    hideOverlay();
    return;
  }
  if (isSelectedTarget(target)) {
    hideOverlay();
    return;
  }
  if (target === highlightedCommentTarget) {
    hideOverlay();
    return;
  }
  if (updatePointerHover(target, inspectHit ? countOverlappingLayers(target, inspectHit.hitStack) : 0)) {
    positionOverlay(target);
    syncHoverLayerPill();
  }
}
function directMovableSiblings(move) {
  return Array.from(move.parent.children).filter(
    (child) => child instanceof HTMLElement && child !== move.target && child !== move.placeholder && Boolean(child.getAttribute("data-oid"))
  );
}
function moveAnchorAtPoint(move, clientX, clientY) {
  const siblings = directMovableSiblings(move);
  const style = getComputedStyle(move.parent);
  if (style.display === "flex") {
    const reverse = style.flexDirection.endsWith("reverse");
    if (style.flexDirection.startsWith("row")) {
      return siblings.find((sibling) => {
        const rect = sibling.getBoundingClientRect();
        const mid = rect.left + rect.width / 2;
        return reverse ? clientX > mid : clientX < mid;
      }) ?? null;
    }
    return siblings.find((sibling) => {
      const rect = sibling.getBoundingClientRect();
      const mid = rect.top + rect.height / 2;
      return reverse ? clientY > mid : clientY < mid;
    }) ?? null;
  }
  if (style.display === "grid") {
    return siblings.find((sibling) => {
      const rect = sibling.getBoundingClientRect();
      const sameRow = clientY >= rect.top && clientY <= rect.bottom;
      return clientY < rect.top + rect.height / 2 || sameRow && clientX < rect.left + rect.width / 2;
    }) ?? null;
  }
  return siblings.find((sibling) => clientY < sibling.getBoundingClientRect().top + sibling.getBoundingClientRect().height / 2) ?? null;
}
function createMovePlaceholder(target, rect) {
  const placeholder = document.createElement("div");
  placeholder.setAttribute("data-mercury-overlay", "move-placeholder");
  placeholder.style.boxSizing = "border-box";
  placeholder.style.width = rect.width + "px";
  placeholder.style.height = rect.height + "px";
  placeholder.style.minWidth = rect.width + "px";
  placeholder.style.minHeight = rect.height + "px";
  placeholder.style.flex = "0 0 " + rect.width + "px";
  placeholder.style.border = "2px dashed #3b63fb";
  placeholder.style.borderRadius = "4px";
  placeholder.style.background = "repeating-linear-gradient(135deg, rgba(59,99,251,.20) 0 4px, rgba(59,99,251,.04) 4px 8px)";
  placeholder.style.pointerEvents = "none";
  const style = getComputedStyle(target);
  placeholder.style.gridColumn = style.gridColumn;
  placeholder.style.gridRow = style.gridRow;
  return placeholder;
}
function selectedMoveTargetFor(target) {
  let node = target;
  while (node && node !== document.body) {
    if (isSelectedTarget(node)) return node;
    node = node.parentElement;
  }
  return null;
}
function startInspectMove(e, target, pressedTarget = target) {
  if (!inspectMoveEnabled) return false;
  const oid = target.getAttribute("data-oid");
  const parent = target.parentElement;
  const parentOid = parent?.getAttribute("data-oid");
  const props = domEvidenceManager.capture(target);
  if (!oid || !parent || !parentOid) return false;
  if (target.getAttribute("data-oid-shared") === "true") return false;
  const directOidChildren = Array.from(parent.children).filter((child) => child instanceof HTMLElement && child.hasAttribute("data-oid"));
  if (directOidChildren.length < 2) return false;
  const sourceSiblings = directOidChildren;
  const fromIndex = sourceSiblings.indexOf(target);
  if (fromIndex < 0) return false;
  const originalAnchor = sourceSiblings[fromIndex + 1] ?? null;
  const originalBeforeIndex = originalAnchor ? fromIndex + 1 : null;
  const rect = target.getBoundingClientRect();
  const placeholder = createMovePlaceholder(target, rect);
  activeInspectMove = {
    target,
    parent,
    sourceSiblings,
    parentOid,
    oid,
    isShared: props.isShared,
    fromIndex,
    originalBeforeIndex,
    beforeIndex: originalBeforeIndex,
    pointerId: e.pointerId,
    startClientX: e.clientX,
    startClientY: e.clientY,
    latestClientX: e.clientX,
    latestClientY: e.clientY,
    startRect: rect,
    parentRect: parent.getBoundingClientRect(),
    originalStyleAttr: target.getAttribute("style"),
    originalNextSibling: target.nextSibling,
    originalBeforeOid: originalAnchor?.getAttribute("data-oid") ?? null,
    placeholder,
    activated: false,
    pressedTarget,
    beforeOid: originalAnchor?.getAttribute("data-oid") ?? null,
    rafId: null
  };
  try {
    target.setPointerCapture(e.pointerId);
  } catch {
  }
  return true;
}
function applyInspectMoveFrame() {
  const move = activeInspectMove;
  if (!move) return;
  markMercuryMutationTargets([move.target, move.parent]);
  move.rafId = null;
  const dx = move.latestClientX - move.startClientX;
  const dy = move.latestClientY - move.startClientY;
  if (!move.activated && Math.hypot(dx, dy) < 5) return;
  if (!move.activated) {
    move.activated = true;
    move.parent.insertBefore(move.placeholder, move.target);
    move.target.setAttribute("data-mercury-moving", "true");
    move.target.style.position = "fixed";
    move.target.style.left = move.startRect.left + "px";
    move.target.style.top = move.startRect.top + "px";
    move.target.style.width = move.startRect.width + "px";
    move.target.style.height = move.startRect.height + "px";
    move.target.style.margin = "0";
    move.target.style.zIndex = "2147483646";
    move.target.style.pointerEvents = "none";
    move.target.style.opacity = "0.78";
  }
  const minX = move.parentRect.left - move.startRect.left;
  const maxX = move.parentRect.right - move.startRect.right;
  const minY = move.parentRect.top - move.startRect.top;
  const maxY = move.parentRect.bottom - move.startRect.bottom;
  move.target.style.transform = "translate(" + Math.max(minX, Math.min(maxX, dx)) + "px," + Math.max(minY, Math.min(maxY, dy)) + "px)";
  const anchor = moveAnchorAtPoint(move, move.latestClientX, move.latestClientY);
  if (anchor) move.parent.insertBefore(move.placeholder, anchor);
  else move.parent.appendChild(move.placeholder);
  move.beforeOid = anchor?.getAttribute("data-oid") ?? null;
  move.beforeIndex = anchor ? move.sourceSiblings.indexOf(anchor) : null;
}
function scheduleInspectMoveFrame() {
  const move = activeInspectMove;
  if (!move || move.rafId !== null) return;
  move.rafId = bridgeRequestAnimationFrame(applyInspectMoveFrame);
}
function cancelInspectMove() {
  const move = activeInspectMove;
  if (!move) return;
  markMercuryMutationTargets([move.target, move.parent]);
  if (move.rafId !== null) bridgeCancelAnimationFrame(move.rafId);
  try {
    move.target.releasePointerCapture(move.pointerId);
  } catch {
  }
  move.placeholder.remove();
  if (move.originalNextSibling) move.parent.insertBefore(move.target, move.originalNextSibling);
  else move.parent.appendChild(move.target);
  move.target.removeAttribute("data-mercury-moving");
  if (move.originalStyleAttr === null) move.target.removeAttribute("style");
  else move.target.setAttribute("style", move.originalStyleAttr);
  activeInspectMove = null;
  positionSelectedOverlay();
}
function onInspectMovePointerCancel(e) {
  if (!activeInspectMove || e.pointerId !== activeInspectMove.pointerId) return;
  cancelInspectMove();
}
function finishInspectMove(e) {
  const move = activeInspectMove;
  if (!move || e.pointerId !== move.pointerId) return;
  markMercuryMutationTargets([move.target, move.parent]);
  stopInspectInteraction(e);
  if (move.rafId !== null) bridgeCancelAnimationFrame(move.rafId);
  applyInspectMoveFrame();
  try {
    move.target.releasePointerCapture(e.pointerId);
  } catch {
  }
  const beforeOid = move.beforeOid;
  const changed = move.activated && (move.isShared ? move.beforeIndex !== move.originalBeforeIndex : beforeOid !== move.originalBeforeOid);
  const reorderedProps = domEvidenceManager.capture(move.target);
  if (move.isShared) {
    const postMoveSiblings = move.sourceSiblings.filter((sibling) => sibling !== move.target);
    const postMoveIndex = move.beforeIndex === null ? postMoveSiblings.length : move.beforeIndex > move.fromIndex ? move.beforeIndex - 1 : move.beforeIndex;
    reorderedProps.instanceIndex = postMoveSiblings.slice(0, postMoveIndex).filter((sibling) => sibling.getAttribute("data-oid") === move.oid).length;
  }
  move.placeholder.remove();
  if (move.originalNextSibling) move.parent.insertBefore(move.target, move.originalNextSibling);
  else move.parent.appendChild(move.target);
  move.target.removeAttribute("data-mercury-moving");
  if (move.originalStyleAttr === null) move.target.removeAttribute("style");
  else move.target.setAttribute("style", move.originalStyleAttr);
  activeInspectMove = null;
  if (!move.activated && move.pressedTarget === move.target) {
    const entry = selectedOverlayEntries.find(({ target }) => target === move.target);
    if (entry) entry.layerCount = getTargetHitStackCount(move.target);
  }
  positionSelectedOverlay();
  suppressNextClickTarget = move.target;
  if (!move.activated) {
    if (move.pressedTarget !== move.target && move.pressedTarget.isConnected) {
      selectInspectTarget(move.pressedTarget, isAdditiveSelectionEvent(e), e);
    }
    return;
  }
  if (!changed) return;
  post({
    source: "mercury-bridge",
    type: "element-move-commit",
    oid: move.oid,
    parentOid: move.parentOid,
    beforeOid,
    ...move.isShared ? {
      fromIndex: move.fromIndex,
      beforeIndex: move.beforeIndex,
      siblingCount: move.sourceSiblings.length
    } : {},
    props: reorderedProps
  });
}
function inspectResizeHandleFromTarget(target) {
  if (!(target instanceof HTMLElement)) return null;
  const handle = target.closest("[data-mercury-resize-handle]");
  const value = handle?.getAttribute("data-mercury-resize-handle");
  return value === "nw" || value === "n" || value === "ne" || value === "e" || value === "se" || value === "s" || value === "sw" || value === "w" ? value : null;
}
function cssPixels(value) {
  const parsed = Number.parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
}
function resolvedGridTracks(value) {
  return value.trim().split(/\s+/).map(cssPixels).filter((value2) => value2 > 0);
}
function gridTrackIndex(tracks, gap, contentStart, targetCenter) {
  let cursor = contentStart;
  for (let index = 0; index < tracks.length; index += 1) {
    const track = tracks[index] || 0;
    if (targetCenter <= cursor + track + gap / 2) return index;
    cursor += track + gap;
  }
  return Math.max(0, tracks.length - 1);
}
function resizeAdjacentGridTracks(tracks, index, delta, adjacentOffset) {
  if (tracks.length < 2 || index < 0 || index >= tracks.length) return tracks;
  const requestedAdjacentIndex = index + adjacentOffset;
  const adjacentIndex = requestedAdjacentIndex >= 0 && requestedAdjacentIndex < tracks.length ? requestedAdjacentIndex : index - adjacentOffset;
  const current = tracks[index] || 0;
  const adjacent = tracks[adjacentIndex] || 0;
  const pairTotal = current + adjacent;
  const nextCurrent = Math.max(8, Math.min(pairTotal - 8, current + delta));
  const next = [...tracks];
  next[index] = nextCurrent;
  next[adjacentIndex] = pairTotal - nextCurrent;
  return next;
}
function gridTrackStyle(tracks) {
  return tracks.map((track) => Math.round(track) + "px").join(" ");
}
function inspectResizeOffsetProperty(style, axis) {
  if (style.position === "static") {
    return axis === "horizontal" ? "marginLeft" : "marginTop";
  }
  const leading = axis === "horizontal" ? style.left : style.top;
  const opposite = axis === "horizontal" ? style.right : style.bottom;
  if (leading === "auto" && opposite !== "auto") return null;
  return axis === "horizontal" ? "left" : "top";
}
function inspectResizeStartOffset(target, style, property, rect) {
  if (!property) return 0;
  const computedOffset = Number.parseFloat(style[property]);
  if (Number.isFinite(computedOffset)) return computedOffset;
  if (property === "marginLeft" || property === "marginTop") return 0;
  if (style.position !== "absolute" && style.position !== "fixed") return 0;
  const horizontal = property === "left";
  const rectStart = horizontal ? rect.left : rect.top;
  const margin = cssPixels(horizontal ? style.marginLeft : style.marginTop);
  const offsetParent = target.offsetParent;
  if (!(offsetParent instanceof HTMLElement)) return rectStart - margin;
  const offsetParentRect = offsetParent.getBoundingClientRect();
  const offsetParentStyle = getComputedStyle(offsetParent);
  const border = cssPixels(
    horizontal ? offsetParentStyle.borderLeftWidth : offsetParentStyle.borderTopWidth
  );
  const parentStart = horizontal ? offsetParentRect.left : offsetParentRect.top;
  return rectStart - parentStart - border - margin;
}
function constrainInspectResizeToAspectRatio(resize, widthDelta, heightDelta) {
  const isCorner = resize.handle.length === 2;
  if (!resize.latestShiftKey || !isCorner || resize.startWidth <= 0 || resize.startHeight <= 0) {
    return [widthDelta, heightDelta];
  }
  const widthScale = (resize.startWidth + widthDelta) / resize.startWidth;
  const heightScale = (resize.startHeight + heightDelta) / resize.startHeight;
  const widthChange = Math.abs(widthScale - 1);
  const heightChange = Math.abs(heightScale - 1);
  const minimumScale = Math.max(8 / resize.startWidth, 8 / resize.startHeight);
  const scale = Math.max(minimumScale, widthChange >= heightChange ? widthScale : heightScale);
  return [
    resize.startWidth * (scale - 1),
    resize.startHeight * (scale - 1)
  ];
}
function applyInspectResizeFrame() {
  const resize = activeInspectResize;
  if (!resize) return;
  markMercuryMutationTargets([resize.target, resize.parent]);
  resize.rafId = null;
  const dx = resize.latestClientX - resize.startClientX;
  const dy = resize.latestClientY - resize.startClientY;
  const resizesFromLeft = resize.handle === "nw" || resize.handle === "sw" || resize.handle === "w";
  const resizesFromTop = resize.handle === "nw" || resize.handle === "ne" || resize.handle === "n";
  const resizesWidth = resize.handle !== "n" && resize.handle !== "s";
  const resizesHeight = resize.handle !== "e" && resize.handle !== "w";
  const unconstrainedWidthDelta = resizesFromLeft ? -dx : dx;
  const unconstrainedHeightDelta = resizesFromTop ? -dy : dy;
  const [widthDelta, heightDelta] = constrainInspectResizeToAspectRatio(
    resize,
    unconstrainedWidthDelta,
    unconstrainedHeightDelta
  );
  if (resizesWidth) {
    if (resize.parentDisplay === "grid" && resize.parent && resize.parentOid && resize.gridColumns.length > 1) {
      resize.parent.style.gridTemplateColumns = gridTrackStyle(
        resizeAdjacentGridTracks(
          resize.gridColumns,
          resize.gridColumnIndex,
          widthDelta,
          resizesFromLeft ? -1 : 1
        )
      );
    } else {
      const width = Math.max(8, Math.round(resize.startWidth + widthDelta));
      resize.target.style.width = width + "px";
      if (resizesFromLeft && resize.horizontalOffsetProperty) {
        const actualWidthDelta = width - resize.startWidth;
        resize.target.style[resize.horizontalOffsetProperty] = Math.round(resize.startHorizontalOffset - actualWidthDelta) + "px";
      }
      if (resize.parentDisplay === "flex" && resize.parentFlexDirection.startsWith("row")) {
        resize.target.style.flexBasis = width + "px";
      }
    }
  }
  if (resizesHeight) {
    if (resize.parentDisplay === "grid" && resize.parent && resize.parentOid && resize.gridRows.length > 1) {
      resize.parent.style.gridTemplateRows = gridTrackStyle(
        resizeAdjacentGridTracks(
          resize.gridRows,
          resize.gridRowIndex,
          heightDelta,
          resizesFromTop ? -1 : 1
        )
      );
    } else {
      const height = Math.max(8, Math.round(resize.startHeight + heightDelta));
      resize.target.style.height = height + "px";
      if (resizesFromTop && resize.verticalOffsetProperty) {
        const actualHeightDelta = height - resize.startHeight;
        resize.target.style[resize.verticalOffsetProperty] = Math.round(resize.startVerticalOffset - actualHeightDelta) + "px";
      }
      if (resize.parentDisplay === "flex" && resize.parentFlexDirection.startsWith("column")) {
        resize.target.style.flexBasis = height + "px";
      }
    }
  }
  positionSelectedOverlay();
}
function scheduleInspectResizeFrame() {
  const resize = activeInspectResize;
  if (!resize || resize.rafId !== null) return;
  resize.rafId = bridgeRequestAnimationFrame(applyInspectResizeFrame);
}
function inspectResizeStyleBaseline(element, computed, properties) {
  return Object.fromEntries(properties.map((property) => {
    const cssName = property.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
    const inline = element.style.getPropertyValue(cssName);
    return [property, inline || computed.getPropertyValue(cssName)];
  }));
}
function hasDynamicSizeBinding(target) {
  return dynamicControlsEnabled && (isDynamicControlBinding(target.style.width) || isDynamicControlBinding(target.style.height));
}
function startInspectResize(e, handle) {
  if (!inspectResizeEnabled || selectedOverlayEntries.length !== 1) return;
  const entry = selectedOverlayEntries.find(
    (candidate) => candidate.resizeHandles.some((resizeHandle) => resizeHandle === e.target)
  );
  if (!entry || hasDynamicSizeBinding(entry.target)) return;
  const oid = entry.target.getAttribute("data-oid");
  if (!oid) return;
  const props = domEvidenceManager.capture(entry.target);
  const rect = entry.target.getBoundingClientRect();
  const parent = entry.target.parentElement;
  const parentRect = parent?.getBoundingClientRect() ?? null;
  const parentStyle = parent ? getComputedStyle(parent) : null;
  const targetStyle = getComputedStyle(entry.target);
  const parentProps = parent ? domEvidenceManager.capture(parent) : null;
  const paddingLeft = parentStyle ? cssPixels(parentStyle.paddingLeft) : 0;
  const paddingTop = parentStyle ? cssPixels(parentStyle.paddingTop) : 0;
  const columnGap = parentStyle ? cssPixels(parentStyle.columnGap) : 0;
  const rowGap = parentStyle ? cssPixels(parentStyle.rowGap) : 0;
  const gridColumns = parentStyle ? resolvedGridTracks(parentStyle.gridTemplateColumns) : [];
  const gridRows = parentStyle ? resolvedGridTracks(parentStyle.gridTemplateRows) : [];
  const horizontalOffsetProperty = inspectResizeOffsetProperty(targetStyle, "horizontal");
  const verticalOffsetProperty = inspectResizeOffsetProperty(targetStyle, "vertical");
  const captureEl = e.target instanceof HTMLElement ? e.target : entry.outlineEl;
  try {
    captureEl.setPointerCapture(e.pointerId);
  } catch {
  }
  activeInspectResize = {
    target: entry.target,
    captureEl,
    oid,
    instanceIndex: props.instanceIndex,
    handle,
    pointerId: e.pointerId,
    startClientX: e.clientX,
    startClientY: e.clientY,
    startWidth: rect.width,
    startHeight: rect.height,
    latestClientX: e.clientX,
    latestClientY: e.clientY,
    latestShiftKey: e.shiftKey,
    horizontalOffsetProperty,
    verticalOffsetProperty,
    startHorizontalOffset: inspectResizeStartOffset(
      entry.target,
      targetStyle,
      horizontalOffsetProperty,
      rect
    ),
    startVerticalOffset: inspectResizeStartOffset(
      entry.target,
      targetStyle,
      verticalOffsetProperty,
      rect
    ),
    beforeStyle: inspectResizeStyleBaseline(entry.target, targetStyle, [
      "width",
      "height",
      "flexBasis",
      "left",
      "top",
      "marginLeft",
      "marginTop"
    ]),
    originalStyleAttr: entry.target.getAttribute("style"),
    parent,
    parentOid: parent?.getAttribute("data-oid") ?? null,
    parentInstanceIndex: parentProps?.instanceIndex ?? 0,
    parentIsShared: parentProps?.isShared ?? false,
    parentBeforeStyle: parent && parentStyle ? inspectResizeStyleBaseline(parent, parentStyle, [
      "gridTemplateColumns",
      "gridTemplateRows"
    ]) : {},
    originalParentStyleAttr: parent?.getAttribute("style") ?? null,
    parentDisplay: parentStyle?.display ?? "",
    parentFlexDirection: parentStyle?.flexDirection ?? "",
    columnGap,
    rowGap,
    gridColumns,
    gridRows,
    gridColumnIndex: parentRect ? gridTrackIndex(gridColumns, columnGap, parentRect.left + paddingLeft, rect.left + rect.width / 2) : 0,
    gridRowIndex: parentRect ? gridTrackIndex(gridRows, rowGap, parentRect.top + paddingTop, rect.top + rect.height / 2) : 0,
    rafId: null
  };
}
function cancelInspectResize() {
  const resize = activeInspectResize;
  if (!resize) return;
  consumeInspectStyleHandoff(resize.target);
  if (resize.rafId !== null) bridgeCancelAnimationFrame(resize.rafId);
  try {
    resize.captureEl.releasePointerCapture(resize.pointerId);
  } catch {
  }
  if (resize.originalStyleAttr === null) resize.target.removeAttribute("style");
  else resize.target.setAttribute("style", resize.originalStyleAttr);
  if (resize.parent) {
    if (resize.originalParentStyleAttr === null) resize.parent.removeAttribute("style");
    else resize.parent.setAttribute("style", resize.originalParentStyleAttr);
  }
  activeInspectResize = null;
  positionSelectedOverlay();
}
function stageOptimisticHandoff(handoffs, el, payload, readPainted, restore) {
  const existing = handoffs.get(el);
  if (existing) clearTimeout(existing.rollbackTimer);
  const painted = readPainted();
  const handoff = { ...payload };
  handoff.rollbackTimer = setTimeout(function() {
    if (handoffs.get(el) !== handoff) return;
    handoffs.delete(el);
    if (!el.isConnected || readPainted() !== painted) return;
    restore();
    positionSelectedOverlay();
  }, OPTIMISTIC_HANDOFF_TIMEOUT_MS);
  handoffs.set(el, handoff);
}
function consumeOptimisticHandoff(handoffs, el) {
  const handoff = handoffs.get(el) ?? null;
  if (!handoff) return null;
  clearTimeout(handoff.rollbackTimer);
  handoffs.delete(el);
  return handoff;
}
function stageInspectStyleHandoff(el, prevStyleAttr) {
  stageOptimisticHandoff(
    inspectStyleHandoffs,
    el,
    { prevStyleAttr },
    function() {
      return el.getAttribute("style");
    },
    function() {
      if (prevStyleAttr === null) el.removeAttribute("style");
      else el.setAttribute("style", prevStyleAttr);
    }
  );
}
function consumeInspectStyleHandoff(el) {
  return consumeOptimisticHandoff(inspectStyleHandoffs, el);
}
function onInspectResizePointerCancel(e) {
  if (!activeInspectResize || e.pointerId !== activeInspectResize.pointerId) return;
  cancelInspectResize();
}
function inspectResizeFlexBasis(parentDisplay, parentFlexDirection, width, height) {
  if (parentDisplay !== "flex") return { flexBasis: void 0, flexBasisDimension: void 0 };
  if (parentFlexDirection.startsWith("row") && width !== void 0) {
    return { flexBasis: width, flexBasisDimension: "width" };
  }
  if (parentFlexDirection.startsWith("column") && height !== void 0) {
    return { flexBasis: height, flexBasisDimension: "height" };
  }
  return { flexBasis: void 0, flexBasisDimension: void 0 };
}
function finishInspectResize(e) {
  const resize = activeInspectResize;
  if (!resize || e.pointerId !== resize.pointerId) return;
  stopInspectInteraction(e);
  if (resize.rafId !== null) bridgeCancelAnimationFrame(resize.rafId);
  const dx = resize.latestClientX - resize.startClientX;
  const dy = resize.latestClientY - resize.startClientY;
  const resizesFromLeft = resize.handle === "nw" || resize.handle === "sw" || resize.handle === "w";
  const resizesFromTop = resize.handle === "nw" || resize.handle === "ne" || resize.handle === "n";
  const resizesWidth = resize.handle !== "n" && resize.handle !== "s";
  const resizesHeight = resize.handle !== "e" && resize.handle !== "w";
  const movedOnActiveAxis = resizesWidth && dx !== 0 || resizesHeight && dy !== 0;
  if (!movedOnActiveAxis) {
    cancelInspectResize();
    return;
  }
  applyInspectResizeFrame();
  const rect = resize.target.getBoundingClientRect();
  const resizesGridColumns = resizesWidth && resize.parentDisplay === "grid" && Boolean(resize.parentOid) && resize.gridColumns.length > 1;
  const resizesGridRows = resizesHeight && resize.parentDisplay === "grid" && Boolean(resize.parentOid) && resize.gridRows.length > 1;
  const width = resizesWidth && !resizesGridColumns ? Math.round(rect.width) : void 0;
  const height = resizesHeight && !resizesGridRows ? Math.round(rect.height) : void 0;
  const horizontalOffsetProperty = resizesFromLeft && width !== void 0 ? resize.horizontalOffsetProperty : null;
  const verticalOffsetProperty = resizesFromTop && height !== void 0 ? resize.verticalOffsetProperty : null;
  const horizontalOffset = horizontalOffsetProperty ? cssPixels(resize.target.style[horizontalOffsetProperty]) : void 0;
  const verticalOffset = verticalOffsetProperty ? cssPixels(resize.target.style[verticalOffsetProperty]) : void 0;
  const { flexBasis, flexBasisDimension } = inspectResizeFlexBasis(
    resize.parentDisplay,
    resize.parentFlexDirection,
    width,
    height
  );
  const parentStylePatch = {};
  const parentBeforeStyle = {};
  if (resizesGridColumns && resize.parent) {
    parentStylePatch.gridTemplateColumns = resize.parent.style.gridTemplateColumns;
    parentBeforeStyle.gridTemplateColumns = resize.parentBeforeStyle.gridTemplateColumns ?? "";
  }
  if (resizesGridRows && resize.parent) {
    parentStylePatch.gridTemplateRows = resize.parent.style.gridTemplateRows;
    parentBeforeStyle.gridTemplateRows = resize.parentBeforeStyle.gridTemplateRows ?? "";
  }
  const parentEdit = resize.parentOid && Object.keys(parentStylePatch).length > 0 ? {
    oid: resize.parentOid,
    ...resize.parentIsShared ? { instanceIndex: resize.parentInstanceIndex } : {},
    style: parentStylePatch,
    beforeStyle: parentBeforeStyle
  } : void 0;
  const beforeStyle = {
    ...width !== void 0 ? {
      width: resize.beforeStyle.width ?? "",
      ...horizontalOffsetProperty ? { [horizontalOffsetProperty]: resize.beforeStyle[horizontalOffsetProperty] ?? "" } : {},
      ...flexBasis !== void 0 && flexBasisDimension === "width" ? { flexBasis: resize.beforeStyle.flexBasis ?? "" } : {}
    } : {},
    ...height !== void 0 ? {
      height: resize.beforeStyle.height ?? "",
      ...verticalOffsetProperty ? { [verticalOffsetProperty]: resize.beforeStyle[verticalOffsetProperty] ?? "" } : {},
      ...flexBasis !== void 0 && flexBasisDimension === "height" ? { flexBasis: resize.beforeStyle.flexBasis ?? "" } : {}
    } : {}
  };
  const props = domEvidenceManager.capture(resize.target);
  try {
    resize.captureEl.releasePointerCapture(e.pointerId);
  } catch {
  }
  if (width !== void 0 || height !== void 0) {
    stageInspectStyleHandoff(resize.target, resize.originalStyleAttr);
  }
  if (parentEdit && resize.parent) {
    stageInspectStyleHandoff(resize.parent, resize.originalParentStyleAttr);
  }
  activeInspectResize = null;
  positionSelectedOverlay();
  post({
    source: "mercury-bridge",
    type: "element-resize-commit",
    oid: resize.oid,
    width,
    height,
    flexBasis,
    flexBasisDimension,
    horizontalOffsetProperty,
    horizontalOffset,
    verticalOffsetProperty,
    verticalOffset,
    instanceIndex: resize.instanceIndex,
    beforeStyle,
    props,
    parentEdit
  });
}
function stopInspectInteraction(e) {
  e.preventDefault();
  e.stopPropagation();
  e.stopImmediatePropagation();
}
function isAdditiveSelectionEvent(e) {
  return e.shiftKey || e.metaKey || e.ctrlKey;
}
var CLIPPING_OVERFLOW = /^(hidden|scroll|auto|clip|overlay)$/;
function inspectVisibleBox(target) {
  let top = 0;
  let left = 0;
  let bottom = window.innerHeight || document.documentElement.clientHeight || 0;
  let right = window.innerWidth || document.documentElement.clientWidth || 0;
  let node = target.parentElement;
  while (node && node !== document.documentElement) {
    let clips = false;
    try {
      const cs = window.getComputedStyle(node);
      clips = CLIPPING_OVERFLOW.test(cs.overflowX) || CLIPPING_OVERFLOW.test(cs.overflowY);
    } catch {
      clips = false;
    }
    if (clips) {
      const r = node.getBoundingClientRect();
      if (r.top > top) top = r.top;
      if (r.left > left) left = r.left;
      if (r.bottom < bottom) bottom = r.bottom;
      if (r.right < right) right = r.right;
    }
    node = node.parentElement;
  }
  return { top, left, bottom, right };
}
function scrollInspectTargetIntoView(target) {
  const rect = target.getBoundingClientRect();
  if (rect.width <= 0 && rect.height <= 0) return;
  const visible = inspectVisibleBox(target);
  const fullyVisible = rect.top >= visible.top && rect.left >= visible.left && rect.bottom <= visible.bottom && rect.right <= visible.right;
  if (fullyVisible) return;
  const visibleHeight = visible.bottom - visible.top;
  const block = visibleHeight <= 0 || rect.height >= visibleHeight ? "start" : "center";
  let behavior = "smooth";
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) behavior = "auto";
  } catch {
  }
  try {
    target.scrollIntoView({ block, inline: "nearest", behavior });
  } catch {
    target.scrollIntoView(true);
  }
  schedulePositionSync();
}
var POPUP_TRIGGER_SELECTOR = '[aria-haspopup]:not([aria-haspopup="false"]), button[aria-expanded], a[aria-expanded], [role="button"][aria-expanded]';
function opensPopup(el) {
  return el.closest?.(POPUP_TRIGGER_SELECTOR) != null;
}
function selectInspectTarget(target, append = false, event, oidTarget = target, keyboardDirection, forwardedPointer = false) {
  const resolvedOidEl = oidTarget.getAttribute("data-oid") ? oidTarget : findStampedSvgRoot(oidTarget) ?? oidTarget;
  const untaggedId = cursorMode === "inspect" && !resolvedOidEl.getAttribute("data-oid") ? untaggedTargetId(resolvedOidEl) : null;
  const oid = untaggedId ?? resolvedOidEl.getAttribute("data-oid");
  if (!oid) return;
  const isPointerSelection = Boolean(
    event && (event.type === "pointerdown" || event.type === "pointerup" || event.detail > 0)
  );
  if (cursorMode === "inspect" && isPointerSelection) {
    if (!isInspectInteractionFrozen()) {
      const activeElement = document.activeElement;
      if (activeElement && activeElement !== document.body && typeof activeElement.blur === "function") activeElement.blur();
    }
    try {
      window.focus();
    } catch {
    }
  }
  if (!(altCycleClickPending && event?.type === "pointerdown" && event.altKey)) resetHitStackCycle();
  const isInspectPointer = cursorMode === "inspect" && (isPointerSelection || forwardedPointer);
  if (cursorMode !== "comment") setSelectedTarget(target, append, isInspectPointer ? getTargetHitStackCount(target) : 0);
  hideOverlay();
  let point;
  if (event && isPointerSelection) {
    const rect = target.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
      point = {
        xRatio: clamp01((event.clientX - rect.left) / rect.width),
        yRatio: clamp01((event.clientY - rect.top) / rect.height)
      };
    }
  }
  post({
    source: "mercury-bridge",
    type: "element-selected",
    oid,
    append,
    props: domEvidenceManager.capture(target),
    ...point ? { point } : {},
    ...keyboardDirection ? { inputType: "keyboard", direction: keyboardDirection } : {},
    // Fields for the discoverability tips. An Alt+Click cycle passes no count;
    // the user already knows the gesture.
    // An Alt+Click cycle skips the raycast, and the user already knows the gesture.
    ...isInspectPointer && !event?.altKey ? { layerCount: getTargetHitStackCount(target) } : {},
    ...cursorMode === "inspect" && !event?.altKey && opensPopup(target) ? { opensPopup: true } : {}
  });
}
function isInlineTextEventTarget(value) {
  const active = activeInlineTextEdit;
  return Boolean(
    active && value instanceof Node && active.editingHost.contains(value) && !isProtectedInlineNode(value, active.target)
  );
}
function canEditDynamicTextSourceTarget(target, isShared) {
  return target !== null && (target.sourceKind !== "text" || !isShared);
}
function readDynamicTextSourceTokens(target) {
  const structure = target.getAttribute("data-oid-text-source");
  const tokens = structure?.split("|") ?? [];
  if (!structure || structure.length > 2e3 || !tokens.every(isDynamicTextSourceToken)) return null;
  const liveStructure = readDirectTextStructure(target);
  const liveTokens = liveStructure ? liveStructure.split("|") : [];
  if (tokens.length !== liveTokens.length || tokens.some((token2, index) => token2.startsWith("element:") ? token2 !== liveTokens[index] : liveTokens[index] !== "text")) return null;
  return tokens.some((token2) => token2.startsWith("expression:")) ? tokens : null;
}
function isSafeInlineTextTarget(target) {
  if (!inlineTextEditEnabled) return false;
  if (target.getAttribute("data-oid-text-editable") === "false" && !readDynamicTextSourceTokens(target)) return false;
  if (isSafeInlinePlaceholderTarget(target)) return true;
  const directText = readDirectText(target);
  if (directText.trim().length === 0 || directText.length > 1e4) return false;
  if (readDirectTextSegments(target).length === 0) return false;
  return !target.matches(
    "input, textarea, select, option, script, style, template, img, svg, video, audio, canvas, iframe"
  );
}
function isSafeInlinePlaceholderTarget(target) {
  if (!target.hasAttribute("placeholder")) return false;
  if ((target.getAttribute("placeholder") || "").length > 1e4) return false;
  if (!(target instanceof HTMLInputElement) && !(target instanceof HTMLTextAreaElement)) return false;
  const dynamicAttributes = (target.getAttribute("data-oid-attr-dynamic") || "").split(",").map((name) => name.trim().toLowerCase());
  if (dynamicAttributes.includes("placeholder")) return false;
  if (target.disabled || target.readOnly) return false;
  if (target instanceof HTMLTextAreaElement) return true;
  return INLINE_PLACEHOLDER_INPUT_TYPES.has(target.type);
}
function readDirectText(target) {
  let text = "";
  for (let i = 0; i < target.childNodes.length; i++) {
    const child = target.childNodes[i];
    if (child.nodeType === 3) text += child.nodeValue || "";
  }
  return text;
}
function readDirectTextSegments(target) {
  const segments = [];
  for (let i = 0; i < target.childNodes.length; i++) {
    const child = target.childNodes[i];
    if (child.nodeType !== 3) continue;
    const text = child.nodeValue || "";
    if (text.trim().length === 0) continue;
    segments.push({ index: segments.length, domIndex: i, text });
  }
  return segments;
}
function pointFallsInsideTextNode(textNode, clientX, clientY) {
  const range = document.createRange();
  range.selectNodeContents(textNode);
  const rects = Array.from(range.getClientRects());
  range.detach?.();
  return rects.some((rect) => clientX >= rect.left - 2 && clientX <= rect.right + 2 && clientY >= rect.top - 2 && clientY <= rect.bottom + 2);
}
function directTextSegmentAtPoint(target, clientX, clientY) {
  const segments = readDirectTextSegments(target);
  if (segments.length === 0) return null;
  if (typeof clientX !== "number" || typeof clientY !== "number") {
    return segments.length === 1 ? segments[0] ?? null : null;
  }
  const caretDocument = document;
  const caretNode = caretDocument.caretPositionFromPoint?.(clientX, clientY)?.offsetNode ?? caretDocument.caretRangeFromPoint?.(clientX, clientY)?.startContainer ?? null;
  if (caretNode?.nodeType === 3 && caretNode.parentNode === target) {
    const domIndex = Array.prototype.indexOf.call(target.childNodes, caretNode);
    const segment = segments.find((candidate) => candidate.domIndex === domIndex);
    if (segment && pointFallsInsideTextNode(caretNode, clientX, clientY)) return segment;
  }
  for (const segment of segments) {
    const node = target.childNodes[segment.domIndex];
    if (node?.nodeType === 3 && pointFallsInsideTextNode(node, clientX, clientY)) return segment;
  }
  return null;
}
function shouldEditDirectTextSegment(target, segments) {
  if (segments.length > 1) return true;
  let directTextNodeCount = 0;
  for (let i = 0; i < target.childNodes.length; i++) {
    const child = target.childNodes[i];
    if (child.nodeType === 1) return true;
    if (child.nodeType === 3) directTextNodeCount += 1;
  }
  return directTextNodeCount > 1;
}
function readDirectTextStructure(target) {
  const tokens = [];
  for (let i = 0; i < target.childNodes.length; i++) {
    const child = target.childNodes[i];
    if (child.nodeType === 3) {
      if ((child.nodeValue || "").trim().length > 0) tokens.push("text");
    } else if (child.nodeType === 1) {
      tokens.push("element:" + child.tagName.toLowerCase());
    }
  }
  return tokens.join("|");
}
function readInlineText(active) {
  if (active.editTarget === "placeholder") return active.editingHost.value;
  let text = "";
  const append = (node) => {
    if (node.nodeType === 3) {
      text += node.nodeValue || "";
      return;
    }
    if (!(node instanceof HTMLElement)) return;
    if (node.getAttribute("data-mercury-inline-protected") === "true") return;
    if (node.tagName === "BR") {
      text += "\n";
      return;
    }
    const startsAt = text.length;
    for (let i = 0; i < node.childNodes.length; i++) append(node.childNodes[i]);
    if (/^(DIV|P)$/.test(node.tagName) && text.length > startsAt && !text.endsWith("\n")) text += "\n";
  };
  for (let i = 0; i < active.editingHost.childNodes.length; i++) {
    append(active.editingHost.childNodes[i]);
  }
  return text;
}
function inlineTextProps(active, text) {
  const props = { ...active.baseProps };
  if (active.editTarget === "placeholder") {
    props.attributes = { ...props.attributes, placeholder: text };
    return props;
  }
  props.textContent = (active.target.textContent || "").slice(0, 200);
  if (active.textSegment) {
    props.directTextSegments = props.directTextSegments.map((segment) => segment.index === active.textSegment?.index ? { ...segment, text } : segment);
    props.directText = active.originalChildNodes.map((child, domIndex) => {
      if (child.nodeType !== 3) return "";
      if (domIndex === active.textSegment?.domIndex) return text;
      return active.originalTextValues.get(child) ?? child.nodeValue ?? "";
    }).join("");
  } else {
    props.directText = text;
    props.hasNonTextChildren = active.protectedChildren.length > 0;
  }
  props.directTextTruncated = false;
  return props;
}
var INLINE_TEXT_HISTORY_IDLE_MS = 1e3;
function inlineTextHistoryNow() {
  return typeof performance !== "undefined" && typeof performance.now === "function" ? performance.now() : Date.now();
}
function beginInlineTextHistoryBurst(active) {
  const now = inlineTextHistoryNow();
  if (active.activeHistoryMutationId === null || active.lastHistoryInputAt === null || now - active.lastHistoryInputAt > INLINE_TEXT_HISTORY_IDLE_MS) {
    let mutationId = "";
    do {
      inlineTextHistorySequence += 1;
      mutationId = "inline-text-" + Date.now().toString(36) + "-" + inlineTextHistorySequence.toString(36);
    } while (mutationLog.has(mutationId));
    active.activeHistoryMutationId = mutationId;
    active.activeHistoryBeforeText = active.lastPublishedText;
    active.historyMutationIds.push(mutationId);
    const burstTarget = active.target;
    const burstChildNodes = active.originalChildNodes.slice();
    const burstPaint = directTextPainter(burstTarget, active.textSegment?.domIndex ?? null);
    const burstText = active.lastPublishedText;
    mutationLog.set(mutationId, [{
      op: "setText",
      el: burstTarget,
      restore: function() {
        return restorePaintedDirectText(burstTarget, burstChildNodes, burstPaint, burstText);
      }
    }]);
  }
  active.lastHistoryInputAt = now;
  return active.activeHistoryMutationId;
}
function inlineTextHistoryHtml(active, text) {
  if (!active.textSegment) return active.target.innerHTML;
  const clone = active.target.cloneNode(true);
  const editor = clone.querySelector('[data-mercury-inline-segment-editor="true"]');
  if (editor) editor.replaceWith(document.createTextNode(text));
  return clone.innerHTML;
}
function publishInlineTextDraft() {
  const active = activeInlineTextEdit;
  if (!active) return;
  const text = readInlineText(active);
  const mutationId = active.editTarget === "text" ? beginInlineTextHistoryBurst(active) : null;
  post({
    source: "mercury-bridge",
    type: "inline-text-draft",
    oid: active.oid,
    text,
    editTarget: active.editTarget,
    props: inlineTextProps(active, text),
    ...active.editTarget === "text" && active.textSegment ? { textSegment: active.textSegment } : {},
    ...mutationId ? { mutationId } : {},
    ...active.editTarget === "placeholder" ? { historyBeforeText: active.originalText } : active.activeHistoryBeforeText !== null ? { historyBeforeText: active.activeHistoryBeforeText } : {}
  });
  if (active.editTarget === "text") {
    active.lastPublishedHtml = inlineTextHistoryHtml(active, text);
    active.lastPublishedText = text;
  }
  positionSelectedOverlay();
}
var inlineCaretEl = null;
var inlineCaretHost = null;
var inlineCaretUpdate = null;
var inlineCaretCancel = null;
var inlineCaretResizeObserver = null;
function inlineCaretNeedsNativeCaret(host) {
  const hostMode = window.getComputedStyle(host).writingMode;
  if (hostMode && hostMode !== "horizontal-tb") return true;
  for (let node = host; node; node = node.parentElement) {
    const style = window.getComputedStyle(node);
    const rotate = style.rotate;
    if (rotate && rotate !== "none") {
      const angle = parseFloat(rotate.trim().split(" ").pop() || "");
      if (!Number.isFinite(angle) || angle !== 0) return true;
    }
    const transform = style.transform;
    if (!transform || transform === "none") continue;
    const values = transform.slice(transform.indexOf("(") + 1, -1).split(",").map(parseFloat);
    const b = values[1];
    const c = transform.startsWith("matrix3d") ? values[4] : values[2];
    if (!Number.isFinite(b) || !Number.isFinite(c)) return true;
    if (Math.abs(b) > 1e-3 || Math.abs(c) > 1e-3) return true;
  }
  const rootTransform = window.getComputedStyle(document.documentElement).transform;
  if (rootTransform && rootTransform !== "none") return true;
  try {
    return host.closest("dialog:modal, :popover-open") !== null;
  } catch {
    return host.closest("dialog[open]") !== null;
  }
}
function inlineCaretClipAncestors(host) {
  const clips = [];
  for (let node = host; node; node = node.parentElement) {
    if (node === document.documentElement || node === document.body) break;
    const style = window.getComputedStyle(node);
    if (style.display === "contents") continue;
    const contain = style.contain || "";
    const paints = contain.indexOf("paint") !== -1 || contain.indexOf("strict") !== -1 || contain.indexOf("content") !== -1;
    const x = paints || style.overflowX !== "visible";
    const y = paints || style.overflowY !== "visible";
    if (x || y) clips.push({ el: node, x, y });
  }
  return clips;
}
function stopInlineCaretOverlay() {
  if (inlineCaretUpdate) {
    document.removeEventListener("selectionchange", inlineCaretUpdate);
    document.removeEventListener("input", inlineCaretUpdate, true);
    window.removeEventListener("scroll", inlineCaretUpdate, true);
    window.removeEventListener("resize", inlineCaretUpdate);
  }
  if (inlineCaretResizeObserver) inlineCaretResizeObserver.disconnect();
  inlineCaretResizeObserver = null;
  if (inlineCaretCancel) inlineCaretCancel();
  inlineCaretCancel = null;
  inlineCaretUpdate = null;
  inlineCaretHost = null;
  if (inlineCaretEl) {
    try {
      inlineCaretEl.remove();
    } catch {
    }
    inlineCaretEl = null;
  }
  document.documentElement.removeAttribute("data-mercury-inline-caret");
}
function startInlineCaretOverlay(host) {
  stopInlineCaretOverlay();
  if (inlineCaretNeedsNativeCaret(host)) return;
  const clips = inlineCaretClipAncestors(host);
  const el = document.createElement("div");
  el.setAttribute("data-mercury-overlay", "inline-caret");
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = [
    "position:fixed",
    "display:none",
    "width:2px",
    "margin:0",
    "padding:0",
    "border:0",
    "border-radius:1px",
    // One look on every background, with nothing read from the page: a black bar
    // with a white edge. On a light fill the black reads, on a dark one the white
    // edge outlines it, and on anything in between both do.
    "background:#000000",
    "box-shadow:0 0 0 1px #ffffff",
    "pointer-events:none",
    "z-index:2147483647",
    "animation:mercury-inline-caret-blink 1.06s steps(1) infinite"
  ].join(";");
  ensureInspectCursorStyle();
  document.documentElement.appendChild(el);
  inlineCaretEl = el;
  inlineCaretHost = host;
  let lastLeft = NaN;
  let lastTop = NaN;
  const root = document.documentElement;
  let rafId = null;
  const draw = function() {
    rafId = null;
    if (!inlineCaretEl || inlineCaretHost !== host) return;
    const sel = document.getSelection();
    if (!sel || sel.rangeCount === 0 || !sel.isCollapsed || !host.contains(sel.anchorNode)) {
      el.style.display = "none";
      lastLeft = NaN;
      return;
    }
    const rects = sel.getRangeAt(0).getClientRects();
    const rect = rects[0] ?? null;
    const ambiguous = rect !== null && Array.prototype.some.call(
      rects,
      (other) => Math.abs(other.top - rect.top) > 1 || Math.abs(other.left - rect.left) > 1
    );
    if (!rect || ambiguous || rect.height === 0 && rect.width === 0) {
      el.style.display = "none";
      lastLeft = NaN;
      root.removeAttribute("data-mercury-inline-caret");
      return;
    }
    root.setAttribute("data-mercury-inline-caret", "true");
    const height = Math.max(rect.height, 14);
    const top = rect.top - (height - rect.height) / 2;
    const left = rect.left - 1;
    const midY = top + height / 2;
    for (const clip of clips) {
      const box = clip.el.getBoundingClientRect();
      if (clip.x && (rect.left < box.left - 1 || rect.left > box.right + 1) || clip.y && (midY < box.top || midY > box.bottom)) {
        el.style.display = "none";
        lastLeft = NaN;
        return;
      }
    }
    el.style.left = left + "px";
    el.style.top = top + "px";
    el.style.height = height + "px";
    el.style.display = "block";
    if (left !== lastLeft || top !== lastTop) {
      lastLeft = left;
      lastTop = top;
      const blink = el.getAnimations()[0];
      if (blink) blink.currentTime = 0;
    }
  };
  const update = function() {
    if (rafId === null) rafId = bridgeRequestAnimationFrame(draw);
  };
  inlineCaretUpdate = update;
  inlineCaretCancel = function() {
    if (rafId !== null) bridgeCancelAnimationFrame(rafId);
    rafId = null;
  };
  document.addEventListener("selectionchange", update);
  document.addEventListener("input", update, true);
  window.addEventListener("scroll", update, true);
  window.addEventListener("resize", update);
  if (typeof ResizeObserver !== "undefined") {
    inlineCaretResizeObserver = new ResizeObserver(update);
    inlineCaretResizeObserver.observe(host);
  }
  root.setAttribute("data-mercury-inline-caret", "true");
  draw();
}
function removeInlineTextListeners(active) {
  stopInlineCaretOverlay();
  const editingHost = active.editingHost;
  editingHost.removeEventListener("input", onInlineTextInput);
  editingHost.removeEventListener("keydown", onInlineTextKeyDown);
  editingHost.removeEventListener("blur", onInlineTextBlur);
}
function applyDirectTextEdit(el, newText) {
  let placed = false;
  const toRemove = [];
  for (let i = 0; i < el.childNodes.length; i++) {
    const child = el.childNodes[i];
    if (child.nodeType === 3) {
      if (!placed) {
        child.nodeValue = newText;
        placed = true;
      } else {
        toRemove.push(child);
      }
    }
  }
  for (let i = 0; i < toRemove.length; i++) {
    const n = toRemove[i];
    n.parentNode?.removeChild(n);
  }
  if (!placed) {
    el.appendChild(document.createTextNode(newText));
  }
}
function directTextSiblingsUnchanged(el, expected) {
  let expectedIndex = 0;
  const skipText = function() {
    while (expectedIndex < expected.length && expected[expectedIndex].nodeType === 3) {
      expectedIndex += 1;
    }
  };
  for (let i = 0; i < el.childNodes.length; i++) {
    const child = el.childNodes[i];
    if (child.nodeType === 3) continue;
    skipText();
    if (expected[expectedIndex] !== child) return false;
    expectedIndex += 1;
  }
  skipText();
  return expectedIndex === expected.length;
}
function childNodesUnchanged(el, expected) {
  if (el.childNodes.length !== expected.length) return false;
  for (let i = 0; i < expected.length; i++) {
    if (el.childNodes[i] !== expected[i]) return false;
  }
  return true;
}
function restorePaintedDirectText(el, prevChildNodes, paint, text) {
  if (!directTextSiblingsUnchanged(el, prevChildNodes)) return false;
  paint(text);
  return true;
}
function directTextPainter(el, segmentDomIndex) {
  if (segmentDomIndex === null) {
    return function(value) {
      applyDirectTextEdit(el, value);
    };
  }
  return function(value) {
    const node = el.childNodes[segmentDomIndex];
    if (node?.nodeType === 3) node.nodeValue = value;
  };
}
function textMutationSnapshot(el, authoredTextValues) {
  const childNodes = Array.from(el.childNodes);
  const textValues = /* @__PURE__ */ new Map();
  if (authoredTextValues) {
    for (const [textNode, value] of authoredTextValues) textValues.set(textNode, value);
  } else {
    for (const child of childNodes) {
      if (child.nodeType === 3) {
        textValues.set(child, child.nodeValue ?? "");
      }
    }
  }
  let expected = null;
  return {
    snapshot: {
      op: "setText",
      el,
      restore: function() {
        if (!expected || !childNodesUnchanged(el, expected)) return false;
        for (const [textNode, value] of textValues) textNode.nodeValue = value;
        el.replaceChildren(...childNodes);
        return true;
      }
    },
    seal: function() {
      expected = Array.from(el.childNodes);
    }
  };
}
var inlineTextHandoffs = /* @__PURE__ */ new WeakMap();
function stageInlineTextHandoff(el, authoredTextValues, paintCommitted, restoreAuthored, committedText, originalText, segment) {
  paintCommitted(committedText);
  stageOptimisticHandoff(
    inlineTextHandoffs,
    el,
    { authoredTextValues, committedText, segment },
    function() {
      return el.innerHTML;
    },
    function() {
      restoreAuthored(originalText);
    }
  );
}
function inlineTextHandoffAnswers(handoff, committedText, segment) {
  if (!handoff || handoff.committedText !== committedText) return false;
  if (!handoff.segment || !segment) return handoff.segment === null && segment === null;
  return handoff.segment.index === segment.index && handoff.segment.domIndex === segment.domIndex && handoff.segment.expectedText === segment.expectedText;
}
function peekInlineTextHandoff(el) {
  return inlineTextHandoffs.get(el) ?? null;
}
function consumeInlineTextHandoff(el) {
  return consumeOptimisticHandoff(inlineTextHandoffs, el);
}
function finishInlineTextEdit(commit) {
  const active = activeInlineTextEdit;
  if (!active) return;
  activeInlineTextEdit = null;
  const text = readInlineText(active);
  const props = inlineTextProps(active, text);
  removeInlineTextListeners(active);
  if (active.editTarget === "placeholder") {
    active.stopPositioning();
    active.editingHost.remove();
  } else {
    if (active.editingHost === active.target) {
      if (active.originalContentEditable === null) {
        active.target.removeAttribute("contenteditable");
      } else {
        active.target.setAttribute("contenteditable", active.originalContentEditable);
      }
    }
    for (const child of active.protectedChildren) {
      if (child.contentEditable === null) child.element.removeAttribute("contenteditable");
      else child.element.setAttribute("contenteditable", child.contentEditable);
      if (child.protectedMarker === null) {
        child.element.removeAttribute("data-mercury-inline-protected");
      } else {
        child.element.setAttribute("data-mercury-inline-protected", child.protectedMarker);
      }
    }
    for (const [textNode, value] of active.originalTextValues) textNode.nodeValue = value;
    active.target.replaceChildren(...active.originalChildNodes);
    const authoredTextValues = new Map(active.originalTextValues);
    if (commit && text !== active.originalText) {
      const target = active.target;
      const segmentNode = active.textSegment ? target.childNodes[active.textSegment.domIndex] : null;
      const segmentTextNode = segmentNode?.nodeType === 3 ? segmentNode : null;
      const paintText = active.textSegment ? function(value) {
        if (segmentTextNode) segmentTextNode.nodeValue = value;
      } : function(value) {
        applyDirectTextEdit(target, value);
      };
      const prevStyleAttr = target.getAttribute("style");
      const prevWhiteSpace = target.style.whiteSpace;
      const paintCommitted = function(value) {
        paintText(value);
        if (/[\r\n]/.test(value)) target.style.whiteSpace = "pre-wrap";
      };
      const restoreAuthored = function(value) {
        paintText(value);
        target.style.whiteSpace = prevWhiteSpace;
      };
      stageInlineTextHandoff(
        target,
        authoredTextValues,
        paintCommitted,
        restoreAuthored,
        text,
        active.originalText,
        active.textSegment ? {
          index: active.textSegment.index,
          domIndex: active.textSegment.domIndex,
          expectedText: active.originalText
        } : null
      );
      if (target.getAttribute("style") !== prevStyleAttr) {
        stageInspectStyleHandoff(target, prevStyleAttr);
      }
    }
  }
  active.target.removeAttribute("data-mercury-inline-editing");
  if (!commit || text === active.originalText) {
    const historyMutationIds = active.editTarget === "text" ? active.historyMutationIds : [];
    if (active.editTarget === "placeholder" || historyMutationIds.length > 0) {
      post({
        source: "mercury-bridge",
        type: "inline-text-cancel",
        oid: active.oid,
        editTarget: active.editTarget,
        mutationIds: historyMutationIds,
        props: inlineTextProps(active, active.originalText)
      });
    }
    positionSelectedOverlay();
    return;
  }
  post({
    source: "mercury-bridge",
    type: "inline-text-commit",
    oid: active.oid,
    text,
    editTarget: active.editTarget,
    props,
    ...active.editTarget === "text" && active.textSegment ? { textSegment: active.textSegment } : {},
    ...active.editTarget === "text" && active.activeHistoryMutationId ? { mutationId: active.activeHistoryMutationId } : {},
    ...active.editTarget === "placeholder" ? { historyBeforeText: active.originalText } : active.activeHistoryBeforeText !== null ? { historyBeforeText: active.activeHistoryBeforeText } : {}
  });
  positionSelectedOverlay();
}
function onInlineTextInput(e) {
  e.stopPropagation();
  publishInlineTextDraft();
}
function readInspectHistoryShortcut(e) {
  if (!e.metaKey && !e.ctrlKey || e.altKey || e.isComposing) return null;
  const letter = e.key.toLowerCase();
  const isUndo = letter === "z" && !e.shiftKey;
  const isRedo = letter === "y" && !e.shiftKey || letter === "z" && e.shiftKey;
  if (!isUndo && !isRedo) return null;
  const modifier = e.metaKey ? "cmd" : "ctrl";
  if (!isRedo) return { action: "undo", modifier };
  return {
    action: "redo",
    modifier,
    redoKey: letter === "y" ? "y" : "shift-z"
  };
}
function postInspectHistoryShortcut(shortcut, resumeInlineEditing = false) {
  post({
    source: "mercury-bridge",
    type: "history-shortcut",
    ...shortcut,
    ...resumeInlineEditing ? { resumeInlineEditing: true } : {}
  });
}
function onInlineTextKeyDown(e) {
  e.stopPropagation();
  if (e.key === "Escape") {
    e.preventDefault();
    finishInlineTextEdit(false);
    return;
  }
  if (activeInlineTextEdit?.editTarget === "placeholder" && activeInlineTextEdit.editingHost instanceof HTMLInputElement && e.key === "Enter" && !e.isComposing) {
    e.preventDefault();
    finishInlineTextEdit(true);
    return;
  }
  const shortcut = readInspectHistoryShortcut(e);
  if (!shortcut) return;
  e.preventDefault();
  finishInlineTextEdit(true);
  postInspectHistoryShortcut(shortcut, true);
}
function onInlineTextBlur() {
  finishInlineTextEdit(true);
}
function isProtectedInlineNode(node, target) {
  const element = node instanceof HTMLElement ? node : node.parentElement;
  const protectedChild = element?.closest('[data-mercury-inline-protected="true"]');
  return Boolean(protectedChild && target.contains(protectedChild));
}
function placeInlineCaret(target, clientX, clientY) {
  window.focus();
  target.focus({ preventScroll: true });
  const caretDocument = document;
  const pointRange = typeof clientX === "number" && typeof clientY === "number" ? caretDocument.caretRangeFromPoint?.(clientX, clientY) ?? null : null;
  const range = pointRange && target.contains(pointRange.startContainer) && !isProtectedInlineNode(pointRange.startContainer, target) ? pointRange : (() => {
    const fallback = document.createRange();
    let lastEditableText = null;
    for (let i = target.childNodes.length - 1; i >= 0; i--) {
      const child = target.childNodes[i];
      if (child.nodeType === 3) {
        lastEditableText = child;
        break;
      }
    }
    if (lastEditableText) {
      fallback.setStart(lastEditableText, lastEditableText.nodeValue?.length ?? 0);
      fallback.collapse(true);
    } else {
      fallback.selectNodeContents(target);
      fallback.collapse(false);
    }
    return fallback;
  })();
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}
function placeInlinePlaceholderCaret(target) {
  window.focus();
  target.focus({ preventScroll: true });
  try {
    const end = target.value.length;
    target.setSelectionRange(end, end);
  } catch {
  }
}
function positionInlinePlaceholderEditingHost(target, host) {
  const rect = target.getBoundingClientRect();
  host.style.setProperty("top", rect.top + "px", "important");
  host.style.setProperty("left", rect.left + "px", "important");
  host.style.setProperty("width", rect.width + "px", "important");
  host.style.setProperty("height", rect.height + "px", "important");
}
function createInlinePlaceholderEditingHost(target, text) {
  const host = target instanceof HTMLTextAreaElement ? document.createElement("textarea") : document.createElement("input");
  if (host instanceof HTMLInputElement) host.type = "text";
  host.value = text;
  host.setAttribute("aria-label", "Edit placeholder");
  host.setAttribute("data-mercury-overlay", "inline-placeholder-editor");
  host.style.cssText = [
    "position:fixed !important",
    "display:block !important",
    "box-sizing:border-box !important",
    "margin:0 !important",
    "z-index:2147483644 !important",
    "pointer-events:auto !important",
    "cursor:text !important",
    "resize:none !important"
  ].join(";");
  const computed = window.getComputedStyle(target);
  const copiedProperties = [
    "font-family",
    "font-size",
    "font-style",
    "font-variant",
    "font-weight",
    "font-stretch",
    "line-height",
    "letter-spacing",
    "word-spacing",
    "text-align",
    "text-indent",
    "text-transform",
    "text-decoration",
    "direction",
    "writing-mode",
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
    "border-top-width",
    "border-right-width",
    "border-bottom-width",
    "border-left-width",
    "border-top-style",
    "border-right-style",
    "border-bottom-style",
    "border-left-style",
    "border-top-color",
    "border-right-color",
    "border-bottom-color",
    "border-left-color",
    "border-radius",
    "box-shadow",
    "background-image",
    "background-position",
    "background-size",
    "background-repeat",
    "opacity",
    "overflow"
  ];
  for (const property of copiedProperties) {
    host.style.setProperty(property, computed.getPropertyValue(property), "important");
  }
  let placeholderColor = computed.color;
  try {
    placeholderColor = window.getComputedStyle(target, "::placeholder").color || placeholderColor;
  } catch {
  }
  host.style.setProperty("color", placeholderColor, "important");
  host.style.setProperty("caret-color", computed.caretColor || computed.color, "important");
  host.style.setProperty(
    "background-color",
    extractResolvedBackgroundColor(target) || computed.backgroundColor,
    "important"
  );
  document.documentElement.appendChild(host);
  positionInlinePlaceholderEditingHost(target, host);
  let rafId = null;
  const syncPosition = () => {
    rafId = null;
    positionInlinePlaceholderEditingHost(target, host);
  };
  const schedulePosition = () => {
    if (rafId !== null) return;
    rafId = bridgeRequestAnimationFrame(syncPosition);
  };
  document.addEventListener("scroll", schedulePosition, true);
  window.addEventListener("resize", schedulePosition);
  const resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(schedulePosition) : null;
  resizeObserver?.observe(target);
  return {
    host,
    stopPositioning: () => {
      document.removeEventListener("scroll", schedulePosition, true);
      window.removeEventListener("resize", schedulePosition);
      resizeObserver?.disconnect();
      if (rafId !== null) bridgeCancelAnimationFrame(rafId);
    }
  };
}
function createInlineSegmentEditingHost(textNode) {
  const host = document.createElement("mercury-inline-text-editor");
  host.setAttribute("data-mercury-inline-segment-editor", "true");
  host.style.cssText = [
    "display:inline !important",
    "position:static !important",
    "float:none !important",
    "flex:0 1 auto !important",
    "align-self:auto !important",
    "justify-self:auto !important",
    "margin:0 !important",
    "padding:0 !important",
    "border:0 !important",
    "outline:0 !important",
    "background:transparent !important",
    "box-shadow:none !important",
    "opacity:1 !important",
    "transform:none !important",
    "filter:none !important",
    "font:inherit !important",
    "color:inherit !important",
    "letter-spacing:inherit !important",
    "text-transform:inherit !important",
    "text-decoration:inherit !important",
    "line-height:inherit !important",
    "vertical-align:baseline !important",
    "white-space:pre-wrap !important"
  ].join(";");
  textNode.replaceWith(host);
  host.appendChild(textNode);
  return host;
}
function startInlineTextEdit(target, clientX, clientY) {
  if (!isSafeInlineTextTarget(target)) return false;
  if (activeInlineTextEdit?.target === target) {
    if (activeInlineTextEdit.editTarget === "placeholder") {
      placeInlinePlaceholderCaret(activeInlineTextEdit.editingHost);
    } else {
      placeInlineCaret(activeInlineTextEdit.editingHost, clientX, clientY);
    }
    return true;
  }
  finishInlineTextEdit(true);
  const oid = target.getAttribute("data-oid");
  if (!oid) return false;
  if (isSafeInlinePlaceholderTarget(target)) {
    const originalPlaceholder = target.getAttribute("placeholder") || "";
    const { host: editingHost2, stopPositioning } = createInlinePlaceholderEditingHost(
      target,
      originalPlaceholder
    );
    activeInlineTextEdit = {
      target,
      editingHost: editingHost2,
      oid,
      baseProps: extractProps(target),
      originalText: originalPlaceholder,
      editTarget: "placeholder",
      stopPositioning
    };
    target.setAttribute("data-mercury-inline-editing", "true");
    const listenerHost = editingHost2;
    listenerHost.addEventListener("input", onInlineTextInput);
    listenerHost.addEventListener("keydown", onInlineTextKeyDown);
    listenerHost.addEventListener("blur", onInlineTextBlur);
    placeInlinePlaceholderCaret(editingHost2);
    return true;
  }
  const directTextSegments = readDirectTextSegments(target);
  const clickedSegment = directTextSegmentAtPoint(target, clientX, clientY);
  const useSegmentEditor = shouldEditDirectTextSegment(target, directTextSegments);
  if (useSegmentEditor && !clickedSegment) return false;
  const dynamicSourceTokens = target.getAttribute("data-oid-text-editable") === "false" ? readDynamicTextSourceTokens(target) : null;
  const dynamicSourceTarget = clickedSegment && dynamicSourceTokens ? dynamicTextSourceTargetForSegment(dynamicSourceTokens, clickedSegment.index) : null;
  const baseProps = domEvidenceManager.capture(target);
  if (dynamicSourceTokens && !canEditDynamicTextSourceTarget(dynamicSourceTarget, baseProps.isShared)) return false;
  const dynamicTextSegmentTarget = dynamicSourceTokens && dynamicSourceTarget ? {
    sourceIndex: dynamicSourceTarget.sourceIndex,
    sourceKind: dynamicSourceTarget.sourceKind
  } : {};
  const originalHtml = target.innerHTML;
  const originalChildNodes = Array.from(target.childNodes);
  const originalTextValues = /* @__PURE__ */ new Map();
  const protectedChildren = [];
  for (const child of originalChildNodes) {
    if (child.nodeType === 3) {
      originalTextValues.set(child, child.nodeValue || "");
    } else if (!useSegmentEditor && child instanceof HTMLElement) {
      protectedChildren.push({
        element: child,
        contentEditable: child.getAttribute("contenteditable"),
        protectedMarker: child.getAttribute("data-mercury-inline-protected")
      });
      child.setAttribute("contenteditable", "false");
      child.setAttribute("data-mercury-inline-protected", "true");
    }
  }
  const textSegment = useSegmentEditor && clickedSegment ? {
    ...clickedSegment,
    structureFingerprint: dynamicSourceTokens ? dynamicSourceTokens.join("|") : readDirectTextStructure(target),
    ...dynamicTextSegmentTarget
  } : null;
  const segmentTextNode = textSegment ? target.childNodes[textSegment.domIndex] : null;
  if (textSegment && segmentTextNode?.nodeType !== 3) return false;
  const editingHost = textSegment ? createInlineSegmentEditingHost(segmentTextNode) : target;
  activeInlineTextEdit = {
    target,
    editingHost,
    oid,
    baseProps,
    originalText: textSegment?.text ?? readDirectText(target),
    editTarget: "text",
    textSegment,
    originalContentEditable: target.getAttribute("contenteditable"),
    originalChildNodes,
    originalTextValues,
    historyMutationIds: [],
    activeHistoryMutationId: null,
    activeHistoryBeforeText: null,
    lastHistoryInputAt: null,
    lastPublishedHtml: originalHtml,
    lastPublishedText: textSegment?.text ?? readDirectText(target),
    protectedChildren
  };
  editingHost.setAttribute("contenteditable", "plaintext-only");
  target.setAttribute("data-mercury-inline-editing", "true");
  editingHost.addEventListener("input", onInlineTextInput);
  editingHost.addEventListener("keydown", onInlineTextKeyDown);
  editingHost.addEventListener("blur", onInlineTextBlur);
  placeInlineCaret(editingHost, clientX, clientY);
  startInlineCaretOverlay(editingHost);
  return true;
}
function onInspectPointerDownCapture(e) {
  if (!inspectEnabled) return;
  if (e.isTrusted) lastInspectPressWasMouse = e.pointerType === "mouse";
  if (e.target?.closest?.('[data-mercury-overlay="freeze-hud"]')) return;
  if (isInlineTextEventTarget(e.target)) return;
  if (cursorMode === "comment") setCommentPointerEngaged(true);
  finishInlineTextEdit(true);
  stopInspectInteraction(e);
  if (cursorMode === "inspect") {
    const resizeHandle = inspectResizeHandleFromTarget(e.target);
    if (resizeHandle) {
      startInspectResize(e, resizeHandle);
      return;
    }
  }
  const commentTarget = cursorMode === "comment" ? findCommentTarget(e.target, e.clientX, e.clientY) : null;
  const isAltCycle = Boolean(
    cursorMode === "inspect" && e.altKey && !e.metaKey && !e.ctrlKey
  );
  const cycledTarget = isAltCycle ? cycleHitStackAtPoint(e.clientX, e.clientY, selectedTarget, e.shiftKey) : null;
  altCycleClickPending = cycledTarget !== null;
  const inspectHit = cursorMode === "comment" || isAltCycle ? null : resolveHitStackAtPoint(e.clientX, e.clientY, "inspect", { startTarget: e.target, isTrusted: e.isTrusted });
  if (inspectHit?.primaryTarget) {
    recordTargetHitStackCount(inspectHit.primaryTarget, inspectHit.hitStack);
  }
  const target = commentTarget?.element ?? cycledTarget ?? inspectHit?.primaryTarget ?? null;
  if (!target) {
    hideOverlay();
    return;
  }
  if (cursorMode === "inspect" && !isAltCycle) {
    const moveTarget = selectedMoveTargetFor(target);
    if (moveTarget && startInspectMove(e, moveTarget, target)) return;
  }
  selectInspectTarget(
    target,
    !isAltCycle && isAdditiveSelectionEvent(e),
    e,
    commentTarget?.oidTarget ?? inspectHit?.oidTarget ?? void 0
  );
  suppressNextClickTarget = commentTarget?.oidTarget ?? target;
}
function inspectHierarchyParent(target, budget) {
  const normalizedTarget = findStampedSvgRoot(target) ?? target;
  let parent = normalizedTarget.parentElement;
  let depth = 0;
  while (parent && parent !== document.body) {
    if (budget && !consumeInspectTraversalNode(budget, depth)) return null;
    if (parent.hasAttribute("data-oid")) {
      const candidate = findStampedSvgRoot(parent) ?? parent;
      if (isRenderedInspectCandidate(candidate, budget)) return candidate;
    }
    parent = parent.parentElement;
    depth += 1;
  }
  return null;
}
function walkInspectHierarchyChildren(parent, budget, onCandidate) {
  const roots = parent ? Array.from(parent.children) : document.body ? Array.from(document.body.children) : [];
  const candidates = /* @__PURE__ */ new Set();
  const visit = (node, depth) => {
    if (!consumeInspectTraversalNode(budget, depth)) return true;
    const candidate = findStampedSvgRoot(node) ?? node;
    if (candidate !== parent && candidate.hasAttribute("data-oid") && !candidates.has(candidate)) {
      candidates.add(candidate);
      if (isRenderedInspectCandidate(candidate, budget)) return onCandidate(candidate);
      if (isInspectSubtreeHidden(candidate, budget)) return false;
    }
    for (let index = 0; index < node.children.length; index += 1) {
      if (visit(node.children[index], depth + 1)) return true;
    }
    return false;
  };
  for (const root of roots) {
    if (visit(root, 0)) return;
  }
}
function inspectHierarchyFirstChild(parent, budget) {
  let first = null;
  walkInspectHierarchyChildren(parent, budget, (candidate) => {
    first = candidate;
    return true;
  });
  return first;
}
function inspectHierarchyLastChild(parent, budget) {
  let last = null;
  walkInspectHierarchyChildren(parent, budget, (candidate) => {
    last = candidate;
    return false;
  });
  return last;
}
function inspectHierarchyAdjacent(parent, target, offset, budget) {
  const normalizedTarget = findStampedSvgRoot(target) ?? target;
  let previous = null;
  let sawTarget = false;
  let adjacent = null;
  walkInspectHierarchyChildren(parent, budget, (candidate) => {
    if (candidate === normalizedTarget) {
      if (offset === -1) adjacent = previous;
      sawTarget = true;
      return offset === -1;
    }
    if (offset === 1 && sawTarget) {
      adjacent = candidate;
      return true;
    }
    previous = candidate;
    return false;
  });
  return adjacent;
}
function inspectTraversalSibling(target, offset, budget) {
  let current = findStampedSvgRoot(target) ?? target;
  if (offset === 1) {
    const firstChild = inspectHierarchyFirstChild(current, budget);
    if (firstChild) return firstChild;
    while (current) {
      const parent2 = inspectHierarchyParent(current, budget);
      const nextSibling = inspectHierarchyAdjacent(parent2, current, 1, budget);
      if (nextSibling) return nextSibling;
      if (!parent2 || budget.exhausted) return null;
      current = parent2;
    }
    return null;
  }
  const parent = inspectHierarchyParent(current, budget);
  let previous = inspectHierarchyAdjacent(parent, current, -1, budget);
  if (budget.exhausted) return null;
  if (!previous) return parent;
  while (true) {
    const lastChild = inspectHierarchyLastChild(previous, budget);
    if (!lastChild) return previous;
    previous = lastChild;
    if (budget.exhausted) return null;
  }
}
function moveInspectSelection(direction, fallbackAnchor = selectedTarget) {
  const anchor = selectedTarget && selectedTarget.isConnected !== false ? selectedTarget : fallbackAnchor;
  if (!inspectEnabled || cursorMode !== "inspect" || !anchor) return false;
  const budget = createInspectTraversalBudget();
  let nextTarget = null;
  if (direction === "next-sibling") {
    nextTarget = inspectTraversalSibling(anchor, 1, budget);
  } else if (direction === "previous-sibling") {
    nextTarget = inspectTraversalSibling(anchor, -1, budget);
  } else if (direction === "parent") {
    nextTarget = inspectHierarchyParent(anchor, budget);
  } else {
    nextTarget = inspectHierarchyFirstChild(anchor, budget);
  }
  if (!nextTarget) {
    if (budget.exhausted) return true;
    if (document.documentElement.getAttribute("data-mercury-expanded-route") === "true" && (direction === "next-sibling" || direction === "previous-sibling")) {
      post({ source: "mercury-bridge", type: "inspect-selection-boundary", direction });
    }
    return true;
  }
  selectInspectTarget(nextTarget, false, void 0, nextTarget, direction);
  scrollInspectTargetIntoView(nextTarget);
  return true;
}
function selectInspectTraversalEdge(edge, direction) {
  if (!inspectEnabled || cursorMode !== "inspect") return false;
  const budget = createInspectTraversalBudget();
  let target = edge === "first" ? inspectHierarchyFirstChild(null, budget) : inspectHierarchyLastChild(null, budget);
  if (budget.exhausted) return false;
  if (edge === "last") {
    while (target) {
      const lastChild = inspectHierarchyLastChild(target, budget);
      if (!lastChild) break;
      target = lastChild;
      if (budget.exhausted) return false;
    }
  }
  if (!target) return false;
  selectInspectTarget(target, false, void 0, target, direction);
  scrollInspectTargetIntoView(target);
  try {
    window.focus();
  } catch {
  }
  return true;
}
function isTextEntryTarget(target) {
  const el = target instanceof Element ? target : null;
  return !!el?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])');
}
var unfreezeEscapeHeld = false;
function onFrozenInspectEscapeCapture(e) {
  if (e.key !== "Escape" || !inspectEnabled || isSyntheticUnfreezeEscape()) return;
  if (!e.repeat) unfreezeEscapeHeld = false;
  if (!unfreezeEscapeHeld) {
    if (!isInspectInteractionFrozen() || activeInlineTextEdit || isInlineTextEventTarget(e.target)) return;
    unfreezeEscapeHeld = true;
    e.preventDefault();
    e.stopPropagation();
    unfreezeInspectInteraction();
    return;
  }
  e.preventDefault();
  e.stopPropagation();
}
function onInspectKeyDownCapture(e) {
  if (!inspectEnabled) return;
  if (isSyntheticUnfreezeEscape()) return;
  if (activeInlineTextEdit) return;
  if (isInlineTextEventTarget(e.target)) return;
  if (e.target?.closest?.('[data-mercury-overlay="freeze-hud"]')) return;
  if (isTextEntryTarget(e.target)) return;
  if (e.key === "Escape") {
    e.preventDefault();
    e.stopPropagation();
    post({ source: "mercury-bridge", type: "exit-edit-mode-key" });
    return;
  }
  if (cursorMode !== "inspect") return;
  if (!selectedTarget || selectedOverlayEntries.length !== 1 || e.isComposing || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === "Enter" && !e.shiftKey && inlineTextEditEnabled && startInlineTextEdit(selectedTarget)) {
    stopInspectInteraction(e);
    return;
  }
  let direction = null;
  if (e.key === "Tab") {
    direction = e.shiftKey ? "previous-sibling" : "next-sibling";
  } else if (e.key === "Enter") {
    direction = e.shiftKey ? "parent" : "first-child";
  } else {
    return;
  }
  e.preventDefault();
  e.stopPropagation();
  post({ source: "mercury-bridge", type: "inspect-selection-key", direction });
}
function relayEscapeKey(e) {
  if (e.key !== "Escape") return;
  if (isSyntheticUnfreezeEscape()) return;
  if (!trustedParentOrigin || mobilePreviewHost || inspectEnabled || interactionPreview) return;
  if (isTextEntryTarget(e.target)) return;
  window.setTimeout(() => {
    if (!e.defaultPrevented) postToParent({ source: "mercury-bridge", type: "canvas-escape-key" });
  }, 0);
}
function readCanvasZoomKey(e) {
  if (!e.metaKey && !e.ctrlKey) return null;
  if (!e.altKey && (e.key === "0" || e.code === "Digit0")) return "fit";
  if (e.key === "=" || e.key === "+") return "in";
  if (e.key === "-" || e.key === "_") return "out";
  return null;
}
function onInspectSpacePanKeyCapture(e) {
  if (e.code !== "Space") return;
  if (e.type === "keyup") {
    if (!inspectSpacePanActive) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    releaseInspectSpacePan();
    return;
  }
  if (e.shiftKey) {
    if (!(inspectEnabled && cursorMode === "inspect" || interactionPreview)) return;
    if (activeInlineTextEdit || isInlineTextEventTarget(e.target) || interactionPreview && e.target?.matches?.(":read-write")) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat) return;
    post({
      source: "mercury-bridge",
      type: "set-test-interaction",
      enabled: !interactionPreview
    });
    return;
  }
  if (!inspectEnabled || cursorMode !== "inspect") return;
  if (e.target?.closest?.('[data-mercury-overlay="freeze-hud"]')) return;
  if (activeInlineTextEdit || isInlineTextEventTarget(e.target)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (e.repeat) return;
  inspectSpacePanActive = true;
  post({ source: "mercury-bridge", type: "canvas-pan-key", phase: "down" });
}
function releaseInspectSpacePan() {
  if (!inspectSpacePanActive) return;
  inspectSpacePanActive = false;
  post({ source: "mercury-bridge", type: "canvas-pan-key", phase: "up" });
}
function releaseInspectSpacePanWhenHidden() {
  if (document.hidden) releaseInspectSpacePan();
}
function onInspectDeleteKeyCapture(e) {
  if (!inspectEnabled) return;
  if (cursorMode !== "inspect") return;
  if (e.key !== "Delete" && e.key !== "Backspace") return;
  if (activeInlineTextEdit) return;
  if (isInlineTextEventTarget(e.target)) return;
  const el = e.target instanceof Element ? e.target : null;
  if (el?.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
  if (!selectedTarget) return;
  const oid = selectedTarget.getAttribute("data-oid");
  if (!oid) return;
  e.preventDefault();
  post({ source: "mercury-bridge", type: "delete-selection-key", oid });
}
function onInspectHistoryKeyCapture(e) {
  if (!inspectEnabled || cursorMode !== "inspect") return;
  if (activeInlineTextEdit) return;
  const shortcut = readInspectHistoryShortcut(e);
  if (!shortcut) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  postInspectHistoryShortcut(shortcut);
}
function onInspectInteractionCapture(e) {
  if (!inspectEnabled) return;
  if (e.target?.closest?.('[data-mercury-overlay="freeze-hud"]')) return;
  if (isInlineTextEventTarget(e.target)) return;
  stopInspectInteraction(e);
}
function onClickCapture(e) {
  if (!inspectEnabled) return;
  if (e.target?.closest?.('[data-mercury-overlay="freeze-hud"]')) return;
  if (isInlineTextEventTarget(e.target)) {
    stopInspectInteraction(e);
    return;
  }
  stopInspectInteraction(e);
  if (!e.isTrusted) return;
  const closesAltCycle = altCycleClickPending && e.detail !== 0;
  altCycleClickPending = false;
  if (closesAltCycle && cursorMode === "inspect" && suppressNextClickTarget) {
    suppressNextClickTarget = null;
    return;
  }
  const isPointerClick = e.detail !== 0;
  const commentTarget = cursorMode === "comment" ? findCommentTarget(e.target, e.clientX, e.clientY, isPointerClick) : null;
  const inspectHit = cursorMode === "comment" ? null : resolveHitStackAtPoint(e.clientX, e.clientY, "inspect", { startTarget: e.target, isTrusted: isPointerClick });
  if (inspectHit?.primaryTarget) {
    recordTargetHitStackCount(inspectHit.primaryTarget, inspectHit.hitStack);
  }
  const oidTarget = commentTarget?.oidTarget ?? inspectHit?.oidTarget ?? inspectHit?.primaryTarget ?? null;
  if (!oidTarget) {
    suppressNextClickTarget = null;
    return;
  }
  const target = commentTarget?.element ?? inspectHit?.primaryTarget ?? oidTarget;
  if (oidTarget === suppressNextClickTarget || target === suppressNextClickTarget || e.target === suppressNextClickTarget) {
    suppressNextClickTarget = null;
    return;
  }
  suppressNextClickTarget = null;
  if (target !== selectedTarget) {
    selectInspectTarget(target, isAdditiveSelectionEvent(e), e, oidTarget);
  }
}
function onInspectDoubleClickCapture(e) {
  if (!inspectEnabled) return;
  if (isInlineTextEventTarget(e.target)) {
    e.stopPropagation();
    e.stopImmediatePropagation();
    return;
  }
  stopInspectInteraction(e);
  if (cursorMode !== "inspect") return;
  if (e.altKey) return;
  const resolved = resolveHitStackAtPoint(e.clientX, e.clientY, "inspect", {
    drillDown: true,
    startTarget: e.target
  });
  const target = resolved.primaryTarget;
  if (!target) {
    hideOverlay();
    return;
  }
  recordTargetHitStackCount(target, resolved.hitStack);
  suppressNextClickTarget = null;
  selectInspectTarget(target, isAdditiveSelectionEvent(e), e);
  if (startInlineTextEdit(target, e.clientX, e.clientY)) return;
  if (e.isTrusted && lastInspectPressWasMouse && e.button === 0 && !e.shiftKey && !e.metaKey && !e.ctrlKey && getTargetHitStackCount(target) >= 2) {
    post({ source: "mercury-bridge", type: "layer-cycle-reminder" });
  }
}
var animationPauseStyleEl = null;
var animationPauseStyleFailureReported = false;
var MERCURY_MUTATING_ATTR = "data-mercury-mutating";
var MERCURY_MUTATING_SELECTOR = "[" + MERCURY_MUTATING_ATTR + "]";
var mercuryMutationClearFrames = /* @__PURE__ */ new Map();
var originalElementAnimate = null;
var originalAnimationPlay = null;
var originalAnimationPause = null;
var originalAnimationReverse = null;
var mercuryElementAnimate = null;
var mercuryAnimationPlay = null;
var mercuryAnimationPause = null;
var mercuryAnimationReverse = null;
var animationsPaused = false;
var animationsPausedByMercury = /* @__PURE__ */ new Set();
var inspectAnimationObserver = null;
var inspectAnimationScanFrame = null;
var viewportAnimationSettling = false;
var publishBentoSceneAfterSettle = false;
var viewportAnimationSettleGeneration = 0;
var viewportAnimationSettleTimer = null;
var viewportAnimationSettleWatchdogTimer = null;
var INSPECT_REVEAL_SNAPSHOT_ATTR = "data-mercury-inspect-reveal-snapshot";
var inspectRevealSnapshotLatched = false;
var inspectRevealSnapshotStyleEl = null;
var inspectRevealSnapshotStyleFailureReported = false;
var inspectRevealSnapshotScanFrame = null;
var inspectRevealSnapshotScanTimer = null;
var inspectRevealSnapshotToken = 0;
var inspectRevealSnapshotTargets = /* @__PURE__ */ new Map();
var inspectRevealSnapshotSuppressedTargets = /* @__PURE__ */ new WeakSet();
var pendingInspectRevealRoots = /* @__PURE__ */ new Set();
var pendingInspectRevealAnimations = /* @__PURE__ */ new Set();
var pendingInspectRevealDiscoveryRoots = /* @__PURE__ */ new Set();
var inspectRevealDiscoveryWalker = null;
var inspectRevealDiscoveryRoot = null;
var inspectRevealDiscoveryRootPending = false;
var inspectRevealDiscoveryTimer = null;
var inspectRevealDiscoveryVisited = /* @__PURE__ */ new WeakSet();
var inspectRevealDiscoveryVisitCount = 0;
var inspectRevealDocumentDiscoveryQueued = false;
var observedViewportTargets = /* @__PURE__ */ new WeakMap();
var initiallyHiddenObservedViewportTargets = /* @__PURE__ */ new WeakSet();
var initiallyHiddenInlineRevealTargets = /* @__PURE__ */ new WeakSet();
var recentlyUnobservedViewportTargets = /* @__PURE__ */ new WeakSet();
var intersectionObserverToken = 0;
var inspectRenderPriming = false;
var inspectRenderPrimeGeneration = 0;
var inspectRenderPrimeTimer = null;
var inspectRenderPrimeFrame = null;
var inspectRenderPrimeFrameTimer = null;
var INSPECT_RENDER_PRIME_MAX_MS = 200;
var INSPECT_RENDER_PRIME_FRAME_LIMIT = 4;
var INSPECT_RENDER_PRIME_FRAME_FALLBACK_MS = 40;
var INSPECT_REVEAL_DESCENDANT_LIMIT = 512;
var INSPECT_REVEAL_TARGET_LIMIT = 2048;
var INSPECT_REVEAL_ANIMATION_LIMIT = 2048;
var INSPECT_REVEAL_DISCOVERY_ROOT_LIMIT = 512;
var INSPECT_REVEAL_DISCOVERY_CHUNK_SIZE = 256;
var INSPECT_REVEAL_DISCOVERY_LIMIT = 2e4;
var INSPECT_REVEAL_SCAN_FALLBACK_MS = 100;
var VIEWPORT_ANIMATION_MIN_SETTLE_MS = 250;
var VIEWPORT_ANIMATION_MAX_SETTLE_MS = 1500;
var VIEWPORT_ANIMATION_SETTLE_POLL_MS = 100;
var VIEWPORT_ANIMATION_STYLE_QUIET_MS = 120;
function clearMercuryMutationMarker(target) {
  const pending = mercuryMutationClearFrames.get(target);
  if (!pending) return;
  mercuryMutationClearFrames.delete(target);
  if (pending.previousValue === null) target.removeAttribute(MERCURY_MUTATING_ATTR);
  else target.setAttribute(MERCURY_MUTATING_ATTR, pending.previousValue);
}
function markMercuryMutationTargets(targets) {
  if (!animationsPaused) return;
  for (const target of new Set(targets.filter((value) => value instanceof Element))) {
    const existing = mercuryMutationClearFrames.get(target);
    if (existing) bridgeCancelAnimationFrame(existing.frameId);
    const previousValue = existing ? existing.previousValue : target.getAttribute(MERCURY_MUTATING_ATTR);
    target.setAttribute(MERCURY_MUTATING_ATTR, "true");
    const frameId = bridgeRequestAnimationFrame(() => clearMercuryMutationMarker(target));
    mercuryMutationClearFrames.set(target, { frameId, previousValue });
  }
}
function clearAllMercuryMutationMarkers() {
  for (const [target, pending] of mercuryMutationClearFrames) {
    bridgeCancelAnimationFrame(pending.frameId);
    clearMercuryMutationMarker(target);
  }
}
function yieldInspectRevealSnapshotsToAuthoredEdits(targets) {
  let changed = false;
  for (const target of targets) {
    if (target instanceof Element) {
      changed = clearInspectRevealSnapshotTarget(target, true) || changed;
    }
  }
  if (changed) syncInspectRevealSnapshotStyle();
}
var MAX_SUSPENDED_APP_ANIMATION_FRAMES = 2048;
var APP_ANIMATION_FRAME_DRAIN_BATCH_SIZE = 64;
var MERCURY_APP_FRAME_SCHEDULER_KEY = "__mercuryAppFrameScheduler_v5__";
function createAppAnimationFrameScheduler() {
  let suspended = false;
  let suspensionGeneration = 0;
  let nativeRequestScopeDepth = 0;
  let nextLogicalId = 1;
  let overflowDrainFrame = null;
  let resumeDrainFrame = null;
  let overflowReported = false;
  const records = /* @__PURE__ */ new Map();
  const allocateId = () => {
    for (; ; ) {
      const id = nextLogicalId;
      nextLogicalId = nextLogicalId >= Number.MAX_SAFE_INTEGER ? 1 : nextLogicalId + 1;
      if (!records.has(id)) return id;
    }
  };
  const queueSuspended = (id, record) => {
    record.nativeId = null;
    record.allowedSuspensionGeneration = null;
    records.set(id, record);
  };
  const scheduleNative = (id, record, allowedGeneration = null) => {
    record.allowedSuspensionGeneration = allowedGeneration;
    record.nativeId = nativeBridgeRequestAnimationFrame.call(window, (timestamp) => {
      const current = records.get(id);
      if (!current) return;
      current.nativeId = null;
      const mayRunWhileSuspended = current.allowedSuspensionGeneration === suspensionGeneration;
      if (suspended && !mayRunWhileSuspended) {
        queueSuspended(id, current);
        return;
      }
      records.delete(id);
      current.callback(timestamp);
    });
  };
  const suspendedRecordCount = () => {
    let count = 0;
    for (const record of records.values()) {
      if (record.nativeId === null) count += 1;
    }
    return count;
  };
  const scheduleOverflowDrain = () => {
    if (!suspended || overflowDrainFrame !== null || suspendedRecordCount() <= MAX_SUSPENDED_APP_ANIMATION_FRAMES) return;
    if (!overflowReported) {
      overflowReported = true;
      console.warn(
        "[editing bridge] The suspended animation-frame queue exceeded " + MAX_SUSPENDED_APP_ANIMATION_FRAMES + " callbacks; delivering the oldest callbacks gradually to protect preview responsiveness."
      );
    }
    const generation = suspensionGeneration;
    overflowDrainFrame = nativeBridgeRequestAnimationFrame.call(window, () => {
      overflowDrainFrame = null;
      if (!suspended || generation !== suspensionGeneration) return;
      let scheduled = 0;
      for (const [id, record] of records) {
        if (record.nativeId !== null) continue;
        scheduleNative(id, record, generation);
        scheduled += 1;
        if (scheduled >= APP_ANIMATION_FRAME_DRAIN_BATCH_SIZE) break;
      }
      if (suspendedRecordCount() > MAX_SUSPENDED_APP_ANIMATION_FRAMES) {
        scheduleOverflowDrain();
      }
    });
  };
  const scheduleResumeDrain = () => {
    if (suspended || resumeDrainFrame !== null) return;
    const hasQueuedRecord = Array.from(records.values()).some((record) => record.nativeId === null);
    if (!hasQueuedRecord) return;
    resumeDrainFrame = nativeBridgeRequestAnimationFrame.call(window, () => {
      resumeDrainFrame = null;
      if (suspended) return;
      let scheduled = 0;
      for (const [id, record] of records) {
        if (record.nativeId !== null) continue;
        scheduleNative(id, record);
        scheduled += 1;
        if (scheduled >= APP_ANIMATION_FRAME_DRAIN_BATCH_SIZE) break;
      }
      scheduleResumeDrain();
    });
  };
  const request = (callback) => {
    const id = allocateId();
    const record = {
      callback,
      nativeId: null,
      allowedSuspensionGeneration: null
    };
    records.set(id, record);
    if (suspended && nativeRequestScopeDepth === 0) {
      queueSuspended(id, record);
      scheduleOverflowDrain();
    } else {
      scheduleNative(id, record, suspended ? suspensionGeneration : null);
    }
    return id;
  };
  const cancel = (id) => {
    const record = records.get(id);
    if (!record) return;
    records.delete(id);
    if (record.nativeId !== null) {
      nativeBridgeCancelAnimationFrame.call(window, record.nativeId);
    }
  };
  const suspend = () => {
    if (suspended) return;
    suspended = true;
    suspensionGeneration += 1;
    if (resumeDrainFrame !== null) {
      nativeBridgeCancelAnimationFrame.call(window, resumeDrainFrame);
      resumeDrainFrame = null;
    }
    for (const [id, record] of records) {
      if (record.nativeId !== null) {
        nativeBridgeCancelAnimationFrame.call(window, record.nativeId);
      }
      queueSuspended(id, record);
    }
  };
  const resume = () => {
    if (!suspended) return;
    suspended = false;
    if (overflowDrainFrame !== null) {
      nativeBridgeCancelAnimationFrame.call(window, overflowDrainFrame);
      overflowDrainFrame = null;
    }
    for (const record of records.values()) record.allowedSuspensionGeneration = null;
    scheduleResumeDrain();
  };
  const flushPendingFrame = (timestamp) => {
    if (suspended) return 0;
    const pending = Array.from(records.entries()).slice(
      0,
      APP_ANIMATION_FRAME_DRAIN_BATCH_SIZE
    );
    let delivered = 0;
    for (const [id, record] of pending) {
      if (records.get(id) !== record) continue;
      records.delete(id);
      if (record.nativeId !== null) {
        nativeBridgeCancelAnimationFrame.call(window, record.nativeId);
        record.nativeId = null;
      }
      try {
        record.callback(timestamp);
      } catch (value) {
        window.setTimeout(() => {
          throw value;
        }, 0);
      }
      delivered += 1;
    }
    return delivered;
  };
  const runWithNativeRequestScope = (operation) => {
    nativeRequestScopeDepth += 1;
    try {
      return operation();
    } finally {
      nativeRequestScopeDepth -= 1;
    }
  };
  return { request, cancel, suspend, resume, flushPendingFrame, runWithNativeRequestScope };
}
var existingAppFrameScheduler = frameSchedulerWindow[MERCURY_APP_FRAME_SCHEDULER_KEY];
var appAnimationFrameScheduler = existingAppFrameScheduler ?? createAppAnimationFrameScheduler();
if (!existingAppFrameScheduler) {
  frameSchedulerWindow[MERCURY_APP_FRAME_SCHEDULER_KEY] = appAnimationFrameScheduler;
}
window.requestAnimationFrame = appAnimationFrameScheduler.request;
window.cancelAnimationFrame = appAnimationFrameScheduler.cancel;
function isMercuryOverlayAnimation(animation) {
  const effectTarget = animation.effect?.target;
  let targetElement = null;
  if (effectTarget instanceof Element) {
    targetElement = effectTarget;
  } else if (effectTarget && typeof effectTarget === "object") {
    const originatingElement = effectTarget.element;
    if (originatingElement instanceof Element) targetElement = originatingElement;
  }
  return Boolean(targetElement?.closest("[data-mercury-overlay]"));
}
function isMercuryMutationAnimation(animation) {
  const effectTarget = animation.effect?.target;
  if (effectTarget instanceof Element) {
    return Boolean(effectTarget.closest("[" + MERCURY_MUTATING_ATTR + "]"));
  }
  if (effectTarget && typeof effectTarget === "object") {
    const originatingElement = effectTarget.element;
    return originatingElement instanceof Element && Boolean(originatingElement.closest("[" + MERCURY_MUTATING_ATTR + "]"));
  }
  return false;
}
function isCssKeyframeAnimation(animation) {
  return typeof CSSAnimation !== "undefined" && animation instanceof CSSAnimation;
}
function pauseAnimationForInspect(animation) {
  if (!animationsPaused) return;
  try {
    if (isMercuryOverlayAnimation(animation)) return;
    if (isMercuryMutationAnimation(animation)) return;
    if (isCssKeyframeAnimation(animation)) return;
    const shouldPause = animation.playState === "running" || animation.pending && animation.playState !== "paused";
    if (!shouldPause) return;
    const pause = originalAnimationPause ?? animation.pause;
    pause.call(animation);
    animationsPausedByMercury.add(animation);
  } catch {
  }
}
function pauseCurrentDocumentAnimations() {
  try {
    for (const animation of document.getAnimations()) {
      pauseAnimationForInspect(animation);
    }
  } catch {
  }
}
function onInspectAnimationStarted(event) {
  const target = event.target;
  const revealAnimations = [];
  if (target instanceof Element) {
    try {
      for (const animation of target.getAnimations()) {
        pauseAnimationForInspect(animation);
        revealAnimations.push(animation);
      }
    } catch {
    }
  }
  scheduleInspectAnimationScan();
  scheduleInspectRevealSnapshotScan([], revealAnimations);
}
function scheduleInspectAnimationScan() {
  if (!animationsPaused || inspectAnimationScanFrame !== null) return;
  inspectAnimationScanFrame = bridgeRequestAnimationFrame(() => {
    inspectAnimationScanFrame = null;
    pauseCurrentDocumentAnimations();
  });
}
function onInspectAnimationMutations(records) {
  const dirtyRoots = /* @__PURE__ */ new Set();
  let snapshotStyleChanged = false;
  let removedElementSeen = false;
  const addNearestObservedRoot = (start) => {
    let cursor = start;
    while (cursor) {
      if (hasActiveObservedViewportTarget(cursor)) {
        dirtyRoots.add(cursor);
        return;
      }
      cursor = cursor.parentElement;
    }
  };
  for (const record of records) {
    if (record.type === "attributes" && record.target instanceof Element) {
      if (inspectRevealSnapshotTargets.has(record.target)) {
        snapshotStyleChanged = clearInspectRevealSnapshotTarget(record.target, true) || snapshotStyleChanged;
      }
      addNearestObservedRoot(record.target);
    }
    for (const addedNode of record.addedNodes) {
      if (addedNode instanceof Element) {
        addNearestObservedRoot(addedNode);
        scheduleInspectRevealDiscovery(addedNode);
      }
    }
    for (const removedNode of record.removedNodes) {
      if (removedNode instanceof Element) removedElementSeen = true;
    }
  }
  if (removedElementSeen) {
    snapshotStyleChanged = pruneDisconnectedInspectRevealSnapshotTargets() || snapshotStyleChanged;
  }
  if (snapshotStyleChanged) syncInspectRevealSnapshotStyle();
  scheduleInspectAnimationScan();
  scheduleInspectRevealSnapshotScan(dirtyRoots);
}
function patchAnimationCreation() {
  try {
    if (!originalAnimationPause && typeof Animation !== "undefined") {
      originalAnimationPause = Animation.prototype.pause;
      const appAnimationPause = originalAnimationPause;
      mercuryAnimationPause = function() {
        animationsPausedByMercury.delete(this);
        appAnimationPause.call(this);
      };
      Animation.prototype.pause = mercuryAnimationPause;
    }
  } catch {
  }
  try {
    if (!originalElementAnimate && typeof Element.prototype.animate === "function") {
      originalElementAnimate = Element.prototype.animate;
      const appElementAnimate = originalElementAnimate;
      mercuryElementAnimate = function(...args) {
        const animation = appElementAnimate.apply(this, args);
        pauseAnimationForInspect(animation);
        scheduleInspectRevealSnapshotScan([], [animation]);
        return animation;
      };
      Element.prototype.animate = mercuryElementAnimate;
    }
  } catch {
  }
  try {
    if (!originalAnimationPlay && typeof Animation !== "undefined") {
      originalAnimationPlay = Animation.prototype.play;
      const appAnimationPlay = originalAnimationPlay;
      mercuryAnimationPlay = function() {
        appAnimationPlay.call(this);
        pauseAnimationForInspect(this);
      };
      Animation.prototype.play = mercuryAnimationPlay;
    }
  } catch {
  }
  try {
    if (!originalAnimationReverse && typeof Animation !== "undefined") {
      originalAnimationReverse = Animation.prototype.reverse;
      const appAnimationReverse = originalAnimationReverse;
      mercuryAnimationReverse = function() {
        appAnimationReverse.call(this);
        pauseAnimationForInspect(this);
      };
      Animation.prototype.reverse = mercuryAnimationReverse;
    }
  } catch {
  }
}
function restoreAnimationCreation() {
  try {
    if (originalElementAnimate) {
      if (Element.prototype.animate === mercuryElementAnimate) {
        Element.prototype.animate = originalElementAnimate;
      }
      originalElementAnimate = null;
      mercuryElementAnimate = null;
    }
  } catch {
  }
  try {
    if (originalAnimationPlay && typeof Animation !== "undefined") {
      if (Animation.prototype.play === mercuryAnimationPlay) {
        Animation.prototype.play = originalAnimationPlay;
      }
      originalAnimationPlay = null;
      mercuryAnimationPlay = null;
    }
  } catch {
  }
  try {
    if (originalAnimationPause && typeof Animation !== "undefined") {
      if (Animation.prototype.pause === mercuryAnimationPause) {
        Animation.prototype.pause = originalAnimationPause;
      }
      originalAnimationPause = null;
      mercuryAnimationPause = null;
    }
  } catch {
  }
  try {
    if (originalAnimationReverse && typeof Animation !== "undefined") {
      if (Animation.prototype.reverse === mercuryAnimationReverse) {
        Animation.prototype.reverse = originalAnimationReverse;
      }
      originalAnimationReverse = null;
      mercuryAnimationReverse = null;
    }
  } catch {
  }
}
function allowRegisteredAnimations() {
  return dynamicControlsEnabled && inspectEnabled && cursorMode === "inspect" && document.documentElement.getAttribute("data-mercury-expanded-route") !== "true";
}
function pauseAllAnimations() {
  if (animationsPaused) return;
  animationsPaused = true;
  registeredAnimationsLive = allowRegisteredAnimations();
  patchAnimationCreation();
  appAnimationFrameScheduler.suspend();
  pauseCurrentDocumentAnimations();
  try {
    if (!animationPauseStyleEl) {
      const el = document.createElement("style");
      el.id = "mercury-animation-pause";
      const appAnimationSelector = "*:not([data-mercury-overlay]):not([data-mercury-overlay] *)" + (registeredAnimationsLive ? ":not([data-mercury-controls]):not([data-mercury-controls] *)" : "");
      el.textContent = appAnimationSelector + ":where(:not([" + RADIX_EXIT_LIVE_ATTR + '][data-state="closed"])), ' + appAnimationSelector + "::before, " + appAnimationSelector + "::after { animation-play-state: paused !important; } [" + MERCURY_MUTATING_ATTR + "] { transition-property: none !important; } " + (registeredAnimationsLive ? "[data-mercury-controls], [data-mercury-controls] *, [data-mercury-controls]::before, [data-mercury-controls]::after, [data-mercury-controls] *::before, [data-mercury-controls] *::after { transition-property: none !important; }" : "");
      (document.head || document.documentElement).appendChild(el);
      animationPauseStyleEl = el;
      let pauseRuleApplied = false;
      try {
        pauseRuleApplied = Array.from(el.sheet?.cssRules ?? []).some(
          (rule) => rule.cssText.includes("animation-play-state: paused")
        );
      } catch {
      }
      if (!pauseRuleApplied && !animationPauseStyleFailureReported) {
        animationPauseStyleFailureReported = true;
        const error = new Error(
          "The editing bridge could not apply its animation-pause stylesheet; the page Content Security Policy may block inline styles. Animation freezing will use best-effort browser animation APIs."
        );
        error.name = "AnimationFreezeStyleUnavailable";
        postRuntimeError("error", error);
      }
    }
  } catch (value) {
    if (!animationPauseStyleFailureReported) {
      animationPauseStyleFailureReported = true;
      const detail = runtimeErrorFields(value).message;
      const error = new Error(
        "The editing bridge could not install its animation-pause stylesheet." + (detail ? " " + detail : "") + " Animation freezing will use best-effort browser animation APIs."
      );
      error.name = "AnimationFreezeStyleUnavailable";
      postRuntimeError("error", error);
    }
  }
  try {
    document.addEventListener("transitionrun", onInspectAnimationStarted, true);
    document.addEventListener("animationstart", onInspectAnimationStarted, true);
    if (typeof MutationObserver !== "undefined" && document.documentElement) {
      inspectAnimationObserver = new MutationObserver(onInspectAnimationMutations);
      inspectAnimationObserver.observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ["class", "style"]
      });
    }
  } catch {
  }
}
function resumeAllAnimations() {
  if (!animationsPaused) return;
  animationsPaused = false;
  clearAllMercuryMutationMarkers();
  try {
    inspectAnimationObserver?.disconnect();
    inspectAnimationObserver = null;
    if (inspectAnimationScanFrame !== null) {
      bridgeCancelAnimationFrame(inspectAnimationScanFrame);
      inspectAnimationScanFrame = null;
    }
    document.removeEventListener("transitionrun", onInspectAnimationStarted, true);
    document.removeEventListener("animationstart", onInspectAnimationStarted, true);
    if (animationPauseStyleEl) {
      animationPauseStyleEl.remove();
      animationPauseStyleEl = null;
    }
  } catch {
  }
  restoreAnimationCreation();
  appAnimationFrameScheduler.resume();
  const animationsToResume = [...animationsPausedByMercury];
  animationsPausedByMercury.clear();
  for (const animation of animationsToResume) {
    try {
      if (animation.playState === "paused") animation.play();
    } catch {
    }
  }
}
var inspectEntranceSettleOwned = false;
function releaseInspectEntranceSettle() {
  if (!inspectEntranceSettleOwned) return;
  cancelViewportAnimationSettle();
}
var inspectEntranceSettledOnce = false;
function beginInspectEntranceSettle() {
  const generation = beginViewportAnimationSettle();
  inspectEntranceSettleOwned = true;
  beginInspectRenderPrime();
  syncAnimationPauseState();
  scheduleViewportAnimationFreeze(generation);
}
function settleAppMotionForEditorAction() {
  if (!inspectEnabled) return;
  publishBentoSceneAfterSettle = true;
  const generation = beginViewportAnimationSettle();
  syncAnimationPauseState();
  scheduleViewportAnimationFreeze(generation);
}
function cancelViewportAnimationSettleUnlessInspectOwned() {
  if (inspectEntranceSettleOwned && viewportAnimationSettling) return;
  cancelViewportAnimationSettle();
}
function cancelViewportAnimationSettle() {
  viewportAnimationSettleGeneration += 1;
  viewportAnimationSettling = false;
  inspectEntranceSettleOwned = false;
  stopViewportSettleStyleWatch();
  if (viewportAnimationSettleTimer !== null) {
    window.clearTimeout(viewportAnimationSettleTimer);
    viewportAnimationSettleTimer = null;
  }
  if (viewportAnimationSettleWatchdogTimer !== null) {
    window.clearTimeout(viewportAnimationSettleWatchdogTimer);
    viewportAnimationSettleWatchdogTimer = null;
  }
}
function beginViewportAnimationSettle() {
  cancelViewportAnimationSettle();
  viewportAnimationSettling = true;
  beginViewportSettleStyleWatch();
  return viewportAnimationSettleGeneration;
}
var viewportSettleStyleMutationAt = 0;
var viewportSettleStyleObserver = null;
var viewportSettleAnimatedTargets = /* @__PURE__ */ new WeakSet();
function recordViewportSettleAnimatedTargets() {
  try {
    for (const animation of document.getAnimations()) {
      if (!isRunningFiniteAnimation(animation)) continue;
      const target = animation.effect?.target;
      if (target) viewportSettleAnimatedTargets.add(target);
    }
  } catch {
  }
}
function beginViewportSettleStyleWatch() {
  stopViewportSettleStyleWatch();
  viewportSettleStyleMutationAt = performance.now();
  viewportSettleAnimatedTargets = /* @__PURE__ */ new WeakSet();
  recordViewportSettleAnimatedTargets();
  try {
    if (typeof MutationObserver !== "function") return;
    viewportSettleStyleObserver = new MutationObserver((records) => {
      const candidates = /* @__PURE__ */ new Set();
      for (const record of records) {
        const target = record.target;
        if (!(target instanceof Element) || candidates.has(target)) continue;
        if (target === document.documentElement && mercuryOwnStyleWriteDepth > 0) continue;
        if (target.closest("[data-mercury-overlay]")) continue;
        if (target.closest(MERCURY_MUTATING_SELECTOR)) continue;
        candidates.add(target);
      }
      if (candidates.size === 0) return;
      recordViewportSettleAnimatedTargets();
      for (const target of candidates) {
        if (!viewportSettleAnimatedTargets.has(target)) continue;
        viewportSettleStyleMutationAt = performance.now();
        return;
      }
    });
    viewportSettleStyleObserver.observe(document.documentElement, {
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"]
    });
  } catch {
    viewportSettleStyleObserver = null;
  }
}
function stopViewportSettleStyleWatch() {
  try {
    viewportSettleStyleObserver?.disconnect();
  } catch {
  }
  viewportSettleStyleObserver = null;
}
function viewportSettleStyleQuietMs() {
  if (!viewportSettleStyleObserver) return Number.POSITIVE_INFINITY;
  return performance.now() - viewportSettleStyleMutationAt;
}
function isRunningFiniteAnimation(animation) {
  if (animation.playState !== "running") return false;
  const timing = animation.effect?.getComputedTiming();
  return Boolean(timing && typeof timing.endTime === "number" && Number.isFinite(timing.endTime));
}
function hasRunningFiniteDocumentAnimation() {
  try {
    return document.getAnimations().some(
      (animation) => !isMercuryOverlayAnimation(animation) && isRunningFiniteAnimation(animation)
    );
  } catch {
    return false;
  }
}
function scheduleViewportAnimationFreeze(generation) {
  const startedAt = performance.now();
  const settle = () => {
    if (generation !== viewportAnimationSettleGeneration || !viewportAnimationSettling) return;
    const elapsed = performance.now() - startedAt;
    const runningFinite = hasRunningFiniteDocumentAnimation();
    const styleQuietMs = viewportSettleStyleQuietMs();
    const stillAnimating = runningFinite || styleQuietMs < VIEWPORT_ANIMATION_STYLE_QUIET_MS;
    if (elapsed < VIEWPORT_ANIMATION_MIN_SETTLE_MS || elapsed < VIEWPORT_ANIMATION_MAX_SETTLE_MS && stillAnimating) {
      viewportAnimationSettleTimer = window.setTimeout(
        settle,
        VIEWPORT_ANIMATION_SETTLE_POLL_MS
      );
      return;
    }
    viewportAnimationSettleTimer = null;
    if (viewportAnimationSettleWatchdogTimer !== null) {
      window.clearTimeout(viewportAnimationSettleWatchdogTimer);
      viewportAnimationSettleWatchdogTimer = null;
    }
    viewportAnimationSettling = false;
    if (inspectEntranceSettleOwned) inspectEntranceSettledOnce = true;
    inspectEntranceSettleOwned = false;
    stopViewportSettleStyleWatch();
    syncAnimationPauseState();
    if (typeof publishBentoSceneAfterSettle !== "undefined" && publishBentoSceneAfterSettle) {
      publishBentoSceneAfterSettle = false;
      publishBentoScene();
    }
    activateInspectRevealSnapshots();
  };
  viewportAnimationSettleWatchdogTimer = window.setTimeout(
    settle,
    VIEWPORT_ANIMATION_MAX_SETTLE_MS
  );
  bridgeRequestAnimationFrame(() => bridgeRequestAnimationFrame(settle));
}
function inspectRevealSnapshotCssText() {
  const rules = [];
  for (const snapshot of inspectRevealSnapshotTargets.values()) {
    rules.push(
      "[" + INSPECT_REVEAL_SNAPSHOT_ATTR + '="' + snapshot.token + '"] { opacity: ' + String(snapshot.opacity) + " !important;" + (snapshot.transform === void 0 ? "" : " transform: " + snapshot.transform + " !important;") + (snapshot.translate === void 0 ? "" : " translate: " + snapshot.translate + " !important;") + " transition-property: none !important; }"
    );
  }
  return rules.join("\n");
}
function reportInspectRevealSnapshotStyleFailure(detail = "") {
  if (inspectRevealSnapshotStyleFailureReported) return;
  inspectRevealSnapshotStyleFailureReported = true;
  const error = new Error(
    "The editing bridge could not apply its Inspect visibility stylesheet." + (detail ? " " + detail : "") + " The page Content Security Policy may block inline styles."
  );
  error.name = "InspectRevealSnapshotStyleUnavailable";
  postRuntimeError("error", error);
}
function syncInspectRevealSnapshotStyle() {
  if (inspectRevealSnapshotTargets.size === 0) {
    try {
      inspectRevealSnapshotStyleEl?.remove();
    } catch {
    }
    inspectRevealSnapshotStyleEl = null;
    return;
  }
  try {
    let el = inspectRevealSnapshotStyleEl;
    if (!el?.isConnected) {
      el = document.createElement("style");
      el.id = "mercury-inspect-reveal-snapshot-style";
      (document.head || document.documentElement).appendChild(el);
      inspectRevealSnapshotStyleEl = el;
    }
    el.textContent = inspectRevealSnapshotCssText();
    let visibilityRuleApplied = false;
    try {
      visibilityRuleApplied = Array.from(el.sheet?.cssRules ?? []).some(
        (rule) => rule.cssText.includes(INSPECT_REVEAL_SNAPSHOT_ATTR) && rule.cssText.includes("opacity:")
      );
    } catch {
    }
    if (!visibilityRuleApplied) reportInspectRevealSnapshotStyleFailure();
  } catch (value) {
    reportInspectRevealSnapshotStyleFailure(runtimeErrorFields(value).message);
  }
}
function clearInspectRevealSnapshotTarget(target, suppress = false) {
  if (!inspectRevealSnapshotTargets.delete(target)) return false;
  if (suppress) inspectRevealSnapshotSuppressedTargets.add(target);
  try {
    target.removeAttribute(INSPECT_REVEAL_SNAPSHOT_ATTR);
  } catch {
  }
  return true;
}
function pruneDisconnectedInspectRevealSnapshotTargets() {
  let changed = false;
  for (const target of inspectRevealSnapshotTargets.keys()) {
    if (!target.isConnected) {
      changed = clearInspectRevealSnapshotTarget(target) || changed;
    }
  }
  return changed;
}
var DORMANT_REVEAL_INACTIVE_SELECTOR = [
  "[hidden]",
  "[inert]",
  '[aria-hidden="true"]',
  '[aria-expanded="false"]',
  '[aria-selected="false"]',
  '[data-state="closed"]',
  '[data-state="inactive"]',
  '[data-state="off"]'
].join(", ");
function isInspectRevealSnapshotCandidate(target, opacityCeiling = 0.05, dormantInline = false) {
  if (!target.isConnected || inspectRevealSnapshotSuppressedTargets.has(target) || target.closest("[data-mercury-overlay]") || target.closest(dormantInline ? DORMANT_REVEAL_INACTIVE_SELECTOR : '[hidden], [inert], [aria-hidden="true"]')) return false;
  try {
    const rect = target.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const style = getComputedStyle(target);
    if (style.display === "none" || style.visibility === "hidden" || style.visibility === "collapse") {
      return false;
    }
    const opacity = Number.parseFloat(style.opacity);
    if (!Number.isFinite(opacity) || opacity > opacityCeiling) return false;
    if (style.position === "fixed") return false;
    if (dormantInline) {
      if (style.position !== "static" && style.position !== "relative") return false;
      if (style.pointerEvents === "none") return false;
      const authoredViewportHeight = document.documentElement.getAttribute("data-mercury-expanded-route") === "true" ? pageMeasureViewportBaselineHeight : window.innerHeight;
      if (rect.bottom > 0 && rect.top < authoredViewportHeight) return false;
    }
    if (style.position === "absolute" && rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth) return false;
    return true;
  } catch {
    return false;
  }
}
function markInspectRevealSnapshotTarget(target, finalOpacity = 1, opacityCeiling = 0.05, finalTransform, finalTranslate, dormantInline = false) {
  const prunedDisconnected = inspectRevealSnapshotTargets.size >= INSPECT_REVEAL_TARGET_LIMIT && pruneDisconnectedInspectRevealSnapshotTargets();
  if (inspectRevealSnapshotTargets.size >= INSPECT_REVEAL_TARGET_LIMIT || inspectRevealSnapshotTargets.has(target) || !isInspectRevealSnapshotCandidate(target, opacityCeiling, dormantInline)) {
    if (prunedDisconnected) syncInspectRevealSnapshotStyle();
    return;
  }
  const opacity = Number.isFinite(finalOpacity) ? Math.min(1, Math.max(0.051, finalOpacity)) : 1;
  const snapshot = {
    token: String(++inspectRevealSnapshotToken),
    opacity,
    ...finalTransform === void 0 ? {} : { transform: finalTransform },
    ...finalTranslate === void 0 ? {} : { translate: finalTranslate }
  };
  inspectRevealSnapshotTargets.set(target, snapshot);
  target.setAttribute(INSPECT_REVEAL_SNAPSHOT_ATTR, snapshot.token);
  if (prunedDisconnected) syncInspectRevealSnapshotStyle();
}
function animationEffectElement(animation) {
  const effectTarget = animation.effect?.target;
  if (effectTarget instanceof Element) return effectTarget;
  if (effectTarget && typeof effectTarget === "object") {
    const originatingElement = effectTarget.element;
    if (originatingElement instanceof Element) return originatingElement;
  }
  return null;
}
function entranceAnimationFinalState(animation) {
  try {
    const effect = animation.effect;
    const timing = effect?.getComputedTiming();
    if (!timing || typeof timing.endTime !== "number" || !Number.isFinite(timing.endTime)) return null;
    const authoredTiming = effect?.getTiming();
    if ((authoredTiming?.direction ?? "normal") !== "normal") return null;
    if (!Number.isFinite(animation.playbackRate) || animation.playbackRate <= 0) return null;
    const keyframes = effect?.getKeyframes?.() ?? [];
    const opacityFrames = keyframes.flatMap((keyframe, index) => {
      const rawOpacity = keyframe.opacity;
      const opacity = typeof rawOpacity === "number" ? rawOpacity : typeof rawOpacity === "string" ? Number.parseFloat(rawOpacity) : Number.NaN;
      if (!Number.isFinite(opacity)) return [];
      const offset = typeof keyframe.computedOffset === "number" ? keyframe.computedOffset : keyframes.length <= 1 ? 1 : index / (keyframes.length - 1);
      return [{
        offset,
        opacity,
        keyframe
      }];
    }).sort((left, right) => left.offset - right.offset);
    const first = opacityFrames[0];
    const last = opacityFrames[opacityFrames.length - 1];
    if (!first || !last || first.opacity > 0.05 || last.opacity <= first.opacity) return null;
    const transform = typeof last.keyframe.transform === "string" ? last.keyframe.transform : void 0;
    const translate = typeof last.keyframe.translate === "string" ? last.keyframe.translate : void 0;
    return {
      opacity: last.opacity,
      ...transform === void 0 ? {} : { transform },
      ...translate === void 0 ? {} : { translate }
    };
  } catch {
    return null;
  }
}
function isObservedTargetOutsideViewport(target) {
  try {
    const rect = target.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.right <= 0 || rect.top >= window.innerHeight || rect.left >= window.innerWidth) return true;
  } catch {
  }
  const reports = activeObservedViewportReports(target);
  if (reports) {
    const states = Array.from(reports.entries()).filter(([token2]) => token2.active).map(([, state]) => state);
    if (states.some((state) => state === false)) return true;
  }
  return false;
}
function observedViewportTargetStartedHidden(target) {
  if (initiallyHiddenObservedViewportTargets.has(target)) return true;
  if (!hasActiveObservedViewportTarget(target) && !recentlyUnobservedViewportTargets.has(target)) return false;
  if (!isInspectRevealSnapshotCandidate(target)) return false;
  initiallyHiddenObservedViewportTargets.add(target);
  return true;
}
function applyInspectRevealRoot(root) {
  if (!root.isConnected) return;
  const outsideViewport = isObservedTargetOutsideViewport(root);
  const observerStartedHidden = observedViewportTargetStartedHidden(root);
  const dormantFinalGeometry = initiallyHiddenInlineRevealTargets.has(root) ? dormantInlineRevealFinalGeometry(root) : null;
  const dormantInline = dormantFinalGeometry !== null;
  recentlyUnobservedViewportTargets.delete(root);
  activeObservedViewportReports(root);
  if (!outsideViewport && !observerStartedHidden && !dormantInline) return;
  if (dormantFinalGeometry && !observerStartedHidden) {
    markInspectRevealSnapshotTarget(
      root,
      1,
      0.999,
      dormantFinalGeometry.transform,
      dormantFinalGeometry.translate,
      true
    );
    return;
  }
  let visited = 0;
  const visit = (target, opacityCeiling = 0.05) => {
    if (visited >= INSPECT_REVEAL_DESCENDANT_LIMIT) return;
    visited += 1;
    markInspectRevealSnapshotTarget(target, 1, opacityCeiling);
  };
  visit(root, observerStartedHidden ? 0.999 : 0.05);
  if (!outsideViewport && !observerStartedHidden) return;
  for (const descendant of root.querySelectorAll("*")) {
    if (visited >= INSPECT_REVEAL_DESCENDANT_LIMIT) break;
    visit(descendant);
  }
}
function applyInspectRevealAnimation(animation) {
  if (isMercuryOverlayAnimation(animation)) return;
  if (allowRegisteredAnimations() && animationEffectElement(animation)?.closest("[data-mercury-controls]")) return;
  const finalState = entranceAnimationFinalState(animation);
  const target = finalState === null ? null : animationEffectElement(animation);
  if (target && finalState) {
    markInspectRevealSnapshotTarget(
      target,
      finalState.opacity,
      finalState.opacity - 1e-3,
      finalState.transform,
      finalState.translate
    );
  }
}
function inspectRevealSnapshotsCanApply() {
  return inspectRevealSnapshotLatched && !inspectRenderPriming && !viewportAnimationSettling && animationsPaused;
}
function applyInspectRevealSnapshots() {
  if (!inspectRevealSnapshotsCanApply()) return;
  const expandedRouteActive = document.documentElement.getAttribute("data-mercury-expanded-route") === "true";
  if ((!inspectEnabled || cursorMode !== "inspect") && !expandedRouteActive) return;
  const snapshotCountBefore = inspectRevealSnapshotTargets.size;
  for (const animation of pendingInspectRevealAnimations) {
    pendingInspectRevealAnimations.delete(animation);
    applyInspectRevealAnimation(animation);
  }
  for (const target of pendingInspectRevealRoots) {
    pendingInspectRevealRoots.delete(target);
    if (!target.isConnected) continue;
    applyInspectRevealRoot(target);
  }
  const snapshotsAdded = inspectRevealSnapshotTargets.size - snapshotCountBefore;
  if (snapshotsAdded > 0) syncInspectRevealSnapshotStyle();
}
function enqueueInspectRevealRoots(roots) {
  for (const root of roots) {
    if (pendingInspectRevealRoots.size >= INSPECT_REVEAL_TARGET_LIMIT) break;
    pendingInspectRevealRoots.add(root);
  }
}
function enqueueInspectRevealAnimations(animations) {
  for (const animation of animations) {
    if (pendingInspectRevealAnimations.size >= INSPECT_REVEAL_ANIMATION_LIMIT) break;
    pendingInspectRevealAnimations.add(animation);
  }
}
function scheduleInspectRevealSnapshotScan(roots = [], animations = []) {
  if (!inspectRevealSnapshotLatched) return;
  if (inspectEnabled && cursorMode !== "inspect") return;
  enqueueInspectRevealRoots(roots);
  enqueueInspectRevealAnimations(animations);
  if (inspectRevealSnapshotScanFrame !== null || inspectRevealSnapshotScanTimer !== null) return;
  const applyScheduledScan = () => {
    if (inspectRevealSnapshotScanFrame !== null) {
      bridgeCancelAnimationFrame(inspectRevealSnapshotScanFrame);
      inspectRevealSnapshotScanFrame = null;
    }
    if (inspectRevealSnapshotScanTimer !== null) {
      window.clearTimeout(inspectRevealSnapshotScanTimer);
      inspectRevealSnapshotScanTimer = null;
    }
    applyInspectRevealSnapshots();
  };
  inspectRevealSnapshotScanFrame = bridgeRequestAnimationFrame(applyScheduledScan);
  inspectRevealSnapshotScanTimer = window.setTimeout(
    applyScheduledScan,
    INSPECT_REVEAL_SCAN_FALLBACK_MS
  );
}
function inspectRevealDiscoveryTarget(target) {
  if (inspectRevealDiscoveryVisited.has(target)) return;
  inspectRevealDiscoveryVisited.add(target);
  inspectRevealDiscoveryVisitCount += 1;
  enqueueDormantInlineRevealRoot(target);
  if (pendingInspectRevealRoots.size < INSPECT_REVEAL_TARGET_LIMIT && (hasActiveObservedViewportTarget(target) || initiallyHiddenObservedViewportTargets.has(target) || recentlyUnobservedViewportTargets.has(target))) pendingInspectRevealRoots.add(target);
}
function resetCurrentInspectRevealDiscoveryRoot() {
  inspectRevealDiscoveryWalker = null;
  inspectRevealDiscoveryRoot = null;
  inspectRevealDiscoveryRootPending = false;
}
function beginNextInspectRevealDiscoveryRoot() {
  for (const root of pendingInspectRevealDiscoveryRoots) {
    pendingInspectRevealDiscoveryRoots.delete(root);
    if (!root.isConnected) continue;
    try {
      inspectRevealDiscoveryRoot = root;
      inspectRevealDiscoveryRootPending = true;
      inspectRevealDiscoveryWalker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
      return true;
    } catch {
      resetCurrentInspectRevealDiscoveryRoot();
    }
  }
  return false;
}
function drainInspectRevealDiscovery() {
  inspectRevealDiscoveryTimer = null;
  if (!inspectRevealSnapshotLatched) return;
  let traversed = 0;
  while (traversed < INSPECT_REVEAL_DISCOVERY_CHUNK_SIZE && inspectRevealDiscoveryVisitCount < INSPECT_REVEAL_DISCOVERY_LIMIT) {
    if (!inspectRevealDiscoveryRoot && !beginNextInspectRevealDiscoveryRoot()) break;
    let target = null;
    if (inspectRevealDiscoveryRootPending) {
      inspectRevealDiscoveryRootPending = false;
      target = inspectRevealDiscoveryRoot;
    } else {
      target = inspectRevealDiscoveryWalker?.nextNode();
    }
    if (!target) {
      resetCurrentInspectRevealDiscoveryRoot();
      continue;
    }
    traversed += 1;
    inspectRevealDiscoveryTarget(target);
  }
  applyInspectRevealSnapshots();
  const hasMoreWork = Boolean(
    inspectRevealDiscoveryRoot || pendingInspectRevealDiscoveryRoots.size > 0
  );
  if (hasMoreWork && inspectRevealDiscoveryVisitCount < INSPECT_REVEAL_DISCOVERY_LIMIT) {
    inspectRevealDiscoveryTimer = window.setTimeout(drainInspectRevealDiscovery, 0);
    return;
  }
  if (inspectRevealDiscoveryVisitCount >= INSPECT_REVEAL_DISCOVERY_LIMIT) {
    pendingInspectRevealDiscoveryRoots.clear();
    resetCurrentInspectRevealDiscoveryRoot();
  }
}
function scheduleInspectRevealDiscovery(root) {
  if (!inspectRevealSnapshotLatched || inspectRevealDiscoveryVisitCount >= INSPECT_REVEAL_DISCOVERY_LIMIT || pendingInspectRevealDiscoveryRoots.size >= INSPECT_REVEAL_DISCOVERY_ROOT_LIMIT) return;
  pendingInspectRevealDiscoveryRoots.add(root);
  if (inspectRevealDiscoveryTimer === null) {
    inspectRevealDiscoveryTimer = window.setTimeout(drainInspectRevealDiscovery, 0);
  }
}
function activateInspectRevealSnapshots() {
  inspectRevealSnapshotLatched = true;
  if (!inspectRevealDocumentDiscoveryQueued && document.documentElement) {
    inspectRevealDocumentDiscoveryQueued = true;
    scheduleInspectRevealDiscovery(document.documentElement);
  }
  try {
    enqueueInspectRevealAnimations(document.getAnimations());
  } catch {
  }
  applyInspectRevealSnapshots();
  scheduleInspectRevealSnapshotScan();
}
function clearInspectRevealSnapshots() {
  inspectRevealSnapshotLatched = false;
  if (inspectRevealSnapshotScanFrame !== null) {
    bridgeCancelAnimationFrame(inspectRevealSnapshotScanFrame);
    inspectRevealSnapshotScanFrame = null;
  }
  if (inspectRevealSnapshotScanTimer !== null) {
    window.clearTimeout(inspectRevealSnapshotScanTimer);
    inspectRevealSnapshotScanTimer = null;
  }
  if (inspectRevealDiscoveryTimer !== null) {
    window.clearTimeout(inspectRevealDiscoveryTimer);
    inspectRevealDiscoveryTimer = null;
  }
  pendingInspectRevealDiscoveryRoots.clear();
  resetCurrentInspectRevealDiscoveryRoot();
  inspectRevealDiscoveryVisited = /* @__PURE__ */ new WeakSet();
  inspectRevealDiscoveryVisitCount = 0;
  inspectRevealDocumentDiscoveryQueued = false;
  for (const target of inspectRevealSnapshotTargets.keys()) {
    try {
      target.removeAttribute(INSPECT_REVEAL_SNAPSHOT_ATTR);
    } catch {
    }
  }
  inspectRevealSnapshotTargets.clear();
  inspectRevealSnapshotSuppressedTargets = /* @__PURE__ */ new WeakSet();
  initiallyHiddenInlineRevealTargets = /* @__PURE__ */ new WeakSet();
  pendingInspectRevealRoots.clear();
  pendingInspectRevealAnimations.clear();
  try {
    inspectRevealSnapshotStyleEl?.remove();
  } catch {
  }
  inspectRevealSnapshotStyleEl = null;
}
function createObservedViewportToken() {
  return { id: ++intersectionObserverToken, active: true };
}
function activeObservedViewportReports(target) {
  const reports = observedViewportTargets.get(target);
  if (!reports) return null;
  for (const token2 of reports.keys()) {
    if (!token2.active) reports.delete(token2);
  }
  if (reports.size === 0) {
    observedViewportTargets.delete(target);
    return null;
  }
  return reports;
}
function hasActiveObservedViewportTarget(target) {
  return activeObservedViewportReports(target) !== null;
}
function hasInitiallyHiddenInlineOpacity(target) {
  const style = target.style;
  if (!style) return false;
  const opacity = Number.parseFloat(style.opacity);
  return Number.isFinite(opacity) && opacity <= 0.05;
}
function inlineCssLengthIsNonZero(value) {
  if (!value) return false;
  const numericValue = Number.parseFloat(value);
  return Number.isFinite(numericValue) && Math.abs(numericValue) > 0.01;
}
function inlineCssLengthIsZero(value) {
  if (!value) return false;
  const numericValue = Number.parseFloat(value);
  return Number.isFinite(numericValue) && Math.abs(numericValue) <= 0.01;
}
function dormantInlineRevealFinalGeometry(target) {
  const style = target.style;
  if (!style) return null;
  const transform = style.transform?.trim() ?? "";
  const transformY = /^translateY\(\s*([^,)]+)\s*\)$/i.exec(transform)?.[1];
  if (inlineCssLengthIsNonZero(transformY)) return { transform: "none" };
  const transform3d = /^translate3d\(\s*([^,]+),\s*([^,]+),\s*([^,)]+)\s*\)$/i.exec(transform);
  if (transform3d && inlineCssLengthIsZero(transform3d[1]) && inlineCssLengthIsNonZero(transform3d[2]) && inlineCssLengthIsZero(transform3d[3])) return { transform: "none" };
  const transform2d = /^translate\(\s*([^,]+),\s*([^,)]+)\s*\)$/i.exec(transform);
  if (transform2d && inlineCssLengthIsZero(transform2d[1]) && inlineCssLengthIsNonZero(transform2d[2])) return { transform: "none" };
  const translateParts = (style.translate?.trim() ?? "").split(/\s+/).filter(Boolean);
  if ((!transform || transform === "none") && translateParts.length >= 2 && inlineCssLengthIsZero(translateParts[0]) && inlineCssLengthIsNonZero(translateParts[1]) && (translateParts.length < 3 || inlineCssLengthIsZero(translateParts[2]))) return { translate: "none" };
  return null;
}
function hasInlineVerticalRevealOffset(target) {
  return dormantInlineRevealFinalGeometry(target) !== null;
}
function enqueueDormantInlineRevealRoot(target) {
  if (pendingInspectRevealRoots.size >= INSPECT_REVEAL_TARGET_LIMIT || !hasInitiallyHiddenInlineOpacity(target) || !hasInlineVerticalRevealOffset(target) || target.closest("[data-mercury-overlay], " + DORMANT_REVEAL_INACTIVE_SELECTOR) || !isInspectRevealSnapshotCandidate(target, 0.999, true)) return false;
  initiallyHiddenInlineRevealTargets.add(target);
  if (pendingInspectRevealRoots.has(target)) return false;
  pendingInspectRevealRoots.add(target);
  return true;
}
function trackObservedViewportTarget(observerToken, target) {
  const reports = activeObservedViewportReports(target) ?? /* @__PURE__ */ new Map();
  if (!reports.has(observerToken)) {
    reports.set(observerToken, null);
    if (hasInitiallyHiddenInlineOpacity(target)) {
      initiallyHiddenObservedViewportTargets.add(target);
    }
  }
  recentlyUnobservedViewportTargets.delete(target);
  observedViewportTargets.set(target, reports);
  if (inspectRevealSnapshotLatched) scheduleInspectRevealSnapshotScan([target]);
}
function untrackObservedViewportTarget(observerToken, target) {
  const reports = observedViewportTargets.get(target);
  if (!reports) return;
  reports.delete(observerToken);
  if (reports.size === 0) {
    observedViewportTargets.delete(target);
    recentlyUnobservedViewportTargets.add(target);
  }
}
function recordObservedViewportEntries(observerToken, entries) {
  if (!observerToken.active) return [];
  const dirtyTargets = [];
  for (const entry of entries) {
    const reports = activeObservedViewportReports(entry.target);
    if (!reports?.has(observerToken)) continue;
    reports.set(observerToken, entry.isIntersecting);
    dirtyTargets.push(entry.target);
  }
  return dirtyTargets;
}
function installIntersectionObserverSnapshotTracking() {
  try {
    const NativeIntersectionObserver = window.IntersectionObserver;
    if (typeof NativeIntersectionObserver !== "function") return;
    class MercuryIntersectionObserver extends NativeIntersectionObserver {
      mercuryObserverTokenRef;
      constructor(callback, options) {
        const observerTokenRef = { current: createObservedViewportToken() };
        super((entries, nativeObserver) => {
          const dirtyTargets = recordObservedViewportEntries(observerTokenRef.current, entries);
          callback.call(nativeObserver, entries, nativeObserver);
          if (dirtyTargets.length > 0) scheduleInspectRevealSnapshotScan(dirtyTargets);
        }, options);
        this.mercuryObserverTokenRef = observerTokenRef;
      }
      observe(target) {
        if (!this.mercuryObserverTokenRef.current.active) {
          this.mercuryObserverTokenRef.current = createObservedViewportToken();
        }
        super.observe(target);
        trackObservedViewportTarget(this.mercuryObserverTokenRef.current, target);
      }
      unobserve(target) {
        super.unobserve(target);
        untrackObservedViewportTarget(this.mercuryObserverTokenRef.current, target);
      }
      disconnect() {
        super.disconnect();
        this.mercuryObserverTokenRef.current.active = false;
      }
      takeRecords() {
        const entries = super.takeRecords();
        const dirtyTargets = recordObservedViewportEntries(
          this.mercuryObserverTokenRef.current,
          entries
        );
        if (dirtyTargets.length > 0) scheduleInspectRevealSnapshotScan(dirtyTargets);
        return entries;
      }
    }
    window.IntersectionObserver = MercuryIntersectionObserver;
  } catch {
  }
}
function cancelInspectRenderPrime() {
  inspectRenderPrimeGeneration += 1;
  inspectRenderPriming = false;
  if (inspectRenderPrimeTimer !== null) {
    window.clearTimeout(inspectRenderPrimeTimer);
    inspectRenderPrimeTimer = null;
  }
  if (inspectRenderPrimeFrame !== null) {
    bridgeCancelAnimationFrame(inspectRenderPrimeFrame);
    inspectRenderPrimeFrame = null;
  }
  if (inspectRenderPrimeFrameTimer !== null) {
    window.clearTimeout(inspectRenderPrimeFrameTimer);
    inspectRenderPrimeFrameTimer = null;
  }
}
function beginInspectRenderPrime() {
  const expandedRouteActive = document.documentElement.getAttribute("data-mercury-expanded-route") === "true";
  if ((!inspectEnabled || cursorMode !== "inspect") && !expandedRouteActive) return;
  cancelInspectRenderPrime();
  inspectRenderPriming = true;
  const generation = inspectRenderPrimeGeneration;
  const finish = () => {
    if (generation !== inspectRenderPrimeGeneration || !inspectRenderPriming) return;
    inspectRenderPriming = false;
    if (inspectRenderPrimeTimer !== null) {
      window.clearTimeout(inspectRenderPrimeTimer);
      inspectRenderPrimeTimer = null;
    }
    if (inspectRenderPrimeFrame !== null) {
      bridgeCancelAnimationFrame(inspectRenderPrimeFrame);
      inspectRenderPrimeFrame = null;
    }
    if (inspectRenderPrimeFrameTimer !== null) {
      window.clearTimeout(inspectRenderPrimeFrameTimer);
      inspectRenderPrimeFrameTimer = null;
    }
    syncAnimationPauseState();
    activateInspectRevealSnapshots();
  };
  inspectRenderPrimeTimer = window.setTimeout(finish, INSPECT_RENDER_PRIME_MAX_MS);
  let frameCount = 0;
  const advance = () => {
    if (generation !== inspectRenderPrimeGeneration || !inspectRenderPriming) return;
    inspectRenderPrimeFrame = null;
    if (inspectRenderPrimeFrameTimer !== null) {
      window.clearTimeout(inspectRenderPrimeFrameTimer);
      inspectRenderPrimeFrameTimer = null;
    }
    frameCount += 1;
    if (frameCount >= INSPECT_RENDER_PRIME_FRAME_LIMIT) {
      finish();
      return;
    }
    scheduleFrame();
  };
  const advanceWithoutNativePaint = () => {
    if (generation !== inspectRenderPrimeGeneration || !inspectRenderPriming) return;
    inspectRenderPrimeFrameTimer = null;
    if (inspectRenderPrimeFrame !== null) {
      bridgeCancelAnimationFrame(inspectRenderPrimeFrame);
      inspectRenderPrimeFrame = null;
    }
    appAnimationFrameScheduler.flushPendingFrame(performance.now());
    advance();
  };
  const scheduleFrame = () => {
    inspectRenderPrimeFrame = bridgeRequestAnimationFrame(advance);
    inspectRenderPrimeFrameTimer = window.setTimeout(
      advanceWithoutNativePaint,
      INSPECT_RENDER_PRIME_FRAME_FALLBACK_MS
    );
  };
  scheduleFrame();
}
function primeAnimationRenderAfterDocumentLoad() {
  const expandedRouteActive = document.documentElement.getAttribute("data-mercury-expanded-route") === "true";
  if ((!inspectEnabled || cursorMode !== "inspect") && !expandedRouteActive) return;
  if (inspectEnabled && cursorMode === "inspect" && (!viewportAnimationSettling || inspectEntranceSettleOwned)) {
    beginInspectEntranceSettle();
    return;
  }
  beginInspectRenderPrime();
  syncAnimationPauseState();
}
function syncAnimationPauseState() {
  const expandedRouteActive = document.documentElement.getAttribute("data-mercury-expanded-route") === "true";
  const freezeOwned = cursorMode === "inspect" || animationFreezeGranted || commentPointerEngaged;
  const inspectFreezeActive = inspectEnabled && freezeOwned;
  const shouldPause = !(demoKeepAnimationsRunning && inspectEnabled) && !interactionPreview && !inspectRenderPriming && !viewportAnimationSettling && (inspectFreezeActive || expandedRouteActive);
  if (animationsPaused && registeredAnimationsLive !== allowRegisteredAnimations()) resumeAllAnimations();
  if (shouldPause) {
    pauseAllAnimations();
  } else {
    resumeAllAnimations();
  }
}
function setCommentPointerEngaged(engaged) {
  if (commentPointerEngaged === engaged) return;
  commentPointerEngaged = engaged;
  syncAnimationPauseState();
}
function setInspectMode(next, nextCommentMode = false, nextFreezeGranted = false, nextTestInteraction = false) {
  const sessionEnabled = next;
  const previousInteractionPreview = interactionPreview;
  interactionPreview = next && nextTestInteraction && !nextCommentMode;
  if (interactionPreview) clearInspectRevealSnapshots();
  next = next && !interactionPreview;
  const nextCursorMode = nextCommentMode ? "comment" : "inspect";
  const grantChanged = animationFreezeGranted !== nextFreezeGranted;
  animationFreezeGranted = nextFreezeGranted;
  if (inspectEnabled === next && cursorMode === nextCursorMode && previousInteractionPreview === interactionPreview) {
    if (grantChanged) syncAnimationPauseState();
    post({ source: "mercury-bridge", type: "inspect-mode-changed", enabled: sessionEnabled, cursorMode });
    return;
  }
  const wasEnabled = inspectEnabled;
  inspectEnabled = next;
  cursorMode = nextCursorMode;
  if (!inspectEnabled) {
    resetHitStackCycle();
    cancelInspectRenderPrime();
    releaseInspectSpacePan();
    finishInlineTextEdit(true);
    cancelInspectMove();
    cancelInspectResize();
    hideOverlay();
    if (!interactionPreview) {
      setSelectedTarget(null);
      if (!sessionEnabled) {
        if (typeof clearSiblingScopeRings === "function") clearSiblingScopeRings();
        if (typeof clearBentoChildOutlines === "function") clearBentoChildOutlines();
        if (typeof resetEditorLensState === "function") {
          const cleared = resetEditorLensState(typeof findOidNodes === "function" ? findOidNodes : () => []);
          if (cleared && typeof invalidateHitTestSpatialCache === "function") {
            invalidateHitTestSpatialCache();
          }
        }
      }
    } else if (typeof syncEditorLensTargets === "function") {
      syncEditorLensTargets(typeof findOidNodes === "function" ? findOidNodes : () => [], false);
      if (typeof invalidateHitTestSpatialCache === "function") invalidateHitTestSpatialCache();
    }
    suppressNextClickTarget = null;
    altCycleClickPending = false;
    commentPointerEngaged = false;
  }
  if (inspectEnabled && cursorMode === "inspect" && !wasEnabled && !inspectEntranceSettledOnce) {
    beginInspectEntranceSettle();
  } else if (inspectEnabled && cursorMode === "inspect") {
    beginInspectRenderPrime();
    syncAnimationPauseState();
  } else if (!inspectEnabled && document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") {
    releaseInspectEntranceSettle();
    clearInspectRevealSnapshots();
    syncAnimationPauseState();
  } else if (inspectEnabled) {
    cancelInspectRenderPrime();
    syncAnimationPauseState();
  } else {
    releaseInspectEntranceSettle();
    cancelInspectRenderPrime();
    syncAnimationPauseState();
  }
  if (inspectEnabled && cursorMode === "inspect" && typeof syncEditorLensTargets === "function") {
    syncEditorLensTargets(typeof findOidNodes === "function" ? findOidNodes : () => [], true);
    if (typeof invalidateHitTestSpatialCache === "function") invalidateHitTestSpatialCache();
  } else if (inspectEnabled && cursorMode !== "inspect" && typeof resetEditorLensState === "function") {
    const cleared = resetEditorLensState(typeof findOidNodes === "function" ? findOidNodes : () => []);
    if (cleared && typeof invalidateHitTestSpatialCache === "function") {
      invalidateHitTestSpatialCache();
    }
  }
  setInspectCursorOverride(inspectEnabled, cursorMode);
  syncInspectFreezeOnModeChange(
    previousInteractionPreview,
    interactionPreview,
    inspectEnabled && cursorMode === "inspect"
  );
  positionSelectedOverlay();
  post({ source: "mercury-bridge", type: "inspect-mode-changed", enabled: sessionEnabled, cursorMode });
}
var DELETED_MARK_ATTR = "data-mercury-deleted";
var DELETED_RESTORE_GRACE_MS = 6e3;
var SVG_PREVIEW_SCOPE_ATTR = "data-mercury-svg-preview";
var SVG_PREVIEW_STYLE_ID = "mercury-svg-preview-style";
var SVG_PREVIEW_MAX_MARKUP_LENGTH = 2e5;
var SVG_PREVIEW_HANDOFF_GRACE_MS = 6e3;
var SVG_PREVIEW_UNSAFE_ELEMENTS = /* @__PURE__ */ new Set([
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
  "animate",
  "animatemotion",
  "animatetransform",
  "discard",
  "set"
]);
var SVG_PREVIEW_ROOT_ATTRIBUTES = [
  ["viewBox", "viewBox"],
  ["fill", "fill"],
  ["stroke", "stroke"],
  ["strokeWidth", "stroke-width"],
  ["strokeLinecap", "stroke-linecap"],
  ["strokeLinejoin", "stroke-linejoin"],
  ["strokeMiterlimit", "stroke-miterlimit"],
  ["strokeDasharray", "stroke-dasharray"],
  ["strokeDashoffset", "stroke-dashoffset"],
  ["fillRule", "fill-rule"],
  ["clipRule", "clip-rule"],
  ["preserveAspectRatio", "preserveAspectRatio"],
  ["color", "color"]
];
var SVG_PREVIEW_ROOT_ATTRIBUTE_NAMES = new Set(
  SVG_PREVIEW_ROOT_ATTRIBUTES.map(([property]) => property)
);
var svgPreviewTokenCounter = 0;
var activeSvgPreviews = /* @__PURE__ */ new Set();
function svgPreviewLocalName(value) {
  const colon = value.lastIndexOf(":");
  return (colon >= 0 ? value.slice(colon + 1) : value).toLowerCase();
}
function normalizeSvgPreviewCss(value) {
  const decodedCss = value.replace(
    /\\([0-9a-f]{1,6})(?:\r\n|[ \t\r\n\f])?|\\(\r\n|[\n\r\f])|\\(.)/gis,
    (_match, hex, newline, escaped) => {
      if (hex) {
        const codePoint = Number.parseInt(hex, 16);
        if (codePoint <= 0 || codePoint > 1114111 || codePoint >= 55296 && codePoint <= 57343) {
          return "\uFFFD";
        }
        return String.fromCodePoint(codePoint);
      }
      if (newline) return "";
      return escaped ?? "";
    }
  );
  return decodedCss.replace(/\/\*[\s\S]*?\*\//g, "");
}
function svgPreviewHasUnsafeCss(value) {
  const normalized = normalizeSvgPreviewCss(value);
  if (/@import\b/i.test(normalized) || /javascript\s*:/i.test(normalized)) return true;
  const urlPattern = /url\(\s*(['"]?)(.*?)\1\s*\)/gi;
  for (const match of normalized.matchAll(urlPattern)) {
    const target = match[2]?.trim() ?? "";
    if (!target.startsWith("#")) return true;
  }
  return false;
}
function readSvgPreviewPayload(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value;
  if (typeof raw.markup !== "string" || raw.markup.length === 0 || raw.markup.length > SVG_PREVIEW_MAX_MARKUP_LENGTH || /<!DOCTYPE\b|<!ENTITY\b/i.test(raw.markup) || /<\?(?!xml(?:\s|\?>))/i.test(raw.markup) || raw.markup.includes("\0")) return null;
  if (raw.rootAttributes !== void 0 && (!raw.rootAttributes || typeof raw.rootAttributes !== "object" || Array.isArray(raw.rootAttributes))) return null;
  const rootAttributes = {};
  for (const [name, attributeValue] of Object.entries(
    raw.rootAttributes ?? {}
  )) {
    if (!SVG_PREVIEW_ROOT_ATTRIBUTE_NAMES.has(name) || typeof attributeValue !== "string") return null;
    const normalized = attributeValue.trim();
    if (!normalized || normalized.length > 500 || /[\u0000-\u001f\u007f]/.test(normalized) || svgPreviewHasUnsafeCss(normalized)) return null;
    rootAttributes[name] = normalized;
  }
  if (!rootAttributes.viewBox && typeof raw.viewBox === "string" && raw.viewBox.trim()) rootAttributes.viewBox = raw.viewBox.trim();
  if (rootAttributes.viewBox) {
    const parts = rootAttributes.viewBox.split(/[\s,]+/).map(Number);
    if (parts.length !== 4 || parts.some((part) => !Number.isFinite(part)) || (parts[2] ?? 0) <= 0 || (parts[3] ?? 0) <= 0) return null;
  }
  let documentValue;
  try {
    documentValue = new DOMParser().parseFromString(
      '<svg xmlns="' + SVG_NAMESPACE_URI + '">' + raw.markup + "</svg>",
      "image/svg+xml"
    );
  } catch {
    return null;
  }
  if (documentValue.getElementsByTagName("parsererror").length > 0) return null;
  const root = documentValue.documentElement;
  if (svgPreviewLocalName(root.tagName) !== "svg") return null;
  const elements = [root, ...Array.from(root.querySelectorAll("*"))];
  for (const element of elements) {
    const elementName = svgPreviewLocalName(element.tagName);
    if (SVG_PREVIEW_UNSAFE_ELEMENTS.has(elementName)) return null;
    if (elementName === "style" && svgPreviewHasUnsafeCss(element.textContent ?? "")) return null;
    for (const attribute of Array.from(element.attributes)) {
      const attributeName = svgPreviewLocalName(attribute.name);
      const attributeValue = attribute.value.trim();
      if (attributeName === "base" || attributeName.startsWith("on")) return null;
      if ((attributeName === "href" || attributeName === "src") && attributeValue && !attributeValue.startsWith("#")) return null;
      if (svgPreviewHasUnsafeCss(attributeValue)) return null;
      const qualifiedName = attribute.name.toLowerCase();
      if (qualifiedName.startsWith("data-oid") || qualifiedName.startsWith("data-mercury-")) {
        element.removeAttribute(attribute.name);
      }
    }
  }
  return { root, rootAttributes };
}
function svgPreviewSource(payload, target) {
  const root = payload.root.cloneNode(true);
  for (const [property, xmlName] of SVG_PREVIEW_ROOT_ATTRIBUTES) {
    const uploaded = payload.rootAttributes[property];
    const existing = target.getAttribute(xmlName)?.trim();
    const next = uploaded || existing;
    if (next) root.setAttribute(xmlName, next);
  }
  if (!root.hasAttribute("color")) {
    const inheritedColor = getComputedStyle(target).color.trim();
    if (inheritedColor) root.setAttribute("color", inheritedColor);
  }
  root.setAttribute("xmlns", SVG_NAMESPACE_URI);
  return new XMLSerializer().serializeToString(root);
}
function ensureSvgPreviewStyle() {
  if (document.getElementById(SVG_PREVIEW_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = SVG_PREVIEW_STYLE_ID;
  style.setAttribute("data-mercury-overlay", "svg-preview-style");
  style.textContent = [
    "[" + SVG_PREVIEW_SCOPE_ATTR + '] > :not([data-mercury-overlay="svg-preview"]) { opacity: 0 !important; }',
    "[" + SVG_PREVIEW_SCOPE_ATTR + '] > [data-mercury-overlay="svg-preview"] { display: block !important; opacity: 1 !important; visibility: visible !important; pointer-events: none !important; }'
  ].join("\n");
  (document.head || document.documentElement).appendChild(style);
}
function addSvgPreviewToken(el, token2) {
  const tokens = (el.getAttribute(SVG_PREVIEW_SCOPE_ATTR) ?? "").split(/\s+/).filter(Boolean);
  if (!tokens.includes(token2)) tokens.push(token2);
  el.setAttribute(SVG_PREVIEW_SCOPE_ATTR, tokens.join(" "));
}
function removeSvgPreviewToken(el, token2) {
  const tokens = (el.getAttribute(SVG_PREVIEW_SCOPE_ATTR) ?? "").split(/\s+/).filter(Boolean).filter((entry) => entry !== token2);
  if (tokens.length > 0) el.setAttribute(SVG_PREVIEW_SCOPE_ATTR, tokens.join(" "));
  else el.removeAttribute(SVG_PREVIEW_SCOPE_ATTR);
}
function cleanupSvgPreview(snapshot) {
  if (snapshot.handoffTimer) clearTimeout(snapshot.handoffTimer);
  snapshot.handoffTimer = null;
  try {
    snapshot.overlay.remove();
  } catch {
  }
  removeSvgPreviewToken(snapshot.el, snapshot.token);
  activeSvgPreviews.delete(snapshot);
}
function positionSvgPreview(snapshot) {
  if (!snapshot.el.isConnected) {
    cleanupSvgPreview(snapshot);
    return;
  }
  if (snapshot.overlay.parentNode !== snapshot.el) snapshot.el.appendChild(snapshot.overlay);
}
function positionSvgPreviewOverlays() {
  for (const snapshot of [...activeSvgPreviews]) positionSvgPreview(snapshot);
}
function cleanupCommittedSvgPreviews() {
  for (const snapshot of [...activeSvgPreviews]) {
    if (snapshot.committed) cleanupSvgPreview(snapshot);
  }
}
function applySvgPreview(mutationId, target, payload) {
  const previewAspectRatio = payload.rootAttributes.preserveAspectRatio || target.getAttribute("preserveAspectRatio")?.trim() || "xMidYMid meet";
  const existing = mutationLog.get(mutationId)?.find(
    (snapshot2) => snapshot2.op === "replaceSvgMarkup" && snapshot2.el === target
  );
  const source = svgPreviewSource(payload, target);
  if (existing) {
    if (existing.handoffTimer) clearTimeout(existing.handoffTimer);
    existing.handoffTimer = null;
    existing.committed = false;
    existing.overlay.setAttribute(
      "href",
      "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source)
    );
    existing.overlay.setAttribute("preserveAspectRatio", previewAspectRatio);
    positionSvgPreview(existing);
    return existing;
  }
  ensureSvgPreviewStyle();
  svgPreviewTokenCounter += 1;
  const token2 = "msp-" + String(svgPreviewTokenCounter);
  const overlay = document.createElementNS(SVG_NAMESPACE_URI, "image");
  overlay.setAttribute("data-mercury-overlay", "svg-preview");
  overlay.setAttribute("aria-hidden", "true");
  overlay.setAttribute("focusable", "false");
  overlay.setAttribute("x", "0%");
  overlay.setAttribute("y", "0%");
  overlay.setAttribute("width", "100%");
  overlay.setAttribute("height", "100%");
  overlay.setAttribute("preserveAspectRatio", previewAspectRatio);
  overlay.setAttribute("href", "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source));
  overlay.style.setProperty("pointer-events", "none", "important");
  addSvgPreviewToken(target, token2);
  target.appendChild(overlay);
  const snapshot = {
    op: "replaceSvgMarkup",
    el: target,
    overlay,
    token: token2,
    committed: false,
    handoffTimer: null
  };
  activeSvgPreviews.add(snapshot);
  positionSvgPreview(snapshot);
  return snapshot;
}
function scheduleDeletedNodeRestore(el, prevStyleAttr) {
  const restore = function() {
    if (!el.isConnected) return;
    el.removeAttribute(DELETED_MARK_ATTR);
    const priorDisplay = readStyleDeclaration(prevStyleAttr, "display");
    if (priorDisplay === null) el.style.removeProperty("display");
    else el.style.setProperty("display", priorDisplay);
    if (el.getAttribute("style") === "") el.removeAttribute("style");
    positionSelectedOverlay();
  };
  const parent = el.parentNode;
  if (!parent || typeof MutationObserver === "undefined") {
    setTimeout(restore, DELETED_RESTORE_GRACE_MS);
    return;
  }
  let settled = false;
  const observer = new MutationObserver(function() {
    if (settled || el.isConnected) return;
    settled = true;
    observer.disconnect();
  });
  observer.observe(parent, { childList: true });
  setTimeout(function() {
    if (settled) return;
    settled = true;
    observer.disconnect();
    restore();
  }, DELETED_RESTORE_GRACE_MS);
}
var mutationLog = /* @__PURE__ */ new Map();
function findOidNodes(oid, includeOptimisticallyDeleted = false) {
  try {
    return Array.from(
      document.querySelectorAll('[data-oid="' + oid + '"]')
    ).filter((node) => includeOptimisticallyDeleted || !node.closest("[" + DELETED_MARK_ATTR + "]"));
  } catch {
    return [];
  }
}
var bentoSceneGeneration = 0;
var bentoSceneOrigin = { x: 0, y: 0 };
var bentoSnapshotGeneration = -1;
var bentoSnapshotInFlight = false;
var bentoSnapshotQueued = false;
function publishBentoScene() {
  syncEditorLensTargets(findOidNodes, inspectEnabled && cursorMode === "inspect");
  const scene = buildBentoScene();
  bentoSceneGeneration += 1;
  const rootRect = document.documentElement.getBoundingClientRect();
  bentoSceneOrigin = { x: rootRect.left, y: rootRect.top };
  post({ source: "mercury-bridge", type: "bento-scene", ...scene });
  publishCommentAnchors();
  watchBentoViewTriggers(scene);
}
var bentoViewTriggerObserver = null;
var bentoViewTriggerFrame = null;
function watchBentoViewTriggers(scene) {
  bentoViewTriggerObserver?.disconnect();
  if (typeof MutationObserver === "undefined") return;
  bentoViewTriggerObserver ??= new MutationObserver(onBentoViewTriggerMutation);
  for (const view of scene.interactiveViews) {
    if (view.viewId.startsWith("portal:") || view.viewId.startsWith("portal-oid:")) continue;
    const trigger = getInteractiveViewElement(view.viewId);
    if (!trigger) continue;
    bentoViewTriggerObserver.observe(trigger, {
      attributes: true,
      attributeFilter: ["aria-expanded", "aria-selected", "data-state"]
    });
  }
}
function onBentoViewTriggerMutation() {
  if (!inspectEnabled && !interactionPreview) return;
  if (viewportAnimationSettling) {
    publishBentoSceneAfterSettle = true;
    return;
  }
  if (bentoViewTriggerFrame !== null) return;
  bentoViewTriggerFrame = bridgeRequestAnimationFrame(() => {
    bentoViewTriggerFrame = null;
    if (inspectEnabled || interactionPreview) publishBentoScene();
  });
}
var BENTO_SNAPSHOT_MAX_SCALE = 2;
var BENTO_SNAPSHOT_MAX_PIXELS = 8e6;
var BENTO_SNAPSHOT_JPEG_QUALITY = 0.8;
function publishBentoSnapshot() {
  if (bentoSnapshotInFlight) {
    bentoSnapshotQueued = true;
    return;
  }
  const generation = bentoSceneGeneration;
  const body = document.body;
  if (bentoSnapshotGeneration === generation || typeof toSvg !== "function" || !body) return;
  const { documentWidth, documentHeight } = captureDimensions();
  const scale = captureScale(
    documentWidth,
    documentHeight,
    Math.min(BENTO_SNAPSHOT_MAX_SCALE, window.devicePixelRatio || 1),
    MAX_CAPTURE_RASTER_EDGE,
    MAX_CAPTURE_RASTER_EDGE,
    BENTO_SNAPSHOT_MAX_PIXELS
  );
  if (scale == null) return;
  bentoSnapshotGeneration = generation;
  bentoSnapshotInFlight = true;
  const origin = bentoSceneOrigin;
  captureNodeToPng(body, documentWidth, documentHeight, {
    scale,
    backgroundColor: "#ffffff",
    style: {},
    mimeType: "image/jpeg"
  }).then((dataUrl) => {
    if (generation !== bentoSceneGeneration) return;
    post({ source: "mercury-bridge", type: "bento-snapshot", dataUrl, documentWidth, originX: origin.x, originY: origin.y });
  }).catch(() => {
    if (bentoSnapshotGeneration === generation) bentoSnapshotGeneration = -1;
  }).finally(() => {
    bentoSnapshotInFlight = false;
    if (!bentoSnapshotQueued) return;
    bentoSnapshotQueued = false;
    publishBentoSnapshot();
  });
}
var interactiveViewRevealRequest = 0;
function oidInteractiveViewTarget(viewId) {
  const prefix = viewId.startsWith("trigger:") ? "trigger:" : viewId.startsWith("portal-oid:") ? "portal-oid:" : null;
  if (!prefix) return null;
  const rest = viewId.slice(prefix.length);
  const sep = rest.lastIndexOf(":");
  if (sep <= 0) return null;
  const oid = rest.slice(0, sep);
  const idx = Number.parseInt(rest.slice(sep + 1), 10);
  return oid && Number.isInteger(idx) && idx >= 0 ? findOidNodes(oid)[idx] ?? null : null;
}
function activateInteractiveViewById(viewId) {
  const revealRequest = ++interactiveViewRevealRequest;
  const isPortalSelection = viewId.startsWith("portal:") || viewId.startsWith("portal-oid:");
  let target = getInteractiveViewElement(viewId);
  if (!target) {
    if (viewId.startsWith("trigger:") || viewId.startsWith("portal-oid:")) {
      target = oidInteractiveViewTarget(viewId);
    } else if (viewId.startsWith("controls:")) {
      const controlledId = viewId.slice("controls:".length);
      if (controlledId) {
        target = document.querySelector(`[aria-controls="${controlledId.replace(/"/g, '\\"')}"]`);
      }
    } else if (viewId.startsWith("portal:")) {
      const portalKey = viewId.slice("portal:".length);
      target = document.getElementById(portalKey);
    }
  }
  if (!target || !target.isConnected) return;
  if (isPortalSelection) {
    selectInspectTarget(target, false);
    scrollInspectTargetIntoView(target);
    return;
  }
  settleAppMotionForEditorAction();
  const prevInspect = inspectEnabled;
  inspectEnabled = false;
  try {
    const rect = target.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    target.focus?.();
    target.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, cancelable: true, clientX: cx, clientY: cy, button: 0, buttons: 1 }));
    target.dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, clientX: cx, clientY: cy, button: 0, buttons: 1 }));
    target.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, cancelable: true, clientX: cx, clientY: cy, button: 0, buttons: 0 }));
    target.dispatchEvent(new MouseEvent("mouseup", { bubbles: true, cancelable: true, clientX: cx, clientY: cy, button: 0, buttons: 0 }));
    target.click();
  } catch {
  } finally {
    inspectEnabled = prevInspect;
  }
  const revealTab = target.getAttribute("role") === "tab";
  bridgeRequestAnimationFrame(() => {
    const liveTab = revealTab && !target.isConnected ? oidInteractiveViewTarget(viewId) : target;
    if (revealTab && liveTab && revealRequest === interactiveViewRevealRequest && document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") {
      scrollInspectTargetIntoView(tabRevealTarget(liveTab));
    }
    if (inspectEnabled && cursorMode === "inspect") {
      syncInspectFreezeOnModeChange(true, false, true);
    }
    publishBentoScene();
  });
}
function tabRevealTarget(tab) {
  const panelId = tab.getAttribute("aria-controls");
  const panel = panelId ? document.getElementById(panelId) : null;
  if (!panel) return tab;
  const rect = panel.getBoundingClientRect();
  if (rect.width <= 0 && rect.height <= 0) return tab;
  const box = inspectVisibleBox(panel);
  if (rect.top >= box.top && rect.left >= box.left && rect.bottom <= box.bottom && rect.right <= box.right) return tab;
  const tall = rect.height >= box.bottom - box.top;
  if (tall && rect.top >= box.top && rect.top < box.bottom) return tab;
  const tabRect = tab.getBoundingClientRect();
  const tabBox = inspectVisibleBox(tab);
  const tabHidden = tabRect.top < tabBox.top || tabRect.left < tabBox.left || tabRect.bottom > tabBox.bottom || tabRect.right > tabBox.right;
  const startShowsWithTab = rect.top >= tabRect.bottom && rect.top - (tabRect.top + tabRect.bottom) / 2 < (tabBox.bottom - tabBox.top) / 2;
  return tabHidden && tall && startShowsWithTab ? tab : panel;
}
var COLOR_OVERRIDE_STYLE_ID = "mercury-color-overrides";
var COLOR_OVERRIDE_SCOPE_ATTR = "data-mercury-color-scope";
var colorOverrideState = /* @__PURE__ */ new Map();
function ensureColorOverrideSheet() {
  try {
    const head = document.head;
    if (!head) return null;
    let el = document.getElementById(COLOR_OVERRIDE_STYLE_ID);
    if (el && el.tagName === "STYLE") return el;
    el = document.createElement("style");
    el.id = COLOR_OVERRIDE_STYLE_ID;
    if (head.firstChild) head.insertBefore(el, head.firstChild);
    else head.appendChild(el);
    return el;
  } catch {
    return null;
  }
}
function colorOverrideKey(oid, property, state, variant, scopeId) {
  return oid + "|" + property + "|" + state + "|" + (variant || "") + "|" + (scopeId || "");
}
var COLOR_OVERRIDE_CSS_PROP = {
  backgroundColor: "background-color",
  color: "color",
  borderColor: "border-color"
};
function selectedVariantSelectorSuffix(variant) {
  if (!variant) return null;
  if (variant === "aria-selected") return '[aria-selected="true"]';
  if (variant === "aria-pressed") return '[aria-pressed="true"]';
  if (variant === "aria-checked") return '[aria-checked="true"]';
  if (variant === "data-selected") return "[data-selected]";
  if (variant === "data-active") return "[data-active]";
  if (variant === "data-checked") return "[data-checked]";
  if (variant === "data-pressed") return "[data-pressed]";
  let match = /^aria-\[([A-Za-z0-9_-]+)=([A-Za-z0-9_-]+)\]$/.exec(variant);
  if (match) return "[aria-" + match[1] + '="' + match[2] + '"]';
  match = /^data-\[([A-Za-z0-9_-]+)=([A-Za-z0-9_-]+)\]$/.exec(variant);
  if (match) return "[data-" + match[1] + '="' + match[2] + '"]';
  match = /^data-\[([A-Za-z0-9_-]+)\]$/.exec(variant);
  if (match) return "[data-" + match[1] + "]";
  return null;
}
function colorOverrideSelector(oid, state, variant, scopeId) {
  const safeOid = oid.replace(/"/g, '"');
  const safeScope = scopeId ? scopeId.replace(/"/g, '"') : null;
  const base = safeScope ? "[" + COLOR_OVERRIDE_SCOPE_ATTR + '~="' + safeScope + '"]' : '[data-oid="' + safeOid + '"]';
  if (state === "base") return base;
  if (state === "hover") return base + base + ":hover";
  const suffix = selectedVariantSelectorSuffix(variant);
  return suffix ? base + base + suffix : null;
}
function colorOverrideScopeId(oid, instanceIndex) {
  return "mco-" + oid.replace(/[^A-Za-z0-9_-]/g, "_") + "-" + String(instanceIndex);
}
function addScopeToken(el, scopeId) {
  const current = el.getAttribute(COLOR_OVERRIDE_SCOPE_ATTR) || "";
  const parts = current.split(/\s+/).filter(Boolean);
  if (!parts.includes(scopeId)) {
    parts.push(scopeId);
    el.setAttribute(COLOR_OVERRIDE_SCOPE_ATTR, parts.join(" "));
  }
}
function removeScopeToken(el, scopeId) {
  const current = el.getAttribute(COLOR_OVERRIDE_SCOPE_ATTR) || "";
  const parts = current.split(/\s+/).filter(Boolean).filter((part) => part !== scopeId);
  if (parts.length > 0) el.setAttribute(COLOR_OVERRIDE_SCOPE_ATTR, parts.join(" "));
  else el.removeAttribute(COLOR_OVERRIDE_SCOPE_ATTR);
}
function ensureColorOverrideScope(scopeId, targets) {
  for (const el of targets) addScopeToken(el, scopeId);
}
function removeColorOverrideScope(scopeId) {
  try {
    const selector = "[" + COLOR_OVERRIDE_SCOPE_ATTR + '~="' + scopeId.replace(/"/g, '"') + '"]';
    const targets = Array.from(document.querySelectorAll(selector));
    for (const el of targets) removeScopeToken(el, scopeId);
  } catch {
  }
}
function colorOverrideScopeHasLiveRule(scopeId) {
  for (const key of colorOverrideState.keys()) {
    const parts = key.split("|");
    if ((parts[4] || "") === scopeId) return true;
  }
  return false;
}
function cleanupColorOverrideScopeIfUnused(scopeId) {
  if (!colorOverrideScopeHasLiveRule(scopeId)) removeColorOverrideScope(scopeId);
}
function flushColorOverrideSheet() {
  const sheetEl = ensureColorOverrideSheet();
  if (!sheetEl) return;
  const lines = [];
  for (const [key, hex] of colorOverrideState) {
    const parts = key.split("|");
    const oid = parts[0] || "";
    const prop = parts[1];
    const state = parts[2] || "base";
    const variant = parts[3] || null;
    const cssProp = COLOR_OVERRIDE_CSS_PROP[prop];
    if (!cssProp) continue;
    const scopeId = parts[4] || null;
    const selector = colorOverrideSelector(oid, state, variant, scopeId);
    if (!selector) continue;
    lines.push(selector + "{" + cssProp + ":" + hex + ";}");
  }
  sheetEl.textContent = lines.join("\n");
}
function getColorOverride(oid, property, state, variant, scopeId) {
  return colorOverrideState.get(colorOverrideKey(oid, property, state, variant, scopeId)) ?? null;
}
var PROP_OVERRIDE_STYLE_ID = "mercury-property-overrides";
var propertyOverrideState = /* @__PURE__ */ new Map();
function propertyOverrideKey(oid, scopeId) {
  return oid + "|" + (scopeId || "");
}
function propertyOverrideScopeId(oid, instanceIndex) {
  return "mpo-" + oid.replace(/[^A-Za-z0-9_-]/g, "_") + "-" + String(instanceIndex);
}
function ensurePropertyOverrideSheet() {
  try {
    const head = document.head;
    if (!head) return null;
    let el = document.getElementById(PROP_OVERRIDE_STYLE_ID);
    if (el && el.tagName === "STYLE") return el;
    el = document.createElement("style");
    el.id = PROP_OVERRIDE_STYLE_ID;
    if (head.firstChild) head.insertBefore(el, head.firstChild);
    else head.appendChild(el);
    return el;
  } catch {
    return null;
  }
}
function camelToCss(name) {
  return name.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
}
var ALLOWED_PROP_OVERRIDE_PROPS = /* @__PURE__ */ new Set([
  "fontSize",
  "lineHeight",
  "fontWeight",
  "fontStyle",
  "fontFamily",
  "textAlign",
  "borderWidth",
  "borderStyle",
  "borderRadius",
  "boxShadow",
  "opacity",
  "margin",
  "marginInline",
  "marginBlock",
  "padding",
  "paddingInline",
  "paddingBlock"
]);
var UNSAFE_CSS_VALUE_RE = /[{}<>;]/;
function isValidCssValue(val) {
  return !UNSAFE_CSS_VALUE_RE.test(val);
}
function loadMercuryFontsIfNeeded() {
  const id = "mercury-google-fonts";
  if (document.getElementById(id)) return;
  const href = "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;700&family=Cormorant+Garamond:wght@400;600;700&family=Archivo+Black&family=Oswald:wght@400;500;700&family=Pacifico&family=Permanent+Marker&family=Abril+Fatface&family=Anton&family=Lobster&family=Righteous&display=swap";
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = href;
  (document.head || document.documentElement).appendChild(link);
}
function setPropertyOverrides(oid, props, scopeId) {
  const prev = /* @__PURE__ */ new Map();
  const overrideKey = propertyOverrideKey(oid, scopeId);
  let oidMap = propertyOverrideState.get(overrideKey);
  if (!oidMap) {
    oidMap = /* @__PURE__ */ new Map();
    propertyOverrideState.set(overrideKey, oidMap);
  }
  for (const [key, val] of Object.entries(props)) {
    if (!ALLOWED_PROP_OVERRIDE_PROPS.has(key)) continue;
    if (key === "fontFamily" && val) loadMercuryFontsIfNeeded();
    prev.set(key, oidMap.get(key) ?? null);
    if (val === null || val === "") {
      oidMap.delete(key);
    } else if (isValidCssValue(val)) {
      oidMap.set(key, val);
    }
  }
  if (oidMap.size === 0) propertyOverrideState.delete(overrideKey);
  flushPropertyOverrideSheet();
  return prev;
}
function restorePropertyOverrides(oid, prev, scopeId) {
  const overrideKey = propertyOverrideKey(oid, scopeId);
  let oidMap = propertyOverrideState.get(overrideKey);
  if (!oidMap) {
    oidMap = /* @__PURE__ */ new Map();
    propertyOverrideState.set(overrideKey, oidMap);
  }
  for (const [key, val] of prev) {
    if (val === null) {
      oidMap.delete(key);
    } else {
      oidMap.set(key, val);
    }
  }
  if (oidMap.size === 0) propertyOverrideState.delete(overrideKey);
  flushPropertyOverrideSheet();
}
function cleanupPropertyOverrideScopeIfUnused(oid, scopeId) {
  if (!propertyOverrideState.has(propertyOverrideKey(oid, scopeId))) {
    removeColorOverrideScope(scopeId);
  }
}
function flushPropertyOverrideSheet() {
  const sheetEl = ensurePropertyOverrideSheet();
  if (!sheetEl) return;
  const lines = [];
  for (const [overrideKey, props] of propertyOverrideState) {
    if (props.size === 0) continue;
    const separatorIndex = overrideKey.lastIndexOf("|");
    const oid = overrideKey.slice(0, separatorIndex);
    const scopeId = overrideKey.slice(separatorIndex + 1) || null;
    const safeOid = oid.replace(/"/g, '"');
    const safeScope = scopeId ? scopeId.replace(/"/g, '"') : null;
    const selector = safeScope ? "[" + COLOR_OVERRIDE_SCOPE_ATTR + '~="' + safeScope + '"]' : '[data-oid="' + safeOid + '"]';
    const decls = [];
    for (const [key, val] of props) {
      decls.push(camelToCss(key) + ":" + val + " !important");
    }
    lines.push(selector + "{" + decls.join(";") + ";}");
  }
  sheetEl.textContent = lines.join("\n");
}
function setColorOverride(oid, property, hex, state, variant, scopeId) {
  const key = colorOverrideKey(oid, property, state, variant, scopeId);
  if (hex === null || hex === "") {
    colorOverrideState.delete(key);
  } else {
    colorOverrideState.set(key, hex);
  }
  flushColorOverrideSheet();
}
function directEditGoogleFontRequest(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const font = value;
  if (typeof font.family !== "string") return null;
  const familyName = font.family.trim().normalize("NFC");
  const validFamily = isDirectEditFontMetadataFamily;
  if (!validFamily(familyName)) return null;
  if (font.stylesheetHref !== void 0) {
    return typeof font.stylesheetHref === "string" && isAllowedFontStylesheetHref(font.stylesheetHref, true) ? { family: familyName, href: font.stylesheetHref } : null;
  }
  if (font.source === "adobe") return null;
  if (!Array.isArray(font.faces) || font.faces.length === 0 || font.faces.length > 40) return null;
  const validWeight = isDirectEditFontWeight;
  const rawFaces = font.faces;
  const validatedFaces = rawFaces.flatMap((rawFace) => {
    if (!rawFace || typeof rawFace !== "object" || Array.isArray(rawFace)) return [];
    const face = rawFace;
    if (face.style !== "normal" && face.style !== "italic" || typeof face.weight !== "number" || !validWeight(face.weight)) return [];
    return [[face.style + ":" + face.weight, {
      style: face.style,
      weight: face.weight
    }]];
  });
  if (validatedFaces.length !== rawFaces.length) return null;
  const faces = Array.from(new Map(validatedFaces).values()).sort((left, right) => left.style === right.style ? left.weight - right.weight : left.style === "normal" ? -1 : 1);
  if (faces.length > 20) return null;
  const family = encodeURIComponent(familyName).replace(/%20/g, "+").replace(
    /[!'()*]/g,
    (character) => "%" + character.charCodeAt(0).toString(16).toUpperCase()
  );
  const normalWeights = faces.filter((face) => face.style === "normal").map((face) => face.weight);
  const italicWeights = faces.filter((face) => face.style === "italic").map((face) => face.weight);
  const familyQuery = italicWeights.length === 0 ? family + ":wght@" + normalWeights.join(";") : family + ":ital,wght@" + [
    ...normalWeights.map((weight) => "0," + weight),
    ...italicWeights.map((weight) => "1," + weight)
  ].join(";");
  return {
    family: familyName,
    href: "https://fonts.googleapis.com/css2?family=" + familyQuery + "&display=swap"
  };
}
function applyMutation(mutationId, oid, op, value, instanceIndex) {
  if (op === "loadGoogleFont") {
    const font = directEditGoogleFontRequest(value);
    if (!font) return;
    const existing2 = Array.from(document.querySelectorAll("link[data-mercury-google-font]")).find((link2) => link2.dataset.mercuryGoogleFont === font.family);
    const link = existing2 ?? document.createElement("link");
    link.rel = "stylesheet";
    link.href = font.href;
    link.dataset.mercuryGoogleFont = font.family;
    if (!existing2) (document.head || document.documentElement).appendChild(link);
    return;
  }
  if (op === "reorderChild") {
    if (!value || typeof value !== "object" || Array.isArray(value)) return;
    const reorder = value;
    if (typeof reorder.parentOid !== "string") return;
    const hasInstanceOrder = reorder.fromIndex !== void 0 || reorder.beforeIndex !== void 0;
    if (hasInstanceOrder) {
      if (typeof reorder.fromIndex !== "number" || !Number.isInteger(reorder.fromIndex) || reorder.fromIndex < 0 || reorder.beforeIndex !== null && (typeof reorder.beforeIndex !== "number" || !Number.isInteger(reorder.beforeIndex) || reorder.beforeIndex < 0) || typeof reorder.siblingCount !== "number" || !Number.isInteger(reorder.siblingCount) || reorder.siblingCount < 2) return;
      const parents = findOidNodes(reorder.parentOid);
      if (parents.length !== 1) return;
      const parent2 = parents[0];
      if (!parent2) return;
      const siblings = Array.from(parent2.children).filter(
        (child) => child instanceof HTMLElement && child.hasAttribute("data-oid")
      );
      if (siblings.length !== reorder.siblingCount) return;
      const el2 = siblings[reorder.fromIndex];
      const anchor2 = reorder.beforeIndex === null ? null : siblings[reorder.beforeIndex];
      if (!el2 || anchor2 === void 0 || el2 === anchor2 || el2.getAttribute("data-oid") !== oid) return;
      const snapshot2 = { op: "reorderChild", el: el2, parent: parent2, prevNextSibling: el2.nextSibling };
      markMercuryMutationTargets([el2, parent2]);
      parent2.insertBefore(el2, anchor2);
      const existing3 = mutationLog.get(mutationId);
      if (existing3) mutationLog.set(mutationId, [...existing3, snapshot2]);
      else mutationLog.set(mutationId, [snapshot2]);
      positionSelectedOverlay();
      return;
    }
    if (reorder.beforeOid !== null && typeof reorder.beforeOid !== "string") return;
    const targets2 = findOidNodes(oid);
    if (targets2.length !== 1) return;
    const el = targets2[0];
    if (!el) return;
    const parent = el.parentElement;
    if (!parent || parent.getAttribute("data-oid") !== reorder.parentOid) return;
    const anchor = reorder.beforeOid === null ? null : Array.from(parent.children).find((child) => child.getAttribute("data-oid") === reorder.beforeOid) ?? null;
    if (reorder.beforeOid !== null && !(anchor instanceof HTMLElement)) return;
    const snapshot = { op: "reorderChild", el, parent, prevNextSibling: el.nextSibling };
    markMercuryMutationTargets([el, parent]);
    parent.insertBefore(el, anchor);
    const existing2 = mutationLog.get(mutationId);
    if (existing2) mutationLog.set(mutationId, [...existing2, snapshot]);
    else mutationLog.set(mutationId, [snapshot]);
    positionSelectedOverlay();
    return;
  }
  if (op === "removeElement") {
    const targets2 = findOidNodes(oid);
    const el = targets2[instanceIndex ?? 0];
    if (!el) return;
    const snapshot = {
      op: "removeElement",
      el,
      prevStyleAttr: el.getAttribute("style")
    };
    markMercuryMutationTargets([el]);
    el.style.setProperty("display", "none", "important");
    el.setAttribute(DELETED_MARK_ATTR, "true");
    const existing2 = mutationLog.get(mutationId);
    if (existing2) mutationLog.set(mutationId, [...existing2, snapshot]);
    else mutationLog.set(mutationId, [snapshot]);
    positionSelectedOverlay();
    return;
  }
  if (op === "setPropertyOverride") {
    if (!value || typeof value !== "object") return;
    const props = value;
    let scopeId = null;
    if (instanceIndex != null) {
      const allTargets2 = findOidNodes(oid);
      if (instanceIndex < 0 || instanceIndex >= allTargets2.length) return;
      const target = allTargets2[instanceIndex];
      if (!target) return;
      scopeId = propertyOverrideScopeId(oid, instanceIndex);
      ensureColorOverrideScope(scopeId, [target]);
    }
    const propertyTargets = instanceIndex == null ? findOidNodes(oid) : [findOidNodes(oid)[instanceIndex] ?? null];
    markMercuryMutationTargets(propertyTargets);
    if (Object.prototype.hasOwnProperty.call(props, "opacity")) {
      yieldInspectRevealSnapshotsToAuthoredEdits(propertyTargets);
    }
    const prevOverrides = setPropertyOverrides(oid, props, scopeId);
    const snap = { op: "setPropertyOverride", oid, scopeId, prevOverrides };
    const existing2 = mutationLog.get(mutationId);
    if (existing2) mutationLog.set(mutationId, [...existing2, snap]);
    else mutationLog.set(mutationId, [snap]);
    return;
  }
  if (op === "setColorOverride") {
    if (!value || typeof value !== "object") return;
    const v = value;
    const property = v.property === "backgroundColor" || v.property === "color" || v.property === "borderColor" ? v.property : null;
    if (!property) return;
    const state = v.state === "hover" || v.state === "selected" ? v.state : "base";
    const variant = typeof v.variant === "string" && v.variant.length > 0 ? v.variant : null;
    if (state === "selected" && !selectedVariantSelectorSuffix(variant)) return;
    let hex = null;
    if (typeof v.hex === "string" && v.hex.length > 0) {
      if (!/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(v.hex)) {
        return;
      }
      hex = v.hex;
    } else if (v.hex !== null && v.hex !== void 0 && v.hex !== "") {
      return;
    }
    let scopeId = null;
    if (instanceIndex != null) {
      const allTargets2 = findOidNodes(oid);
      if (instanceIndex < 0 || instanceIndex >= allTargets2.length) return;
      const target = allTargets2[instanceIndex];
      if (!target) return;
      scopeId = colorOverrideScopeId(oid, instanceIndex);
      ensureColorOverrideScope(scopeId, [target]);
    }
    markMercuryMutationTargets(
      instanceIndex == null ? findOidNodes(oid) : [findOidNodes(oid)[instanceIndex] ?? null]
    );
    const prevHex = getColorOverride(oid, property, state, variant, scopeId);
    setColorOverride(oid, property, hex, state, variant, scopeId);
    const snap = {
      op: "setColorOverride",
      oid,
      property,
      state,
      variant,
      scopeId,
      prevHex
    };
    const existing2 = mutationLog.get(mutationId);
    if (existing2) mutationLog.set(mutationId, [...existing2, snap]);
    else mutationLog.set(mutationId, [snap]);
    return;
  }
  const svgPreviewPayload = op === "replaceSvgMarkup" ? readSvgPreviewPayload(value) : null;
  if (op === "replaceSvgMarkup" && !svgPreviewPayload) return;
  const allTargets = findOidNodes(oid);
  if (allTargets.length === 0) return;
  const targets = instanceIndex == null ? allTargets : instanceIndex >= 0 && instanceIndex < allTargets.length ? [allTargets[instanceIndex]] : [];
  markMercuryMutationTargets(targets);
  if (op === "setClassName" || op === "setStyle") {
    yieldInspectRevealSnapshotsToAuthoredEdits(targets);
  }
  const snapshots = [];
  for (const el of targets) {
    if (op === "setTextSegment") {
      if (!value || typeof value !== "object" || Array.isArray(value)) continue;
      const segment = value;
      if (typeof segment.index !== "number" || !Number.isInteger(segment.index) || segment.index < 0 || typeof segment.domIndex !== "number" || !Number.isInteger(segment.domIndex) || segment.domIndex < 0 || typeof segment.expectedText !== "string" || typeof segment.value !== "string") continue;
      const textNode = el.childNodes[segment.domIndex];
      if (textNode?.nodeType !== 3) continue;
      const peeked = peekInlineTextHandoff(el);
      const segmentHandoff = inlineTextHandoffAnswers(peeked, segment.value, {
        index: segment.index,
        domIndex: segment.domIndex,
        expectedText: segment.expectedText
      }) ? peeked : null;
      const segmentAlreadyApplied = segmentHandoff !== null && textNode.nodeValue === segment.value;
      if (!segmentAlreadyApplied && textNode.nodeValue !== segment.expectedText) continue;
      if (segmentHandoff) consumeInlineTextHandoff(el);
      const segmentRecorder = textMutationSnapshot(el, segmentHandoff?.authoredTextValues);
      snapshots.push(segmentRecorder.snapshot);
      textNode.nodeValue = segment.value;
      segmentRecorder.seal();
    } else if (op === "setText") {
      const nextText = typeof value === "string" ? value : String(value ?? "");
      const peekedText = peekInlineTextHandoff(el);
      const textHandoff = inlineTextHandoffAnswers(peekedText, nextText, null) ? consumeInlineTextHandoff(el) : null;
      const textRecorder = textMutationSnapshot(el, textHandoff?.authoredTextValues);
      snapshots.push(textRecorder.snapshot);
      applyDirectTextEdit(el, nextText);
      textRecorder.seal();
    } else if (op === "setClassName") {
      const prev = el.getAttribute("class");
      snapshots.push({ op: "setClassName", el, prev });
      const next = typeof value === "string" ? value : "";
      if (next) el.setAttribute("class", next);
      else el.removeAttribute("class");
    } else if (op === "setStyle") {
      const existingPreview = mutationLog.get(mutationId)?.some(
        (snapshot) => snapshot.op === "setStyle" && snapshot.el === el
      );
      const resizeHandoff = consumeInspectStyleHandoff(el);
      const prevStyleAttr = resizeHandoff ? resizeHandoff.prevStyleAttr : el.getAttribute("style");
      if (!existingPreview) snapshots.push({ op: "setStyle", el, prevStyleAttr });
      if (value && typeof value === "object") {
        const styleObj = value;
        for (const key of Object.keys(styleObj)) {
          const v = styleObj[key];
          const isCustomOrHyphenated = key.startsWith("--") || key.includes("-");
          if (v === null || v === "" || v === void 0) {
            if (isCustomOrHyphenated) {
              el.style.removeProperty(key);
            } else {
              ;
              el.style[key] = "";
            }
          } else {
            const nextValue = String(v);
            if (isCustomOrHyphenated) {
              el.style.setProperty(key, nextValue);
            } else {
              ;
              el.style[key] = nextValue;
            }
          }
        }
      }
    } else if (op === "setSvgPrimaryFill") {
      if (el.tagName.toLowerCase() === "svg" && typeof value === "string" && /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(value)) {
        const paintTargets = [
          el,
          ...Array.from(el.querySelectorAll(
            "path, circle, ellipse, line, polygon, polyline, rect, text, use"
          ))
        ];
        for (const paintTarget of paintTargets) {
          snapshots.push({
            op: "setStyle",
            el: paintTarget,
            prevStyleAttr: paintTarget.getAttribute("style")
          });
          paintTarget.style.setProperty("fill", value, "important");
        }
      }
    } else if (op === "replaceSvgMarkup") {
      if (el.tagName.toLowerCase() !== "svg" || !svgPreviewPayload) continue;
      const existingPreview = mutationLog.get(mutationId)?.some(
        (snapshot2) => snapshot2.op === "replaceSvgMarkup" && snapshot2.el === el
      );
      const snapshot = applySvgPreview(mutationId, el, svgPreviewPayload);
      if (!existingPreview) snapshots.push(snapshot);
    } else if (op === "setAttribute") {
      if (value && typeof value === "object" && "name" in value && "value" in value && (value.name === "src" || value.name === "alt" || value.name === "aria-label" || value.name === "role" || value.name === "placeholder") && typeof value.value === "string") {
        snapshots.push({ op: "setAttribute", el, name: value.name, prev: el.getAttribute(value.name) });
        const resolved = value.name === "src" && value.value.startsWith("mercury-attachments/") ? appAbsolutePath("/" + value.value) : value.value;
        el.setAttribute(value.name, resolved);
      }
    }
  }
  const existing = mutationLog.get(mutationId);
  if (existing) {
    mutationLog.set(mutationId, [...existing, ...snapshots]);
  } else {
    mutationLog.set(mutationId, snapshots);
  }
}
function revertMutation(mutationId) {
  const snapshots = mutationLog.get(mutationId);
  if (!snapshots) return;
  const mutationTargets = [];
  for (const snapshot of snapshots) {
    if ("el" in snapshot) mutationTargets.push(snapshot.el);
    else mutationTargets.push(...findOidNodes(snapshot.oid));
  }
  markMercuryMutationTargets(mutationTargets);
  for (let i = snapshots.length - 1; i >= 0; i--) {
    const snap = snapshots[i];
    if (snap.op === "setPropertyOverride") {
      restorePropertyOverrides(snap.oid, snap.prevOverrides, snap.scopeId);
      if (snap.scopeId) cleanupPropertyOverrideScopeIfUnused(snap.oid, snap.scopeId);
      continue;
    }
    if (snap.op === "setColorOverride") {
      setColorOverride(snap.oid, snap.property, snap.prevHex, snap.state, snap.variant, snap.scopeId);
      if (snap.scopeId) cleanupColorOverrideScopeIfUnused(snap.scopeId);
      continue;
    }
    if (snap.op === "replaceSvgMarkup") {
      cleanupSvgPreview(snap);
      continue;
    }
    if (!snap.el.isConnected) continue;
    if (snap.op === "setText") {
      snap.restore();
    } else if (snap.op === "setClassName") {
      if (snap.prev === null) snap.el.removeAttribute("class");
      else snap.el.setAttribute("class", snap.prev);
    } else if (snap.op === "setStyle" || snap.op === "removeElement") {
      if (snap.op === "removeElement") snap.el.removeAttribute(DELETED_MARK_ATTR);
      if (snap.prevStyleAttr === null) snap.el.removeAttribute("style");
      else snap.el.setAttribute("style", snap.prevStyleAttr);
      if (snap.op === "removeElement") positionSelectedOverlay();
    } else if (snap.op === "setAttribute") {
      if (snap.prev === null) snap.el.removeAttribute(snap.name);
      else snap.el.setAttribute(snap.name, snap.prev);
    } else if (snap.op === "reorderChild") {
      snap.parent.insertBefore(snap.el, snap.prevNextSibling);
      positionSelectedOverlay();
    }
  }
  mutationLog.delete(mutationId);
}
function commitMutation(mutationId) {
  const snapshots = mutationLog.get(mutationId);
  if (snapshots) {
    const scopesToClean = /* @__PURE__ */ new Set();
    let clearedRemoval = false;
    for (const snap of snapshots) {
      if (snap.op === "setColorOverride" && snap.scopeId) {
        scopesToClean.add(snap.scopeId);
      } else if (snap.op === "setPropertyOverride" && snap.scopeId) {
        cleanupPropertyOverrideScopeIfUnused(snap.oid, snap.scopeId);
      } else if (snap.op === "removeElement" && snap.el.isConnected) {
        scheduleDeletedNodeRestore(snap.el, snap.prevStyleAttr);
        clearedRemoval = true;
      } else if (snap.op === "replaceSvgMarkup") {
        snap.committed = true;
        snap.handoffTimer = setTimeout(
          () => cleanupSvgPreview(snap),
          SVG_PREVIEW_HANDOFF_GRACE_MS
        );
      }
    }
    for (const scopeId of scopesToClean) {
      cleanupColorOverrideScopeIfUnused(scopeId);
    }
    if (clearedRemoval) positionSelectedOverlay();
  }
  mutationLog.delete(mutationId);
}
var bridgeCaptureImageConstructorUsers = 0;
var bridgeCaptureOriginalImageConstructor = null;
var bridgeCaptureImageConstructor = null;
function useBridgeFrameForNextImageDecodeContinuation(image) {
  const decode = image.decode;
  if (typeof decode !== "function") return;
  image.decode = function() {
    const decodeResult = decode.call(this);
    const originalThen = decodeResult.then.bind(decodeResult);
    decodeResult.then = ((onFulfilled, onRejected) => originalThen(
      typeof onFulfilled === "function" ? (value) => appAnimationFrameScheduler.runWithNativeRequestScope(
        () => onFulfilled(value)
      ) : onFulfilled,
      onRejected
    ));
    return decodeResult;
  };
}
async function withBridgeScheduledCaptureImages(operation) {
  if (bridgeCaptureImageConstructorUsers === 0) {
    const originalImageConstructor = window.Image;
    const captureImageConstructor = new Proxy(originalImageConstructor, {
      construct(target, args) {
        const image = Reflect.construct(target, args);
        useBridgeFrameForNextImageDecodeContinuation(image);
        return image;
      }
    });
    bridgeCaptureOriginalImageConstructor = originalImageConstructor;
    bridgeCaptureImageConstructor = captureImageConstructor;
    window.Image = captureImageConstructor;
  }
  bridgeCaptureImageConstructorUsers += 1;
  try {
    return await operation();
  } finally {
    bridgeCaptureImageConstructorUsers -= 1;
    if (bridgeCaptureImageConstructorUsers === 0) {
      if (bridgeCaptureImageConstructor !== null && bridgeCaptureOriginalImageConstructor !== null && window.Image === bridgeCaptureImageConstructor) {
        window.Image = bridgeCaptureOriginalImageConstructor;
      }
      bridgeCaptureImageConstructor = null;
      bridgeCaptureOriginalImageConstructor = null;
    }
  }
}
var THUMBNAIL_MIN_TEXT_LENGTH = 20;
var THUMBNAIL_DOM_QUIET_MS = 600;
var THUMBNAIL_REDRAW_DELAY_MS = 150;
var pendingThumbnailRequests = /* @__PURE__ */ new Map();
async function captureNodeToPng(captureTarget, viewportWidth, viewportHeight, options) {
  const scale = options?.scale ?? 0.5;
  const backgroundColor = options?.backgroundColor ?? "#ffffff";
  const svgDataUrl = await withBridgeScheduledCaptureImages(
    () => toSvg(captureTarget, {
      cacheBust: false,
      skipFonts: true,
      backgroundColor,
      width: viewportWidth,
      height: viewportHeight,
      style: options?.style
    })
  );
  const image = await new Promise((resolve, reject) => {
    const decodedImage = new Image();
    decodedImage.onload = () => {
      const resolveOnNativeFrame = () => {
        bridgeRequestAnimationFrame(() => resolve(decodedImage));
      };
      if (typeof decodedImage.decode === "function") {
        decodedImage.decode().then(resolveOnNativeFrame, reject);
      } else {
        resolveOnNativeFrame();
      }
    };
    decodedImage.onerror = reject;
    decodedImage.crossOrigin = "anonymous";
    decodedImage.decoding = "async";
    decodedImage.src = svgDataUrl;
  });
  const canvas = document.createElement("canvas");
  const raster = rasterDimensions(viewportWidth, viewportHeight, scale);
  canvas.width = raster.width;
  canvas.height = raster.height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create thumbnail canvas context.");
  const paint = () => {
    if (backgroundColor === "transparent") {
      context.clearRect(0, 0, canvas.width, canvas.height);
    } else {
      context.fillStyle = backgroundColor;
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
  };
  paint();
  await new Promise((resolve) => setTimeout(resolve, THUMBNAIL_REDRAW_DELAY_MS));
  paint();
  return options?.mimeType ? canvas.toDataURL(options.mimeType, BENTO_SNAPSHOT_JPEG_QUALITY) : canvas.toDataURL("image/png");
}
var FULL_PAGE_TILE_CSS_HEIGHT = 1024;
var MAX_FULL_PAGE_TILES = 64;
var CAPTURE_SETTLE_IMAGE_LIMIT = 200;
var CAPTURE_SETTLE_IMAGE_TIMEOUT_MS = 3e3;
var captureGeneration = 0;
function finitePositiveNumber(value) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : null;
}
function captureRouteSnapshot() {
  return appRelativePath(location.pathname) + location.search + location.hash;
}
function parseCaptureRequest(data) {
  const correlationId = typeof data.correlationId === "string" ? data.correlationId : null;
  const operationToken = typeof data.operationToken === "string" ? data.operationToken : null;
  const routeSnapshot = typeof data.routeSnapshot === "string" ? data.routeSnapshot : null;
  const routeScrollEpoch = data.routeScrollEpoch;
  const pixelRatio = finitePositiveNumber(data.pixelRatio);
  const maxRasterWidth = finitePositiveNumber(data.maxRasterWidth);
  const maxRasterHeight = finitePositiveNumber(data.maxRasterHeight);
  const maxRasterPixels = finitePositiveNumber(data.maxRasterPixels);
  if (!correlationId || !operationToken || !routeSnapshot || typeof routeScrollEpoch !== "number" || !Number.isSafeInteger(routeScrollEpoch) || routeScrollEpoch < 0 || pixelRatio == null || maxRasterWidth == null || maxRasterHeight == null || maxRasterPixels == null) {
    return null;
  }
  return {
    correlationId,
    operationToken,
    routeScrollEpoch,
    pixelRatio,
    maxRasterWidth: Math.min(MAX_CAPTURE_RASTER_EDGE, Math.floor(maxRasterWidth)),
    maxRasterHeight: Math.min(MAX_CAPTURE_RASTER_EDGE, Math.floor(maxRasterHeight)),
    maxRasterPixels: Math.min(MAX_CAPTURE_RASTER_PIXELS, Math.floor(maxRasterPixels))
  };
}
function parseCaptureRect(raw) {
  if (!raw || typeof raw !== "object") return null;
  const { left, top, width, height } = raw;
  if (typeof left !== "number" || !Number.isFinite(left)) return null;
  if (typeof top !== "number" || !Number.isFinite(top)) return null;
  const finiteWidth = finitePositiveNumber(width);
  const finiteHeight = finitePositiveNumber(height);
  if (finiteWidth == null || finiteHeight == null) return null;
  return { left, top, width: finiteWidth, height: finiteHeight };
}
function captureDimensions() {
  const root = document.documentElement;
  const body = document.body;
  const viewportWidth = Math.max(1, window.innerWidth || root?.clientWidth || 1);
  const viewportHeight = Math.max(1, window.innerHeight || root?.clientHeight || 1);
  return {
    viewportWidth,
    viewportHeight,
    documentWidth: Math.max(viewportWidth, root?.scrollWidth || 0, body?.scrollWidth || 0),
    documentHeight: Math.max(viewportHeight, root?.scrollHeight || 0, body?.scrollHeight || 0)
  };
}
function captureScale(width, height, requestedPixelRatio, maxWidth, maxHeight, maxPixels) {
  if (maxWidth < 1 || maxHeight < 1 || maxPixels < 1) return null;
  const scale = Math.min(
    requestedPixelRatio,
    maxWidth / width,
    maxHeight / height,
    Math.sqrt(maxPixels / (width * height))
  );
  return Number.isFinite(scale) && scale > 0 ? scale : null;
}
function rasterDimensions(width, height, scale) {
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale))
  };
}
function captureError(error) {
  const name = error?.name;
  if (name === "SecurityError") return "unsupported-external-resources";
  if (name === "IndexSizeError" || name === "RangeError") return "allocation-limit";
  return "capture-failed";
}
function captureFailure(type, error) {
  return { type, rasterWidth: 0, rasterHeight: 0, error };
}
function captureReply(request, payload, receiptRoute) {
  const route = captureRouteSnapshot();
  const scroll = annotationScrollPosition();
  const replyPayload = receiptRoute !== void 0 && receiptRoute !== route ? captureFailure(payload.type, "stale-epoch") : payload;
  postToParent({
    source: "mercury-bridge",
    correlationId: request.correlationId,
    operationToken: request.operationToken,
    route,
    routeScrollEpoch: request.routeScrollEpoch,
    // The same space as annotation-scroll: strokes are stored against it, and
    // the window offset would misplace them when the page scrolls an inner element.
    scrollX: scroll.x,
    scrollY: scroll.y,
    dpr: window.devicePixelRatio || 1,
    ...captureDimensions(),
    ...replyPayload
  });
}
function replyInvalidCaptureRequest(data, type) {
  const correlationId = typeof data.correlationId === "string" ? data.correlationId : null;
  const operationToken = typeof data.operationToken === "string" ? data.operationToken : null;
  if (!correlationId || !operationToken) return;
  const routeScrollEpoch = typeof data.routeScrollEpoch === "number" && Number.isSafeInteger(data.routeScrollEpoch) ? data.routeScrollEpoch : null;
  captureReply({ correlationId, operationToken, routeScrollEpoch }, captureFailure(type, "invalid-dimensions"));
}
function captureArea(left, top, width, height, scale, backgroundColor) {
  const dimensions = captureDimensions();
  return captureNodeToPng(document.body || document.documentElement, width, height, {
    scale,
    backgroundColor,
    style: {
      transform: "translate(" + -left + "px, " + -top + "px)",
      transformOrigin: "top left",
      width: dimensions.documentWidth + "px",
      height: dimensions.documentHeight + "px"
    }
  });
}
function loadCaptureImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("capture-image-load-failed"));
    image.src = dataUrl;
  });
}
function captureTiledFullDocument(dimensions, request, outputScale, output, backgroundColor, generation) {
  const tileHeight = Math.min(FULL_PAGE_TILE_CSS_HEIGHT, dimensions.documentHeight);
  if (Math.ceil(dimensions.documentHeight / tileHeight) > MAX_FULL_PAGE_TILES) {
    return Promise.reject(new RangeError("tile-limit"));
  }
  const startRoute = captureRouteSnapshot();
  const sourceScale = captureScale(
    dimensions.documentWidth,
    tileHeight,
    request.pixelRatio,
    request.maxRasterWidth,
    request.maxRasterHeight,
    request.maxRasterPixels
  );
  if (sourceScale == null) return Promise.reject(new RangeError("invalid-tile-bounds"));
  const canvas = document.createElement("canvas");
  canvas.width = output.width;
  canvas.height = output.height;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new RangeError("canvas-unavailable"));
  let chain = Promise.resolve();
  for (let top = 0; top < dimensions.documentHeight; top += tileHeight) {
    const height = Math.min(tileHeight, dimensions.documentHeight - top);
    chain = chain.then(() => {
      if (generation !== captureGeneration || captureRouteSnapshot() !== startRoute) {
        return Promise.reject(new Error("capture-superseded"));
      }
      return captureArea(0, top, dimensions.documentWidth, height, sourceScale, backgroundColor).then(
        (dataUrl) => loadCaptureImage(dataUrl).then((image) => {
          const destinationTop = Math.round(top * outputScale);
          const destinationHeight = Math.round((top + height) * outputScale) - destinationTop;
          if (destinationHeight > 0) {
            context.drawImage(image, 0, destinationTop, output.width, destinationHeight);
          }
        })
      );
    });
  }
  return chain.then(() => ({
    dataUrl: canvas.toDataURL("image/png"),
    width: output.width,
    height: output.height
  }));
}
function resolveCaptureBackgroundColor() {
  for (const element of [document.body, document.documentElement]) {
    if (!element) continue;
    const bg = getComputedStyle(element).backgroundColor;
    if (bg && bg !== "transparent" && bg !== "rgba(0, 0, 0, 0)") return bg;
  }
  return "#ffffff";
}
async function expandAndSettleForCapture() {
  try {
    const images = Array.from(document.images).slice(0, CAPTURE_SETTLE_IMAGE_LIMIT);
    const decodes = images.map((image) => {
      if (image.complete && image.naturalWidth > 0) return Promise.resolve();
      try {
        return image.decode().catch(() => void 0);
      } catch {
        return Promise.resolve();
      }
    });
    await Promise.race([
      Promise.allSettled([document.fonts?.ready, ...decodes]),
      new Promise((resolve) => setTimeout(resolve, CAPTURE_SETTLE_IMAGE_TIMEOUT_MS))
    ]);
  } catch {
  }
}
function captureFullDocument(request, generation) {
  const dimensions = captureDimensions();
  const outputScale = captureScale(
    dimensions.documentWidth,
    dimensions.documentHeight,
    request.pixelRatio,
    request.maxRasterWidth,
    request.maxRasterHeight,
    request.maxRasterPixels
  );
  if (outputScale == null) return Promise.reject(new RangeError("invalid-raster-bounds"));
  const output = rasterDimensions(dimensions.documentWidth, dimensions.documentHeight, outputScale);
  const backgroundColor = resolveCaptureBackgroundColor();
  return captureArea(0, 0, dimensions.documentWidth, dimensions.documentHeight, outputScale, backgroundColor).then((dataUrl) => ({ dataUrl, width: output.width, height: output.height })).catch((error) => {
    if (generation !== captureGeneration) return Promise.reject(new Error("capture-superseded"));
    if (captureError(error) === "unsupported-external-resources") return Promise.reject(error);
    return captureTiledFullDocument(dimensions, request, outputScale, output, backgroundColor, generation);
  });
}
function handleCaptureRegion(data) {
  const type = "capture-region-result";
  const request = parseCaptureRequest(data);
  const rect = parseCaptureRect(data.rect);
  if (!request || !rect) {
    replyInvalidCaptureRequest(data, type);
    return;
  }
  captureGeneration += 1;
  const receiptRoute = captureRouteSnapshot();
  if (typeof toSvg !== "function") {
    captureReply(request, captureFailure(type, "bridge-unavailable"), receiptRoute);
    return;
  }
  if (annotationScrollPosition().container === "element") {
    captureReply(request, captureFailure(type, "capture-failed"), receiptRoute);
    return;
  }
  const scale = captureScale(
    rect.width,
    rect.height,
    request.pixelRatio,
    request.maxRasterWidth,
    request.maxRasterHeight,
    request.maxRasterPixels
  );
  if (scale == null) {
    captureReply(request, captureFailure(type, "allocation-limit"), receiptRoute);
    return;
  }
  const raster = rasterDimensions(rect.width, rect.height, scale);
  captureArea(rect.left, rect.top, rect.width, rect.height, scale, "transparent").then((dataUrl) => {
    captureReply(request, { type, rasterWidth: raster.width, rasterHeight: raster.height, dataUrl }, receiptRoute);
  }).catch((error) => {
    captureReply(request, captureFailure(type, captureError(error)), receiptRoute);
  });
}
function handleCaptureFullPage(data) {
  const type = "capture-full-page-result";
  const request = parseCaptureRequest(data);
  if (!request) {
    replyInvalidCaptureRequest(data, type);
    return;
  }
  const generation = captureGeneration += 1;
  const receiptRoute = captureRouteSnapshot();
  if (typeof toSvg !== "function") {
    captureReply(request, captureFailure(type, "bridge-unavailable"), receiptRoute);
    return;
  }
  expandAndSettleForCapture().then(() => captureFullDocument(request, generation)).then((result) => {
    captureReply(request, {
      type,
      rasterWidth: result.width,
      rasterHeight: result.height,
      dataUrl: result.dataUrl
    }, receiptRoute);
  }).catch((error) => {
    captureReply(request, captureFailure(type, captureError(error)), receiptRoute);
  });
}
function isInThumbnailViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.width > 1 && rect.height > 1 && rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth;
}
function hasThumbnailContent() {
  const body = document.body;
  if (!body) return false;
  if ((body.innerText || "").trim().length >= THUMBNAIL_MIN_TEXT_LENGTH) return true;
  return Array.from(body.querySelectorAll("img, canvas, video")).some(
    (el) => !el.closest("[data-mercury-overlay]") && isInThumbnailViewport(el)
  );
}
function thumbnailImagesComplete() {
  return Array.from(document.images).every((img) => img.complete || !isInThumbnailViewport(img));
}
function readStyleDeclaration(styleAttr, property) {
  if (!styleAttr) return null;
  const parts = styleAttr.split(";");
  for (let i = 0; i < parts.length; i++) {
    const colon = parts[i].indexOf(":");
    if (colon < 0) continue;
    if (parts[i].slice(0, colon).trim().toLowerCase() !== property) continue;
    const value = parts[i].slice(colon + 1).replace("!important", "").trim();
    if (value.length > 0) return value;
  }
  return null;
}
function hideHoverOnLeave() {
  hideOverlay();
  setCommentPointerEngaged(false);
}
var mobilePreviewHost = false;
var rootTouchActionBeforePin = null;
function setMobilePreviewNavigation() {
  mobilePreviewHost = true;
  if (rootTouchActionBeforePin !== null) {
    document.documentElement.style.touchAction = rootTouchActionBeforePin;
    rootTouchActionBeforePin = null;
  }
}
function onBridgeMessage(e) {
  if (e.source !== window.parent) return;
  if (!isTrustedAppParentOrigin(e.origin)) return;
  if (trustedParentOrigin != null && e.origin !== trustedParentOrigin) return;
  const data = e.data;
  if (!data || typeof data !== "object") return;
  if (data.source !== "mercury") return;
  const setRoutePath = data.type === "set-route" ? data.path == null ? null : typeof data.path === "string" && data.path.startsWith("/") ? data.path : void 0 : void 0;
  if (trustedParentOrigin == null) {
    trustedParentOrigin = e.origin;
    if (setRoutePath && data.reportPages === false) {
      routinePagesListSuppressed = true;
    }
    if (window.parent !== window && data.type !== "set-mobile-preview-navigation" && data.type !== "mobile-preview-scroll-by") {
      rootTouchActionBeforePin = document.documentElement.style.touchAction;
      document.documentElement.style.touchAction = "pan-x pan-y";
    }
    postHmrRevisionSnapshot();
    publishPageStateAfterParentPin?.();
  }
  if (data.type === "set-mobile-preview-navigation") {
    setMobilePreviewNavigation();
    return;
  }
  if (data.type === "mobile-preview-scroll-by") {
    if (mobilePreviewHost && typeof data.deltaY === "number" && Number.isFinite(data.deltaY)) scrollMobilePreview(data, data.deltaY);
    return;
  }
  if (data.type === "canvas-wheel-scroll") {
    relayCanvasWheel(data);
    return;
  }
  if (data.type === "annotation-scroll-to") {
    scrollToAnnotation(data);
    return;
  }
  if (data.type === "set-layers-shortcut") {
    layersShortcutEnabled = data.enabled === true;
    return;
  }
  if (data.type === "set-draw-mode") {
    setDrawAnnotationMode(data.enabled === true, data.cursor);
    return;
  }
  if (data.type === "capture-region") {
    handleCaptureRegion(data);
    return;
  }
  if (data.type === "capture-full-page") {
    handleCaptureFullPage(data);
    return;
  }
  if (data.type === "set-inspect-mode") {
    const demoMotionChanged = demoKeepAnimationsRunning !== (data.keepAnimationsRunning === true);
    demoKeepAnimationsRunning = data.keepAnimationsRunning === true;
    inspectMoveEnabled = Boolean(data.moveEnabled);
    inspectResizeEnabled = Boolean(data.resizeEnabled);
    inlineTextEditEnabled = Boolean(data.inlineTextEditEnabled);
    if (!inspectMoveEnabled) cancelInspectMove();
    if (!inspectResizeEnabled) cancelInspectResize();
    if (!inlineTextEditEnabled) finishInlineTextEdit(true);
    syncInspectResizeHandles();
    const controlsChanged = dynamicControlsEnabled !== (data.dynamicControlsEnabled === true);
    dynamicControlsEnabled = data.dynamicControlsEnabled === true;
    if (controlsChanged) {
      syncDynamicFeatureObserver();
      resumeAllAnimations();
      lastDynamicFeatures = "";
      if (dynamicControlsEnabled) publishDynamicFeatures(true);
      else post({ source: "mercury-bridge", type: "dynamic-features", features: [] });
    }
    setInspectMode(
      Boolean(data.enabled),
      data.cursorMode === "comment" || data.commentMode === true,
      data.freezeAnimations === true,
      data.testInteraction === true
    );
    if (controlsChanged || demoMotionChanged) syncAnimationPauseState();
    positionSelectedOverlay();
    return;
  }
  if (data.type === "unfreeze-inspect") {
    unfreezeInspectInteraction();
    return;
  }
  if (data.type === "move-inspect-selection") {
    const direction = data.direction;
    if (direction !== "next-sibling" && direction !== "previous-sibling" && direction !== "parent" && direction !== "first-child") return;
    const oid = typeof data.oid === "string" && data.oid ? data.oid : null;
    if (!oid) return;
    let fallbackAnchor = null;
    if (!selectedTarget || selectedTarget.isConnected === false) {
      fallbackAnchor = findOidInstance(oid, data.instanceIndex);
    }
    moveInspectSelection(direction, fallbackAnchor);
    return;
  }
  if (data.type === "select-inspect-edge") {
    if (data.edge !== "first" && data.edge !== "last") return;
    const direction = data.direction === "next-sibling" || data.direction === "previous-sibling" ? data.direction : void 0;
    selectInspectTraversalEdge(data.edge, direction);
    return;
  }
  if (data.type === "scroll-to-comment") {
    if (typeof data.oid !== "string" || !data.oid) return;
    const instanceLocator = parseInstanceLocator(data.instanceLocator);
    if (!instanceLocator) return;
    const target = {
      oid: data.oid,
      instanceLocator
    };
    const el = findCommentAnchorElement(target);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
    return;
  }
  if (data.type === "highlight-comment-target") {
    if (data.enabled !== true) {
      clearCommentTargetHighlight();
      return;
    }
    if (typeof data.oid !== "string" || !data.oid) return;
    const instanceLocator = parseInstanceLocator(data.instanceLocator);
    if (!instanceLocator) return;
    setCommentTargetHighlight({
      oid: data.oid,
      instanceLocator
    });
    return;
  }
  if (data.type === "set-comment-anchors") {
    const rawTargets = Array.isArray(data.targets) ? data.targets : [];
    const parsedTargets = [];
    for (const raw of rawTargets) {
      if (!raw || typeof raw !== "object") continue;
      const oid = typeof raw.oid === "string" && raw.oid.length > 0 ? raw.oid : null;
      if (!oid) continue;
      const instanceLocator = parseInstanceLocator(raw.instanceLocator);
      if (!instanceLocator) continue;
      parsedTargets.push({ oid, instanceLocator });
    }
    trackedCommentTargets = parsedTargets;
    commentAnchorMode = data.mode === "closed-views" ? "closed-views" : "live";
    lastPublishedAnchors = "";
    syncCommentAnchorObserver();
    publishCommentAnchors();
    return;
  }
  if (data.type === "restore-selected-elements") {
    if (!inspectEnabled) return;
    const rawSelections = Array.isArray(data.selections) ? data.selections : [];
    const selections = [];
    for (const raw of rawSelections) {
      if (!raw || typeof raw !== "object") continue;
      const oid = typeof raw.oid === "string" ? raw.oid : null;
      if (!oid) continue;
      const instanceIndex = typeof raw.instanceIndex === "number" && Number.isInteger(raw.instanceIndex) && raw.instanceIndex >= 0 ? raw.instanceIndex : null;
      selections.push({ oid, instanceIndex });
    }
    restoreSelectedTargets(selections);
    return;
  }
  if (data.type === "request-dynamic-features") {
    publishDynamicFeatures(true);
    return;
  }
  if (data.type === "select-dynamic-feature") {
    if (!dynamicControlsEnabled) return;
    if (typeof data.oid !== "string") return;
    const targets = findOidNodes(data.oid);
    if (targets.length !== 1 || !dynamicRegistration(targets[0])) {
      publishDynamicFeatures(true);
      return;
    }
    setInspectMode(true);
    selectInspectTarget(targets[0], false);
    scrollInspectTargetIntoView(targets[0]);
    return;
  }
  if (data.type === "set-editor-lens") {
    const kind = data.kind === "peek" || data.kind === "lock" ? data.kind : null;
    const oid = typeof data.oid === "string" && data.oid.length <= 128 ? data.oid : null;
    const instanceIndex = typeof data.instanceIndex === "number" && Number.isInteger(data.instanceIndex) && data.instanceIndex >= 0 ? data.instanceIndex : 0;
    if (!kind || !oid || typeof data.active !== "boolean") return;
    setEditorLensTarget(kind, oid, instanceIndex, data.active, findOidNodes, inspectEnabled && cursorMode === "inspect");
    invalidateHitTestSpatialCache();
    if (data.kind === "peek" && data.active && selectedOverlayEntries.some((entry) => isElementInPeekHiddenSubtree(entry.target))) {
      setSelectedTarget(null);
      post({ source: "mercury-bridge", type: "selection-cleared" });
    }
    publishBentoScene();
    return;
  }
  if (data.type === "reset-editor-lens") {
    resetEditorLensState(findOidNodes);
    if (inspectEnabled && cursorMode === "inspect") {
      syncEditorLensTargets(findOidNodes, true);
    }
    invalidateHitTestSpatialCache();
    publishBentoScene();
    return;
  }
  if (data.type === "request-bento-scene") {
    publishBentoScene();
    return;
  }
  if (data.type === "request-bento-snapshot") {
    publishBentoSnapshot();
    return;
  }
  if (data.type === "highlight-bento-children") {
    const oid = typeof data.oid === "string" && data.oid.length <= 128 ? data.oid : null;
    const instanceIndex = typeof data.instanceIndex === "number" && Number.isInteger(data.instanceIndex) && data.instanceIndex >= 0 ? data.instanceIndex : 0;
    if (!oid) {
      clearBentoChildOutlines();
    } else {
      activeBentoHighlightContainer = { oid, instanceIndex };
      syncBentoAndScopeOverlays();
    }
    return;
  }
  if (data.type === "hover-layer") {
    if (!inspectEnabled) return;
    const oid = typeof data.oid === "string" && data.oid.length <= 128 ? data.oid : null;
    const instanceIndex = typeof data.instanceIndex === "number" && Number.isInteger(data.instanceIndex) && data.instanceIndex >= 0 ? data.instanceIndex : 0;
    const target = oid ? findOidNodes(oid)[instanceIndex] : void 0;
    if (!target) {
      hideOverlay();
      return;
    }
    lastHoverTarget = target;
    positionOverlay(target);
    hoverLayerCount = 0;
    syncHoverLayerPill();
    return;
  }
  if (data.type === "set-edit-scope-preview") {
    const oid = typeof data.oid === "string" && data.oid.length <= 128 ? data.oid : null;
    if (!oid || data.scope !== "all") {
      clearSiblingScopeRings();
    } else {
      activeSiblingScopeOid = oid;
      syncBentoAndScopeOverlays();
    }
    return;
  }
  if (data.type === "toggle-interactive-view") {
    if (typeof data.viewId !== "string" || !data.viewId || data.viewId.length > 256) return;
    activateInteractiveViewById(data.viewId);
    return;
  }
  if (data.type === "select-layer" || data.type === "refresh-selected-props") {
    if (!inspectEnabled) return;
    const oid = typeof data.oid === "string" ? data.oid : null;
    if (!oid) return;
    const instanceIndex = typeof data.instanceIndex === "number" && Number.isInteger(data.instanceIndex) && data.instanceIndex >= 0 ? data.instanceIndex : 0;
    if (data.type === "refresh-selected-props") {
      if (typeof data.requestId !== "string") return;
      trackSelectedReplacements(selectedMutationObs?.takeRecords() ?? []);
      positionSelectedOverlay();
      const entry = selectedOverlayEntries.length === 1 ? selectedOverlayEntries[0] : null;
      if (!entry || !entry.target.isConnected) return;
      const matchesEntry = UNTAGGED_TARGET_ID_RE.test(oid) ? entry.target === findOidInstance(oid, instanceIndex) : entry.oid === oid && entry.instanceIndex === instanceIndex;
      if (!matchesEntry) return;
      const props = domEvidenceManager.capture(entry.target);
      if (props.instanceIndex !== instanceIndex) return;
      post({ source: "mercury-bridge", type: "selected-props-refreshed", requestId: data.requestId, oid, props });
      return;
    }
    const target = findOidInstance(oid, instanceIndex);
    if (target) {
      selectInspectTarget(target, false);
      scrollInspectTargetIntoView(target);
    }
    return;
  }
  if (data.type === "select-at-point") {
    if (!inspectEnabled) return;
    const point = resolveInspectPointFromFractions(data.fractionX, data.fractionY);
    if (!point) return;
    if (!isInspectPointRouteRendered(data.routePath)) return;
    const elementAtPoint = document.elementFromPoint(point.x, point.y);
    const resolved = resolveHitStackAtPoint(point.x, point.y, "inspect", { startTarget: elementAtPoint });
    const target = resolved.primaryTarget;
    if (target) {
      recordTargetHitStackCount(target, resolved.hitStack);
      selectInspectTarget(target, false, void 0, target, void 0, true);
    }
    return;
  }
  if (data.type === "preview-at-point") {
    if (inspectEnabled) return;
    if (!isInspectPointRouteRendered(data.routePath)) {
      hideOverlay();
      return;
    }
    const point = resolveInspectPointFromFractions(data.fractionX, data.fractionY);
    if (!point) {
      hideOverlay();
      return;
    }
    const elementAtPoint = document.elementFromPoint(point.x, point.y);
    const resolved = resolveHitStackAtPoint(point.x, point.y, "inspect", { startTarget: elementAtPoint });
    const target = resolved.primaryTarget;
    if (!target) {
      hideOverlay();
      return;
    }
    if (updatePointerHover(target, countOverlappingLayers(target, resolved.hitStack))) {
      positionOverlay(target);
      syncHoverLayerPill();
    }
    return;
  }
  if (data.type === "begin-inline-text-edit") {
    if (!inspectEnabled || !inlineTextEditEnabled || cursorMode !== "inspect") return;
    const oid = typeof data.oid === "string" ? data.oid : null;
    if (!oid) return;
    const target = findOidInstance(oid, data.instanceIndex);
    if (!target || !isSafeInlineTextTarget(target)) return;
    selectInspectTarget(target, false);
    scrollInspectTargetIntoView(target);
    startInlineTextEdit(target);
    return;
  }
  if (data.type === "set-route") {
    updatePageMeasureViewportBaseline(data.baselineWidth, data.baselineHeight);
    if (setRoutePath === void 0) return;
    const wasPagesListSuppressed = routinePagesListSuppressed;
    routinePagesListSuppressed = setRoutePath !== null && data.reportPages === false;
    if (setRoutePath === null) {
      const expandedRouteActive2 = document.documentElement.getAttribute("data-mercury-expanded-route") === "true";
      const restoreAbsolutePath = appAbsolutePath(routePathBeforePin);
      const routePinActive = pinnedRoutePath !== null || expandedRouteActive2;
      const routeWillChange2 = routePinActive && location.pathname !== restoreAbsolutePath;
      const needsRenderWindow2 = routeUpdateNeedsRenderWindow(
        false,
        routeWillChange2,
        expandedRouteActive2
      );
      setExpandedViewportBaseline(false);
      pinnedRoutePath = null;
      try {
        if (needsRenderWindow2) {
          beginInspectRenderPrime();
          syncAnimationPauseState();
        }
        if (routeWillChange2) {
          runMercuryRouteChange(() => {
            nativePushState({}, "", restoreAbsolutePath);
            window.dispatchEvent(new PopStateEvent("popstate"));
          });
        }
        if (wasPagesListSuppressed) schedulePagesListScan?.();
        scheduleSettledPageSizePublish();
      } catch {
      }
      return;
    }
    if (wasPagesListSuppressed && !routinePagesListSuppressed) schedulePagesListScan?.();
    const path = setRoutePath;
    const normalizedPath = normalizePagePath(path);
    const shouldPinRoute = data.pin !== false;
    if (shouldPinRoute && pinnedRoutePath === null) routePathBeforePin = normalizePagePath(location.pathname);
    pinnedRoutePath = shouldPinRoute ? normalizedPath : null;
    const absolutePath = appAbsolutePath(normalizedPath);
    const routeWillChange = location.pathname !== absolutePath;
    const expandedRouteActive = document.documentElement.getAttribute("data-mercury-expanded-route") === "true";
    const needsRenderWindow = routeUpdateNeedsRenderWindow(
      shouldPinRoute,
      routeWillChange,
      expandedRouteActive
    );
    const settleGeneration = shouldPinRoute && needsRenderWindow ? beginViewportAnimationSettle() : null;
    setExpandedViewportBaseline(shouldPinRoute);
    if (needsRenderWindow) {
      beginInspectRenderPrime();
      syncAnimationPauseState();
    }
    if (settleGeneration !== null) {
      scheduleViewportAnimationFreeze(settleGeneration);
    }
    if (!routeWillChange) {
      scheduleSettledPageSizePublish();
      return;
    }
    try {
      runMercuryRouteChange(() => {
        nativePushState({}, "", absolutePath);
        window.dispatchEvent(new PopStateEvent("popstate"));
      });
      scheduleSettledPageSizePublish();
    } catch {
      cancelViewportAnimationSettleUnlessInspectOwned();
      syncAnimationPauseState();
    }
    return;
  }
  if (data.type === "request-pages-list") {
    if (typeof data.requestId === "string" && data.requestId !== "" && data.requestId.length <= REQUEST_ID_MAX_LENGTH) {
      answerPagesListRequest?.(data.requestId);
    }
    return;
  }
  if (data.type === "set-page-size-freeze") {
    const enabled = data.enabled === true;
    if (pageSizeHostFrozen === enabled) return;
    pageSizeHostFrozen = enabled;
    if (enabled) {
      cancelScheduledPageSizePublishes();
      return;
    }
    if (pageSizeHmrFrozen) return;
    const path = normalizePagePath(pinnedRoutePath ?? location.pathname ?? "/");
    pageMeasureSettleStates.delete(path);
    scheduleSettledPageSizePublish();
    return;
  }
  if (data.type === "observe-edit-targets") {
    const correlationId = typeof data.correlationId === "string" ? data.correlationId : null;
    const rawChecks = Array.isArray(data.checks) ? data.checks.slice(0, 64) : [];
    if (!correlationId) return;
    const viewport = { width: window.innerWidth, height: window.innerHeight };
    const routePath = location.pathname + location.search + location.hash;
    const observations = rawChecks.flatMap((raw) => {
      if (!raw || typeof raw !== "object") return [];
      const check = raw;
      const key = typeof check.key === "string" ? check.key : null;
      const oid = typeof check.oid === "string" ? check.oid : null;
      const kind = check.kind;
      const property = typeof check.property === "string" && check.property.length <= 64 && /^(?:[a-zA-Z][a-zA-Z0-9-]*|--[a-zA-Z][a-zA-Z0-9_-]*)$/.test(check.property) ? check.property : null;
      const instanceIndex = typeof check.instanceIndex === "number" && Number.isInteger(check.instanceIndex) && check.instanceIndex >= 0 ? check.instanceIndex : 0;
      const textSegmentIndex = typeof check.textSegmentIndex === "number" && Number.isInteger(check.textSegmentIndex) && check.textSegmentIndex >= 0 ? check.textSegmentIndex : null;
      const includeOptimisticallyDeleted = check.includeOptimisticallyDeleted === true;
      if (!key || !oid || kind !== "css" && kind !== "inlineStyle" && kind !== "text" && kind !== "attribute" && kind !== "className") return [];
      const element = findOidNodes(oid, includeOptimisticallyDeleted)[instanceIndex];
      if (!element) return [{ key, found: false, value: null, viewport, routePath }];
      let value = null;
      if (kind === "css" && property) {
        const cssProperty = property.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
        value = getComputedStyle(element).getPropertyValue(cssProperty).trim();
      } else if (kind === "inlineStyle" && property) {
        const cssProperty = property.startsWith("--") ? property : property.replace(/[A-Z]/g, (letter) => "-" + letter.toLowerCase());
        value = element.style.getPropertyValue(cssProperty).trim();
      } else if (kind === "text") {
        if (textSegmentIndex != null) {
          const directSegments = [];
          for (let i = 0; i < element.childNodes.length; i++) {
            const child = element.childNodes[i];
            if (child.nodeType === 3 && (child.nodeValue ?? "").trim().length > 0) {
              directSegments.push(child);
            }
          }
          value = directSegments[textSegmentIndex]?.nodeValue ?? null;
        } else {
          let directText = "";
          for (let i = 0; i < element.childNodes.length; i++) {
            const child = element.childNodes[i];
            if (child.nodeType === 3) directText += child.nodeValue ?? "";
          }
          value = directText;
        }
      } else if (kind === "attribute" && property) {
        value = element.getAttribute(property);
      } else if (kind === "className") {
        value = element.getAttribute("class");
      }
      return [{ key, found: true, value, viewport, routePath }];
    });
    post({ source: "mercury-bridge", type: "edit-targets-observed", correlationId, observations });
    return;
  }
  if (data.type === "mutate-dom") {
    const mutationId = typeof data.mutationId === "string" ? data.mutationId : null;
    const oid = typeof data.oid === "string" ? data.oid : null;
    const op = data.op === "setText" || data.op === "setTextSegment" || data.op === "setClassName" || data.op === "setStyle" || data.op === "setAttribute" || data.op === "setSvgPrimaryFill" || data.op === "replaceSvgMarkup" || data.op === "reorderChild" || data.op === "setColorOverride" || data.op === "setPropertyOverride" || data.op === "loadGoogleFont" || data.op === "removeElement" ? data.op : null;
    if (!mutationId || !oid || !op) return;
    const instanceIndex = typeof data.instanceIndex === "number" && Number.isInteger(data.instanceIndex) && data.instanceIndex >= 0 ? data.instanceIndex : null;
    applyMutation(mutationId, oid, op, data.value, instanceIndex);
    if (dynamicControlsEnabled && selectedTarget?.getAttribute("data-oid") === oid) queueSelectedPropsRefresh();
    return;
  }
  if (data.type === "revert-dom") {
    const mutationId = typeof data.mutationId === "string" ? data.mutationId : null;
    if (!mutationId) return;
    revertMutation(mutationId);
    if (dynamicControlsEnabled) queueSelectedPropsRefresh();
    return;
  }
  if (data.type === "commit-dom") {
    const mutationId = typeof data.mutationId === "string" ? data.mutationId : null;
    if (!mutationId) return;
    commitMutation(mutationId);
    return;
  }
  if (data.type === "cancel-thumbnail") {
    const request = typeof data.correlationId === "string" ? pendingThumbnailRequests.get(data.correlationId) : void 0;
    if (request) request.cancelled = true;
    return;
  }
  if (data.type === "capture-thumbnail") {
    const correlationId = typeof data.correlationId === "string" ? data.correlationId : null;
    if (!correlationId) return;
    const reply = (payload) => {
      postToParent({ source: "mercury-bridge", type: "thumbnail-captured", correlationId, ...payload });
    };
    if (typeof toSvg !== "function") {
      reply({ error: "no-html-to-image" });
      return;
    }
    const request = { cancelled: false };
    pendingThumbnailRequests.set(correlationId, request);
    const waitForRender = (cb) => {
      let captured = false;
      let started = false;
      let quietObserver = null;
      const finish = () => {
        captured = true;
        pendingThumbnailRequests.delete(correlationId);
        quietObserver?.disconnect();
        quietObserver = null;
      };
      const dropIfCancelled = () => {
        if (!request.cancelled) return false;
        finish();
        return true;
      };
      const fire = () => {
        if (captured || dropIfCancelled()) return;
        finish();
        cb();
      };
      const startPoll = () => {
        if (started) return;
        started = true;
        const t0 = Date.now();
        let lastMutationAt = 0;
        const observeQuietWindow = () => {
          lastMutationAt = Date.now();
          try {
            quietObserver = new MutationObserver((records) => {
              const appChanged = records.some((record) => {
                const el = record.target instanceof Element ? record.target : record.target.parentElement;
                return !el?.closest("[data-mercury-overlay]");
              });
              if (appChanged) lastMutationAt = Date.now();
            });
            quietObserver.observe(document.body || document.documentElement, {
              childList: true,
              subtree: true,
              characterData: true
            });
          } catch {
            quietObserver = null;
          }
        };
        const tick = () => {
          if (captured || dropIfCancelled()) return;
          if (Date.now() - lastMutationAt >= THUMBNAIL_DOM_QUIET_MS && hasThumbnailContent() && thumbnailImagesComplete()) {
            quietObserver?.disconnect();
            bridgeRequestAnimationFrame(() => setTimeout(fire, 250));
            return;
          }
          if (Date.now() - t0 > 6e3) {
            fire();
            return;
          }
          setTimeout(tick, 400);
        };
        bridgeRequestAnimationFrame(() => bridgeRequestAnimationFrame(() => {
          if (captured || dropIfCancelled()) return;
          observeQuietWindow();
          tick();
        }));
      };
      if (document.readyState === "complete") {
        startPoll();
      } else {
        window.addEventListener("load", startPoll, { once: true });
        setTimeout(startPoll, 4e3);
      }
    };
    const captureTarget = document.body || document.documentElement;
    waitForRender(() => {
      const viewportWidth = Math.max(
        1,
        window.innerWidth || window.visualViewport?.width || document.documentElement.clientWidth || captureTarget.clientWidth || 1280
      );
      const viewportHeight = Math.max(
        1,
        window.innerHeight || window.visualViewport?.height || document.documentElement.clientHeight || captureTarget.clientHeight || 720
      );
      captureNodeToPng(captureTarget, viewportWidth, viewportHeight).then((dataUrl) => {
        reply({ dataUrl });
      }).catch((err) => {
        const name = err?.name ?? "";
        reply({ error: name === "SecurityError" ? "tainted" : "failed" });
      });
    });
    return;
  }
}
function canScrollFurther(position, max, reversed, delta) {
  const low = reversed ? -max : 0;
  const high = reversed ? 0 : max;
  return delta < 0 ? position > low + 1 : position < high - 1;
}
function scrollsTowardWheel(node, style, overflowX, overflowY, deltaX, deltaY) {
  const maxY = node.scrollHeight - node.clientHeight;
  if (deltaY !== 0 && /(auto|scroll)/.test(overflowY) && maxY > 1) {
    const reversedY = style.flexDirection === "column-reverse";
    if (canScrollFurther(node.scrollTop, maxY, reversedY, deltaY)) return true;
  }
  const maxX = node.scrollWidth - node.clientWidth;
  if (deltaX !== 0 && /(auto|scroll)/.test(overflowX) && maxX > 1) {
    const reversedX = style.direction === "rtl" !== (style.flexDirection === "row-reverse");
    if (canScrollFurther(node.scrollLeft, maxX, reversedX, deltaX)) return true;
  }
  return false;
}
function viewportOverflow() {
  const rootStyle = window.getComputedStyle(document.documentElement);
  const source = rootStyle.overflowX === "visible" && rootStyle.overflowY === "visible" && document.body ? window.getComputedStyle(document.body) : rootStyle;
  const used = (value) => value === "visible" ? "auto" : value;
  return { x: used(source.overflowX), y: used(source.overflowY) };
}
function documentScrollsTowardWheel(deltaX, deltaY) {
  const root = document.documentElement;
  if (root.getAttribute("data-mercury-expanded-route") === "true") return false;
  const overflow = viewportOverflow();
  return scrollsTowardWheel(document.scrollingElement || root, window.getComputedStyle(root), overflow.x, overflow.y, deltaX, deltaY);
}
function scrollerUnderWheel(path, deltaX, deltaY, includeDocument) {
  for (let i = 0; i < path.length; i += 1) {
    const node = path[i];
    if (!node || node.nodeType !== 1) continue;
    if (node === document.documentElement) break;
    if (node === document.body) {
      const rootStyle = window.getComputedStyle(document.documentElement);
      if (!includeDocument || rootStyle.overflowX === "visible" && rootStyle.overflowY === "visible") break;
    }
    const style = window.getComputedStyle(node);
    if (scrollsTowardWheel(node, style, style.overflowX, style.overflowY, deltaX, deltaY)) return node;
  }
  return includeDocument && documentScrollsTowardWheel(deltaX, deltaY) ? document.documentElement : null;
}
function innerScrollerConsumesWheel(e) {
  const path = typeof e.composedPath === "function" ? e.composedPath() : [];
  return scrollerUnderWheel(path, e.deltaX, e.deltaY, false) !== null;
}
var WHEEL_RELAY_SNAP_RESUME_MS = 160;
var wheelRelay = null;
var wheelRelaySnapTimer = 0;
var restoreWheelRelaySnap = null;
function suspendScrollSnap(scroller) {
  if (restoreWheelRelaySnap || window.getComputedStyle(scroller).scrollSnapType === "none") return;
  const style = scroller.style;
  const previous = style.getPropertyValue("scroll-snap-type");
  const priority = style.getPropertyPriority("scroll-snap-type");
  style.setProperty("scroll-snap-type", "none", "important");
  restoreWheelRelaySnap = () => {
    if (previous) style.setProperty("scroll-snap-type", previous, priority);
    else style.removeProperty("scroll-snap-type");
  };
}
function resumeScrollSnap() {
  window.clearTimeout(wheelRelaySnapTimer);
  restoreWheelRelaySnap?.();
  restoreWheelRelaySnap = null;
}
function scrollableAxes(scroller) {
  const style = window.getComputedStyle(scroller);
  const overflow = scroller === document.documentElement ? viewportOverflow() : { x: style.overflowX, y: style.overflowY };
  return { x: /(auto|scroll)/.test(overflow.x), y: /(auto|scroll)/.test(overflow.y) };
}
function wheelDeltaUnit(deltaMode) {
  if (deltaMode === 1) return 16;
  return deltaMode === 2 ? window.innerHeight : 1;
}
function wheelRelayPoint(fraction, extent) {
  if (typeof fraction !== "number" || !Number.isFinite(fraction)) return NaN;
  return Math.min(Math.max(fraction, 0), 1) * Math.max(extent - 1, 0);
}
function beginWheelRelay(gesture, data, deltaX, deltaY) {
  resumeScrollSnap();
  const clientX = wheelRelayPoint(data.x, window.innerWidth);
  const clientY = wheelRelayPoint(data.y, window.innerHeight);
  const target = Number.isNaN(clientX) || Number.isNaN(clientY) ? null : document.elementFromPoint(clientX, clientY);
  const path = [];
  for (let node = target; node; node = node.parentElement) path.push(node);
  wheelRelay = { gesture, scroller: target ? scrollerUnderWheel(path, deltaX, deltaY, true) : null };
}
function relayedScroller(gesture, data, deltaX, deltaY) {
  if (!wheelRelay || wheelRelay.gesture !== gesture || wheelRelay.scroller && !wheelRelay.scroller.isConnected) {
    beginWheelRelay(gesture, data, deltaX, deltaY);
  }
  return wheelRelay?.scroller ?? null;
}
function relayCanvasWheel(data) {
  if (mobilePreviewHost) return;
  const gesture = data.gesture;
  const deltaX = typeof data.deltaX === "number" && Number.isFinite(data.deltaX) ? data.deltaX : 0;
  const deltaY = typeof data.deltaY === "number" && Number.isFinite(data.deltaY) ? data.deltaY : 0;
  if (typeof gesture !== "number" || !Number.isFinite(gesture) || deltaX === 0 && deltaY === 0) return;
  const scroller = relayedScroller(gesture, data, deltaX, deltaY);
  if (!scroller) {
    postToParent({ source: "mercury-bridge", type: "canvas-pan-wheel", deltaX, deltaY, relayGesture: gesture });
    return;
  }
  const unit = wheelDeltaUnit(data.deltaMode);
  scrollRelayed(scroller, deltaX * unit, deltaY * unit);
}
function scrollRelayed(scroller, deltaX, deltaY) {
  suspendScrollSnap(scroller);
  window.clearTimeout(wheelRelaySnapTimer);
  wheelRelaySnapTimer = window.setTimeout(resumeScrollSnap, WHEEL_RELAY_SNAP_RESUME_MS);
  const axes = scrollableAxes(scroller);
  const options = {
    left: axes.x ? deltaX : 0,
    top: axes.y ? deltaY : 0,
    behavior: "instant"
  };
  if (scroller === document.documentElement) window.scrollBy(options);
  else scroller.scrollBy(options);
}
function scrollMobilePreview(data, deltaY) {
  if (deltaY === 0) return;
  const gesture = data.gesture;
  if (typeof gesture !== "number" || !Number.isFinite(gesture)) {
    window.scrollBy(0, deltaY);
    return;
  }
  const scroller = relayedScroller(gesture, data, 0, deltaY);
  if (scroller) scrollRelayed(scroller, 0, deltaY);
  else window.scrollBy(0, deltaY);
}
function forwardPlainWheelAsCanvasPan(e, post2) {
  if (document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") return;
  if (innerScrollerConsumesWheel(e)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  post2({ type: "canvas-pan-wheel", deltaX: e.deltaX, deltaY: e.deltaY });
}
function blockExpandedDocumentWheel(e) {
  if (interactionPreview || document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") return;
  if (e.ctrlKey || e.metaKey) return;
  if (innerScrollerConsumesWheel(e)) return;
  e.preventDefault();
}
function stopGeneratedAppZoomForInspect(e) {
  if (!inspectEnabled || cursorMode !== "inspect") return;
  e.stopImmediatePropagation();
}
function relayCanvasZoomKey(e, postZoom) {
  if (!trustedParentOrigin || mobilePreviewHost) return;
  const action = readCanvasZoomKey(e);
  if (!action) return;
  e.preventDefault();
  postZoom({ type: "canvas-zoom-key", action, modifier: e.metaKey ? "cmd" : "ctrl" });
  stopGeneratedAppZoomForInspect(e);
}
function relayCanvasSaveKey(e, post2) {
  if (!trustedParentOrigin || mobilePreviewHost || interactionPreview || !(e.metaKey || e.ctrlKey) || e.shiftKey || e.altKey || e.isComposing || e.key.toLowerCase() !== "s") return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (!e.repeat) post2({ type: "canvas-save-key", modifier: e.metaKey ? "cmd" : "ctrl" });
}
function relayCanvasPanelKey(e, post2) {
  if (!trustedParentOrigin || mobilePreviewHost || !(e.metaKey || e.ctrlKey) || e.key !== "\\" && e.code !== "Backslash" || e.isComposing || e.getModifierState?.("AltGraph") && !e.metaKey) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (!e.repeat) post2({ type: "canvas-panel-key", modifier: e.metaKey ? "cmd" : "ctrl" });
}
function relayLayersShortcutKey(e, post2) {
  if (!trustedParentOrigin || mobilePreviewHost || !layersShortcutEnabled || !inspectEnabled || interactionPreview || cursorMode !== "inspect" || typeof e.key !== "string" || !(e.key.toLowerCase() === "l" || e.code === "KeyL" && e.key.length === 1 && !/^[a-z]$/i.test(e.key)) || !e.shiftKey || e.altKey || e.metaKey || e.ctrlKey || e.isComposing || e.defaultPrevented || activeInlineTextEdit || isTextEntryTarget(e.target)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  if (!e.repeat) post2({ type: "layers-shortcut-key" });
}
var BRIDGE_INSTALL_KEY = "__mercuryBridgeInstalled__";
var w = window;
if (!w[BRIDGE_INSTALL_KEY]) {
  let collectPagesFrom = function(selector) {
    const seen = /* @__PURE__ */ new Set();
    const paths = [];
    const links = document.querySelectorAll(selector);
    for (let i = 0; i < links.length; i++) {
      const raw = links[i].getAttribute("href");
      if (!raw) continue;
      if (raw.length === 0 || raw[0] === "#") continue;
      if (/^(mailto:|tel:|javascript:|data:|blob:)/i.test(raw)) continue;
      try {
        const url = new URL(raw, location.href);
        if (url.origin !== location.origin) continue;
        const path = appRelativePath(url.pathname);
        if (seen.has(path)) continue;
        seen.add(path);
        paths.push(path);
      } catch {
      }
    }
    return paths;
  }, selectPageCandidates = function(navigationPaths, allPaths, currentPath = "/") {
    if (navigationPaths.length >= 2) return navigationPaths;
    const shallowPaths = allPaths.filter((path) => path.split("/").filter(Boolean).length <= 1);
    if (shallowPaths.length >= 2) return shallowPaths;
    const deepPaths = allPaths.filter((path) => path.split("/").filter(Boolean).length > 1);
    if (deepPaths.length >= 2 && deepPaths.length <= MAX_DISCOVERED_PAGES) {
      const parentPaths = new Set(deepPaths.map((path) => path.slice(0, path.lastIndexOf("/")) || "/"));
      if (parentPaths.size === 1) return deepPaths;
    }
    const loneLink = navigationPaths.length === 1 ? navigationPaths : shallowPaths;
    if (loneLink.length === 1 && loneLink[0] !== currentPath) return loneLink;
    return [];
  }, mergeDiscoveredPages = function(previousPaths, currentPath, candidatePaths) {
    const seen = /* @__PURE__ */ new Set();
    const paths = [];
    const add = (path) => {
      if (seen.has(path) || paths.length >= MAX_DISCOVERED_PAGES) return;
      seen.add(path);
      paths.push(path);
    };
    add(currentPath);
    const retainPrevious = currentPath !== "/" && candidatePaths.length < 2;
    if (retainPrevious) {
      for (const path of previousPaths) add(path);
    }
    for (const path of candidatePaths) add(path);
    return paths;
  }, committedFibers = function(limit = MAX_COMPONENT_FIBERS) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT);
    const stack = [];
    for (let node = document.body, i = 0; node && i < 64; node = walker.nextNode(), i++) {
      const containerKey = Object.keys(node).find((key) => key.startsWith("__reactContainer$"));
      const root = containerKey ? node[containerKey] : null;
      if (root) stack.unshift(root.stateNode?.current ?? root);
    }
    const fibers = [];
    const seen = /* @__PURE__ */ new Set();
    while (stack.length && fibers.length < limit && seen.size < MAX_FIBER_VISITS) {
      const fiber = stack.pop();
      if (!fiber || seen.has(fiber)) continue;
      seen.add(fiber);
      if (typeof fiber.type !== "string" && fiber.type != null) fibers.push(fiber);
      if (fiber.sibling) stack.push(fiber.sibling);
      if (fiber.child) stack.push(fiber.child);
    }
    return fibers;
  }, isRedirectComponent = function(type) {
    if (typeof type !== "function") return false;
    let redirects = redirectComponents.get(type);
    if (redirects === void 0) {
      redirects = /useEffect\(\(?\(\)\s*=>\s*\{?\s*[\w$]+\(JSON\.parse\([\w$]+\),\s*\{\s*replace\b/.test(Function.prototype.toString.call(type));
      redirectComponents.set(type, redirects);
    }
    return redirects;
  }, pathnameBasename = function(fiber) {
    let router = fiber.return;
    for (let i = 0; router && !router.memoizedProps?.navigator && i < 128; i++) router = router.return;
    const routerProps = router?.memoizedProps;
    const routerHistory = routerProps?.navigator;
    if (!routerHistory || typeof routerHistory.createHref !== "function" || "index" in routerHistory || String(routerHistory.createHref({ pathname: "/" })).includes("#")) return null;
    const routerPathname = routerProps?.location?.pathname;
    if (typeof routerPathname !== "string" || appRelativePath(routerPathname) !== appRelativePath(location.pathname)) return null;
    const routerBasename = routerProps?.basename;
    return typeof routerBasename === "string" ? routerBasename : "/";
  }, renderedRouteAbove = function(fiber) {
    let route = fiber.return;
    for (let i = 0; route && !(route.memoizedProps?.match && route.memoizedProps.routeContext) && i < 128; i++) {
      route = route.return;
    }
    return route?.memoizedProps?.match && route.memoizedProps.routeContext ? route : null;
  }, appPathFor = function(basename, path) {
    const joined = "/" + (basename + "/" + path).split("/").filter(Boolean).join("/");
    return appRelativePath(new URL(joined, "http://page").pathname);
  }, appPatternFor = function(basename, path) {
    return appPathFor(basename, path.replace(/\?/g, "\uE000")).replace(/%EE%80%80/g, "?");
  }, navigateTarget = function(navigate) {
    let hook = navigate.memoizedState;
    for (let i = 0; hook && i < 16; i++, hook = hook.next) {
      const deps = hook.memoizedState?.deps;
      if (!Array.isArray(deps)) continue;
      for (const dep of deps) {
        if (typeof dep !== "string" || !dep.startsWith("{")) continue;
        const pathname = JSON.parse(dep)?.pathname;
        if (typeof pathname === "string") return pathname;
      }
    }
    return null;
  }, screenContent = function(screen) {
    const content = { host: false, removed: false };
    const pending = [screen.child];
    for (let inspected = 0; pending.length && inspected < 2048 && !content.host; inspected++) {
      const fiber = pending.pop();
      if (!fiber) continue;
      const text = fiber.memoizedProps;
      content.host = typeof fiber.type === "string" || typeof text === "string" && text.trim() !== "";
      if (fiber.deletions) content.removed = true;
      pending.push(fiber.sibling, fiber.child);
    }
    if (pending.length) content.host = true;
    return content;
  }, noteUserInput = function(event) {
    if (event.isTrusted) inputPath = appRelativePath(location.pathname);
  }, noteArrival = function() {
    if (inputPath !== appRelativePath(location.pathname)) inputPath = null;
  }, postBlockedNavigation = function(toPath) {
    const from = appRelativePath(location.pathname);
    if (inputPath === from) postLinkClick(toPath);
    else post({ source: "mercury-bridge", type: "route-redirect", from, to: toPath });
  }, redirectFibers = function() {
    return committedFibers().filter((fiber) => !fiber.child && isRedirectComponent(fiber.type));
  }, forgetStaleRedirect = function(path) {
    try {
      if (redirectPaths.has(path) && redirectFibers().length === 0) redirectPaths.delete(path);
    } catch {
    }
  }, noteRedirect = function(toPath) {
    try {
      const from = appRelativePath(location.pathname);
      if (toPath === null || toPath === from) return;
      const input = inputPath === from;
      for (const navigate of redirectFibers()) {
        const route = renderedRouteAbove(navigate);
        const basename = route ? pathnameBasename(route) : null;
        if (!route || basename === null) continue;
        const target = navigateTarget(navigate);
        if (target === null || appPathFor(basename, target) !== toPath) continue;
        const arrived = route.alternate?.memoizedProps?.match?.pathname !== route.memoizedProps?.match?.pathname;
        const content = screenContent(route);
        if (!content.host && (arrived || !input && !content.removed)) {
          redirectPaths.add(from);
          return;
        }
      }
    } catch {
    }
  }, collectDeclaredRoutes = function() {
    const screens = /* @__PURE__ */ new Map();
    const patterns = /* @__PURE__ */ new Set();
    let budget = 512;
    const tables = [];
    const routesTypes = /* @__PURE__ */ new Map();
    const parseCollection = (children, routeType, basename) => {
      const startBudget = budget;
      const collectionScreens = /* @__PURE__ */ new Map();
      const collectionPatterns = /* @__PURE__ */ new Set();
      const visitRoutes = (value, parent, depth, siblings) => {
        if (!value) return;
        if (depth > 32 || budget <= 0) return;
        budget -= 1;
        if (Array.isArray(value)) {
          for (const child of value) {
            if (budget <= 0) break;
            visitRoutes(child, parent, depth + 1, siblings);
          }
          return;
        }
        if (typeof value !== "object") return;
        const node = value;
        const element = node.$$typeof === Symbol.for("react.element") || node.$$typeof === Symbol.for("react.transitional.element");
        if (!element || typeof node.type === "string") return;
        const props = node.props;
        if (!props || typeof props !== "object") return;
        if (node.type === Symbol.for("react.fragment")) {
          visitRoutes(props.children, parent, depth + 1, siblings);
          return;
        }
        if (node.type !== routeType) return;
        const raw = props.path;
        if (raw !== void 0 && (typeof raw !== "string" || raw.includes("#"))) return;
        const path = typeof raw === "string" ? "/" + (raw.startsWith("/") ? raw : parent + "/" + raw).split("/").filter(Boolean).join("/") : parent;
        const redirects = isRedirectComponent(props.element?.type);
        const renders = !redirects && (Boolean(props.element) || props.Component != null);
        const entry = { raw: typeof raw === "string" ? raw : void 0, index: props.index === true, caseSensitive: props.caseSensitive === true, renders, redirects, children: [] };
        siblings.push(entry);
        const dynamic = /[:*?]/.test(path);
        const appPath = dynamic ? appPatternFor(basename, path) : appPathFor(basename, path);
        if (renders) collectionPatterns.add(appPath);
        const decides = props.index === true || typeof raw === "string" && (path === parent || !collectionScreens.has(appPath));
        if (!dynamic && decides && (renders || redirects)) {
          collectionScreens.set(appPath, renders);
          if (redirects) collectionPatterns.delete(appPath);
        }
        if (!redirects) visitRoutes(props.children, path, depth + 1, entry.children);
      };
      const nodes = [];
      visitRoutes(children, "/", 0, nodes);
      return {
        routeType,
        basename,
        visits: startBudget - budget,
        screens: collectionScreens,
        patterns: collectionPatterns,
        table: rankRouteBranches(nodes, basename)
      };
    };
    const findRouteType = (declarations, matchedRoute) => {
      const pending = [declarations];
      for (let inspected = 0; pending.length && inspected < 512; inspected++) {
        const declaration = pending.pop();
        if (Array.isArray(declaration)) {
          pending.push(...declaration.slice(0, 512));
          continue;
        }
        if (!declaration || typeof declaration !== "object") continue;
        const { type, props } = declaration;
        if (!props) continue;
        if (type === Symbol.for("react.fragment")) {
          if (props.children) pending.push(props.children);
          continue;
        }
        if (typeof type !== "function") continue;
        if (props.path === matchedRoute.path && props.index === matchedRoute.index && props.element === matchedRoute.element && props.Component === matchedRoute.Component) return type;
        if (props.children) pending.push(props.children);
      }
      return null;
    };
    const readCollection = (fiber, type, routerBasename) => {
      if (budget <= 0) return;
      const children = fiber.memoizedProps?.children;
      const cacheKey = children && typeof children === "object" ? children : null;
      const cached = cacheKey ? routeCollections.get(cacheKey) : void 0;
      let entry;
      if (cached && cached.routeType === type && cached.basename === routerBasename && cached.visits <= budget) {
        budget -= cached.visits;
        entry = cached;
      } else {
        entry = parseCollection(children, type, routerBasename);
        if (cacheKey && budget > 0) routeCollections.set(cacheKey, entry);
      }
      for (const [path, renders] of entry.screens) {
        if (!screens.has(path)) screens.set(path, renders);
      }
      for (const pattern of entry.patterns) patterns.add(pattern);
      tables.push(entry.table);
    };
    const renderedChild = (fiber) => fiber.memoizedProps?.location ? fiber.child?.child : fiber.child;
    const visitTopLevelRoutes = (fiber) => {
      const rendered = renderedChild(fiber)?.memoizedProps;
      const matchedRoute = rendered?.match?.route;
      const matches = rendered?.routeContext?.matches;
      if (!matchedRoute || !Array.isArray(matches)) return;
      if (matches.length !== 1 || matches[0]?.route !== matchedRoute) return;
      const routerBasename = pathnameBasename(fiber);
      if (routerBasename === null) return;
      const type = findRouteType(fiber.memoizedProps?.children, matchedRoute);
      if (!type) return;
      routesTypes.set(fiber.type, type);
      readCollection(fiber, type, routerBasename);
    };
    const visitUnmatchedRoutes = (fiber) => {
      if (!routesTypes.has(fiber.type) || renderedChild(fiber)) return;
      const routerBasename = pathnameBasename(fiber);
      if (renderedRouteAbove(fiber) || routerBasename === null) return;
      readCollection(fiber, routesTypes.get(fiber.type), routerBasename);
    };
    try {
      const fibers = committedFibers();
      fibers.forEach(visitTopLevelRoutes);
      fibers.forEach(visitUnmatchedRoutes);
    } catch {
      return { screens: /* @__PURE__ */ new Map(), patterns: [], tables: [] };
    }
    return { screens, patterns: [...patterns], tables };
  }, routePatternMatches = function(pattern, path, sensitive = []) {
    const split = (value) => value.split("/").filter(Boolean);
    const all = split(pattern);
    const fits = (parts, segments) => {
      if (parts.length === 0) return segments.length === 0;
      const [part = "", ...rest] = parts;
      if (part === "*") return true;
      const optional = part.endsWith("?");
      const name = optional ? part.slice(0, -1) : part;
      const same = sensitive[all.length - parts.length] ? name === segments[0] : name.toLowerCase() === segments[0]?.toLowerCase();
      const takes = segments.length > 0 && (name.startsWith(":") || same);
      return takes && fits(rest, segments.slice(1)) || optional && fits(rest, segments);
    };
    return fits(all, split(path));
  }, explodeOptionalSegments = function(path) {
    const [first = "", ...rest] = path.split("/");
    const optional = first.endsWith("?");
    const required = first.replace(/\?$/, "");
    if (rest.length === 0) return optional ? [required, ""] : [required];
    const exploded = explodeOptionalSegments(rest.join("/"));
    const variants = [...exploded.map((subpath) => subpath === "" ? required : required + "/" + subpath), ...optional ? exploded : []];
    return variants.map((variant) => path.startsWith("/") && variant === "" ? "/" : variant);
  }, routeScore = function(path, index) {
    const segments = path.split("/");
    const base = segments.length - (segments.includes("*") ? 2 : 0) + (index ? 2 : 0);
    return segments.filter((segment) => segment !== "*").reduce((score, segment) => score + (/^:[A-Za-z0-9_-]+$/.test(segment) ? 3 : segment === "" ? 1 : 10), base);
  }, rankRouteBranches = function(nodes, basename) {
    const flattened = [];
    const join = (...parts) => parts.join("/").replace(/[/]{2,}/g, "/");
    const baseSensitive = appPathFor(basename, "").split("/").filter(Boolean).map(() => false);
    const walk = (list, parent, parentSensitive, indexes, full, optionals) => {
      list.forEach((node, position) => {
        const raw = node.raw ?? "";
        const count = optionals + raw.split("/").filter((segment) => segment.endsWith("?")).length;
        if (count > MAX_OPTIONAL_SEGMENTS) return;
        const unexploded = raw.startsWith("/") ? raw : join(full, raw);
        const chain = [...indexes, position];
        const pattern = appPatternFor(basename, unexploded);
        const ranked = node.raw !== void 0 || node.index;
        for (const variant of explodeOptionalSegments(raw)) {
          const path = raw.startsWith("/") ? variant : join(parent, variant);
          const sensitive = path.split("/").filter(Boolean).map((_, i) => parentSensitive[i] ?? node.caseSensitive);
          walk(node.children, path, sensitive, chain, unexploded, count);
          if (!ranked) continue;
          const branch = {
            path: appPatternFor(basename, path),
            score: routeScore(path, node.index),
            pattern,
            renders: node.renders,
            redirects: node.redirects,
            sensitive: [...baseSensitive, ...sensitive]
          };
          flattened.push({ branch, indexes: chain });
        }
      });
    };
    walk(nodes, "", [], [], "", 0);
    const compareIndexes = (a, b) => a.length === b.length && a.slice(0, -1).every((n, i) => n === b[i]) ? (a[a.length - 1] ?? 0) - (b[b.length - 1] ?? 0) : 0;
    flattened.sort((a, b) => a.branch.score !== b.branch.score ? b.branch.score - a.branch.score : compareIndexes(a.indexes, b.indexes));
    return flattened.map(({ branch }) => branch);
  }, postPagesList = function(report, requestId) {
    post({ source: "mercury-bridge", type: "pages-list", docId: bridgeDocId, ...report, ...requestId ? { requestId } : {} });
  }, publishPagesList = function(force = false, requestId) {
    try {
      const here = appRelativePath(location.pathname);
      forgetStaleRedirect(here);
      const declared = collectDeclaredRoutes();
      const allLinks = collectPagesFrom("a[href]");
      const linkedPaths = selectPageCandidates(collectPagesFrom(NAV_SELECTOR), allLinks, here);
      discoveredPagePaths = mergeDiscoveredPages(discoveredPagePaths, here, linkedPaths);
      if (visitedPaths.size < MAX_VISITED_PATHS) visitedPaths.add(here);
      const winningBranches = /* @__PURE__ */ new Map();
      const winnersFor = (path) => {
        let winners = winningBranches.get(path);
        if (!winners) {
          winners = declared.tables.flatMap((table) => {
            const owner = table.find((branch) => routePatternMatches(branch.path, path, branch.sensitive));
            return owner ? [owner] : [];
          });
          winningBranches.set(path, winners);
        }
        return winners;
      };
      const rendersScreen = (path) => path === here || declared.screens.get(path) !== false && !redirectPaths.has(path) && !winnersFor(path).some((owner) => owner.redirects);
      const paths = [];
      const seen = /* @__PURE__ */ new Set();
      const admit = (path) => {
        if (path !== void 0 && !seen.has(path)) {
          seen.add(path);
          if (rendersScreen(path)) paths.push(path);
        }
        return paths.length < MAX_DISCOVERED_PAGES;
      };
      admit(here);
      const observedList = [.../* @__PURE__ */ new Set([...allLinks, ...discoveredPagePaths, ...visitedPaths])];
      const observedPaths = new Set(observedList);
      const observedDeclaration = (path) => {
        if (observedPaths.has(path)) return true;
        const lower = path.toLowerCase();
        return observedList.some((candidate) => candidate.toLowerCase() === lower && winnersFor(candidate).some((owner) => owner.renders && owner.pattern === path));
      };
      for (const [path, renders] of declared.screens) {
        if (!renders) continue;
        if (DECLARED_ONLY_ACTION_ROUTE_RE.test(path) && !observedDeclaration(path)) continue;
        if (!admit(path)) break;
      }
      if (paths.length < MAX_DISCOVERED_PAGES) {
        const sources = [.../* @__PURE__ */ new Set([...allLinks, ...visitedPaths])];
        for (const pattern of declared.patterns) {
          if (!/[:?]/.test(pattern) || pattern.includes("*")) continue;
          const sample = sources.find((path) => winnersFor(path).some((owner) => owner.renders && owner.pattern === pattern));
          if (!admit(sample)) break;
        }
      }
      if (paths.length < MAX_DISCOVERED_PAGES) {
        for (const path of discoveredPagePaths) {
          if (!admit(path)) break;
        }
      }
      const report = { paths, settled: pagesSettled };
      const next = JSON.stringify(report);
      if (!force && next === lastPagesListJson) return report;
      lastPagesListJson = next;
      postPagesList(report, requestId);
      publishPageSize();
      return report;
    } catch {
      return null;
    }
  }, answerPagesList = function(requestId) {
    if (pagesSettled) publishPagesList(true, requestId);
    else pagesListRequests.push(requestId);
  }, settlePagesList = function() {
    pagesSettled = true;
    const queued = pagesListRequests.splice(0);
    const report = !routinePagesListSuppressed || queued.length > 0 ? publishPagesList() : null;
    publishDynamicFeatures();
    publishPageSize();
    if (report) queued.forEach((requestId) => postPagesList(report, requestId));
  }, hasMountedPageContent = function() {
    const inert = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "LINK", "NOSCRIPT", "TEMPLATE"]);
    const media = /* @__PURE__ */ new Set(["IMG", "CANVAS", "SVG", "VIDEO"]);
    const isInert = (element) => inert.has(element.tagName.toUpperCase()) || element.hasAttribute("data-mercury-overlay");
    const hasRenderedChild = (element) => Array.from(element.childNodes).some((node) => node.nodeType === 3 ? (node.nodeValue ?? "").trim() !== "" : node.nodeType === 1 && !isInert(node));
    if (Array.from(document.body?.children ?? []).some((child) => !isInert(child) && (media.has(child.tagName.toUpperCase()) || hasRenderedChild(child)))) return true;
    try {
      return committedFibers(1).length > 0;
    } catch {
      return false;
    }
  }, settlePagesListWhenMounted = function(retries = 0) {
    if (retries < PAGES_SETTLE_MAX_RETRIES && !hasMountedPageContent()) {
      setTimeout(() => settlePagesListWhenMounted(retries + 1), PAGES_SETTLE_RETRY_MS);
      return;
    }
    settlePagesList();
  }, schedulePagesScan = function() {
    if (pagesScanTimer != null) return;
    pagesScanTimer = setTimeout(() => {
      pagesScanTimer = null;
      if (!routinePagesListSuppressed) publishPagesList();
      publishDynamicFeatures();
      publishPageSize();
    }, 250);
  };
  w[BRIDGE_INSTALL_KEY] = true;
  installIntersectionObserverSnapshotTracking();
  if (document.readyState === "complete") {
    window.setTimeout(primeAnimationRenderAfterDocumentLoad, 0);
  } else {
    window.addEventListener("load", primeAnimationRenderAfterDocumentLoad, { once: true });
  }
  history.pushState = (function(state, unused, url) {
    const toPath = pathFromHistoryUrl(url);
    noteRedirect(toPath);
    if (isPinnedCrossRoute(toPath)) {
      postBlockedNavigation(toPath);
      return;
    }
    nativePushState(state, unused, url);
    publishViewerState();
    reportAnnotationRouteChange();
    schedulePagesScan();
    noteArrival();
  });
  history.replaceState = (function(state, unused, url) {
    const toPath = pathFromHistoryUrl(url);
    noteRedirect(toPath);
    if (isPinnedCrossRoute(toPath)) {
      postBlockedNavigation(toPath);
      return;
    }
    nativeReplaceState(state, unused, url);
    publishViewerState();
    reportAnnotationRouteChange();
    schedulePagesScan();
    noteArrival();
  });
  window.addEventListener("message", onBridgeMessage);
  window.addEventListener("message", onViewerMessage);
  window.addEventListener("popstate", publishViewerState);
  window.addEventListener("hashchange", publishViewerState);
  window.addEventListener("popstate", reportAnnotationRouteChange);
  window.addEventListener("hashchange", reportAnnotationRouteChange);
  window.addEventListener(
    "error",
    (event) => {
      if (!(event instanceof ErrorEvent)) return;
      if (!event.error && !event.message) return;
      postRuntimeError("error", event.error ?? event.message, {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      });
    },
    true
  );
  window.addEventListener("unhandledrejection", (event) => {
    postRuntimeError("unhandledrejection", event.reason);
  });
  if (window.parent !== window) {
    postZoom = function(msg) {
      postToParent(Object.assign({}, msg, { source: "mercury-bridge" }));
    };
    window.addEventListener(
      "wheel",
      (e) => {
        if (!trustedParentOrigin || mobilePreviewHost) return;
        if (!e.ctrlKey && !e.metaKey) {
          forwardPlainWheelAsCanvasPan(e, postZoom);
          return;
        }
        e.preventDefault();
        postZoom({
          type: "canvas-zoom-wheel",
          deltaY: e.deltaY,
          x: e.clientX,
          y: e.clientY,
          vw: window.innerWidth,
          vh: window.innerHeight
        });
        stopGeneratedAppZoomForInspect(e);
      },
      { passive: false, capture: true }
    );
    window.addEventListener(
      "keydown",
      (e) => {
        relayCanvasZoomKey(e, postZoom);
        relayCanvasPanelKey(e, postZoom);
        relayCanvasSaveKey(e, postZoom);
        relayLayersShortcutKey(e, postZoom);
      },
      { capture: true }
    );
    window.addEventListener(
      "gesturestart",
      (e) => {
        if (!trustedParentOrigin || mobilePreviewHost) return;
        e.preventDefault();
        const ge = e;
        postZoom({
          type: "canvas-zoom-gesture-start",
          x: ge.clientX || 0,
          y: ge.clientY || 0,
          vw: window.innerWidth,
          vh: window.innerHeight
        });
        stopGeneratedAppZoomForInspect(e);
      },
      { passive: false, capture: true }
    );
    window.addEventListener(
      "gesturechange",
      (e) => {
        if (!trustedParentOrigin || mobilePreviewHost) return;
        e.preventDefault();
        const ge = e;
        postZoom({ type: "canvas-zoom-gesture", scale: ge.scale || 1 });
        stopGeneratedAppZoomForInspect(e);
      },
      { passive: false, capture: true }
    );
    window.addEventListener(
      "gestureend",
      (e) => {
        if (!trustedParentOrigin || mobilePreviewHost) return;
        e.preventDefault();
        postZoom({ type: "canvas-zoom-gesture-end" });
        stopGeneratedAppZoomForInspect(e);
      },
      { passive: false, capture: true }
    );
    document.addEventListener("wheel", blockExpandedDocumentWheel, { passive: false, capture: true });
    document.addEventListener(
      "touchmove",
      (e) => {
        if (interactionPreview || document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") return;
        e.preventDefault();
      },
      { passive: false, capture: true }
    );
    window.addEventListener(
      "scroll",
      () => {
        if (interactionPreview || document.documentElement.getAttribute("data-mercury-expanded-route") !== "true") return;
        window.scrollTo(0, 0);
      },
      true
    );
  }
  installInspectFreezeShields(post, settleAppMotionForEditorAction);
  setHitTestLensFilter({
    isPeekHidden: isElementPeekHidden,
    isClickLocked: isElementClickLocked
  });
  document.addEventListener("pointermove", onDrawAnnotationPointerMove, true);
  document.addEventListener("pointerdown", onDrawAnnotationPointerDown, true);
  document.addEventListener("pointerup", onDrawAnnotationPointerUp, true);
  document.addEventListener("pointercancel", onDrawAnnotationPointerCancel, true);
  document.addEventListener("click", onDrawAnnotationInteractionCapture, true);
  document.addEventListener("dblclick", onDrawAnnotationInteractionCapture, true);
  document.addEventListener("auxclick", onDrawAnnotationInteractionCapture, true);
  document.addEventListener("contextmenu", onDrawAnnotationInteractionCapture, true);
  document.addEventListener("pointermove", onPointerMove, true);
  document.addEventListener("pointerdown", onInspectPointerDownCapture, true);
  document.addEventListener("pointerup", finishInspectResize, true);
  document.addEventListener("pointerup", finishInspectMove, true);
  document.addEventListener("pointercancel", onInspectResizePointerCancel, true);
  document.addEventListener("pointercancel", onInspectMovePointerCancel, true);
  document.addEventListener("mousedown", onInspectInteractionCapture, true);
  document.addEventListener("mouseup", onInspectInteractionCapture, true);
  document.addEventListener("keydown", onInspectKeyDownCapture, true);
  window.addEventListener("keydown", onFrozenInspectEscapeCapture, true);
  window.addEventListener("keydown", relayEscapeKey);
  window.addEventListener("keydown", onInspectSpacePanKeyCapture, true);
  window.addEventListener("keyup", onInspectSpacePanKeyCapture, true);
  window.addEventListener("blur", releaseInspectSpacePan);
  window.addEventListener("pagehide", releaseInspectSpacePan);
  document.addEventListener("visibilitychange", releaseInspectSpacePanWhenHidden);
  document.addEventListener("keydown", onInspectHistoryKeyCapture, true);
  document.addEventListener("keydown", onInspectDeleteKeyCapture, true);
  document.addEventListener("click", onClickCapture, true);
  document.addEventListener("dblclick", onInspectDoubleClickCapture, true);
  document.addEventListener("auxclick", onInspectInteractionCapture, true);
  document.addEventListener("contextmenu", onInspectInteractionCapture, true);
  document.documentElement.addEventListener("pointerleave", hideHoverOnLeave);
  document.documentElement.addEventListener("mouseleave", hideHoverOnLeave);
  window.addEventListener("blur", hideHoverOnLeave);
  window.addEventListener("scroll", onFrameScroll, true);
  window.addEventListener("resize", schedulePositionSync);
  const NAV_SELECTOR = 'nav a[href], header a[href], footer a[href], [role="navigation"] a[href]';
  let lastPagesListJson = "";
  let discoveredPagePaths = [];
  const MAX_DISCOVERED_PAGES = 12;
  const MAX_COMPONENT_FIBERS = 2048;
  const MAX_FIBER_VISITS = 2e4;
  const redirectComponents = /* @__PURE__ */ new WeakMap();
  let inputPath = null;
  window.addEventListener("pointerdown", noteUserInput, true);
  window.addEventListener("keydown", noteUserInput, true);
  window.addEventListener("popstate", () => {
    inputPath = null;
  });
  const redirectPaths = /* @__PURE__ */ new Set();
  const routeCollections = /* @__PURE__ */ new WeakMap();
  const MAX_OPTIONAL_SEGMENTS = 3;
  const DECLARED_ONLY_ACTION_ROUTE_RE = /\/(?:log-?out|sign-?out|sign-?off)$/i;
  const MAX_VISITED_PATHS = 64;
  const visitedPaths = /* @__PURE__ */ new Set();
  let pagesSettled = false;
  const pagesListRequests = [];
  publishPageStateAfterParentPin = () => {
    if (!routinePagesListSuppressed) publishPagesList(true);
    publishDynamicFeatures(true);
  };
  answerPagesListRequest = answerPagesList;
  const PAGES_SETTLE_INITIAL_MS = 1500;
  const PAGES_SETTLE_RETRY_MS = 250;
  const PAGES_SETTLE_MAX_RETRIES = 34;
  bridgeRequestAnimationFrame(() => {
    if (!routinePagesListSuppressed) publishPagesList();
    publishDynamicFeatures();
    publishPageSize();
  });
  setTimeout(settlePagesListWhenMounted, PAGES_SETTLE_INITIAL_MS);
  let pagesScanTimer = null;
  schedulePagesListScan = schedulePagesScan;
  try {
    const obs = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) schedulePagesScan();
      if (document.documentElement.getAttribute("data-mercury-expanded-route") === "true" && records.some((record) => record.type === "attributes" && record.target instanceof HTMLElement && record.target !== document.documentElement && !record.target.closest("[data-mercury-overlay]") && (record.target.closest("main") || record.target.querySelector("main")))) {
        scheduleVirtualViewportClassRulesSync();
      }
    });
    obs.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"]
    });
    import.meta.hot?.on("vite:afterUpdate", schedulePagesScan);
  } catch {
  }
  document.addEventListener(
    "load",
    (event) => {
      const target = event.target;
      if (!(target instanceof HTMLLinkElement || target instanceof HTMLStyleElement)) return;
      scheduleVirtualViewportClassRulesSync();
    },
    true
  );
  window.addEventListener("popstate", schedulePagesScan);
  try {
    const sizeObs = new ResizeObserver(() => schedulePageSizePublish());
    sizeObs.observe(document.documentElement);
    if (document.body) sizeObs.observe(document.body);
  } catch {
  }
  window.addEventListener("resize", () => schedulePageSizePublish());
  document.addEventListener(
    "click",
    (e) => {
      if (inspectEnabled) return;
      try {
        let el = e.target;
        while (el && el !== document) {
          if (el.tagName === "A") break;
          el = el.parentElement;
        }
        if (!el || el.tagName !== "A") return;
        const a = el;
        const raw = a.getAttribute("href");
        if (!raw) return;
        if (raw.length === 0 || raw[0] === "#") return;
        if (/^(mailto:|tel:|javascript:|data:|blob:)/i.test(raw)) return;
        const url = new URL(raw, location.href);
        if (url.origin !== location.origin) return;
        const toPath = appRelativePath(url.pathname);
        if (isPinnedCrossRoute(toPath)) {
          e.preventDefault();
          e.stopImmediatePropagation();
          if (e.isTrusted) noteUserInput(e);
          postBlockedNavigation(toPath);
          return;
        }
        postLinkClick(toPath);
      } catch {
      }
    },
    true
  );
}
var postZoom;
postBridgeReady();
postHmrRevisionSnapshot();
