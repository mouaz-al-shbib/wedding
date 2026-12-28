/**
 * Invitation logic: fills the page from config.js, then runs the intro video,
 * music, scroll animations and countdown.
 *
 * Every step is optional: without GSAP, or when the visitor prefers reduced
 * motion, the full invitation is still shown, just without animation.
 */
(function () {
  "use strict";

  /* ---------- Helpers ---------- */

  var $ =function (id) { return document.getElementById(id); };

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  // The "js" class hides elements in CSS so they can fade in on scroll.
  if (hasGsap && !reduced) document.body.classList.add("js");

  // The last part of the URL (/men/ or /women/) selects the data in config.js.
  var TYPE = location.pathname.replace(/\/+$/, "").split("/").pop().toLowerCase();
  if (TYPE !== "men" && TYPE !== "women") return;

  /* ---------- Content from config.js ---------- */

  function populate() {
    var v = CONFIG.venues[TYPE];

    document.querySelectorAll("[data-name]").forEach(function (el) {
      el.textContent = CONFIG.names[el.dataset.name];
    });

    setText("heroDate", CONFIG.dateDisplay);
    setText("namesDate", CONFIG.dateDisplay);
    setText("namesTime", v.timeDisplay);

    setText("venueHall", v.hall);
    setText("venueCity", v.city);
    // The map is centred on the hall, so the pin drawn over its centre marks it.
    $("venueMap").src = "https://www.google.com/maps?ll=" + v.location + "&z=16&hl=ar&output=embed";
    document.querySelectorAll("[data-directions]").forEach(function (link) {
      link.href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(v.location);
    });

    buildSchedule();

    setText("closingReminder", CONFIG.closingReminder);
  }

  function buildSchedule() {
    var list = $("scheduleList");
    var items = CONFIG.schedule[TYPE] || [];
    items.forEach(function (item) {
      var li = document.createElement("li");
      li.className = "schedule-item";

      var t = document.createElement("span");
      t.className = "schedule-time";
      t.textContent = item.time;

      var body = document.createElement("div");
      body.className = "schedule-body";

      var title = document.createElement("p");
      title.className = "schedule-title";
      title.textContent = item.title;
      body.appendChild(title);

      if (item.desc) {
        var d = document.createElement("p");
        d.className = "schedule-desc";
        d.textContent = item.desc;
        body.appendChild(d);
      }

      li.appendChild(t);
      li.appendChild(body);
      list.appendChild(li);
    });
  }

  /* ---------- Intro: welcome screen, video, then the story ---------- */

  function setupIntro() {
    var intro = $("intro");
    var video = $("introVideo");
    var welcome = $("introWelcome");
    if (!intro || !video || !welcome) { revealStory(true); return; }
    intro.hidden = false;
    window.__introReady = true;

    var opened = false;
    var started = false;
    var fallback = null;

    // Leaves the intro. Several events can trigger it, so it only runs once.
    function finish(e) {
      if (opened) return;
      opened = true;
      if (e && e.type === "touchend") e.preventDefault();
      if (fallback) clearTimeout(fallback);

      intro.remove();

      if (!hasGsap || reduced) {
        revealStory(true);
        return;
      }

      try { revealStory(false); } catch (err) {}
      try { buildScrollScenes(); } catch (err) {}
      try { setupMagic(); } catch (err) {}
      // Measure again once late images and fonts have settled.
      setTimeout(function () { try { ScrollTrigger.refresh(); } catch (err) {} }, 600);
    }

    // Must run inside a user gesture: browsers block sound without one.
    function enter(e) {
      if (started) return;
      started = true;
      if (e && e.type === "touchend") e.preventDefault();

      welcome.remove();
      video.hidden = false;
      startMusic();

      video.addEventListener("ended", finish);
      video.addEventListener("error", finish);

      // Never leave guests stuck on a stalled video: continue after 20 s, or
      // 4 s after the video should have ended once its length is known.
      fallback = setTimeout(finish, 20000);
      video.addEventListener("loadedmetadata", function () {
        clearTimeout(fallback);
        var seconds = isFinite(video.duration) ? video.duration : 8;
        fallback = setTimeout(finish, seconds * 1000 + 4000);
      });

      // Tapping skips the video. The delay ignores the tap that opened it.
      setTimeout(function () {
        video.addEventListener("click", finish);
        video.addEventListener("wheel", finish, { passive: true });
        video.addEventListener("touchend", finish, { passive: false });
      }, 400);

      var playAttempt = video.play();
      if (playAttempt && playAttempt.catch) playAttempt.catch(function () {});
    }

    welcome.addEventListener("click", enter);
    welcome.addEventListener("wheel", enter, { passive: true });
    welcome.addEventListener("touchend", enter, { passive: false });
    welcome.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") enter(); });
  }

  function revealStory(instant) {
    var story = $("story");
    story.hidden = false;
    window.__introReady = true;

    if (!hasGsap || reduced) {
      startCountdown();
      return;
    }

    try {
      gsap.from("#coupleImg", { scale: 1.16, duration: instant ? 0 : 2.4, ease: "power2.out" });
      gsap.from(".couple-frame", {
        opacity: 0, y: 40, rotationX: 8, transformPerspective: 900,
        duration: instant ? 0 : 1.5, ease: "power3.out",
        onComplete: setupCoupleParallax
      });
      gsap.from(".hero-copy > *", {
        opacity: 0, y: 22, duration: 1, delay: 0.5, stagger: 0.16, ease: "power3.out"
      });
    } catch (err) {}

    startCountdown();
  }

  /* ---------- Scroll animations ---------- */

  function setupCoupleParallax() {
    gsap.to(".couple-frame", {
      scrollTrigger: { trigger: "#sceneCouple", start: "top top", end: "bottom top", scrub: 1 },
      yPercent: -8, scale: 0.96, rotationX: 5, opacity: 0.35, ease: "none"
    });
  }

  function fadeUp(targets, trigger, opts) {
    opts = opts || {};
    gsap.to(targets, {
      scrollTrigger: {
        trigger: trigger,
        start: "top 80%"
      },
      opacity: 1,
      y: 0,
      duration: opts.duration || 1.0,
      ease: "power3.out",
      stagger: opts.stagger || 0
    });
  }

  function buildScrollScenes() {
    // Starting positions; the matching opacity:0 is in style.css under ".js".
    gsap.set(".verse, .scene-divider, .scene-title, .venue-hall, .venue-city, .closing-medallion, .closing-seal, .closing-dua, .closing-thanks, .closing-reminder", { y: 34 });
    gsap.set(".royal-name, .names-amp-ornament, .names-amp-bird, .names-date, .names-time", { y: 24 });
    gsap.set(".cd-grid", { y: 34, rotationX: -20, transformPerspective: 800, transformOrigin: "50% 100%" });
    gsap.set(".schedule-item", { y: 34, x: -12 });
    gsap.set(".venue-map-frame", { y: 34, rotationY: -10, transformPerspective: 1000, transformOrigin: "0% 50%" });

    document.querySelectorAll("#sceneText .verse").forEach(function (verse) {
      fadeUp(verse, verse, { duration: 1.1 });
    });
    document.querySelectorAll("#sceneText .scene-divider").forEach(function (d) {
      gsap.to(d, {
        scrollTrigger: { trigger: d, start: "top 88%" },
        opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power2.out"
      });
      gsap.from(d, { scale: 0.6, scrollTrigger: { trigger: d, start: "top 88%" }, duration: 0.9, ease: "power2.out" });
    });

    var namesSeq = ["#groomName", ".names-amp-bird", ".names-amp-ornament", "#brideName", "#namesDate", "#namesTime"];
    gsap.timeline({
      scrollTrigger: { trigger: "#sceneNames", start: "top 62%" }
    })
      .to(namesSeq.join(","), { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.28 })
      .from("#groomName", { scale: 0.85, rotationX: 12, transformPerspective: 900, duration: 1.1, ease: "power3.out" }, 0);
    gsap.from("#brideName", {
      scrollTrigger: { trigger: "#sceneNames", start: "top 62%" },
      scale: 0.85, rotationX: 12, transformPerspective: 900, duration: 1.1, ease: "power3.out", delay: 0.56
    });

    fadeUp("#sceneCountdown .scene-title", "#sceneCountdown");
    gsap.to(".cd-grid", {
      scrollTrigger: { trigger: "#sceneCountdown", start: "top 80%" },
      opacity: 1, y: 0, rotationX: 0, duration: 1.15, ease: "back.out(1.5)"
    });

    fadeUp("#sceneSchedule .scene-title", "#sceneSchedule");
    gsap.to(".schedule-item", {
      scrollTrigger: { trigger: ".schedule-list", start: "top 80%" },
      opacity: 1, y: 0, x: 0, duration: .85, ease: "power3.out", stagger: .16
    });

    fadeUp("#sceneVenue .scene-title", "#sceneVenue");
    fadeUp(".venue-hall, .venue-city", "#sceneVenue", { stagger: 0.15 });
    gsap.to(".venue-map-frame", {
      scrollTrigger: { trigger: ".venue-map-frame", start: "top 85%" },
      opacity: 1, y: 0, rotationY: 0, duration: 1.2, ease: "power3.out"
    });

    gsap.timeline({
      scrollTrigger: { trigger: "#sceneClosing", start: "top 65%" }
    })
      .to(".closing-medallion", { opacity: 1, y: 0, rotationY: 0, duration: 1.1, ease: "power3.out" })
      .from(".closing-medallion", { rotationY: 30, transformPerspective: 900 }, "<")
      .to(".closing-dua, .closing-olive, .closing-thanks, .closing-reminder",
        { opacity: 1, y: 0, duration: 1.0, ease: "power3.out", stagger: 0.22 }, "-=0.5")
      .to(".closing-seal", { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(2.2)" }, "-=0.15")
      .from(".closing-seal", { scale: 1.6 }, "<");

    ScrollTrigger.refresh();

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        try { ScrollTrigger.refresh(); } catch (err) {}
      }, 250);
    });
  }

  /* ---------- Decoration: gold dust, halo, swaying branches, title glow ---------- */

  function setupMagic() {
    if (!hasGsap || reduced) return;
    document.body.classList.add("story-open");

    var dust = $("dust");
    var COUNT = 18;
    for (var i = 0; i < COUNT; i++) {
      var m = document.createElement("span");
      m.className = "mote";
      var size = 2 + Math.random() * 5;
      m.style.width = size + "px";
      m.style.height = size + "px";
      m.style.left = (Math.random() * 100).toFixed(1) + "%";
      m.style.setProperty("--dx", (Math.random() * 90 - 45).toFixed(0) + "px");
      m.style.animationDuration = (16 + Math.random() * 20).toFixed(1) + "s";
      m.style.animationDelay = (-Math.random() * 26).toFixed(1) + "s";
      m.style.opacity = (0.25 + Math.random() * 0.5).toFixed(2);
      dust.appendChild(m);
    }

    var halo = $("magicHalo");
    gsap.to(halo, { scale: 1.18, opacity: .75, duration: 5.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(halo, {
      scrollTrigger: { start: 0, end: "max", scrub: 1.4 },
      yPercent: 26, ease: "none"
    });

    document.querySelectorAll("#sceneText > img.scene-divider").forEach(function (el, i) {
      gsap.to(el, {
        rotation: 1.6, duration: 6.5 + i * 0.7, ease: "sine.inOut",
        yoyo: true, repeat: -1, delay: i * 0.4
      });
    });
    gsap.set(".names-amp-ornament, .closing-olive", { scaleX: -1 });
    gsap.to(".names-amp-ornament", { rotation: -1.6, duration: 8.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.to(".closing-olive", { rotation: -1.6, duration: 7.2, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 0.8 });

    document.querySelectorAll(".scene-title, .royal-name, .verse-family").forEach(function (el) {
      ScrollTrigger.create({
        trigger: el, start: "top 82%",
        onEnter: function () {
          el.classList.add("lit");
          gsap.delayedCall(1.6, function () { el.classList.remove("lit"); });
        }
      });
    });
  }

  /* ---------- Countdown, replaced by a message once the wedding starts ---------- */

  function startCountdown() {
    var target = new Date(CONFIG.weddingISO).getTime();
    var end = new Date(CONFIG.weddingEndISO).getTime();
    var cells = { d: $("cdD"), h: $("cdH"), m: $("cdM"), s: $("cdS") };

    function setCell(el, val) {
      var text = String(val).padStart(2, "0");
      if (el.textContent === text) return;
      el.textContent = text;
      el.classList.remove("tick");
      void el.offsetWidth; // forces a reflow so the CSS animation restarts
      el.classList.add("tick");
    }
    function tick() {
      var now = Date.now();
      if (now >= target) {
        $("cdGrid").hidden = true;
        setText("cdTitle", now < end ? CONFIG.duringMessage : CONFIG.afterMessage);
        if (now >= end) clearInterval(timer);
        return;
      }
      var diff = target - now;
      setCell(cells.d, Math.floor(diff / 86400000));
      setCell(cells.h, Math.floor(diff % 86400000 / 3600000));
      setCell(cells.m, Math.floor(diff % 3600000 / 60000));
      setCell(cells.s, Math.floor(diff % 60000 / 1000));
    }
    var timer = setInterval(tick, 1000);
    tick();
  }

  /* ---------- Background music ---------- */

  // Replaced by setupMusic(); stays a no-op if music setup fails.
  var startMusic = function () {};

  function setupMusic() {
    var audio = $("bgMusic");
    var btn = $("musicBtn");
    var userStopped = false; // once a guest stops the music, never restart it for them
    var retryArmed = false;

    btn.hidden = false;

    function play() {
      try { if (audio.readyState === 0) audio.load(); } catch (e) {}

      var attempt = audio.play();
      if (!attempt || !attempt.then) { btn.setAttribute("aria-pressed", "true"); return; }

      attempt.then(function () {
        btn.setAttribute("aria-pressed", "true");
      }).catch(function () {
        btn.setAttribute("aria-pressed", "false");
        armRetry();
      });
    }

    // If the browser blocked playback, try again on the next tap or key press.
    function armRetry() {
      if (retryArmed) return;
      retryArmed = true;
      var evts = ["click", "touchend", "pointerdown", "keydown"];
      function once(e) {
        if (btn.contains(e.target)) return; // the button has its own handler
        evts.forEach(function (name) { window.removeEventListener(name, once); });
        retryArmed = false;
        if (userStopped) return;
        audio.pause();
        play();
      }
      evts.forEach(function (e) { window.addEventListener(e, once, { passive: true }); });
    }

    audio.addEventListener("pause", function () {
      if (!userStopped && !audio.ended) {
        btn.setAttribute("aria-pressed", "false");
        armRetry();
      }
    });

    startMusic = function () {
      if (userStopped) return;
      audio.pause();
      play();
    };

    btn.addEventListener("click", function () {
      if (audio.paused) {
        userStopped = false;
        play();
      } else {
        userStopped = true;
        audio.pause();
        btn.setAttribute("aria-pressed", "false");
      }
    });

    // Title and play/pause controls on the phone's lock screen.
    if ("mediaSession" in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: CONFIG.names.groom + " و " + CONFIG.names.bride,
        artist: "دعوة زفاف"
      });
      navigator.mediaSession.setActionHandler("play", function () {
        userStopped = false;
        play();
      });
      navigator.mediaSession.setActionHandler("pause", function () {
        audio.pause();
        userStopped = true;
        btn.setAttribute("aria-pressed", "false");
      });
    }
  }

  /* ---------- Start: each step is isolated so one failure can't block the page ---------- */

  try { populate(); } catch (e) {}
  try { setupMusic(); } catch (e) {}
  try { setupIntro(); } catch (e) {
    var g = $("intro"); if (g) g.remove();
    var st = $("story"); if (st) st.hidden = false;
  }
})();
