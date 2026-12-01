#!/usr/bin/env node
// The /ui-review screenshot set: what every reviewer reads, so their findings are comparable. Records, never asserts.
//
//   node capture.mjs --screens <run>/screens.json --out .ui-review-shots/<run> [--only a,b] [--base http://…]
//
// Per screen × theme × width it writes the first screen (fold.png), the page let out to its full height and capped
// (page.png), the visible text (text.txt), and the facts a reviewer would otherwise misread a picture by
// (facts.json): failed requests, console errors, broken images and sideways overflow.

import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { PAGE_CAP, emptyFacts, heightFor, plan, runSteps, shotName, summarise, validate } from './lib.mjs';

const { values: args } = parseArgs({
  options: {
    screens: { type: 'string' },
    out: { type: 'string' },
    only: { type: 'string' },
    base: { type: 'string' },
    concurrency: { type: 'string', default: '3' },
  },
});

if (!args.screens || !args.out) {
  console.error('Usage: node capture.mjs --screens <screens.json> --out <folder> [--only a,b] [--base <url>]');
  process.exit(2);
}

/** The project's own Playwright first, then the cache folder the skill installs into. */
function loadPlaywright() {
  const bases = [join(process.cwd(), 'package.json'), join(homedir(), '.cache', 'ui-review', 'package.json')];
  for (const base of bases) {
    for (const id of ['playwright', '@playwright/test']) {
      try {
        return createRequire(base)(id);
      } catch {
        // try the next one
      }
    }
  }
  console.error(
    'Playwright isn\'t installed here. Install it outside the project with:\n' +
      '  npm install --prefix "$HOME/.cache/ui-review" playwright\n' +
      '  npx --prefix "$HOME/.cache/ui-review" playwright install chromium',
  );
  process.exit(2);
}

const config = JSON.parse(readFileSync(args.screens, 'utf8'));
if (args.base) config.baseURL = args.base;
const problems = validate(config);
if (problems.length) {
  console.error(`screens.json has problems:\n- ${problems.join('\n- ')}`);
  process.exit(2);
}

const OUT = resolve(args.out);
const DEVICES = join(OUT, '_devices');
mkdirSync(DEVICES, { recursive: true });
const { chromium } = loadPlaywright();
const browser = await chromium.launch();

/** Applies a device's localStorage values and the theme before any page script runs. */
async function prepare(context, deviceName, theme) {
  const storage = { ...(config.devices?.[deviceName]?.localStorage ?? {}) };
  const t = config.theme;
  if (t?.localStorageKey) storage[t.localStorageKey] = t.values?.[theme] ?? theme;
  if (Object.keys(storage).length) {
    await context.addInitScript((pairs) => {
      for (const [k, v] of Object.entries(pairs)) localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    }, storage);
  }
}

/** Runs each device's setup once (sign in, seed) and saves its storage, IndexedDB included where supported. */
async function setUpDevices(jobs) {
  const states = {};
  const needed = new Set(jobs.map((j) => j.device));
  for (const name of needed) {
    const device = config.devices?.[name];
    if (!device?.setup) continue;
    const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
    await prepare(context, name, 'light');
    const page = await context.newPage();
    await page.goto(new URL(device.start ?? '/', config.baseURL).href, { waitUntil: 'domcontentloaded' });
    await runSteps(page, device.setup, config.baseURL);
    await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => undefined);
    const path = join(DEVICES, `${name}.json`);
    try {
      await context.storageState({ path, indexedDB: true });
    } catch {
      await context.storageState({ path });
    }
    states[name] = path;
    await context.close();
    console.log(`device "${name}" set up`);
  }
  return states;
}

/** Waits for fonts, the network and every image, lazy ones included, so nothing is shot half-loaded. */
async function settle(page, facts) {
  await page.waitForLoadState('domcontentloaded');
  for (const selector of config.waitGone ?? []) {
    await page.waitForFunction((s) => !document.querySelector(s), selector, { timeout: 15_000 }).catch(() => undefined);
  }
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle', { timeout: 8_000 }).catch(() => undefined);
  await loadImages(page);
  await page.waitForTimeout(600);
  facts.brokenImages = await page.evaluate(() =>
    [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc || img.src),
  );
  facts.overflowX = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
}

async function loadImages(page) {
  await page.evaluate(async () => {
    const pending = [...document.images]
      .map((img) => {
        img.loading = 'eager';
        return img;
      })
      .filter((img) => !img.complete)
      .map(
        (img) =>
          new Promise((done) => {
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
          }),
      );
    await Promise.race([Promise.all(pending), new Promise((done) => setTimeout(done, 8_000))]);
  });
}

/**
 * Lets the page out to its full height for the page shot. An app shell that scrolls inside an element rather than
 * the document would otherwise be shot one window tall. Side-effect, not a bug: chrome pinned to the window stops
 * short or lands mid-page in the page shot.
 */
async function stretch(page) {
  if (config.stretchCss) {
    await page.addStyleTag({ content: config.stretchCss });
    return;
  }
  await page.evaluate(() => {
    const doc = document.scrollingElement ?? document.documentElement;
    if (doc.scrollHeight > window.innerHeight + 1) return;
    let best = null;
    for (const el of document.querySelectorAll('body *')) {
      if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY)) continue;
      if (el.scrollHeight - el.clientHeight <= 1 || el.clientHeight < window.innerHeight * 0.4) continue;
      if (!best || el.scrollHeight > best.scrollHeight) best = el;
    }
    if (!best) return;
    const loosen = (el) => {
      el.style.setProperty('height', 'auto', 'important');
      el.style.setProperty('max-height', 'none', 'important');
      el.style.setProperty('overflow', 'visible', 'important');
    };
    for (let el = best; el; el = el.parentElement) loosen(el);
  });
}

async function shoot(page, name, facts) {
  const file = (kind) => join(OUT, `${name}__${kind}`);
  await page.screenshot({ path: file('fold.png'), animations: 'disabled' });
  await stretch(page);
  await page.waitForTimeout(300);
  await loadImages(page);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const width = page.viewportSize().width;
  await page.screenshot({
    path: file('page.png'),
    fullPage: true,
    clip: { x: 0, y: 0, width, height: Math.min(height, PAGE_CAP) },
    animations: 'disabled',
  });
  const text = await page.evaluate(() => (document.querySelector('main') ?? document.body).innerText.slice(0, 4000));
  writeFileSync(file('text.txt'), text);
}

async function capture(job, states) {
  const { screen, theme, width, device } = job;
  const name = shotName(screen, theme, width);
  const facts = emptyFacts();
  const context = await browser.newContext({
    viewport: { width, height: heightFor(width) },
    storageState: states[device],
    colorScheme: theme === 'dark' ? 'dark' : 'light',
    reducedMotion: 'reduce',
  });
  await prepare(context, device, theme);
  const page = await context.newPage();
  page.on('console', (msg) => {
    if (msg.type() === 'error') facts.consoleErrors.push(msg.text().slice(0, 300));
  });
  page.on('pageerror', (error) => facts.consoleErrors.push(`Uncaught: ${String(error.message).slice(0, 300)}`));
  page.on('requestfailed', (req) => {
    if (req.url().startsWith('data:')) return;
    facts.failedRequests.push(`${req.method()} ${req.url()} (${req.failure()?.errorText ?? 'failed'})`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) facts.failedRequests.push(`${res.status()} ${res.request().method()} ${res.url()}`);
  });
  try {
    await page.goto(new URL(screen.path, config.baseURL).href, { waitUntil: 'domcontentloaded' });
    await runSteps(page, screen.steps, config.baseURL);
    await settle(page, facts);
    await shoot(page, name, facts);
  } catch (error) {
    facts.error = error.message.split('\n')[0];
    await page.screenshot({ path: join(OUT, `${name}__fold.png`) }).catch(() => undefined);
  }
  writeFileSync(join(OUT, `${name}__facts.json`), JSON.stringify(facts, null, 2));
  await context.close();
  console.log(`${facts.error ? 'FAILED' : 'shot  '} ${name}`);
  return { name, facts };
}

const jobs = plan(config, args.only?.split(',').map((s) => s.trim()));
const results = [];
try {
  const states = await setUpDevices(jobs);
  const queue = [...jobs];
  const workers = Array.from({ length: Math.max(1, Number(args.concurrency) || 1) }, async () => {
    while (queue.length) results.push(await capture(queue.shift(), states));
  });
  await Promise.all(workers);
} finally {
  await browser.close();
}

results.sort((a, b) => a.name.localeCompare(b.name));
writeFileSync(join(OUT, '_summary.txt'), summarise(results));
console.log(`\n${summarise(results)}`);
