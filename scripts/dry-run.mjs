import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const baseURL = process.env.MERCURY_QA_URL || "http://127.0.0.1:4173/";
const outputRoot = path.resolve(".qa-v3");
const report = { baseURL, generatedAt: new Date().toISOString(), runs: [] };

await fs.mkdir(outputRoot, { recursive: true });
const temporaryRoot = path.join(outputRoot, "browser-tmp");
await fs.mkdir(temporaryRoot, { recursive: true });
process.env.TMPDIR = temporaryRoot;
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.MERCURY_CHROMIUM_PATH || undefined
});

try {
  await runViewport({ name: "desktop", width: 1440, height: 900 });
  await runViewport({ name: "mobile", width: 390, height: 844 });
  await runReducedMotion();
  await fs.writeFile(path.join(outputRoot, "metrics.json"), JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}

async function runViewport(viewport) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference"
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];

  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });
  page.on("pageerror", (error) => consoleErrors.push(error.message));
  page.on("requestfailed", (request) => {
    failedRequests.push({ url: request.url(), reason: request.failure()?.errorText || "unknown" });
  });

  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.fonts.status === "loaded", null, { timeout: 15000 });
  await page.waitForFunction(() => window.gsap && window.ScrollTrigger, null, { timeout: 20000 });

  const frames = [];
  const introTimes = [280, 900, 1620, 2080, 2520, 3180];
  let elapsed = 0;
  for (const time of introTimes) {
    await page.waitForTimeout(time - elapsed);
    elapsed = time;
    const file = `${viewport.name}-intro-${String(time).padStart(4, "0")}.png`;
    await page.screenshot({ path: path.join(outputRoot, file) });
    frames.push(await collectFrame(page, file, `intro-${time}ms`));
  }

  await page.waitForFunction(() => window.ScrollTrigger.getAll().length > 0, null, { timeout: 15000 });
  const storyProgresses = [0.02, 0.12, 0.34, 0.43, 0.51, 0.58, 0.64, 0.71, 0.76, 0.82, 0.86, 0.94, 0.995];
  for (const progress of storyProgresses) {
    await setStoryProgress(page, progress);
    const file = `${viewport.name}-story-${String(Math.round(progress * 1000)).padStart(4, "0")}.png`;
    await page.screenshot({ path: path.join(outputRoot, file) });
    frames.push(await collectFrame(page, file, `story-${progress}`));
  }

  report.runs.push({ viewport, consoleErrors, failedRequests, frames });
  await context.close();
}

async function setStoryProgress(page, progress) {
  await page.evaluate((targetProgress) => {
    const trigger = window.ScrollTrigger.getAll()[0];
    const targetY = trigger.start + (trigger.end - trigger.start) * targetProgress;
    window.scrollTo(0, targetY);
  }, progress);
  await page.waitForTimeout(1150);
}

async function collectFrame(page, file, label) {
  return page.evaluate(({ screenshot, frameLabel }) => {
    const root = document.querySelector("#mercury-hero");
    const rect = (selector) => {
      const element = document.querySelector(selector);
      if (!element) return null;
      const box = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        x: +box.x.toFixed(2),
        y: +box.y.toFixed(2),
        width: +box.width.toFixed(2),
        height: +box.height.toFixed(2),
        opacity: style.opacity,
        visibility: style.visibility,
        transform: style.transform
      };
    };

    return {
      screenshot,
      label: frameLabel,
      scrollY: Math.round(window.scrollY),
      phase: root?.dataset.phase,
      fontDisplay: getComputedStyle(document.querySelector("#hero-title")).fontFamily,
      chapter: document.querySelector(".chapter-index__name")?.textContent,
      burden: document.querySelector(".burden-value")?.textContent,
      drop: rect(".mercury-drop"),
      introCopy: rect(".hero-copy--intro"),
      history: rect(".scene--history"),
      underwater: rect(".scene--underwater"),
      heroFish: rect(".fish--hero"),
      table: rect(".scene--table"),
      finalCopy: rect(".hero-copy--final")
    };
  }, { screenshot: file, frameLabel: label });
}

async function runReducedMotion() {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce"
  });
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.screenshot({ path: path.join(outputRoot, "reduced-motion.png") });
  const state = await page.evaluate(() => ({
    isStatic: document.querySelector("#mercury-hero")?.classList.contains("is-static"),
    tableVisible: getComputedStyle(document.querySelector(".scene--table")).visibility,
    finalVisible: getComputedStyle(document.querySelector(".hero-copy--final")).visibility
  }));
  report.reducedMotion = { state, errors };
  await context.close();
}

console.log(`Dry run complete: ${path.join(outputRoot, "metrics.json")}`);
