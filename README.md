<p align="center">
  <img src="public/logo.png" alt="ML Simulations Logo" width="120" height="120" />
</p>

<h1 align="center">ML Simulations</h1>

<p align="center">
  <strong>Interactive machine learning educational platform with visual simulations</strong>
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## About

ML Simulations is an interactive educational platform designed to help users understand machine learning concepts through visual simulations. Watch algorithms come alive, adjust parameters in real-time, and build deep intuition for how ML models work.

**No signup required** — jump straight into any simulation and start learning.

## Features

- **Interactive Simulations** — Visualize ML algorithms working in real-time
- **In-depth Articles** — Engaging explanations with code examples and math formulas
- **Topic Quick Links** — Sticky "On this page" rail with main topics (auto-detected `h2` headings, scroll-spy highlight, collapsible on mobile)
- **Article Audio (Listen)** — Pre-generated neural narration per article with play/pause and ±15s controls
- **One-click Share** — Copy-link Share button under every article subtitle
- **Code Examples with Copy** — Python/sklearn code snippets with syntax highlighting and one-click copy
- **Mathematical Formulas** — Beautiful LaTeX rendering with KaTeX
- **Parameter Tables** — sklearn parameter explanations with practical impact descriptions
- **Simulation Links** — Direct links from articles to related interactive simulations
- **Callout Boxes** — Tips, warnings, notes, and examples to enhance learning
- **Dark/Light Mode** — Comfortable viewing in any environment
- **Responsive Design** — Works seamlessly on desktop and mobile
- **100% Free & Open Source**
- **SEO Optimized** — Dynamic metadata, Open Graph tags, Twitter cards, sitemap, and more

## Available Content

> **Catalog:** **14 simulations** · **14 articles** · **14 cheatsheets** · **12 curriculum phases** · **82 compared models**

### Simulations

| Category | Simulations |
|----------|-------------|
| **Regression** | Gradient Descent, Least Squares, Linear Regression Interactive, Polynomial Regression, Support Vector Regression, SVR Kernel Lift |
| **Classification** | Logistic Regression, Logistic Function Visualizer, Logistic Training Simulation, K-Nearest Neighbors Playground, Decision Tree Playground, Naive Bayes Detective, Gaussian Naive Bayes |
| **Advanced** | Kernel Trick Visualizer |

### Articles

| Category | Articles | Author |
|----------|----------|--------|
| **Beginner** | Regression, Classification, and Deep Learning; From Messy CSV to Working Prediction API; Your Model Is Cheating | Keval Kansagra |
| **Regression** | Gradient Descent, Linear Regression, Polynomial Regression, Least Squares Method, Support Vector Regression | Keval Kansagra, Het Bhuva |
| **Classification** | Logistic Regression, Decision Trees, K-Nearest Neighbors, Naive Bayes | Keval Kansagra, Codex |
| **Workflow & Advanced** | How sklearn Pipelines Work, Kernel Methods | Keval Kansagra, Het Bhuva |

### Cheatsheets, Curriculum & Model Comparison

- **Cheatsheets (14):** Copy-paste scikit-learn parameters, variants, snippets, and pitfalls for every article at `/cheatsheets`.
- **Learning Resources (12 curriculum phases):** Structured end-to-end ML engineering path with interactive quizzes and audio narration at `/resources`.
- **Model Comparison (82 compared models):** Side-by-side specification comparator across model families at `/model-comparison`.

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) with oklch() color system
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (New York style)
- **Animation**: [Framer Motion](https://www.framer.com/motion/)
- **Smooth Scroll**: [Lenis](https://github.com/darkroomengineering/lenis)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Math Rendering**: [KaTeX](https://katex.org/)
- **Syntax Highlighting**: [react-syntax-highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter)
- **Article Narration (opt-in, author machine only)**: [Kokoro](https://github.com/hexgrad/kokoro) neural TTS (`kokoro-js`, 82M params, Apache-2.0) — installed separately when generating `.mp3` files; never a project dependency, never shipped to visitors

## Project Structure

```
ml_simulation/
├── app/                          # Next.js App Router pages
│   ├── page.tsx                  # Home page
│   ├── layout.tsx                # Root layout with SEO metadata
│   ├── sitemap.ts                # Auto-generated sitemap
│   ├── robots.ts                 # Search engine directives
│   ├── cardData.ts               # Featured cards data
│   ├── about/                    # About page
│   │   └── layout.tsx            # About page metadata
│   ├── learn/                    # Articles section
│   │   ├── page.tsx              # Articles listing
│   │   ├── layout.tsx            # Articles section metadata
│   │   └── [slug]/               # Dynamic article pages
│   │       ├── page.tsx          # Server component with generateMetadata
│   │       └── article-client.tsx # Client component
│   └── simulations/              # Simulations section
│       ├── page.tsx              # Simulations listing
│       ├── layout.tsx            # Simulations section metadata
│       └── [slug]/               # Dynamic simulation pages
│           ├── page.tsx          # Server component with generateMetadata
│           └── simulation-client.tsx # Client component
│
├── components/
│   ├── ui/                       # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── select.tsx
│   │   ├── slider.tsx
│   │   ├── badge.tsx
│   │   ├── separator.tsx
│   │   └── tooltip.tsx
│   ├── layout/                   # Site chrome (header / footer)
│   │   ├── index.ts              # Barrel: navigation + site-chrome + overlays
│   │   ├── navigation/           # Header bar + brand logo
│   │   │   ├── navbar.tsx
│   │   │   └── logo.tsx
│   │   ├── site-chrome/          # Footer + year island
│   │   │   ├── footer.tsx
│   │   │   └── footer-year.tsx
│   │   ├── overlays/             # Floating UI
│   │   │   ├── offline-banner.tsx
│   │   │   └── back-to-top.tsx
│   │   └── content-topbar.tsx    # Shared Back/Share bar (sim/article/cheatsheet)
│   ├── theme/                    # Theme switching
│   │   ├── theme-provider.tsx
│   │   ├── mode-toggle.tsx
│   │   └── theme-shortcut.tsx
│   ├── providers/                # Context providers
│   │   └── lenis-provider.tsx
│   ├── cards/                    # Reusable cards
│   │   └── learning-card.tsx
│   ├── listings/                 # Search/filter/group listings
│   │   ├── content-browser.tsx   # Shared listing (learn/sim/cheatsheets configure it)
│   │   ├── article-browser.tsx
│   │   ├── simulation-browser.tsx
│   │   └── quick-tags.tsx
│   ├── cheatsheets/              # Cheatsheet pages
│   │   ├── cheatsheet-browser.tsx
│   │   ├── cheatsheet-topbar.tsx
│   │   └── cheatsheet-params.tsx
│   ├── feedback/                 # Error / recovery UI
│   │   └── server-retry-boundary.tsx
│   ├── fun/                      # Easter eggs
│   │   ├── egg-listener.tsx
│   │   └── sound-toggle.tsx
│   ├── newsletter/
│   │   ├── kit-embed-form.tsx
│   │   └── newsletter-cta.tsx
│   ├── hero/                     # Landing page sections
│   │   ├── HeroSection.tsx
│   │   ├── ApproachSection.tsx
│   │   ├── StatsSection.tsx
│   │   ├── CTASection.tsx
│   │   └── FeaturedSection.tsx
│   ├── simulations/              # ML visualization components
│   │   ├── sim-header.tsx
│   │   ├── GradientDescent.tsx
│   │   ├── LeastSquares.tsx
│   │   ├── LinearRegressionInteractive.tsx
│   │   ├── LogisticRegression.tsx
│   │   ├── LogisticFunctionVisualizer.tsx
│   │   ├── LogisticTrainingSim.tsx
│   │   ├── PolynomialRegression.tsx
│   │   ├── SVRVisualizer.tsx
│   │   ├── SvrKernelLift.tsx
│   │   └── KernelTrickVisualizer.tsx
│   └── articles/                 # Article content components
│       ├── layout/               # Article chrome (wrapper, header, TOC, actions)
│       │   ├── article-post.tsx      # Base article wrapper
│       │   ├── article-header.tsx
│       │   ├── article-shell.tsx     # Centered layout + sticky topic rail grid
│       │   ├── article-toc.tsx       # Desktop sticky TOC + mobile accordion
│       │   ├── article-actions.tsx   # Listen + Share row under subtitle
│       │   ├── article-listen.tsx    # Static-audio player (play/pause, ±15s)
│       │   ├── article-share.tsx     # Copy-link Share button
│       │   └── use-active-section.ts # h2 scroll-spy hook + slug helpers
│       ├── content/              # Article bodies, grouped by category
│       │   ├── regression/
│       │   │   ├── GradientDescentArticle.tsx
│       │   │   ├── LeastSquaresArticle.tsx
│       │   │   ├── LinearRegressionArticle.tsx
│       │   │   ├── PolynomialRegressionArticle.tsx
│       │   │   └── SVRArticle.tsx
│       │   ├── classification/
│       │   │   ├── LogisticRegressionArticle.tsx
│       │   │   ├── DecisionTreeArticle.tsx
│       │   │   ├── KNearestNeighborsArticle.tsx
│       │   │   └── NaiveBayesArticle.tsx
│       │   ├── beginner/
│       │   │   ├── WhatIsMlArticle.tsx
│       │   │   ├── FirstProjectArticle.tsx
│       │   │   └── GoodVsBadModelsArticle.tsx
│       │   └── advanced/
│       │       └── KernelTrickArticle.tsx
│       ├── components/           # Reusable article components
│       │   ├── index.ts          # Barrel export
│       │   ├── CodeBlock.tsx     # Syntax highlighted code with copy
│       │   ├── MathBlock.tsx     # KaTeX formula rendering
│       │   ├── CalloutBox.tsx    # Tips, warnings, notes, examples
│       │   ├── SimulationLink.tsx # Links to simulations
│       │   └── ParameterTable.tsx # sklearn parameter tables
│
├── lib/
│   ├── content.ts                # Single import surface (re-exports registries below)
│   ├── utils.ts                  # Utility functions (cn())
│   ├── metadata.ts               # SEO metadata (article + simulation maps)
│   ├── cheatsheets.ts            # Cheatsheet registry (params, snippets, tips)
│   ├── quizzes.ts                # Per-article quiz questions
│   ├── dynamic-content.tsx        # Shared slug → lazy-chunk map helper
│   ├── resource-audio.ts         # Manifest: phase → /audio/resources/<phase>.mp3
│   ├── use-responsive-canvas.ts  # Canvas sizing hook
│   └── hooks/
│       └── use-search-shortcut.ts # ⌘K / Esc search focus hook
│
├── scripts/
│   └── generate-resource-audio.mjs # Pre-generate one resource narration per phase
│
├── public/
│   ├── logo.png                  # Project logo
│   ├── audio/resources/          # Pre-generated phase narrations (<phase>.mp3)
│   ├── images/                   # Simulation thumbnails
│   │   ├── regression/
│   │   ├── classification/
│   │   └── other/
│   └── article/                  # Article images
│       ├── regression/
│       ├── classification/
│       └── other/
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.ts
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18.x or later
- [pnpm](https://pnpm.io/) (recommended) or npm

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/Keval144/ml_simulation.git
   cd ml_simulation
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Start the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Create production build |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `pnpm test:sync` | Verify `README.md`, `public/llms.txt`, and `lib/content` counts match |
| `pnpm test:agent` | Run content-sync and live agent-readiness checks |
| `pnpm audio:resources` | Generate the 12 phase-level resource narrations |

## Contributing

Contributions are welcome! Here's how you can help:

### Adding a New Simulation

1. **Create the simulation component**

   ```bash
   # Create your component in the simulations folder
   touch components/simulations/YourSimulation.tsx
   ```

2. **Build your visualization**

   Use the `useResponsiveCanvas` hook for mobile-friendly canvas simulations:

   ```tsx
   "use client";

   import { useEffect, useState, useCallback } from "react";
   import { useResponsiveCanvas } from "@/lib/use-responsive-canvas";
   import { useSimColors } from "@/lib/sim-theme";

   export default function YourSimulation() {
     const { containerRef, canvasRef, size } = useResponsiveCanvas({
       maxWidth: 700,      // Maximum canvas width in pixels
       aspectRatio: 16/10, // Width divided by height
       minHeight: 300,     // Minimum height in pixels
     });
     const colors = useSimColors();
     const [parameter, setParameter] = useState(0.5);

     const draw = useCallback(() => {
       const canvas = canvasRef.current;
       if (!canvas) return;
       const ctx = canvas.getContext("2d");
       if (!ctx) return;

       // Use size.width and size.height for calculations
       ctx.fillStyle = colors.background;
       ctx.fillRect(0, 0, size.width, size.height);

       // Your drawing logic here
     }, [parameter, size, colors]);

     useEffect(() => {
       draw();
     }, [draw]);

     return (
       <div>
         {/* Container div with ref for resize detection */}
         <div ref={containerRef} className="w-full max-w-2xl">
           <canvas
             ref={canvasRef}
             width={size.width}
             height={size.height}
             className="w-full rounded-lg border"
           />
         </div>
         {/* Add controls */}
       </div>
     );
   }
   ```

   **Hook Options:**
   | Option | Default | Description |
   |--------|---------|-------------|
   | `maxWidth` | 700 | Maximum canvas width in pixels |
   | `aspectRatio` | 16/10 | Canvas aspect ratio (width/height) |
   | `minHeight` | 300 | Minimum canvas height in pixels |

   **Returns:**
   - `containerRef` - Attach to wrapper div for resize detection
   - `canvasRef` - Attach to canvas element
   - `size` - Object with `width` and `height` values

3. **Register the simulation**

   Add to `simulationComponents` in `app/simulations/[slug]/simulation-client.tsx`:

   ```tsx
   const simulationComponents: Record<string, React.ComponentType> = {
     // ... existing simulations
     "your-simulation": YourSimulation,
   };
   ```

4. **Add SEO metadata**

   Add entry to `simulationMetadata` in `lib/metadata.ts`:

   ```tsx
   "your-simulation": {
     title: "Your Simulation Title",
     description: "SEO description for search engines",
     image: "/images/category/your-simulation.png",
   },
   ```

5. **Add to the simulations listing**

   Add entry to `simulationListings` in `lib/metadata.ts` (re-exported via `lib/content.ts`):

   ```tsx
   {
     id: "your-simulation",
     title: "Your Simulation Title",
     description: "Description of what your simulation demonstrates",
     image: "/images/category/your-simulation.png",
     badge: "Category",
     category: "regression", // or classification, clustering, other
   }
   ```

### Adding a New Article

1. **Create the article component** in the matching category folder
   (`content/regression/`, `content/classification/`, or `content/advanced/` —
   create a new folder if a new category is needed):

   ```bash
   touch components/articles/content/regression/YourArticle.tsx
   ```

   Import the wrapper and primitives with (adjust `../..` depth if nested deeper):

   ```tsx
   import { ArticlePost } from "../../layout/article-post";
   import { CodeBlock, /* ... */ } from "../../components";
   ```

2. **Use the article components**

   Import and use the reusable components for rich content:

   ```tsx
   "use client";

    import { ArticlePost } from "../../layout/article-post";
    import {
      CodeBlock,
      MathBlock,
      CalloutBox,
      AhaBox,
      SimulationLink,
      ParameterTable,
    } from "../../components";

   const pythonCode = `import numpy as np
   from sklearn.linear_model import LinearRegression

   # Your example code here
   model = LinearRegression()
   model.fit(X, y)`;

   const parameters = [
     {
       name: "fit_intercept",
       type: "bool",
       default: "True",
       description: "Whether to calculate the intercept",
       impact: "Set to False if your data is already centered",
     },
   ];

   export default function YourArticle() {
     return (
       <ArticlePost
         title="Your Article Title"
         author="Your Name"
         description="Brief description of the article"
         image={{
           src: "/article/category/your-article.png",
           alt: "Description",
         }}
       >
         <h2>Introduction</h2>
         <p>Your engaging introduction here...</p>

         <CalloutBox type="tip" title="Pro Tip">
           <p>Share a helpful tip here!</p>
         </CalloutBox>

         <h2>The Mathematics</h2>
         <MathBlock formula="y = mx + b" />

         <AhaBox>
           <p>Share that "aha moment" insight here!</p>
         </AhaBox>

         <h2>Code Example</h2>
         <CodeBlock code={pythonCode} language="python" title="Linear Regression" />

         <h2>Parameters</h2>
         <ParameterTable parameters={parameters} />

         <h2>Try It Yourself</h2>
         <SimulationLink
           simulationSlug="your-simulation"
           description="Experiment with the parameters"
         />
       </ArticlePost>
     );
   }
   ```

3. **Available Article Components**

   | Component | Purpose |
   |-----------|---------|
   | `CodeBlock` | Syntax-highlighted code with copy button |
   | `MathBlock` | KaTeX-rendered LaTeX formulas |
   | `CalloutBox` | Tips (`tip`), warnings (`warning`), notes (`note`), info (`info`), examples (`example`) |
   | `AhaBox` | Highlight "aha moment" insights |
   | `SimulationLink` | Button linking to related simulation |
   | `ParameterTable` | sklearn parameter documentation table |

4. **Register in the client component**

   Add to the entries table in `app/learn/[slug]/article-client.tsx`
   (shared `dynamicMap` helper keeps each article in its own chunk):

   ```tsx
   const articleComponents = dynamicMap(
     {
       // ... existing entries
       "your-article": () => import(".../YourArticle"),
     },
     { loading: ArticleLoader, decorate: ... },
   );
   ```

5. **Add SEO metadata**

   Add entry to `articleMetadata` in `lib/metadata.ts`:

   ```tsx
   "your-article": {
     title: "Your Article Title",
     description: "SEO description for search engines",
     image: "/article/category/your-article.png",
     author: "Your Name",
   },
   ```

6. **Add to the articles listing**

   Add entry to `articleListings` in `lib/metadata.ts` (re-exported via `lib/content.ts`)

### Resource Phase Audio

Each resource phase has one pre-generated MP3 and one Listen control. The
audio contains a concise phase introduction only, so it never narrates page
chrome, code, practice prompts, or repeated lesson controls.

Generate the full set with `pnpm audio:resources`. The script uses Kokoro and
`ffmpeg`, then writes files to `public/audio/resources/`.

### General Guidelines

- **Code Style**: Follow existing patterns in the codebase
- **TypeScript**: Use strict typing
- **Styling**: Use Tailwind CSS with the `cn()` utility from `@/lib/utils`
- **Images**: Use Next.js `Image` component
- **Components**: Use `"use client"` directive for interactive components
- **Article Tone**: Keep it conversational and engaging - explain concepts like you're talking to a friend!

### Pull Request Process

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Test locally**
   ```bash
   pnpm build
   ```
5. **Commit with a descriptive message**
6. **Push to your fork**
7. **Open a Pull Request**

## Authors

- **Keval Kansagra** - Linear Regression, Gradient Descent, Polynomial Regression, Logistic Regression
- **Het Bhuva** - SVR, Kernel Trick, Least Squares

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with Next.js, React, and a passion for ML education
</p>
