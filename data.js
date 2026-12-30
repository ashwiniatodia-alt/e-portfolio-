/* ==========================================================================
   data.js — Centralized Content & Benchmark Data Store
   Update student details, coursework, documents, and links right here
   without modifying HTML or layout code.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  student: {
    name: "Ashvini Kumar",
    rollNo: "2K24CSUN01271", // Documented in attached Sanchay project reports
    university: "Manav Rachna University, Faridabad",
    department: "Computer Science and Engineering",
    degree: "B.Tech CSE (Artificial Intelligence and Machine Learning)",
    course: "Computer Vision and Architecture",
    portfolioTitle: "Computer Vision & Architecture — Academic E-Portfolio",
    githubUsername: "ashwiniatodia-alt",
    githubProfileUrl: "https://github.com/ashwiniatodia-alt", // Example: "https://github.com/yourusername"
    courseCode: " CSH319C",
    facultyName: "Mr. Ashish Rai",
    emailPlaceholder: "ashwini.kumar@manavrachna.edu",
    copyrightYear: "2026",
    projectRepoUrl:
      "https://github.com/lavaychoudhary/Sanchay-intelligent-freight-forecasting-platform",
    projectLiveUrl:
      "https://sanchay-intelligent-freight-forecasting-platform-oguruh79eszfs.streamlit.app/",
    heroStatusBadge: "Academic E-Portfolio • B.Tech CSE (AI & ML) • 2026",
    heroHeadline: "Exploring how machines see, understand, and make decisions.",
  },

  /* 12 Proposed Learning Modules (labeled clearly as pending official syllabus) */
  learningModules: [
    {
      id: "mod-01",
      number: "01",
      title: "Digital Image Fundamentals",
      category: "imaging",
      categoryLabel: "Imaging & Filtering",
      status: "Topic Explored",
      concept:
        "Examines how continuous real-world scenes are discretized into spatial pixel grids and quantized intensity values across grayscale, RGB, and HSV color spaces, including sampling, bit depth, and resolution trade-offs.",
      application:
        "Understanding image dimensions and color channels is essential before feeding high-resolution port or satellite scenes into detectors, where resizing affects small-vessel visibility.",
      technologies: ["NumPy", "OpenCV", "RGB / Grayscale", "Spatial Resolution"],
    },
    {
      id: "mod-02",
      number: "02",
      title: "Image Acquisition and Preprocessing",
      category: "imaging",
      categoryLabel: "Imaging & Filtering",
      status: "Topic Explored",
      concept:
        "Covers how optical sensors, shore cameras, and remote-sensing satellites capture images, followed by normalization, resizing, letterbox padding, tiling, and augmentation strategies that prepare consistent model inputs.",
      application:
        "In overhead maritime analysis, preprocessing aligns variable-sized scenes from public benchmarks (such as Airbus Ship Detection tiles) to match detector input dimensions while preserving vessel aspect ratios.",
      technologies: ["OpenCV", "Letterbox Resizing", "Normalization", "Data Augmentation"],
    },
    {
      id: "mod-03",
      number: "03",
      title: "Image Enhancement and Filtering",
      category: "imaging",
      categoryLabel: "Imaging & Filtering",
      status: "Topic Explored",
      concept:
        "Studies spatial-domain and frequency-domain operations—such as Gaussian smoothing, median denoising, histogram equalization, sharpening, and edge-preserving filters—to improve visual quality and suppress sensor noise.",
      application:
        "Helps attenuate sea-surface glare, haze, and speckle noise in coastal or satellite imagery prior to contour inspection or downstream feature learning.",
      technologies: ["Spatial Kernels", "Gaussian / Median Filter", "CLAHE", "OpenCV"],
    },
    {
      id: "mod-04",
      number: "04",
      title: "Feature Extraction",
      category: "imaging",
      categoryLabel: "Imaging & Filtering",
      status: "Topic Explored",
      concept:
        "Contrasts classical handcrafted descriptors (edges via Sobel/Canny, corners, HOG, SIFT-style keypoints) with learned hierarchical feature maps produced automatically by deep convolutional backbones.",
      application:
        "Vessel hulls exhibit strong elongated geometric edges and wake patterns against darker water textures—properties captured by multi-scale backbone feature maps.",
      technologies: ["Canny / Sobel", "HOG Descriptors", "Feature Maps", "Multi-Scale Pyramids"],
    },
    {
      id: "mod-05",
      number: "05",
      title: "Image Segmentation",
      category: "vision",
      categoryLabel: "Deep Learning & Vision",
      status: "Topic Explored",
      concept:
        "Differentiates semantic segmentation (pixel-level class labels), instance segmentation (separating individual objects), and encoder-decoder architectures such as U-Net for dense spatial understanding.",
      application:
        "Literature reviewed for Sanchay includes U-Net on Copernicus Sentinel-2 imagery; segmentation masks can separate water, coastline, and tightly clustered ships, though object-level IoU and count error remain vital.",
      technologies: ["U-Net", "Semantic Masks", "Pixel Accuracy vs IoU", "Encoder-Decoder"],
    },
    {
      id: "mod-06",
      number: "06",
      title: "Object Detection",
      category: "vision",
      categoryLabel: "Deep Learning & Vision",
      status: "Topic Explored",
      concept:
        "Explores locating and classifying multiple objects simultaneously with bounding boxes, confidence scores, Non-Maximum Suppression (NMS), and single-stage versus two-stage detector paradigms.",
      application:
        "Directly applied in Sanchay using fine-tuned one-class YOLOv8s to localize anchored vessels and derive ship counts and bounding-box area ratios for congestion scoring.",
      technologies: ["YOLOv8s", "Bounding Boxes", "NMS", "Confidence Thresholding"],
    },
    {
      id: "mod-07",
      number: "07",
      title: "Convolutional Neural Networks",
      category: "vision",
      categoryLabel: "Deep Learning & Vision",
      status: "Topic Explored",
      concept:
        "Covers convolution operations, receptive fields, stride/padding, pooling, activation functions, batch normalization, residual skip connections, and backpropagation through deep visual hierarchies.",
      application:
        "Provides the foundational visual backbone mechanics behind modern object detectors and remote-sensing classification pipelines.",
      technologies: ["Convolution Layers", "Residual Connections", "Pooling", "Backpropagation"],
    },
    {
      id: "mod-08",
      number: "08",
      title: "Transfer Learning",
      category: "vision",
      categoryLabel: "Deep Learning & Vision",
      status: "Topic Explored",
      concept:
        "Investigates initializing networks with pretrained weights learned on large general-purpose datasets and fine-tuning them on domain-specific labeled imagery to accelerate convergence and reduce data requirements.",
      application:
        "Fine-tuning a pretrained YOLOv8s checkpoint on a 32,000-image Airbus Ship Detection subset enabled reaching 85.26% mAP@50 in 15 epochs on a Tesla T4 environment.",
      technologies: ["Fine-Tuning", "Pretrained Weights", "Ultralytics", "Domain Adaptation"],
    },
    {
      id: "mod-09",
      number: "09",
      title: "Model Evaluation Metrics",
      category: "vision",
      categoryLabel: "Deep Learning & Vision",
      status: "Topic Explored",
      concept:
        "Defines quantitative diagnostics across vision (IoU, Precision, Recall, mAP@50, mAP@50-95, box/class loss) and tabular regression (MAE, RMSE, R², and no-change naive baselines).",
      application:
        "Evaluating Sanchay honestly required pairing detector recall (77.99% — critical to avoid undercounting) with baseline-relative checks revealing the freight model's negative R² (-0.5446).",
      technologies: ["IoU / mAP@50", "Precision / Recall", "MAE / RMSE / R²", "Chronological Validation"],
    },
    {
      id: "mod-10",
      number: "10",
      title: "Computer Vision System Architecture",
      category: "arch",
      categoryLabel: "Architecture & Ops",
      status: "Topic Explored",
      concept:
        "Designs how raw visual sensors, inference engines, feature stores, downstream analytics/optimization modules, and user interfaces communicate through decoupled contracts and clear data boundaries.",
      application:
        "In Sanchay, Tier 2A converts overhead scenes into compact scalar signals (ship count, congestion index) consumed by Tier 2B forecasting and Tier 3 MILP optimization.",
      technologies: ["Four-Tier Pipeline", "Artifact Serialization", "Data Contracts", "Multimodal Fusion"],
    },
    {
      id: "mod-11",
      number: "11",
      title: "Modular Software Design",
      category: "arch",
      categoryLabel: "Architecture & Ops",
      status: "Topic Explored",
      concept:
        "Emphasizes separation of concerns, single-responsibility scripts, reproducible feature pipelines, serialized model artifacts, dependency pinning, and maintainable repository organization.",
      application:
        "Sanchay isolates data preprocessing (sanchay_v3_pipeline.py), inference (run_cv_on_scenes.py), training/optimization (train_and_optimize.py), and presentation (app.py).",
      technologies: ["Python Modules", "Joblib / .pt Artifacts", "requirements.txt", "Git"],
    },
    {
      id: "mod-12",
      number: "12",
      title: "Deployment and System Integration",
      category: "arch",
      categoryLabel: "Architecture & Ops",
      status: "Topic Explored",
      concept:
        "Focuses on packaging trained models into interactive browser-accessible applications, managing runtime dependencies, lightweight inference caching, static site CI/CD, and transparent error handling.",
      application:
        "Demonstrated through Streamlit Community Cloud deployment for Sanchay and GitHub Actions automated deployment for this static GitHub Pages e-portfolio.",
      technologies: ["Streamlit Cloud", "GitHub Actions", "GitHub Pages", "Static Web Hosting"],
    },
  ],

  /* Sanchay Case Study — 16 Required Sections */
  sanchaySections: [
    {
      id: "s1",
      num: "01",
      title: "Problem Statement",
      body: `<p>Bulk freight planning at major Indian ports still depends largely on manual spreadsheets and disconnected historical reports. The project addresses three operational bottlenecks framed under Smart India Hackathon 2026 (<strong>SIH26006</strong>):</p>
      <ul>
        <li><strong>Volatile Freight &amp; Demand Forecasting:</strong> Linear historical averages fail to capture sudden rate shifts or nonlinear congestion effects.</li>
        <li><strong>Suboptimal Vessel Chartering:</strong> Lack of unified matching between cargo demand, vessel classes, port maximum draft constraints, and spot vs. forward charter timing.</li>
        <li><strong>Opaque Anchorage Congestion &amp; Demurrage:</strong> Limited visibility into anchorage queues increases waiting times and avoidable demurrage penalties across eight Indian ports.</li>
      </ul>`,
    },
    {
      id: "s2",
      num: "02",
      title: "Motivation",
      body: `<p>Maritime transport carries over 80% of global trade by volume, forming the backbone of India's East Coast (<strong>Paradip, Visakhapatnam, Haldia, Krishnapatnam</strong>) and West Coast (<strong>Mundra, Kandla, Mormugao, New Mangalore</strong>) bulk logistics.</p>
      <p>Academic literature surveyed for this project revealed a clear disconnect: computer vision studies typically stop at detection accuracy (mAP) without feeding vessel counts into economic models; forecasting papers depend on costly commercial congestion indices; and scheduling models treat port waiting times as fixed constants. Sanchay explores connecting these three stages inside one transparent prototype.</p>`,
    },
    {
      id: "s3",
      num: "03",
      title: "Objectives & Primary Stakeholders",
      body: `<p>Designed around three stakeholder groups — <strong>port authorities</strong> (berth planning), <strong>shipping companies</strong> (proactive chartering), and <strong>freight forwarders</strong> (cargo-to-vessel matching) — the project pursued five core objectives:</p>
      <ol>
        <li><strong>Multi-Source Data Ingestion:</strong> Align historical port volumes, Baltic Dry Index (BDI), bunker fuel prices, and anchorage congestion records (<code>files/sanchay_v3_pipeline.py</code>).</li>
        <li><strong>Overhead Ship Detection:</strong> Apply a fine-tuned YOLOv8s detector (<code>best.pt</code>, <code>files/run_cv_on_scenes.py</code>) to count vessels and derive congestion indicators.</li>
        <li><strong>Dual-Target Forecasting:</strong> Benchmark HistGBM, LightGBM, and XGBoost (<code>train_and_optimize.py</code>) for 7-day freight log-returns and expected port delay in days.</li>
        <li><strong>Draft-Constrained MILP Optimization:</strong> Solve integer vessel-class assignments using <code>scipy.optimize.milp</code> (HiGHS) to minimize combined charter and demurrage costs.</li>
        <li><strong>Interactive Decision Dashboard:</strong> Expose forecasts, scene detection, benchmarks, and strategy comparisons through a Streamlit Cloud app (<code>app.py</code>).</li>
      </ol>`,
    },
    {
      id: "s4",
      num: "04",
      title: "Proposed Solution",
      body: `<p>Sanchay links overhead port imagery to bulk chartering decisions across eight Indian ports through a decoupled four-tier workflow. Overhead imagery passes through YOLOv8s to generate <code>ship_count</code> and bounding-box coverage metrics, complementing <code>anchorage_vessel_count</code> and <code>port_congestion_index</code> features in the tabular pipeline.</p>
      <p>Dual gradient-boosted regressors forecast <strong>expected port delay (days)</strong> and <strong>7-day freight benchmark log-returns</strong> using strict chronological evaluation. Those predictions parameterize a draft-aware MILP optimizer (HiGHS) that recommends spot versus 7-day forward voyages within physical vessel-to-port draft compatibility. All results are presented transparently inside a browser-accessible Streamlit dashboard with explicit benchmark warnings.</p>
      <p class="inline-callout"><strong>Note on Synthetic Benchmark Data:</strong> As disclosed in the A3 poster and Streamlit Model Performance screen, the numeric forecasting history uses a <em>synthetic v3 benchmark dataset</em> (15 Jan 2023 – 18 Nov 2026). This prototype validates pipeline integration and methodology rather than live real-market performance.</p>`,
    },
    {
      id: "s5",
      num: "05",
      title: "Literature Survey Summary",
      body: `<p>Prior to implementation, the team reviewed <strong>15 peer-reviewed papers (2022–2026)</strong> across four research themes: Ship Detection &amp; Tracking (8 studies), Maritime Traffic Anomaly Detection (1 study), Freight &amp; Market Rate Forecasting (3 studies), and Maritime Scheduling Optimization (3 studies). Key takeaways shaping Sanchay include prioritizing recall so anchored ships are not undercounted, accounting for AIS-"dark" vessels via vision, enforcing leakage-free chronological splits, and treating port delay as dynamic rather than fixed.</p>
      <div id="litSurveyContainer"></div>`,
    },
    {
      id: "s6",
      num: "06",
      title: "Dataset and Preprocessing",
      body: `<p>Two distinct datasets power Sanchay's visual and tabular branches:</p>
      <ul>
        <li><strong>Visual Branch (Airbus Ship Detection Subset):</strong> 32,000 overhead scenes (30,000 containing ships + 2,000 empty coastal scenes), split into <strong>25,600 training</strong> and <strong>6,400 validation</strong> images.</li>
        <li><strong>Tabular Branch (<code>Sanchay_Numeric_Dataset_v3.xlsx</code> — Synthetic Benchmark):</strong> Covers 8 Indian ports across <strong>15 Jan 2023 to 18 Nov 2026</strong>, integrating BDI, bunker fuel prices, calendar features, port logs, and congestion indicators into <code>sanchay_ml_features_v3.csv</code>.</li>
      </ul>
      <p><strong>Feature Engineering (<code>files/sanchay_v3_pipeline.py</code>):</strong> Computes 7-day forward freight log-return <em>y<sub>ret</sub>(t) = ln(P(t+7)/P(t))</em>, lagged returns, rolling averages, rate volatility, seasonal indicators, and visual congestion signals (<code>anchorage_vessel_count</code>, <code>port_congestion_index</code>).</p>
      <p class="inline-callout"><strong>Split-Date Discrepancy Disclosure:</strong> The DOCX prose states training before <code>2025-07-01</code>, whereas both the live Streamlit screenshot (Figure 4.2) and the A3 poster specify <strong>training through 2025-05-31 and evaluating from 2025-07-01</strong> — leaving a one-month June 2025 gap/embargo that prevents 7-day forward label leakage.</p>`,
    },
    {
      id: "s7",
      num: "07",
      title: "Computer Vision Implementation",
      body: `<p>A single-class <strong>YOLOv8s</strong> detector (<code>best.pt</code>) was fine-tuned in <code>CVIP_project.ipynb</code> on an <strong>NVIDIA Tesla T4 GPU</strong> for <strong>15 epochs</strong> using the Ultralytics framework. Automated scene inference (<code>files/run_cv_on_scenes.py</code>) returns <code>ship_count</code>, <code>mean_box_area</code>, <code>total_box_area</code>, and <code>mean_conf</code>, enabling estimation of anchorage density even for vessels not broadcasting AIS.</p>
      <p>Reported final Epoch 15 validation metrics: <strong>mAP@50 = 85.26%</strong> (0.85262), <strong>Precision = 84.89%</strong> (0.84885), <strong>Recall = 77.99%</strong> (0.77992), <strong>mAP@50-95 = 57.81%</strong> (0.57808), Val Box Loss = 1.01623. Metrics were still rising at epoch 15, indicating potential gains from longer training.</p>
      <p><em>Note:</em> Live satellite feed ingestion is <strong>not</strong> implemented; detection currently runs on uploaded or local static port scenes (see Section F below).</p>`,
    },
    {
      id: "s8",
      num: "08",
      title: "Machine Learning Forecasting",
      body: `<p><code>train_and_optimize.py</code> benchmarks three gradient-boosted tree architectures — <strong>HistGBM</strong>, <strong>LightGBM</strong>, and <strong>XGBoost</strong> — under two controlled feature ablations: <code>Without_CV</code> (market/calendar/port logs only) and <code>With_CV</code> (adding visual anchorage count and congestion index).</p>
      <ul>
        <li><strong>Target 1 — Expected Port Delay (<code>expected_delay_days</code>):</strong> Adding CV congestion features produced clear improvements across all three models. HistGBM MAE fell <strong>20.4%</strong> (0.56658 → 0.45074 days; R² 0.1722 → 0.4733). LightGBM achieved the lowest MAE (<strong>0.44996 days</strong>; R² 0.4775), while XGBoost achieved the highest R² (<strong>0.4783</strong>; MAE 0.45783).</li>
        <li><strong>Target 2 — 7-Day Freight Log-Return (<code>target_logret_7d</code>):</strong> Best model XGBoost With_CV reduced log-return MAE slightly (0.03551 → 0.03487; benchmark price MAE <strong>$0.6136/MT</strong>), <em>yet R² remained negative (-0.5446)</em> and lagged the <strong>$0.45/MT no-change baseline</strong>.</li>
      </ul>
      <p>Winning regressors are serialized via <code>joblib</code> to <code>models/target_logret_7d_best.joblib</code> and <code>models/expected_delay_days_best.joblib</code>.</p>`,
    },
    {
      id: "s9",
      num: "09",
      title: "System Architecture",
      body: `<p>Sanchay follows a modular four-tier pipeline separating data ingestion (Tier 1), vision &amp; ML inference (Tier 2), prescriptive MILP optimization (Tier 3), and interactive presentation (Tier 4). Artifact boundaries include <code>sanchay_ml_features_v3.csv</code>, <code>best.pt</code>, <code>.joblib</code> models, <code>milp_port_vessel_params.csv</code>, and <code>metrics_comparison.csv</code>.</p>
      <p>Explore clickable module nodes, data contracts, and the Mermaid.js artifact flow diagram directly in the <a href="#architecture" class="inline-link">Interactive System Architecture</a> section below.</p>`,
    },
    {
      id: "s10",
      num: "10",
      title: "Optimization Module",
      body: `<p>The prescriptive layer formulates integer voyage allocation <em>x<sub>p,c</sub> ∈ ℤ<sub>≥0</sub></em> across ports <em>p</em> and vessel classes <em>c</em>, solved using <code>scipy.optimize.milp</code> backed by the <strong>HiGHS</strong> solver.</p>
      <ul>
        <li><strong>Physical Draft Constraint:</strong> <code>vessel_draft_m(c) ≤ port_max_draft_m(p)</code> for any active assignment (e.g., Capesize 15.21 m fits Paradip 16.0 m; Handysize 8.71–8.74 m fits Paradip 16.0 m, Visakhapatnam 14.5 m, and Haldia 9.0 m).</li>
        <li><strong>Cargo Demand &amp; Port Capacity:</strong> Total allocated tonnage must satisfy each port's cargo demand target without exceeding berth limits.</li>
      </ul>
      <p class="inline-callout"><strong>Objective Formula Discrepancy Disclosure:</strong> The DOCX report (Section 3.5) writes <code>Σ [C_voyage + C_demurrage·D̂(p) − R_freight] · x(p,c)</code>, whereas the A3 poster writes <code>Minimize Σ (V_{p,c} + M_c·D_p) · x_{p,c}</code> (pure cost minimization without subtracting freight revenue). The poster formulation aligns with the positive total expected cost reported in the dashboard (<code>$9,010,911.24</code>).</p>`,
    },
    {
      id: "s11",
      num: "11",
      title: "Dashboard Implementation",
      body: `<p>Built in <code>app.py</code> with <strong>Streamlit (&ge;1.50)</strong> and <strong>Plotly</strong>, deployed automatically from GitHub to Streamlit Community Cloud. Key dependencies pinned in <code>requirements.txt</code> include <code>pandas</code>, <code>numpy</code>, <code>openpyxl</code>, <code>scikit-learn</code>, <code>lightgbm</code>, <code>xgboost</code>, <code>joblib</code>, <code>ultralytics</code>, <code>opencv-python-headless</code>, and <code>scipy</code>.</p>
      <p>The interface organizes workflow across five tabs documented in the report screenshots: <strong>Overview</strong> (8-port congestion map, ranking, and trend explorer), <strong>Forecasts</strong>, <strong>Chartering plan</strong> (cost breakdown, demand vs. allocation, CSV download, strategy comparison), <strong>Ship detection</strong> (live image upload against <code>best.pt</code> + epoch curve), and <strong>Model performance</strong> (ablation chart, metrics table, and synthetic-data disclaimer).</p>`,
    },
    {
      id: "s12",
      num: "12",
      title: "Testing and Evaluation",
      body: `<p>Evaluation spanned three distinct layers rather than a single aggregated score:</p>
      <ul>
        <li><strong>Vision Validation:</strong> 6,400 held-out scenes from the Airbus Ship Detection subset, tracking precision, recall, mAP@50, mAP@50-95, and validation box loss across 15 epochs, plus two separate qualitative inference checks (<code>GE_1.jpg</code> and <code>Images (1).jpg</code>).</li>
        <li><strong>Chronological Tabular Ablation:</strong> Out-of-sample testing from 2025-07-01 onward comparing <code>Without_CV</code> vs. <code>With_CV</code> across HistGBM, LightGBM, and XGBoost alongside a no-change rate baseline ($0.45/MT).</li>
        <li><strong>Optimization Verification (Two Separate Runs):</strong> An earlier standalone notebook test (<code>train_and_optimize.py</code>, objective 942,000.0, HiGHS Status 7 Optimal) and the full 4-port dashboard allocation scenario ($9,010,911.24, 11 forward voyages, 385,750 MT vs 380,000 MT demand).</li>
      </ul>`,
    },
    {
      id: "s13",
      num: "13",
      title: "Results and Discussion",
      body: `<p>Key empirical takeaways from the documented runs:</p>
      <ul>
        <li><strong>Strong Signal for Port Delays:</strong> Visual congestion features lowered HistGBM delay MAE from 0.56658 to 0.45074 days (<strong>-20.4%</strong>) and LightGBM MAE to <strong>0.44996 days</strong> (R² 0.4775). On the 18 Nov 2026 synthetic snapshot, Visakhapatnam had the most anchored vessels (23, index 0.64) while Mundra had the longest predicted delay (3.42 days).</li>
        <li><strong>Weak Predictive Signal for Freight Prices:</strong> Although XGBoost With_CV achieved the lowest model freight error (log-return MAE 0.03487; $0.6136/MT), its negative R² (-0.5446) fails to beat the $0.45/MT no-change baseline.</li>
        <li><strong>Feasible Draft-Aware Plans:</strong> Both standalone and dashboard MILP executions reached optimal status respecting port draft constraints. However, the dashboard's reported 7.0% ($682,282) saving vs. spot-only booking relies on indicative forward rate forecasts and is <strong>not guaranteed</strong> in real markets.</li>
      </ul>
      <p>Inspect interactive charts in the <a href="#results" class="inline-link">Results Dashboard</a> below.</p>`,
    },
    {
      id: "s14",
      num: "14",
      title: "Limitations",
      body: `<ul>
        <li><strong>Synthetic Numeric Dataset:</strong> The numeric history (15 Jan 2023 – 18 Nov 2026) is calibrated synthetic v3 benchmark data, demonstrating pipeline mechanics rather than real market dynamics.</li>
        <li><strong>Rate Model Below Baseline:</strong> Freight forecasting yields negative R² (-0.5446) and higher MAE ($0.6136/MT) than a simple no-change baseline ($0.45/MT); reported charter savings remain indicative scenario outcomes.</li>
        <li><strong>Detector Recall &amp; Training Horizon:</strong> YOLOv8s recall reached 77.99% (meaning ~22% of vessels can be missed), and validation curves were still rising at epoch 15.</li>
        <li><strong>Static Imagery &amp; Optical Vulnerability:</strong> Current inference relies on static uploaded scenes rather than live satellite feeds; optical imagery is sensitive to monsoon cloud cover.</li>
        <li><strong>Single Dashboard Demand Scenario:</strong> The live chartering table optimizes one cargo demand instance across four ports (Paradip, Visakhapatnam, Haldia, Mundra), not full multi-period stochastic fleet routing across all eight ports simultaneously.</li>
      </ul>`,
    },
    {
      id: "s15",
      num: "15",
      title: "Future Enhancements",
      body: `<ol>
        <li><strong>Real Port &amp; Freight Data Integration:</strong> Replace synthetic v3 history with verified historical port call logs, actual demurrage schedules, and audited market freight indices.</li>
        <li><strong>Live Satellite-AIS &amp; Sentinel-1 SAR Fallback:</strong> Pair AIS speed-over-ground shock indicators with all-weather SAR imagery to handle monsoon cloud cover.</li>
        <li><strong>Longer Detector Training &amp; Higher Recall:</strong> Train beyond 15 epochs, tune confidence thresholds, and inspect small-vessel false negatives with tile-based inference.</li>
        <li><strong>Forecasting Baseline Overhaul &amp; Explainability:</strong> Beat the no-change baseline using Hampel/VMD rolling decomposition (leakage-free) and integrate SHAP attribution plots inside the dashboard.</li>
        <li><strong>Stochastic &amp; ALNS Hybrid Optimization:</strong> Incorporate freight uncertainty bands and Adaptive Large Neighborhood Search (ALNS) for larger multi-period vessel routing problems.</li>
      </ol>`,
    },
    {
      id: "s16",
      num: "16",
      title: "References",
      body: `<p>Compiled from <code>Sanchay_Project_Report.docx</code> (17 references) and three additional foundational method references cited on <code>Sanchay_Poster_A3_Complete.pdf</code> (20 entries total).</p>
      <div id="referencesListContainer"></div>`,
    },
  ],

  /* Discrepancy Audit between DOCX, Poster, and Screenshots */
  discrepancies: [
    {
      area: "Chronological Train/Test Split Date",
      reportDocx: "Prose states: train before 2025-07-01, test from 2025-07-01 onward.",
      posterOrUi: "Poster & DOCX Fig. 4.2 screenshot state: train up to 2025-05-31, evaluate from 2025-07-01 (1-month gap).",
      resolution: "The UI screenshot and poster reflect the actual embargo gap preventing 7-day forward label leakage across the split boundary.",
    },
    {
      area: "Synthetic Benchmark Data Disclosure",
      reportDocx: "Main body text omits explicit disclosure that numeric history is synthetic (and omits the exact date window).",
      posterOrUi: "Poster and DOCX Fig. 4.2 explicitly disclose: 'synthetic v3 benchmark history, 15 Jan 2023 to 18 Nov 2026'.",
      resolution: "This portfolio displays the synthetic v3 disclosure prominently across every dataset, chart, and optimization section.",
    },
    {
      area: "Negative Freight R² & No-Change Baseline",
      reportDocx: "Table 5.1 prints R² = -0.5446, while Ch. 5.1 prose omits discussing the negative R² and does not mention the $0.45/MT baseline.",
      posterOrUi: "Poster and DOCX Fig. 4.2 state plainly that model error ($0.61/MT) exceeds the no-change baseline ($0.45/MT) and savings are unproven.",
      resolution: "Both the exact table metrics and the $0.45/MT baseline warning are highlighted directly in the interactive Results Dashboard.",
    },
    {
      area: "Vessel Classes in Optimization Results",
      reportDocx: "Table 5.4 (standalone notebook test) lists Capesize, Panamax, and Handysize with objective 942,000.0.",
      posterOrUi: "DOCX Fig. 4.4 chart legend shows Supramax & Handysize; visible plan rows & poster highlight Handysize (8.71–8.74 m) across 4 ports ($9,010,911.24).",
      resolution: "Presented as two strictly separate cards/experiments rather than merging notebook benchmark outputs with live dashboard allocations.",
    },
    {
      area: "MILP Objective Function Sign",
      reportDocx: "Section 3.5 writes Σ [C_voyage + C_demurrage·D̂(p) − R_freight] · x(p,c).",
      posterOrUi: "Poster writes Minimize Σ (V_{p,c} + M_c·D_p) · x_{p,c} (cost minimization without subtracting revenue).",
      resolution: "Disclosed explicitly; the poster's cost-only formulation matches the positive total expected cost shown in the live dashboard.",
    },
    {
      area: "Headline Delay MAE Reduction %",
      reportDocx: "Abstract & Table 5.2 highlight HistGBM's 20.4% drop (0.56658 → 0.45074 days).",
      posterOrUi: "DOCX Fig. 4.2 KPI card reads '0.45 days — 19% lower than without CV' (matching LightGBM: 0.55533 → 0.44996, ≈19.0%).",
      resolution: "Both model-specific percentages (HistGBM -20.4%, LightGBM -19.0%) are labeled by model name inside the chart and text.",
    },
    {
      area: "Separate Sample Scene Inference Counts",
      reportDocx: "Ch. 5.3 text reports sample_scenes/GE_1.jpg: 2 ships, mean conf 0.61532 (Fig. 5.1 left as upload placeholder).",
      posterOrUi: "Poster Fig. 1 & DOCX Fig. 4.3 show Images (1).jpg: 5 ships, mean conf 0.87 (boxes 0.84, 0.85, 0.87, 0.88, 0.89).",
      resolution: "Listed separately as two distinct test scenes rather than combined into one claim; no fake image stands in for pred_GE_1.jpg.",
    },
  ],

  /* 15 Literature Survey Studies (from DOCX Chapter 2) */
  literatureSurvey: [
    { study: "Ship-YOLO (Shi et al., 2025)", domain: "CV Detection", technique: "YOLOv5s + EDC/LADH + CARAFE", result: "74.1% mAP@0.5 (ShipRSImageNet), 76.6% (DOTA)", access: "Public" },
    { study: "YOLOv8-FAS (Xing et al., 2023)", domain: "CV Detection", technique: "YOLOv8n + FasterNet/CBAM + ByteTrack", result: "98.5% mAP@0.5, >60 FPS", access: "Private" },
    { study: "YOLOSeaShip (Jiang et al., 2024)", domain: "CV Detection", technique: "YOLOv7-tiny + PfAAM + Focal-EIoU", result: "0.976 mAP, 119.8 FPS", access: "Public" },
    { study: "ES-YOLO (Cao et al., 2025)", domain: "CV Detection", technique: "YOLOv7 + EACSA (Gaofen-2)", result: "0.8492 mAP, P: 0.9416, R: 0.7389", access: "Private" },
    { study: "Niranjan et al. (2024)", domain: "CV Detection", technique: "U-Net (491K params, Sentinel-2)", result: "99.50% pixel accuracy", access: "Public" },
    { study: "Sankhe & Bhosale (2024)", domain: "CV Detection", technique: "YOLOv4 on Sentinel-1 SAR (LS-SSDD)", result: "82.96% mAP", access: "Public" },
    { study: "Liu et al. (2023)", domain: "CV Detection", technique: "YOLOv7 stereo + AIS fusion", result: "97.10% AP50, <0.1s/img", access: "Mixed" },
    { study: "Zhang et al. (2026a)", domain: "CV Tracking", technique: "Two-stage detection + NCC (GaoFen-1)", result: "0.933 association accuracy", access: "Private" },
    { study: "Harun-Al-Rashid et al. (2022)", domain: "Anomaly", technique: "S-AIS + Sentinel-1/2 + YOLOv5 (Suez)", result: "Waiting queue 5 → 122 ships; SOG rule", access: "Mixed" },
    { study: "Su, Bae & Park (2025)", domain: "Forecasting", technique: "RBF NN + 8 port congestion indicators", result: "R² = 0.96 (SCFI, 14-day lead)", access: "Private" },
    { study: "Duan et al. (2025)", domain: "Forecasting", technique: "Hampel-VMD-COA-XGBoost (rolling)", result: "SCFI RMSE 36.75 → 3.33", access: "Private" },
    { study: "Kim, Kim & Choi (2025)", domain: "Forecasting", technique: "Extra Trees / CatBoost + SHAP (BDI)", result: "R² = 0.88 (Extra Trees)", access: "Public" },
    { study: "Li et al. (2022)", domain: "Optimization", technique: "Improved Double DQN (DRL coal loading)", result: "-23.1% total loading time", access: "Private" },
    { study: "Zhang et al. (2026b)", domain: "Optimization", technique: "Multi-objective MILP + ALNS (locks)", result: "-44.40% waiting time", access: "Private" },
    { study: "Cifuentes-Lobos et al. (2025)", domain: "Optimization", technique: "Continuous-time multi-vessel MILP (Gurobi)", result: "Up to 98% faster solve time", access: "Private" },
  ],

  /* Full References (17 DOCX + 3 Poster method refs) */
  references: [
    "[1] A. Harun-Al-Rashid, C.-S. Yang, and D.-W. Shin, 'Detection of maritime traffic anomalies using Satellite-AIS and multisensory satellite imageries: Application to the 2021 Suez Canal obstruction,' The Journal of Navigation, 2022.",
    "[2] A. Niranjan et al., 'A Deep Learning Approach for Ship Detection Using Satellite Imagery,' EAI Endorsed Transactions on Internet of Things, vol. 10, 2024.",
    "[3] B. Xing et al., 'A Lightweight Model for Real-Time Monitoring of Ships,' Electronics, vol. 12, no. 18, p. 3804, 2023.",
    "[4] D. Sankhe and S. Bhosale, 'Vessel Detection in Satellite Images using Deep Learning,' Engineering, Technology & Applied Science Research, vol. 14, no. 6, pp. 18357–18362, 2024.",
    "[5] X. Liu et al., 'A Deep Learning Method for Ship Detection and Traffic Monitoring in an Offshore Wind Farm Area,' Journal of Marine Science and Engineering, vol. 11, no. 7, p. 1259, 2023.",
    "[6] W. Shi, W. Zheng, and Z. Xu, 'Ship-Yolo: A Deep Learning Approach for Ship Detection in Remote Sensing Images,' Journal of Marine Science and Engineering, vol. 13, no. 4, p. 737, 2025.",
    "[7] M. Su, S.-H. Bae, and K.-s. Park, 'Port congestion and container freight rate dynamics: forecasting with an RBF neural network,' Frontiers in Marine Science, vol. 12, p. 1545471, 2025.",
    "[8] Y. Duan et al., 'A Novel Forecasting System with Data Preprocessing and Machine Learning for Containerized Freight Market,' Mathematics, vol. 13, no. 10, p. 1695, 2025.",
    "[9] X. Jiang, J. Cai, and B. Wang, 'YOLOSeaShip: a lightweight model for real-time ship detection,' European Journal of Remote Sensing, vol. 57, no. 1, p. 2307613, 2024.",
    "[10] C. Li et al., 'Intelligent Scheduling Method for Bulk Cargo Terminal Loading Process Based on Deep Reinforcement Learning,' Electronics, vol. 11, no. 9, p. 1390, 2022.",
    "[11] Y. Zhang, X. Kang, and P. Duan, 'Multi-Resolution Ship Association in Satellite Imagery,' Applied Sciences, vol. 16, no. 13, p. 6730, 2026.",
    "[12] N. Zhang et al., 'Simulation-Based Maritime Scheduling Optimization for Bidirectional Ship Flow in Multi-Chamber Lock Systems,' Journal of Marine Science and Engineering, vol. 14, no. 12, p. 1140, 2026.",
    "[13] D. Cifuentes-Lobos, L. Pradenas, and V. Parada, 'Enhanced MILP Approach for Long-Term Multi-Vessel Maritime Inventory Routing with Application to Antarctic Logistics,' Journal of Marine Science and Engineering, vol. 13, no. 2, p. 272, 2025.",
    "[14] H.-S. Kim, D.-H. Kim, and S.-Y. Choi, 'Baltic dry index forecast using financial market data: Machine learning methods and SHAP explanations,' PLOS ONE, vol. 20, no. 7, p. e0325106, 2025.",
    "[15] L. Cao et al., 'ES-YOLO: Multi-Scale Port Ship Detection Combined with Attention Mechanism in Complex Scenes,' Sensors, vol. 25, no. 24, p. 7630, 2025.",
    "[16] G. Jocher, A. Chaurasia, and J. Qiu, 'Ultralytics YOLOv8,' 2023. https://github.com/ultralytics/ultralytics",
    "[17] Q. Huangfu and J. A. J. Hall, 'Parallelizing the dual revised simplex method (HiGHS),' Mathematical Programming Computation, vol. 10, no. 1, pp. 119–142, 2018.",
    "[18] J. Redmon et al., 'You Only Look Once: Unified, Real-Time Object Detection,' CVPR, 2016. (Cited in Sanchay A3 Poster)",
    "[19] T. Chen and C. Guestrin, 'XGBoost: A Scalable Tree Boosting System,' KDD, 2016. (Cited in Sanchay A3 Poster)",
    "[20] G. Ke et al., 'LightGBM: A Highly Efficient Gradient Boosting Decision Tree,' NeurIPS, 2017. (Cited in Sanchay A3 Poster)",
  ],

  /* Exact Documented Benchmark Data for Chart.js */
  benchmarks: {
    delay: {
      labels: ["HistGBM", "LightGBM", "XGBoost"],
      maeWithoutCV: [0.56658, 0.55533, 0.55860],
      maeWithCV: [0.45074, 0.44996, 0.45783],
      rmseWithoutCV: [0.76408, 0.75079, 0.73819],
      rmseWithCV: [0.60950, 0.60701, 0.60658],
      r2WithoutCV: [0.1722, 0.2007, 0.2273],
      r2WithCV: [0.4733, 0.4775, 0.4783],
    },
    freight: {
      labels: ["HistGBM", "LightGBM", "XGBoost"],
      logRetMaeWithoutCV: [0.03860, 0.03987, 0.03551],
      logRetMaeWithCV: [0.03817, 0.04052, 0.03487],
      priceMaeWithoutCV: [0.6844, 0.7095, 0.6252],
      priceMaeWithCV: [0.6766, 0.7221, 0.6136],
      r2WithoutCV: [-0.8605, -0.9456, -0.6407],
      r2WithCV: [-0.8225, -0.9980, -0.5446],
      noChangeBaselineUsdMt: 0.45,
    },
    yoloEpochs: {
      labels: ["Epoch 1", "Epoch 5", "Epoch 10", "Epoch 15 (Final)"],
      precision: [0.69233, 0.78404, 0.81181, 0.84885],
      recall: [0.55473, 0.67174, 0.73816, 0.77992],
      map50: [0.61319, 0.75139, 0.81502, 0.85262],
      map5095: [0.35407, 0.47476, 0.53624, 0.57808],
      valBoxLoss: [1.47545, 1.22894, 1.09918, 1.01623],
    },
    portsSnapshot: {
      date: "2026-11-18",
      ports: [
        { name: "Visakhapatnam", ships: 23, index: 0.64, rateNow: 23.02, rate7d: 21.47, delay: 2.65, maxDraft: 14.5 },
        { name: "Mundra", ships: 20, index: 0.42, rateNow: 21.16, rate7d: 19.81, delay: 3.42, maxDraft: null },
        { name: "Paradip", ships: 15, index: 0.38, rateNow: 23.61, rate7d: 21.94, delay: 1.83, maxDraft: 16.0 },
        { name: "Kandla", ships: 14, index: 0.41, rateNow: 21.45, rate7d: 19.89, delay: 2.29, maxDraft: null },
        { name: "Haldia", ships: 11, index: 0.37, rateNow: 24.76, rate7d: 23.15, delay: 1.59, maxDraft: 9.0 },
        { name: "Krishnapatnam", ships: 8, index: 0.27, rateNow: 21.93, rate7d: 20.42, delay: 1.80, maxDraft: null },
        { name: "Mormugao", ships: 5, index: 0.19, rateNow: 20.56, rate7d: 19.25, delay: 1.60, maxDraft: null },
        { name: "New Mangalore", ships: 3, index: 0.13, rateNow: 20.06, rate7d: 18.71, delay: 1.21, maxDraft: null },
      ],
    },
    optimizationComparison: {
      labels: ["Spot Only", "7-Day Forward Only", "Spot & Forward (Hybrid)"],
      costsUsd: [9693192, 9010911.24, 9010911.24],
    },
  },

  /* Interactive 4-Tier Architecture Nodes */
  architectureTiers: [
    {
      tierId: "tier-1",
      tierLabel: "TIER 1 • DATA INGESTION",
      accent: "#38bdf8",
      nodes: [
        {
          id: "t1-port",
          title: "Port & Freight Logs",
          subtitle: "8 Indian ports (synthetic v3)",
          file: "Sanchay_Numeric_Dataset_v3.xlsx",
          status: "Implemented (Synthetic Benchmark)",
          inputs: ["Historical port tonnage & anchorage logs (15 Jan 2023 – 18 Nov 2026)", "Operational delay history"],
          processing: "Aligns daily observations across Paradip, Visakhapatnam, Haldia, Mundra, Kandla, Krishnapatnam, Mormugao, and New Mangalore.",
          outputs: ["Clean multi-port tabular panel indexed by date and port"],
          technologies: ["Python", "pandas", "openpyxl"],
          responsibility: "Provides the base time-series structure for downstream forecasting and evaluation.",
        },
        {
          id: "t1-bdi",
          title: "BDI & Bunker Fuel",
          subtitle: "Macro market indicators",
          file: "Sanchay_Numeric_Dataset_v3.xlsx",
          status: "Implemented (Synthetic Benchmark)",
          inputs: ["Baltic Dry Index (BDI) values", "Bunker fuel price series", "Calendar / seasonal indicators"],
          processing: "Synchronizes external cost drivers with port-level rows without forward-looking imputation.",
          outputs: ["Exogenous macroeconomic feature columns"],
          technologies: ["pandas", "NumPy"],
          responsibility: "Supplies global dry-bulk market context driving freight benchmark movements.",
        },
        {
          id: "t1-prep",
          title: "Chronological Engineering",
          subtitle: "Leakage-free feature matrix",
          file: "files/sanchay_v3_pipeline.py",
          status: "Implemented",
          inputs: ["Raw Excel logs", "Visual anchorage/congestion signals"],
          processing: "Computes 7-day forward log-return targets, lagged returns, rolling volatility, and applies a strict chronological split (train ≤ 2025-05-31; test ≥ 2025-07-01, per Poster & Fig. 4.2).",
          outputs: ["sanchay_ml_features_v3.csv (Without_CV & With_CV matrices)"],
          technologies: ["Python", "pandas", "NumPy"],
          responsibility: "Prevents future data leakage and prepares standardized ML-ready feature sets.",
        },
      ],
    },
    {
      tierId: "tier-2",
      tierLabel: "TIER 2 • COMPUTER VISION & ML",
      accent: "#a78bfa",
      nodes: [
        {
          id: "t2-yolo",
          title: "YOLOv8s Ship Detector",
          subtitle: "Airbus 32k subset • best.pt",
          file: "files/run_cv_on_scenes.py",
          status: "Implemented (Static Scene Upload)",
          inputs: ["Overhead port imagery (e.g., GE_1.jpg or user upload)", "Fine-tuned weights (best.pt, 15 epochs on Tesla T4)"],
          processing: "Runs one-class object detection returning bounding boxes and confidence scores; live satellite ingestion is future scope.",
          outputs: ["Annotated port scene (pred_*.jpg)", "ship_count, mean_box_area, total_box_area, mean_conf"],
          technologies: ["Ultralytics YOLOv8s", "OpenCV", "Python"],
          responsibility: "Converts overhead pixels into quantitative vessel detections including non-AIS vessels.",
        },
        {
          id: "t2-cong",
          title: "Congestion Signals",
          subtitle: "Vision-to-tabular bridge",
          file: "sanchay_ml_features_v3.csv",
          status: "Implemented",
          inputs: ["Detected vessel count & box area metrics", "Port capacity bounds"],
          processing: "Transforms raw anchorage counts into normalized port_congestion_index and anchorage_vessel_count features merged into With_CV training sets.",
          outputs: ["anchorage_vessel_count", "port_congestion_index"],
          technologies: ["NumPy", "pandas"],
          responsibility: "Bridges unstructured visual detections into structured economic forecasting features.",
        },
        {
          id: "t2-ml",
          title: "Dual-Target Regressors",
          subtitle: "HistGBM • LightGBM • XGBoost",
          file: "train_and_optimize.py",
          status: "Implemented (Benchmark Complete)",
          inputs: ["sanchay_ml_features_v3.csv (Without_CV vs With_CV)"],
          processing: "Trains and evaluates three gradient-boosted families on out-of-sample data ≥ 2025-07-01, exporting benchmark tables and serialized joblib regressors.",
          outputs: ["7-day freight log-return forecast (XGBoost R² = -0.5446, scenario input only)", "Expected port delay days (LightGBM MAE = 0.44996 d)", "models/*.joblib & metrics_comparison.csv"],
          technologies: ["scikit-learn", "LightGBM", "XGBoost", "joblib"],
          responsibility: "Quantifies delay pressure and indicative short-term rate trajectories with transparent ablation tracking.",
        },
      ],
    },
    {
      tierId: "tier-3",
      tierLabel: "TIER 3 • PRESCRIPTIVE OPTIMIZATION",
      accent: "#22d3ee",
      nodes: [
        {
          id: "t3-params",
          title: "Draft & Vessel Constraints",
          subtitle: "Physical compatibility rules",
          file: "milp_port_vessel_params.csv",
          status: "Implemented",
          inputs: ["port_max_draft_m(p)", "vessel_draft_m(c)", "typical_cargo_mt(c)", "charter & demurrage rates"],
          processing: "Enforces x(p,c) = 0 whenever vessel draft exceeds port max draft (e.g., Capesize 15.21m vs Paradip 16.0m; Handysize 8.71–8.74m vs Haldia 9.0m).",
          outputs: ["Feasible port-to-vessel assignment matrix & tonnage demand bounds"],
          technologies: ["CSV Parameter Store", "SciPy"],
          responsibility: "Guarantees physically valid ship-port assignments and demand satisfaction.",
        },
        {
          id: "t3-milp",
          title: "MILP Charter Optimizer",
          subtitle: "SciPy + HiGHS solver",
          file: "train_and_optimize.py / app.py",
          status: "Implemented (Deterministic)",
          inputs: ["Predicted delays D̂(p)", "7-day indicative freight forecasts", "Feasible vessel/port constraint matrix"],
          processing: "Solves integer trip counts x(p,c) ∈ ℤ≥0 using scipy.optimize.milp (HiGHS). Note: standalone notebook test (942,000.0) and dashboard 4-port scenario ($9,010,911.24) are separate runs.",
          outputs: ["Optimal voyage counts (spot vs. 7-day forward)", "Expected cost breakdown & spot-only comparison"],
          technologies: ["SciPy", "HiGHS Solver", "MILP"],
          responsibility: "Translates predictive signals into lowest expected-cost chartering recommendations.",
        },
      ],
    },
    {
      tierId: "tier-4",
      tierLabel: "TIER 4 • PRESENTATION",
      accent: "#fbbf24",
      nodes: [
        {
          id: "t4-ui",
          title: "Streamlit Cloud App",
          subtitle: "5-tab interactive platform",
          file: "app.py",
          status: "Deployed on Streamlit Cloud",
          inputs: ["Serialized .joblib models", "best.pt weights", "milp_port_vessel_params.csv", "metrics_comparison.csv"],
          processing: "Caches models, visualizes 8-port congestion rankings, accepts uploaded port imagery for YOLOv8s inference, displays ablation metrics with synthetic disclaimers, and renders charter strategy tables.",
          outputs: ["Interactive Plotly charts", "Downloadable CSV charter plan", "Annotated ship detection preview"],
          technologies: ["Streamlit ≥1.50", "Plotly", "Streamlit Community Cloud"],
          responsibility: "Delivers transparent, browser-based decision support to port authorities, shippers, and evaluators.",
        },
      ],
    },
  ],

  /* Placeholder Coursework Entries — Easy to Edit! Zero invented completed work. */
  courseworkEntries: [
    {
      id: "cw-01",
      category: "Assignments",
      title: "[Placeholder] Assignment 01 — Add Official Title",
      description:
        "Template entry reserved for future graded assignments. Update this object in assets/js/data.js with your problem statement, methodology, and findings once completed.",
      date: "YYYY-MM-DD",
      technologies: ["TBD"],
      pdfUrl: "",
      githubUrl: "",
      screenshot: "assets/images/cv-illustrative-placeholder.png",
      isPlaceholder: true,
    },
    {
      id: "cw-02",
      category: "Experiments",
      title: "[Placeholder] Practical Experiment 01 — Add Lab Topic",
      description:
        "Reserved for Computer Vision & Architecture practical experiments (e.g., filtering, segmentation, or CNN architecture analysis). No experiment is claimed until documented here.",
      date: "YYYY-MM-DD",
      technologies: ["Python", "OpenCV (TBD)"],
      pdfUrl: "",
      githubUrl: "",
      screenshot: "",
      isPlaceholder: true,
    },
    {
      id: "cw-03",
      category: "Lab Reports",
      title: "[Placeholder] Lab Report — Add Submission Title",
      description:
        "Attach signed or graded lab report PDFs by placing them inside assets/documents/ and setting pdfUrl in assets/js/data.js.",
      date: "YYYY-MM-DD",
      technologies: ["Documentation", "PDF"],
      pdfUrl: "",
      githubUrl: "",
      screenshot: "",
      isPlaceholder: true,
    },
    {
      id: "cw-04",
      category: "Presentations",
      title: "[Placeholder] Slide Deck / Viva Presentation",
      description:
        "Reserved for course seminar decks, project review slides, or architecture walkthrough presentations.",
      date: "YYYY-MM-DD",
      technologies: ["Slides", "Architecture Diagrams"],
      pdfUrl: "",
      githubUrl: "",
      screenshot: "",
      isPlaceholder: true,
    },
    {
      id: "cw-05",
      category: "Research Papers",
      title: "[Placeholder] Paper Reading Note / Literature Review",
      description:
        "Use this slot to upload structured paper critiques or your course-specific reading summaries linking to peer-reviewed CV & architecture papers.",
      date: "YYYY-MM-DD",
      technologies: ["Literature Review", "Evaluation Metrics"],
      pdfUrl: "",
      githubUrl: "",
      screenshot: "",
      isPlaceholder: true,
    },
    {
      id: "cw-06",
      category: "Reflections",
      title: "[Placeholder] Weekly / End-Semester Reflection Log",
      description:
        "Space for dated module-by-module reflections documenting implementation blockers, debugging takeaways, and syllabus milestones.",
      date: "YYYY-MM-DD",
      technologies: ["Self-Assessment"],
      pdfUrl: "",
      githubUrl: "",
      screenshot: "",
      isPlaceholder: true,
    },
  ],

  /* Categorized Skills — explicitly marked as Project Technology or Learning Interest */
  skills: [
    {
      group: "Computer Vision",
      icon: "scan-eye",
      color: "cyan",
      items: [
        { name: "YOLOv8s", badge: "Project Technology" },
        { name: "Object Detection", badge: "Project Technology" },
        { name: "Image Preprocessing", badge: "Learning Interest" },
        { name: "OpenCV (headless inference)", badge: "Project Technology" },
      ],
    },
    {
      group: "Machine Learning",
      icon: "brain-circuit",
      color: "blue",
      items: [
        { name: "Python", badge: "Project Technology" },
        { name: "HistGBM", badge: "Project Technology" },
        { name: "LightGBM", badge: "Project Technology" },
        { name: "XGBoost", badge: "Project Technology" },
      ],
    },
    {
      group: "Optimization",
      icon: "sliders-horizontal",
      color: "purple",
      items: [
        { name: "SciPy (scipy.optimize.milp)", badge: "Project Technology" },
        { name: "HiGHS Solver", badge: "Project Technology" },
        { name: "MILP Modeling", badge: "Project Technology" },
        { name: "Stochastic / ALNS Extensions", badge: "Learning Interest" },
      ],
    },
    {
      group: "Development",
      icon: "code-2",
      color: "blue",
      items: [
        { name: "HTML5 & CSS3", badge: "Project Technology" },
        { name: "JavaScript (ES6+)", badge: "Project Technology" },
        { name: "Git", badge: "Project Technology" },
        { name: "GitHub", badge: "Project Technology" },
      ],
    },
    {
      group: "Deployment",
      icon: "rocket",
      color: "cyan",
      items: [
        { name: "Streamlit", badge: "Project Technology" },
        { name: "Streamlit Community Cloud", badge: "Project Technology" },
        { name: "GitHub Pages & Actions", badge: "Project Technology" },
      ],
    },
  ],

  /* Reports & Resources */
  resources: [
    {
      id: "res-report",
      title: "Project Report (Sanchay)",
      subtitle: "Place Sanchay_Project_Report.pdf inside assets/documents/",
      actionLabel: "Download Project Report",
      icon: "file-text",
      href: "assets/documents/Sanchay_Project_Report.pdf",
      type: "local-doc",
      available: false, // Set to true once you copy the PDF into assets/documents/
      note: "Local file slot — add Sanchay_Project_Report.pdf to assets/documents/ and set available: true in data.js.",
    },
    {
      id: "res-repo",
      title: "Sanchay Team Repository",
      subtitle: "Teammate-hosted shared project repository (lavaychoudhary/Sanchay...)",
      actionLabel: "View Project Source Code",
      icon: "git-branch",
      href: "https://github.com/lavaychoudhary/Sanchay-intelligent-freight-forecasting-platform",
      type: "external",
      available: true,
      note: "Shared team repository — separate from Ashvini Kumar's personal GitHub profile.",
    },
    {
      id: "res-app",
      title: "Live Streamlit Application",
      subtitle: "Interactive 5-tab Sanchay prototype hosted on Streamlit Cloud",
      actionLabel: "Open Live App",
      icon: "external-link",
      href: "https://sanchay-intelligent-freight-forecasting-platform-oguruh79eszfs.streamlit.app/",
      type: "external",
      available: true,
      note: "Synthetic v3 benchmark demo; cold-start wake-up may take a few seconds.",
    },
    {
      id: "res-poster",
      title: "A3 Research Poster / Slides",
      subtitle: "Place Sanchay_Poster_A3_Complete.pdf inside assets/documents/",
      actionLabel: "View Presentation",
      icon: "presentation",
      href: "assets/documents/Sanchay_Poster_A3_Complete.pdf",
      type: "local-doc",
      available: false, // Set to true once you copy the PDF into assets/documents/
      note: "Local file slot — add Sanchay_Poster_A3_Complete.pdf to assets/documents/ and set available: true in data.js.",
    },
    {
      id: "res-refs",
      title: "Academic References (20)",
      subtitle: "17 report references + 3 poster method citations",
      actionLabel: "Explore References",
      icon: "book-open",
      href: "#sanchay-case-study",
      type: "anchor-ref",
      available: true,
      note: "Opens Section 16 (References) directly inside the Sanchay case study.",
    },
  ],
};
