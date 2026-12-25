#!/usr/bin/env node
/**
 * Agent-readiness & content-sync verification for ML Simulations.
 *
 * Always checks that lib/metadata.ts, lib/cheatsheets.ts, lib/resources.ts,
 * lib/model-comparison.ts, README.md, and public/llms.txt stay in sync.
 * When run without `--sync-only`, also runs live HTTP checks against a real
 * server (production build preferred).
 *
 * Usage:
 *   node scripts/verify-agent-readiness.mjs --sync-only
 *   next build && next start -p 4311
 *   VERIFY_BASE_URL=http://127.0.0.1:4311 node scripts/verify-agent-readiness.mjs
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.env.VERIFY_BASE_URL ?? "http://127.0.0.1:4311";
const SYNC_ONLY = process.argv.includes("--sync-only") || process.env.SYNC_ONLY === "1";

let passed = 0;
let failed = 0;

async function check(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`PASS  ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL  ${name}`);
    console.error(`      ${error instanceof Error ? error.message : error}`);
  }
}

function readRepoFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), "utf8");
}

function sliceBetween(source, startMarker, endMarker) {
  const start = source.indexOf(startMarker);
  assert.notEqual(start, -1, `Missing marker: ${startMarker}`);
  if (!endMarker) return source.slice(start);
  const end = source.indexOf(endMarker, start);
  assert.notEqual(end, -1, `Missing end marker: ${endMarker}`);
  return source.slice(start, end);
}

function extractTopLevelKeys(block) {
  return [...block.matchAll(/^\s{2}(?:"([^"]+)"|([a-z0-9-]+)):\s*\{/gm)].map(
    (m) => m[1] ?? m[2],
  );
}

function extractListings(block) {
  return [...block.matchAll(/id:\s*"([^"]+)",\s*\n\s*title:\s*"([^"]+)"/g)].map(
    (m) => ({ id: m[1], title: m[2] }),
  );
}

function loadCatalogStats() {
  const metadataSrc = readRepoFile("lib/metadata.ts");
  const cheatsheetsSrc = readRepoFile("lib/cheatsheets.ts");
  const resourcesSrc = readRepoFile("lib/resources.ts");
  const modelsSrc = readRepoFile("lib/model-comparison.ts");

  const simSlugs = extractTopLevelKeys(
    sliceBetween(metadataSrc, "export const simulationMetadata", "export const articleMetadata"),
  );
  const articleSlugs = extractTopLevelKeys(
    sliceBetween(metadataSrc, "export const articleMetadata", "export interface ArticleListing"),
  );
  const articleListings = extractListings(
    sliceBetween(metadataSrc, "export const articleListings", "export interface SimulationListing"),
  );
  const simulationListings = extractListings(
    sliceBetween(metadataSrc, "export const simulationListings"),
  );

  const cheatsheetSlugs = extractTopLevelKeys(
    sliceBetween(cheatsheetsSrc, "export const cheatsheets", "export const cheatsheetMetadata"),
  );

  const modulesBlock = sliceBetween(
    resourcesSrc,
    "export const resourceModules",
    "export const resourceSteps",
  );
  const phaseCount = (modulesBlock.match(/kicker:\s*"Phase/g) ?? []).length;

  const coreBlock = sliceBetween(modelsSrc, "const coreModels", "const familyProfiles");
  const extraBlock = sliceBetween(modelsSrc, "const extraModels", "const moreModels");
  const moreBlock = sliceBetween(modelsSrc, "const moreModels", "export const modelCatalog");
  const modelCount =
    (coreBlock.match(/\{\s*id:\s*"/g) ?? []).length +
    (extraBlock.match(/^\s*\["/gm) ?? []).length +
    (moreBlock.match(/^\s*\["/gm) ?? []).length;

  return {
    simSlugs,
    articleSlugs,
    articleListings,
    simulationListings,
    cheatsheetSlugs,
    phaseCount,
    modelCount,
  };
}

const catalog = loadCatalogStats();

await check("metadata and listing arrays stay 1-to-1", () => {
  assert.deepEqual(
    [...catalog.simulationListings.map((s) => s.id)].sort(),
    [...catalog.simSlugs].sort(),
    "simulationListings ids must match simulationMetadata keys",
  );
  assert.deepEqual(
    [...catalog.articleListings.map((a) => a.id)].sort(),
    [...catalog.articleSlugs].sort(),
    "articleListings ids must match articleMetadata keys",
  );
});

await check("every article has a matching cheatsheet", () => {
  const cheatsheetSet = new Set(catalog.cheatsheetSlugs);
  const missing = catalog.articleSlugs.filter((slug) => !cheatsheetSet.has(slug));
  assert.deepEqual(missing, [], `missing cheatsheets for articles: ${missing.join(", ")}`);
});

await check("public/llms.txt counts and URLs match catalog", () => {
  const llms = readRepoFile("public/llms.txt");

  const expectedCounts = [
    `${catalog.simSlugs.length} simulations`,
    `${catalog.articleSlugs.length} articles`,
    `${catalog.cheatsheetSlugs.length} cheatsheets`,
    `${catalog.phaseCount} curriculum phases`,
    `${catalog.modelCount} compared models`,
  ];
  for (const snippet of expectedCounts) {
    assert.ok(
      llms.includes(snippet),
      `public/llms.txt missing up-to-date count "${snippet}"`,
    );
  }

  const llmsSims = new Set(
    [...llms.matchAll(/https:\/\/mlsimulation\.vercel\.app\/simulations\/([a-z0-9-]+)/g)].map(
      (m) => m[1],
    ),
  );
  assert.deepEqual(
    [...llmsSims].sort(),
    [...catalog.simSlugs].sort(),
    "public/llms.txt simulation URLs out of sync with simulationMetadata",
  );

  const llmsArticles = new Set(
    [...llms.matchAll(/https:\/\/mlsimulation\.vercel\.app\/learn\/([a-z0-9-]+)/g)].map(
      (m) => m[1],
    ),
  );
  assert.deepEqual(
    [...llmsArticles].sort(),
    [...catalog.articleSlugs].sort(),
    "public/llms.txt article URLs out of sync with articleMetadata",
  );

  const llmsCheatsheets = new Set(
    [...llms.matchAll(/https:\/\/mlsimulation\.vercel\.app\/cheatsheets\/([a-z0-9-]+)/g)].map(
      (m) => m[1],
    ),
  );
  assert.deepEqual(
    [...llmsCheatsheets].sort(),
    [...catalog.cheatsheetSlugs].sort(),
    "public/llms.txt cheatsheet URLs out of sync with lib/cheatsheets.ts",
  );
});

await check("README.md counts and content tables match catalog", () => {
  const readme = readRepoFile("README.md");

  const expectedSnippets = [
    `${catalog.simSlugs.length} simulations`,
    `${catalog.articleSlugs.length} articles`,
    `${catalog.cheatsheetSlugs.length} cheatsheets`,
    `${catalog.phaseCount} curriculum phases`,
    `${catalog.modelCount} compared models`,
  ];
  for (const snippet of expectedSnippets) {
    assert.ok(
      readme.toLowerCase().includes(snippet.toLowerCase()),
      `README.md missing up-to-date count "${snippet}"`,
    );
  }

  for (const sim of catalog.simulationListings) {
    assert.ok(
      readme.includes(sim.title),
      `README.md missing simulation "${sim.title}"`,
    );
  }

  for (const article of catalog.articleListings) {
    assert.ok(
      readme.includes(article.title),
      `README.md missing article "${article.title}"`,
    );
  }
});

async function get(urlPath, accept) {
  const headers = accept ? { Accept: accept } : {};
  const response = await fetch(`${BASE}${urlPath}`, { headers, redirect: "follow" });
  const body = await response.text();
  return { response, body };
}

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function jsonLdDocuments(html) {
  const documents = [];
  const pattern = /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    try {
      documents.push(JSON.parse(match[1]));
    } catch {
      // Ignore malformed blocks; the Organization check reports the miss.
    }
  }
  return documents;
}

function findOrganization(documents) {
  for (const document of documents) {
    const graph = Array.isArray(document) ? document : document["@graph"] ?? [document];
    for (const node of graph) {
      if (node && (node["@type"] === "Organization" || node["@type"]?.includes?.("Organization"))) {
        return node;
      }
    }
  }
  return undefined;
}

if (!SYNC_ONLY) {
  await check("homepage serves meaningful raw HTML", async () => {
    const { response, body } = await get("/", "text/html");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/);
    assert.match(body, /<h1[\s>]/i, "expected an H1 in raw HTML");
    const text = visibleText(body);
    assert.ok(text.length >= 500, `expected >= 500 visible chars, got ${text.length}`);
    // Ora measures text against non-content markup; scripts and SVG are not
    // page content, so exclude them from the denominator.
    const contentMarkup = body
      .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
      .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ");
    const ratio = text.length / contentMarkup.length;
    console.log(
      `      home text ${text.length} chars, markup ${contentMarkup.length} bytes, ratio ${(ratio * 100).toFixed(1)}%`,
    );
    assert.ok(ratio >= 0.05, `expected content ratio >= 5%, got ${(ratio * 100).toFixed(1)}%`);
  });

  await check("simulation page has server-rendered content", async () => {
    const { response, body } = await get("/simulations/logistic-function", "text/html");
    assert.equal(response.status, 200);
    assert.match(body, /<h1[\s>]/i, "expected an H1 in raw HTML");
    const text = visibleText(body);
    assert.ok(text.length >= 500, `expected >= 500 visible chars, got ${text.length}`);
    assert.match(text, /About the/i);
  });

  await check("homepage negotiates Markdown", async () => {
    const { response, body } = await get("/", "text/markdown");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/markdown/);
    const vary = response.headers.get("vary") ?? "";
    assert.match(vary, /accept/i, `expected Vary: Accept, got "${vary}"`);
    assert.ok(body.trim().length > 500, "expected a substantial Markdown body");
    assert.match(body, /^# /, "expected the Markdown body to start with an H1");
  });

  await check("homepage still serves HTML for text/html", async () => {
    const { response, body } = await get("/", "text/html");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/);
    assert.match(body, /<h1[\s>]/i);
  });

  await check("unknown paths return a Markdown 404", async () => {
    const { response, body } = await get("/__ora-404-probe-verify", "text/markdown");
    assert.equal(response.status, 404);
    assert.match(response.headers.get("content-type") ?? "", /text\/markdown/);
    const vary = response.headers.get("vary") ?? "";
    assert.match(vary, /accept/i, `expected Vary: Accept, got "${vary}"`);
    assert.ok(body.length >= 20, "expected at least 20 characters of explanation");
    assert.match(body, /llms\.txt|sitemap/i, "expected a link to docs, sitemap, or llms.txt");
  });

  await check("llms.txt publishes when-to-use guidance", async () => {
    const { response, body } = await get("/llms.txt");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/plain/);
    assert.match(body, /^# ML Simulations/m);
    assert.match(body, /## When to use this site/i);
    assert.match(body, /Accept: text\/markdown/);
  });

  await check("contact page is a full trust anchor", async () => {
    const { response, body } = await get("/contact", "text/html");
    assert.equal(response.status, 200);
    const text = visibleText(body);
    assert.ok(text.length >= 500, `expected >= 500 visible chars, got ${text.length}`);
  });

  await check("about page still contains privacy content", async () => {
    const { response, body } = await get("/about", "text/html");
    assert.equal(response.status, 200);
    const text = visibleText(body);
    assert.ok(text.length >= 500, `expected >= 500 visible chars, got ${text.length}`);
    assert.match(text, /Privacy/);
  });

  await check("Organization JSON-LD is complete", async () => {
    const { body } = await get("/", "text/html");
    const organization = findOrganization(jsonLdDocuments(body));
    assert.ok(organization, "expected an Organization JSON-LD node");
    assert.ok(organization.description, "expected Organization.description");
    assert.ok(organization.contactPoint, "expected Organization.contactPoint");
    assert.ok(organization.address, "expected Organization.address");
  });

  await check("sitemap.xml lists contact and simulations", async () => {
    const { response, body } = await get("/sitemap.xml");
    assert.equal(response.status, 200);
    assert.match(body, /\/contact/);
    assert.match(body, /\/simulations\/logistic-function/);
  });

  await check("simulation pages negotiate Markdown", async () => {
    const { response, body } = await get("/simulations/logistic-function", "text/markdown");
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/markdown/);
    assert.match(body, /^# /);
    assert.match(body, /logistic/i);
  });

  await check("robots.txt still serves", async () => {
    const { response, body } = await get("/robots.txt");
    assert.equal(response.status, 200);
    assert.match(body, /Sitemap:/i);
  });
}

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
