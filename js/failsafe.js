/**
 * Safety net: if main.js has not started the intro within 12 seconds (failed
 * download, script error), remove it and show the invitation text anyway.
 * main.js sets window.__introReady when everything is fine.
 */
(function () {
  setTimeout(function () {
    if (window.__introReady) return;
    var story = document.getElementById("story");
    if (story && story.hidden) {
      var intro = document.getElementById("intro");
      if (intro) intro.remove();
      story.hidden = false;
    }
  }, 12000);
})();
