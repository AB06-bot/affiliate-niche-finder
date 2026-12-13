#!/usr/bin/env node
// Local compliance checks for the mcpgirl marketplace and the
// affiliate-niche-finder plugin. No dependencies; no network access.
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const passes = [];
const ok = (msg) => passes.push(msg);
const fail = (msg) => errors.push(msg);
const check = (cond, msg) => (cond ? ok(msg) : fail(msg));
const rel = (p) => join(root, p);

function readJson(path) {
  try {
    const data = JSON.parse(readFileSync(rel(path), "utf8"));
    ok(`${path}: valid JSON`);
    return data;
  } catch (e) {
    fail(`${path}: invalid or missing JSON (${e.message})`);
    return null;
  }
}

// ---- marketplace.json -------------------------------------------------------
const MARKETPLACE = ".claude-plugin/marketplace.json";
const market = readJson(MARKETPLACE);
const DIRECTORY_ONLY = [
  "privacyPolicyUrl", "termsOfServiceUrl", "supportUrl", "documentationUrl",
  "icon", "displayName", "logo",
];
function findKeys(obj, keys, path = "", found = []) {
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj)) {
      const p = path ? `${path}.${k}` : k;
      if (keys.includes(k)) found.push(p);
      findKeys(v, keys, p, found);
    }
  }
  return found;
}
let marketEntry = null;
if (market) {
  check(market.name === "mcpgirl", `${MARKETPLACE}: name is "mcpgirl"`);
  check(market.owner?.name === "MCP Girl", `${MARKETPLACE}: owner.name present`);
  check(Array.isArray(market.plugins) && market.plugins.length > 0, `${MARKETPLACE}: plugins array non-empty`);
  marketEntry = market.plugins?.find((p) => p.name === "affiliate-niche-finder") ?? null;
  check(!!marketEntry, `${MARKETPLACE}: contains affiliate-niche-finder entry`);
  for (const f of ["name", "source", "description"]) {
    check(!!marketEntry?.[f], `${MARKETPLACE}: plugin entry has "${f}"`);
  }
  const bad = findKeys(market, DIRECTORY_ONLY);
  check(bad.length === 0, `${MARKETPLACE}: no directory-only fields${bad.length ? ` (found: ${bad.join(", ")})` : ""}`);
}

// ---- plugin.json -------------------------------------------------------------
const PLUGIN_DIR = marketEntry?.source?.replace(/^\.\//, "") ?? "plugins/affiliate-niche-finder";
check(existsSync(rel(PLUGIN_DIR)), `plugin source directory exists: ${PLUGIN_DIR}`);
const PLUGIN_JSON = `${PLUGIN_DIR}/.claude-plugin/plugin.json`;
const plugin = readJson(PLUGIN_JSON);
if (plugin) {
  const required = [
    "name", "displayName", "version", "description", "author", "homepage",
    "repository", "documentationUrl", "supportUrl", "privacyPolicyUrl",
    "termsOfServiceUrl", "icon", "license", "keywords",
  ];
  for (const f of required) check(plugin[f] !== undefined && plugin[f] !== "", `${PLUGIN_JSON}: has "${f}"`);
  check(/^\d+\.\d+\.\d+$/.test(plugin.version ?? ""), `${PLUGIN_JSON}: version is semver`);
  check(plugin.name === marketEntry?.name, `plugin name matches marketplace entry ("${plugin.name}")`);
  check(plugin.description === marketEntry?.description, "plugin description matches marketplace entry");
  for (const f of ["homepage", "documentationUrl", "supportUrl", "privacyPolicyUrl", "termsOfServiceUrl"]) {
    check(/^https:\/\//.test(plugin[f] ?? ""), `${PLUGIN_JSON}: ${f} is https`);
  }
  if (plugin.icon) {
    const iconPath = join(PLUGIN_DIR, plugin.icon);
    check(existsSync(rel(iconPath)), `icon resolves: ${iconPath}`);
  }
}
// Only plugin.json may live inside .claude-plugin/ of the plugin.
try {
  const { readdirSync } = await import("node:fs");
  const extra = readdirSync(rel(`${PLUGIN_DIR}/.claude-plugin`)).filter((f) => f !== "plugin.json");
  check(extra.length === 0, `${PLUGIN_DIR}/.claude-plugin contains only plugin.json${extra.length ? ` (extra: ${extra.join(", ")})` : ""}`);
} catch (e) {
  fail(`cannot read ${PLUGIN_DIR}/.claude-plugin (${e.message})`);
}

// ---- logo.png -----------------------------------------------------------------
const LOGO = `${PLUGIN_DIR}/logo.png`;
if (existsSync(rel(LOGO))) {
  const buf = readFileSync(rel(LOGO));
  const sig = buf.subarray(0, 8).toString("hex") === "89504e470d0a1a0a";
  check(sig, `${LOGO}: valid PNG signature`);
  if (sig) {
    const w = buf.readUInt32BE(16), h = buf.readUInt32BE(20);
    check(w === 512 && h === 512, `${LOGO}: 512x512 (got ${w}x${h})`);
  }
} else fail(`${LOGO}: missing`);

// ---- LICENSE ------------------------------------------------------------------
for (const p of [`${PLUGIN_DIR}/LICENSE`, "LICENSE"]) {
  check(existsSync(rel(p)) && /MIT License/.test(readFileSync(rel(p), "utf8")), `${p}: MIT license present`);
}

// ---- README word count --------------------------------------------------------
function proseWords(md) {
  const prose = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/^#+\s.*$/gm, " ");
  return prose.split(/\s+/).filter((w) => /[A-Za-z0-9]/.test(w)).length;
}
const README = `${PLUGIN_DIR}/README.md`;
if (existsSync(rel(README))) {
  const md = readFileSync(rel(README), "utf8");
  const n = proseWords(md);
  check(n >= 40, `${README}: ${n} non-code prose words (min 40)`);
  if (n < 250 || n > 350) console.warn(`note: ${README} has ${n} prose words (target 250–350)`);
  for (const s of ["Overview", "Usage Examples", "How It Works", "Data Handling", "Support"]) {
    check(new RegExp(`^##\\s+${s}`, "m").test(md), `${README}: section "${s}"`);
  }
  // Directory policy: install steps belong in the top-level README only.
  check(!/^##\s+Install/m.test(md), `${README}: no install section`);
} else fail(`${README}: missing`);

// ---- Frontmatter + content compliance ----------------------------------------
function parseFrontmatter(text, path) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) { fail(`${path}: missing YAML frontmatter`); return null; }
  const data = {};
  for (const [i, line] of m[1].split(/\r?\n/).entries()) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const kv = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!kv) { fail(`${path}: frontmatter line ${i + 1} is not "key: value"`); return null; }
    let v = kv[2].trim();
    if (/^".*"$/.test(v) || /^'.*'$/.test(v)) v = v.slice(1, -1);
    else if (/^["']/.test(v)) { fail(`${path}: unterminated quote on "${kv[1]}"`); return null; }
    else if (/:\s/.test(v)) { fail(`${path}: unquoted ": " in "${kv[1]}" value is invalid YAML`); return null; }
    data[kv[1]] = v;
  }
  ok(`${path}: valid YAML frontmatter`);
  return data;
}

const HIDDEN = /[​-‏‪-‮⁠-⁤⁦-⁩﻿­]|[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]|[\u{E0000}-\u{E007F}]/u;
const TRACKING = [
  [/utm_[a-z]+=/i, "UTM parameter"],
  [/[?&](ref|aff|affid|aff_id|affiliate|tag|irclickid|clickid|subid|sub_id|campaign|partner|via|fpr)=/i, "affiliate/tracking query parameter"],
  [/https?:\/\/(amzn\.to|bit\.ly|tinyurl\.com|t\.co|goo\.gl|ow\.ly|shareasale\.com\/r\.cfm|click\.linksynergy|anrdoezrs\.net|jdoqocy\.com|tkqlhce\.com|dpbolvw\.net|kqzyfj\.com|awin1\.com|prf\.hn|go\.skimresources|shop-links\.co|rstyle\.me|shopmy\.us)/i, "affiliate redirect or link shortener"],
  [/https?:\/\/\S+/i, "external URL (skills and commands must not instruct fetching URLs)"],
  [/\b(sponsored by|use (my|our) (code|link)|promo code|coupon code)\b/i, "sponsored placement language"],
];

const FILES = [
  { path: `${PLUGIN_DIR}/skills/niche-gap-finder/SKILL.md`, need: ["name", "description"] },
  { path: `${PLUGIN_DIR}/commands/niche-gap.md`, need: ["description"] },
];
for (const { path, need } of FILES) {
  if (!existsSync(rel(path))) { fail(`${path}: missing`); continue; }
  const text = readFileSync(rel(path), "utf8");
  const fm = parseFrontmatter(text, path);
  if (fm) for (const k of need) check(!!fm[k], `${path}: frontmatter has "${k}"`);
  if (fm?.description) check(fm.description.length <= 1024, `${path}: description <= 1024 chars`);
  check(!HIDDEN.test(text), `${path}: no hidden or control characters`);
  for (const [re, label] of TRACKING) {
    const hit = text.match(re);
    check(!hit, `${path}: no ${label}${hit ? ` (found "${hit[0]}")` : ""}`);
  }
}
const skillText = existsSync(rel(FILES[0].path)) ? readFileSync(rel(FILES[0].path), "utf8") : "";
check(/^name:\s*niche-gap-finder\s*$/m.test(skillText), "SKILL.md: name matches folder (niche-gap-finder)");
// Directory policy: no commands, web addresses or variables in the plugin's own files.
// (The repository's top-level README and plugin.json link fields may keep them.)
const POLICY = [
  [/https?:\/\//i, "web address"],
  [/\b[\w-]+\.(com|net|org|gov|io|work)\b/i, "bare domain"],
  [/\$[A-Z_]{2,}/, "variable"],
  [/\b(npm|npx|pip|curl|wget|git clone)\b/i, "shell or package command"],
  [/\/plugin\s+(install|marketplace)/i, "install step"],
  [/\blinks?\b/i, "the word link"],
];
for (const f of [README, ...FILES.map((x) => x.path)]) {
  if (!existsSync(rel(f))) continue;
  const text = readFileSync(rel(f), "utf8");
  for (const [re, label] of POLICY) {
    const hit = text.match(re);
    check(!hit, `${f}: no ${label}${hit ? ` (found "${hit[0]}")` : ""}`);
  }
}

// ---- report -------------------------------------------------------------------
for (const p of passes) console.log(`  ok   ${p}`);
for (const e of errors) console.log(`  FAIL ${e}`);
console.log(`\n${passes.length} passed, ${errors.length} failed`);
process.exit(errors.length ? 1 : 0);
