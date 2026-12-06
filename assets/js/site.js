/* Site interactions: nav state, scroll reveal, hero clock, typed line,
   reactive dot field, and card spotlight. Everything degrades to a static
   page without JS, and motion is skipped for prefers-reduced-motion. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Current page in the top nav ---------- */
  var path = window.location.pathname.replace(/\/+$/, "/");
  document.querySelectorAll(".topbar__nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href && href !== "/" && path.indexOf(href) === 0) a.classList.add("is-current");
  });

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var items = document.querySelectorAll(".pub, .feature__item, .pubc, .news li");
    if (items.length) {
      document.documentElement.classList.add("reveal-ready");
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });
      items.forEach(function (el, i) {
        el.classList.add("reveal");
        el.style.transitionDelay = (i % 3) * 60 + "ms";
        io.observe(el);
      });
    }
  }

  /* ---------- Hero clock ---------- */
  var clock = document.querySelector(".hero__clock");
  if (clock) {
    var tz = clock.getAttribute("data-tz") || "America/New_York";
    var fmt, zoneFmt;
    try {
      fmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
      zoneFmt = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "short" });
    } catch (err) {
      fmt = null;
    }
    var tick = function () {
      if (!fmt) return;
      var now = new Date();
      var zone = zoneFmt.formatToParts(now).filter(function (p) { return p.type === "timeZoneName"; })[0];
      clock.textContent = fmt.format(now) + (zone ? " " + zone.value : "");
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Typed line ---------- */
  var typed = document.querySelector(".hero__typed");
  if (typed && !reduceMotion) {
    var phrases;
    try { phrases = JSON.parse(typed.getAttribute("data-phrases")); } catch (err) { phrases = null; }
    if (phrases && phrases.length > 1) {
      var idx = 0, pos = phrases[0].length, deleting = false;
      var step = function () {
        var word = phrases[idx];
        if (!deleting) {
          if (pos < word.length) {
            pos++;
            typed.textContent = word.slice(0, pos);
            setTimeout(step, 55 + Math.random() * 40);
          } else {
            deleting = true;
            setTimeout(step, 2400);
          }
        } else {
          if (pos > 0) {
            pos--;
            typed.textContent = word.slice(0, pos);
            setTimeout(step, 28);
          } else {
            deleting = false;
            idx = (idx + 1) % phrases.length;
            setTimeout(step, 350);
          }
        }
      };
      setTimeout(function () { deleting = true; step(); }, 2600);
    }
  }

  /* ---------- Reactive dot field ---------- */
  var canvas = document.querySelector(".hero__field");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, dots = [];
    var GAP = 26, RADIUS = 150;
    var pointer = { x: -9999, y: -9999, active: false };
    var probe = { x: 0, y: 0 };
    var running = false, visible = true, t0 = performance.now();

    var resize = function () {
      var r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      var ox = (W % GAP) / 2, oy = (H % GAP) / 2;
      for (var y = oy; y <= H; y += GAP) {
        for (var x = ox; x <= W; x += GAP) dots.push({ x: x, y: y });
      }
      if (reduceMotion) draw(performance.now());
    };

    var draw = function (now) {
      ctx.clearRect(0, 0, W, H);
      var t = (now - t0) / 1000;
      // When no pointer is over the hero, a virtual probe drifts slowly.
      var target;
      if (pointer.active) {
        target = pointer;
      } else {
        target = {
          x: W * (0.62 + 0.28 * Math.sin(t * 0.21)),
          y: H * (0.5 + 0.32 * Math.sin(t * 0.33 + 1.3))
        };
      }
      // Softer on small screens, where the field sits behind the text.
      var gain = W < 720 ? 0.4 : 1;
      probe.x += (target.x - probe.x) * 0.08;
      probe.y += (target.y - probe.y) * 0.08;

      for (var i = 0; i < dots.length; i++) {
        var d = dots[i];
        var dx = d.x - probe.x, dy = d.y - probe.y;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var k = reduceMotion ? 0 : Math.max(0, 1 - dist / RADIUS);
        k = k * k;
        var px = d.x, py = d.y;
        if (k > 0 && dist > 0.01) {
          px -= (dx / dist) * k * 7;
          py -= (dy / dist) * k * 7;
        }
        var r = 1 + k * 1.3 * gain;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, 6.2832);
        if (k > 0.02) {
          ctx.fillStyle = "rgba(15,118,110," + (0.18 + k * 0.6 * gain).toFixed(3) + ")";
        } else {
          ctx.fillStyle = "rgba(100,116,139,0.20)";
        }
        ctx.fill();
      }
    };

    var loop = function (now) {
      if (!running) return;
      draw(now);
      requestAnimationFrame(loop);
    };

    var start = function () {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      requestAnimationFrame(loop);
    };
    var stop = function () { running = false; };

    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      var r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    });
    hero.addEventListener("pointerleave", function () { pointer.active = false; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        visible ? start() : stop();
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () {
      document.hidden ? stop() : start();
    });

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    });

    resize();
    probe.x = W * 0.7; probe.y = H * 0.5;
    start();
  }

  /* ---------- Card spotlight (follows cursor) ---------- */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".feature__wrapper .archive__item, .pub").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }
})();
