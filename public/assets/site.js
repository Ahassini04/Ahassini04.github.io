/* =========================================================================
   Ahmed Hassini — portfolio behaviour
     1. case studies     — the overlay each card opens
     2. counters         — GPA and graduation year count up once in view
     3. spotlight        — each card lights where the cursor is
     4. thread           — the spine fills as you read; knots light as you pass
     5. network ground   — drifting nodes that link up, drawn to the cursor
   ========================================================================= */
(function () {
  "use strict";
  const root = document.documentElement;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp01 = v => Math.max(0, Math.min(1, v));

  /* =======================================================================
     1. CASE STUDIES
     ======================================================================= */
  const CASES = {
    scholaris: {
      kicker: "Current", title: "Scholaris — University of Toronto Libraries",
      meta: "Sept 2026 – Apr 2027 · Repository Development",
      problem: "Canadian institutions each running their own research repository duplicates infrastructure and fragments discovery.",
      approach: "One shared national service on DSpace, with every instance running in Docker. I test and triage tooling issues across upgrades and validate metadata through the DSpace REST API. I also built a Python automation that pulls each institution's spreadsheet through the Google Sheets API, converts it into XML config files that are tested and deployed to that institution's production DSpace instance, and writes the changes back to the sheet, so the two stay in sync without hours of manual conversion.",
      outcome: "Config updates that took about an hour by hand now take two minutes (~97% faster), for all 30 institutions on the shared service.",
      flow: ["Institution spreadsheet", "Google Sheets API", "Python converts to XML configs", "Tested, deployed to DSpace", "Changes synced back"],
      tags: ["Python", "Java", "Google Cloud", "Docker", "DSpace"],
      links: [["Scholaris", "https://scholaris.ca"], ["DSpace", "https://github.com/DSpace/DSpace"]],
      bullets: [
        "Cut config updates from 1 hour to 2 minutes (~97%) for all 30 institutions by building a two-way Python sync between their spreadsheets (Google Sheets API), XML configs, and DSpace.",
        "Keep a national research repository stable for 30 Canadian institutions by testing every release and triaging issues through the DSpace REST API.",
        "Linked all 30 institutions' standardized config sheets to DSpace through the Google Sheets API, removing manual steps, and write technical documentation for every tool I build."
      ]
    },
    ecobee: {
      kicker: "Co-op · Smart home iOS", title: "ecobee — iOS Engineer",
      meta: "May 2025 – Aug 2026 · 16-month co-op",
      problem: "ecobee's smart security app runs in 2M+ homes, so every feature has to be dependable: a regression reaches a lot of people, and the work often spans iOS, Android and the backend.",
      approach: "I worked across ecobee's smart security app. One example: I rebuilt the smart camera Activity Feed in Swift and SwiftUI so it surfaces person and package detection alongside motion. Beyond that, I contributed to 8+ features — writing client-side GraphQL queries and reviewing backend schemas against iOS standards, leading a 3+ sprint epic across the iOS and Android teams, covering everything I shipped with XCTest, keeping CircleCI green, and refactoring legacy code into reusable SwiftUI components.",
      outcome: "Shipped 8+ features to an app used across 2M+ homes. The revamped Activity Feed raised engagement, and a cross-platform epic planned for three sprints landed in two.",
      flow: ["Camera detects an event", "Person · package · motion", "GraphQL query", "SwiftUI Activity Feed", "XCTest + CircleCI", "Shipped to 2M+ homes"],
      tags: ["Swift", "SwiftUI", "GraphQL", "Xcode", "CircleCI", "Jira"],
      links: [["Private — employer codebase", null]],
      bullets: [
        "Increased smart camera Activity Feed engagement across 2M+ homes by rebuilding the feed in SwiftUI to surface person and package detection events alongside motion.",
        "Delivered a 3-sprint epic in 2 sprints by splitting it into 30+ Jira tickets and coordinating the iOS and Android teams (Kotlin, Java).",
        "Made Bluetooth device pairing more reliable by reworking the pairing flow in Swift.",
        "Caught regressions before release with unit, integration, regression, performance, and end-to-end tests, run through fastlane on CircleCI.",
        "Kept a large Swift and Objective-C codebase easier to change by refactoring legacy screens into reusable SwiftUI components and reviewing GraphQL schemas with backend engineers."
      ]
    },
    teaching: {
      kicker: "Teaching · Since 2024", title: "Teaching Assistant, UofT",
      meta: "Sept 2024 – Apr 2027 · MAT186, MAT187, MAT223",
      problem: "Lecture material lands unevenly. A tutorial is where it either clicks or doesn't.",
      approach: "Turn each week's lecture into hands-on problem solving, then hold office hours for the students the tutorial didn't reach.",
      outcome: "150+ students across four terms, with 80%+ sustained tutorial attendance.",
      flow: ["Weekly lecture", "Tutorial of ~40", "Office hours", "Individual feedback"],
      tags: ["Calculus I", "Calculus II", "Linear Algebra I"],
      links: [["MAT186 · MAT187 · MAT223", null]],
      bullets: [
        "Taught 150+ students calculus and linear algebra through clear communication and structured explanations, leading weekly tutorials, answering questions, and grading across four terms.",
        "Encouraged critical thinking by breaking complex concepts into step-by-step approaches, using student feedback to build a supportive learning environment.",
        "Selected as an undergraduate TA from a competitive pool of mainly graduate students."
      ]
    },
    ihsan: {
      kicker: "Featured · iOS app", title: "Ihsan",
      meta: "2023 – now · founder · App Store",
      problem: "Staying consistent with prayer and worship through a busy day is hard, and most apps stop at a timetable — often one that assumes a single calculation method.",
      approach: "A companion rather than a timetable. Location-aware prayer times across calculation methods worldwide, then support for the rest of the day's worship: a Qibla compass, a prayer tracker with reminders, and home- and lock-screen widgets that keep it all a glance away.",
      outcome: "Nearly 1,000 people use it, with a 5.0 rating from 27 App Store reviews. Founded in 2023 and run with a friend.",
      flow: ["Your location", "Calculation method", "Prayer times", "Tracker & reminders", "Qibla & widgets"],
      tags: ["Swift", "SwiftUI", "WidgetKit", "CoreLocation", "Figma"],
      links: [["App Store", "https://apps.apple.com/us/app/ihsan/id6498401513"], ["ihsanpath.com", "https://www.ihsanpath.com"], ["Website code", "https://github.com/Ahassini04/ihsan-website"]],
      bullets: [
        "Founded and grew an iOS prayer app to nearly 1,000 users, owning its roadmap, design, and every release through App Store Connect.",
        "Kept a growing Swift codebase easy to change with MVVM, 20 view models, and protocol-based service interfaces.",
        "Kept prayer times accurate as users travel with CoreLocation region monitoring across calculation methods worldwide.",
        "Put the app a glance away with home-screen, lock-screen, and Control Center widgets and Siri Shortcuts, while still supporting iOS 15."
      ]
    },
    msr: {
      kicker: "Track winner · UmmahHacks", title: "Movie Scene Replacer",
      meta: "Jan 2026 · Open Innovation track · team of 4",
      problem: "Families skip films over a handful of scenes. Cutting those scenes breaks the plot, so the usual filters make the film incoherent.",
      approach: "Split the film into scenes, score each one with vision, then regenerate the flagged scenes rather than removing them — so the narrative survives the edit.",
      outcome: "Won the Open Innovation track at a 101-participant hackathon, built with a team of four.",
      flow: ["PySceneDetect splits", "GPT-4o scores", "Flagged scenes", "Veo 3.1 regenerates", "Film reassembled"],
      tags: ["Python", "Flask", "GPT-4o", "Veo 3.1", "OpenCV", "Next.js"],
      links: [["GitHub", "https://github.com/MaazGhazi/ummah"]],
      bullets: [
        "Won the Open Innovation track among 101 participants with an AI pipeline that replaces inappropriate film scenes while preserving the plot.",
        "Segmented films with PySceneDetect, flagged scenes with GPT-4o vision, and regenerated them with Veo 3.1.",
        "Added an audio filter for explicit language, served through a Flask API and Next.js frontend."
      ]
    },
    loyalty: {
      kicker: "Apple Wallet · Full-stack", title: "Digital Loyalty Card",
      meta: "May 2026 · built solo",
      problem: "The club's coffee cart had no loyalty system at all. Going digital was the easiest and most effective way to start one: nothing to print or lose, and members already carry their phones.",
      approach: "Apple Wallet instead of an app. Passes are signed server-side and pushed over APNs, so a member's card updates on the lock screen the moment points change.",
      outcome: "Built and shipped solo, with an admin dashboard non-technical club members use to push updates to every member at once.",
      flow: ["Member self-registers", "PassKit signs the pass", "Points change", "APNs push", "Pass updates on lock screen"],
      tags: ["TypeScript", "Node.js", "Express", "Supabase", "Apple Wallet PassKit"],
      links: [["GitHub", "https://github.com/Ahassini04/OSP-Digital-Card"]],
      bullets: [
        "Synced card balances to members' phones within seconds of every purchase with a custom HTTP/2 APNs client that multiplexes pushes over one connection.",
        "Implemented Apple's 5-endpoint Wallet web service on a 6-table PostgreSQL schema, secured with HMAC-signed links and row-level security.",
        "Let non-technical club members run it themselves with an admin dashboard for QR scanning and live card design, deployed on Railway."
      ]
    },
    uni: {
      kicker: "Web app · Live", title: "Uni Planner",
      meta: "2026 · live on the web",
      problem: "A semester lives in five places: a syllabus PDF, a calendar, a to-do app, a spreadsheet of grades, and memory.",
      approach: "One offline-first app holding all of it. Local storage is the source of truth so it works without a connection; sync is optional rather than required.",
      outcome: "Runs live, and every push and pull request is checked by 108 unit tests and Playwright end-to-end tests in CI.",
      flow: ["Local-first store", "Calendar · Kanban · Courses", "Grade projection", "Optional Supabase sync"],
      tags: ["Next.js", "TypeScript", "Tailwind", "dnd-kit"],
      links: [["school-organizer.pages.dev", "https://school-organizer.pages.dev"], ["GitHub", "https://github.com/Ahassini04/school-organizer"]],
      bullets: [
        "Verified every push and pull request with a GitHub Actions pipeline running lint, type checks, 108 Vitest unit tests, and Playwright end-to-end tests.",
        "Wrote unit tests for the tricky date and grade logic, like recurring classes over reading week and GPA boundaries.",
        "Made storage swappable without UI changes through one adapter over offline IndexedDB and optional Supabase sync."
      ]
    }
  };
  const ORDER = ["scholaris", "ecobee", "teaching", "ihsan", "msr", "loyalty", "uni"];

  const cs = document.getElementById("cs");
  const wrap = document.querySelector(".wrap");
  const $ = id => document.getElementById(id);
  const esc = t => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  let current = null, returnFocus = null;

  function openCase(id) {
    const c = CASES[id];
    if (!c) return;
    current = id;
    $("csk").textContent = c.kicker;
    $("cst").textContent = c.title;
    $("csm").textContent = c.meta;
    $("csp").textContent = c.problem;
    $("csa").textContent = c.approach;
    $("cso").textContent = c.outcome;
    $("csf").innerHTML = '<div class="flow">' + c.flow.map((s, i) =>
      '<div class="fstep"><b>' + String(i + 1).padStart(2, "0") + '</b>' + esc(s) +
      '<span class="fpulse" style="animation-delay:' + (i * 0.32).toFixed(2) + 's"></span></div>').join("") + '</div>';
    $("csg").innerHTML = c.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join("");
    // only public links are shown; a project with none drops the section
    const pub = c.links.filter(([, href]) => href);
    $("cslk").hidden = !pub.length;
    $("csl").innerHTML = pub.length ? '<div class="lk">' + pub.map(([label, href]) =>
      '<a href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(label) + ' ↗</a>').join("") + '</div>' : "";
    $("csb").innerHTML = c.bullets.map(b => '<div class="bl"><i>›</i><span>' + esc(b) + '</span></div>').join("");
    if (!cs.classList.contains("on")) {
      returnFocus = document.activeElement;
      cs.classList.add("on");
      cs.setAttribute("aria-hidden", "false");
      wrap.inert = true;
      document.body.style.overflow = "hidden";
    }
    cs.scrollTop = 0;
    $("csx").focus({ preventScroll: true });
  }
  function closeCase() {
    cs.classList.remove("on");
    cs.setAttribute("aria-hidden", "true");
    wrap.inert = false;
    document.body.style.overflow = "";
    if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
  }
  function stepCase(n) {
    const i = ORDER.indexOf(current);
    openCase(ORDER[(i + n + ORDER.length) % ORDER.length]);
  }

  document.querySelectorAll("[data-cs]").forEach(card => {
    card.addEventListener("click", e => {
      if (e.target.closest("a")) return;                 // external links go where they say
      openCase(card.dataset.cs);
    });
  });
  $("csx").addEventListener("click", closeCase);
  $("csprev").addEventListener("click", () => stepCase(-1));
  $("csnext").addEventListener("click", () => stepCase(1));
  addEventListener("keydown", e => {
    if (!cs.classList.contains("on")) return;
    if (e.key === "Escape") closeCase();
    else if (e.key === "ArrowRight") stepCase(1);
    else if (e.key === "ArrowLeft") stepCase(-1);
    else if (e.key === "Tab") {                            // keep focus inside the dialog
      const f = [...cs.querySelectorAll("a[href],button")].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* =======================================================================
     2. COUNTERS
     ======================================================================= */
  const fmt = (v, dec, raw) => raw ? String(Math.round(v)) : dec ? v.toFixed(dec) : Math.round(v).toLocaleString();
  const settle = el => {
    const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, raw = el.dataset.raw === "1";
    el.textContent = fmt(to, dec, raw);
  };
  if (reduced || !("IntersectionObserver" in window)) {
    document.querySelectorAll("[data-count]").forEach(settle);
  } else {
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target; io.unobserve(el);
      const to = parseFloat(el.dataset.count), dec = +el.dataset.dec || 0, raw = el.dataset.raw === "1";
      const from = raw ? Math.max(0, to - 6) : 0, D = 1100;
      let t0 = null;
      const tick = t => {
        if (t0 === null) t0 = t;                           // one clock: rAF's own
        const k = clamp01((t - t0) / D), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(from + (to - from) * e, dec, raw);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.4 });
    document.querySelectorAll("[data-count]").forEach(el => io.observe(el));
  }

  /* =======================================================================
     3. SPOTLIGHT — the card under the cursor lights from that point
     ======================================================================= */
  (function () {
    let card = null, x = 0, y = 0, queued = false;
    addEventListener("pointermove", e => {
      card = e.target.closest ? e.target.closest(".t") : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      x = e.clientX - r.left; y = e.clientY - r.top;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        if (card) { card.style.setProperty("--cx", x + "px"); card.style.setProperty("--cy", y + "px"); }
      });
    }, { passive: true });
  })();

  /* =======================================================================
     4. THREAD — the reading line sits 62% down the window.  The gold fill
     runs down the spine to exactly that line; a card's string lights only
     once the gold has reached its knot, and a section's capsule lights once
     the reading line has passed it.
     ======================================================================= */
  (function () {
    const sections = [...document.querySelectorAll(".gsec")].map(sec => ({
      capsule: sec.querySelector(".shead h2"),
      tiles: sec.querySelector(".tiles"),
      spine: sec.querySelector(".spine")
    })).filter(x => x.tiles && x.spine);
    const TOUCH = 8;                     // knot radius + spark radius
    let queued = false;
    function update() {
      queued = false;
      const line = innerHeight * 0.62;
      for (const { capsule, tiles, spine } of sections) {
        if (capsule) {
          const c = capsule.getBoundingClientRect();
          capsule.classList.toggle("reached", c.top + c.height / 2 <= line);
        }
        // measured against the spine itself (it stops short of the section's
        // bottom), so the gold's leading edge sits exactly on the reading line
        const s = spine.getBoundingClientRect();
        const f = clamp01((line - s.top) / s.height);
        const head = s.top + f * s.height;
        tiles.style.setProperty("--fill", (f * 100).toFixed(2) + "%");
        tiles.classList.toggle("started", f > 0.002);
        tiles.classList.toggle("done", f >= 0.999);
        tiles.querySelectorAll(".t").forEach(t => {
          const n = t.querySelector(".node");
          // The knot (8px) is centred on the bottom edge of its string, and the
          // spark riding the gold's leading edge is 8px too: the string lights
          // the moment the two circles touch, i.e. centres 8px apart.
          t.classList.toggle("lit", !!n && n.getBoundingClientRect().bottom - TOUCH <= head);
        });
      }
    }
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    update();
  })();

  /* =======================================================================
     5. NETWORK GROUND — nodes drift and link when close.  While a mouse is
     over the page, nearby nodes are drawn toward it and tie into it in gold.
     With no pointer (touch, or the mouse has left) they simply drift.
     ======================================================================= */
  (function () {
    const cv = document.getElementById("field");
    if (!cv || !cv.getContext) return;
    const ctx = cv.getContext("2d");
    const TAU = Math.PI * 2, LINK = 132, REACH = 190;
    let W = 0, H = 0, nodes = [], px = -1e4, py = -1e4, present = false, raf = 0;
    let base = [255, 255, 255, 0.12], ac = [227, 182, 74];
    const rgba = (c, a) => "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + Math.max(0, Math.min(1, a)).toFixed(3) + ")";

    function colours() {
      const s = getComputedStyle(root);
      const d = (s.getPropertyValue("--dot").match(/[\d.]+/g) || []).map(Number);
      if (d.length >= 3) base = [d[0], d[1], d[2], d.length > 3 ? d[3] : 1];
      const h = s.getPropertyValue("--ac").trim().replace("#", "");
      if (/^[0-9a-f]{6}$/i.test(h)) { const v = parseInt(h, 16); ac = [v >> 16 & 255, v >> 8 & 255, v & 255]; }
    }
    function spawn() {
      const a = Math.random() * TAU, s = 0.15 + Math.random() * 0.3;
      return { x: Math.random() * W, y: Math.random() * H, vx: Math.cos(a) * s, vy: Math.sin(a) * s, d: Infinity };
    }
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      cv.style.width = W + "px"; cv.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(40, Math.min(150, Math.round(W * H / 11000)));
      while (nodes.length < n) nodes.push(spawn());
      nodes.length = n;
      for (const q of nodes) { q.x = Math.min(q.x, W); q.y = Math.min(q.y, H); }
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (const q of nodes) {
        if (present) {
          const ex = px - q.x, ey = py - q.y, d = Math.hypot(ex, ey);
          q.d = d;
          if (d < REACH && d > 1) { q.vx += ex / d * 0.012; q.vy += ey / d * 0.012; }
        } else q.d = Infinity;
        const s = Math.hypot(q.vx, q.vy);
        if (s > 0.9) { q.vx *= 0.9 / s; q.vy *= 0.9 / s; }
        if (s < 0.12) { q.vx *= 1.05; q.vy *= 1.05; }
        if (!reduced) { q.x += q.vx; q.y += q.vy; }
        if (q.x < 0 || q.x > W) q.vx *= -1;
        if (q.y < 0 || q.y > H) q.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > LINK) continue;
        const k = 1 - d / LINK, near = Math.max(0, 1 - Math.min(a.d, b.d) / REACH);
        ctx.strokeStyle = near > 0.05 ? rgba(ac, (0.12 + 0.55 * near) * k) : rgba(base, base[3] * 2.6 * k);
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
      for (const q of nodes) {
        const k = Math.max(0, 1 - q.d / REACH);
        if (k > 0) {
          ctx.strokeStyle = rgba(ac, 0.6 * k);
          ctx.beginPath(); ctx.moveTo(q.x, q.y); ctx.lineTo(px, py); ctx.stroke();
        }
        ctx.fillStyle = k > 0.05 ? rgba(ac, 0.35 + 0.6 * k) : rgba(base, base[3] * 4);
        ctx.beginPath(); ctx.arc(q.x, q.y, 1.5 + k * 1.3, 0, TAU); ctx.fill();
      }
    }
    function frame() { draw(); raf = requestAnimationFrame(frame); }

    addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;   // touch just scrolls
      px = e.clientX; py = e.clientY; present = true;
      if (reduced) draw();
    }, { passive: true });
    document.documentElement.addEventListener("mouseleave", () => { present = false; if (reduced) draw(); });
    addEventListener("blur", () => { present = false; });
    let pending = false;
    addEventListener("resize", () => {
      if (pending) return;
      pending = true;
      requestAnimationFrame(() => { pending = false; resize(); if (reduced) draw(); });
    });

    colours(); resize();
    if (reduced) draw(); else raf = requestAnimationFrame(frame);
  })();

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
