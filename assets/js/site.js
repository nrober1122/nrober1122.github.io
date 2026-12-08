/* Site interactions: color theme, nav state, scroll reveal, hero clock,
   typed line, safety-filtered robot simulation, and card spotlight. Everything degrades to a static
   page without JS, and motion is skipped for prefers-reduced-motion. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ---------- Color theme (system default, toggle overrides) ---------- */
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  var themeListeners = [];
  var applyTheme = function (theme) {
    root.setAttribute("data-theme", theme);
    themeListeners.forEach(function (fn) { fn(theme); });
  };
  var stored = function () {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  };
  var toggle = document.querySelector(".theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      try {
        // Choosing the system's own theme means "follow the system" again.
        if ((next === "dark") === systemDark.matches) localStorage.removeItem("theme");
        else localStorage.setItem("theme", next);
      } catch (e) {}
      applyTheme(next);
    });
  }
  var onSystemChange = function (e) {
    if (!stored()) applyTheme(e.matches ? "dark" : "light");
  };
  if (systemDark.addEventListener) systemDark.addEventListener("change", onSystemChange);
  else if (systemDark.addListener) systemDark.addListener(onSystemChange);

  /* ---------- Current page in the top nav ---------- */
  var path = window.location.pathname.replace(/\/+$/, "/");
  document.querySelectorAll(".topbar__nav a").forEach(function (a) {
    var href = a.getAttribute("href");
    if (href && href !== "/" && path.indexOf(href) === 0) a.classList.add("is-current");
  });

  /* ---------- Scroll reveal ---------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var items = document.querySelectorAll(".tl__entry, .feature__item, .theme, .pubc, .news li");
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
      var typeStep = function () {
        var word = phrases[idx];
        if (!deleting) {
          if (pos < word.length) {
            pos++;
            typed.textContent = word.slice(0, pos);
            setTimeout(typeStep, 55 + Math.random() * 40);
          } else {
            deleting = true;
            setTimeout(typeStep, 2400);
          }
        } else {
          if (pos > 0) {
            pos--;
            typed.textContent = word.slice(0, pos);
            setTimeout(typeStep, 28);
          } else {
            deleting = false;
            idx = (idx + 1) % phrases.length;
            setTimeout(typeStep, 350);
          }
        }
      };
      setTimeout(function () { deleting = true; typeStep(); }, 2600);
    }
  }

  /* ---------- Hero simulation: safety-filtered robots ----------
     Each robot steers toward a goal with a nominal controller. A control
     barrier function (CBF) filter minimally corrects that command so the
     robot stays outside every keep-out region: static obstacles, the other
     robots, and the visitor's cursor. Rings light up while the filter acts. */
  (function () {
  var canvas = document.querySelector(".hero__sim");
  if (canvas && canvas.getContext) {
    var ctx = canvas.getContext("2d");
    var hero = canvas.parentElement;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0;
    var obstacles = [], robots = [];
    var ROBOT_R = 5, MARGIN = 14, CURSOR_R = 34, VMAX = 34, ALPHA = 1.6;
    var pointer = { x: 0, y: 0, active: false };
    var running = false, visible = true, last = 0;
    var col = {};

    var readColors = function () {
      var cs = getComputedStyle(root);
      var dark = root.getAttribute("data-theme") === "dark";
      col.accent = (cs.getPropertyValue("--accent-rgb") || "15,118,110").trim().replace(/\s+/g, "");
      col.base = dark ? "148,163,184" : "100,116,139";
      // Dashed strokes need more contrast on a white background.
      col.dash = dark ? "148,163,184" : "71,85,105";
      col.dashK = dark ? 1 : 1.8;
      col.body = dark ? "203,213,225" : "51,65,85";
    };
    readColors();

    var rand = function (a, b) { return a + Math.random() * (b - a); };
    var rgba = function (c, a) { return "rgba(" + c + "," + a + ")"; };

    // The (circular) profile picture is an obstacle like the others.
    var portraitObstacle = function () {
      var img = hero.querySelector(".hero__portrait img");
      if (!img) return null;
      var cr = canvas.getBoundingClientRect(), r = img.getBoundingClientRect();
      if (!r.width) return null;
      return { x: r.left - cr.left + r.width / 2, y: r.top - cr.top + r.height / 2,
               r: Math.min(r.width, r.height) / 2, portrait: true };
    };

    // New goals are not placed under the cursor's keep-out region.
    var nearCursor = function (x, y) {
      return pointer.active && Math.hypot(x - pointer.x, y - pointer.y) < CURSOR_R + ROBOT_R + 20;
    };
    // A robot is stuck when it hasn't come PROGRESS_PX closer to its goal
    // in STUCK_S seconds.
    var PROGRESS_PX = 8, STUCK_S = 3;
    var setGoal = function (bot, g) {
      bot.goal = g;
      bot.best = Infinity;
      bot.noProgress = 0;
    };

    var freePoint = function (pad, xmin, xmax) {
      var lo = xmin == null ? 40 : xmin, hi = xmax == null ? W - 40 : xmax;
      for (var tries = 0; tries < 60; tries++) {
        var x = rand(lo, hi), y = rand(30, H - 30), ok = !nearCursor(x, y);
        for (var i = 0; ok && i < obstacles.length; i++) {
          var o = obstacles[i];
          if (Math.hypot(x - o.x, y - o.y) < o.r + pad) ok = false;
        }
        if (ok) return { x: x, y: y };
      }
      return { x: (lo + hi) / 2, y: H * 0.5 };
    };

    // Rectangles (canvas coordinates) that obstacles must not cover. The
    // portrait is itself an obstacle, so the usual spacing rule keeps the
    // others clear of it.
    var keepClear = function () {
      var cr = canvas.getBoundingClientRect();
      return [".hero__status", ".hero__name", ".hero__type", ".hero__links"].map(function (sel) {
        var el = hero.querySelector(sel);
        if (!el) return null;
        var r = el.getBoundingClientRect();
        return { x0: r.left - cr.left - 12, y0: r.top - cr.top - 10,
                 x1: r.right - cr.left + 12, y1: r.bottom - cr.top + 10 };
      }).filter(Boolean);
    };

    // Sides of the title column. Crossing the title (where there are no
    // obstacles) is less interesting, so goals usually stay on the robot's
    // own side. Sides too narrow to be interesting are ignored.
    var CROSS_P = 0.08, MIN_SIDE = 140, TRANSIT = 1.6;
    var sides = [];
    var computeSides = function () {
      sides = [];
      if (W < 720) return;
      var cr = canvas.getBoundingClientRect(), x0 = Infinity, x1 = -Infinity;
      [".hero__status", ".hero__name", ".hero__type", ".hero__links"].forEach(function (sel) {
        var el = hero.querySelector(sel);
        if (!el) return;
        var r = el.getBoundingClientRect();
        x0 = Math.min(x0, r.left - cr.left);
        x1 = Math.max(x1, r.right - cr.left);
      });
      if (!isFinite(x0)) return;
      [{ x0: 30, x1: x0 - 16 }, { x0: x1 + 16, x1: W - 30 }].forEach(function (sd) {
        if (sd.x1 - sd.x0 >= MIN_SIDE) sides.push(sd);
      });
    };
    var sideOf = function (x) {
      for (var i = 0; i < sides.length; i++) if (x >= sides[i].x0 && x <= sides[i].x1) return sides[i];
      return null;
    };
    var pickSide = function (exclude) {
      var pool = sides.filter(function (sd) { return sd !== exclude; });
      if (!pool.length) return exclude;
      var total = pool.reduce(function (t, sd) { return t + (sd.x1 - sd.x0); }, 0), r = Math.random() * total;
      for (var i = 0; i < pool.length; i++) { r -= pool[i].x1 - pool[i].x0; if (r <= 0) return pool[i]; }
      return pool[pool.length - 1];
    };

    // Goal selection biased toward interesting paths: most of the time the
    // goal sits just beyond an obstacle, so the straight-line route crosses
    // its keep-out region and the safety filter has to act.
    var BEHIND_P = 0.6;
    var isFree = function (x, y, pad) {
      if (x < 30 || x > W - 30 || y < 24 || y > H - 24) return false;
      if (nearCursor(x, y)) return false;
      for (var i = 0; i < obstacles.length; i++) {
        var o = obstacles[i];
        if (Math.hypot(x - o.x, y - o.y) < o.r + pad) return false;
      }
      return true;
    };
    var inSide = function (x, sd) { return !sd || (x >= sd.x0 && x <= sd.x1); };
    var rawGoal = function (bot, sd) {
      if (obstacles.length && Math.random() < BEHIND_P) {
        // Prefer nearer obstacles on the target side, but not ones the robot
        // is already hugging.
        var cands = obstacles.filter(function (o) { return inSide(o.x, sd); }).map(function (o) {
          return { o: o, d: Math.hypot(o.x - bot.x, o.y - bot.y) };
        }).filter(function (c) { return c.d > c.o.r + MARGIN + 25; })
          .sort(function (a, b) { return a.d - b.d; }).slice(0, 3);
        for (var tries = 0; tries < 6 && cands.length; tries++) {
          var c = cands[Math.floor(Math.random() * cands.length)], o = c.o;
          var ux = (o.x - bot.x) / c.d, uy = (o.y - bot.y) / c.d;
          var lateral = rand(-0.6, 0.6) * o.r;            // keeps the line inside the keep-out zone
          var beyond = o.r + MARGIN + rand(35, 110);
          var gx = o.x + ux * beyond - uy * lateral, gy = o.y + uy * beyond + ux * lateral;
          if (inSide(gx, sd) && isFree(gx, gy, MARGIN + 20)) return { x: gx, y: gy };
        }
      }
      return sd ? freePoint(MARGIN + 20, sd.x0, sd.x1) : freePoint(MARGIN + 20);
    };
    // Robots per obstacle on a side (lower = room for more robots).
    var crowding = function (sd) {
      var nb = robots.filter(function (q) { return sideOf(q.x) === sd; }).length;
      var no = obstacles.filter(function (o) { return inSide(o.x, sd); }).length;
      return no ? nb / no : Infinity;
    };
    var pickGoal = function (bot) {
      if (!sides.length) return rawGoal(bot, null);
      var home = sideOf(bot.x);
      // Cross more readily from a crowded side to a sparser one, and rarely
      // the other way, so robots stay spread in proportion to obstacles.
      var p = CROSS_P;
      if (home) {
        var other = pickSide(home);
        if (other !== home) p = crowding(home) > crowding(other) + 0.35 ? 0.3 : 0.03;
      }
      var target = home && Math.random() >= p ? home : pickSide(home);
      return rawGoal(bot, target);
    };

    // Obstacles are placed per region (each side of the title, or the whole
    // hero on narrow screens), with a count proportional to that region's
    // usable area, so every side gets its share and wide screens stay busy.
    // Centers stay far enough from the hero's edges that robots can pass on
    // either side, and best-candidate sampling spreads them out evenly.
    var AREA_PER_OBSTACLE = 55000, MAX_OBSTACLES = 16;
    var layout = function () {
      var small = W < 720;
      computeSides();
      var clear = keepClear();
      var passage = 2 * (ROBOT_R + MARGIN) + 10;
      var rmax = small ? 18 : 26;
      var edge = function (r) { return r + MARGIN + 2 * ROBOT_R + (small ? 10 : 24); };
      var regions = sides.length ? sides.map(function (sd) { return { x0: sd.x0, x1: sd.x1, sd: sd }; })
                                 : [{ x0: 0, x1: W, sd: null }];
      var validAt = function (x, y, r, reg) {
        var e = edge(r);
        if (x < reg.x0 || x > reg.x1 || x < e || x > W - e || y < e || y > H - e) return false;
        return clear.every(function (b) {
          var cx = Math.max(b.x0, Math.min(x, b.x1)), cy = Math.max(b.y0, Math.min(y, b.y1));
          return Math.hypot(x - cx, y - cy) > r + MARGIN;
        });
      };
      // Usable area of each region, estimated by sampling.
      regions.forEach(function (reg) {
        var hits = 0, N = 160;
        for (var s = 0; s < N; s++) if (validAt(rand(reg.x0, reg.x1), rand(0, H), 16, reg)) hits++;
        var area = (hits / N) * (reg.x1 - reg.x0) * H;
        reg.target = hits ? Math.max(reg.x1 - reg.x0 >= 220 ? 2 : 1, Math.round(area / AREA_PER_OBSTACLE + 0.3)) : 0;
        reg.count = 0;
      });
      var total = regions.reduce(function (t, reg) { return t + reg.target; }, 0);
      if (total > MAX_OBSTACLES) {
        regions.forEach(function (reg) {
          reg.target = Math.max(reg.target ? 1 : 0, Math.round(reg.target * MAX_OBSTACLES / total));
        });
      }
      obstacles = [];
      var pic = portraitObstacle();
      if (pic) {
        obstacles.push(pic);
        regions.forEach(function (reg) { if (pic.x >= reg.x0 && pic.x <= reg.x1) reg.count++; });
      }
      regions.forEach(function (reg) {
        for (var k = 0; k < reg.target; k++) {
          var best = null, bestScore = -1;
          for (var c = 0, found = 0; c < 400 && found < 24; c++) {
            var r = rand(9, rmax);
            var x = rand(reg.x0, reg.x1), y = rand(0, H);
            if (!validAt(x, y, r, reg)) continue;
            var ok = true, score = Infinity;
            for (var j = 0; j < obstacles.length; j++) {
              var o = obstacles[j], d = Math.hypot(x - o.x, y - o.y);
              if (d < r + o.r + 2 * MARGIN + passage) { ok = false; break; }
              score = Math.min(score, d - r - o.r);
            }
            if (!ok) continue;
            found++;
            if (score > bestScore) { bestScore = score; best = { x: x, y: y, r: r }; }
          }
          if (!best) break;
          obstacles.push(best);
          reg.count++;
        }
      });
      // Robots scale with width and are shared out by obstacle count (largest
      // remainder), so no side ends up crowded with nothing to avoid.
      var n = small ? 3 : Math.max(4, Math.min(6, Math.round(W / 340)));
      var withObs = regions.filter(function (reg) { return reg.count; });
      if (!withObs.length) withObs = regions;
      var nObs = withObs.reduce(function (t, reg) { return t + (reg.count || 1); }, 0);
      var assigned = 0;
      withObs.forEach(function (reg) {
        reg.exact = n * (reg.count || 1) / nObs;
        reg.bots = Math.max(1, Math.floor(reg.exact));
        assigned += reg.bots;
      });
      withObs.slice().sort(function (a, b) { return (b.exact - b.bots) - (a.exact - a.bots); })
        .forEach(function (reg) { if (assigned < n) { reg.bots++; assigned++; } });
      robots = [];
      withObs.forEach(function (reg) {
        for (var i = 0; i < reg.bots; i++) {
          var p = freePoint(MARGIN + 20, Math.max(40, reg.x0), Math.min(W - 40, reg.x1));
          var bot = { x: p.x, y: p.y, th: rand(0, 6.28), goal: null,
                      trail: [], active: 0, nom: { x: 0, y: 0 }, u: { x: 0, y: 0 }, boost: 1 };
          setGoal(bot, pickGoal(bot));
          robots.push(bot);
        }
      });
    };

    var resize = function () {
      var r = hero.getBoundingClientRect();
      var oldW = W;
      W = r.width; H = r.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!robots.length || Math.abs(W - oldW) > 40) layout();
      draw();
    };

    // Project u onto { u : a.u >= b } for each constraint (cyclic projection,
    // a cheap stand-in for the CBF quadratic program).
    var filter = function (bot, unom) {
      var cons = [];
      var add = function (ox, oy, rad, share) {
        var dx = bot.x - ox, dy = bot.y - oy;
        var h = dx * dx + dy * dy - rad * rad;
        cons.push({ ax: 2 * dx, ay: 2 * dy, b: -ALPHA * h * share });
      };
      obstacles.forEach(function (o) { add(o.x, o.y, o.r + MARGIN, 1); });
      robots.forEach(function (q) { if (q !== bot) add(q.x, q.y, 2 * ROBOT_R + MARGIN, 0.5); });
      if (pointer.active) add(pointer.x, pointer.y, CURSOR_R + ROBOT_R + 4, 1);
      var ux = unom.x, uy = unom.y;
      for (var it = 0; it < 10; it++) {
        for (var i = 0; i < cons.length; i++) {
          var c = cons[i], dot = c.ax * ux + c.ay * uy;
          if (dot < c.b) {
            var n2 = c.ax * c.ax + c.ay * c.ay || 1;
            var s = (c.b - dot) / n2;
            ux += s * c.ax; uy += s * c.ay;
          }
        }
      }
      var sp = Math.hypot(ux, uy), cap = VMAX * 1.6;
      if (sp > cap) { ux *= cap / sp; uy *= cap / sp; }
      return { x: ux, y: uy };
    };

    var step = function (dt) {
      robots.forEach(function (bot) {
        var gx = bot.goal.x - bot.x, gy = bot.goal.y - bot.y;
        var gd = Math.hypot(gx, gy);
        if (gd < 10) { setGoal(bot, pickGoal(bot)); return; }
        // Track progress: the closest the robot has come to its goal. Long
        // trips and detours are fine as long as that keeps shrinking.
        if (gd < bot.best - PROGRESS_PX) { bot.best = gd; bot.noProgress = 0; }
        else bot.noProgress += dt;
        var k = Math.min(1, gd / 60);
        // Cross the open title column briskly; it has nothing to avoid. The
        // speed multiplier eases in and out (~1 s) rather than jumping.
        var boostTarget = sides.length && !sideOf(bot.x) && sideOf(bot.goal.x) ? TRANSIT : 1;
        bot.boost += (boostTarget - bot.boost) * Math.min(1, dt * 2.2);
        k *= bot.boost;
        var unom = { x: gx / gd * VMAX * k, y: gy / gd * VMAX * k };
        // Nominal planner: near an obstacle that blocks the goal, add a
        // tangential component so the robot flows around it instead of
        // stalling against the safety filter.
        var blockers = obstacles.slice();
        if (pointer.active) blockers.push({ x: pointer.x, y: pointer.y, r: CURSOR_R });
        blockers.forEach(function (o) {
          var dx = bot.x - o.x, dy = bot.y - o.y, d = Math.hypot(dx, dy) || 1;
          var gap = d - (o.r + MARGIN);
          if (gap > 45) return;
          var toward = -(dx * gx + dy * gy) / (d * gd);   // > 0 when goal lies past the obstacle
          if (toward <= 0) return;
          var tx = -dy / d, ty = dx / d;
          if (tx * gx + ty * gy < 0) { tx = -tx; ty = -ty; }
          var w = VMAX * 0.9 * toward * Math.max(0, 1 - gap / 45);
          unom.x += tx * w; unom.y += ty * w;
        });
        var u = filter(bot, unom);
        var corr = Math.hypot(u.x - unom.x, u.y - unom.y);
        bot.active += ((corr > 3 ? 1 : 0) - bot.active) * Math.min(1, dt * 6);
        bot.nom = unom; bot.u = u;
        bot.x = Math.max(8, Math.min(W - 8, bot.x + u.x * dt));
        bot.y = Math.max(8, Math.min(H - 8, bot.y + u.y * dt));
        if (Math.hypot(u.x, u.y) > 4) {
          var target = Math.atan2(u.y, u.x), d = target - bot.th;
          d = Math.atan2(Math.sin(d), Math.cos(d));
          bot.th += d * Math.min(1, dt * 5);
        }
        // Stuck (deadlocked, or circling a goal the cursor sits on): no
        // progress for a while, so pick a plain free goal on this side.
        if (bot.noProgress > STUCK_S) {
          var hs = sideOf(bot.x);
          setGoal(bot, hs ? freePoint(MARGIN + 20, hs.x0, hs.x1) : freePoint(MARGIN + 20));
        }
        bot.trail.push(bot.x, bot.y);
        if (bot.trail.length > 90) bot.trail.splice(0, 2);
      });
    };

    var draw = function () {
      var gain = W < 720 ? 0.55 : 1;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1;

      // Obstacles with dashed keep-out boundary.
      obstacles.forEach(function (o) {
        if (!o.portrait) {   // the image itself is the portrait's body
          ctx.beginPath();
          ctx.arc(o.x, o.y, o.r, 0, 6.2832);
          ctx.fillStyle = rgba(col.base, 0.07 * gain);
          ctx.fill();
          ctx.strokeStyle = rgba(col.base, 0.4 * gain);
          ctx.stroke();
        }
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r + MARGIN, 0, 6.2832);
        ctx.strokeStyle = rgba(col.dash, Math.min(1, 0.22 * col.dashK) * gain);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Cursor keep-out region.
      if (pointer.active) {
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, CURSOR_R, 0, 6.2832);
        ctx.strokeStyle = rgba(col.accent, Math.min(1, 0.45 * col.dashK) * gain);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 1.8, 0, 6.2832);
        ctx.fillStyle = rgba(col.accent, 0.6 * gain);
        ctx.fill();
      }

      robots.forEach(function (bot) {
        var a = bot.active;
        // Trail.
        var t = bot.trail;
        for (var i = 2; i < t.length; i += 2) {
          ctx.beginPath();
          ctx.moveTo(t[i - 2], t[i - 1]);
          ctx.lineTo(t[i], t[i + 1]);
          ctx.strokeStyle = rgba(col.accent, (i / t.length) * 0.22 * gain);
          ctx.stroke();
        }
        // Goal marker.
        ctx.beginPath();
        ctx.moveTo(bot.goal.x - 4, bot.goal.y); ctx.lineTo(bot.goal.x + 4, bot.goal.y);
        ctx.moveTo(bot.goal.x, bot.goal.y - 4); ctx.lineTo(bot.goal.x, bot.goal.y + 4);
        ctx.strokeStyle = rgba(col.base, 0.35 * gain);
        ctx.stroke();
        // Nominal (dashed) vs filtered (solid) command while the filter acts.
        if (a > 0.05) {
          var sc = 0.9;
          ctx.setLineDash([2, 3]);
          ctx.beginPath();
          ctx.moveTo(bot.x, bot.y);
          ctx.lineTo(bot.x + bot.nom.x * sc, bot.y + bot.nom.y * sc);
          ctx.strokeStyle = rgba(col.dash, Math.min(1, 0.55 * col.dashK) * a * gain);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(bot.x, bot.y);
          ctx.lineTo(bot.x + bot.u.x * sc, bot.y + bot.u.y * sc);
          ctx.strokeStyle = rgba(col.accent, 0.75 * a * gain);
          ctx.stroke();
        }
        // Safety ring.
        ctx.beginPath();
        ctx.arc(bot.x, bot.y, ROBOT_R + MARGIN * 0.6, 0, 6.2832);
        ctx.fillStyle = rgba(col.accent, 0.07 * a * gain);
        ctx.fill();
        ctx.lineWidth = 1 + 0.4 * a;
        ctx.strokeStyle = a > 0.05 ? rgba(col.accent, (0.3 + 0.55 * a) * gain) : rgba(col.base, 0.28 * gain);
        ctx.stroke();
        ctx.lineWidth = 1;
        // Robot body (unicycle glyph).
        ctx.save();
        ctx.translate(bot.x, bot.y);
        ctx.rotate(bot.th);
        ctx.beginPath();
        ctx.moveTo(ROBOT_R + 2, 0);
        ctx.lineTo(-ROBOT_R, -ROBOT_R + 0.5);
        ctx.lineTo(-ROBOT_R + 2.5, 0);
        ctx.lineTo(-ROBOT_R, ROBOT_R - 0.5);
        ctx.closePath();
        ctx.fillStyle = rgba(col.body, 0.75 * gain);
        ctx.fill();
        ctx.restore();
      });
    };

    var loop = function (now) {
      if (!running) return;
      var dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      step(dt);
      draw();
      requestAnimationFrame(loop);
    };
    var start = function () {
      if (running || reduceMotion || !visible || document.hidden) return;
      running = true;
      last = 0;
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
    themeListeners.push(function () { readColors(); draw(); });

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 120);
    });

    resize();
    // Web fonts can shift the hero text after first layout; place obstacles
    // again once they have loaded so the keep-clear zones are accurate.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { resize(); layout(); draw(); });
    }
    if (reduceMotion) {
      // Static snapshot: settle the robots briefly so the frame looks natural.
      for (var s = 0; s < 120; s++) step(1 / 30);
      draw();
    }
    start();
  }
  })();

  /* ---------- Photo gallery lightbox ---------- */
  (function () {
    var box = document.querySelector(".lightbox");
    var tiles = document.querySelectorAll(".gallery__tile");
    if (!box || !tiles.length || typeof box.showModal !== "function") return;
    var img = box.querySelector("img");
    var cap = box.querySelector(".lightbox__cap");
    var index = 0;
    var show = function (i) {
      index = (i + tiles.length) % tiles.length;
      var t = tiles[index];
      var src = t.querySelector("img");
      img.src = src.getAttribute("src");
      img.alt = src.getAttribute("alt");
      var coords = t.querySelector(".gallery__coords");
      cap.textContent = t.querySelector(".gallery__activity").textContent + " \u2014 " +
        t.querySelector(".gallery__place").textContent +
        (coords ? "  \u00b7  " + coords.textContent : "");
    };
    tiles.forEach(function (t, i) {
      t.querySelector(".gallery__open").addEventListener("click", function () {
        show(i);
        box.showModal();
      });
    });
    box.querySelector(".lightbox__close").addEventListener("click", function () { box.close(); });
    box.querySelector(".lightbox__nav--prev").addEventListener("click", function () { show(index - 1); });
    box.querySelector(".lightbox__nav--next").addEventListener("click", function () { show(index + 1); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  })();

  /* ---------- Publications: cite toggle, paper menus, copy, topic filters ---------- */
  document.querySelectorAll(".pub__toggle").forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!panel) return;
    btn.addEventListener("click", function () {
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  // Paper menus: close on outside click, Escape, or after choosing a link.
  (function () {
    var menus = document.querySelectorAll(".pub__menu");
    if (!menus.length) return;
    var closeAll = function (except) {
      menus.forEach(function (m) { if (m !== except) m.open = false; });
    };
    document.addEventListener("click", function (e) {
      var m = e.target.closest ? e.target.closest(".pub__menu") : null;
      closeAll(m);
      if (m && e.target.closest(".pub__menu-list a")) m.open = false;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      menus.forEach(function (m) {
        if (m.open) { m.open = false; m.querySelector("summary").focus(); }
      });
    });
  })();
  document.querySelectorAll(".pub__copy").forEach(function (copy) {
    if (!navigator.clipboard) { copy.remove(); return; }
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(copy.parentNode.querySelector("code").textContent).then(function () {
        copy.textContent = "copied";
        setTimeout(function () { copy.textContent = "copy"; }, 1500);
      });
    });
  });
  (function () {
    var chips = document.querySelectorAll(".pub-filter");
    if (!chips.length) return;
    var years = document.querySelectorAll(".pub-timeline .tl");
    var apply = function (topic) {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-topic") === topic)); });
      years.forEach(function (y) {
        var any = false;
        y.querySelectorAll(".pub").forEach(function (p) {
          var show = !topic || (p.getAttribute("data-topics") || "").split("|").indexOf(topic) !== -1;
          p.hidden = !show;
          if (show) { any = true; p.classList.add("is-visible"); }
        });
        y.hidden = !any;
      });
    };
    chips.forEach(function (c) {
      c.addEventListener("click", function () { apply(c.getAttribute("data-topic")); });
    });
  })();

  /* ---------- Card spotlight (follows cursor) ---------- */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".feature__wrapper .archive__item, .tl__entry").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }
})();
