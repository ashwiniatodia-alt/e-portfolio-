/* ==========================================================================
   charts.js — Theme-Aware Chart.js Visualizations (Exact Reported Benchmarks)
   ========================================================================== */

(function () {
  const instances = {};
  let freightMode = "price"; // 'logret' | 'price' | 'r2'
  let portMode = "ships"; // 'ships' | 'delay' | 'index' | 'rate'

  function getPalette() {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    return {
      text: light ? "#334155" : "#cbd5e1",
      muted: light ? "#64748b" : "#94a3b8",
      grid: light ? "rgba(15, 23, 42, 0.08)" : "rgba(148, 163, 184, 0.12)",
      blue: light ? "#2563eb" : "#3b82f6",
      cyan: light ? "#0891b2" : "#22d3ee",
      purple: light ? "#7c3aed" : "#a78bfa",
      slate: light ? "#94a3b8" : "#64748b",
      amber: light ? "#d97706" : "#fbbf24",
      rose: light ? "#e11d48" : "#fb7185",
      emerald: light ? "#059669" : "#34d399",
      tooltipBg: light ? "#0f172a" : "#0b152b",
    };
  }

  function destroyChart(key) {
    if (instances[key]) {
      instances[key].destroy();
      delete instances[key];
    }
  }

  function baseOptions(p, yLabel) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: "index", intersect: false },
      plugins: {
        legend: {
          labels: { color: p.text, font: { family: "Inter, sans-serif", size: 12 }, boxWidth: 12, usePointStyle: true },
        },
        tooltip: {
          backgroundColor: p.tooltipBg,
          titleColor: "#f1f5f9",
          bodyColor: "#cbd5e1",
          borderColor: "rgba(34, 211, 238, 0.35)",
          borderWidth: 1,
          padding: 10,
          cornerRadius: 8,
        },
      },
      scales: {
        x: {
          ticks: { color: p.muted, font: { size: 11.5 } },
          grid: { color: p.grid },
        },
        y: {
          title: yLabel ? { display: true, text: yLabel, color: p.muted, font: { size: 11.5 } } : { display: false },
          ticks: { color: p.muted, font: { size: 11.5 } },
          grid: { color: p.grid },
        },
      },
    };
  }

  function renderDelayChart() {
    const canvas = document.getElementById("delayMaeChart");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("delay");
    const p = getPalette();
    const d = window.PORTFOLIO_DATA.benchmarks.delay;
    const opts = baseOptions(p, "MAE (days) — lower is better");
    opts.scales.y.beginAtZero = true;
    opts.scales.y.suggestedMax = 0.65;

    instances.delay = new Chart(canvas, {
      type: "bar",
      data: {
        labels: d.labels,
        datasets: [
          { label: "Without CV Features", data: d.maeWithoutCV, backgroundColor: p.slate, borderRadius: 6 },
          { label: "With CV Features", data: d.maeWithCV, backgroundColor: p.cyan, borderRadius: 6 },
        ],
      },
      options: opts,
    });
  }

  function renderFreightChart() {
    const canvas = document.getElementById("freightChart");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("freight");
    const p = getPalette();
    const f = window.PORTFOLIO_DATA.benchmarks.freight;

    let datasets = [];
    let yLabel = "";
    let calloutText = "";

    if (freightMode === "price") {
      yLabel = "7-Day Price MAE (USD/MT) — lower is better";
      datasets = [
        { label: "Without CV", data: f.priceMaeWithoutCV, backgroundColor: p.slate, borderRadius: 6 },
        { label: "With CV", data: f.priceMaeWithCV, backgroundColor: p.blue, borderRadius: 6 },
        {
          label: "No-Change Baseline ($0.45/MT)",
          data: [0.45, 0.45, 0.45],
          type: "line",
          borderColor: p.rose,
          backgroundColor: p.rose,
          borderWidth: 2.2,
          borderDash: [6, 5],
          pointRadius: 4,
          fill: false,
        },
      ];
      calloutText =
        "<strong>Honest Benchmark Check:</strong> Best model (XGBoost With_CV) yields <strong>$0.6136/MT</strong> MAE, which is <em>worse</em> than the <strong>$0.45/MT</strong> no-change baseline. Treat rate outputs strictly as scenario inputs.";
    } else if (freightMode === "logret") {
      yLabel = "Log-Return MAE — lower is better";
      datasets = [
        { label: "Without CV", data: f.logRetMaeWithoutCV, backgroundColor: p.slate, borderRadius: 6 },
        { label: "With CV", data: f.logRetMaeWithCV, backgroundColor: p.purple, borderRadius: 6 },
      ];
      calloutText =
        "XGBoost With_CV lowered log-return MAE slightly from <strong>0.03551</strong> to <strong>0.03487</strong>, yet still exhibits negative R² (-0.5446).";
    } else {
      yLabel = "R² Score (negative = worse than mean)";
      datasets = [
        { label: "Without CV", data: f.r2WithoutCV, backgroundColor: p.slate, borderRadius: 6 },
        { label: "With CV", data: f.r2WithCV, backgroundColor: p.rose, borderRadius: 6 },
      ];
      calloutText =
        "<strong>Why Negative R² Matters:</strong> All freight models score between <strong>-0.5446</strong> (XGBoost With_CV) and <strong>-0.9980</strong> (LightGBM With_CV), meaning they do not generalize reliably to future price swings on this synthetic benchmark.";
    }

    const opts = baseOptions(p, yLabel);
    if (freightMode !== "r2") opts.scales.y.beginAtZero = true;
    const callout = document.getElementById("freightCallout");
    if (callout) callout.innerHTML = calloutText;

    instances.freight = new Chart(canvas, {
      type: "bar",
      data: { labels: f.labels, datasets },
      options: opts,
    });
  }

  function renderYoloChart() {
    const canvas = document.getElementById("yoloEpochChart");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("yolo");
    const p = getPalette();
    const y = window.PORTFOLIO_DATA.benchmarks.yoloEpochs;
    const opts = baseOptions(p, "Score (0–1 scale)");
    opts.scales.y.min = 0.2;
    opts.scales.y.max = 1.0;

    instances.yolo = new Chart(canvas, {
      type: "line",
      data: {
        labels: y.labels,
        datasets: [
          { label: "mAP@50", data: y.map50, borderColor: p.cyan, backgroundColor: p.cyan, tension: 0.28, borderWidth: 2.5 },
          { label: "Precision", data: y.precision, borderColor: p.blue, backgroundColor: p.blue, tension: 0.28, borderWidth: 2 },
          { label: "Recall", data: y.recall, borderColor: p.amber, backgroundColor: p.amber, tension: 0.28, borderWidth: 2 },
          { label: "mAP@50-95", data: y.map5095, borderColor: p.purple, backgroundColor: p.purple, tension: 0.28, borderWidth: 2, borderDash: [5, 4] },
        ],
      },
      options: opts,
    });
  }

  function renderPortsChart() {
    const canvas = document.getElementById("portsSnapshotChart");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("ports");
    const p = getPalette();
    const ports = window.PORTFOLIO_DATA.benchmarks.portsSnapshot.ports;
    const labels = ports.map((x) => x.name);

    let datasets = [];
    let xLabel = "";
    if (portMode === "ships") {
      xLabel = "Vessels at Anchorage (Total: 99)";
      datasets = [{ label: "Anchored Vessels", data: ports.map((x) => x.ships), backgroundColor: p.cyan, borderRadius: 6 }];
    } else if (portMode === "delay") {
      xLabel = "Predicted Delay (days)";
      datasets = [{ label: "Predicted Delay (d)", data: ports.map((x) => x.delay), backgroundColor: p.amber, borderRadius: 6 }];
    } else if (portMode === "index") {
      xLabel = "Port Congestion Index (0–1)";
      datasets = [{ label: "Congestion Index", data: ports.map((x) => x.index), backgroundColor: p.purple, borderRadius: 6 }];
    } else {
      xLabel = "Benchmark Freight Rate (USD/MT)";
      datasets = [
        { label: "Current Rate ($/MT)", data: ports.map((x) => x.rateNow), backgroundColor: p.blue, borderRadius: 5 },
        { label: "Indicative 7-Day Rate ($/MT)", data: ports.map((x) => x.rate7d), backgroundColor: p.cyan, borderRadius: 5 },
      ];
    }

    const opts = baseOptions(p, "");
    opts.indexAxis = "y";
    opts.scales = {
      x: {
        beginAtZero: portMode !== "rate",
        suggestedMin: portMode === "rate" ? 16 : undefined,
        title: { display: true, text: xLabel, color: p.muted, font: { size: 11.5 } },
        ticks: { color: p.muted, font: { size: 11 } },
        grid: { color: p.grid },
      },
      y: {
        ticks: { color: p.text, font: { size: 11.5 } },
        grid: { display: false },
      },
    };

    instances.ports = new Chart(canvas, {
      type: "bar",
      data: { labels, datasets },
      options: opts,
    });
  }

  function renderOptimizationChart() {
    const canvas = document.getElementById("optimizationChart");
    if (!canvas || typeof Chart === "undefined") return;
    destroyChart("opt");
    const p = getPalette();
    const o = window.PORTFOLIO_DATA.benchmarks.optimizationComparison;
    const opts = baseOptions(p, "Total Expected Cost (USD)");
    opts.scales.y.beginAtZero = false;
    opts.scales.y.suggestedMin = 8500000;
    opts.scales.y.suggestedMax = 9900000;
    opts.plugins.legend.display = false;
    opts.scales.y.ticks.callback = (v) => `$${(v / 1e6).toFixed(2)}M`;
    opts.plugins.tooltip.callbacks = {
      label: (ctx) => ` $${Number(ctx.raw).toLocaleString("en-US", { maximumFractionDigits: 2 })}`,
    };

    instances.opt = new Chart(canvas, {
      type: "bar",
      data: {
        labels: o.labels,
        datasets: [
          {
            label: "Expected Cost (USD)",
            data: o.costsUsd,
            backgroundColor: [p.slate, p.cyan, p.blue],
            borderRadius: 6,
            maxBarThickness: 72,
          },
        ],
      },
      options: opts,
    });
  }

  function renderAll() {
    renderDelayChart();
    renderFreightChart();
    renderYoloChart();
    renderPortsChart();
    renderOptimizationChart();
  }

  function bindControls() {
    document.querySelectorAll("[data-freight-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-freight-mode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        freightMode = btn.getAttribute("data-freight-mode");
        renderFreightChart();
      });
    });

    document.querySelectorAll("[data-port-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-port-mode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        portMode = btn.getAttribute("data-port-mode");
        renderPortsChart();
      });
    });
  }

  window.PortfolioCharts = {
    init: () => {
      bindControls();
      renderAll();
    },
    syncTheme: () => renderAll(),
  };
})();
