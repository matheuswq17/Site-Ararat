import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://127.0.0.1:3302";
const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
async function check(width, height) {
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 600 });
  const errors = [];
  page.on("pageerror", err => errors.push(err.message));
  const center = sel => page.locator(sel).evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const frames = sel => page.locator(sel).evaluateAll(list => list.map(el => {
    const sample = document.createElement("canvas");
    sample.width = 70;
    sample.height = 48;
    sample.getContext("2d").drawImage(el, 0, 0, 70, 48);
    return sample.toDataURL();
  }));
  try {
    for (const [path, section, canvas, pause] of [
      ["/pt", ".mount", "#mountain", "#pauseMount"],
      ["/pt/pesquisa", ".coverPair", ".coverPair canvas", "#pauseCovers"],
    ]) {
      await page.goto(base + path);
      await page.waitForSelector(pause + "[title]");
      await center(section);
      await page.waitForTimeout(600);
      const first = await frames(canvas);
      await page.waitForTimeout(700);
      const next = await frames(canvas);
      assert.equal(first.length, path === "/pt" ? 1 : 2);
      next.forEach((f, i) => assert.notEqual(f === first[i], true, path + " quadro estático " + i));
      await page.locator(pause).click();
      await page.locator(pause + ".still").waitFor();
      const paused = await frames(canvas);
      await page.waitForTimeout(400);
      assert.deepEqual(await frames(canvas), paused);
      await page.locator(pause).click();
      await page.waitForTimeout(600);
      assert.notDeepEqual(await frames(canvas), paused);
      console.log(width, path, "anima, pausa e retoma");
    }
    await page.goto(base + "/pt/instituicoes");
    await page.waitForSelector("#pauseExam[title]");
    await center(".networkArt");
    // Registrar a inversão dos cinco símbolos durante mais de um ciclo.
    const seen = await page.evaluate(() => new Promise(resolve => {
      const nodes = [...document.querySelectorAll(".examNode .disc")];
      const events = [];
      function poll() {
        const index = nodes.findIndex(node => node.getAttribute("fill") === "#f5f5f3");
        if (index !== -1 && events.at(-1) !== index) events.push(index);
      }
      const timer = setInterval(poll, 60);
      setTimeout(() => {clearInterval(timer); resolve(events)}, 10400);
    }));
    console.log(width, "etapas", seen);
    assert(seen.length >= 6 && seen.every((id, i) => id === (seen[0] + i) % 5));
    const pos = () => page.locator(".flowSignal").getAttribute("transform");
    await page.locator("#pauseExam").click();
    const paused = await pos();
    await page.waitForTimeout(500);
    assert.equal(await pos(), paused);
    await page.locator("#pauseExam").click();
    await center("footer");
    await page.waitForTimeout(450);
    await center(".networkArt");
    await page.waitForTimeout(2000);
    assert.notEqual(await pos(), paused);
    await page.emulateMedia({reducedMotion:"reduce"});
    await page.waitForSelector("#pauseExam.still");
    const still = await pos();
    await page.waitForTimeout(900);
    assert.equal(await pos(), still);
    assert.deepEqual(errors, []);
    console.log(width, "fluxo retomado, movimento reduzido OK");
  } finally {
    await page.close();
  }
}
try { await Promise.all([check(1440,900),check(390,844)]); }
finally { await browser.close(); }
