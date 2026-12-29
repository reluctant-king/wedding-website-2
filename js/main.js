/* =====================================================================
   MISTY HILLS: Standalone unminified build
   Clean vanilla JS recovering all sections, animations, and interactions:
   - Cloud-parting 3D canvas intro (assets/clouds.webp) + soft wind gust
   - Multi-layer tea-garden sunrise panorama (far/far-s, mid/mid-s, near/near-s, mist)
   - God rays, flock of birds, scroll parallax, sunrise ridge ornaments
   - All sections in exact order + lightbox + live countdown + calendar export
   - Procedural marching-squares topographic contour map
   - Interactive RSVP card, bottom-left pill, and bottom-sheet modal (localStorage)
   - Scroll-progress hairline indicator + timeline progress trail
   ===================================================================== */
(function () {
  "use strict";

  /* -------------------------------------------------------------------
     1. INVITATION DATA (recovered verbatim from captured DOM dump)
     ------------------------------------------------------------------- */
  var INVITE = {
    title: "Wedding",
    blessing: "Śrī Gurubhyo Namaḥ",
    blessingImage: "assets/Divine Smile Ganeshaa.png",
    message:
      "With joyous hearts and the blessings of our parents, elders, and well-wishers, we invite you to share in our happiness as Lakshmi and Anandu unite in sacred matrimony at Neendoor.",
    cover: "assets/01.png",

    groom: "Anandu",
    groomFull: "Anandu",
    groomParents: "Son of Smt. Sudharma M. B. & Late Sri. Chandrasekharan B, Munduthara House, N. E. Ward, Vaikom P.O., Kottayam – 686141",
    groomPhoto: "assets/09.jpeg",

    bride: "Lakshmi",
    brideFull: "Lakshmi",
    brideParents: "Daughter of Smt. Manju Radhakrishnan & Sri. M. P. Radhakrishnan, Mannarakattil (H), Neendoor P.O., Kottayam",
    bridePhoto: "assets/06.jpeg",

    order: "bride",
    date: "2027-03-27",
    time: "12:02",
    endTime: "12:25",
    tz: "Asia/Kolkata",

    venue: "Sree Narayana Sharada Temple",
    address: "MGH5+RJV, Neendoor, Keralam 686601",
    city: "Neendoor",
    mapQuery: "MGH5+RJV, Neendoor, Keralam 686601",
    mapsLink: "https://maps.app.goo.gl/aQZvPPNr77YzshNB8",
    venueNote:
      "Join us at Sree Narayana Sharada Temple, Neendoor, as we celebrate each sacred moment. The venue is accessible via Ettumanoor and Vaikom roads.",
    dressCode: "Traditional Kerala attire is warmly welcomed.",
    hashtag: "#LakshmiAndAnandu",

    events: [
      {
        name: "Temple Rituals & Traditional Welcome",
        date: "2027-03-27",
        time: "11:00",
        venue: "Temple Courtyard",
        note: "Panchavadyam & Thalappoli — arrival of the groom's party and a warm welcome at the temple precincts.",
      },
      {
        name: "Subha Muhoortham & Thalikettu",
        date: "2027-03-27",
        time: "12:02",
        end: "12:25",
        venue: "Auspicious Hour",
        note: "The sacred tying of the Thaali and exchange of floral garlands in the divine presence of Sree Narayana Gurudeva.",
      },
      {
        name: "Traditional Kerala Sadhya Feast",
        date: "2027-03-27",
        time: "12:30",
        venue: "Banana Leaf Feast",
        note: "Following the Muhoortham, join us for a grand Kerala Sadhya with classic curries and Payasam.",
      },
    ],

    travel: [
      {
        title: "Wedding Temple",
        text: "Sree Narayana Sharada Temple, MGH5+RJV, Neendoor, Keralam 686601",
      },
      {
        title: "Bride's Residence",
        text: "Mannarakattil (H), Neendoor P.O., Kottayam",
      },
      {
        title: "Groom's Residence",
        text: "Munduthara House, N. E. Ward, Vaikom P.O., Kottayam – 686141",
      },
    ],

    story: [
      {
        when: "27 March 2027",
        title: "A sacred beginning",
        text: "Two families united in grace as Lakshmi and Anandu begin their new journey together.",
      },
      {
        when: "Neendoor",
        title: "Celebrating together",
        text: "Join us for the temple rituals, Subha Muhoortham and the traditional Kerala Sadhya.",
      },
    ],

    gallery: [
      "assets/01.png",
      "assets/02.png",
      "assets/03.jpeg",
      "assets/04.png",
      "assets/Divine Smile Ganeshaa.png",
      "assets/IMG-20260502-WA0030.jpg.jpeg",
      "assets/IMG-20260508-WA0059.jpg.jpeg",
      "assets/IMG-20260508-WA0087.jpg.jpeg",
      "assets/IMG-20260723-WA0015.jpg.jpeg",
      "assets/IMG-20260723-WA0024.jpg.jpeg",
      "assets/WhatsApp Image 2026-12-29 at 7.45.54 PM.jpeg",
      "assets/WhatsApp Image 2026-12-29 at 7.45.55 PM.jpeg",
    ],

    families: [
      "Mannarakattil & Munduthara Elders — “May Sree Narayana Gurudeva bless Lakshmi and Anandu with lifelong harmony, health, and prosperity.”",
      "Vaikom Friends & Cousins — “Counting down the days to celebrate with you both in Neendoor! Wishing you endless happiness together.”",
      "Neendoor Well-Wishers — “Heartiest congratulations to both families on this auspicious union.”",
    ],

    contacts: [],

    music: {
      url: "Music/A Soft Dream - Hesham Abdul Wahab.mp3",
      credit: "Music: \u201cA Soft Dream\u201d \u2014 Hesham Abdul Wahab",
    },

    rsvpNote: "Kindly confirm your attendance and leave a heartfelt wish for Lakshmi & Anandu.",
    rsvpBy: "",
  };

  /* -------------------------------------------------------------------
     2. SMALL UTILITIES (replacing kit.js & core.js helpers)
     ------------------------------------------------------------------- */
  var params = new URLSearchParams(location.search);
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function nl2br(s) { return esc(s).replace(/\n/g, "<br>"); }
  function str(v) { return v == null ? "" : String(v).trim(); }
  function has(v) { return str(v) !== ""; }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function sstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function r1(n) { return Math.round(n * 10) / 10; }
  function pad2(n) { return String(n).padStart(2, "0"); }
  function initial(s) { return (str(s)[0] || "").toUpperCase(); }
  function reduced() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function introAllowed() { return !params.has("nointro"); }

  function rng(seed) {
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Timezone-safe date/time helpers */
  function tzOffset(date, time, zone) {
    try {
      var y = String(date).split("-").map(Number);
      var hm = String(time || "00:00").split(":").map(Number);
      var guess = Date.UTC(y[0], y[1] - 1, y[2], hm[0] || 0, hm[1] || 0);
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: zone || "Asia/Kolkata",
        hourCycle: "h23",
        year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
      }).formatToParts(new Date(guess));
      var get = function (t) { return +parts.find(function (p) { return p.type === t; }).value; };
      var shown = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour") % 24, get("minute"));
      var diff = Math.round((shown - guess) / 60000);
      var abs = Math.abs(diff);
      return (diff >= 0 ? "+" : "-") + pad2(Math.floor(abs / 60)) + ":" + pad2(abs % 60);
    } catch (e) {
      return "+05:30";
    }
  }
  function toIso(date, time, zone) {
    if (!date) return "";
    return date + "T" + (time || "00:00") + ":00" + tzOffset(date, time, zone);
  }
  function ymd(date) {
    var p = String(date || "").split("-").map(Number);
    return p[0] && p[1] && p[2] ? p : null;
  }
  function fmtDate(date, opts) {
    if (!ymd(date)) return str(date);
    var p = ymd(date);
    var o = Object.assign({}, opts || { weekday: "long", day: "numeric", month: "long", year: "numeric" }, { timeZone: "UTC" });
    return new Intl.DateTimeFormat("en-GB", o).format(new Date(Date.UTC(p[0], p[1] - 1, p[2])));
  }
  function fmtTime(time) {
    if (!time || !/^\d{1,2}:\d{2}/.test(time)) return str(time);
    var hm = time.split(":").map(Number);
    var ap = hm[0] >= 12 ? "PM" : "AM";
    return (hm[0] % 12 || 12) + ":" + pad2(hm[1]) + " " + ap;
  }
  function timeRange(t, end) {
    return has(t) ? fmtTime(t) + (has(end) ? " \u2013 " + fmtTime(end) : "") : "";
  }
  function today(zone) {
    try { return new Intl.DateTimeFormat("en-CA", { timeZone: zone || "Asia/Kolkata" }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  /* Maps & Calendar links */
  function mapsUrl(q) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q || "");
  }
  function mapsEmbed(q) {
    return "https://maps.google.com/maps?q=" + encodeURIComponent(q || "") + "&t=k&z=17&output=embed";
  }
  function directionsUrl() {
    return str(D.mapsLink) || mapsUrl(MAPQ);
  }
  function calStamp(ev, isEnd) {
    var start = new Date(toIso(ev.date, ev.time || "10:00", ev.tz));
    var stop = ev.endTime ? new Date(toIso(ev.date, ev.endTime, ev.tz)) : new Date(start.getTime() + 3 * 3600e3);
    if (stop <= start) stop = new Date(stop.getTime() + 86400e3);
    return (isEnd ? stop : start).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  }
  function googleCal(ev) {
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(ev.title || "") +
      "&dates=" + calStamp(ev, false) + "/" + calStamp(ev, true) +
      "&details=" + encodeURIComponent((ev.details || "") + "\n" + location.href.split("#")[0]) +
      "&location=" + encodeURIComponent(ev.location || "");
  }
  function downloadIcs(ev) {
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//misty-hills//invite//EN",
      "BEGIN:VEVENT",
      "UID:" + Date.now() + "@misty-hills",
      "DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""),
      "DTSTART:" + calStamp(ev, false),
      "DTEND:" + calStamp(ev, true),
      "SUMMARY:" + String(ev.title || "").replace(/[,;]/g, "\\$&"),
      "LOCATION:" + String(ev.location || "").replace(/[,;]/g, "\\$&"),
      "DESCRIPTION:" + String((ev.details || "") + " " + location.href.split("#")[0]).replace(/[,;]/g, "\\$&").replace(/\n/g, "\\n"),
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    var blob = new Blob([lines.join("\r\n")], { type: "text/calendar" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lakshmi-and-anandu-wedding.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function telHref(phone) {
    return "tel:" + String(phone || "").replace(/[^\d+]/g, "");
  }
  function waHref(phone, text) {
    var n = String(phone || "").replace(/\D/g, "");
    if (n.indexOf("00") === 0) n = n.slice(2);
    if (n.length === 11 && n.charAt(0) === "0") n = n.slice(1);
    if (n.length === 10) n = "91" + n;
    if (text && GUEST && text.indexOf(GUEST) < 0) text += "\n\u2014 " + GUEST;
    return "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* Toast */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "wvk-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-on"); }, 2600);
  }

  /* Share */
  function share(opts) {
    opts = opts || {};
    var url = location.href.split("#")[0];
    try {
      var u = new URL(url);
      ["nointro", "preview", "v", "to"].forEach(function (k) { u.searchParams.delete(k); });
      url = u.href;
    } catch (e) {}
    if (navigator.share) {
      navigator.share({ title: opts.title || document.title, text: opts.text || "", url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(
        function () { toast("Link copied"); },
        function () { window.open("https://wa.me/?text=" + encodeURIComponent((opts.text ? opts.text + "\n" : "") + url), "_blank", "noopener"); }
      );
    } else {
      window.open("https://wa.me/?text=" + encodeURIComponent((opts.text ? opts.text + "\n" : "") + url), "_blank", "noopener");
    }
  }

  /* Audio player with mobile gesture unlock */
  function createMusicPlayer(btn, url, volume) {
    if (!btn || !url) {
      if (btn) btn.hidden = true;
      return { play: function () {}, pause: function () {} };
    }
    var a = new Audio();
    a.src = url;
    a.loop = true;
    a.preload = "none";
    a.volume = volume == null ? 0.5 : volume;
    var want = false, unlocked = false;

    function set(on) {
      btn.classList.toggle("is-playing", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Pause music" : "Play music");
    }
    function play() {
      want = true;
      var p = a.play();
      if (p && p.then) p.then(function () { unlocked = true; set(true); }, function () { set(false); });
    }
    function pause() {
      want = false;
      a.pause();
      set(false);
    }
    function unlock() {
      if (want && a.paused) { play(); return; }
      if (unlocked || want || !a.paused) return;
      unlocked = true;
      a.muted = true;
      var p = a.play();
      var done = function () {
        if (!want) { a.pause(); try { a.currentTime = 0; } catch (e) {} }
        a.muted = false;
      };
      if (p && p.then) p.then(done, function () { a.muted = false; unlocked = false; });
      else done();
    }
    ["pointerup", "touchend", "click", "keydown"].forEach(function (t) {
      document.addEventListener(t, unlock, { capture: true, passive: true });
    });
    btn.hidden = false;
    set(false);
    btn.addEventListener("click", function () { a.paused ? play() : pause(); });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && !a.paused) { a.pause(); a._resume = true; }
      else if (!document.hidden && a._resume) { a._resume = false; play(); }
    });
    return { play: play, pause: pause, audio: a };
  }

  /* Lightbox */
  function openLightbox(srcs, start) {
    var i = start || 0, last = document.activeElement;
    var el = document.createElement("div");
    el.className = "wvk-lb";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Photo viewer");
    el.innerHTML =
      '<img alt="">' +
      '<button class="x" type="button" aria-label="Close">&times;</button>' +
      (srcs.length > 1
        ? '<button class="p" type="button" aria-label="Previous photo">&#8249;</button>' +
          '<button class="n" type="button" aria-label="Next photo">&#8250;</button>'
        : "") +
      '<div class="c"></div>';
    document.body.appendChild(el);
    var img = $("img", el), cap = $(".c", el);
    function show() {
      img.src = srcs[i];
      cap.textContent = srcs.length > 1 ? (i + 1) + " / " + srcs.length : "";
    }
    function go(d) { i = (i + d + srcs.length) % srcs.length; show(); }
    function close() {
      el.classList.remove("is-open");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { el.remove(); }, 250);
      if (last && last.focus) last.focus();
    }
    function onKey(e) {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    }
    el.addEventListener("click", function (e) {
      if (e.target === el || e.target.classList.contains("x")) close();
      else if (e.target.classList.contains("p")) go(-1);
      else if (e.target.classList.contains("n")) go(1);
    });
    var sx = null;
    el.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (sx == null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      sx = null;
    });
    document.addEventListener("keydown", onKey);
    show();
    requestAnimationFrame(function () { el.classList.add("is-open"); $(".x", el).focus(); });
  }

  /* Scroll reveal */
  function reveal(selector) {
    var els = $$(selector || "[data-reveal], .rv");
    if (reduced() || !("IntersectionObserver" in window)) {
      els.forEach(function (e) { e.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* Lazy iframe loader (loads Google Maps embed when scrolled close) */
  function lazyFrames() {
    var load = function (f) { f.src = f.getAttribute("data-src"); f.removeAttribute("data-src"); };
    var io = "IntersectionObserver" in window
      ? new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { io.unobserve(e.target); load(e.target); }
          });
        }, { rootMargin: "400px 0px" })
      : null;
    $$("iframe[data-src]").forEach(function (f) { io ? io.observe(f) : load(f); });
  }

  function imgTag(src, alt) {
    return '<img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy" decoding="async">';
  }

  /* -------------------------------------------------------------------
     3. DERIVED STATE
     ------------------------------------------------------------------- */
  var D = INVITE;
  var A = { role: "groom", name: D.groom, full: D.groomFull, parents: D.groomParents, photo: D.groomPhoto };
  var B = { role: "bride", name: D.bride, full: D.brideFull, parents: D.brideParents, photo: D.bridePhoto };
  var PAIR = D.order === "bride" ? [B, A] : [A, B];
  var NAMES = [PAIR[0].name, PAIR[1].name].filter(has);
  var NAMES_TXT = NAMES.join(" & ");
  var GUEST = (params.get("to") || "").replace(/\s+/g, " ").trim().slice(0, 60);
  var MAPQ = str(D.mapQuery || [D.venue, D.city].filter(has).join(", ") || D.address);
  var START = D.date ? toIso(D.date, D.time || "00:00", D.tz) : "";
  var REDUCED = reduced();
  var player = null;

  var MAIN_EV = {
    title: (D.title || "Wedding") + (NAMES_TXT ? " \u00b7 " + NAMES_TXT : ""),
    date: D.date,
    time: D.time,
    endTime: D.endTime,
    tz: D.tz,
    location: [D.venue, D.address].filter(has).join(", "),
    details: str(D.message),
  };

  /* Landscape layer coordinates as fractions of the 1600x1200 frame */
  var LAY = {
    far: [0, 160 / 1200, 1100 / 1600, 229 / 1200],
    mid: [0, 60 / 1200, 1, 829 / 1200],
    near: [0, 469 / 1200, 1, 731 / 1200],
  };
  var HZ = 186 / 1200;
  var SUNX = 0.36;
  var S0 = 0.93;

  /* -------------------------------------------------------------------
     4. ICONS & SHARED MARKUP
     ------------------------------------------------------------------- */
  var ICONS = {
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    pin: '<path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    nav: '<path d="M3 11l18-8-8 18-2-8z"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    wa: '<path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.6 18.6z"/><path d="M9.3 8.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.6 1.4c.1.2 0 .4-.1.6l-.5.6c.6 1.2 1.6 2.1 2.8 2.7l.6-.6c.2-.2.4-.2.6-.1l1.4.7c.3.1.3.3.3.5 0 .4-.2 1-.7 1.2-.6.3-1.5.3-2.8-.3a8 8 0 0 1-3.5-3.4c-.6-1.2-.5-2.3-.5-3z"/>',
    share: '<circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>',
    dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    plane: '<path d="M10.5 13.5L3 11l1.5-1.5 8 .5 4.5-4.5c1-1 2.6-1.2 3.2-.6.6.6.4 2.2-.6 3.2L15 12.6l.5 8L14 22l-2.5-7.5L8 18v2.5L6.5 22l-1-3.5L2 17.5 3.5 16H6z"/>',
    train: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4"/><circle cx="9" cy="14" r=".6"/><circle cx="15" cy="14" r=".6"/>',
    car: '<path d="M4 16v-3l2-5h12l2 5v3z"/><path d="M4 16v3h3v-3M17 16v3h3v-3M4 13h16"/><circle cx="8" cy="14.6" r=".6"/><circle cx="16" cy="14.6" r=".6"/>',
    bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    road: '<path d="M7 21c0-5 10-6 10-11 0-3-3-5-6-7"/><path d="M12 21c0-3 6-5 6-9" opacity=".5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    shirt: '<path d="M8 3l-5 3 2 4 2-1v12h10V9l2 1 2-4-5-3c-.5 1.5-2 2.5-4 2.5S8.5 4.5 8 3z"/>',
  };
  var R_ICON = {
    yes: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    no: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7.5 8.5 6 8.5-6"/></svg>',
    orn: '<svg class="wv-rsvp-orn" viewBox="0 0 120 14" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true"><path d="M2 7h44M74 7h44"/><path d="M60 1.5 65.5 7 60 12.5 54.5 7Z" fill="currentColor" stroke="none"/><circle cx="49" cy="7" r="1.6" fill="currentColor" stroke="none"/><circle cx="71" cy="7" r="1.6" fill="currentColor" stroke="none"/></svg>',
  };

  function icon(n) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || ICONS.info) + "</svg>";
  }
  function tipIcon(t) {
    var s = (str(t.title) + " " + str(t.text)).toLowerCase();
    if (/\b(air|airport|fly|flight|flights|plane)\b/.test(s)) return "plane";
    if (/train|rail|station|metro/.test(s)) return "train";
    if (/stay|hotel|room|resort|homestay|accommodation|book/.test(s)) return "bed";
    if (/weather|cold|warm|rain|jacket|sweater|shawl|\u00b0|climate|temperature/.test(s)) return "sun";
    if (/road|bend|drive|hairpin|route/.test(s)) return "road";
    if (/taxi|cab|car|bus|parking|shuttle/.test(s)) return "car";
    return "info";
  }

  var RIDGE = "M0 23.5L9 22.8L18 23.6L27 23.1L36 23.9L45 23.4L53 22.6L60 21.8L66 20.2L71 17.6L75 14.8L79 13.4L84 13.8L89 13.1L93 11.6L96 9.4L99 8.6L102 9.9L105 9.3L109 7.6L113 5.4L117 3.6L120 2.8";
  function ornament() {
    return '<span class="orn" aria-hidden="true"><svg viewBox="0 0 120 30" focusable="false">' +
      '<circle class="orn-sun" cx="44" cy="24" r="6.2"/>' +
      '<path class="orn-fill" d="' + RIDGE + 'V30H0Z"/>' +
      '<path class="orn-line" d="' + RIDGE + '"/></svg></span>';
  }
  function sectionHead(kick, title, id, light) {
    return '<header class="sh' + (light ? " sh--light" : "") + '" data-reveal>' +
      ornament() +
      (kick ? '<p class="sh-kick">' + esc(kick) + "</p>" : "") +
      '<h2 class="sh-title" id="' + id + '">' + esc(title) + "</h2></header>";
  }
  function mist(cls) {
    return '<div class="mist ' + (cls || "") + '" aria-hidden="true"><i class="m1"></i><i class="m2"></i></div>';
  }
  function namesHTML(tag, cls, ghost) {
    var amp = '<span class="amp" aria-hidden="true">&amp;</span><span class="vh"> and </span>';
    return "<" + tag + ' class="names ' + cls + '" data-fit>' + NAMES.map(function (n, i) {
      return '<span class="nm" style="--i:' + i + '">' +
        (ghost ? '<span class="nm-g" aria-hidden="true">' + esc(n) + "</span>" : "") +
        esc(n) + "</span>";
    }).join(amp) + "</" + tag + ">";
  }

  /* -------------------------------------------------------------------
     5. LANDSCAPE (8 WebP layers: clouds, far, far-s, mid, mid-s, mist, near, near-s)
     ------------------------------------------------------------------- */
  function pic(name, box) {
    var st = "left:" + r1(box[0] * 100) + "%;top:" + r1(box[1] * 1000) / 10 + "%;width:" + r1(box[2] * 1000) / 10 + "%;height:" + r1(box[3] * 1000) / 10 + "%";
    return '<picture>' +
      '<source media="(min-width: 760px)" srcset="assets/' + name + '.webp">' +
      '<img class="lay lay-' + name + '" src="assets/' + name + '-s.webp" alt="" decoding="async" draggable="false" style="' + st + '">' +
      "</picture>";
  }
  function band(cls, top, h, o, dur, dir) {
    return '<i class="band ' + cls + '" style="top:' + top + "%;height:" + h + "%;--o:" + o + '">' +
      '<b style="animation-duration:' + dur + "s" + (dir < 0 ? ";animation-direction:reverse" : "") + '"></b></i>';
  }
  function rays(seed) {
    var r = rng(seed), a = 0, st = [];
    while (a < 360) {
      var gap = 5 + r() * 14, w = 2 + r() * 6;
      var low = a > 62 && a < 298 ? 1 : 0.22;
      var al = ((0.1 + r() * 0.36) * low).toFixed(3);
      st.push(
        "rgba(255,232,196,0) " + r1(a) + "deg",
        "rgba(255,232,196," + al + ") " + r1(a + w / 2) + "deg",
        "rgba(255,232,196,0) " + r1(a + w) + "deg"
      );
      a += w + gap;
    }
    return "conic-gradient(from 0deg at var(--sx) var(--sy)," + st.join(",") + ")";
  }
  function scape(kind) {
    var isHero = kind === "hero";
    return '<div class="scape scape--' + kind + '" aria-hidden="true">' +
      '<div class="sky"><i class="sky-day"></i><i class="sky-dawn"></i></div>' +
      '<div class="frame">' +
        '<div class="pl" data-k=".44"><div class="op op-sun"><div class="sun"><i class="sun-halo"></i><i class="sun-disc"></i></div></div></div>' +
        '<div class="pl" data-k=".32"><div class="op op-far">' + pic("far", LAY.far) + band("bd-f", 18.5, 7, 0.55, 140, -1) + "</div></div>" +
        '<div class="pl" data-k=".32"><div class="op op-glow"><i class="sun-haze"></i></div></div>' +
        '<div class="pl" data-k=".2"><div class="op op-mid">' + pic("mid", LAY.mid) +
          band("bd-a", 21.5, 9, 0.7, 110, 1) + band("bd-b", 52, 13, 0.9, 80, -1) + "</div></div>" +
        '<div class="pl" data-k=".08"><div class="op op-near">' + pic("near", LAY.near) + band("bd-c", 72, 12, 0.45, 60, 1) + "</div></div>" +
      "</div>" +
      '<i class="rays"><i style="background:' + rays(3) + '"></i><i style="background:' + rays(11) + '"></i></i>' +
      '<i class="warm"></i><i class="cool"></i>' +
      (isHero ? '<canvas class="birds"></canvas>' : "") +
      '<div class="scape-foot">' + mist("mist--foot") + "</div>" +
      "</div>";
  }

  /* -------------------------------------------------------------------
     6. SECTION RENDERERS
     ------------------------------------------------------------------- */
  function renderHero() {
    var dateHTML = D.date
      ? '<p class="h-date"><span>' + esc(fmtDate(D.date, { weekday: "long" })) + '</span><i aria-hidden="true"></i><span>' + esc(fmtDate(D.date, { day: "numeric", month: "long", year: "numeric" })) + "</span></p>"
      : "";
    return '<section class="hero is-pre" id="top" aria-label="Invitation">' +
      scape("hero") +
      '<div class="hero-in">' +
        '<div class="h-text">' +
          (GUEST ? '<p class="h-greet">Dear <b>' + esc(GUEST) + "</b>,</p>" : "") +
          '<p class="h-kick">Together with their families</p>' +
          '<div class="h-namebox">' + namesHTML("h1", "h-names", true) + '<div class="nm-veil" aria-hidden="true"><i></i><i></i></div></div>' +
          '<p class="h-sub">invite you to their wedding</p>' +
          dateHTML +
          '<p class="h-place">' + icon("pin") + "<span>" + esc(D.city) + "</span></p>" +
        "</div>" +
        '<button class="cue" type="button" aria-label="Scroll to the invitation"><span>Enter the invitation</span><i aria-hidden="true"></i></button>' +
      "</div></section>";
  }

  function renderInvitation() {
    var ph = has(D.cover)
      ? '<figure class="inv-ph mc" data-reveal>' + imgTag(D.cover, NAMES_TXT) + "</figure>"
      : "";
    return '<section class="sec inv" aria-labelledby="invT">' +
      mist("mist--top") +
      '<div class="wrap">' +
        '<p class="bless" data-reveal>' + esc(D.blessing) + "</p>" +
        (has(D.blessingImage) ? '<figure class="bless-img" data-reveal>' + imgTag(D.blessingImage, "") + "</figure>" : "") +
        sectionHead("With joy in our hearts", "You are invited", "invT") +
        '<div class="inv-grid has-ph">' + ph +
          '<div class="inv-body">' +
            '<p class="inv-msg mc" data-reveal>' + nl2br(D.message) + "</p>" +
            '<p class="inv-sign" data-reveal style="--d:.15s"><i aria-hidden="true"></i><span>' + esc(NAMES_TXT) + '</span><i aria-hidden="true"></i></p>' +
          "</div></div>" +
      "</div>" +
      '<div class="ridges" data-par=".12" aria-hidden="true"><i></i></div></section>';
  }

  function renderCouple() {
    var card = function (p, i) {
      var art = has(p.photo)
        ? '<figure class="cp-ph">' + imgTag(p.photo, p.full) + "</figure>"
        : '<div class="cp-ph cp-mono" aria-hidden="true"><b>' + esc(initial(p.name)) + "</b>" + ornament() + "</div>";
      return '<article class="cp cp--' + (i ? "b" : "a") + ' mc" data-reveal style="--d:' + i * 0.15 + 's">' +
        art +
        '<div class="cp-text">' +
          '<p class="cp-role">' + (p.role === "bride" ? "The Bride" : "The Groom") + "</p>" +
          '<h3 class="cp-name">' + esc(p.full) + "</h3>" +
          '<p class="cp-par">' + esc(p.parents) + "</p>" +
        "</div></article>";
    };
    return '<section class="sec cpl" aria-labelledby="cplT"><div class="wrap">' +
      sectionHead("Two hearts, one journey", "The couple", "cplT") +
      '<div class="cp-grid">' +
        card(PAIR[0], 0) +
        '<div class="cp-amp" aria-hidden="true" data-reveal>&amp;</div>' +
        card(PAIR[1], 1) +
      "</div></div></section>";
  }

  function renderCeremony() {
    var dateBlock =
      '<div class="cer-date">' +
        '<span class="cer-wd">' + esc(fmtDate(D.date, { weekday: "long" })) + "</span>" +
        '<b class="cer-day">' + esc(fmtDate(D.date, { day: "numeric" })) + "</b>" +
        '<span class="cer-my">' + esc(fmtDate(D.date, { month: "long", year: "numeric" })) + "</span>" +
      "</div>";
    return '<section class="sec cer" aria-labelledby="cerT"><div class="wrap">' +
      sectionHead("Save the date", D.title, "cerT") +
      '<article class="cer-card mc" data-reveal>' + dateBlock +
        '<div class="cer-info">' +
          '<p class="cer-time">' + icon("clock") + "<span>" + esc(timeRange(D.time, D.endTime)) + "</span></p>" +
          '<h3 class="cer-venue">' + esc(D.venue) + "</h3>" +
          '<p class="cer-addr">' + nl2br(D.address) + "</p>" +
          '<div class="btns">' +
            '<a class="btn btn--sun" href="' + esc(directionsUrl()) + '" target="_blank" rel="noopener">' + icon("nav") + "Directions</a>" +
            '<a class="btn btn--tea" href="' + esc(googleCal(MAIN_EV)) + '" target="_blank" rel="noopener">' + icon("cal") + "Google Calendar</a>" +
            '<button class="btn btn--line" type="button" data-ics>' + icon("dl") + "Apple / Outlook</button>" +
          "</div>" +
        "</div></article></div></section>";
  }

  function renderCountdown() {
    var unit = function (k, label) {
      return '<div class="cd-u"><b class="cd-n"><span data-cd="' + k + '">00</span></b><span class="cd-l">' + label + "</span></div>";
    };
    return '<section class="cd anim-zone" aria-labelledby="cdT">' +
      '<div class="cd-bg" data-par="-.12" aria-hidden="true"></div>' +
      '<i class="cd-shade" aria-hidden="true"></i>' +
      mist("mist--cd") + mist("mist--cd2") +
      '<div class="wrap" data-reveal>' +
        '<p class="cd-kick">Counting Down to Subha Muhoortham</p>' +
        '<h2 class="cd-title" id="cdT">Until the sacred hour</h2>' +
        '<div class="cd-grid" role="timer" aria-live="off">' +
          unit("d", "Days") + unit("h", "Hours") + unit("m", "Minutes") + unit("s", "Seconds") +
        "</div>" +
        '<p class="cd-done" hidden></p>' +
      "</div></section>";
  }

  function renderEvents() {
    var list = D.events.slice();
    list.push({ name: D.title, date: D.date, time: D.time, end: D.endTime, venue: D.venue, note: "", main: true });
    list.sort(function (a, b) {
      return ((a.date || "9999") + (a.time || "99")).localeCompare((b.date || "9999") + (b.time || "99"));
    });
    return '<section class="sec ev" aria-labelledby="evT">' + mist("mist--top") +
      '<div class="wrap">' + sectionHead("Join us for every moment", "The celebrations", "evT") +
      '<div class="ev-route"><i class="ev-trail" aria-hidden="true"><b></b><s></s></i><ol class="ev-list">' +
      list.map(function (e, i) {
        var cal = googleCal({
          title: e.name + " \u00b7 " + NAMES_TXT,
          date: e.date,
          time: e.time,
          endTime: e.end,
          tz: D.tz,
          location: e.venue || [D.venue, D.address].filter(has).join(", "),
        });
        return '<li class="ev-i' + (e.main ? " is-main" : "") + '" data-reveal style="--d:' + (i % 3) * 0.08 + 's">' +
          '<div class="ev-when" aria-hidden="true">' +
            "<b>" + esc(fmtDate(e.date, { day: "numeric" })) + "</b>" +
            "<span>" + esc(fmtDate(e.date, { month: "short" })) + "</span>" +
            "<span>" + esc(fmtDate(e.date, { weekday: "short" })) + "</span>" +
          "</div>" +
          '<article class="ev-card mc">' +
            (e.main ? '<p class="ev-tag">The main ceremony</p>' : "") +
            '<h3 class="ev-name">' + esc(e.name) + "</h3>" +
            '<p class="ev-meta">' + icon("clock") + "<span>" + esc([fmtDate(e.date, { weekday: "long", day: "numeric", month: "long" }), timeRange(e.time, e.end)].filter(Boolean).join(" \u00b7 ")) + "</span></p>" +
            '<p class="ev-meta">' + icon("pin") + "<span>" + esc(e.venue || D.venue) + "</span></p>" +
            (has(e.note) ? '<p class="ev-note">' + esc(e.note) + "</p>" : "") +
            '<a class="ev-cal" href="' + esc(cal) + '" target="_blank" rel="noopener" aria-label="Add ' + esc(e.name) + ' to Google Calendar">' + icon("cal") + "<span>Add to calendar</span></a>" +
          "</article></li>";
      }).join("") +
      "</ol></div></div></section>";
  }

  function renderTravel() {
    return '<section class="sec trv" aria-labelledby="trvT">' +
      '<canvas class="topo" aria-hidden="true"></canvas>' +
      '<div class="wrap">' + sectionHead("Sacred Venue & Residences", "Neendoor · Kottayam", "trvT") +
      '<ul class="trv-grid trv-n' + Math.min(D.travel.length, 5) + '">' +
      D.travel.map(function (t, i) {
        return '<li class="trv-c mc" data-reveal style="--d:' + (i % 3) * 0.1 + 's">' +
          '<span class="trv-ico" aria-hidden="true">' + icon(tipIcon(t)) + "</span>" +
          '<div class="trv-t"><h3>' + esc(t.title) + "</h3><p>" + nl2br(t.text) + "</p></div></li>";
      }).join("") +
      "</ul></div></section>";
  }

  function renderVenue() {
    return '<section class="sec venue" aria-labelledby="vnT">' + mist("mist--top") +
      '<div class="wrap">' + sectionHead("Wedding Temple Venue", "Sree Narayana Sharada Temple", "vnT") +
      '<div class="vn-grid">' +
        '<div class="vn-card mc" data-reveal>' +
          '<p class="vn-k">' + icon("pin") + "<span>Where we gather</span></p>" +
          '<h3 class="vn-name">' + esc(D.venue) + "</h3>" +
          '<p class="vn-addr">' + nl2br(D.address) + "</p>" +
          '<div class="vn-note"><p class="vn-note-k">Good to know</p><p>' + nl2br(D.venueNote) + "</p></div>" +
          '<div class="btns"><a class="btn btn--tea" href="' + esc(directionsUrl()) + '" target="_blank" rel="noopener">' + icon("nav") + "Get directions</a></div>" +
        "</div>" +
        '<div class="vn-map mc" data-reveal>' +
          '<iframe data-src="' + esc(mapsEmbed(MAPQ)) + '" title="Map: ' + esc(D.venue) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        "</div>" +
      "</div></div></section>";
  }

  function renderDress() {
    return '<section class="sec dress" aria-labelledby="drT"><div class="wrap narrow">' +
      '<div class="dr-card mc" data-reveal>' +
        '<span class="dr-ico" aria-hidden="true">' + icon("shirt") + "</span>" +
        '<div><p class="dr-k">What to wear</p><h2 class="dr-t" id="drT">Dress code</h2><p class="dr-v">' + esc(D.dressCode) + "</p></div>" +
      "</div></div></section>";
  }

  function renderStory() {
    var roman = ["i", "ii", "iii", "iv", "v", "vi"];
    return '<section class="sec story" aria-labelledby="stT">' + mist("mist--top") +
      '<div class="wrap">' + sectionHead("A Gallery of Memories", "Our Moments", "stT") +
      '<ol class="st-list st-n' + Math.min(D.story.length, 4) + '">' +
      D.story.map(function (s, i) {
        return '<li class="st mc" data-reveal style="--d:' + (i % 3) * 0.12 + 's">' +
          '<span class="st-no" aria-hidden="true">' + roman[i] + "</span>" +
          '<p class="st-when">' + esc(s.when) + "</p>" +
          '<h3 class="st-title">' + esc(s.title) + "</h3>" +
          '<p class="st-p">' + nl2br(s.text) + "</p></li>";
      }).join("") +
      "</ol></div></section>";
  }

  function renderGallery() {
    var n = D.gallery.length;
    return '<section class="sec gal anim-zone" aria-labelledby="galT">' + mist("mist--gal") +
      '<div class="wrap">' + sectionHead("A Gallery of Memories", "Our Moments", "galT", true) +
      '<ul class="gal-grid gal-n' + Math.min(n, 5) + '">' +
      D.gallery.map(function (src, i) {
        var tall = n > 2 && (i % 6 === 0 || i % 6 === 4);
        return '<li class="ph' + (tall ? " ph--tall" : "") + '">' +
          '<button class="ph-btn mc rv" type="button" data-i="' + i + '" style="--d:' + (i % 4) * 0.09 + 's" aria-label="Open photo ' + (i + 1) + " of " + n + '">' +
            imgTag(src, "") +
          "</button></li>";
      }).join("") +
      "</ul></div></section>";
  }

  function renderFamilies() {
    return '<section class="sec fam" aria-labelledby="famT"><div class="wrap narrow">' +
      sectionHead("Two Families United in Grace", "Blessings for Lakshmi & Anandu", "famT") +
      '<ul class="fam-list mc" data-reveal>' +
        D.families.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") +
      "</ul></div></section>";
  }

  function renderContacts() {
    var waText = "Hello! I saw the invitation for " + NAMES_TXT + "'s wedding.";
    return '<section class="sec ct" aria-labelledby="ctT">' + mist("mist--top") +
      '<div class="wrap">' + sectionHead("For any help", "Reach the family", "ctT") +
      '<div class="ct-grid">' +
      D.contacts.map(function (c, i) {
        return '<div class="ct-card mc" data-reveal style="--d:' + (i % 2) * 0.1 + 's">' +
          '<span class="ct-mono" aria-hidden="true">' + esc(initial(c.name)) + "</span>" +
          '<div class="ct-who">' +
            '<p class="ct-name">' + esc(c.name) + "</p>" +
            '<p class="ct-role">' + esc(c.role) + "</p>" +
            '<p class="ct-ph">' + esc(c.phone) + "</p>" +
          "</div>" +
          '<div class="ct-btns">' +
            '<a class="btn btn--sm btn--tea" href="' + esc(telHref(c.phone)) + '" aria-label="Call ' + esc(c.name) + '">' + icon("phone") + "Call</a>" +
            '<a class="btn btn--sm btn--wa" href="' + esc(waHref(c.phone, waText)) + '" target="_blank" rel="noopener" aria-label="WhatsApp ' + esc(c.name) + '">' + icon("wa") + "WhatsApp</a>" +
          "</div></div>";
      }).join("") +
      "</div></div></section>";
  }

  function renderClosing() {
    var when = fmtDate(D.date, { day: "numeric", month: "long", year: "numeric" }) + " \u00b7 " + D.city;
    return '<section class="close anim-zone" aria-labelledby="closeT">' +
      scape("close") +
      '<div class="close-in" data-reveal>' +
        '<p class="close-msg" id="closeT">With warm regards from the Mannarakattil &amp; Munduthara Families</p>' +
        namesHTML("p", "close-names", false) +
        '<p class="close-date">' + esc(when) + "</p>" +
        '<div class="btns btns--c">' +
          '<button class="chip" type="button" id="tagBtn" aria-label="Copy hashtag ' + esc(D.hashtag) + '">' + esc(D.hashtag) + icon("copy") + "</button>" +
          '<button class="chip chip--solid" type="button" data-share>' + icon("share") + "Share the invitation</button>" +
        "</div>" +
      "</div>" +
      '<p class="credit">Lakshmi &amp; Anandu · 27 March 2027 · Neendoor, Kottayam</p>' +
      "</section>";
  }

  function renderFooter() {
    return '<footer class="site-footer">' +
      '<p class="sf-names">' + esc(PAIR[0].name) + "<i>&amp;</i>" + esc(PAIR[1].name) + "</p>" +
      '<p class="sf-meta">' + esc(fmtDate(D.date, { day: "numeric", month: "long", year: "numeric" })) + " \u00b7 " + esc(D.venue) + ", " + esc(D.city) + "</p>" +
      '<p>' + esc(D.hashtag) + "</p>" +
      (D.music && D.music.credit ? '<span class="sf-music">' + esc(D.music.credit) + "</span>" : "") +
      "</footer>";
  }

  /* -------------------------------------------------------------------
     7. INTRO: CLOUD-PARTING 3D CANVAS & OPENING
     ------------------------------------------------------------------- */
  function Clouds(cv, atlas) {
    var g = cv.getContext("2d");
    var rnd = rng(17), parts = [], N = 30;
    var cw = 0, ch = 0, f = 1, q = 1, raf = 0, last = 0, mode = "idle", tm = 0, spawnOn = true, fog = 1, v = 0.16;
    var cellW = atlas.width / 2, cellH = atlas.height / 2;

    function spawn(p, far) {
      p.x = (rnd() * 2 - 1) * 2.3;
      p.y = (rnd() * 2 - 1) * 1.25 + 0.05;
      p.z = far ? 5 + rnd() * 2.2 : 0.35 + rnd() * 6.8;
      p.k = (rnd() * 4) | 0;
      p.s = 1.5 + rnd() * 1.5;
      p.a = 0.5 + rnd() * 0.45;
      p.dx = (rnd() - 0.5) * 0.07;
      p.fl = rnd() < 0.5;
      p.dead = false;
    }
    for (var i = 0; i < N; i++) { var p = {}; spawn(p, false); parts.push(p); }

    function size() {
      var r = cv.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      q = clamp(dpr * 0.55, 0.6, 1.1);
      cw = Math.max(1, Math.round(r.width * q));
      ch = Math.max(1, Math.round(r.height * q));
      cv.width = cw;
      cv.height = ch;
      f = Math.max(cw, ch) * 0.62;
    }
    size();
    window.addEventListener("resize", size);

    function draw() {
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.globalAlpha = 1;
      g.clearRect(0, 0, cw, ch);
      if (fog > 0.003) {
        var gr = g.createLinearGradient(0, 0, 0, ch);
        gr.addColorStop(0, "rgba(232,237,238," + fog + ")");
        gr.addColorStop(0.55, "rgba(222,229,230," + fog + ")");
        gr.addColorStop(1, "rgba(206,215,217," + fog + ")");
        g.fillStyle = gr;
        g.fillRect(0, 0, cw, ch);
      }
      parts.sort(function (a, b) { return b.z - a.z; });
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p.dead || p.z < 0.12) continue;
        var al = p.a * sstep(7.4, 5.4, p.z) * sstep(0.14, 0.75, p.z) * (mode === "idle" ? 0.75 : 1);
        if (al < 0.01) continue;
        var w = p.s * f / p.z, h = w * 0.64;
        var sx = cw / 2 + (p.x / p.z) * f - w / 2;
        var sy = ch / 2 + (p.y / p.z) * f - h / 2;
        if (sx > cw || sy > ch || sx + w < 0 || sy + h < 0) continue;
        g.globalAlpha = al;
        var cx = (p.k % 2) * cellW, cy = (p.k >> 1) * cellH;
        if (p.fl) {
          g.setTransform(-1, 0, 0, 1, sx * 2 + w, 0);
          g.drawImage(atlas, cx, cy, cellW, cellH, sx, sy, w, h);
          g.setTransform(1, 0, 0, 1, 0, 0);
        } else {
          g.drawImage(atlas, cx, cy, cellW, cellH, sx, sy, w, h);
        }
      }
    }

    function tick(now) {
      raf = 0;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      if (mode === "cruise") {
        tm += dt;
        v = 0.16 + 2.2 * sstep(0, 1.1, tm);
      } else if (mode === "out") {
        tm += dt;
        v = 2.4 + 1.4 * sstep(0, 0.6, tm) - 1.6 * sstep(1.4, 2.6, tm);
        fog = 1 - sstep(0.15, 1.6, tm);
        if (tm > 1.1) spawnOn = false;
      } else {
        v = 0.16;
      }
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        if (p.dead) continue;
        p.z -= v * dt;
        p.x += p.dx * dt;
        if (p.z < 0.13) { if (spawnOn) spawn(p, true); else p.dead = true; }
      }
      draw();
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    document.addEventListener("visibilitychange", function () {
      if (document.hidden && raf) { cancelAnimationFrame(raf); raf = 0; }
      else if (!document.hidden && !raf && mode !== "stop") { last = 0; raf = requestAnimationFrame(tick); }
    });
    return {
      fly: function () { if (mode === "idle") { mode = "cruise"; tm = 0; } },
      breakout: function () { mode = "out"; tm = 0; },
      stop: function () { mode = "stop"; if (raf) cancelAnimationFrame(raf); raf = 0; window.removeEventListener("resize", size); },
    };
  }

  function whoosh() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ac = new AC(), sr = ac.sampleRate, len = Math.floor(sr * 3.4);
      var buf = ac.createBuffer(1, len, sr), d = buf.getChannelData(0), b0 = 0, b1 = 0;
      for (var i = 0; i < len; i++) {
        var wn = Math.random() * 2 - 1;
        b0 = 0.985 * b0 + 0.15 * wn;
        b1 = 0.6 * b1 + 0.4 * b0;
        d[i] = b1 * 0.6;
      }
      var src = ac.createBufferSource(); src.buffer = buf;
      var bp = ac.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.8;
      var gn = ac.createGain(), t = ac.currentTime;
      bp.frequency.setValueAtTime(240, t);
      bp.frequency.exponentialRampToValueAtTime(1300, t + 1.5);
      bp.frequency.exponentialRampToValueAtTime(320, t + 3.3);
      gn.gain.setValueAtTime(0.0001, t);
      gn.gain.exponentialRampToValueAtTime(0.11, t + 1.2);
      gn.gain.exponentialRampToValueAtTime(0.0001, t + 3.3);
      src.connect(bp); bp.connect(gn); gn.connect(ac.destination);
      src.start(t); src.stop(t + 3.4);
      setTimeout(function () { try { ac.close(); } catch (e) {} }, 3800);
    } catch (e) {}
  }

  function landReady(max) {
    var imgs = $$(".hero .lay");
    var waitOne = function (img) {
      return new Promise(function (res) {
        if (img.complete && img.naturalWidth) { res(); return; }
        img.addEventListener("load", res, { once: true });
        img.addEventListener("error", res, { once: true });
      });
    };
    return Promise.race([Promise.all(imgs.map(waitOne)), new Promise(function (r) { setTimeout(r, max); })]);
  }

  function setupIntro() {
    var el = $("#intro");
    if (!introAllowed()) { el.remove(); return false; }
    el.className = "intro";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Wedding invitation");
    el.innerHTML =
      '<div class="in-fog" aria-hidden="true"></div>' +
      '<canvas class="in-cv" aria-hidden="true"></canvas>' +
      '<div class="in-card">' +
        (GUEST ? '<p class="in-greet">Dear <b>' + esc(GUEST) + "</b></p>" : "") +
        '<p class="in-kick">A wedding invitation from Neendoor</p>' +
        (has(D.cover) ? '<figure class="in-ph"><img src="' + esc(D.cover) + '" alt="" decoding="async"></figure>' : "") +
        '<p class="in-names" data-fit>' +
          NAMES.map(function (n) { return '<span class="nm">' + esc(n) + "</span>"; }).join('<i aria-hidden="true">&amp;</i><span class="vh"> and </span>') +
        "</p>" +
        '<p class="in-date">' + esc(fmtDate(D.date, { day: "numeric", month: "long", year: "numeric" }) + " \u00b7 " + D.city) + "</p>" +
        '<button class="in-btn" type="button">' +
          '<svg viewBox="0 0 40 24" aria-hidden="true" focusable="false">' +
            '<circle cx="14" cy="15" r="5.5" class="ib-sun"/>' +
            '<path d="M1 17.5L8 16.5L14 17.6L19 16L24 12.5L28 10.8L32 8L36 6.5L39 5V23H1Z" class="ib-hill"/>' +
          "</svg>" +
          "<span>Rise above the clouds</span>" +
        "</button>" +
        '<p class="in-hint">Tap to fly through the mist</p>' +
      "</div>";

    var html = document.documentElement;
    html.classList.add("is-locked");

    var ph = $(".in-ph img", el);
    if (ph) {
      var onLoad = function () { ph.parentNode.classList.add("is-ld"); };
      if (ph.complete && ph.naturalWidth) onLoad();
      else {
        ph.addEventListener("load", onLoad);
        ph.addEventListener("error", function () { ph.parentNode.remove(); });
      }
    }

    var cv = $(".in-cv", el), clouds = null;
    if (!REDUCED) {
      var atlas = new Image();
      atlas.decoding = "async";
      atlas.onload = function () {
        if (el.isConnected) {
          clouds = Clouds(cv, atlas);
          el.classList.add("has-cv");
          if (opened) clouds.fly();
        }
      };
      atlas.src = "assets/clouds.webp";
    }

    var opened = false, gone = false;
    function finish(fast) {
      if (gone) return;
      gone = true;
      el.classList.add("is-gone");
      setTimeout(function () {
        if (clouds) clouds.stop();
        el.remove();
        html.classList.remove("is-locked");
        var m = $("#main");
        if (m) m.focus({ preventScroll: true });
        measure();
      }, fast ? 450 : 700);
    }

    function open() {
      if (opened) { skipOpening(); finish(true); return; }
      opened = true;
      if (player) player.play();
      el.classList.add("is-open");
      if (REDUCED) { heroFinal(); setTimeout(function () { finish(true); }, 300); return; }
      whoosh();
      if (clouds) clouds.fly();
      var t0 = Date.now();
      landReady(4500).then(function () {
        var wait = Math.max(0, 900 - (Date.now() - t0));
        setTimeout(function () {
          if (gone) return;
          if (clouds) clouds.breakout();
          el.classList.add("is-out");
          startHero();
          setTimeout(function () { finish(false); }, 2500);
        }, wait);
      });
    }

    el.addEventListener("click", open);
    el.addEventListener("keydown", function (e) { if (e.key === "Escape") open(); });
    setTimeout(function () { var b = $(".in-btn", el); if (b) b.focus({ preventScroll: true }); }, 350);
    return true;
  }

  /* -------------------------------------------------------------------
     8. HERO SUNRISE & FLOCK OF BIRDS
     ------------------------------------------------------------------- */
  var heroState = "pre", heroTimers = [], flock = null;

  function startHero() {
    var h = $(".hero");
    if (!h || heroState !== "pre") return;
    heroState = "go";
    h.classList.add("is-go");
    h.classList.remove("is-pre");
    document.body.classList.add("is-open");
    heroTimers.push(setTimeout(function () { if (flock) flock.launch(11, 1, true); }, 1500));
    heroTimers.push(setTimeout(function () { reveal("[data-reveal], .rv"); }, 2600));
    heroTimers.push(setTimeout(heroDone, 5600));
    h.addEventListener("click", function () { if (heroState === "go") skipOpening(); }, { once: true });
  }
  function heroDone() {
    var h = $(".hero");
    if (!h) return;
    heroState = "done";
    h.classList.add("is-done");
    if (flock) flock.ambient();
  }
  function skipOpening() {
    var h = $(".hero");
    if (!h || heroState === "done") return;
    if (heroState === "pre") startHero();
    h.classList.add("is-skip");
    heroTimers.forEach(clearTimeout);
    heroTimers = [];
    reveal("[data-reveal], .rv");
    if (flock && !flock.busy()) flock.launch(9, 1, true);
    setTimeout(heroDone, 700);
  }
  function heroFinal() {
    var h = $(".hero");
    if (!h) return;
    h.classList.add("no-tr");
    h.classList.remove("is-pre");
    h.classList.add("is-go", "is-done");
    heroState = "done";
    document.body.classList.add("is-open");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { h.classList.remove("no-tr"); });
    });
    reveal("[data-reveal], .rv");
    if (flock) setTimeout(function () { flock.launch(7, 1, false); flock.ambient(); }, 1400);
  }

  function Flock(cv, scene) {
    var g = cv.getContext("2d"), birds = [], raf = 0, last = 0, cw = 0, ch = 0, dpr = 1, on = true, lead = null, timer = 0, rnd = rng(5);
    function size() {
      var r = cv.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = r.width; ch = r.height;
      cv.width = Math.max(1, Math.round(cw * dpr));
      cv.height = Math.max(1, Math.round(ch * dpr));
    }
    function launch(n, dir, big) {
      if (REDUCED || !cw) return;
      size();
      dir = rnd() < 0.5 && !big ? -1 : 1;
      var unit = clamp(cw / 420, 0.8, 1.9);
      var y0 = (scene.sy || ch * 0.35) * (big ? 0.8 + rnd() * 0.06 : 0.3 + rnd() * 0.55);
      var cross = big ? 6.2 : 8 + rnd() * 3;
      lead = { x: dir > 0 ? -60 * unit : cw + 60 * unit, y: y0, y0: y0, vx: dir * (cw + 160 * unit) / cross, t: 0, dir: dir };
      birds = [];
      for (var i = 0; i < n; i++) {
        var row = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
        var depth = 0.75 + rnd() * 0.5;
        birds.push({
          ox: -row * (20 + rnd() * 12) * unit + (rnd() - 0.5) * 12 * unit,
          oy: side * row * (3 + rnd() * 4) * unit + (rnd() - 0.5) * 8 * unit,
          s: (big ? 9 : 7) * unit * depth * (0.85 + rnd() * 0.3),
          al: 0.5 + 0.38 * depth,
          ph: rnd() * 6.28, rate: 2.3 + rnd() * 0.9,
          w1: 0.4 + rnd() * 0.5, w2: 0.5 + rnd() * 0.6, p1: rnd() * 6.28, p2: rnd() * 6.28, p3: rnd() * 6.28,
        });
      }
      start();
    }
    function start() { if (!raf && on) { last = 0; raf = requestAnimationFrame(tick); } }
    function wing(s, e, tip, sgn) {
      g.moveTo(0, 0);
      g.quadraticCurveTo(sgn * s * 0.26, e * 0.6 - s * 0.1, sgn * s * 0.5, e);
      g.quadraticCurveTo(sgn * s * 0.78, (e + tip) / 2 - s * 0.05, sgn * s * 1.02, tip);
      g.quadraticCurveTo(sgn * s * 0.74, (e + tip) / 2 + s * 0.1, sgn * s * 0.46, e + s * 0.13);
      g.quadraticCurveTo(sgn * s * 0.22, e * 0.5 + s * 0.14, 0, s * 0.1);
    }
    function tick(now) {
      raf = 0;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cv.width, cv.height);
      if (!lead) return;
      lead.t += dt;
      lead.x += lead.vx * dt;
      lead.y = lead.y0 + Math.sin(lead.t * 0.7) * 9 - lead.t * 1.2;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var alive = false;
      for (var i = 0; i < birds.length; i++) {
        var b = birds[i];
        var x = lead.x + b.ox * lead.dir + Math.sin(lead.t * b.w1 + b.p1) * 7;
        var y = lead.y + b.oy + Math.sin(lead.t * b.w2 + b.p2) * 5;
        if ((lead.dir > 0 && x < cw + 40) || (lead.dir < 0 && x > -40)) alive = true;
        if (x < -40 || x > cw + 40) continue;
        var glide = sstep(0.55, 0.85, Math.sin(lead.t * 0.45 + b.p3));
        b.ph += b.rate * 6.283 * dt * (1 - glide * 0.85);
        var amp = 1 - glide * 0.75;
        var sn = Math.sin(b.ph);
        var e = -sn * b.s * 0.32 * amp - glide * b.s * 0.08;
        var tip = -Math.sin(b.ph - 0.7) * b.s * 0.7 * amp - glide * b.s * 0.16;
        g.save();
        g.translate(x, y);
        g.rotate(lead.dir * (Math.sin(lead.t * b.w1 + b.p1) * 0.08));
        g.globalAlpha = b.al;
        g.fillStyle = "#2B2D33";
        g.beginPath();
        wing(b.s, e, tip, -1);
        wing(b.s, e, tip, 1);
        g.fill();
        g.beginPath();
        g.ellipse(lead.dir * b.s * 0.06, b.s * 0.05, b.s * 0.2, b.s * 0.085, 0, 0, 6.283);
        g.fill();
        g.restore();
      }
      if (!alive) { lead = null; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); return; }
      raf = requestAnimationFrame(tick);
    }
    function ambient() {
      clearTimeout(timer);
      if (REDUCED) return;
      timer = setTimeout(function () {
        if (on && !document.hidden && !lead) launch(3 + Math.floor(rnd() * 4), 1, false);
        ambient();
      }, 15000 + rnd() * 12000);
    }
    size();
    return {
      launch: launch, ambient: ambient, size: size,
      busy: function () { return !!lead; },
      setOn: function (v) { on = v; if (!v && raf) { cancelAnimationFrame(raf); raf = 0; } else if (v && lead) start(); },
    };
  }

  /* -------------------------------------------------------------------
     9. COUNTDOWN, NAME FIT, TOPO CONTOURS, SCROLL PARALLAX & PROGRESS
     ------------------------------------------------------------------- */
  function wireCountdown() {
    var target = new Date(START).getTime();
    if (!target) return;
    var nums = {};
    $$("[data-cd]").forEach(function (n) { nums[n.getAttribute("data-cd")] = n; });
    var set = function (el, v) {
      if (!el || el.textContent === v) return;
      el.textContent = v;
      if (!REDUCED) { el._f = !el._f; el.className = el._f ? "fa" : "fb"; }
    };
    var id;
    function tick() {
      var diff = Math.max(0, target - Date.now());
      var s = Math.floor(diff / 1000);
      var d = Math.floor(s / 86400);
      var h = Math.floor((s % 86400) / 3600);
      var m = Math.floor((s % 3600) / 60);
      var sec = s % 60;
      set(nums.d, d > 99 ? String(d) : pad2(d));
      set(nums.h, pad2(h));
      set(nums.m, pad2(m));
      set(nums.s, pad2(sec));
      if (diff <= 0) {
        clearInterval(id);
        var done = $(".cd-done");
        $(".cd-grid").hidden = true;
        done.textContent = today(D.tz) === D.date ? "Today is the day. See you at Neendoor!" : "With your blessings, we are united. Thank you!";
        done.hidden = false;
      }
    }
    tick();
    id = setInterval(tick, 1000);
  }

  function fitNames() {
    $$("[data-fit]").forEach(function (box) {
      var nms = $$(".nm", box);
      nms.forEach(function (n) { n.style.removeProperty("--fit"); });
      var w = box.clientWidth;
      if (!w) return;
      box.classList.add("is-measuring");
      var full = nms.map(function (n) { return n.getBoundingClientRect().width; });
      box.classList.add("is-words");
      var word = nms.map(function (n) { return n.getBoundingClientRect().width; });
      box.classList.remove("is-measuring", "is-words");
      var fits = nms.map(function (n, i) {
        var one = (w * 0.96) / (full[i] || 1), each = (w * 0.96) / (word[i] || 1);
        return Math.min(1, one >= 0.74 ? one : each);
      });
      var least = Math.min.apply(Math, fits);
      nms.forEach(function (n, i) {
        var fit = Math.min(fits[i], least * 1.6);
        if (fit < 1) n.style.setProperty("--fit", fit.toFixed(3));
      });
    });
  }

  /* Procedural marching-squares contour map behind Travel & stay */
  function drawTopo(cv) {
    var w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    var g = cv.getContext("2d");
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    var st = 12, nx = Math.ceil(w / st) + 2, ny = Math.ceil(h / st) + 2;
    var R = rng(23), G = [];
    var octs = [[260, 1], [130, 0.45], [64, 0.2]].map(function (o) {
      var gw = Math.ceil(w / o[0]) + 3, gh = Math.ceil(h / o[0]) + 3, a = [];
      for (var i = 0; i < gw * gh; i++) a.push(R());
      return { c: o[0], a: o[1], gw: gw, d: a };
    });
    function val(x, y) {
      var s = 0, t = 0;
      octs.forEach(function (o) {
        var fx = x / o.c, fy = y / o.c, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
        tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
        var d = o.d, gw = o.gw;
        var a = d[y0 * gw + x0], b = d[y0 * gw + x0 + 1], c = d[(y0 + 1) * gw + x0], e = d[(y0 + 1) * gw + x0 + 1];
        s += o.a * ((a + (b - a) * tx) * (1 - ty) + (c + (e - c) * tx) * ty); t += o.a;
      });
      return s / t;
    }
    for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) G.push(val(i * st, j * st));
    var lerp = function (a, b, l) { return (l - a) / ((b - a) || 1e-6); };
    for (var L = 0.22, k = 0; L < 0.8; L += 0.028, k++) {
      g.beginPath();
      for (var y = 0; y < ny - 1; y++) for (var x = 0; x < nx - 1; x++) {
        var a = G[y * nx + x], b = G[y * nx + x + 1], c = G[(y + 1) * nx + x + 1], d = G[(y + 1) * nx + x];
        var idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0);
        if (idx === 0 || idx === 15) continue;
        var X = x * st, Y = y * st;
        var T = [X + st * lerp(a, b, L), Y], Rr = [X + st, Y + st * lerp(b, c, L)], Bt = [X + st * lerp(d, c, L), Y + st], Lf = [X, Y + st * lerp(a, d, L)];
        var segs = { 1: [Lf, Bt], 2: [Bt, Rr], 3: [Lf, Rr], 4: [T, Rr], 5: [Lf, T, Bt, Rr], 6: [T, Bt], 7: [Lf, T], 8: [Lf, T], 9: [T, Bt], 10: [T, Rr, Lf, Bt], 11: [T, Rr], 12: [Lf, Rr], 13: [Bt, Rr], 14: [Lf, Bt] }[idx];
        for (var s = 0; s < segs.length; s += 2) { g.moveTo(segs[s][0], segs[s][1]); g.lineTo(segs[s + 1][0], segs[s + 1][1]); }
      }
      g.strokeStyle = k % 5 === 0 ? "rgba(44,78,57,.24)" : "rgba(44,78,57,.12)";
      g.lineWidth = k % 5 === 0 ? 1.15 : 0.8;
      g.stroke();
    }
  }

  var scenes = [], pars = [], vh = 0, queued = false, sideM = null, trail = null, progEl = null, progBar = null;

  function placeScene(sc) {
    var box = sc.el, bw = box.clientWidth, bh = box.clientHeight;
    if (!bw || !bh) return;
    var wide = bw >= 760;
    var tx = $(sc.kind === "hero" ? ".h-text" : ".close-in", box);
    var tb = tx ? tx.offsetTop + tx.offsetHeight : 0;
    var yh = clamp(Math.max(bh * sc.yh(wide), tb + (sc.kind === "hero" ? 34 : 10)), 0, bh * 0.62);
    var Wf = Math.max(bw * 1.2, (bh - yh) / ((1 - HZ) * 0.75 * S0));
    var Hf = Wf * 0.75;
    var top = yh - HZ * Hf, left = (bw - Wf) * (wide ? 0.42 : 0.47);
    var fr = sc.frame.style;
    fr.width = r1(Wf) + "px"; fr.height = r1(Hf) + "px"; fr.left = r1(left) + "px"; fr.top = r1(top) + "px";
    sc.sx = left + SUNX * Wf; sc.sy = top + HZ * Hf;
    box.style.setProperty("--sx", r1(sc.sx) + "px");
    box.style.setProperty("--sy", r1(sc.sy) + "px");
    box.style.setProperty("--fw", r1(Wf) + "px");
    sc.top = box.getBoundingClientRect().top + window.pageYOffset;
    sc.h = bh;
  }

  function measure() {
    vh = window.innerHeight;
    scenes.forEach(placeScene);
    var y = window.pageYOffset;
    pars.forEach(function (p) { p.el.style.transform = ""; var r = p.el.getBoundingClientRect(); p.c = r.top + y + r.height / 2; });
    if (flock) flock.size();
    if (trail) { var tr = trail.el.getBoundingClientRect(); trail.top = tr.top + y; trail.h = tr.height; }
    var topo = $(".topo");
    if (topo) drawTopo(topo);
    frame();
  }

  function frame() {
    queued = false;
    var y = window.pageYOffset;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    if (progBar) {
      var ratio = clamp(y / maxScroll, 0, 1);
      progBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      progEl.classList.toggle("is-shown", y > 24);
    }
    if (REDUCED) return;
    scenes.forEach(function (sc) {
      var rel = sc.kind === "close" ? Math.max(0, y + vh - sc.top) * 0.3 : Math.max(0, y - sc.top);
      if (y + vh < sc.top - 50 || y > sc.top + sc.h + 50) return;
      sc.layers.forEach(function (l) { l.el.style.transform = "translate3d(0," + r1(rel * l.k) + "px,0)"; });
    });
    pars.forEach(function (p) {
      var off = p.c - (y + vh / 2);
      if (Math.abs(off) < vh * 1.5) p.el.style.transform = "translate3d(0," + r1(off * p.k) + "px,0)";
    });
    if (trail && trail.h) {
      var p = clamp((y + vh * 0.62 - trail.top) / trail.h, 0, 1);
      if (Math.abs(p - trail.p) > 0.001) {
        trail.p = p;
        trail.b.style.transform = "scaleY(" + p.toFixed(4) + ")";
        trail.s.style.transform = "translate3d(0," + r1(p * trail.h) + "px,0)";
      }
    }
    if (sideM) {
      var show = y > vh * 0.75;
      if (show !== sideM.on) { sideM.on = show; sideM.el.classList.toggle("is-shown", show); }
    }
  }
  function onScroll() { if (!queued) { queued = true; requestAnimationFrame(frame); } }

  function wireScroll() {
    progEl = $("#scrollProgress");
    progBar = progEl ? $("i", progEl) : null;
    scenes = $$(".hero, .close").map(function (el) {
      var kind = el.classList.contains("hero") ? "hero" : "close";
      return {
        el: el, kind: kind, frame: $(".frame", el),
        yh: kind === "hero" ? function (wide) { return wide ? 0.4 : 0.34; } : function () { return 0.5; },
        layers: $$(".pl", el).map(function (l) { return { el: l, k: parseFloat(l.getAttribute("data-k")) || 0 }; }),
      };
    });
    pars = $$("[data-par]").map(function (el) { return { el: el, k: parseFloat(el.getAttribute("data-par")) || 0, c: 0 }; });
    var te = $(".ev-trail");
    if (te) trail = { el: te, b: $("b", te), s: $("s", te), top: 0, h: 0, p: -1 };
    var sm = $(".side-mist");
    if (sm) sideM = { el: sm, on: false };

    window.addEventListener("scroll", onScroll, { passive: true });
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { fitNames(); measure(); }, 120);
    });
    if ("ResizeObserver" in window) {
      var mt, last = 0;
      new ResizeObserver(function () {
        var h = document.body.offsetHeight;
        if (Math.abs(h - last) < 2) return;
        last = h;
        clearTimeout(mt);
        mt = setTimeout(function () { fitNames(); measure(); }, 80);
      }).observe(document.body);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { fitNames(); measure(); });
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          e.target.classList.toggle("is-off", !e.isIntersecting);
          if (flock && e.target.classList.contains("hero")) flock.setOn(e.isIntersecting);
        });
      }, { rootMargin: "80px 0px" });
      $$(".hero, .close, .anim-zone, .sec").forEach(function (el) { io.observe(el); });
    }
    measure();
  }

  /* -------------------------------------------------------------------
     10. RSVP SECTION, BOTTOM-LEFT PILL & MODAL SHEET (localStorage)
     ------------------------------------------------------------------- */
  function setupRsvp(beforeEl) {
    var RSVP_KEY = "misty-hills:rsvp";
    var MAX_PARTY = 15;
    var eventsList = D.events.map(function (e) { return e.name; });
    if (D.title && eventsList.indexOf(D.title) < 0) eventsList.push(D.title);
    var saved = null;
    try { saved = JSON.parse(localStorage.getItem(RSVP_KEY) || "null"); } catch (e) {}

    var state = { reply: saved, open: false, choice: null };
    var people = function (n) { return n + " " + (n === 1 ? "guest" : "guests"); };
    var who = function () { return (state.reply && state.reply.name) || GUEST || ""; };

    /* RSVP Section */
    var sec = document.createElement("section");
    sec.className = "wv-rsvp is-pre";
    sec.id = "rsvp";
    sec.setAttribute("aria-labelledby", "wvRsvpT");
    if (beforeEl && beforeEl.parentNode) beforeEl.parentNode.insertBefore(sec, beforeEl);
    else document.body.appendChild(sec);

    function drawSection() {
      var r = state.reply;
      var body;
      if (r) {
        body =
          '<div class="wv-rsvp-done" role="status">' +
            '<span class="wv-rsvp-tick">' + (r.attending ? R_ICON.yes : R_ICON.no) + "</span>" +
            "<b>" + (r.attending ? "You're coming \u00b7 <span class=\"wv-num\">" + esc(people(r.party || 1)) + "</span>" : "You can't make it") + "</b>" +
            (r.name ? "<span>" + esc(r.name) + (r.place ? " \u00b7 " + esc(r.place) : "") + "</span>" : "") +
            '<button type="button" class="wv-rsvp-link" data-r="edit">Change my reply</button>' +
          "</div>";
      } else {
        body =
          '<div class="wv-rsvp-cta">' +
            '<button type="button" class="wv-rb wv-rb-main" data-r="yes">' + R_ICON.yes + "Joyfully Attending</button>" +
            '<button type="button" class="wv-rb wv-rb-alt" data-r="no">Sending Warm Blessings</button>' +
          "</div>";
      }
      sec.innerHTML =
        '<div class="wv-rsvp-card">' +
          '<p class="wv-rsvp-k">RSVP</p>' +
          (who() && !r ? '<p class="wv-rsvp-dear">Dear ' + esc(who()) + ",</p>" : "") +
          '<h2 id="wvRsvpT">Will you join us?</h2>' +
          R_ICON.orn +
          (D.rsvpBy ? '<p class="wv-rsvp-by">Kindly reply by ' + esc(fmtDate(D.rsvpBy, { weekday: "long", day: "numeric", month: "long" })) + "</p>" : "") +
          '<p class="wv-rsvp-note">' + esc(D.rsvpNote) + "</p>" +
          body +
        "</div>";
    }
    drawSection();
    sec.addEventListener("click", function (e) {
      var b = e.target.closest("[data-r]");
      if (!b) return;
      var a = b.getAttribute("data-r");
      openSheet(a === "edit" ? (state.reply ? state.reply.attending : null) : a === "yes");
    });
    if ("IntersectionObserver" in window) {
      var seen = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { sec.classList.remove("is-pre"); seen.disconnect(); }
      }, { threshold: 0.15 });
      seen.observe(sec);
    } else sec.classList.remove("is-pre");

    /* Bottom-left floating RSVP pill */
    var pill = document.createElement("button");
    pill.type = "button";
    pill.className = "wv-rpill";
    pill.hidden = true;
    pill.innerHTML = R_ICON.mail + "<span>RSVP</span>";
    pill.addEventListener("click", function () { openSheet(state.reply ? state.reply.attending : null); });
    document.body.appendChild(pill);

    var awake = false, secVisible = false;
    function updatePill() { pill.hidden = !awake || secVisible || state.open || Boolean(state.reply); }
    function wake() { if (!awake) { awake = true; updatePill(); } }
    window.addEventListener("scroll", function () {
      if (window.scrollY > Math.min(480, window.innerHeight * 0.6)) wake();
    }, { passive: true });
    document.addEventListener("pointerdown", function () { setTimeout(wake, 8000); }, { once: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { secVisible = en[0].isIntersecting; updatePill(); }, { threshold: 0.05 }).observe(sec);
    }

    /* RSVP Modal Sheet */
    var sheet = document.createElement("div");
    sheet.className = "wv-sheet";
    sheet.hidden = true;
    sheet.innerHTML = '<div class="wv-sh" role="dialog" aria-modal="true" aria-labelledby="wvShT"></div>';
    document.body.appendChild(sheet);
    var box = sheet.firstChild, lastFocus = null, party = 1, keepOverflow = "";

    sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });
    sheet.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); closeSheet(); }
    });

    function openSheet(choice) {
      lastFocus = document.activeElement;
      state.open = true;
      state.choice = choice === true || choice === false ? choice : null;
      var r = state.reply || {};
      party = Math.max(1, Math.min(MAX_PARTY, r.party || 1));
      drawForm(r);
      keepOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = "hidden";
      sheet.hidden = false;
      sheet.classList.add("is-in");
      updatePill();
      var first = box.querySelector(state.choice === null ? "input[name=att]" : "#wvRn");
      if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }, 60);
    }
    function closeSheet() {
      state.open = false;
      sheet.hidden = true;
      sheet.classList.remove("is-in");
      document.documentElement.style.overflow = keepOverflow;
      updatePill();
      if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }

    function drawForm(r) {
      var ticked = r.events && r.events.length ? r.events : eventsList;
      var radio = function (v, label, ic) {
        return '<label><input type="radio" name="att" value="' + v + '"' + (state.choice === (v === "yes") ? " checked" : "") + ">" + ic + "<span>" + esc(label) + "</span></label>";
      };
      box.innerHTML =
        '<div class="wv-sh-grab" aria-hidden="true"></div>' +
        '<button type="button" class="wv-sh-x" data-x aria-label="Close">' + R_ICON.no + "</button>" +
        '<h3 id="wvShT">Will you join us?</h3>' +
        '<p class="wv-sh-sub">' + esc(NAMES_TXT) + "</p>" +
        '<form class="wv-f" novalidate>' +
          '<fieldset class="wv-seg"><legend>Will you be there?</legend>' +
            radio("yes", "Joyfully Attending Muhoortham & Sadhya", R_ICON.yes) +
            radio("muhoortham", "Attending Muhoortham Ceremony", R_ICON.yes) +
            radio("blessing", "Sending Warm Blessings from Afar", R_ICON.no) +
          "</fieldset>" +
          '<div><label class="wv-fl" for="wvRn">Your name</label>' +
            '<input class="wv-in" id="wvRn" name="name" maxlength="80" autocomplete="name" placeholder="e.g. Sharma Family" value="' + esc(r.name || GUEST || "") + '"></div>' +
          '<div data-yes><span class="wv-fl" id="wvRpL">How many of you are coming? <small>\u00b7 Including you</small></span>' +
            '<div class="wv-step" role="group" aria-labelledby="wvRpL">' +
              '<button type="button" data-p="-1" aria-label="One less">&minus;</button>' +
              '<output id="wvRp" aria-live="polite"></output>' +
              '<button type="button" data-p="1" aria-label="One more">+</button>' +
            "</div></div>" +
          '<fieldset class="wv-seg wv-side"><legend>Whose guest are you? <small>(optional)</small></legend>' +
            NAMES.map(function (n, i) {
              return '<label><input type="radio" name="side" value="' + (i + 1) + '"' + (r.side === i + 1 ? " checked" : "") + "><span>" + esc(n) + "'s side</span></label>";
            }).join("") +
          "</fieldset>" +
          '<fieldset data-yes class="wv-chk"><legend class="wv-fl">Which functions will you attend?</legend>' +
            eventsList.map(function (n) {
              return '<label><input type="checkbox" name="ev" value="' + esc(n) + '"' + (ticked.indexOf(n) >= 0 ? " checked" : "") + "><span>" + esc(n) + "</span></label>";
            }).join("") +
          "</fieldset>" +
          '<div class="wv-two">' +
            '<div><label class="wv-fl" for="wvRpl">Coming from</label>' +
              '<input class="wv-in" id="wvRpl" name="place" maxlength="60" autocomplete="address-level2" placeholder="Town or city" value="' + esc(r.place || "") + '"></div>' +
            '<div><label class="wv-fl" for="wvRph">WhatsApp number <small>(optional)</small></label>' +
              '<input class="wv-in" id="wvRph" name="phone" type="tel" maxlength="24" autocomplete="tel" inputmode="tel" value="' + esc(r.phone || "") + '"></div>' +
          "</div>" +
          '<div><label class="wv-fl" for="wvRm">A message for the family <small>(optional)</small></label>' +
            '<textarea class="wv-in" id="wvRm" name="note" maxlength="500" rows="2" placeholder="Your wishes\u2026">' + esc(r.note || "") + "</textarea></div>" +
          '<p class="wv-err" id="wvRe" role="alert" hidden></p>' +
          '<button type="submit" class="wv-rb wv-rb-main">Send my reply</button>' +
        "</form>";

      var f = box.querySelector("form");
      var syncYes = function () {
        var checked = f.querySelector("input[name=att]:checked");
        state.choice = checked ? checked.value !== "blessing" : null;
        $$("[data-yes]", f).forEach(function (el) { el.hidden = state.choice === false; });
      };
      var showParty = function () {
        box.querySelector("#wvRp").innerHTML = party + "<small>" + (party === 1 ? "guest" : "guests") + "</small>";
        box.querySelector("[data-p='-1']").disabled = party <= 1;
        box.querySelector("[data-p='1']").disabled = party >= MAX_PARTY;
      };
      syncYes();
      showParty();
      f.addEventListener("change", function (e) {
        if (e.target.name === "att") { syncYes(); box.querySelector("#wvRe").hidden = true; }
      });
      box.querySelector("[data-x]").addEventListener("click", closeSheet);
      $$("[data-p]", box).forEach(function (b) {
        b.addEventListener("click", function () {
          party = Math.max(1, Math.min(MAX_PARTY, party + Number(b.getAttribute("data-p"))));
          showParty();
        });
      });
      f.addEventListener("submit", function (e) {
        e.preventDefault();
        var err = box.querySelector("#wvRe");
        var nameEl = f.querySelector("#wvRn");
        nameEl.removeAttribute("aria-invalid");
        if (state.choice === null) {
          err.textContent = "Please choose whether you're coming.";
          err.hidden = false;
          return;
        }
        var name = nameEl.value.replace(/\s+/g, " ").trim();
        if (name.length < 2) {
          err.textContent = "Please add your name.";
          err.hidden = false;
          nameEl.setAttribute("aria-invalid", "true");
          nameEl.focus();
          return;
        }
        var reply = {
          attending: state.choice,
          name: name,
          party: state.choice ? party : 0,
          place: f.querySelector("#wvRpl").value.trim(),
          phone: f.querySelector("#wvRph").value.trim(),
          note: f.querySelector("#wvRm").value.trim(),
          events: state.choice ? $$("input[name=ev]:checked", f).map(function (x) { return x.value; }) : [],
          side: Number((f.querySelector("input[name=side]:checked") || {}).value) || 0,
        };
        state.reply = reply;
        try { localStorage.setItem(RSVP_KEY, JSON.stringify(reply)); } catch (ex) {}
        drawSection();
        box.innerHTML =
          '<button type="button" class="wv-sh-x" data-x aria-label="Close">' + R_ICON.no + "</button>" +
          '<div class="wv-thanks" role="status">' +
            '<span class="wv-rsvp-tick">' + (reply.attending ? R_ICON.yes : R_ICON.mail) + "</span>" +
            '<h3 id="wvShT">' + esc(reply.attending ? "Thank you, " + name + "! We can't wait to celebrate with you." : "Thank you for letting us know, " + name + ". You'll be missed!") + "</h3>" +
            (reply.attending ? "<p>" + esc(people(reply.party || 1)) + (reply.events.length && reply.events.length < eventsList.length ? " \u00b7 " + esc(reply.events.join(", ")) : "") + "</p>" : "") +
            '<p class="wv-demo">Saved locally in this browser (no backend configured).</p>' +
            '<button type="button" class="wv-rb wv-rb-main" data-x style="margin-top:12px">Done</button>' +
          "</div>";
        $$("[data-x]", box).forEach(function (b) { b.addEventListener("click", closeSheet); });
        try { box.querySelector(".wv-rb").focus({ preventScroll: true }); } catch (ex) {}
      });
    }
  }

  /* -------------------------------------------------------------------
     11. WIRE & BOOT
     ------------------------------------------------------------------- */
  function shareInvite() {
    share({
      title: NAMES_TXT + " \u00b7 Wedding Invitation",
      text: NAMES_TXT + " warmly invite you to their wedding at Neendoor.",
    });
  }

  function wire() {
    wireCountdown();
    $$(".ph-btn").forEach(function (b) {
      b.addEventListener("click", function () { openLightbox(D.gallery, +b.getAttribute("data-i")); });
    });
    $$("[data-ics]").forEach(function (b) {
      b.addEventListener("click", function () { downloadIcs(MAIN_EV); });
    });
    $$("[data-share], #shareBtn").forEach(function (b) {
      b.addEventListener("click", shareInvite);
    });
    var tag = $("#tagBtn");
    if (tag) {
      tag.addEventListener("click", function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(D.hashtag).then(function () { toast("Hashtag copied"); }, function () {});
        } else {
          toast(D.hashtag);
        }
      });
    }
    var cue = $(".cue");
    if (cue) {
      cue.addEventListener("click", function (e) {
        e.stopPropagation();
        var next = $(".hero").nextElementSibling;
        if (next) next.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
      });
    }
    player = createMusicPlayer($("#musicBtn"), D.music && D.music.url, 0.5);
  }

  function boot() {
    document.title = NAMES_TXT + " \u00b7 Wedding Invitation";
    $("#main").innerHTML =
      renderHero() +
      renderInvitation() +
      renderCouple() +
      renderCeremony() +
      renderCountdown() +
      renderEvents() +
      renderTravel() +
      renderVenue() +
      renderGallery() +
      renderFamilies() +
      renderClosing();

    document.body.insertAdjacentHTML("beforeend", renderFooter());
    var footerEl = $(".site-footer");
    setupRsvp(footerEl);

    if (window.innerWidth >= 1100) {
      document.body.insertAdjacentHTML("beforeend", '<div class="side-mist" aria-hidden="true"><i class="sm-l"></i><i class="sm-r"></i></div>');
    }

    var bc = $(".hero .birds");
    if (bc && !REDUCED) flock = Flock(bc, { get sy() { var s = scenes[0]; return s ? s.sy : 0; } });

    wire();
    lazyFrames();
    fitNames();
    document.body.classList.remove("is-loading");

    var shown = setupIntro();
    wireScroll();
    if (!shown) heroFinal();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
