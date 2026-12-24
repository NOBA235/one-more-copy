// Captures real Chrome screenshots of One More Copy at 1440px, 768px, and 360px
// across key states (live 3-origin connected, 4-step handoff chain, Hill excluded -> NET4,
// How we know drawer, Save Proposal / Printable Handoff Sheet, and peer board sites).

import { mkdir, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { CdpBrowser, startThreeSitesWithLogs } from "./cdp-helper.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "screenshots");

await mkdir(OUT_DIR, { recursive: true });
const logDir = await mkdtemp(path.join(os.tmpdir(), "omc-shot-logs-"));
const servers = await startThreeSitesWithLogs(ROOT, logDir);
const browser = await CdpBrowser.launch({ width: 1440, height: 900 });

try {
  // 1. Desktop 1440px — Live 3-origin connected (OS3 = 4, NET4 = 2, CPP5 = 1)
  await browser.setViewport(1440, 900);
  await browser.goto("http://127.0.0.1:8080/", 1200);
  await browser.waitFor(() => browser.eval(`Boolean(window.__nsweb?.engine?.top)`));
  await browser.screenshot(path.join(OUT_DIR, "01-live-initial-preconsent-1440.png"));

  // Approve Hill Book Bank & River Exchange live across origins!
  await browser.eval(`
    (() => {
      const cards = [...document.querySelectorAll('.board-card')];
      cards.find(c => c.textContent.includes('Hill Book Bank')).querySelector('button.btn-primary').click();
      cards.find(c => c.textContent.includes('River Exchange')).querySelector('button.btn-primary').click();
    })()
  `);
  await browser.waitFor(() =>
    browser.eval(`document.body.textContent.includes('Operating Systems (OS3) has 1 direct request, yet could reach 4 students')`),
  );
  await new Promise((r) => setTimeout(r, 400));
  await browser.screenshot(path.join(OUT_DIR, "02-hero-connected-1440.png"));
  await browser.screenshot(path.join(OUT_DIR, "03-full-connected-1440.png"), { fullPage: true });

  // 2. Exclude Hill Book Bank -> NET4 becomes winner (2)
  await browser.eval(`
    (() => {
      const cards = [...document.querySelectorAll('.board-card')];
      cards.find(c => c.textContent.includes('Hill Book Bank')).querySelector('button.btn-chip').click();
      window.scrollTo(0, 0);
    })()
  `);
  await browser.waitFor(() =>
    browser.eval(`document.body.textContent.includes('Without Hill Book Bank, Computer Networks (NET4) becomes the strongest option')`),
  );
  await new Promise((r) => setTimeout(r, 350));
  await browser.screenshot(path.join(OUT_DIR, "04-hill-excluded-net4-wins-1440.png"));

  // Re-include Hill Book Bank
  await browser.eval(`
    (() => {
      const cards = [...document.querySelectorAll('.board-card')];
      cards.find(c => c.textContent.includes('Hill Book Bank')).querySelector('button.btn-chip').click();
    })()
  `);
  await browser.waitFor(() =>
    browser.eval(`document.body.textContent.includes('Operating Systems (OS3) has 1 direct request, yet could reach 4 students')`),
  );

  // 3. "How we know" provenance drawer
  await browser.eval(`
    [...document.querySelectorAll('.masthead__actions button')].find(b => b.textContent.includes('How we know')).click()
  `);
  await new Promise((r) => setTimeout(r, 300));
  await browser.screenshot(path.join(OUT_DIR, "05-how-we-know-drawer-1440.png"));
  await browser.eval(`document.querySelector('.evidence-drawer button').click()`);
  await new Promise((r) => setTimeout(r, 200));

  // 4. Tablet 768px & Mobile 360px responsive verification
  await browser.setViewport(768, 1024);
  await browser.eval(`window.scrollTo(0, 0)`);
  await new Promise((r) => setTimeout(r, 300));
  await browser.screenshot(path.join(OUT_DIR, "06-tablet-768.png"));

  await browser.setViewport(360, 800);
  await browser.eval(`window.scrollTo(0, 0)`);
  await new Promise((r) => setTimeout(r, 300));
  await browser.screenshot(path.join(OUT_DIR, "07-mobile-360.png"));

  // 5. Peer board sites (Hill Book Bank & River Exchange) at 1440px
  await browser.setViewport(1440, 900);
  await browser.goto("http://localhost:8081/", 1000);
  await browser.screenshot(path.join(OUT_DIR, "08-peer-hill-book-bank-1440.png"));

  await browser.goto("http://[::1]:8083/", 1000);
  await browser.screenshot(path.join(OUT_DIR, "09-peer-river-exchange-1440.png"));

  console.log(`Captured 9 browser screenshots in ${OUT_DIR}`);
} finally {
  await browser.close();
  servers.stop();
  await rm(logDir, { recursive: true, force: true });
}
