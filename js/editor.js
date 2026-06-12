(function () {
  "use strict";

  const form = document.getElementById("editor-form");
  const preview = document.getElementById("livePreview");
  const displayUrl = document.getElementById("displayUrl");
  const openUrl = document.getElementById("openUrl");
  const copyUrl = document.getElementById("copyUrl");
  const popupUrl = document.getElementById("popupUrl");
  const copyStatus = document.getElementById("copyStatus");
  const size = document.getElementById("size");
  const sizeNumber = document.getElementById("sizeNumber");
  const POPUP_WIDTH = 1024;
  const POPUP_HEIGHT = 768;

  function setFormValues(settings) {
    form.elements.text.value = settings.text;
    form.elements.font.value = settings.font;
    form.elements.size.value = settings.size;
    sizeNumber.value = settings.size;
    form.elements.weight.value = String(settings.weight);
    form.elements.color.value = settings.color;
    form.elements.bg.value = settings.bg;
    form.elements.align.value = settings.align;
    form.elements.lineHeight.value = settings.lineHeight;
    form.elements.letterSpacing.value = settings.letterSpacing;
    form.elements.marquee.checked = settings.marquee;
    form.elements.marqueeDuration.value = settings.marqueeDuration;
  }

  function readFormValues() {
    const rawSize = FontPreview.clampNumber(sizeNumber.value || size.value, 12, 260, FontPreview.DEFAULTS.size);
    return {
      text: form.elements.text.value,
      font: form.elements.font.value,
      size: rawSize,
      weight: FontPreview.clampNumber(form.elements.weight.value, 100, 900, FontPreview.DEFAULTS.weight),
      color: FontPreview.normalizeHex(form.elements.color.value, FontPreview.DEFAULTS.color),
      bg: FontPreview.normalizeHex(form.elements.bg.value, FontPreview.DEFAULTS.bg),
      align: form.elements.align.value,
      lineHeight: FontPreview.clampNumber(form.elements.lineHeight.value, 0.8, 2.5, FontPreview.DEFAULTS.lineHeight),
      letterSpacing: FontPreview.clampNumber(form.elements.letterSpacing.value, -0.2, 1.5, FontPreview.DEFAULTS.letterSpacing),
      marquee: form.elements.marquee.checked,
      marqueeDuration: FontPreview.clampNumber(form.elements.marqueeDuration.value, 4, 60, FontPreview.DEFAULTS.marqueeDuration)
    };
  }

  function syncUrl(settings) {
    const url = FontPreview.buildPreviewUrl(settings, "preview.html");
    displayUrl.value = url;
    openUrl.href = url;
  }

  function update() {
    if (document.activeElement === size) sizeNumber.value = size.value;
    if (document.activeElement === sizeNumber) size.value = Math.min(size.max, Math.max(size.min, Number(sizeNumber.value) || size.min));

    const settings = readFormValues();
    FontPreview.renderPreview(preview, settings);
    syncUrl(settings);
    copyStatus.textContent = "";
  }

  async function copyDisplayUrl() {
    try {
      await navigator.clipboard.writeText(displayUrl.value);
      copyStatus.textContent = "Copied.";
    } catch (error) {
      displayUrl.select();
      document.execCommand("copy");
      copyStatus.textContent = "Copied.";
    }
  }

  function openPopup() {
    const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - POPUP_WIDTH) / 2));
    const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - POPUP_HEIGHT) / 2));
    const features = [
      `width=${POPUP_WIDTH}`,
      `height=${POPUP_HEIGHT}`,
      `left=${left}`,
      `top=${top}`,
      "resizable=yes",
      "scrollbars=yes",
      "popup=yes"
    ].join(",");
    const popup = window.open(displayUrl.value, "fontPreviewPopup", features);

    if (!popup) {
      copyStatus.textContent = "ポップアップがブロックされました。ブラウザの設定を確認してください。";
      return;
    }

    popup.opener = null;
    popup.focus();
    copyStatus.textContent = "ポップアップを開きました。";
  }

  setFormValues(FontPreview.parseParams(window.location.search));
  update();

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  copyUrl.addEventListener("click", copyDisplayUrl);
  popupUrl.addEventListener("click", openPopup);
  window.addEventListener("resize", update);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(update);
  }
})();
