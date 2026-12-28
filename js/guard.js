/**
 * Discourages casual copying: blocks the context menu, image dragging and the
 * usual developer-tools shortcuts. This is a deterrent, not real protection.
 */
(function () {
  "use strict";

  document.addEventListener("contextmenu", function (e) {
    e.preventDefault();
  });

  document.addEventListener("dragstart", function (e) {
    if (e.target && e.target.tagName === "IMG") e.preventDefault();
  });

  document.addEventListener("keydown", function (e) {
    var k = e.key;
    var blocked =
      k === "F12" ||
      (e.ctrlKey && e.shiftKey && (k === "I" || k === "J" || k === "C")) ||
      (e.ctrlKey && k === "U") ||
      (e.metaKey && e.altKey && (k === "I" || k === "J" || k === "C"));
    if (blocked) {
      e.preventDefault();
      e.stopPropagation();
    }
  });
})();
