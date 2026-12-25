# ML Simulations — Feature Roadmap & Zero-Cost Specification

> **Repo baseline audited:** `ml_simulation` (`39d1f71` on `origin/main`) — Next.js 16.3.8, React 19.2.3, TypeScript, Tailwind CSS 4, `ui-sdk` / shadcn/ui, Framer Motion, Lenis, KaTeX, PrismLight, Kit newsletter, Vercel Analytics/Speed Insights, `llms.txt` + markdown negotiation (`lib/agent-markdown.ts`).
> **Current catalog:** **14 simulations** · **14 articles** (incl. `pipeline` & `least-squares`) · **9 cheatsheets** · **12 resource curriculum phases** · **37 models/subtypes in `/model-comparison`** · **14 article MP3s (26 MB) + 12 resource MP3s (1.4 MB) = 27.4 MB audio in `public/`**.
> **Target budget:** **$0/month** recurring infrastructure cost (client-side compute + static-first architecture + free-tier services only).

---

## Executive Summary

`ML Simulations` already has a rare combination that even major visual labs lack: **hands-on Canvas/3D simulations + conversational articles + Kokoro neural audio with VTT captions + step-by-step quizzes with sound/confetti + sklearn cheatsheets + zero signup**.

Most direct competitors excel in **one** slice:
- **TensorFlow Playground** owns neural nets (but no articles, audio, quizzes, or classical ML).
- **MLU-Explain** owns scrollytelling polish + evaluation metrics (ROC/AUC, Bias-Variance, CV, Double Descent, Random Forest, RL) — but no audio, cheatsheets, quizzes, or editable playgrounds.
- **Seeing Theory** owns probability & statistics — not ML workflows.
- **CNN / Transformer Explainer** own deep learning & LLMs — not beginner classical ML.
- **Brilliant / DataCamp / DeepLearning.AI** charge **$240–$399/yr** for structured paths, streaks, and practice.

**Strategic Wedge for ML Simulations:** Become the **#1 completely free, local-first, interactive ML curriculum** — filling the exact missing algorithms already stubbed in the repo (`clustering`, `testing`, `tuning`, `cleaning`), adding **shareable interactive states + side-by-side comparisons + local-first learning paths + modern AI explainers**, and keeping **$0/month** running cost all the way past 100k+ monthly visitors.

---

## Phase 0 — Immediate Repo Fixes & High-Leverage Quick Wins

All items below were verified directly against `39d1f71`. Every item costs **$0** and takes **< 1 day**.

*(Already shipped upstream between `c9c5f56` and `39d1f71`: `least-squares` is now listed on `/learn`, `pipeline` article/cheatsheet/audio added, `lib/content.ts` barrel + `content-browser.tsx` unified listing browser, `/resources` 12-phase curriculum with progress tracking & search, `/model-comparison` spec-sheet comparator for 37 models, `lib/sim-theme.ts` token starter, `llms.txt` + markdown negotiation, and unused `plotly-lift.tsx`/`sim-canvas.tsx` removed.)*

| ID | Fix / Quick Win | Verified Repo Location | Effort | Cost |
|----|-----------------|------------------------|--------|------|
| **QW-1** | **Update stale homepage stats** — still hardcoded to `10+` / `10+` instead of `14` sims, `14` articles, `9` cheatsheets, `12` curriculum phases, `37` compared models (derive dynamically from `lib/content.ts`!) | [components/hero/StatsSection.tsx](../components/hero/StatsSection.tsx) | 30 min | $0 |
| **QW-2** | **Complete the 5 missing cheatsheets** — add `least-squares`, `kernel-trick`, `what-is-ml`, `first-project`, `good-vs-bad-models` for 100% article coverage (9/14 today) | [lib/cheatsheets.ts](../lib/cheatsheets.ts) | 2–3 hrs | $0 |
| **QW-3** | **Dark-mode canvas theming via `lib/sim-theme.ts`** — `SIM_COLORS` already exists with light values (`#ffffff`); wire it to theme tokens and migrate the 4 sims still hardcoding `ctx.fillStyle = "#ffffff"` (`DecisionTree`, `LogisticTrainingSim`, `NaiveBayesGaussian`, `SVRVisualizer`) | [lib/sim-theme.ts](../lib/sim-theme.ts) + `components/simulations/*.tsx` | 2–3 hrs | $0 |
| **QW-4** | **Deduplicate listing arrays via `lib/content.ts`** — `app/learn/page.tsx` and `app/simulations/page.tsx` still keep local arrays alongside `lib/metadata.ts` | [lib/content.ts](../lib/content.ts), [app/learn/page.tsx](../app/learn/page.tsx), [app/simulations/page.tsx](../app/simulations/page.tsx) | 2–3 hrs | $0 |
| **QW-5** | **Keep `README.md` & `llms.txt` in sync automatically** — add a small script check alongside `scripts/verify-agent-readiness.mjs` so counts never drift | [README.md](../README.md), [public/llms.txt](../public/llms.txt) | 1–2 hrs | $0 |

---

## Feature Catalog Overview (Prioritized Matrix)

Scores use a 1–5 scale for **Learner Impact**, **Competitive Differentiation**, and **Effort** (1 = trivial, 5 = major multi-week build). Every single feature below runs at **$0/month**.

| # | Feature | Pillar | Priority | Impact | Diff | Effort | Infra Cost | Competitor Benchmark |
|---|---------|--------|----------|--------|------|--------|------------|----------------------|
| **F01** | Interactive Evaluation & Metrics Lab (ROC/AUC, PR, Confusion Matrix) | Core ML | **P0** | 5 | 4 | 2 | $0 | MLU-Explain |
| **F02** | K-Means & Unsupervised Clustering Lab (+ Elbow & Voronoi) | Core ML | **P0** | 5 | 3 | 2 | $0 | Naftali Harris, InfraOne |
| **F03** | Random Forest & Gradient Boosting Playground (reuses `lib/cart.ts`) | Core ML | **P0** | 5 | 4 | 3 | $0 | Alex Rogozhnikov, MLU-Explain |
| **F04** | Shareable Simulation URL State & Snapshot Export (PNG/SVG/JSON) | Interactive UX | **P0** | 5 | 4 | 2 | $0 | TensorFlow Playground |
| **F05** | Side-by-Side Model Arena ("Compare 2 Algorithms Live") | Interactive UX | **P0** | 5 | 5 | 3 | $0 | Unique wedge vs single-algo sites |
| **F06** | Structured Learning Paths & Local-First Progress Tracker | Learning | **P0** | 5 | 4 | 2 | $0 | Brilliant.org ($240/yr), DataCamp |
| **F07** | Bias-Variance & Cross-Validation Scrollytelling Lab | Core ML | **P1** | 5 | 4 | 3 | $0 | MLU-Explain, R2D3 |
| **F08** | PCA & Feature Scaling / Data Cleaning Sandbox | Core ML | **P1** | 4 | 4 | 2 | $0 | Setosa.io, Embedding Projector |
| **F09** | "Fix the Broken Model" Challenge / Debug Scenarios | Learning | **P1** | 5 | 5 | 3 | $0 | Brilliant.org active puzzles |
| **F10** | Live Dataset Draw/Upload (Paint Points + Local CSV Import) | Interactive UX | **P1** | 4 | 4 | 2 | $0 | TensorFlow Playground, Analytics Lane |
| **F11** | Mini Neural Network & Backprop Playground (Canvas + TS) | Core ML | **P1** | 5 | 3 | 4 | $0 | TensorFlow Playground |
| **F12** | Interactive Code Sync ("Export Your Sim Settings to sklearn") | Ecosystem | **P1** | 5 | 5 | 2 | $0 | DeepLearning.AI bridge (no server) |
| **F13** | Offline PWA + Pre-cached Articles, Sims & Audio | Performance | **P1** | 4 | 4 | 2 | $0 | Beats web-only competitors |
| **F14** | Unified Static Full-Text Search (Pagefind + ⌘K Command Palette) | Ecosystem | **P2** | 4 | 3 | 2 | $0 | Docs-grade UX |
| **F15** | Tiny Attention / Tokenizer / Embeddings Explainer (Transformers.js) | Modern AI | **P2** | 5 | 4 | 4 | $0 | Transformer Explainer, Jay Alammar |
| **F16** | Classroom / Embed Mode (`<iframe>` + Teacher Slide Presets) | Ecosystem | **P2** | 4 | 5 | 2 | $0 | Seeing Theory, university use |
| **F17** | Zero-Cost Community Comments (Giscus) & Issue-Driven Feedback | Ecosystem | **P2** | 3 | 3 | 1 | $0 | Distill/blogs (no ads/tracking) |
| **F18** | Zero-Cost Audio Offload & Static Hosting Strategy (R2 + CF Pages) | Infra | **P2** | 4 | 2 | 2 | $0 | Avoids Vercel 100GB pause cliff |
| **F19** | Optional In-Browser Python Runner (Pyodide — Lazy Loaded) | Ecosystem | **P3** | 4 | 4 | 4 | $0 | DataCamp / Colab lite |
| **F20** | Interactive Glossary & Hover Math Tooltips (`?` Formula Peek) | Learning | **P2** | 4 | 4 | 2 | $0 | Seeing Theory / Distill |

---

## Detailed Feature Specifications

### Pillar 1 — Core ML Curriculum Gaps (Matches Stubbed Repo Categories!)

Notice that [components/listings/article-browser.tsx](../components/listings/article-browser.tsx) and [components/listings/simulation-browser.tsx](../components/listings/simulation-browser.tsx) **already define empty category slots** for:
- `clustering` ("Clustering")
- `testing` ("Testing")
- `tuning` ("Fine Tuning HyperParameters")
- `cleaning` ("Cleaning Datas")

#### F01 — Interactive Evaluation & Metrics Lab (`testing` category)
- **Why:** #1 missing foundational topic in ML Simulations and the centerpiece of **MLU-Explain's** popularity. Students constantly confuse accuracy vs precision/recall on imbalanced data (already referenced in your `logistic-regression` and `first-project` quizzes!).
- **What to build:**
  - Route: `/simulations/roc-pr-metrics` + `/learn/evaluation-metrics` + `/cheatsheets/evaluation-metrics`.
  - Pure TypeScript simulation (`lib/ml/metrics.ts`): adjustable class imbalance slider (1% fraud to 50/50), two overlapping score distributions (draggable mean/spread), and a live **decision threshold** slider.
  - Synchronized 4-panel view: (1) Overlapping probability curves + vertical threshold line, (2) Live **Confusion Matrix** (TP/FP/TN/FN with hover definitions), (3) **ROC Curve + AUC** tracking the moving dot, (4) **Precision-Recall Curve** showing why PR exposes imbalance when ROC lies.
  - Preset scenarios: *"Spam Filter"*, *"Cancer Screening (prefer recall)"*, *"Fraud Detection (1% positive)"*.
- **Zero-cost stack:** Pure TypeScript + HTML5 Canvas (`useResponsiveCanvas`). **0 KB** new dependencies.
- **Estimated effort:** 2–3 days.
- **Success metric:** Higher article→sim click-through from `logistic-regression` and `first-project`.

#### F02 — K-Means & Unsupervised Clustering Lab (`clustering` category)
- **Why:** Unlocks the stubbed `clustering` category and brings unsupervised learning into the platform. Directly matches Naftali Harris's iconic K-Means visualizer and InfraOne's simulator.
- **What to build:**
  - Route: `/simulations/k-means` + `/learn/k-means-clustering` + `/cheatsheets/k-means`.
  - Features:
    - Click to add points or pick datasets (`blobs`, `moons`, `rings`, `anisotropic`, `outliers`).
    - Step-by-step playback: *Assign Points* → *Move Centroids* → *Repeat*, plus Play/Pause and Reset.
    - Toggle **Random init vs K-Means++** to visibly demonstrate poor local optima!
    - Live **Voronoi decision region** shading + **Inertia / Elbow Plot** (`k = 1..8`) computed in-browser.
    - Bonus tab: **DBSCAN** toggle (`eps`, `minPts`) to prove why density beats centroids on moons/rings (mirrors your *"failure cases matter as much as successes"* principle on `/about`!).
- **Zero-cost stack:** Pure TS (`lib/ml/clustering.ts`) + HTML5 Canvas. Reuse existing `Segmented` control pattern from `DecisionTree.tsx`.
- **Estimated effort:** 3–4 days.

#### F03 — Random Forest & Gradient Boosting Playground (Reuses `lib/cart.ts`!)
- **Why:** Your repo **already has a clean, dependency-free CART Decision Tree engine** in [lib/cart.ts](../lib/cart.ts)! Turning that single tree into an **ensemble** gives massive educational leverage for minimal code. Matches **Alex Rogozhnikov's Gradient Boosting Playground** and **MLU-Explain's Random Forest**.
- **What to build:**
  - Route: `/simulations/ensemble-trees` (or separate `/simulations/random-forest` and `/simulations/gradient-boosting`) + matching articles & cheatsheets.
  - **Random Forest mode:** Bootstrap sampling toggle, `n_estimators` (1–30), `max_depth`, `max_features`, plus mini-grid showing individual weak trees voting into one smooth ensemble boundary and **Out-of-Bag (OOB) error**.
  - **Gradient Boosting mode:** Residual regression/log-odds rounds — watch tree #1 fit gross shape, tree #2 fix residuals, tree #3 refine edges; tune `learning_rate` (shrinkage) to see overfitting vs steady descent.
  - Train vs Test accuracy chart (like `DecisionTree.tsx` already tracks!) proving variance reduction vs single tree.
- **Zero-cost stack:** Extend `lib/cart.ts` (rename or alias `lib/ml/cart.ts` later). No libraries needed. Note: cap points (~120) and `n_estimators` (~30) or move training to a **Web Worker** if >16ms frame time.
- **Estimated effort:** 4–6 days.

#### F07 — Bias-Variance, Overfitting & Cross-Validation Scrollytelling Lab (`tuning` / `testing`)
- **Why:** Directly pairs with the existing `good-vs-bad-models` beginner article (*"Your Model Is Cheating"*) and competes head-to-head with **MLU-Explain's** *Bias-Variance* and *Cross-Validation* essays.
- **What to build:**
  - Interactive **K-Fold Cross-Validation** visualizer: animate folds sliding across shuffled vs unshuffled (time-series!) data, showing **data leakage** when a scaler is fit before splitting (directly illustrates the `first-project` quiz!).
  - **Bias-Variance dartboard + multi-sample curve overlay**: resample 20 training sets from the same noisy ground truth to literally *see* high variance (curves spraying wildly) vs high bias (all curves consistently missing).
  - **Learning curves** (Error vs Training Size) + **Grid/Random Search** heatmap (`tuning` category) comparing why random search outperforms grid search when one hyperparameter matters more!
- **Zero-cost stack:** Pure TS + Framer Motion (already installed) + Canvas.
- **Estimated effort:** 4–5 days.

#### F08 — PCA & Feature Scaling / Data Cleaning Sandbox (`cleaning` category)
- **Why:** Fills the stubbed `cleaning` category and matches **Setosa.io's PCA Explained Visually**. Connects directly to existing warnings in `knn`, `svr`, `gradient-descent`, and `logistic-regression` (*"Scale or distances lie"*).
- **What to build:**
  - **Part A — Feature Scaling Lab:** Drag feature X's unit (e.g., meters → millimeters) and watch unscaled KNN distances, gradient descent ellipses, and RBF kernels break in real time; flip `StandardScaler` / `MinMaxScaler` / `RobustScaler` to watch contours snap back to circles!
  - **Part B — Interactive PCA:** Drag points in 2D (or rotate a 3D cloud) and watch orthogonal **PC1/PC2 vectors**, projection drop-lines, and **% explained variance** update live. Show how projecting drops noise vs loses class separation when variance ≠ signal.
  - **Part C — Missing Data & Outliers:** Toggle `Mean`, `Median`, `Drop`, and add outliers to see OLS/mean collapse vs median/Huber resilience.
- **Zero-cost stack:** Pure TS 2×2/3×3 covariance + Jacobi eigen decomposition (~50 lines of TS, 0 KB deps).
- **Estimated effort:** 3–4 days.

#### F11 — Mini Neural Network & Backprop Playground (Classic TensorFlow Playground Competitor)
- **Why:** Every learner eventually asks *"Where are neural networks?"* (your `what-is-ml` article mentions deep learning, and `layout.tsx` SEO keywords already list `"neural networks"` and `"deep learning"`!).
- **What to build:**
  - Route: `/simulations/neural-network` + `/learn/neural-networks`.
  - Pure TS tiny MLP (`forward` + `backprop` + `SGD`/`Adam`, max 4 layers × 6 neurons — runs at 60fps on any phone!).
  - Toggle activation (`ReLU`, `Tanh`, `Sigmoid`, `Linear`), `L1`/`L2` regularization, learning rate, datasets (`XOR`, `circle`, `spiral`, `moons`).
  - Differentiator vs TensorFlow Playground: **"X-Ray Mode"** — click any single neuron to see its exact linear decision line, activation curve, incoming weight math, and **live gradient flow thickness** (visually revealing vanishing gradients!).
- **Zero-cost stack:** Pure TS + HTML5 Canvas (0 KB WebGL/TF.js overhead!).
- **Estimated effort:** 6–8 days.

#### F15 — Tiny Attention, Tokenizer & Embeddings Explainer (Modern AI Bridge)
- **Why:** Bridges classical ML to the modern LLM era like **Transformer Explainer**, **Jay Alammar**, and **Google Embedding Projector** — huge organic search & social share potential.
- **What to build:**
  - **Phase 1 (Zero-download, pure TS):** Interactive **BPE Tokenizer visualizer** + **Single-Head Self-Attention matrix** (pre-computed sample sentences + editable Q/K/V/temperature sliders so learners see softmax attention weights sharpen/flatten instantly!).
  - **Phase 2 (Optional lazy-load):** Load a tiny quantized embedding model (`all-MiniLM-L6-v2` ~23 MB via **Transformers.js + ONNX Runtime Web**) **only when the user clicks "Run Live Embeddings"** — cached in browser Cache API, never bloating normal page loads! Let users type 10 words and see live 2D cosine-similarity clustering.
- **Zero-cost stack:** Phase 1 is 0 KB pure TS. Phase 2 loads from Hugging Face CDN / R2 only on explicit opt-in, executes on user's WebGPU/Wasm.
- **Estimated effort:** Phase 1: 3–4 days. Phase 2: 4–5 days.

---

### Pillar 2 — Next-Gen Interactive UX (Your Biggest Differentiators!)

#### F04 — Shareable Simulation URL State & Snapshot Export
- **Why:** Right now, tweaking a simulation's sliders/points is ephemeral — teachers can't link students to *"open Decision Tree with moons + depth=8 + noise=1.5"*, and students can't save/share their discovery on X/LinkedIn/Discord.
- **What to build:**
  - Create a small reusable hook: `lib/hooks/use-sim-state.ts` that serializes `{ dataset, seed, params, customPoints }` into compact URL query params (or base64 hash) using `history.replaceState` (no Next.js rerender thrash!).
  - Add **"Copy Experiment Link"** button in [components/simulations/sim-header.tsx](../components/simulations/sim-header.tsx) (extending `ArticleShare`) + **"Download PNG"** button (`canvas.toDataURL("image/png")` with subtle watermark + title + parameter legend!).
  - Optional **"Reset to Defaults"** & **"Embed Code"** modal (connects to F16).
- **Zero-cost stack:** Native browser `URLSearchParams` + `Canvas.toDataURL()`. **0 KB** backend.
- **Estimated effort:** 2–3 days to add helper + roll out across all 14 sims.

#### F05 — Live Interactive Model Arena ("Compare 2 Decision Boundaries Live")
- **Why:** **Massive competitive differentiator!** You already shipped `/model-comparison` for static spec-sheet comparisons (37 models/subtypes). Adding a **live interactive canvas arena** lets learners draw **one** dataset and watch **two algorithms race side by side** on identical train/test points — turning `/model-comparison` from a reading reference into a live lab!
- **What to build:**
  - Route: `/simulations/arena`.
  - Shared dataset canvas (choose `moons`, `blobs`, `xor`, `spiral`, `diagonal`, or **click to paint points**) + noise slider + train/test split seed.
  - Pick Model A (left) vs Model B (right) from your **pure TS engines**: Logistic Regression vs KNN vs Decision Tree vs Gaussian Naive Bayes vs (later) SVM / Random Forest / Tiny MLP.
  - Live comparison scoreboard: Train Acc, Test Acc, Overfit Gap (`Train − Test`), Decision Boundary complexity, Predict speed indicator, and a *"Who Won & Why?"* auto-generated takeaway sentence.
- **Zero-cost stack:** Reuse pure TS engines extracted from existing sims + `lib/cart.ts`.
- **Estimated effort:** 4–5 days (after extracting pure math helpers from existing sim components).

#### F10 — Paint Your Own Data & Local CSV Import
- **Why:** Passive presets build partial intuition; letting learners **try to break the algorithm** with their own clicks or real CSV (e.g., `iris.csv`, homework dataset) creates unforgettable "aha" moments.
- **What to build:**
  - Reusable toolbar component (`components/simulations/dataset-toolbar.tsx`): Click/drag paintbrush to add Class 0 / Class 1 / Regression points, Eraser, Drag outlier, Undo/Clear.
  - **"Drop CSV"** button: parses local `.csv` in-browser (no upload to any server — privacy badge: *"Your CSV never leaves your browser"*), lets user pick 2 numeric columns + target column, auto-scales to canvas range.
- **Zero-cost stack:** Lightweight custom CSV parser (~40 lines, handles quoted fields) or `papaparse` (~7 KB gzipped). Runs 100% locally.
- **Estimated effort:** 2–3 days.

#### F12 — Live "Export to Python / sklearn" Code Generator
- **Why:** Bridges the gap between *visual intuition* and **real engineering** (your core promise alongside `first-project` and `/cheatsheets`), without paying for cloud Jupyter servers like DataCamp/DeepLearning.AI!
- **What to build:**
  - Collapsible drawer / modal on every simulation: **"View Python Code for These Settings"**.
  - As the learner drags `max_depth=5`, `min_samples_leaf=4`, `kernel="rbf"`, `C=10`, `epsilon=0.2`, `n_neighbors=7`, the Python snippet dynamically reflects their exact parameters + dataset generator + matplotlib plot code.
  - One-click **Copy**, **Download `.py`**, and **Download `.ipynb`** (a JSON file generated client-side as a `Blob` — zero backend!).
  - Bonus: **"Open in Google Colab"** button? (Only static gist/template link works without backend, so keep `.ipynb` download as primary $0 guaranteed path.)
- **Zero-cost stack:** Pure TypeScript template builder + `Blob` download + existing `CodeBlock` component!
- **Estimated effort:** 2–3 days.

---

### Pillar 3 — Guided Learning, Mastery & Gamification (Brilliant.org Experience for $0!)

#### F06 — Interactive Simulation Paths & Cross-Site Progress Sync
- **Why:** `/resources` already ships a 12-phase curriculum with `resource-progress.tsx` & `lesson-progress.tsx`! Extend that exact local-first pattern across `/learn` articles, `/simulations`, and quizzes so learners see one unified progress bar + portable **JSON Export/Import backup** across devices (still $0, zero account or DB!).
- **What to build:**
  - Route: `/paths` + compact "Continue learning" strip on the homepage.
  - 4 curated tracks using existing + new content:
    1. **Absolute Beginner Track** (5 steps): `what-is-ml` → `good-vs-bad-models` → `linear-regression` → `logistic-regression` → `first-project`
    2. **Regression Mastery** (5 steps)
    3. **Classification & Ensembles** (6 steps)
    4. **Evaluation, Tuning & Real Data** (5 steps — unlocked as F01/F07/F08 ship)
  - Track completion (`visited`, `sim explored`, `quiz passed`) in `localStorage` under a **separate opt-in toggle** (*"Remember my learning progress on this device"*).
  - **Privacy alignment:** Update [app/about/page.tsx](../app/about/page.tsx) `#privacy` so the existing 30-min quiz expiry stays transparent, while optional progress tracking is explicitly user-controlled + includes **Export/Import JSON backup** and **Clear All Data** buttons (syncs across devices with zero account or DB!).
- **Zero-cost stack:** Pure React + `localStorage` + JSON export/import.
- **Estimated effort:** 2–3 days.

#### F09 — "Fix the Broken Model" Interactive Challenge Mode
- **Why:** Active problem-solving beats passive slider fiddling! Right now quizzes are multiple-choice text only. Turn your simulations into **micro-puzzles** (just like Brilliant.org!).
- **What to build:**
  - Add a **Challenge Card** tab or route `/challenges` with 10–15 bite-sized goal-driven missions:
    - *"Stop this Decision Tree from overfitting! Get Test Accuracy ≥ 85% with Train−Test gap < 8%."*
    - *"Tune Gradient Descent Learning Rate so loss hits < 0.05 in ≤ 12 steps (no exploding!)."*
    - *"Catch 90% of fraud cases on the ROC/PR lab while keeping False Positives below 15%."*
    - *"Pick the right kernel & C so SVR fits the sine wave without chasing the 2 outliers."*
  - Instant win detection triggers the **existing** `celebratePass()` confetti + `playWin()` sound from [lib/fun/celebrate.ts](../lib/fun/celebrate.ts) and [lib/fun/sound.ts](../lib/fun/sound.ts)!
- **Zero-cost stack:** Pure client-side assertions over existing sim state + existing sound/confetti helpers!
- **Estimated effort:** 3–4 days.

#### F20 — Interactive Glossary, Hover Formula Peeks & Scrollytelling Article Blocks
- **Why:** Makes articles feel like **Distill.pub** / **Seeing Theory** — beginners shouldn't lose their reading flow when they hit terms like *Gini impurity*, *homoscedasticity*, *L2 penalty*, or *softmax*.
- **What to build:**
  - Reusable `<Term id="regularization">` component backed by `lib/glossary.ts` (using existing `@radix-ui/react-tooltip`!). Shows a crisp 2-line plain-English definition, tiny KaTeX formula, and link to its simulation/cheatsheet.
  - **Dedicated `/glossary` page** (great long-tail SEO for ML terms — zero backend!).
  - **Inline Mini-Widgets** (`<MiniSim>`): lightweight embeddable sliders directly inside articles (e.g., drag `sigmoid` slope right inside `LogisticRegressionArticle` without leaving the article).
- **Zero-cost stack:** Already-installed Radix Tooltip + KaTeX + existing article component system.
- **Estimated effort:** 2–3 days.

---

### Pillar 4 — Ecosystem, Community & Offline Excellence

#### F13 — True Offline PWA (Turns `OfflineBanner` into a Real Superpower!)
- **Why:** You already have [components/layout/offline-banner.tsx](../components/layout/offline-banner.tsx), yet there is **no `manifest.ts` or service worker**. Students on commutes, spotty campus Wi-Fi, or low-bandwidth regions benefit massively from installable offline learning.
- **What to build:**
  - Add `app/manifest.ts` (Next.js App Router native metadata route) with icons, `display: "standalone"`, theme colors matching light/dark.
  - Add a minimal, safe service worker (e.g. `@serwist/next` or hand-rolled ~60-line SW) caching app shell, CSS/JS, articles, cheatsheets, and 2D sims; **opt-in button** *"Save audio offline (~2 MB)"* per article using Cache API so you don't surprise mobile users with 27.4 MB downloads!
  - Update `OfflineBanner` copy to *"Offline mode — articles, sims, and saved audio still work."*
  - *Note:* Also bundle or fallback Plotly locally (or migrate 3D sims to lightweight Canvas 3D projection) so 3D sims work offline too!
- **Zero-cost stack:** Native browser Service Worker + Cache API. **$0**.
- **Estimated effort:** 2–3 days.

#### F14 — Unified Static Full-Text Search (Pagefind + Global `⌘K` Command Palette)
- **Why:** Right now search only filters titles/descriptions/badges on `/learn` and `/simulations` separately. A learner pressing `⌘K` anywhere on the site should search across **all articles (body text + headings!), simulations, cheatsheets, quiz questions, and glossary terms**.
- **What to build:**
  - **Option A (Zero extra tooling):** Build-time JSON index (`scripts/build-search-index.mjs`) + fuzzy search in client modal (`⌘K` from Navbar). Total index for ~30–100 pages is < 30 KB gzipped!
  - **Option B (Scales to 1,000+ pages):** **Pagefind** (`npx pagefind --site out`) — static chunked WASM search, zero server, tiny per-query download.
  - Add keyboard navigation (`↑/↓/Enter`) and quick actions (*"Toggle Dark Mode"*, *"Jump to Random Simulation"*, *"View Learning Paths"*).
- **Zero-cost stack:** Build-time static JSON or Pagefind (MIT, free).
- **Estimated effort:** 1–2 days.

#### F16 — Classroom & Blog Embed Mode (`/embed/[slug]`)
- **Why:** Professors, TAs, Notion note-takers, and bloggers constantly link or embed interactive visuals — organic backlinks + SEO authority with **zero marketing spend**.
- **What to build:**
  - Minimal chrome route `/embed/[slug]` (no Navbar, no Footer, compact controls + tiny *"Interactive by ML Simulations"* link back to full page).
  - Supports URL-state query params from **F04** (e.g., `?dataset=moons&depth=6&preset=minimal`).
  - Optional **"Presentation Mode"** (`?present=1`) with larger fonts and step buttons for classroom projectors.
  - Allow `frame-ancestors *` header *only* on `/embed/:path*` in `next.config.ts`.
- **Zero-cost stack:** Next.js route group + existing simulation components. **$0**.
- **Estimated effort:** 1–2 days.

#### F17 — Zero-Cost Community Comments, Ratings & PR-Friendly Contributing
- **Why:** Learners ask *"Wait, why does my tree split here?"* and spot typos/math clarifications. Traditional comment SaaS has ads or costs $10–$25/mo.
- **What to build:**
  - **Giscus** (MIT, GitHub Discussions-backed) collapsible comment drawer at the bottom of articles (lazy-loaded via IntersectionObserver so 0 impact on LCP/Core Web Vitals!). Zero ads, zero tracking, zero DB.
  - **"Suggest an Edit"** link on every article pointing straight to the exact GitHub file URL.
  - Simple **"Was this helpful? Yes / Needs work"** widget linking to a pre-filled GitHub Issue template (no backend DB needed!).
- **Zero-cost stack:** GitHub Discussions + Giscus. **$0**.
- **Estimated effort:** 1 day.

#### F19 — Optional In-Browser Python Lab (Pyodide, Strictly Lazy-Loaded) *(P3 / Later)*
- **Why:** Only add *after* F01–F12! Lets learners tweak real `scikit-learn` code directly in the browser without Colab sign-in.
- **Caveat (verified 2026):** Full Pyodide + NumPy + Pandas + SciPy + `scikit-learn` payload is **~20–40+ MB** with several-second cold start.
- **Mitigation:** NEVER load globally. Put behind a dedicated `/sandbox` route with an explicit **"Load Python Environment (~25 MB, cached locally)"** button, running in a **Web Worker**, with clear progress bar and link to existing F12 downloadable `.py`/`.ipynb` for instant zero-download use.
- **Zero-cost stack:** Pyodide CDN (jsDelivr) + browser Cache API + Web Worker. **$0**.
- **Estimated effort:** 5–7 days.

---

### Pillar 5 — Zero-Cost Infrastructure & Scaling Hardening

#### F18 — Audio Asset Offload (Cloudflare R2) & Hosting Portability Check
- **Verified repo fact (`39d1f71`):** `public/audio/` is now **27.4 MB out of 31 MB** total `public/` (14 article MP3s = 26 MB + 12 resource MP3s = 1.4 MB).
  - At 13 articles (~1.9 MB avg MP3), each visitor who plays 5 articles uses ~9.5 MB.
  - On **Vercel Hobby (100 GB/month Fast Data Transfer)**, just **~10,000 full audio-listening sessions/month** can trigger a **full project pause** until the 30-day cycle resets (and Vercel Hobby prohibits commercial monetization).
- **Zero-cost fix:**
  1. Keep `public/` lean (< 3 MB images/OG/VTT) and upload `.mp3` files to **Cloudflare R2** free tier (**10 GB storage, 10M reads/mo, $0 egress forever**) via an updated `scripts/generate-article-audio.mjs` flag (`--upload-r2`), storing full URLs in `lib/article-audio.ts`.
  2. Re-encode Kokoro narration to **48 kbps mono Opus/MP3** (cuts 27.4 MB → ~18–20 MB with nearly identical speech clarity!).
  3. **Backup hosting plan:** Since the app is 100% static/client-side (zero server API routes/DB!), verify `output: "export"` compatibility so you can deploy to **Cloudflare Pages** (**unlimited bandwidth, commercial use allowed, 500 builds/mo**) in 15 minutes if you ever outgrow Vercel Hobby or add sponsorships/ads!
  4. **Analytics note:** Vercel Analytics is free on Hobby; if moving to Cloudflare Pages, swap in **Cloudflare Web Analytics** (free forever, cookieless, Core Web Vitals included, unlimited traffic).
  5. **Newsletter note:** Keep **Kit** — free up to **10,000 subscribers** with unlimited broadcasts (just no automations on free plan). Only consider switching if you ever need automated welcome sequences or hit 10k subscribers.

---

## Recommended Implementation Roadmap (Zero Budget, High Momentum)

### Sprint 1 — Foundation & Polish (Week 1)
- [ ] **QW-1** Dynamic counts in `StatsSection.tsx` (14 sims, 14 articles, 9 cheatsheets, 12 phases, 37 models)
- [ ] **QW-2** Complete remaining 5 cheatsheets
- [ ] **QW-3** Theme-aware `lib/sim-theme.ts` + migrate remaining 4 hardcoded `#ffffff` canvases
- [ ] **QW-4** Deduplicate listing arrays through `lib/content.ts`
- [ ] **QW-5** Sync check for `README.md` and `public/llms.txt`
- [ ] **F04** Shared `useSimState` URL serialization + Copy Link + Download PNG

### Sprint 2 — Unblock Stubbed ML Categories (Weeks 2–4)
- [ ] **F01** Evaluation & Metrics Lab (ROC/AUC, PR Curve, Confusion Matrix) → opens `testing`
- [ ] **F02** K-Means + Elbow + DBSCAN Lab → opens `clustering`
- [ ] **F08** PCA & Feature Scaling / Data Cleaning Lab → opens `cleaning`
- [ ] **F12** Live "Export Settings to Python / `.ipynb`" on every sim

### Sprint 3 — Deepen Differentiation & Retention (Weeks 5–7)
- [ ] **F03** Random Forest & Gradient Boosting Playground (extending `lib/cart.ts`)
- [ ] **F05** Side-by-Side Model Arena (`/simulations/arena`)
- [ ] **F06** Structured Learning Paths + opt-in local-first progress & JSON backup
- [ ] **F09** "Fix the Broken Model" Challenge Missions (using existing confetti + sound!)

### Sprint 4 — Growth, Offline & Modern AI (Weeks 8–10+)
- [ ] **F13** True Offline PWA (`manifest.ts` + SW + opt-in offline audio)
- [ ] **F14** Global `⌘K` Search + **F20** Glossary & `<Term>` tooltips
- [ ] **F16** Classroom/Blog Embed Mode (`/embed/[slug]`) + **F17** Giscus comments
- [ ] **F18** Move 27.4 MB MP3s to Cloudflare R2 + verify static export for CF Pages
- [ ] **F11** Mini Neural Network & Backprop X-Ray Playground
- [ ] **F15** Tiny Attention/Tokenizer Explainer (+ optional Transformers.js live embeddings)

---

## Non-Goals (Keeping It Lean & $0 Forever)

1. **No mandatory user accounts / auth backend** — breaks your *"No signup required"* brand pillar and introduces DB/email/security maintenance.
2. **No paid LLM API chatbot** — API token costs scale linearly with traffic and kill the $0 guarantee. (If you ever add AI hints, use pre-authored contextual tips or optional opt-in client-side WebGPU models.)
3. **No server-side Jupyter/Python execution** — Docker/GPU compute costs explode fast. Use **F12** (`.py`/`.ipynb` export) first, and lazy-loaded **F19** (Pyodide) only later.
4. **No heavy ad trackers or cookies** — preserves the clean, privacy-friendly ethos in `/about#privacy`.
