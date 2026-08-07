#!/usr/bin/env node
/**
 * Renders each CV page to a PDF — the scripted equivalent of opening the page
 * and hitting Print.
 *
 * The CV pages are laid out on hard 794 x 1123 px sheets with a matching
 * `@page` box (src/components/career/cv-sheet.component.tsx), so there is
 * nothing to fit here: `preferCSSPageSize` takes the page size straight from
 * the document and one sheet becomes one page.
 *
 * Usage:
 *   npm run cv:pdf
 *   node scripts/generate-cv-pdfs.mjs [outDir]
 *   ./scripts/generate-cv-pdfs.mjs [outDir]
 *
 * Env:
 *   CV_PDF_BASE_URL   server to render from (default http://localhost:3000).
 *                     If nothing is listening there, `next dev` is started for
 *                     the run and shut down afterwards.
 *   CHROME_PATH       Chrome executable, if not in the default macOS location.
 */
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import puppeteer from "puppeteer-core";

/**
 * The three CVs are one document written for three readers, so the file name
 * carries the reader — a recruiter sees `..._AI_Engineer.pdf`, not `..._v3`.
 * The canonical, unabridged one carries no suffix at all.
 *
 * These names are the download targets in
 * src/components/career/subheader/cv-versions-sub-header.component.tsx — change
 * one and change the other.
 */
const CVS = [
  { route: "/career/cv/hand-crafted", version: "" },
  { route: "/career/cv/full-stack-engineer", version: "Full_Stack" },
  { route: "/career/cv/ai-engineer", version: "AI_Engineer" },
];

const BASE_URL = (
  process.env.CV_PDF_BASE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");
const OUT_DIR = path.resolve(process.argv[2] ?? "public/files/cv");
const CHROME_PATH =
  process.env.CHROME_PATH ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const isServerUp = async () => {
  try {
    await fetch(BASE_URL, { signal: AbortSignal.timeout(2000) });
    return true;
  } catch {
    return false;
  }
};

/** Start `next dev` and wait for it to answer. Returns a stop function. */
const startDevServer = async () => {
  const port = new URL(BASE_URL).port || "3000";
  console.log(`No server on ${BASE_URL} — starting next dev...`);
  const server = spawn("npm", ["run", "dev", "--", "--port", port], {
    cwd: process.cwd(),
    stdio: "ignore",
    detached: false,
  });

  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw new Error("next dev exited early");
    if (await isServerUp()) {
      console.log("Dev server is up.");
      return () => server.kill("SIGTERM");
    }
    await sleep(1000);
  }
  server.kill("SIGTERM");
  throw new Error(`Dev server did not come up on ${BASE_URL} within 60s`);
};

const renderCv = async (browser, { route, version }) => {
  const url = `${BASE_URL}${route}`;
  const file = path.join(
    OUT_DIR,
    `CV_Evgenii_Perminov${version ? `_${version}` : ""}.pdf`,
  );
  const page = await browser.newPage();
  try {
    // The sheets are wider than a default viewport; give the page room so
    // nothing lays out against a narrow width before printing.
    await page.setViewport({ width: 1280, height: 1400 });
    const response = await page.goto(url, {
      waitUntil: "networkidle0",
      timeout: 60000,
    });
    if (!response?.ok()) {
      throw new Error(`${url} returned ${response?.status() ?? "no response"}`);
    }
    // Webfonts are self-hosted by next/font, but they still load async — a PDF
    // taken before they swap in is the fallback face, silently wrong.
    await page.evaluate(() => document.fonts.ready);
    // The dev-tools indicator is a top-level custom element outside the app
    // tree, so no `print:hidden` in the components reaches it — left alone it
    // prints onto the first sheet.
    await page.addStyleTag({
      content: "nextjs-portal, #__next-build-watcher { display: none !important; }",
    });
    await page.emulateMediaType("print");

    const pdf = await page.pdf({
      preferCSSPageSize: true,
      printBackground: true,
      // The sheet is the page: no browser headers, no extra margin.
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      displayHeaderFooter: false,
    });
    await writeFile(file, pdf);
    console.log(`✓ ${route} → ${path.relative(process.cwd(), file)}`);
  } finally {
    await page.close();
  }
};

const main = async () => {
  await mkdir(OUT_DIR, { recursive: true });

  const stopServer = (await isServerUp()) ? null : await startDevServer();
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
  });

  try {
    for (const cv of CVS) {
      await renderCv(browser, cv);
    }
  } finally {
    await browser.close();
    stopServer?.();
  }
};

main().catch((error) => {
  console.error(`Failed to generate CV PDFs: ${error.message}`);
  process.exit(1);
});
