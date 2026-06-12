(function () {
  "use strict";

  const DEFAULTS = {
    text: "こんにちは、世界。\n丸みのある日本語フォントの確認。",
    font: "Hiragino Maru Gothic Pro",
    size: 72,
    weight: 400,
    color: "#111827",
    bg: "#f8fafc",
    align: "center",
    lineHeight: 1.2,
    letterSpacing: 0
  };

  const FONT_FALLBACK = '"Hiragino Maru Gothic Pro", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif';
  const ALIGN_VALUES = new Set(["left", "center", "right"]);

  function clampNumber(value, min, max, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(max, Math.max(min, number));
  }

  function normalizeHex(value, fallback) {
    if (typeof value !== "string") return fallback;
    const trimmed = value.trim();
    if (/^#[0-9a-f]{6}$/i.test(trimmed)) return trimmed.toLowerCase();
    if (/^[0-9a-f]{6}$/i.test(trimmed)) return `#${trimmed.toLowerCase()}`;
    return fallback;
  }

  function parseParams(search) {
    const params = new URLSearchParams(search || window.location.search);
    const settings = { ...DEFAULTS };

    if (params.has("text")) settings.text = params.get("text") || "";
    if (params.has("font")) settings.font = params.get("font") || DEFAULTS.font;
    if (params.has("size")) settings.size = clampNumber(params.get("size"), 12, 260, DEFAULTS.size);
    if (params.has("weight")) settings.weight = clampNumber(params.get("weight"), 100, 900, DEFAULTS.weight);
    if (params.has("color")) settings.color = normalizeHex(params.get("color"), DEFAULTS.color);
    if (params.has("bg")) settings.bg = normalizeHex(params.get("bg"), DEFAULTS.bg);
    if (params.has("align")) {
      const align = params.get("align");
      settings.align = ALIGN_VALUES.has(align) ? align : DEFAULTS.align;
    }
    if (params.has("lineHeight")) settings.lineHeight = clampNumber(params.get("lineHeight"), 0.8, 2.5, DEFAULTS.lineHeight);
    if (params.has("letterSpacing")) settings.letterSpacing = clampNumber(params.get("letterSpacing"), -0.2, 1.5, DEFAULTS.letterSpacing);

    return settings;
  }

  function buildPreviewUrl(settings, baseUrl) {
    const url = new URL(baseUrl || "preview.html", window.location.href);
    const params = new URLSearchParams();
    params.set("text", settings.text);
    params.set("font", settings.font);
    params.set("size", String(settings.size));
    params.set("weight", String(settings.weight));
    params.set("color", settings.color);
    params.set("bg", settings.bg);
    params.set("align", settings.align);
    params.set("lineHeight", String(settings.lineHeight));
    params.set("letterSpacing", String(settings.letterSpacing));
    url.search = params.toString();
    return url.toString();
  }

  function fontStack(font) {
    if (!font || font === "sans-serif" || font === "serif") return font || FONT_FALLBACK;
    return `"${String(font).replaceAll('"', "")}", ${FONT_FALLBACK}`;
  }

  function applyPreviewStyles(element, settings) {
    element.textContent = settings.text || " ";
    element.style.fontFamily = fontStack(settings.font);
    element.style.fontSize = `${settings.size}px`;
    element.style.fontWeight = settings.weight;
    element.style.color = settings.color;
    element.style.backgroundColor = settings.bg;
    element.style.textAlign = settings.align;
    element.style.lineHeight = settings.lineHeight;
    element.style.letterSpacing = `${settings.letterSpacing}em`;
    element.style.justifyContent = settings.align === "center" ? "center" : settings.align === "right" ? "flex-end" : "flex-start";
  }

  window.FontPreview = {
    DEFAULTS,
    parseParams,
    buildPreviewUrl,
    applyPreviewStyles,
    clampNumber,
    normalizeHex
  };
})();
