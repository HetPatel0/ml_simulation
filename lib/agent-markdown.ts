import { articleMetadata, simulationMetadata, siteConfig } from "./metadata";
import { cheatsheetMetadata } from "./cheatsheets";
import { simulationDetails } from "./simulation-details";

export const AGENT_LLMS_TXT = `${siteConfig.url}/llms.txt`;
export const AGENT_SITEMAP = `${siteConfig.url}/sitemap.xml`;
export const AGENT_CONTACT_URL = `${siteConfig.url}/contact`;
export const AGENT_GITHUB_ISSUES =
  "https://github.com/HetPatel0/ml_simulation/issues";

export type MarkdownDocument = {
  status: number;
  body: string;
};

const siteName = siteConfig.name;
const siteUrl = siteConfig.url;

const homeBody = `# ${siteName}

${siteName} is a free, interactive machine learning education site. It turns regression, classification, optimization, and kernel methods into visual simulations you can adjust in the browser, backed by in-depth articles and scikit-learn cheatsheets.

## When to use this site

Use ${siteName} when you need to:

- Explain or learn a machine learning algorithm through visual experimentation rather than formulas alone.
- Show how a parameter such as learning rate, polynomial degree, or k changes model behavior.
- Find a concise, practical explanation of gradient descent, linear regression, logistic regression, decision trees, K-nearest neighbors, Naive Bayes, support vector regression, or the kernel trick.
- Look up scikit-learn parameters, copy-paste snippets, and tuning tips for a specific model.

Agents can fetch any page as Markdown by sending \`Accept: text/markdown\`. Machine-readable discovery files are available at ${AGENT_LLMS_TXT} and ${AGENT_SITEMAP}.

## Start here

- [Explore interactive simulations](${siteUrl}/simulations): adjust parameters and watch algorithms run.
- [Read ML articles](${siteUrl}/learn): visual explanations from beginner to advanced.
- [Browse cheatsheets](${siteUrl}/cheatsheets): scikit-learn parameters, snippets, and pitfalls.
- [Follow the learning resources](${siteUrl}/resources): a structured machine learning path.
- [Compare ML models](${siteUrl}/model-comparison): practical trade-offs between model families.
- [About ${siteName}](${siteUrl}/about) and [contact](${siteUrl}/contact).

## What makes ${siteName} different

Every topic pairs an explanation with an interactive simulation. Instead of reading that a high learning rate diverges, you can watch it happen. Instead of memorizing the sigmoid curve, you can move its weight and bias and see the probabilities change. The site is free, requires no account, and works on desktop and mobile.

## Site facts

- Product: interactive machine learning simulations and tutorials.
- Audience: students, developers, and curious learners.
- Price: free, no signup required.
- Contact: ${AGENT_CONTACT_URL}
`;

function listSimulations(): string {
  return Object.entries(simulationMetadata)
    .map(([slug, meta]) => `- [${meta.title}](${siteUrl}/simulations/${slug}) — ${meta.description}`)
    .join("\n");
}

function listArticles(): string {
  return Object.entries(articleMetadata)
    .map(([slug, meta]) => `- [${meta.title}](${siteUrl}/learn/${slug}) — ${meta.description}`)
    .join("\n");
}

function listCheatsheets(): string {
  return Object.entries(cheatsheetMetadata)
    .map(([slug, meta]) => `- [${meta.title}](${siteUrl}/cheatsheets/${slug}) — ${meta.description}`)
    .join("\n");
}

function footer(): string {
  return `\n## More from ${siteName}\n\n- [Home](${siteUrl}/)\n- [All simulations](${siteUrl}/simulations)\n- [All articles](${siteUrl}/learn)\n- [llms.txt](${AGENT_LLMS_TXT})\n- [Sitemap](${AGENT_SITEMAP})\n`;
}

function simulationBody(slug: string): MarkdownDocument | undefined {
  const meta = simulationMetadata[slug];
  if (!meta) return undefined;
  const detail = simulationDetails[slug];
  const objectives = detail?.objectives.length
    ? `\n## What you can explore\n\n${detail.objectives.map((item) => `- ${item}`).join("\n")}\n`
    : "";
  const article = detail?.articleSlug && articleMetadata[detail.articleSlug]
    ? `\n- [Read the companion article](${siteUrl}/learn/${detail.articleSlug})`
    : "";
  const cheatsheet = detail?.cheatsheetSlug && cheatsheetMetadata[detail.cheatsheetSlug]
    ? `\n- [Open the scikit-learn cheatsheet](${siteUrl}/cheatsheets/${detail.cheatsheetSlug})`
    : "";

  return {
    status: 200,
    body: `# ${meta.title}\n\n${meta.description}\n\n${detail?.overview ?? ""}\n${objectives}\n## Links\n\n- [Open the interactive simulation](${siteUrl}/simulations/${slug})${article}${cheatsheet}\n- [Browse all simulations](${siteUrl}/simulations)\n${footer()}`,
  };
}

function articleBody(slug: string): MarkdownDocument | undefined {
  const meta = articleMetadata[slug];
  if (!meta) return undefined;
  const simulation = Object.entries(simulationDetails).find(
    ([, detail]) => detail.articleSlug === slug,
  )?.[0];

  return {
    status: 200,
    body: `# ${meta.title}\n\n${meta.description}\n\nBy ${meta.author}.\n\nRead the full visual explanation: [${meta.title}](${siteUrl}/learn/${slug}).\n${simulation ? `\nTry the interactive simulation: [${simulationMetadata[simulation]?.title ?? simulation}](${siteUrl}/simulations/${simulation}).\n` : ""}${footer()}`,
  };
}

function cheatsheetBody(slug: string): MarkdownDocument | undefined {
  const meta = cheatsheetMetadata[slug];
  if (!meta) return undefined;
  return {
    status: 200,
    body: `# ${meta.title}\n\n${meta.description}\n\nRead the full cheatsheet with parameters, copy-paste snippets, variants, pitfalls, and sources: [${meta.title}](${siteUrl}/cheatsheets/${slug}).\n${footer()}`,
  };
}

function notFound(pathname: string): MarkdownDocument {
  return {
    status: 404,
    body: `# Page not found\n\nThe path \`${pathname}\` does not exist on ${siteName}. It may have been moved or removed.\n\n## Where to go instead\n\n- [Machine-readable site guide (llms.txt)](${AGENT_LLMS_TXT})\n- [XML sitemap](${AGENT_SITEMAP})\n- [Browse all simulations](${siteUrl}/simulations)\n- [Read ML articles](${siteUrl}/learn)\n- [Go to the homepage](${siteUrl}/)\n`,
  };
}

/**
 * Returns a Markdown representation for a public path, or undefined when the
 * path should be served by Next.js HTML handling. Unknown paths return a 404
 * Markdown document with recovery links.
 */
export function markdownForPath(pathname: string): MarkdownDocument {
  const clean = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  const parts = clean.split("/").filter(Boolean);

  if (clean === "/") return { status: 200, body: homeBody };

  if (clean === "/about") {
    return {
      status: 200,
      body: `# About ${siteName}\n\n${siteName} is a free platform for learning machine learning through interactive visualizations. It exists because most ML resources hide what algorithms are actually doing behind equations and code snippets. ${siteName} shows, rather than only tells: watch gradient descent converge, see decision boundaries form, and observe how changing parameters affects results in real time.\n\n## Who it is for\n\nStudents preparing for exams or supplementing coursework, developers understanding ML beyond library calls, and curious learners who want intuition without advanced math prerequisites.\n\n## Principles\n\n- Visual intuition before formal mathematics.\n- Simple examples before real-world complexity.\n- Failure cases matter as much as successes.\n- Free and accessible to everyone.\n\n## Privacy\n\nThe site requires no account. Vercel Analytics and Speed Insights provide privacy-friendly page analytics with no advertising trackers or cross-site cookies. Newsletter addresses are stored by Kit only to send new-article alerts, and every email includes a one-click unsubscribe link. Quiz answers and preferences live in browser localStorage and can be erased by clearing site data.\n\nRead the full page: [About ${siteName}](${siteUrl}/about)\n${footer()}`,
    };
  }

  if (clean === "/privacy") {
    return {
      status: 200,
      body: `# Privacy at ${siteName}\n\nThe site requires no account. Privacy-friendly Vercel Analytics and Speed Insights show which articles help learners; there are no advertising trackers and no cross-site cookies. Newsletter addresses are stored by Kit solely to send new-article alerts and are never sold. Quiz answers and preferences live in browser localStorage and can be erased by clearing site data.\n\nFull privacy details are in the privacy section of the [About page](${siteUrl}/about#privacy).\n${footer()}`,
    };
  }

  if (clean === "/contact") {
    return {
      status: 200,
      body: `# Contact ${siteName}\n\n${siteName} is maintained by a small independent team. Use the public GitHub issue tracker for bug reports, content corrections, broken simulations, accessibility feedback, and feature requests. Opening an issue keeps the conversation searchable for other learners and lets us link fixes to the exact page you are reporting.\n\nBefore filing an issue, include the page URL, what you expected to happen, what actually happened, and your browser or device if the problem is visual. For simulation bugs, mention the parameter values and steps that reproduce the problem. We read every report and prioritize correctness and accessibility issues first.\n\n- [Open an issue on GitHub](${AGENT_GITHUB_ISSUES})\n- [Read the sitemap](${AGENT_SITEMAP})\n- [Machine-readable site guide](${AGENT_LLMS_TXT})\n${footer()}`,
    };
  }

  if (clean === "/simulations") {
    return {
      status: 200,
      body: `# Interactive ML Simulations\n\nAdjust parameters and watch machine learning algorithms run. Each simulation pairs a visual model with a short explanation of what to look for.\n\n${listSimulations()}\n${footer()}`,
    };
  }

  if (clean === "/learn") {
    return {
      status: 200,
      body: `# ML Articles and Tutorials\n\nVisual, in-depth explanations of machine learning concepts. Every article links to related simulations and cheatsheets where available.\n\n${listArticles()}\n${footer()}`,
    };
  }

  if (clean === "/cheatsheets") {
    return {
      status: 200,
      body: `# ML Cheatsheets\n\nCopy-paste scikit-learn parameters, snippets, tuning tips, and pitfalls for each model family.\n\n${listCheatsheets()}\n${footer()}`,
    };
  }

  if (clean === "/resources") {
    return {
      status: 200,
      body: `# Machine Learning Resources\n\nA structured path from intuition and mathematics through APIs, coding, deep learning, LLM applications, MLOps, and portfolio projects. The browser view includes phases, lessons, embedded videos, and progress tracking.\n\nOpen the full learning path: [${siteName} Resources](${siteUrl}/resources)\n${footer()}`,
    };
  }

  if (clean.startsWith("/resources/")) {
    return {
      status: 200,
      body: `# Machine Learning Resource Phase\n\nThis page is part of the structured ${siteName} learning path. It contains lessons, videos, and references for one phase of the curriculum.\n\nOpen the full learning path: [${siteName} Resources](${siteUrl}/resources)\n${footer()}`,
    };
  }

  if (clean === "/model-comparison") {
    return {
      status: 200,
      body: `# Compare Machine Learning Models\n\nChoose models and subtypes and compare them like a specification sheet: right use case, strengths, trade-offs, important parameters, alternatives, and practical tips.\n\nOpen the interactive comparison: [Compare ML models](${siteUrl}/model-comparison)\n${footer()}`,
    };
  }

  if (clean === "/sitemap-page") {
    return {
      status: 200,
      body: `# ${siteName} Sitemap\n\n## Simulations\n\n${listSimulations()}\n\n## Articles\n\n${listArticles()}\n\n## Cheatsheets\n\n${listCheatsheets()}\n\n## Site\n\n- [About](${siteUrl}/about)\n- [Contact](${siteUrl}/contact)\n- [Resources](${siteUrl}/resources)\n- [Model comparison](${siteUrl}/model-comparison)\n- [XML sitemap](${AGENT_SITEMAP})\n`,
    };
  }

  if (parts[0] === "simulations" && parts.length === 2) {
    return simulationBody(parts[1]) ?? notFound(clean);
  }

  if (parts[0] === "learn" && parts.length === 2) {
    return articleBody(parts[1]) ?? notFound(clean);
  }

  if (parts[0] === "cheatsheets" && parts.length === 2) {
    return cheatsheetBody(parts[1]) ?? notFound(clean);
  }

  return notFound(clean);
}
