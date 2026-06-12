(function () {
  "use strict";

  const preview = document.getElementById("displayPreview");
  const settings = FontPreview.parseParams(window.location.search);

  function render() {
    document.body.style.backgroundColor = settings.bg;
    FontPreview.renderPreview(preview, settings);
  }

  render();
  window.addEventListener("resize", render);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(render);
  }
})();
