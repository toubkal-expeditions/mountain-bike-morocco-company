/* MBM: early client-side casual copy deterrence. This cannot prevent screen capture
   or technical extraction of content that is publicly delivered to a browser. */
(function () {
  "use strict";
  if (window.__MBM_CONTENT_PROTECTION_V2__) return;
  window.__MBM_CONTENT_PROTECTION_V2__ = true;
  const allowed = [
    "form","input","textarea","select","[contenteditable]:not([contenteditable='false'])",
    "[role='textbox']","[role='combobox']","[role='searchbox']","[role='spinbutton']",
    "nav","address",".contact-channel",".localized-contact-details",
    "a[href^='mailto:']","a[href^='tel:']","a[href*='wa.me/']","a[href*='api.whatsapp.com/']","a[download]",
    ".route-figure",".osm-canvas",".osm-tiles","[data-allow-copy]"
  ].join(",");
  const controls = "a,button,summary,[role='button'],[role='link']";
  function element(node) {
    return node instanceof Element ? node : node instanceof Node ? node.parentElement : null;
  }
  function editorial(target) {
    return !!target && !!target.closest("main#main") && !target.closest(allowed);
  }
  function protectedSelection() {
    const selection = window.getSelection();
    const main = document.querySelector("main#main");
    if (!selection || selection.isCollapsed || !main) return false;
    for (let i = 0; i < selection.rangeCount; i++) {
      const range = selection.getRangeAt(i);
      if (!range.collapsed && range.intersectsNode(main) && !element(range.commonAncestorContainer)?.closest(allowed)) return true;
    }
    return false;
  }
  function overPhoto(target, event) {
    if (target.closest("img, picture")) return true;
    // Card buttons/links may overlay their photographs, so inspect the clicked area.
    const card = target.closest("a,button,[role='button'],[role='link']");
    if (!card) return false;
    for (const image of card.querySelectorAll("img")) {
      const box = image.getBoundingClientRect();
      if (box.width && box.height && event.clientX >= box.left && event.clientX <= box.right &&
          event.clientY >= box.top && event.clientY <= box.bottom) return true;
    }
    return false;
  }
  document.addEventListener("copy", function (event) {
    if (element(event.target)?.closest(allowed)) return;
    if (protectedSelection()) event.preventDefault();
  }, true);
  document.addEventListener("contextmenu", function (event) {
    const target = element(event.target);
    if (editorial(target) && (overPhoto(target, event) || !target.closest(controls))) event.preventDefault();
  }, true);
  document.addEventListener("dragstart", function (event) {
    const target = element(event.target);
    if (editorial(target) && (overPhoto(target, event) || protectedSelection())) event.preventDefault();
  }, true);
})();
