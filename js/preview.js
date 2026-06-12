(function () {
  "use strict";

  const preview = document.getElementById("displayPreview");
  const settings = FontPreview.parseParams(window.location.search);
  document.body.style.backgroundColor = settings.bg;
  FontPreview.applyPreviewStyles(preview, settings);
})();
