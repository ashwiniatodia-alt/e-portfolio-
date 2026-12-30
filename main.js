/* ==========================================================================
   main.js — Core UI Controller, Hydration, A11y, Animations & Demo Controls
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Toast Utility ---------- */
  function showToast(message) {
    const wrap = document.getElementById("toastContainer");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML = message;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 4600);
  }

  /* ---------- Theme Management ---------- */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem("cva-theme", theme); } catch (_) {}
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", theme === "dark" ? "Light mode" : "Dark mode");
      btn.innerHTML = `<i data-lucide="${theme === "dark" ? "sun" : "moon"}"></i>`;
      refreshIcons();
    }
    if (window.PortfolioCharts) window.PortfolioCharts.syncTheme();
    if (window.PortfolioArchitecture) window.PortfolioArchitecture.syncTheme();
  }

  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem("cva-theme"); } catch (_) {}
    const initial = saved === "light" || saved === "dark" ? saved : "dark";
    applyTheme(initial);

    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  /* ---------- Loading Screen ---------- */
  function initLoader() {
    const loader = document.getElementById("pageLoader");
    if (!loader) return;
    const hide = () => loader.classList.add("is-hidden");
    if (prefersReducedMotion) {
      hide();
    } else {
      setTimeout(hide, 380);
    }
  }

  /* ---------- Student Data Binding ---------- */
  function hydrateStudentInfo() {
    const s = DATA.student;
    document.querySelectorAll("[data-student]").forEach((el) => {
      const key = el.getAttribute("data-student");
      if (s[key] !== undefined) el.textContent = s[key];
    });

    const ghButtons = document.querySelectorAll("[data-github-personal]");
    ghButtons.forEach((btn) => {
      if (s.githubProfileUrl) {
        btn.setAttribute("href", s.githubProfileUrl);
        btn.setAttribute("target", "_blank");
        btn.setAttribute("rel", "noopener noreferrer");
      } else {
        btn.setAttribute("href", "#resources");
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          showToast(
            `Update <code>githubProfileUrl</code> in <strong>assets/js/data.js</strong> with your personal GitHub URL (currently placeholder <code>${s.githubUsername}</code>).`
          );
        });
      }
    });
  }

  /* ---------- Navigation, Scroll Spy, Progress & Back-to-Top ---------- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("navToggle");
    const menu = document.getElementById("navMenu");
    const progress = document.getElementById("scrollProgress");
    const backBtn = document.getElementById("backToTop");

    if (toggle && menu) {
      const closeMenu = () => {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      };
      toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
      });
      menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && menu.classList.contains("is-open")) {
          closeMenu();
          toggle.focus();
        }
      });
    }

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 18);
      if (backBtn) backBtn.classList.toggle("is-visible", y > 520);
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : "0%";
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (backBtn) {
      backBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
    }

    // Active section highlight
    const links = Array.from(document.querySelectorAll("#navLinks a[href^='#']"));
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === id));
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ---------- Scroll Reveal & Animated Counters ---------- */
  function animateCounter(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = parseFloat(el.dataset.countTo);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const prefix = el.dataset.prefix || "";

    if (prefersReducedMotion || isNaN(target)) {
      el.textContent = `${prefix}${target.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      el.textContent = `${prefix}${val.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function initObservers() {
    const reveals = document.querySelectorAll(".reveal");
    const counters = document.querySelectorAll("[data-count-to]");

    if (!("IntersectionObserver" in window) || prefersReducedMotion) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      counters.forEach((el) => animateCounter(el));
      return;
    }

    const revObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => revObs.observe(el));

    const cntObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    counters.forEach((el) => cntObs.observe(el));
  }

  /* ---------- Course Learning Modules (12 Expandable Cards) ---------- */
  function renderModules(filter = "all") {
    const grid = document.getElementById("modulesGrid");
    if (!grid) return;
    const items = filter === "all" ? DATA.learningModules : DATA.learningModules.filter((m) => m.category === filter);

    grid.innerHTML = items
      .map(
        (m, idx) => `
      <article class="glass-card module-card ${idx === 0 && filter === "all" ? "is-open" : ""}">
        <button class="module-trigger" type="button" aria-expanded="${idx === 0 && filter === "all" ? "true" : "false"}" aria-controls="${m.id}-panel">
          <div class="module-trigger-left">
            <span class="module-num">${m.number}</span>
            <div class="module-title-wrap">
              <h3>${m.title}</h3>
              <span class="module-cat">${m.categoryLabel} • ${m.status}</span>
            </div>
          </div>
          <i data-lucide="chevron-down" class="module-chevron"></i>
        </button>
        <div class="module-panel" id="${m.id}-panel">
          <div class="module-panel-block">
            <h4>Concept Explanation</h4>
            <p>${m.concept}</p>
          </div>
          <div class="module-panel-block">
            <h4>Practical Application</h4>
            <p>${m.application}</p>
          </div>
          <div class="module-panel-block">
            <h4>Key Technologies</h4>
            <div class="tag-row">${m.technologies.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll(".module-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".module-card");
        const isOpen = card.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
    refreshIcons();
  }

  function initModules() {
    renderModules("all");
    document.querySelectorAll("[data-module-filter]").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("[data-module-filter]").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderModules(pill.getAttribute("data-module-filter"));
      });
    });
  }

  /* ---------- Sanchay 16-Section Interactive Case Study ---------- */
  let activeSanchayIdx = 0;

  function renderLitSurvey() {
    const c = document.getElementById("litSurveyContainer");
    if (!c) return;
    c.innerHTML = `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Study (Year)</th>
              <th>Area</th>
              <th>Core Technique</th>
              <th>Headline Result</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            ${DATA.literatureSurvey
              .map(
                (r) => `
              <tr>
                <td><strong>${r.study}</strong></td>
                <td><span class="tag cyan">${r.domain}</span></td>
                <td>${r.technique}</td>
                <td>${r.result}</td>
                <td>${r.access}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  function renderReferences() {
    const c = document.getElementById("referencesListContainer");
    if (!c) return;
    c.innerHTML = `<div class="ref-list">${DATA.references.map((r) => `<div class="ref-item">${r}</div>`).join("")}</div>`;
  }

  function openSanchaySection(idx) {
    const sections = DATA.sanchaySections;
    activeSanchayIdx = (idx + sections.length) % sections.length;
    const sec = sections[activeSanchayIdx];

    document.querySelectorAll(".case-study-tab").forEach((b, i) => {
      const act = i === activeSanchayIdx;
      b.classList.toggle("active", act);
      b.setAttribute("aria-selected", String(act));
    });

    const panel = document.getElementById("sanchayPanel");
    if (!panel) return;
    panel.innerHTML = `
      <div class="cs-panel-header">
        <div class="cs-panel-title-wrap">
          <span class="module-num">${sec.num}</span>
          <h3>${sec.title}</h3>
        </div>
        <span class="tag purple">Section ${activeSanchayIdx + 1} of ${sections.length}</span>
      </div>
      <div class="cs-panel-body">${sec.body}</div>
      <div class="cs-panel-nav">
        <button type="button" class="btn btn-ghost btn-sm" id="csPrevBtn" ${activeSanchayIdx === 0 ? "disabled" : ""}>
          <i data-lucide="arrow-left"></i> Previous
        </button>
        <button type="button" class="btn btn-secondary btn-sm" id="csNextBtn" ${activeSanchayIdx === sections.length - 1 ? "disabled" : ""}>
          Next <i data-lucide="arrow-right"></i>
        </button>
      </div>`;

    if (sec.id === "s5") renderLitSurvey();
    if (sec.id === "s16") renderReferences();

    const prev = document.getElementById("csPrevBtn");
    const next = document.getElementById("csNextBtn");
    if (prev && activeSanchayIdx > 0) prev.addEventListener("click", () => openSanchaySection(activeSanchayIdx - 1));
    if (next && activeSanchayIdx < sections.length - 1) next.addEventListener("click", () => openSanchaySection(activeSanchayIdx + 1));
    refreshIcons();
  }

  function initSanchay() {
    const nav = document.getElementById("sanchayTabs");
    if (nav) {
      nav.innerHTML = DATA.sanchaySections
        .map(
          (s, i) => `
        <button type="button" class="case-study-tab ${i === 0 ? "active" : ""}" role="tab" aria-selected="${i === 0 ? "true" : "false"}">
          <span class="cs-num">${s.num}</span>
          <span>${s.title}</span>
        </button>`
        )
        .join("");
      nav.querySelectorAll(".case-study-tab").forEach((b, i) => {
        b.addEventListener("click", () => openSanchaySection(i));
      });
    }
    openSanchaySection(0);

    // Discrepancy audit table
    const dBody = document.getElementById("discrepancyTableBody");
    if (dBody) {
      dBody.innerHTML = DATA.discrepancies
        .map(
          (d) => `
        <tr>
          <td><strong>${d.area}</strong></td>
          <td>${d.reportDocx}</td>
          <td>${d.posterOrUi}</td>
          <td>${d.resolution}</td>
        </tr>`
        )
        .join("");
    }

    const dCard = document.getElementById("discrepancyCard");
    const dToggle = document.getElementById("discrepancyToggle");
    if (dCard && dToggle) {
      dToggle.addEventListener("click", () => {
        const open = dCard.classList.toggle("is-open");
        dToggle.setAttribute("aria-expanded", String(open));
      });
    }

    window.openSanchayReferences = () => {
      openSanchaySection(DATA.sanchaySections.length - 1);
      const target = document.getElementById("sanchay-case-study");
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    };
  }

  /* ---------- Interactive Illustrative Bounding-Box Demo ---------- */
  function initCvDemo() {
    const svg = document.getElementById("cvDemoSvg");
    const slider = document.getElementById("confSlider");
    const valEl = document.getElementById("confValue");
    const countEl = document.getElementById("cvDetectedCount");
    const toggleBoxes = document.getElementById("toggleBoxes");
    const toggleLabels = document.getElementById("toggleLabels");
    if (!svg || !slider) return;

    const demoBoxes = [
      { id: 1, x: 112, y: 124, w: 128, h: 86, conf: 0.91, label: "vessel_sim" },
      { id: 2, x: 358, y: 86, w: 114, h: 76, conf: 0.84, label: "vessel_sim" },
      { id: 3, x: 500, y: 222, w: 146, h: 112, conf: 0.76, label: "vessel_sim" },
      { id: 4, x: 245, y: 268, w: 98, h: 66, conf: 0.58, label: "vessel_sim" },
      { id: 5, x: 642, y: 108, w: 82, h: 58, conf: 0.43, label: "vessel_sim" },
    ];

    const update = () => {
      const thresh = parseFloat(slider.value);
      const showBoxes = toggleBoxes ? toggleBoxes.checked : true;
      const showLabels = toggleLabels ? toggleLabels.checked : true;
      if (valEl) valEl.textContent = thresh.toFixed(2);

      const overlay = document.getElementById("cvDemoOverlayGroup");
      if (!overlay) return;
      overlay.innerHTML = "";
      const active = demoBoxes.filter((b) => b.conf >= thresh);
      if (countEl) countEl.textContent = String(active.length);

      if (!showBoxes) return;
      const ns = "http://www.w3.org/2000/svg";
      active.forEach((b) => {
        const stroke = b.conf >= 0.75 ? "#22d3ee" : b.conf >= 0.55 ? "#60a5fa" : "#fbbf24";
        const rect = document.createElementNS(ns, "rect");
        rect.setAttribute("x", b.x);
        rect.setAttribute("y", b.y);
        rect.setAttribute("width", b.w);
        rect.setAttribute("height", b.h);
        rect.setAttribute("rx", "4");
        rect.setAttribute("fill", stroke);
        rect.setAttribute("fill-opacity", "0.10");
        rect.setAttribute("stroke", stroke);
        rect.setAttribute("stroke-width", "2.4");
        overlay.appendChild(rect);

        if (showLabels) {
          const pill = document.createElementNS(ns, "rect");
          pill.setAttribute("x", b.x);
          pill.setAttribute("y", b.y - 22);
          pill.setAttribute("width", 118);
          pill.setAttribute("height", 22);
          pill.setAttribute("rx", "4");
          pill.setAttribute("fill", stroke);
          overlay.appendChild(pill);

          const txt = document.createElementNS(ns, "text");
          txt.setAttribute("x", b.x + 6);
          txt.setAttribute("y", b.y - 7);
          txt.setAttribute("fill", "#040712");
          txt.setAttribute("font-family", "JetBrains Mono, monospace");
          txt.setAttribute("font-size", "11");
          txt.setAttribute("font-weight", "700");
          txt.textContent = `${b.label} ${b.conf.toFixed(2)}`;
          overlay.appendChild(txt);
        }
      });
    };

    slider.addEventListener("input", update);
    if (toggleBoxes) toggleBoxes.addEventListener("change", update);
    if (toggleLabels) toggleLabels.addEventListener("change", update);
    update();
  }

  /* ---------- Coursework Entries (Driven by data.js) ---------- */
  function renderCoursework(filter = "All") {
    const grid = document.getElementById("courseworkGrid");
    if (!grid) return;
    const entries =
      filter === "All"
        ? DATA.courseworkEntries
        : DATA.courseworkEntries.filter((e) => e.category === filter);

    grid.innerHTML = entries
      .map(
        (e) => `
      <article class="glass-card cw-card">
        <div class="cw-thumb">
          ${
            e.screenshot
              ? `<img src="${e.screenshot}" alt="Placeholder preview for ${e.title}" loading="lazy" />`
              : `<div class="cw-thumb-empty"><i data-lucide="image-plus"></i><div>Screenshot Slot</div></div>`
          }
        </div>
        <div class="cw-body">
          <div class="cw-meta">
            <span class="tag ${e.isPlaceholder ? "amber" : "cyan"}">${e.category}</span>
            <span>${e.date}</span>
          </div>
          <h3>${e.title}</h3>
          <p>${e.description}</p>
          <div class="tag-row">${e.technologies.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <div class="cw-actions">
            ${
              e.pdfUrl
                ? `<a href="${e.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><i data-lucide="file-text"></i> PDF</a>`
                : `<button type="button" class="btn btn-ghost btn-sm" data-placeholder-msg="PDF link not yet attached. Edit <code>pdfUrl</code> in <strong>assets/js/data.js</strong>."><i data-lucide="file-plus"></i> PDF Slot</button>`
            }
            ${
              e.githubUrl
                ? `<a href="${e.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.98 10.98 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg> Code</a>`
                : `<button type="button" class="btn btn-ghost btn-sm" data-placeholder-msg="GitHub link not yet attached. Edit <code>githubUrl</code> in <strong>assets/js/data.js</strong>."><i data-lucide="code"></i> Repo Slot</button>`
            }
          </div>
        </div>
      </article>`
      )
      .join("");

    grid.querySelectorAll("[data-placeholder-msg]").forEach((btn) => {
      btn.addEventListener("click", () => showToast(btn.getAttribute("data-placeholder-msg")));
    });
    refreshIcons();
  }

  function initCoursework() {
    renderCoursework("All");
    document.querySelectorAll("[data-cw-filter]").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("[data-cw-filter]").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        renderCoursework(pill.getAttribute("data-cw-filter"));
      });
    });
  }

  /* ---------- Skills ---------- */
  function initSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;
    grid.innerHTML = DATA.skills
      .map(
        (group) => `
      <article class="glass-card skill-card reveal">
        <div class="skill-card-head">
          <div class="skill-icon ${group.color}">
            <i data-lucide="${group.icon}"></i>
          </div>
          <h3>${group.group}</h3>
        </div>
        <ul class="skill-list">
          ${group.items
            .map(
              (item) => `
            <li class="skill-item">
              <span>${item.name}</span>
              <span class="skill-badge ${item.badge === "Learning Interest" ? "interest" : ""}">${item.badge}</span>
            </li>`
            )
            .join("")}
        </ul>
      </article>`
      )
      .join("");
  }

  /* ---------- Resources ---------- */
  function initResources() {
    const grid = document.getElementById("resourcesGrid");
    if (!grid) return;
    grid.innerHTML = DATA.resources
      .map((r) => {
        const externalAttrs = r.type === "external" ? `target="_blank" rel="noopener noreferrer"` : "";
        return `
        <article class="glass-card resource-card reveal">
          <div class="skill-icon ${r.type === "external" ? "" : "purple"}">
            <i data-lucide="${r.icon}"></i>
          </div>
          <h3>${r.title}</h3>
          <p>${r.subtitle}</p>
          <span class="resource-note">${r.note}</span>
          ${
            r.type === "anchor-ref"
              ? `<button type="button" class="btn btn-secondary btn-sm" id="btnExploreRefs"><i data-lucide="book-open"></i> ${r.actionLabel}</button>`
              : r.available
              ? `<a href="${r.href}" ${externalAttrs} class="btn btn-primary btn-sm"><i data-lucide="${r.icon}"></i> ${r.actionLabel}</a>`
              : `<button type="button" class="btn btn-ghost btn-sm" data-res-pending="${r.note}"><i data-lucide="upload"></i> ${r.actionLabel} (Add File)</button>`
          }
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-res-pending]").forEach((btn) => {
      btn.addEventListener("click", () => showToast(btn.getAttribute("data-res-pending")));
    });
    const refBtn = document.getElementById("btnExploreRefs");
    if (refBtn) refBtn.addEventListener("click", () => window.openSanchayReferences && window.openSanchayReferences());
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initLoader();
    hydrateStudentInfo();
    initSkills();
    initResources();
    initTheme();
    initNavigation();
    initModules();
    initSanchay();
    if (window.PortfolioArchitecture) window.PortfolioArchitecture.init();
    initCvDemo();
    if (window.PortfolioCharts) window.PortfolioCharts.init();
    initCoursework();
    initObservers();
    refreshIcons();
  });
})();
