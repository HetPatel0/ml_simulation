# ML Simulations — Competitor Landscape & Zero-Cost Analysis

> **Research date:** Verified against live online documentation and pricing pages (2026).
> **Goal:** Benchmark `ML Simulations` against direct visual labs, interactive essays, and paid EdTech platforms, and prove how to build & scale **every proposed feature at $0/month**.

---

## 1. Competitor Landscape

We grouped online competitors into **4 tiers** to see both direct peers and paid substitutes that learners currently pay $240–$399/yr to use.

### Tier A — Direct Free Visual ML Playgrounds & Labs
| Competitor | Focus / Algorithms | Standout Strengths | Weaknesses / Gaps ML Simulations Can Beat | Price |
|------------|-------------------|--------------------|------------------------------------------|-------|
| **TensorFlow Playground** (`playground.tensorflow.org`) | Feedforward Neural Networks | Instant browser training, feature toggles, layer/neuron builder, URL-hash state sharing | Neural nets only; no classical ML, no articles, no audio, no quizzes, no Python export, no mobile-first curriculum | Free (Open Source) |
| **CNN Explainer** (`poloclub.github.io/cnn-explainer`) | Convolutional Neural Networks | Layer-by-layer visual drilldown, interactive formula popups, custom image testing | Single topic (CNNs); desktop-heavy layout; no broader ML roadmap | Free (Open Source) |
| **Transformer Explainer** (`poloclub.github.io/transformer-explainer`) | GPT-2 / LLMs in-browser | Runs real GPT-2 locally via ONNX/Web, custom prompts, temperature slider, Q/K/V zoom | Single topic (LLM inference); heavy download; assumes prior ML intuition | Free (Open Source) |
| **InfraOne Interactive ML Simulators** (`infraone.ai`) | K-Means, Random Forest, SVM, KNN, trees, regression, overfit | Breadth of classical ML visualizers incl. K-Means++ & Random Forest | Lacks Kokoro neural audio narration + VTT captions, cheatsheets, quizzes, and side-by-side arena | Free |
| **Naftali Harris / Analytics Lane** | K-Means, PCA, Voronoi, Elbow | Deep step-by-step centroid assignment, Voronoi shading, elbow curve | Isolated single-page demos; dated UI; no unified articles/quizzes/paths | Free |
| **Alex Rogozhnikov GB Playground** | Gradient Boosting Trees | Iconic round-by-round residual boundary animation & learning rate intuition | Single essay from 2016; no modern responsive UI, code export, or mobile support | Free |
| **Google Teachable Machine** | Webcam/audio/pose no-code training | Magical zero-code sensor demos, model export | Black-box training — doesn't teach *how* math/boundaries/hyperparams work | Free |
| **Embedding Projector / Neuronpedia** | High-D PCA/t-SNE, mechanistic interp | Research-grade 3D vector & activation inspection | Built for ML researchers, intimidating for beginners | Free |

### Tier B — Gold-Standard Visual Essays ("Explorable Explanations")
| Competitor | Focus | Standout Strengths | Gaps vs ML Simulations | Price |
|------------|-------|--------------------|------------------------|-------|
| **MLU-Explain** (`mlu-explain.github.io`, AWS) | Linear/LogReg, Trees, RF, Neural Nets, RL, ROC/AUC, Bias-Variance, CV, Double Descent | Best-in-class scrollytelling essays, open-source, strong evaluation-metrics coverage | No audio narration, no quizzes, no cheatsheets, no custom CSV/paint sandbox, no sklearn code export, no active challenges | Free (Open Source) |
| **Seeing Theory** (Brown Univ.) | Probability, distributions, inference, regression | Gorgeous modular chapters, clean design textbook feel, drag-to-explore math | Statistics/probability only — stops at basic regression | Free (Open Source) |
| **R2D3** (`r2d3.us`) | Decision Trees visual intro | Legendary narrative storytelling (homes vs apartments) | Only ~2 essays; static narrative (not a reusable sandbox) | Free |
| **Setosa.io** (`setosa.io/ev`) | PCA, Eigenvectors, Markov chains | Iconic draggable 2D/3D visual intuition | Small library, older UI, no modern mobile UX or curriculum | Free |
| **Jay Alammar / Distill.pub / Google PAIR** | Transformers, Word2Vec, AI fairness/interp | Deep clarity, cited everywhere, high SEO authority | Mostly read-only/inactive (Distill stopped publishing in 2021); no quizzes/audio/paths | Free |
| **StatQuest** (Josh Starmer) | Wide ML + Stats | Unmatched beginner-friendly step-by-step mental models | Video-only (not interactive in browser; paid courses/books for extras) | Free YouTube / Paid extras |

### Tier C — Paid Structured ML Learning Platforms (Monetization & UX Benchmarks)
| Competitor | Focus | Standout UX Features | Verified Pricing (2026) | Free Tier Catch |
|------------|-------|---------------------|-------------------------|-----------------|
| **Brilliant.org** | Visual math, logic, CS & AI intuition | Bite-sized active puzzles, streaks, progressive skill paths, gorgeous diagrams | ~$40/mo · **~$240/yr** ($20/mo annual) · Family $480/yr | Very limited daily problem access |
| **DataCamp** | Python/SQL/Data Science/AI coding | Browser coding labs, tracks, cheatsheets, XP | **~$25–$28/mo** billed annually (~$300–$336/yr) | First chapter of courses only |
| **DeepLearning.AI Pro** | ML, Deep Learning, LLM engineering | Video + Jupyter labs + certificates | ~$30/mo · **~$300/yr** ($25/mo annual) | Select introductory short courses free |
| **Coursera Plus** (hosts DL.AI) | Broad university + AI specializations | Accredited certs, graded labs | ~$59/mo · **~$399/yr** | Audit video only; graded labs gated |

> **Key Positioning Takeaway:** Learners pay **$240–$399/year** primarily for **structured paths**, **active problem-solving puzzles**, and **guided code practice** — *not* for static articles. ML Simulations can deliver ~80% of that learning value **100% free with zero signup** by combining your existing sim+article+audio+quiz+cheatsheet stack with **F01–F09 + F12**!

---

## 2. Feature Gap Comparison Matrix

Legend: `●` Strong / Built-in · `◐` Partial · `○` Missing

| Capability | **ML Simulations (Now)** | **ML Simulations (Roadmap)** | TF Playground | MLU-Explain | Seeing Theory | InfraOne | Brilliant | DataCamp |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| Classical Reg & Class Sims | ● | ● | ○ | ● | ◐ | ● | ◐ | ◐ |
| Clustering (K-Means/DBSCAN) | ○ | ● *(F02)* | ○ | ○ | ○ | ● | ○ | ● |
| Ensembles (RF / Boosting) | ○ | ● *(F03)* | ○ | ◐ *(RF)* | ○ | ● | ○ | ● |
| Eval Metrics (ROC/AUC/PR) | ○ | ● *(F01)* | ○ | ● | ○ | ○ | ○ | ● |
| PCA / Feature Scaling | ○ | ● *(F08)* | ○ | ○ | ○ | ○ | ○ | ● |
| Bias-Variance & CV Lab | ◐ *(article)* | ● *(F07)* | ○ | ● | ◐ | ◐ | ◐ | ● |
| Neural Net / Attention Lab | ○ | ● *(F11/F15)* | ● | ◐ | ○ | ○ | ◐ | ● |
| Neural Audio + VTT Captions | ● | ● | ○ | ○ | ○ | ○ | ○ | ○ |
| Cheatsheets + Quizzes | ● | ● | ○ | ○ | ○ | ○ | ● | ● |
| Side-by-Side Model Arena | ○ | ● *(F05)* | ○ | ○ | ○ | ○ | ○ | ○ |
| Shareable URL + PNG Export | ○ | ● *(F04)* | ● | ○ | ○ | ○ | ○ | ○ |
| Export Params → Python/.ipynb | ○ | ● *(F12)* | ○ | ○ | ○ | ○ | ○ | ● *(cloud)* |
| Active "Fix the Model" Puzzles | ○ | ● *(F09)* | ○ | ○ | ○ | ○ | ● | ● |
| Guided Learning Paths | ◐ *(`/resources`)* | ● *(F06)* | ○ | ○ | ● | ◐ | ● | ● |
| Offline PWA + Saved Audio | ○ | ● *(F13)* | ○ | ○ | ○ | ○ | ◐ | ○ |
| **No Signup Required** | **●** | **●** | **●** | **●** | **●** | **●** | ○ | ○ |
| **Annual Price to Learner** | **$0** | **$0** | $0 | $0 | $0 | $0 | ~$240 | ~$300–$336 |

---

## 3. Complete $0/Month Infrastructure Stack (Verified 2026 Limits)

Every single feature in [FEATURES.md](./FEATURES.md) is intentionally architected to run **100% client-side or on generous permanent free tiers** — zero credit card required to launch or operate.

### Core Free-Tier Limits Table

| Layer | Current Tool | Recommended $0 Setup | Exact Free Limit (2026) | Watch-Out / Upgrade Cliff |
|---|---|---|---|---|
| **App Hosting** | Vercel Hobby (`mlsimulation.vercel.app`) | **Vercel Hobby** (keep for now) OR **Cloudflare Pages** (recommended at scale / if commercial) | **Vercel Hobby:** 100 GB Fast Data Transfer/mo, 10 GB origin transfer, 1M fn invocations/mo, 4 CPU-hrs, 100 deploys/day.<br>**CF Pages:** **Unlimited bandwidth**, 500 builds/mo, 20,000 files/deploy, commercial OK. | Vercel Hobby **pauses site** if you exceed 100 GB/mo & **forbids commercial use** (ads/paid tiers). Pro = $20/mo/seat. |
| **Audio & Large Static Assets (27.4 MB MP3s)** | Inside git repo (`public/audio/`) | **Cloudflare R2** (move MP3s out of git/Vercel!) | **10 GB storage/mo**, 1M Class A writes/mo, 10M Class B reads/mo, **$0 egress fees forever**. | Stores ~5,000+ article MP3s free! Eliminates Vercel 100 GB bandwidth risk. |
| **Analytics** | Vercel Analytics + Speed Insights | Keep Vercel Analytics, or **Cloudflare Web Analytics** on CF Pages | **CF Web Analytics:** Free forever, cookieless, unlimited pageviews, Core Web Vitals included. | Zero privacy banner or cookie consent needed. |
| **Newsletter** | **Kit** (form `9987433`) | Keep **Kit** free plan | **10,000 subscribers**, unlimited broadcasts. | No visual automations or drip sequences on free plan (fine for *"one email per article"*!). |
| **Alternatives (if ever switching email)** | — | Buttondown / Resend | Buttondown: 100 subs free.<br>Resend: 1,000 marketing contacts or 3,000 transactional emails/mo (100/day cap). | Stick with Kit — 100× larger free subscriber cap than Buttondown. |
| **Comments / Feedback** | None | **Giscus** (GitHub Discussions) | Unlimited comments, reactions, moderation — **100% free, zero ads, zero tracking**. | Requires commenter to have a GitHub account (great fit for ML/dev learners!). |
| **Full-Text Search** | Client `.includes()` filter per listing | Build-time JSON index or **Pagefind** | 100% static, runs in browser, **$0 forever**, zero API calls. | Works offline too when paired with PWA. |
| **Simulation Compute** | Client Canvas / JS | Pure TS + Web Workers (+ optional **Transformers.js / ONNX Web** & **Pyodide** lazy-loaded) | Uses visitor's CPU/WebGPU — **$0 compute cost** regardless of 100 or 1,000,000 users! | Pyodide + sklearn is ~20–40 MB; strictly gate behind opt-in button. |
| **TTS Audio Generation** | Kokoro (`kokoro-js` 82M Apache-2.0) on author machine | Keep local Kokoro (re-encode to **48 kbps mono** MP3/Opus) | **$0** per article forever (vs ElevenLabs/OpenAI TTS API fees). | Keep `kokoro-js` author-only (as documented in README) so contributor installs stay fast. |
| **User Progress / Sync** | `localStorage` (30-min quiz TTL) | `localStorage` + **JSON Export/Import** + URL state hash | **$0 forever**, infinite users, 100% privacy-preserving. | Zero DB pause risk, zero GDPR auth headaches. |
| **Optional Future DB (Only if accounts ever added)** | None needed! | **Turso** / **Cloudflare D1** / **Supabase** | **Turso:** 5 GB, 100 DBs, 500M reads / 10M writes per mo.<br>**CF D1:** 5 GB (500 MB/DB), 5M reads / 100k writes per day.<br>**Supabase:** 500 MB Postgres, 50k MAU auth, 1 GB files, 5 GB egress. | Supabase **pauses after 7 days** of inactivity; D1 **hard-blocks** until UTC reset on daily cap. **Recommendation: stay DB-free!** |

### Cost Scaling Estimate by Monthly Traffic

*Assumes average visit loads ~0.6 MB compressed page/JS/WebP assets, plus 25% of visitors listen to 2 articles (~3.5 MB MP3 at 48–64 kbps).*

| Monthly Visitors | Page Assets Bandwidth | Audio Bandwidth | **All-in-Git + Vercel Hobby** | **Vercel + CF R2 Audio** | **CF Pages + CF R2 Audio** |
|---:|---:|---:|---|---|---|
| **1,000** | ~0.6 GB | ~0.9 GB | **$0 / mo** *(1.5% of cap)* | **$0 / mo** | **$0 / mo** |
| **10,000** | ~6 GB | ~9 GB | **$0 / mo** *(15% of cap)* | **$0 / mo** | **$0 / mo** |
| **50,000** | ~30 GB | ~44 GB | **$0 / mo** *(74% — danger zone!)* | **$0 / mo** *(30% of Vercel cap)* | **$0 / mo** |
| **100,000** | ~60 GB | ~88 GB | **⚠️ Paused / $20+ Pro** *(148 GB)* | **$0 / mo** *(60% of Vercel cap)* | **$0 / mo** *(unlimited!)* |
| **250,000** | ~150 GB | ~220 GB | **⚠️ Paused / Paid overages** | **⚠️ Vercel paused / $20+ Pro** | **$0 / mo** *(if < 10M R2 reads)* |

> *Note on custom domain:* The only optional non-$0 expense in the entire roadmap is buying a custom domain (~$9–$12/year via Cloudflare Registrar at wholesale cost, e.g., `.dev` or `.com`). Staying on `*.vercel.app` or `*.pages.dev` keeps total spend at literally **$0.00/year**.

### Paid Alternatives You *Avoid* (Savings Breakdown)

| Capability | Typical Paid SaaS Approach | Paid Cost / Mo | Our $0 Equivalent |
|---|---|---:|---|
| Interactive Coding Sandbox | Cloud Jupyter / Codespaces / API container | $25–$100+ | F12 `.py`/`.ipynb` export + lazy Pyodide |
| Neural Voice Narration (13+ articles) | ElevenLabs / OpenAI TTS API | $5–$22+ | Local Kokoro `kokoro-js` (Apache-2.0) |
| Database + User Progress | Managed Postgres + Auth | $20–$25 | `localStorage` + URL state + JSON backup |
| Comments | Disqus Ad-free / Hyvor Talk | $10–$18 | Giscus (GitHub Discussions) |
| Search | Algolia / Typesense Cloud | $10–$30+ | Build-time JSON index / Pagefind |
| Analytics | Plausible / PostHog paid | $9–$19+ | Vercel Analytics / CF Web Analytics |
| Audio CDN & Bandwidth | S3 + CloudFront / Vercel Pro | $20+ | Cloudflare R2 (10 GB, $0 egress) |
| **Total Monthly Savings** | | **$99–$234+/mo ($1,188–$2,808/yr)** | **$0.00 / mo** |

---

## 4. Recommended Decision Summary

1. **Stay 100% static + client-side + account-free.** That keeps your core product promise (*"No signup required"*) intact *and* guarantees **$0/month** infra regardless of viral Hacker News / Reddit spikes.
2. **Ship Quick Wins + Core ML Gaps first** (QW-1→QW-5, then F01 ROC/PR, F02 K-Means, F04 URL State, F05 Model Arena, F03 Ensembles) — these close the biggest gaps against **MLU-Explain** and **InfraOne** while creating features nobody else offers together.
3. **Move the 27.4 MB `public/audio/` MP3s (articles + resources) to Cloudflare R2** before traffic passes ~40k visits/month (or before adding 20+ more narrated articles). Keep the repo lean and ensure you never hit Vercel Hobby's 100 GB hard pause.
4. **Optionally mirror deploys on Cloudflare Pages** (`output: "export"`) so you have an instant, zero-cost, unlimited-bandwidth escape hatch that also permits future sponsorships/monetization.
