/* ==========================================================================
   FATIMAH SYEDAH — Cute Sakura Portfolio Engine
   Includes:
   1. Interactive Falling Cherry Blossom Petals & Floating Dots (Top-Right Origin)
   2. Cute Roaming Animated GIF Companions (Bunny, Kitty & Floating Cloud)
   3. Portfolio Filters, Case Study Modal, AI Video Studio & Showreel Lightbox
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    activeCategory: "All",
    activeProjectIndex: 0,
    activeReelIndex: 0,
    reelPlaying: true,
    reelElapsed: 0,
    lightboxOpen: false,
    lightboxPlaying: true,
    lightboxSceneIndex: 0,
    lightboxTick: 0,
    fxEnabled: false
  };

  /* ---------- Helpers ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function formatSMPTE(totalFrames) {
    const fps = 24;
    const f = totalFrames % fps;
    const totalSec = Math.floor(totalFrames / fps);
    const s = totalSec % 60;
    const m = Math.floor(totalSec / 60) % 60;
    return `00:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(f).padStart(2, "0")}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* ==========================================================================
     1. INTERACTIVE CHERRY BLOSSOM PETALS & FLOATING DOTS (TOP-RIGHT ORIGIN)
     Inspired by Antigravity's floating particles + gentle wind & cursor swirl!
     ========================================================================== */
  let spawnBurstAt = () => {};
  let startSakuraLoop = () => {};
  let stopSakuraLoop = () => {};
  let startPetsLoop = () => {};
  let stopPetsLoop = () => {};

  function initSakuraCanvas() {
    const canvas = $("#sakuraCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const mouse = { x: -9999, y: -9999, active: false };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    });
    window.addEventListener("mouseleave", () => {
      mouse.active = false;
    });

    const PETAL_COLORS = [
      { fill: "#ffd1e3", rim: "#ff9ec2" },
      { fill: "#ffb8d4", rim: "#ff8ab7" },
      { fill: "#ffe4ee", rim: "#ffb3cf" },
      { fill: "#fff0f6", rim: "#ffc2d9" },
      { fill: "#ffc4dc", rim: "#f57fa9" }
    ];

    const DOT_COLORS = ["#ffb5d2", "#ffd6e8", "#e5c6ff", "#ffe5b8", "#ff8fb8"];

    function createPetal(prewarm = false) {
      // Spawn specifically from the TOP-RIGHT corner zone
      const fromRightEdge = Math.random() < 0.42;
      let x, y;
      if (prewarm) {
        // Distribute along diagonal stream from top-right to bottom-left on initial load
        const t = Math.random();
        x = width * (0.12 + 0.92 * Math.random());
        y = height * Math.random();
        if (t > 0.5) {
          x = width - Math.random() * width * 0.72;
          y = Math.random() * height * 0.7;
        }
      } else if (fromRightEdge) {
        x = width + 10 + Math.random() * 45;
        y = -15 + Math.random() * (height * 0.48);
      } else {
        x = width * (0.42 + Math.random() * 0.65);
        y = -25 - Math.random() * 60;
      }

      const depth = 0.55 + Math.random() * 0.85;
      const palette = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
      return {
        kind: "petal",
        x,
        y,
        vx: -(0.65 + Math.random() * 1.15) * depth, // drifts left from top-right!
        vy: (0.65 + Math.random() * 1.05) * depth,  // falls gently downward
        pushX: 0,
        pushY: 0,
        size: (7 + Math.random() * 8.5) * depth,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.032,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.028 + Math.random() * 0.035,
        swayAmp: 0.35 + Math.random() * 0.55,
        opacity: 0.55 + Math.random() * 0.4,
        palette
      };
    }

    function createFloatingDot(prewarm = false) {
      // Antigravity-style luminous floating sakura pollen dots drifting from top-right
      return {
        kind: "dot",
        x: prewarm ? Math.random() * width : width * (0.45 + Math.random() * 0.6),
        y: prewarm ? Math.random() * height : -12 - Math.random() * 40,
        vx: -(0.22 + Math.random() * 0.5),
        vy: 0.25 + Math.random() * 0.45,
        pushX: 0,
        pushY: 0,
        size: 1.8 + Math.random() * 2.8,
        pulsePhase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.03 + Math.random() * 0.03,
        color: DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)],
        opacity: 0.45 + Math.random() * 0.45
      };
    }

    const petals = Array.from({ length: 34 }, () => createPetal(true));
    const dots = Array.from({ length: 26 }, () => createFloatingDot(true));
    const bursts = [];

    spawnBurstAt = (bx, by) => {
      if (!state.fxEnabled) return;
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8 + Math.random() * 0.4;
        const speed = 1.6 + Math.random() * 2.6;
        bursts.push({
          x: bx,
          y: by,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed - 0.8,
          size: 5 + Math.random() * 5,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          life: 1,
          palette: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]
        });
      }
    };

    function drawSakuraPetal(p, alpha) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const flutterScale = 0.48 + 0.52 * Math.abs(Math.cos(p.flutterPhase));
      ctx.scale(1, flutterScale);
      ctx.globalAlpha = alpha;

      const s = p.size;
      // Heart-notched cherry blossom petal silhouette
      const grad = ctx.createRadialGradient(0, -s * 0.2, s * 0.1, 0, 0, s * 1.25);
      grad.addColorStop(0, "#fff8fb");
      grad.addColorStop(0.55, p.palette.fill);
      grad.addColorStop(1, p.palette.rim);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.9);
      ctx.bezierCurveTo(s * 0.95, s * 0.45, s * 0.95, -s * 0.65, s * 0.24, -s * 0.85);
      ctx.lineTo(0, -s * 0.48); // signature sakura petal notch
      ctx.lineTo(-s * 0.24, -s * 0.85);
      ctx.bezierCurveTo(-s * 0.95, -s * 0.65, -s * 0.95, s * 0.45, 0, s * 0.9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function applyCursorPhysics(item, radius = 125) {
      if (mouse.active) {
        const dx = item.x - mouse.x;
        const dy = item.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < radius) {
          const force = (1 - dist / radius) * 0.55;
          item.pushX += (dx / dist) * force;
          item.pushY += (dy / dist) * force;
        }
      }
      item.pushX *= 0.94;
      item.pushY *= 0.94;
    }

    let time = 0;
    let rafId = null;
    function tick() {
      if (!state.fxEnabled) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);

      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Gentle breeze wave coming from top-right
      const breeze = Math.sin(time * 0.9) * 0.22;

      // 1. Floating pastel dots (Antigravity-like particle atmosphere)
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        applyCursorPhysics(d, 130);
        d.pulsePhase += d.pulseSpeed;
        d.x += d.vx + breeze * 0.5 + d.pushX;
        d.y += d.vy + Math.cos(d.pulsePhase) * 0.16 + d.pushY;

        if (d.x < -20 || d.y > height + 20) {
          dots[i] = createFloatingDot(false);
          continue;
        }

        const glowAlpha = d.opacity * (0.65 + 0.35 * Math.sin(d.pulsePhase));
        ctx.save();
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = d.color;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Falling cherry blossom petals from top-right
      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        applyCursorPhysics(p, 140);
        p.flutterPhase += p.flutterSpeed;
        p.angle += p.spin + p.pushX * 0.015;

        p.x += p.vx + breeze - Math.sin(p.flutterPhase) * p.swayAmp + p.pushX;
        p.y += p.vy + Math.cos(p.flutterPhase) * 0.25 + p.pushY;

        if (p.x < -45 || p.y > height + 45) {
          petals[i] = createPetal(false);
          continue;
        }

        drawSakuraPetal(p, p.opacity);
      }

      // 3. Cute petal bursts on interaction
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.05;
        b.angle += b.spin;
        b.life -= 0.022;
        if (b.life <= 0) {
          bursts.splice(i, 1);
          continue;
        }
        drawSakuraPetal({ ...b, flutterPhase: b.life * 6 }, b.life);
      }
    }

    startSakuraLoop = () => {
      if (!rafId) {
        resize();
        rafId = requestAnimationFrame(tick);
      }
    };

    stopSakuraLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    };
  }

  /* ==========================================================================
     2. CUTE ROAMING ANIMATED GIF COMPANIONS (BUNNY, KITTY & CLOUD)
     ========================================================================== */
  function initRoamingPets() {
    const bunnyEl = $("#petBunny");
    const catEl = $("#petCat");
    const cloudEl = $("#petCloud");
    if (!bunnyEl || !catEl || !cloudEl) return;

    const bunnyLines = [
      "hi! welcome to Syd Studio 🌸",
      "click any project to peek! ✿",
      "hop hop~ catching petals! 🎀",
      "graphic design + ai magic ✨"
    ];
    const catLines = [
      "meow~ check out the AI videos! 🎬",
      "purrfectly pastel aesthetic ✿",
      "let's make something cute! 💌",
      "chasing sakura leaves~ 🌸"
    ];
    const cloudLines = [
      "floating in sakura skies ☁️",
      "try clicking Blossom / Twilight! 🌙",
      "dreamy vibes only ✨"
    ];

    const pets = [
      {
        el: bunnyEl,
        bubble: $("#bunnyBubble"),
        lines: bunnyLines,
        lineIdx: 0,
        mode: "ground",
        x: Math.max(40, window.innerWidth * 0.16),
        yOffset: 10,
        speed: 1.05,
        dir: 1,
        pauseTicks: 0
      },
      {
        el: catEl,
        bubble: $("#catBubble"),
        lines: catLines,
        lineIdx: 0,
        mode: "ground",
        x: Math.max(120, window.innerWidth * 0.72),
        yOffset: 12,
        speed: 0.78,
        dir: -1,
        pauseTicks: 40
      },
      {
        el: cloudEl,
        bubble: $("#cloudBubble"),
        lines: cloudLines,
        lineIdx: 0,
        mode: "float",
        x: Math.max(40, window.innerWidth - 130),
        baseY: 96,
        phase: 0,
        speed: 0.35,
        dir: -1
      }
    ];

    pets.forEach((pet) => {
      pet.el.addEventListener("click", (e) => {
        e.stopPropagation();
        pet.lineIdx = (pet.lineIdx + 1) % pet.lines.length;
        if (pet.bubble) pet.bubble.textContent = pet.lines[pet.lineIdx];
        pet.el.classList.remove("is-happy");
        void pet.el.offsetWidth;
        pet.el.classList.add("is-happy", "show-bubble");
        const rect = pet.el.getBoundingClientRect();
        spawnBurstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
        clearTimeout(pet.bubbleTimer);
        pet.bubbleTimer = setTimeout(() => pet.el.classList.remove("show-bubble"), 2400);
      });
    });

    let petsRafId = null;
    function animatePets() {
      if (!state.fxEnabled) {
        petsRafId = null;
        return;
      }
      petsRafId = requestAnimationFrame(animatePets);

      const vw = window.innerWidth;
      const vh = window.innerHeight;

      pets.forEach((pet) => {
        if (pet.mode === "ground") {
          if (pet.pauseTicks > 0) {
            pet.pauseTicks -= 1;
          } else {
            pet.x += pet.speed * pet.dir;
            if (pet.x > vw - 130) {
              pet.x = vw - 130;
              pet.dir = -1;
              pet.pauseTicks = 55;
            } else if (pet.x < 56) {
              pet.x = 56;
              pet.dir = 1;
              pet.pauseTicks = 55;
            } else if (Math.random() < 0.0025) {
              pet.pauseTicks = 75;
            }
          }
          // Bunny faces left by default in sprite, cat faces left -> flip when walking right
          pet.el.classList.toggle("is-flipped", pet.dir > 0);
          pet.el.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${(vh - 82 - pet.yOffset).toFixed(1)}px, 0)`;
        } else {
          // Floating pastel cloud gently drifts near upper-right sakura margin
          pet.phase += 0.024;
          pet.x += pet.speed * pet.dir;
          const minX = Math.max(vw - 170, 120);
          const maxX = Math.max(minX + 30, vw - 80);
          if (pet.x > maxX) {
            pet.x = maxX;
            pet.dir = -1;
          } else if (pet.x < minX) {
            pet.x = minX;
            pet.dir = 1;
          }
          const bobY = pet.baseY + Math.sin(pet.phase) * 11;
          pet.el.style.transform = `translate3d(${pet.x.toFixed(1)}px, ${bobY.toFixed(1)}px, 0)`;
        }
      });
    }

    startPetsLoop = () => {
      if (!petsRafId) {
        petsRafId = requestAnimationFrame(animatePets);
      }
    };

    stopPetsLoop = () => {
      if (petsRafId) {
        cancelAnimationFrame(petsRafId);
        petsRafId = null;
      }
    };
  }

  /* ---------- Theme & Bloom FX Toggles ---------- */
  function initThemeAndFx() {
    const saved = localStorage.getItem("fs-cocoa-theme");
    const initial = saved === "twilight" ? "twilight" : "blossom";
    applyTheme(initial);

    // Bloom effects default to OFF for fast, lag-free loading on every device
    document.body.classList.toggle("fx-paused", !state.fxEnabled);

    $("#themeToggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "twilight" ? "blossom" : "twilight";
      applyTheme(next);
      localStorage.setItem("fs-cocoa-theme", next);
      showToast(next === "blossom" ? "🍫 Cocoa & Sakura Pink" : "🌸 Bubblegum Cream Mode");
    });

    $("#fxToggle")?.addEventListener("click", () => {
      state.fxEnabled = !state.fxEnabled;
      document.body.classList.toggle("fx-paused", !state.fxEnabled);
      const btn = $("#fxToggle");
      const lbl = $("#fxLabel");
      if (btn) btn.setAttribute("aria-pressed", String(state.fxEnabled));
      if (lbl) lbl.textContent = state.fxEnabled ? "Bloom On" : "Bloom Off";
      if (state.fxEnabled) {
        startSakuraLoop();
        startPetsLoop();
      } else {
        stopSakuraLoop();
        stopPetsLoop();
      }
      showToast(state.fxEnabled ? "🌸 Cherry blossoms & GIF pals on!" : "Bloom effects paused for lightweight mode");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const label = $("#themeLabel");
    if (label) label.textContent = theme === "twilight" ? "Cream" : "Cocoa";
  }

  /* ---------- Scroll Progress & Active Section Nav ---------- */
  function initScrollTracking() {
    const bar = $("#scrollProgress");
    const sections = ["work", "ai-cinema", "about", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".main-nav .nav-link");

    function onScroll() {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
      if (bar) bar.style.width = `${pct}%`;

      let currentId = "";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.35) currentId = sec.id;
      }
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile Menu Drawer ---------- */
  function initMobileMenu() {
    const toggle = $("#menuToggle");
    const drawer = $("#mobileDrawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    toggle.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    $$(".mobile-nav-link", drawer).forEach((link) => link.addEventListener("click", () => setOpen(false)));

    $("#mobilePlayReel")?.addEventListener("click", () => {
      setOpen(false);
      openShowreelLightbox(0);
    });
  }

  /* ---------- Hero Live Timecode ---------- */
  function initHeroTimecode() {
    const el = $("#heroTimecode");
    if (!el) return;
    let frame = 344;
    setInterval(() => {
      frame = (frame + 2) % (24 * 72);
      el.textContent = formatSMPTE(frame);
    }, 84);
  }

  /* ---------- Selected Work Filters & Grid ---------- */
  function initProjects() {
    const filterContainer = $("#projectFilters");
    const categories = ["All", "Graphic Design", "Illustration", "Video Editing", "AI Video", "Visual Direction"];

    if (filterContainer) {
      filterContainer.innerHTML = categories
        .map((cat) => {
          const count =
            cat === "All"
              ? DATA.projects.length
              : DATA.projects.filter((p) => p.category === cat).length;
          return `
            <button
              type="button"
              class="filter-btn ${cat === state.activeCategory ? "is-active" : ""}"
              role="tab"
              aria-selected="${cat === state.activeCategory}"
              data-category="${cat}"
            >
              <span>${cat}</span>
              <span class="filter-count">${String(count).padStart(2, "0")}</span>
            </button>
          `;
        })
        .join("");

      filterContainer.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        state.activeCategory = btn.dataset.category;
        $$(".filter-btn", filterContainer).forEach((b) => {
          const active = b.dataset.category === state.activeCategory;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderProjectsGrid();
      });
    }

    renderProjectsGrid();
  }

  function getFilteredProjects() {
    if (state.activeCategory === "All") return DATA.projects;
    return DATA.projects.filter((p) => p.category === state.activeCategory);
  }

  function renderProjectsGrid() {
    const grid = $("#projectsGrid");
    if (!grid) return;
    const list = getFilteredProjects();

    grid.innerHTML = list
      .map((p) => {
        const isVideo = p.category === "AI Video" || p.category === "Video Editing";
        const toolsPreview = p.tools.slice(0, 3).join(" · ");
        const containCls = p.fitContain
          ? p.containTheme === "light"
            ? "is-contain is-contain-light"
            : "is-contain"
          : "";
        const mediaMarkup = p.videoUrl
          ? `<video src="${p.videoUrl}" class="project-video ${p.isVertical ? "is-vertical" : ""}" autoplay muted loop playsinline preload="metadata"></video>`
          : `<img src="${p.image}" alt="${p.title} — ${p.subtitle}" class="project-img ${containCls}" loading="lazy" />`;
        return `
          <article
            class="project-card"
            data-aspect="${state.activeCategory === "All" ? p.aspect : "tall"}"
            data-id="${p.id}"
            tabindex="0"
            role="button"
            aria-label="Open case study: ${p.title}"
          >
            <div class="project-media">
              ${mediaMarkup}
              <div class="project-badge-row">
                <span class="project-pill ${isVideo ? "is-video" : ""}">${isVideo ? "▶ " : "✿ "}${p.category}</span>
                <span class="project-pill">${p.duration ? p.duration : p.year}</span>
              </div>
            </div>
            <div class="project-body">
              <div class="project-meta-line">
                <span class="mono-label">${p.index} / ${p.client}</span>
                <span class="mono-label">${p.year}</span>
              </div>
              <h3 class="project-title">${p.title}</h3>
              <p class="project-subtitle">${p.subtitle}</p>
              <div class="project-footer-line">
                <span class="project-tools-preview">${toolsPreview}</span>
                <span class="project-cta-text">Case Study ↗</span>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    $$(".project-card", grid).forEach((card) => {
      const open = () => {
        const idx = DATA.projects.findIndex((p) => p.id === card.dataset.id);
        if (idx >= 0) openProjectModal(idx);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ---------- Case Study Modal ---------- */
  function openProjectModal(index) {
    state.activeProjectIndex = (index + DATA.projects.length) % DATA.projects.length;
    const p = DATA.projects[state.activeProjectIndex];
    const modal = $("#projectModal");
    const body = $("#modalBody");
    const meta = $("#modalMeta");
    if (!modal || !body) return;

    if (meta) meta.textContent = `✿ ${p.index} / ${p.category.toUpperCase()} · ${p.year}`;

    const swatches = p.palette
      .map((hex) => `<span class="swatch" style="background:${hex}" title="${hex}"></span>`)
      .join("");

    const tools = p.tools.map((t) => `<span>${t}</span>`).join("");

    const modalContainCls = p.fitContain
      ? p.containTheme === "light"
        ? "is-contain is-contain-light"
        : "is-contain"
      : "";
    const heroMediaMarkup = p.videoUrl
      ? `<video src="${p.videoUrl}" class="modal-hero-video ${p.isVertical ? "is-vertical" : ""}" controls autoplay playsinline loop></video>`
      : `<img src="${p.image}" alt="${p.title}" class="modal-hero-img ${modalContainCls}" />`;

    body.innerHTML = `
      ${heroMediaMarkup}
      <div class="modal-header-block">
        <h2>${p.title}</h2>
        <p>${p.subtitle}</p>
      </div>
      <div class="modal-specs-grid">
        <div class="spec-cell">
          <span class="mono-label">CLIENT</span>
          <strong>${p.client}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono-label">ROLE</span>
          <strong>${p.role}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono-label">DISCIPLINE</span>
          <strong>${p.category}</strong>
        </div>
        <div class="spec-cell">
          <span class="mono-label">DELIVERABLES</span>
          <strong>${p.deliverables.slice(0, 2).join(", ")}</strong>
        </div>
      </div>
      <div class="modal-story-grid">
        <div class="story-col">
          <h4>01 / Overview</h4>
          <p>${p.overview}</p>
        </div>
        <div class="story-col">
          <h4>02 / Creative Challenge</h4>
          <p>${p.challenge}</p>
        </div>
        <div class="story-col">
          <h4>03 / Craft &amp; Outcome</h4>
          <p>${p.outcome}</p>
        </div>
      </div>
      <div class="modal-bottom-row">
        <div>
          <span class="mono-label">COLOR DIRECTION</span>
          <div class="palette-strip" style="margin-top:8px">${swatches}</div>
        </div>
        <div>
          <span class="mono-label">TOOLS &amp; PIPELINE</span>
          <div class="tools-tags" style="margin-top:8px">${tools}</div>
        </div>
      </div>
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    const modal = $("#projectModal");
    if (!modal) return;
    $$("video", modal).forEach((v) => v.pause());
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    if (!state.lightboxOpen) document.body.style.overflow = "";
  }

  function initProjectModalControls() {
    const modal = $("#projectModal");
    if (!modal) return;

    $("#modalCloseBtn")?.addEventListener("click", closeProjectModal);
    $("#modalPrevBtn")?.addEventListener("click", () => openProjectModal(state.activeProjectIndex - 1));
    $("#modalNextBtn")?.addEventListener("click", () => openProjectModal(state.activeProjectIndex + 1));

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  /* ---------- AI Video Studio (Director's Monitor) ---------- */
  function initCinemaLab() {
    const playlist = $("#reelPlaylist");
    if (!playlist) return;

    playlist.innerHTML = DATA.aiReels
      .map(
        (reel, i) => `
          <button type="button" class="playlist-item ${i === 0 ? "is-active" : ""}" data-index="${i}">
            ${
              reel.videoUrl
                ? `<video src="${reel.videoUrl}#t=0.2" class="playlist-thumb" muted playsinline preload="metadata"></video>`
                : `<img src="${reel.image}" alt="${reel.title}" class="playlist-thumb" loading="lazy" />`
            }
            <div class="playlist-info">
              <span class="mono-label">${reel.code} · ${reel.duration}</span>
              <h3>${reel.title}</h3>
              <span>${reel.category}</span>
            </div>
          </button>
        `
      )
      .join("");

    playlist.addEventListener("click", (e) => {
      const btn = e.target.closest(".playlist-item");
      if (!btn) return;
      selectReel(Number(btn.dataset.index));
    });

    $("#monitorPlayToggle")?.addEventListener("click", () => {
      state.reelPlaying = !state.reelPlaying;
      updateMonitorPlayState();
    });

    $("#monitorFullscreenBtn")?.addEventListener("click", () => {
      openShowreelLightbox(state.activeReelIndex);
    });

    const timeline = $("#monitorTimeline");
    if (timeline) {
      timeline.addEventListener("click", (e) => {
        const rect = timeline.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        const reel = DATA.aiReels[state.activeReelIndex];
        const vid = $("#monitorVideo");
        if (reel.videoUrl && vid && !vid.hidden && vid.duration) {
          vid.currentTime = ratio * vid.duration;
          state.reelElapsed = vid.currentTime;
        } else {
          state.reelElapsed = ratio * reel.durationSeconds;
        }
        renderMonitorProgress();
      });
    }

    const vidEl = $("#monitorVideo");
    if (vidEl) {
      vidEl.addEventListener("loadedmetadata", () => {
        if (vidEl.duration && !Number.isNaN(vidEl.duration)) {
          DATA.aiReels[state.activeReelIndex].durationSeconds = vidEl.duration;
          $("#monitorDuration").textContent = formatMMSS(vidEl.duration);
        }
      });
      vidEl.addEventListener("timeupdate", () => {
        if (!vidEl.hidden) {
          state.reelElapsed = vidEl.currentTime;
          renderMonitorProgress();
        }
      });
      vidEl.addEventListener("play", () => {
        state.reelPlaying = true;
        const icon = $("#monitorPlayIcon");
        if (icon) icon.textContent = "❚❚";
      });
      vidEl.addEventListener("pause", () => {
        if (!vidEl.hidden) {
          state.reelPlaying = false;
          const icon = $("#monitorPlayIcon");
          if (icon) icon.textContent = "▶";
        }
      });
    }

    selectReel(0);

    setInterval(() => {
      if (!state.reelPlaying || state.lightboxOpen) return;
      const reel = DATA.aiReels[state.activeReelIndex];
      if (reel.videoUrl) return; // Real <video> drives its own timeupdate
      state.reelElapsed += 0.2;
      if (state.reelElapsed >= reel.durationSeconds) {
        selectReel((state.activeReelIndex + 1) % DATA.aiReels.length);
        return;
      }
      renderMonitorProgress();
    }, 200);
  }

  function selectReel(index) {
    state.activeReelIndex = index;
    state.reelElapsed = 0;
    const reel = DATA.aiReels[index];

    $$("#reelPlaylist .playlist-item").forEach((el, i) => {
      el.classList.toggle("is-active", i === index);
    });

    const img = $("#monitorImage");
    const vid = $("#monitorVideo");
    const viewport = $("#monitorViewport");
    const existingFrame = $(".monitor-iframe", viewport);
    if (existingFrame) existingFrame.remove();

    if (reel.youtubeId && viewport) {
      if (vid) {
        vid.pause();
        vid.hidden = true;
      }
      if (img) img.hidden = true;
      const iframe = document.createElement("iframe");
      iframe.className = "monitor-iframe";
      iframe.src = `https://www.youtube.com/embed/${reel.youtubeId}?rel=0`;
      iframe.title = reel.title;
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      viewport.appendChild(iframe);
    } else if (reel.videoUrl && vid) {
      vid.src = reel.videoUrl;
      vid.controls = true;
      vid.muted = true; // muted initially for smooth browser autoplay; controls allow unmuting
      vid.classList.toggle("is-vertical", Boolean(reel.isVertical));
      vid.hidden = false;
      if (img) img.hidden = true;
      if (state.reelPlaying) vid.play().catch(() => {});
    } else if (img) {
      if (vid) {
        vid.pause();
        vid.hidden = true;
      }
      img.hidden = false;
      img.style.opacity = "0.25";
      setTimeout(() => {
        img.src = reel.image;
        img.alt = `${reel.title} — ${reel.category}`;
        img.className = `monitor-img ${reel.motionClass} ${state.reelPlaying ? "is-playing" : ""}`;
        img.style.opacity = "1";
      }, 140);
    }

    $("#monitorCode").textContent = reel.code;
    $("#monitorSpecs").textContent = reel.specs;
    $("#monitorCurrentTitle").textContent = reel.title.toUpperCase();
    $("#monitorDuration").textContent = reel.duration;

    const breakdown = $("#reelBreakdown");
    if (breakdown) {
      breakdown.innerHTML = `
        <div class="breakdown-cell">
          <span class="mono-label">CREATIVE DIRECTION</span>
          <p>${reel.direction}</p>
        </div>
        <div class="breakdown-cell">
          <span class="mono-label">GENERATIVE PIPELINE</span>
          <p>${reel.pipeline}</p>
        </div>
        <div class="breakdown-cell">
          <span class="mono-label">VISUAL ATMOSPHERE</span>
          <p>${reel.mood}</p>
        </div>
      `;
    }

    renderMonitorProgress();
    updateMonitorPlayState();
  }

  function updateMonitorPlayState() {
    const icon = $("#monitorPlayIcon");
    const img = $("#monitorImage");
    const vid = $("#monitorVideo");
    const dot = $("#monitorLiveDot");

    if (icon) icon.textContent = state.reelPlaying ? "❚❚" : "▶";
    if (img) img.classList.toggle("is-playing", state.reelPlaying);
    if (dot) dot.style.animationPlayState = state.reelPlaying ? "running" : "paused";
    if (vid && !vid.hidden) {
      state.reelPlaying ? vid.play().catch(() => {}) : vid.pause();
    }
  }

  function renderMonitorProgress() {
    const reel = DATA.aiReels[state.activeReelIndex];
    const pct = Math.min(100, (state.reelElapsed / reel.durationSeconds) * 100);
    const fill = $("#monitorProgressFill");
    const thumb = $("#monitorProgressThumb");
    const cur = $("#monitorCurrentTime");
    const tl = $("#monitorTimeline");

    if (fill) fill.style.width = `${pct}%`;
    if (thumb) thumb.style.left = `${pct}%`;
    if (cur) cur.textContent = formatMMSS(state.reelElapsed);
    if (tl) tl.setAttribute("aria-valuenow", String(Math.round(pct)));
  }

  /* ---------- Fullscreen Showreel Lightbox ---------- */
  function initShowreelLightbox() {
    const chaptersWrap = $("#lightboxChapters");
    if (chaptersWrap) {
      chaptersWrap.innerHTML = DATA.showreelScenes
        .map(
          (scene, i) => `
            <button type="button" class="chapter-pill ${i === 0 ? "is-active" : ""}" data-scene="${i}">
              0${i + 1} · ${scene.title}
            </button>
          `
        )
        .join("");

      chaptersWrap.addEventListener("click", (e) => {
        const btn = e.target.closest(".chapter-pill");
        if (!btn) return;
        setLightboxScene(Number(btn.dataset.scene));
      });
    }

    const showreelBtn = $("#openShowreelBtn");
    if (showreelBtn) {
      showreelBtn.addEventListener("click", () => openShowreelLightbox(0));
      showreelBtn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openShowreelLightbox(0);
        }
      });
    }
    const heroTrigger = $("#heroCinemaTrigger");
    if (heroTrigger) {
      heroTrigger.addEventListener("click", () => openShowreelLightbox(0));
      heroTrigger.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openShowreelLightbox(0);
        }
      });
    }

    $("#closeLightboxBtn")?.addEventListener("click", closeShowreelLightbox);
    $("#lightboxPlayBtn")?.addEventListener("click", () => {
      state.lightboxPlaying = !state.lightboxPlaying;
      updateLightboxPlayUI();
    });

    setInterval(() => {
      if (!state.lightboxOpen || !state.lightboxPlaying) return;
      const currentScene = DATA.showreelScenes[state.lightboxSceneIndex];
      const tc = $("#lightboxTimecode");
      if (currentScene?.videoUrl) {
        const vid = $("#lightboxVideo");
        if (vid && tc && !Number.isNaN(vid.currentTime)) {
          tc.textContent = formatSMPTE(Math.floor(vid.currentTime * 24));
        }
        return;
      }
      state.lightboxTick += 3;
      if (tc) tc.textContent = formatSMPTE(state.lightboxTick);
      if (state.lightboxTick % 144 === 0) {
        setLightboxScene((state.lightboxSceneIndex + 1) % DATA.showreelScenes.length);
      }
    }, 125);
  }

  function openShowreelLightbox(startIndex = 0) {
    const box = $("#reelLightbox");
    if (!box) return;
    state.lightboxOpen = true;
    state.lightboxPlaying = true;
    state.lightboxTick = startIndex * 144;
    setLightboxScene(startIndex % DATA.showreelScenes.length);
    updateLightboxPlayUI();
    box.classList.add("is-open");
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeShowreelLightbox() {
    const box = $("#reelLightbox");
    if (!box) return;
    const vid = $("#lightboxVideo");
    if (vid) vid.pause();
    state.lightboxOpen = false;
    box.classList.remove("is-open");
    box.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setLightboxScene(idx) {
    state.lightboxSceneIndex = idx;
    const scene = DATA.showreelScenes[idx];
    const img = $("#lightboxImg");
    const vid = $("#lightboxVideo");

    if (scene.videoUrl && vid) {
      if (img) img.hidden = true;
      vid.src = scene.videoUrl;
      vid.hidden = false;
      if (state.lightboxPlaying) vid.play().catch(() => {});
    } else {
      if (vid) {
        vid.pause();
        vid.hidden = true;
      }
      if (img) {
        img.hidden = false;
        img.style.opacity = "0.25";
        setTimeout(() => {
          img.src = scene.image;
          img.alt = scene.title;
          img.style.opacity = "1";
        }, 150);
      }
    }
    $("#lightboxSceneIndex").textContent = scene.index;
    $("#lightboxSceneTitle").textContent = scene.title;
    $("#lightboxSceneMeta").textContent = scene.meta;

    $$("#lightboxChapters .chapter-pill").forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });
  }

  function updateLightboxPlayUI() {
    const icon = $("#lightboxPlayIcon");
    const img = $("#lightboxImg");
    const vid = $("#lightboxVideo");
    if (icon) icon.textContent = state.lightboxPlaying ? "❚❚" : "▶";
    if (img) img.classList.toggle("is-playing", state.lightboxPlaying);
    if (vid && !vid.hidden) {
      state.lightboxPlaying ? vid.play().catch(() => {}) : vid.pause();
    }
  }

  /* ---------- Disciplines Accordion ---------- */
  function initDisciplines() {
    const wrap = $("#disciplinesAccordion");
    if (!wrap) return;

    wrap.innerHTML = DATA.disciplines
      .map(
        (d, i) => `
          <div class="accordion-item ${i === 0 ? "is-open" : ""}">
            <button type="button" class="accordion-trigger" aria-expanded="${i === 0}">
              <span class="accordion-left">
                <span class="accordion-num">${d.number}</span>
                <span class="accordion-title">${d.title}</span>
              </span>
              <span class="accordion-plus" aria-hidden="true">+</span>
            </button>
            <div class="accordion-content" style="${i === 0 ? "max-height:360px" : ""}">
              <div class="accordion-inner">
                <p class="accordion-summary">${d.summary}</p>
                <ul class="deliverables-list">
                  ${d.deliverables.map((item) => `<li>${item}</li>`).join("")}
                </ul>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    wrap.addEventListener("click", (e) => {
      const trigger = e.target.closest(".accordion-trigger");
      if (!trigger) return;
      const item = trigger.closest(".accordion-item");
      const content = $(".accordion-content", item);
      const willOpen = !item.classList.contains("is-open");

      $$(".accordion-item", wrap).forEach((el) => {
        el.classList.remove("is-open");
        $(".accordion-trigger", el).setAttribute("aria-expanded", "false");
        $(".accordion-content", el).style.maxHeight = null;
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
        content.style.maxHeight = `${content.scrollHeight + 16}px`;
      }
    });
  }

  /* ---------- Contact, Socials & Commission Form ---------- */
  function initContact() {
    const emailLink = $("#directEmailLink");
    if (emailLink) {
      emailLink.textContent = DATA.profile.email;
      emailLink.href = `mailto:${DATA.profile.email}`;
    }

    $("#copyEmailBtn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(DATA.profile.email);
        showToast("Email copied to clipboard ✿");
      } catch {
        showToast(DATA.profile.email);
      }
    });

    const socialsWrap = $("#socialLinks");
    if (socialsWrap) {
      socialsWrap.innerHTML = DATA.profile.socials
        .map(
          (s) => `
            <a href="${s.href}" target="_blank" rel="noopener noreferrer" class="social-link-card">
              <span>${s.label}</span>
              <span class="mono-label">↗</span>
            </a>
          `
        )
        .join("");
    }

    const chipGroup = $("#serviceChips");
    if (chipGroup) {
      chipGroup.addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        $$(".chip", chipGroup).forEach((c) => c.classList.remove("is-selected"));
        chip.classList.add("is-selected");
      });
    }

    const form = $("#inquiryForm");
    const success = $("#formSuccess");
    const statusNote = $("#formStatusNote");
    const submitBtn = $("#submitInquiryBtn");
    const submitBtnText = $("#submitBtnText");
    if (!form || !success) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("#clientName").value.trim();
      const email = $("#clientEmail").value.trim();
      const brief = $("#projectBrief").value.trim();
      const service = $(".chip.is-selected", chipGroup)?.dataset.value || "Creative Collaboration";

      if (!name || !email || !email.includes("@") || !brief) {
        if (statusNote) {
          statusNote.textContent = "Please fill in your name, email, and project idea ✿";
          statusNote.style.color = "var(--accent)";
        }
        return;
      }

      const subject = encodeURIComponent(`Syd Studio Inquiry — ${service} (${name})`);
      const body = encodeURIComponent(
        `Hi Fatimah,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Vision:\n${brief}\n`
      );
      const mailtoHref = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;
      const mailtoBtn = $("#mailtoLaunchBtn");
      if (mailtoBtn) mailtoBtn.href = mailtoHref;

      if (submitBtn) submitBtn.disabled = true;
      if (submitBtnText) submitBtnText.textContent = "Sending...";
      if (statusNote) {
        statusNote.textContent = "Sending your inquiry to Syd Studio...";
        statusNote.style.color = "";
      }

      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000);
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DATA.profile.email)}`, {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name,
            email,
            service,
            message: brief,
            _subject: `New Syd Studio Inquiry — ${service} (${name})`,
            _replyto: email,
            _template: "table",
            _captcha: "false"
          })
        });
        clearTimeout(timeoutId);

        const result = await res.json().catch(() => ({}));
        if (!res.ok || result.success === "false") {
          throw new Error(result.message || "Email delivery failed");
        }

        $("#successBadge").textContent = "♥ MESSAGE SENT";
        $("#successName").textContent = name;
        $("#successMessage").innerHTML = `Your inquiry for <strong>${service}</strong> has been sent straight to Fatimah's inbox. Expect a reply within 24–48 hours!`;
        if (mailtoBtn) mailtoBtn.hidden = true;

        form.hidden = true;
        success.hidden = false;
        showToast("Inquiry sent to Syd Studio! 🌸");
      } catch {
        // Graceful fallback to email client if offline or blocked
        $("#successBadge").textContent = "✿ ALMOST THERE";
        $("#successName").textContent = name;
        $("#successMessage").innerHTML = `Couldn't send directly right now—click below to send your <strong>${service}</strong> inquiry straight from your email app.`;
        if (mailtoBtn) mailtoBtn.hidden = false;

        form.hidden = true;
        success.hidden = false;
        showToast("Ready to send via your email app ✿");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitBtnText) submitBtnText.textContent = "Send Inquiry";
      }
    });

    $("#resetFormBtn")?.addEventListener("click", () => {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      if (statusNote) {
        statusNote.textContent = "Typically replies within 24–48 hours ♥";
        statusNote.style.color = "";
      }
    });
  }

  /* ---------- Keyboard Shortcuts ---------- */
  function initKeyboard() {
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (state.lightboxOpen) closeShowreelLightbox();
        else closeProjectModal();
      }
      const modalOpen = $("#projectModal")?.classList.contains("is-open");
      if (modalOpen) {
        if (e.key === "ArrowRight") openProjectModal(state.activeProjectIndex + 1);
        if (e.key === "ArrowLeft") openProjectModal(state.activeProjectIndex - 1);
      }
      if (state.lightboxOpen && e.key === " ") {
        e.preventDefault();
        state.lightboxPlaying = !state.lightboxPlaying;
        updateLightboxPlayUI();
      }
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 40px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = $("#currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initThemeAndFx();
    initSakuraCanvas();
    initRoamingPets();
    initScrollTracking();
    initMobileMenu();
    initHeroTimecode();
    initProjects();
    initProjectModalControls();
    initCinemaLab();
    initShowreelLightbox();
    initDisciplines();
    initContact();
    initKeyboard();
    initReveal();
  });
})();
