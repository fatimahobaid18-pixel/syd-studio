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
    fxEnabled: true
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
     1. LIGHTWEIGHT ANTIGRAVITY-STYLE TWINKLING STARS & SOFT SNOW PARTICLES
     Ultra-lightweight crisp ivory specks gently floating & twinkling in midnight sky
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
    }, { passive: true });
    window.addEventListener("mouseleave", () => {
      mouse.active = false;
    });

    // Adapt particle count automatically so phones stay silky smooth
    const particleCount = width < 640 ? 34 : 68;

    function createStarSnow(prewarm = false) {
      const isLargerFlake = Math.random() < 0.22;
      return {
        x: Math.random() * width,
        y: prewarm ? Math.random() * height : -8 - Math.random() * 24,
        vx: (Math.random() - 0.5) * 0.22,
        vy: isLargerFlake ? 0.26 + Math.random() * 0.32 : 0.1 + Math.random() * 0.22,
        pushX: 0,
        pushY: 0,
        size: isLargerFlake ? 1.6 + Math.random() * 1.1 : 0.8 + Math.random() * 1.1,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.018 + Math.random() * 0.028,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.008 + Math.random() * 0.012,
        baseAlpha: isLargerFlake ? 0.55 + Math.random() * 0.35 : 0.28 + Math.random() * 0.52,
        isSparkle: Math.random() < 0.14
      };
    }

    const particles = Array.from({ length: particleCount }, () => createStarSnow(true));

    function drawTinyStar(x, y, r, alpha, color) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r * 2.2);
      ctx.lineTo(x + r * 0.55, y - r * 0.55);
      ctx.lineTo(x + r * 2.2, y);
      ctx.lineTo(x + r * 0.55, y + r * 0.55);
      ctx.lineTo(x, y + r * 2.2);
      ctx.lineTo(x - r * 0.55, y + r * 0.55);
      ctx.lineTo(x - r * 2.2, y);
      ctx.lineTo(x - r * 0.55, y - r * 0.55);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    let rafId = null;
    function tick() {
      if (!state.fxEnabled) {
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(tick);

      ctx.clearRect(0, 0, width, height);
      const isEvening = document.documentElement.getAttribute("data-theme") === "evening";
      const dotColor = isEvening ? "#fbf4ee" : "#c77691";
      const starColor = isEvening ? "#dfc088" : "#b7894c";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.twinklePhase += p.twinkleSpeed;
        p.swayPhase += p.swaySpeed;

        // Subtle Antigravity-style cursor drift
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 110) {
            const force = (1 - dist / 110) * 0.28;
            p.pushX += (dx / dist) * force;
            p.pushY += (dy / dist) * force;
          }
        }
        p.pushX *= 0.93;
        p.pushY *= 0.93;

        p.x += p.vx + Math.sin(p.swayPhase) * 0.16 + p.pushX;
        p.y += p.vy + p.pushY;

        if (p.y > height + 10) {
          particles[i] = createStarSnow(false);
          continue;
        }
        if (p.x < -10) p.x = width + 8;
        if (p.x > width + 10) p.x = -8;

        const alpha = p.baseAlpha * (0.45 + 0.55 * Math.sin(p.twinklePhase));
        if (p.isSparkle && p.size > 1.35) {
          drawTinyStar(p.x, p.y, p.size, alpha * 0.92, starColor);
        } else {
          ctx.globalAlpha = alpha;
          ctx.fillStyle = dotColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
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

    // Start lightweight Antigravity stars/snow unless user prefers reduced motion
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && state.fxEnabled) {
      startSakuraLoop();
    }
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

  /* ---------- Theme & Shimmer FX Toggles ---------- */
  function initThemeAndFx() {
    const saved = localStorage.getItem("fs-parlor-theme");
    const initial = saved === "evening" ? "evening" : "regency";
    applyTheme(initial);

    document.body.classList.toggle("fx-paused", !state.fxEnabled);

    $("#themeToggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "evening" ? "regency" : "evening";
      applyTheme(next);
      localStorage.setItem("fs-parlor-theme", next);
      showToast(next === "regency" ? "❖ Regency Floral Parlor" : "✦ Candlelit Evening Salon");
    });

    $("#fxToggle")?.addEventListener("click", () => {
      state.fxEnabled = !state.fxEnabled;
      document.body.classList.toggle("fx-paused", !state.fxEnabled);
      const btn = $("#fxToggle");
      const lbl = $("#fxLabel");
      if (btn) btn.setAttribute("aria-pressed", String(state.fxEnabled));
      if (lbl) lbl.textContent = state.fxEnabled ? "Shimmer On" : "Shimmer Off";
      if (state.fxEnabled) {
        startSakuraLoop();
      } else {
        stopSakuraLoop();
      }
      showToast(state.fxEnabled ? "✦ Gilded shimmer particles on" : "Paused shimmer particles");
    });
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const label = $("#themeLabel");
    if (label) label.textContent = theme === "evening" ? "Evening" : "Parlor";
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

  /* ==========================================================================
     LOCALIZED PRICING & CURRENCY CONVERSION ENGINE (Base Currency: PKR)
     - Auto-detects customer country via IP geolocation + browser locale/timezone
     - Converts live from base PKR prices via reliable exchange-rate APIs
     - Strictly falls back to PKR (Rs.) if conversion fails
     ========================================================================== */
  const PRIORITY_COUNTRIES = [
    { code: "PK", flag: "🇵🇰", name: "Pakistan", currency: "PKR" },
    { code: "US", flag: "🇺🇸", name: "United States", currency: "USD" },
    { code: "GB", flag: "🇬🇧", name: "United Kingdom", currency: "GBP" },
    { code: "AE", flag: "🇦🇪", name: "UAE", currency: "AED" },
    { code: "SA", flag: "🇸🇦", name: "Saudi Arabia", currency: "SAR" },
    { code: "CA", flag: "🇨🇦", name: "Canada", currency: "CAD" },
    { code: "AU", flag: "🇦🇺", name: "Australia", currency: "AUD" },
    { code: "DE", flag: "🇩🇪", name: "Germany", currency: "EUR" },
    { code: "FR", flag: "🇫🇷", name: "France", currency: "EUR" },
    { code: "IT", flag: "🇮🇹", name: "Italy", currency: "EUR" },
    { code: "ES", flag: "🇪🇸", name: "Spain", currency: "EUR" },
    { code: "NL", flag: "🇳🇱", name: "Netherlands", currency: "EUR" },
    { code: "IE", flag: "🇮🇪", name: "Ireland", currency: "EUR" },
    { code: "IN", flag: "🇮🇳", name: "India", currency: "INR" },
    { code: "QA", flag: "🇶🇦", name: "Qatar", currency: "QAR" },
    { code: "KW", flag: "🇰🇼", name: "Kuwait", currency: "KWD" },
    { code: "BH", flag: "🇧🇭", name: "Bahrain", currency: "BHD" },
    { code: "OM", flag: "🇴🇲", name: "Oman", currency: "OMR" },
    { code: "SG", flag: "🇸🇬", name: "Singapore", currency: "SGD" },
    { code: "MY", flag: "🇲🇾", name: "Malaysia", currency: "MYR" },
    { code: "TR", flag: "🇹🇷", name: "Turkey", currency: "TRY" },
    { code: "JP", flag: "🇯🇵", name: "Japan", currency: "JPY" },
    { code: "KR", flag: "🇰🇷", name: "South Korea", currency: "KRW" },
    { code: "CH", flag: "🇨🇭", name: "Switzerland", currency: "CHF" },
    { code: "SE", flag: "🇸🇪", name: "Sweden", currency: "SEK" },
    { code: "NO", flag: "🇳🇴", name: "Norway", currency: "NOK" },
    { code: "DK", flag: "🇩🇰", name: "Denmark", currency: "DKK" },
    { code: "NZ", flag: "🇳🇿", name: "New Zealand", currency: "NZD" },
    { code: "ZA", flag: "🇿🇦", name: "South Africa", currency: "ZAR" },
    { code: "BR", flag: "🇧🇷", name: "Brazil", currency: "BRL" },
    { code: "MX", flag: "🇲🇽", name: "Mexico", currency: "MXN" },
    { code: "PH", flag: "🇵🇭", name: "Philippines", currency: "PHP" },
    { code: "ID", flag: "🇮🇩", name: "Indonesia", currency: "IDR" },
    { code: "BD", flag: "🇧🇩", name: "Bangladesh", currency: "BDT" }
  ];

  // ISO 3166-1 alpha-2 country -> official ISO 4217 currency code
  const COUNTRY_TO_CURRENCY = {
    PK: "PKR", US: "USD", GB: "GBP", AE: "AED", SA: "SAR", CA: "CAD", AU: "AUD",
    AT: "EUR", BE: "EUR", CY: "EUR", EE: "EUR", FI: "EUR", FR: "EUR", DE: "EUR",
    GR: "EUR", HR: "EUR", IE: "EUR", IT: "EUR", LV: "EUR", LT: "EUR", LU: "EUR",
    MT: "EUR", NL: "EUR", PT: "EUR", SK: "EUR", SI: "EUR", ES: "EUR",
    AD: "EUR", MC: "EUR", SM: "EUR", VA: "EUR", ME: "EUR", XK: "EUR",
    IN: "INR", BD: "BDT", LK: "LKR", NP: "NPR", AF: "AFN", MV: "MVR", BT: "BTN",
    QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR", JO: "JOD", LB: "LBP", EG: "EGP",
    MA: "MAD", TN: "TND", DZ: "DZD", IQ: "IQD", TR: "TRY", IL: "ILS", YE: "YER",
    SG: "SGD", MY: "MYR", ID: "IDR", TH: "THB", PH: "PHP", VN: "VND", BN: "BND",
    KH: "KHR", LA: "LAK", MM: "MMK", CN: "CNY", HK: "HKD", TW: "TWD", MO: "MOP",
    JP: "JPY", KR: "KRW", MN: "MNT", KZ: "KZT", UZ: "UZS", AZ: "AZN", GE: "GEL",
    CH: "CHF", LI: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", IS: "ISK", PL: "PLN",
    CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN", RS: "RSD", UA: "UAH", AL: "ALL",
    BA: "BAM", MK: "MKD", MD: "MDL", RU: "RUB", BY: "BYN",
    NZ: "NZD", FJ: "FJD", PG: "PGK",
    MX: "MXN", BR: "BRL", AR: "ARS", CL: "CLP", CO: "COP", PE: "PEN", UY: "UYU",
    PY: "PYG", BO: "BOB", EC: "USD", PA: "USD", CR: "CRC", DO: "DOP", GT: "GTQ",
    JM: "JMD", TT: "TTD", BS: "BSD", BB: "BBD",
    ZA: "ZAR", NG: "NGN", KE: "KES", GH: "GHS", TZ: "TZS", UG: "UGX", ET: "ETB",
    RW: "RWF", MU: "MUR", BW: "BWP", NA: "NAD", ZM: "ZMW"
  };

  const TZ_TO_COUNTRY = {
    "Asia/Karachi": "PK",
    "Asia/Dubai": "AE",
    "Asia/Riyadh": "SA",
    "Europe/London": "GB",
    "America/New_York": "US",
    "America/Chicago": "US",
    "America/Denver": "US",
    "America/Los_Angeles": "US",
    "America/Phoenix": "US",
    "America/Toronto": "CA",
    "America/Vancouver": "CA",
    "America/Montreal": "CA",
    "Australia/Sydney": "AU",
    "Australia/Melbourne": "AU",
    "Australia/Brisbane": "AU",
    "Australia/Perth": "AU",
    "Asia/Kolkata": "IN",
    "Asia/Calcutta": "IN",
    "Asia/Qatar": "QA",
    "Asia/Kuwait": "KW",
    "Asia/Bahrain": "BH",
    "Asia/Muscat": "OM",
    "Asia/Singapore": "SG",
    "Asia/Kuala_Lumpur": "MY",
    "Asia/Tokyo": "JP",
    "Asia/Seoul": "KR",
    "Europe/Berlin": "DE",
    "Europe/Paris": "FR",
    "Europe/Rome": "IT",
    "Europe/Madrid": "ES",
    "Europe/Amsterdam": "NL",
    "Europe/Dublin": "IE",
    "Europe/Zurich": "CH",
    "Europe/Istanbul": "TR",
    "Pacific/Auckland": "NZ"
  };

  const pricingState = {
    countryCode: "PK",
    countryName: "Pakistan",
    currency: "PKR",
    rates: null, // map of currencyCode -> rate from 1 PKR
    conversionActive: false,
    fallbackReason: false,
    lastUpdated: null
  };

  function countryCodeToFlag(code) {
    if (!code || code.length !== 2) return "🌍";
    const base = 127397;
    return String.fromCodePoint(...code.toUpperCase().split("").map((c) => base + c.charCodeAt(0)));
  }

  function getCountryName(code) {
    const found = PRIORITY_COUNTRIES.find((c) => c.code === code);
    if (found) return found.name;
    try {
      if (typeof Intl !== "undefined" && Intl.DisplayNames) {
        const dn = new Intl.DisplayNames(["en"], { type: "region" });
        return dn.of(code) || code;
      }
    } catch {}
    return code;
  }

  function resolveCurrencyForCountry(countryCode, apiCurrency) {
    const upper = (countryCode || "").toUpperCase();
    if (COUNTRY_TO_CURRENCY[upper]) return COUNTRY_TO_CURRENCY[upper];
    if (apiCurrency && /^[A-Z]{3}$/.test(apiCurrency)) return apiCurrency;
    return "PKR";
  }

  function formatPKR(amount) {
    const rounded = Math.round(amount);
    return `Rs. ${rounded.toLocaleString("en-PK")}`;
  }

  function formatFromPKR(pkrAmount) {
    const curr = pricingState.currency;
    // Always fall back to exact PKR base price if PKR selected or live conversion unavailable
    if (curr === "PKR" || !pricingState.rates || typeof pricingState.rates[curr] !== "number") {
      return {
        formatted: formatPKR(pkrAmount),
        currency: "PKR",
        isFallback: curr !== "PKR"
      };
    }

    const converted = pkrAmount * pricingState.rates[curr];
    const zeroDecimal = ["JPY", "KRW", "VND", "IDR", "CLP", "PYG", "UGX", "RWF"].includes(curr);
    const threeDecimal = ["KWD", "BHD", "OMR", "JOD", "TND"].includes(curr);
    const decimals = zeroDecimal ? 0 : threeDecimal ? 3 : 2;

    try {
      // en-US renders crisp distinct symbols: $, £, CA$, A$, €, ¥, ₹, etc.
      const locale =
        curr === "GBP" ? "en-GB" :
        curr === "EUR" ? "en-IE" :
        "en-US";

      const displayStyle = ["AED", "SAR", "QAR", "KWD", "BHD", "OMR", "CHF", "SEK", "NOK", "DKK"].includes(curr)
        ? "code"
        : "symbol";

      const nf = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: curr,
        currencyDisplay: displayStyle,
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
      });

      return {
        formatted: nf.format(converted),
        currency: curr,
        isFallback: false
      };
    } catch {
      return {
        formatted: formatPKR(pkrAmount),
        currency: "PKR",
        isFallback: true
      };
    }
  }

  function formatStartingLabel(pkrAmount) {
    const { formatted } = formatFromPKR(pkrAmount);
    return `Starting from ${formatted}`;
  }

  function getServicePKR(serviceName) {
    const lower = (serviceName || "").toLowerCase();
    const match = DATA.disciplines.find(
      (d) =>
        d.title.toLowerCase() === lower ||
        (lower.includes("video") && d.title.toLowerCase().includes("video")) ||
        (lower.includes("brand") && d.title.toLowerCase().includes("brand")) ||
        (lower.includes("illust") && d.title.toLowerCase().includes("illust")) ||
        (lower.includes("visual") && d.title.toLowerCase().includes("visual")) ||
        (lower.includes("graphic") && d.title.toLowerCase().includes("graphic"))
    );
    return match ? match.startingPKR : 8000;
  }

  function populateCountrySelector() {
    const sel = $("#countrySelector");
    if (!sel) return;

    const list = [...PRIORITY_COUNTRIES];
    if (!list.some((c) => c.code === pricingState.countryCode)) {
      list.unshift({
        code: pricingState.countryCode,
        flag: countryCodeToFlag(pricingState.countryCode),
        name: pricingState.countryName,
        currency: pricingState.currency
      });
    }

    sel.innerHTML = list
      .map(
        (c) =>
          `<option value="${c.code}">${c.flag} ${c.name} (${c.currency === "PKR" ? "Rs." : c.currency})</option>`
      )
      .join("");
    sel.value = pricingState.countryCode;
  }

  function updateFormPriceHint() {
    const hint = $("#formPriceHint");
    const chipGroup = $("#serviceChips");
    if (!hint || !chipGroup) return;
    const activeService = $(".chip.is-selected", chipGroup)?.dataset.value || "Graphic Design";
    const basePKR = getServicePKR(activeService);
    const { formatted, isFallback } = formatFromPKR(basePKR);
    hint.textContent = isFallback
      ? `Starting from ${formatted} (PKR base rate)`
      : `Starting from ${formatted}`;
  }

  function renderPackages() {
    const grid = $("#packagesGrid");
    if (!grid || !DATA.packages) return;

    grid.innerHTML = DATA.packages
      .map((pkg) => {
        const { formatted } = formatFromPKR(pkg.startingPKR);
        return `
          <article class="package-card ${pkg.featured ? "is-featured" : ""}">
            <span class="package-tier mono-label">${pkg.tier}</span>
            <h4 class="package-name">${pkg.title}</h4>
            <div class="package-price-row">
              <span class="package-starting-label">Starting From</span>
              <span class="package-price-value">${formatted}</span>
            </div>
            <p class="package-summary">${pkg.summary}</p>
            <ul class="package-list">
              ${pkg.includes.map((item) => `<li>${item}</li>`).join("")}
            </ul>
            <button type="button" class="btn ${pkg.featured ? "btn-primary" : "btn-outline"} btn-sm package-cta" data-service="${pkg.service}" data-package="${pkg.title}">
              Inquire About ${pkg.title} ✦
            </button>
          </article>
        `;
      })
      .join("");

    $$(".package-cta", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const svc = btn.dataset.service;
        const pkgName = btn.dataset.package;
        const chipGroup = $("#serviceChips");
        if (chipGroup) {
          $$(".chip", chipGroup).forEach((c) => {
            c.classList.toggle("is-selected", c.dataset.value === svc);
          });
          updateFormPriceHint();
        }
        const briefEl = $("#projectBrief");
        if (briefEl && !briefEl.value.trim()) {
          briefEl.value = `Hi Fatimah! I'm interested in the ${pkgName} package (${svc}). Here's my vision: `;
        }
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
        setTimeout(() => briefEl?.focus(), 550);
      });
    });
  }

  function refreshAllPricingUI() {
    // 1. Update Disciplines Accordion price badges
    $$("#disciplinesAccordion .service-price-tag").forEach((tag) => {
      const pkr = Number(tag.dataset.pkr || 0);
      if (pkr > 0) tag.textContent = formatStartingLabel(pkr);
    });

    // 2. Update Packages Grid
    renderPackages();

    // 3. Update Contact Form estimate hint
    updateFormPriceHint();

    // 4. Update currency badge & transparent starting-price note
    const badge = $("#currencyRateBadge");
    const note = $("#pricingCurrencyNote");
    const sample = formatFromPKR(8000);

    if (sample.isFallback) {
      if (badge) badge.textContent = "PKR (RS.) · BASE RATES";
      if (note) {
        note.textContent =
          "Live exchange conversion is temporarily unavailable—displaying exact base starting prices in PKR (Rs.).";
      }
    } else if (pricingState.currency === "PKR") {
      if (badge) badge.textContent = "🇵🇰 PAKISTAN · PKR (RS.)";
      if (note) {
        note.textContent = "All prices shown are starting prices in PKR (Rs.). Select any country above to convert live.";
      }
    } else {
      const flag = countryCodeToFlag(pricingState.countryCode);
      if (badge) badge.textContent = `${flag} ${pricingState.countryCode} · ${pricingState.currency} LIVE`;
      if (note) {
        note.textContent = `All prices are starting prices converted live from PKR base rates to ${pricingState.countryName} (${pricingState.currency}).`;
      }
    }
  }

  async function fetchLiveExchangeRates() {
    // Check 6-hour session cache first
    try {
      const cached = JSON.parse(sessionStorage.getItem("syd-fx-rates-pkr") || "null");
      if (cached && cached.rates && Date.now() - cached.ts < 6 * 60 * 60 * 1000) {
        pricingState.rates = cached.rates;
        pricingState.lastUpdated = cached.ts;
        return true;
      }
    } catch {}

    const endpoints = [
      "https://open.er-api.com/v6/latest/PKR",
      "https://api.exchangerate-api.com/v4/latest/PKR"
    ];

    for (const url of endpoints) {
      try {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(tid);
        if (!res.ok) continue;
        const json = await res.json();
        const rates = json?.rates;
        if (rates && typeof rates.USD === "number" && typeof rates.GBP === "number") {
          pricingState.rates = rates;
          pricingState.lastUpdated = Date.now();
          try {
            sessionStorage.setItem("syd-fx-rates-pkr", JSON.stringify({ rates, ts: pricingState.lastUpdated }));
          } catch {}
          return true;
        }
      } catch {
        // Try next endpoint
      }
    }

    // Strict fallback to PKR if all exchange APIs fail
    pricingState.rates = null;
    pricingState.fallbackReason = true;
    return false;
  }

  function detectCountryFromBrowser() {
    // 1. Timezone hint (very accurate on laptops & phones)
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && TZ_TO_COUNTRY[tz]) return TZ_TO_COUNTRY[tz];
    } catch {}

    // 2. Browser locale region subtag (e.g. en-GB, en-US, ur-PK, ar-AE)
    const langs = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
    for (const lang of langs) {
      const match = lang.match(/[-_]([A-Za-z]{2})\b/);
      if (match) {
        const cc = match[1].toUpperCase();
        if (COUNTRY_TO_CURRENCY[cc]) return cc;
      }
    }
    return "PK";
  }

  async function detectCountryFromIP() {
    const geoEndpoints = [
      {
        url: "https://api.country.is/",
        parse: (d) => ({ code: d?.country, name: null, currency: null })
      },
      {
        url: "https://ipwho.is/",
        parse: (d) => ({
          code: d?.success !== false ? d?.country_code : null,
          name: d?.country,
          currency: d?.currency?.code
        })
      }
    ];

    for (const ep of geoEndpoints) {
      try {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 4200);
        const res = await fetch(ep.url, { signal: controller.signal });
        clearTimeout(tid);
        if (!res.ok) continue;
        const json = await res.json();
        const parsed = ep.parse(json);
        if (parsed.code && /^[A-Za-z]{2}$/.test(parsed.code)) {
          return {
            code: parsed.code.toUpperCase(),
            name: parsed.name || getCountryName(parsed.code.toUpperCase()),
            currency: parsed.currency
          };
        }
      } catch {
        // Fallback to next provider / browser locale
      }
    }
    return null;
  }

  async function setCountryAndCurrency(countryCode, { manual = false, apiName = null, apiCurrency = null } = {}) {
    const cc = (countryCode || "PK").toUpperCase();
    pricingState.countryCode = cc;
    pricingState.countryName = apiName || getCountryName(cc);
    pricingState.currency = resolveCurrencyForCountry(cc, apiCurrency);

    if (manual) {
      localStorage.setItem("syd-country", cc);
    }

    populateCountrySelector();

    if (pricingState.currency !== "PKR" && !pricingState.rates) {
      await fetchLiveExchangeRates();
    }

    refreshAllPricingUI();
  }

  async function initLocalizationAndPricing() {
    const sel = $("#countrySelector");
    if (sel) {
      sel.addEventListener("change", async () => {
        await setCountryAndCurrency(sel.value, { manual: true });
        const sample = formatFromPKR(8000);
        if (sample.isFallback) {
          showToast("Live rates unavailable—showing base PKR (Rs.) prices");
        } else {
          showToast(`Showing starting prices in ${pricingState.currency} ❖`);
        }
      });
    }

    // Immediate initial render with saved choice or browser locale while async IP + FX resolve
    const savedCountry = localStorage.getItem("syd-country");
    const initialCountry = savedCountry || detectCountryFromBrowser();
    pricingState.countryCode = initialCountry;
    pricingState.countryName = getCountryName(initialCountry);
    pricingState.currency = resolveCurrencyForCountry(initialCountry);
    populateCountrySelector();
    refreshAllPricingUI();

    // Fetch live exchange rates + IP geolocation in parallel (if user hasn't manually overridden)
    const [ratesOk, ipGeo] = await Promise.all([
      fetchLiveExchangeRates(),
      savedCountry ? Promise.resolve(null) : detectCountryFromIP()
    ]);

    if (ipGeo && !localStorage.getItem("syd-country")) {
      pricingState.countryCode = ipGeo.code;
      pricingState.countryName = ipGeo.name;
      pricingState.currency = resolveCurrencyForCountry(ipGeo.code, ipGeo.currency);
      populateCountrySelector();
    }

    if (!ratesOk && pricingState.currency !== "PKR") {
      pricingState.fallbackReason = true;
    }

    refreshAllPricingUI();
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
              <span class="accordion-right">
                <span class="service-price-tag" data-pkr="${d.startingPKR}">${formatStartingLabel(d.startingPKR)}</span>
                <span class="accordion-plus" aria-hidden="true">+</span>
              </span>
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
        updateFormPriceHint();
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

  /* ==========================================================================
     SYD STUDIO CLIENT CONCIERGE CHATBOT
     Welcomes prospective clients, answers questions about Fatimah's work,
     and runs a guided 3-step project booking flow straight to sydxstudio@gmail.com.
     ========================================================================== */
  function initConcierge() {
    const launcher = $("#conciergeLauncher");
    const panel = $("#conciergePanel");
    const closeBtn = $("#conciergeCloseBtn");
    const teaser = $("#conciergeTeaser");
    const teaserOpen = $("#conciergeTeaserOpen");
    const teaserClose = $("#conciergeTeaserClose");
    const messagesEl = $("#conciergeMessages");
    const quickRepliesEl = $("#conciergeQuickReplies");
    const form = $("#conciergeForm");
    const input = $("#conciergeInput");
    if (!launcher || !panel || !messagesEl || !form || !input) return;

    const chatState = {
      open: false,
      initialized: false,
      bookingStep: null, // null | "service" | "name" | "email" | "brief"
      draft: { service: "", name: "", email: "", brief: "" }
    };

    const DEFAULT_CHIPS = [
      "Start a Project ✦",
      "Services & Pricing",
      "See Portfolio Highlights",
      "Turnaround & Process",
      "Contact & Socials"
    ];

    function setOpen(open) {
      chatState.open = open;
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      launcher.setAttribute("aria-expanded", String(open));
      if (teaser) teaser.hidden = true;
      if (open) {
        if (!chatState.initialized) {
          chatState.initialized = true;
          addBotMessage(
            "Welcome to **Syd Studio** ❖ I'm Fatimah's Studio Concierge! Whether you're dreaming up a brand identity, custom illustration, poster design, Premiere Pro edit, or AI video—I'd love to help you explore her work or start a project.",
            DEFAULT_CHIPS
          );
        }
        setTimeout(() => input.focus(), 220);
      }
    }

    function formatRichText(text) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/\n/g, "<br />");
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function setQuickChips(chips = []) {
      if (!quickRepliesEl) return;
      quickRepliesEl.innerHTML = chips
        .map((c) => `<button type="button" class="quick-chip" data-text="${c.replace(/"/g, "&quot;")}">${c}</button>`)
        .join("");
    }

    function addUserMessage(text) {
      const div = document.createElement("div");
      div.className = "chat-msg is-user";
      div.textContent = text;
      messagesEl.appendChild(div);
      scrollToBottom();
    }

    function addBotMessage(text, chips = [], actions = []) {
      const div = document.createElement("div");
      div.className = "chat-msg is-bot";
      div.innerHTML = formatRichText(text);

      if (actions.length) {
        const actionsWrap = document.createElement("div");
        actionsWrap.className = "chat-actions";
        actions.forEach((act) => {
          if (act.href) {
            const a = document.createElement("a");
            a.className = "chat-action-btn";
            a.href = act.href;
            if (act.external) {
              a.target = "_blank";
              a.rel = "noopener noreferrer";
            }
            a.textContent = act.label;
            actionsWrap.appendChild(a);
          } else {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "chat-action-btn";
            b.textContent = act.label;
            b.addEventListener("click", act.onClick);
            actionsWrap.appendChild(b);
          }
        });
        div.appendChild(actionsWrap);
      }

      messagesEl.appendChild(div);
      setQuickChips(chips);
      scrollToBottom();
    }

    function showTypingThen(fn, delay = 420) {
      const typing = document.createElement("div");
      typing.className = "chat-msg is-bot chat-typing";
      typing.innerHTML = "<span></span><span></span><span></span>";
      messagesEl.appendChild(typing);
      scrollToBottom();
      setTimeout(() => {
        typing.remove();
        fn();
      }, delay);
    }

    function startBookingFlow() {
      chatState.bookingStep = "service";
      chatState.draft = { service: "", name: "", email: "", brief: "" };
      addBotMessage(
        "Wonderful! Let's put together a quick brief for Fatimah—it takes less than a minute.\n\n**Step 1 of 4:** Which service are you interested in?",
        [
          "Graphic Design",
          "Illustration",
          "Brand Identity & Branding",
          "Visual Content Creation",
          "Video Editing",
          "AI Video Creation",
          "Cancel"
        ]
      );
    }

    async function completeBookingFlow() {
      const { service, name, email, brief } = chatState.draft;
      chatState.bookingStep = null;

      // Sync values directly into the main Contact Form too
      const nameInput = $("#clientName");
      const emailInput = $("#clientEmail");
      const briefInput = $("#projectBrief");
      if (nameInput) nameInput.value = name;
      if (emailInput) emailInput.value = email;
      if (briefInput) briefInput.value = brief;

      const subject = encodeURIComponent(`Syd Studio Inquiry — ${service} (${name})`);
      const body = encodeURIComponent(
        `Hi Fatimah,\n\nName: ${name}\nEmail: ${email}\nService: ${service}\n\nProject Vision:\n${brief}\n`
      );
      const mailtoHref = `mailto:${DATA.profile.email}?subject=${subject}&body=${body}`;

      addBotMessage(`Sending your **${service}** inquiry straight to Fatimah... ✦`, []);

      try {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 9000);
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(DATA.profile.email)}`, {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name,
            email,
            service,
            message: brief,
            _subject: `New Syd Studio Concierge Inquiry — ${service} (${name})`,
            _replyto: email,
            _template: "table",
            _captcha: "false"
          })
        });
        clearTimeout(tid);
        const result = await res.json().catch(() => ({}));
        if (!res.ok || result.success === "false") throw new Error("delivery fallback");

        addBotMessage(
          `Thank you, **${name}**! Your **${service}** inquiry has been sent directly to Fatimah at **${DATA.profile.email}**. Expect a personal reply within 24–48 hours! ❖`,
          ["See Portfolio Highlights", "Contact & Socials"]
        );
        showToast("Inquiry sent via Studio Concierge! ✦");
      } catch {
        addBotMessage(
          `Your **${service}** brief is ready, **${name}**! Tap below to send it directly from your email app (or copy **${DATA.profile.email}**), and Fatimah will reply within 24–48 hours.`,
          ["See Portfolio Highlights", "Contact & Socials"],
          [
            { label: "Send via Email App ↗", href: mailtoHref },
            {
              label: "Copy Email",
              onClick: async () => {
                try {
                  await navigator.clipboard.writeText(DATA.profile.email);
                  showToast("Email copied ❖");
                } catch {
                  showToast(DATA.profile.email);
                }
              }
            }
          ]
        );
      }
    }

    function handleUserInput(rawText) {
      const text = rawText.trim();
      if (!text) return;
      addUserMessage(text);
      input.value = "";

      const lower = text.toLowerCase();

      // Allow cancelling guided booking anytime
      if (chatState.bookingStep && (lower === "cancel" || lower === "never mind" || lower === "back")) {
        chatState.bookingStep = null;
        showTypingThen(() =>
          addBotMessage("No problem at all! What else can I help you explore?", DEFAULT_CHIPS)
        );
        return;
      }

      // Guided 4-step client booking flow
      if (chatState.bookingStep === "service") {
        chatState.draft.service = text;
        chatState.bookingStep = "name";
        const estimate = formatStartingLabel(getServicePKR(text));
        showTypingThen(() =>
          addBotMessage(
            `Lovely choice—**${text}** (${estimate}) is one of Fatimah's specialties!\n\n**Step 2 of 4:** What's your name?`,
            ["Cancel"]
          )
        );
        return;
      }

      if (chatState.bookingStep === "name") {
        chatState.draft.name = text;
        chatState.bookingStep = "email";
        showTypingThen(() =>
          addBotMessage(
            `Nice to meet you, **${text}**! ✦\n\n**Step 3 of 4:** What email address should Fatimah reply to?`,
            ["Cancel"]
          )
        );
        return;
      }

      if (chatState.bookingStep === "email") {
        if (!text.includes("@") || !text.includes(".")) {
          showTypingThen(() =>
            addBotMessage("Could you double-check that email address? (e.g. `name@example.com`)", ["Cancel"])
          );
          return;
        }
        chatState.draft.email = text;
        chatState.bookingStep = "brief";
        showTypingThen(() =>
          addBotMessage(
            `**Step 4 of 4:** Tell me a little about your vision, vibe, or target timeline—anything helps!`,
            ["Cancel"]
          )
        );
        return;
      }

      if (chatState.bookingStep === "brief") {
        chatState.draft.brief = text;
        showTypingThen(() => completeBookingFlow(), 350);
        return;
      }

      // Intent matching for prospective clients
      if (/(start|book|hire|order|quote|commission|work together|project|inquiry)/i.test(lower)) {
        showTypingThen(() => startBookingFlow());
        return;
      }

      // Let clients switch currency directly inside chat (e.g. "prices in GBP", "USD", "UAE")
      const chatCountryMatch =
        /\b(usd|united states|america|usa)\b/i.test(lower) ? "US" :
        /\b(gbp|uk|united kingdom|britain|pound|pounds)\b/i.test(lower) ? "GB" :
        /\b(aed|uae|dubai|emirates|dirham)\b/i.test(lower) ? "AE" :
        /\b(sar|saudi|riyadh|riyal)\b/i.test(lower) ? "SA" :
        /\b(cad|canada|canadian)\b/i.test(lower) ? "CA" :
        /\b(aud|australia|australian)\b/i.test(lower) ? "AU" :
        /\b(pkr|pakistan|rupees|rs)\b/i.test(lower) ? "PK" :
        /\b(eur|euro|europe|germany|france)\b/i.test(lower) ? "DE" :
        /\b(inr|india)\b/i.test(lower) ? "IN" : null;

      if (chatCountryMatch && /(price|pricing|cost|rate|budget|package|how much|currency|in |convert)/i.test(lower)) {
        showTypingThen(async () => {
          await setCountryAndCurrency(chatCountryMatch, { manual: true });
          const sample = formatFromPKR(8000);
          const serviceLines = DATA.disciplines
            .map((d) => `• **${d.title}** — ${formatStartingLabel(d.startingPKR)}`)
            .join("\n");
          const pkgLines = (DATA.packages || [])
            .map((p) => `• **${p.title}** — ${formatStartingLabel(p.startingPKR)}`)
            .join("\n");
          const note = sample.isFallback
            ? "Live conversion is currently unavailable, so I'm showing exact base starting prices in **PKR (Rs.)**."
            : `Updated to **${pricingState.countryName} (${pricingState.currency})** using live exchange rates from PKR base prices!`;
          addBotMessage(
            `${note}\n\n**Services (Starting Prices):**\n${serviceLines}\n\n**Packages (Starting Prices):**\n${pkgLines}\n\nFinal quotes are tailored to your scope—would you like to start a quick brief?`,
            ["Start a Project ✦", "Turnaround & Process", "See Portfolio Highlights"]
          );
        });
        return;
      }

      if (/(price|pricing|cost|rate|budget|package|how much|service)/i.test(lower)) {
        showTypingThen(() => {
          const sample = formatFromPKR(8000);
          const currLabel = sample.isFallback
            ? "PKR (Rs. base rates)"
            : `${pricingState.countryName} (${pricingState.currency})`;
          const serviceLines = DATA.disciplines
            .map((d) => `• **${d.title}** — ${formatStartingLabel(d.startingPKR)}`)
            .join("\n");
          const pkgLines = (DATA.packages || [])
            .map((p) => `• **${p.title}** — ${formatStartingLabel(p.startingPKR)}`)
            .join("\n");
          addBotMessage(
            `Here are Fatimah's **starting prices** displayed for **${currLabel}** *(converted live from PKR base rates)*:\n\n**Services:**\n${serviceLines}\n\n**Packages:**\n${pkgLines}\n\nYou can switch your country anytime using the top currency selector (or just ask me *"prices in USD / GBP / AED / PKR"*). Ready for a custom quote?`,
            ["Start a Project ✦", "Prices in USD", "Prices in GBP", "Prices in AED"],
            [
              {
                label: "View Packages ↗",
                onClick: () => {
                  setOpen(false);
                  document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" });
                }
              }
            ]
          );
        });
        return;
      }

      if (/(portfolio|work|example|highlight|project|video|reel|brochure|poster|illustration|true beauty|dvd|brand bureau|humanity)/i.test(lower)) {
        showTypingThen(() =>
          addBotMessage(
            "Here are some client favorites right on this page:\n• **True Beauty** — 9:16 AI Story Reel & YouTube Short\n• **DVD Screen Saver** — Retro motion edit in Premiere Pro\n• **The Brand Bureau** — Trifold Brochure & Luxury Business Cards\n• **Humanity × Machine** — Photoshop competition poster\n• **Modern Silhouette** — Fashion illustration & technical flats\n\nTap a shortcut below to jump right to them!",
            ["Start a Project ✦", "Services & Pricing"],
            [
              {
                label: "Browse Work ↗",
                onClick: () => {
                  setOpen(false);
                  document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
                }
              },
              {
                label: "Watch True Beauty ▶",
                onClick: () => {
                  setOpen(false);
                  openShowreelLightbox(0);
                }
              }
            ]
          )
        );
        return;
      }

      if (/(time|turnaround|long|fast|process|how do you work|revision|tool|software)/i.test(lower)) {
        showTypingThen(() =>
          addBotMessage(
            "**How working with Fatimah works:**\n1. **Vision & Mood** — You share your idea, vibe & goals\n2. **Concept & Craft** — Created using Illustrator, Photoshop, Premiere Pro, After Effects, Procreate & AI video pipelines\n3. **Refinement & Delivery** — Collaborative revisions until it feels unmistakably yours\n\n**Typical timelines:** 3–5 days for posters, illustrations, or short edits; 1–2 weeks for full brand identities or multi-scene reels.",
            ["Start a Project ✦", "Services & Pricing", "Contact & Socials"]
          )
        );
        return;
      }

      if (/(contact|email|gmail|instagram|insta|youtube|behance|linkedin|social|reach|dm)/i.test(lower)) {
        showTypingThen(() =>
          addBotMessage(
            `You can reach Fatimah directly at **${DATA.profile.email}** (replies within 24–48 hours), or connect on her socials below:`,
            ["Start a Project ✦", "Services & Pricing"],
            [
              { label: "Email Fatimah ↗", href: `mailto:${DATA.profile.email}` },
              { label: "Instagram @_sydstudio", href: "https://www.instagram.com/_sydstudio/", external: true },
              { label: "YouTube @sydstudioo", href: "https://www.youtube.com/@sydstudioo", external: true },
              { label: "Behance", href: "https://www.behance.net/fatimahsyedah", external: true }
            ]
          )
        );
        return;
      }

      if (/(hi|hello|hey|salam|assalam|good morning|good evening)/i.test(lower)) {
        showTypingThen(() =>
          addBotMessage(
            "Hello & welcome to **Syd Studio**! ❖ Looking for graphic design, branding, illustration, video editing, or an AI video? Tap a button below or tell me what you're dreaming up!",
            DEFAULT_CHIPS
          )
        );
        return;
      }

      // Friendly catch-all that guides them into starting a project
      showTypingThen(() =>
        addBotMessage(
          "I'd love to make sure Fatimah sees your question! You can ask me about **services & pricing**, **portfolio work**, **turnaround & process**, or start a quick project brief right here so Fatimah can reply personally.",
          DEFAULT_CHIPS
        )
      );
    }

    launcher.addEventListener("click", () => setOpen(!chatState.open));
    closeBtn?.addEventListener("click", () => setOpen(false));
    teaserOpen?.addEventListener("click", () => setOpen(true));
    teaserClose?.addEventListener("click", () => {
      if (teaser) teaser.hidden = true;
      sessionStorage.setItem("syd-teaser-dismissed", "1");
    });

    quickRepliesEl?.addEventListener("click", (e) => {
      const chip = e.target.closest(".quick-chip");
      if (!chip) return;
      handleUserInput(chip.dataset.text || chip.textContent);
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      handleUserInput(input.value);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && chatState.open) setOpen(false);
    });

    // Show subtle inviting greeting bubble once after 3.5 seconds if not dismissed
    if (!sessionStorage.getItem("syd-teaser-dismissed")) {
      setTimeout(() => {
        if (!chatState.open && teaser) teaser.hidden = false;
      }, 3500);
    }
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
    initLocalizationAndPricing();
    initConcierge();
    initKeyboard();
    initReveal();
  });
})();
