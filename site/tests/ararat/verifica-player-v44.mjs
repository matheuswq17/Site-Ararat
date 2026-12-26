import { chromium } from "playwright";
import assert from "node:assert/strict";
const base = process.argv[2] || "http://127.0.0.1:3302";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
try {
  for (const [url, width, height, reduce] of [
    ["/pt/plataforma", 1440, 900, false],
    ["/pt/plataforma", 1366, 768, false],
    ["/pt/plataforma", 390, 844, false],
    ["/platform", 1280, 800, true],
    ["/es/plataforma", 320, 740, false],
  ]) {
    const page = await browser.newPage({
      viewport: { width, height },
      reducedMotion: reduce ? "reduce" : "no-preference",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultTimeout(6500);
    await page.goto(base + url + "#video", { waitUntil: "domcontentloaded" });
    const root = page.locator("#video"),
      video = root.locator("video");
    await root.locator(".ar-bar").waitFor();
    await page.waitForFunction(
      () => document.querySelector("#video video").readyState >= 1,
    );
    const read = () =>
      video.evaluate((v) => [
        v.currentTime,
        v.paused,
        v.muted,
        v.duration,
        v.error?.message,
      ]);
    console.log(url, width, await read(), errors);
    assert.equal(await root.locator(".ar-row").count(), 5);
    assert.equal((await read())[3], 32);
    assert.equal((await read())[2], true);
    if (reduce) {
      assert.equal((await read())[1], true);
      await root.locator(".ar-toggle").click();
    }
    await page.waitForFunction(
      () => document.querySelector("#video video").currentTime > 0.2,
    );
    await page.waitForFunction(
      () =>
        document.querySelector("#filmTitle").getBoundingClientRect().top >=
        document.querySelector("header .nav").getBoundingClientRect().bottom,
    );
    if (process.env.ARARAT_QA_DIR)
      await page.screenshot({
        path: process.env.ARARAT_QA_DIR + "/site" + width + ".jpg",
      });
    assert(
      await root
        .locator(".ar-player")
        .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
    );
    assert(
      await root.evaluate(
        (el) => el.getBoundingClientRect().right <= innerWidth,
      ),
    );
    assert(
      await root
        .locator(".ar-full")
        .evaluate((el) => el.getBoundingClientRect().right <= innerWidth),
    );
    for (const c of [".ar-forward", ".ar-rewind", ".filmAll"]) assert(await root.locator(c).isVisible());
    await root.locator(".ar-sound").click();
    assert.equal((await read())[2], false);
    await root.locator(".ar-sound").click();
    assert.equal((await read())[2], true);
    await root.locator(".ar-row").last().click();
    await page.waitForFunction(
      () => document.querySelector("#video video").currentTime >= 23.43,
    );
    await root.locator(".ar-toggle").click();
    assert.equal((await read())[1], true);
    await root.locator(".ar-speed").click();
    await root.locator('[data-rate="1.25"]').click();
    assert.equal(await video.evaluate((v) => v.playbackRate), 1.25);
    await root.locator(".ar-scrub input").press("Home");
    assert((await read())[0] < 0.1);
    assert.deepEqual(errors, []);
    await page.close();
    console.log("OK", url, width);
  }
} finally {
  await browser.close();
}
