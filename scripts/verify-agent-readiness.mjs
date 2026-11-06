#!/usr/bin/env node
/**
 * Agent-readiness verification for ML Simulations.
 *
 * Runs against a real server (production build preferred) and checks the
 * behaviors the Ora audit scores: raw-HTML content, Markdown negotiation,
 * Markdown 404s, llms.txt guidance, trust pages, and Organization JSON-LD.
 *
 * Usage:
 *   next build && next start -p 4311
 *   VERIFY_BASE_URL=http://127.0.0.1:4311 node scripts/verify-agent-readiness.mjs
 */
import assert from "node:assert/strict";

const BASE = process.env.VERIFY_BASE_URL ?? "http://127.0.0.1:4311";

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

async function get(path, accept) {
  const headers = accept ? { Accept: accept } : {};
  const response = await fetch(`${BASE}${path}`, { headers, redirect: "follow" });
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

console.log(`\n${passed} passed, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
