/* ==========================================================================
   architecture.js — Interactive 4-Tier System Architecture & Mermaid Dataflow
   ========================================================================== */

(function () {
  let currentMermaidTheme = null;
  let mermaidMod = null;

  const MERMAID_DEFINITION = `flowchart LR
  subgraph T1["Tier 1: Data Ingestion"]
    A["Sanchay_Numeric_Dataset_v3.xlsx\\n(Synthetic v3 • 8 Ports • BDI • Fuel)"]
    B["files/sanchay_v3_pipeline.py\\n(Train ≤ 2025-05-31 | Test ≥ 2025-07-01)"]
    C["sanchay_ml_features_v3.csv\\n(Without_CV vs With_CV)"]
    A --> B --> C
  end

  subgraph T2["Tier 2: Computer Vision & ML"]
    D["Overhead Port Scene\\n(GE_1.jpg / User Upload)"]
    E["YOLOv8s best.pt\\n(files/run_cv_on_scenes.py)"]
    F["train_and_optimize.py\\n(HistGBM • LightGBM • XGBoost)"]
    G["models/*.joblib &\\nmetrics_comparison.csv"]
    D --> E
    E -->|ship_count & congestion index| C
    C --> F --> G
  end

  subgraph T3["Tier 3: Prescriptive OR"]
    H["milp_port_vessel_params.csv\\n(Drafts, Cargo MT, Costs)"]
    I["scipy.optimize.milp\\n(HiGHS Solver • Integer x(p,c))"]
    H --> I
    G -->|Predicted Delay & Rate Scenario| I
  end

  subgraph T4["Tier 4: Presentation"]
    J["app.py — Streamlit Cloud\\n(5 Tabs • Charts • CSV Export)"]
    I --> J
    E -.->|Annotated Scene pred_*.jpg| J
    G -.->|Benchmark Table| J
  end`;

  function buildHighLevelSvg() {
    const tiers = window.PORTFOLIO_DATA.architectureTiers;
    const width = 920;
    const height = 560;

    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", "100%");
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Interactive four-tier Sanchay system architecture diagram. Click or press Enter on any module node to inspect details.");

    const defs = document.createElementNS(svgNS, "defs");
    defs.innerHTML = `
      <marker id="arrowCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee"/>
      </marker>
      <marker id="arrowPurple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#a78bfa"/>
      </marker>
    `;
    svg.appendChild(defs);

    const tierPositions = [
      { y: 20, h: 112 },
      { y: 162, h: 118 },
      { y: 312, h: 110 },
      { y: 452, h: 92 },
    ];

    // Draw tier backdrops
    tiers.forEach((tier, tIdx) => {
      const pos = tierPositions[tIdx];
      const bg = document.createElementNS(svgNS, "rect");
      bg.setAttribute("x", "16");
      bg.setAttribute("y", pos.y);
      bg.setAttribute("width", width - 32);
      bg.setAttribute("height", pos.h);
      bg.setAttribute("rx", "14");
      bg.setAttribute("fill", "rgba(15, 23, 42, 0.36)");
      bg.setAttribute("stroke", tier.accent);
      bg.setAttribute("stroke-opacity", "0.30");
      bg.setAttribute("stroke-dasharray", "5 5");
      svg.appendChild(bg);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("x", "32");
      label.setAttribute("y", pos.y + 22);
      label.setAttribute("fill", tier.accent);
      label.setAttribute("font-family", "JetBrains Mono, monospace");
      label.setAttribute("font-size", "11");
      label.setAttribute("font-weight", "700");
      label.setAttribute("letter-spacing", "1");
      label.textContent = tier.tierLabel;
      svg.appendChild(label);
    });

    // Connector paths between tiers
    const connectors = [
      "M 170 118 L 170 156 L 460 156 L 460 194",
      "M 460 118 L 460 194",
      "M 750 118 L 750 194",
      "M 275 235 L 330 235",
      "M 590 235 L 620 235",
      "M 750 266 L 750 296 L 625 296 L 625 344",
      "M 390 384 L 495 384",
      "M 625 408 L 625 436 L 460 436 L 460 480",
      "M 170 266 C 85 330, 85 450, 290 506",
    ];
    connectors.forEach((d, idx) => {
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", idx === connectors.length - 1 ? "#a78bfa" : "#22d3ee");
      path.setAttribute("stroke-opacity", idx === connectors.length - 1 ? "0.7" : "0.62");
      path.setAttribute("stroke-width", "1.8");
      if (idx === connectors.length - 1) path.setAttribute("stroke-dasharray", "6 4");
      path.setAttribute("marker-end", idx === connectors.length - 1 ? "url(#arrowPurple)" : "url(#arrowCyan)");
      svg.appendChild(path);
    });

    // Node layout
    const nodeRects = {
      "t1-port": { x: 40, y: 54, w: 260, h: 64 },
      "t1-bdi": { x: 330, y: 54, w: 260, h: 64 },
      "t1-prep": { x: 620, y: 54, w: 260, h: 64 },
      "t2-yolo": { x: 40, y: 196, w: 235, h: 70 },
      "t2-cong": { x: 330, y: 196, w: 260, h: 70 },
      "t2-ml": { x: 620, y: 196, w: 260, h: 70 },
      "t3-params": { x: 130, y: 344, w: 260, h: 64 },
      "t3-milp": { x: 495, y: 344, w: 260, h: 64 },
      "t4-ui": { x: 290, y: 480, w: 340, h: 52 },
    };

    const allNodes = [];
    tiers.forEach((tier) => {
      tier.nodes.forEach((node) => {
        allNodes.push({ node, tier });
        const r = nodeRects[node.id];
        if (!r) return;

        const g = document.createElementNS(svgNS, "g");
        g.setAttribute("class", "arch-svg-node");
        g.setAttribute("data-node-id", node.id);
        g.setAttribute("role", "button");
        g.setAttribute("tabindex", "0");
        g.setAttribute("aria-label", `${node.title}: ${node.subtitle}. Activate to view details.`);

        const rect = document.createElementNS(svgNS, "rect");
        rect.setAttribute("class", "node-bg");
        rect.setAttribute("x", r.x);
        rect.setAttribute("y", r.y);
        rect.setAttribute("width", r.w);
        rect.setAttribute("height", r.h);
        rect.setAttribute("rx", "10");
        rect.setAttribute("fill", "#0b152b");
        rect.setAttribute("fill-opacity", "0.94");
        rect.setAttribute("stroke", tier.accent);
        rect.setAttribute("stroke-width", "1.4");
        g.appendChild(rect);

        const title = document.createElementNS(svgNS, "text");
        title.setAttribute("x", r.x + r.w / 2);
        title.setAttribute("y", r.y + (r.h > 58 ? 27 : 22));
        title.setAttribute("text-anchor", "middle");
        title.setAttribute("fill", "#f1f5f9");
        title.setAttribute("font-family", "Space Grotesk, Inter, sans-serif");
        title.setAttribute("font-size", "13.5");
        title.setAttribute("font-weight", "700");
        title.textContent = node.title;
        g.appendChild(title);

        const sub = document.createElementNS(svgNS, "text");
        sub.setAttribute("x", r.x + r.w / 2);
        sub.setAttribute("y", r.y + (r.h > 58 ? 46 : 39));
        sub.setAttribute("text-anchor", "middle");
        sub.setAttribute("fill", "#94a3b8");
        sub.setAttribute("font-family", "JetBrains Mono, monospace");
        sub.setAttribute("font-size", "10.3");
        sub.textContent = node.subtitle;
        g.appendChild(sub);

        const select = () => {
          svg.querySelectorAll(".arch-svg-node").forEach((el) => el.classList.remove("is-selected"));
          g.classList.add("is-selected");
          renderInspector(node, tier);
        };
        g.addEventListener("click", select);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select();
          }
        });
        svg.appendChild(g);
      });
    });

    const wrap = document.getElementById("archSvgWrap");
    if (wrap) {
      wrap.innerHTML = "";
      wrap.appendChild(svg);
    }

    // Default selection: YOLOv8s Ship Detector
    const defaultPair = allNodes.find((x) => x.node.id === "t2-yolo") || allNodes[0];
    if (defaultPair) {
      const defEl = svg.querySelector(`[data-node-id="${defaultPair.node.id}"]`);
      if (defEl) defEl.classList.add("is-selected");
      renderInspector(defaultPair.node, defaultPair.tier);
    }
  }

  function renderInspector(node, tier) {
    const panel = document.getElementById("archInspector");
    if (!panel) return;
    const toItems = (arr) => arr.map((item) => `<li>${item}</li>`).join("");
    const techTags = node.technologies.map((t) => `<span class="tag cyan">${t}</span>`).join("");

    panel.innerHTML = `
      <div class="inspector-kicker">${tier.tierLabel}</div>
      <h3 class="inspector-title">${node.title}</h3>
      <span class="inspector-file">${node.file}</span>
      <span class="tag amber">${node.status}</span>
      <div class="inspector-group">
        <h4>Responsibility</h4>
        <p>${node.responsibility}</p>
      </div>
      <div class="inspector-group">
        <h4>Inputs</h4>
        <ul>${toItems(node.inputs)}</ul>
      </div>
      <div class="inspector-group">
        <h4>Processing</h4>
        <p>${node.processing}</p>
      </div>
      <div class="inspector-group">
        <h4>Outputs</h4>
        <ul>${toItems(node.outputs)}</ul>
      </div>
      <div class="inspector-group">
        <h4>Technologies</h4>
        <div class="tag-row">${techTags}</div>
      </div>
    `;
  }

  async function renderMermaidFlow() {
    const container = document.getElementById("mermaidDiagram");
    const fallback = document.getElementById("mermaidFallback");
    if (!container) return;

    const theme = document.documentElement.getAttribute("data-theme") === "light" ? "default" : "dark";
    if (currentMermaidTheme === theme && container.innerHTML.trim().length > 0) return;

    try {
      if (!mermaidMod) {
        mermaidMod = (await import("https://cdn.jsdelivr.net/npm/mermaid@12/dist/mermaid.esm.min.mjs")).default;
      }
      mermaidMod.initialize({
        startOnLoad: false,
        theme,
        securityLevel: "strict",
        fontFamily: "Inter, system-ui, sans-serif",
      });
      const id = `sanchay-flow-${Date.now()}`;
      const { svg } = await mermaidMod.render(id, MERMAID_DEFINITION);
      container.innerHTML = svg;
      container.hidden = false;
      if (fallback) fallback.hidden = true;
      currentMermaidTheme = theme;
    } catch (err) {
      // Graceful offline/CDN fallback — diagram stays readable!
      container.hidden = true;
      if (fallback) fallback.hidden = false;
    }
  }

  function initArchitecture() {
    buildHighLevelSvg();

    const btnHigh = document.getElementById("btnArchHigh");
    const btnFlow = document.getElementById("btnArchFlow");
    const viewHigh = document.getElementById("archViewHigh");
    const viewFlow = document.getElementById("archViewFlow");

    if (btnHigh && btnFlow && viewHigh && viewFlow) {
      btnHigh.addEventListener("click", () => {
        btnHigh.classList.add("active");
        btnHigh.setAttribute("aria-selected", "true");
        btnFlow.classList.remove("active");
        btnFlow.setAttribute("aria-selected", "false");
        viewHigh.hidden = false;
        viewFlow.hidden = true;
      });
      btnFlow.addEventListener("click", () => {
        btnFlow.classList.add("active");
        btnFlow.setAttribute("aria-selected", "true");
        btnHigh.classList.remove("active");
        btnHigh.setAttribute("aria-selected", "false");
        viewHigh.hidden = true;
        viewFlow.hidden = false;
        renderMermaidFlow();
      });
    }
  }

  window.PortfolioArchitecture = {
    init: initArchitecture,
    syncTheme: () => {
      const viewFlow = document.getElementById("archViewFlow");
      if (viewFlow && !viewFlow.hidden) {
        currentMermaidTheme = null;
        renderMermaidFlow();
      }
    },
  };
})();
