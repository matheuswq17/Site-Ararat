import { chromium } from "playwright";
import assert from "node:assert/strict";

const base = process.argv[2] ?? "http://127.0.0.1:3302";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN,
});
async function exercise(path, width, developed) {
  const page = await browser.newPage({
    viewport: { width, height: 844 },
    reducedMotion: "no-preference",
    hasTouch: width < 500,
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(18500);
  const locate = (s) => page.locator(s);
  const click = (s) => (width < 500 ? locate(s).tap() : locate(s).click());
  const center = (s) =>
    locate(s).evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  const active = (s) =>
    page.waitForFunction(
      (selector) =>
        document.querySelector(selector)?.getAttribute("aria-pressed") ===
        "true",
      s,
    );
  const playing = async (s, expected = true) =>
    assert.equal(
      await locate(s).evaluate((b) => !b.classList.contains("still")),
      expected,
      path + " " + s,
    );
  const progress = async (selector, prop) => {
    const previous = await locate(selector).evaluate(
      (b, k) => b.style.getPropertyValue(k),
      prop,
    );
    await page.waitForFunction(
      ([s, k, v]) => document.querySelector(s).style.getPropertyValue(k) !== v,
      [selector, prop, previous],
    );
  };
  try {
    await page.goto(base + path);
    await center("#hero");
    await page.waitForSelector(".timeline [aria-pressed]");
    for (const i of [3, 1, 2]) {
      const s = ".timeline button:nth-child(" + i + ")";
      await click(s);
      await active(s);
      await playing("#pauseHero");
      await progress(s, "--p");
    }
    await click("#pauseHero");
    await click(".timeline button:last-child");
    await playing("#pauseHero", false);
    await click("#pauseHero");
    await playing("#pauseHero");
    if (width < 500) {
      await page.evaluate(() => {
        const top = document
          .querySelector("#demonstracao")
          .getBoundingClientRect().top;
        scrollTo({
          top: scrollY + top - innerHeight + 165,
          behavior: "instant",
        });
      });
      await page.waitForTimeout(3450);
      assert(
        await locate("#desk").evaluate(
          (c) => c.getBoundingClientRect().top > innerHeight,
        ),
      );
      await active("#sliceOriginal");
    }
    await center("#desk");
    await click("#sliceOriginal");
    for (const s of [
      "#sliceOriginal",
      "#mask",
      "#sliceTarget",
      "#sliceOriginal",
    ]) {
      await active(s);
      await playing("#pauseDesk");
    }
    console.log(path, "viewer autoplay OK");
    await click("#sliceTarget");
    await click("#sliceNext");
    await playing("#pauseDesk");
    assert.equal(await locate("#number").textContent(), "09 / 13");
    await click("#slicePrev");
    await click("#pauseDesk");
    const colors = [];
    for (const s of ["#sliceOriginal", "#mask", "#sliceTarget"]) {
      await click(s);
      await active(s);
      await playing("#pauseDesk", false);
      colors.push(
        await locate("#desk").evaluate((c) => {
          const data = c.getContext("2d").getImageData(138, 80, 652, 475).data;
          let orange = 0,
            blue = 0;
          for (let i = 0; i < data.length; i += 4) {
            if (data[i] - data[i + 2] > 50) orange++;
            if (data[i + 2] - data[i] > 8) blue++;
          }
          return { orange, blue };
        }),
      );
    }
    console.log(path, colors);
    assert(colors[1].blue > colors[0].blue + 100);
    assert(
      colors[1].orange === colors[0].orange &&
        colors[2].orange > colors[1].orange + 80,
    );
    await click("#pauseDesk");
    await click("#mask");
    await active("#sliceTarget");
    await center(".modelChoices");
    await playing("#pauseModel");
    await center("#modelCanvas");
    await active('[data-model="1"]');
    await click('[data-model="3"]');
    await active('[data-model="3"]');
    const chosen = await locate("#info-3 a").getAttribute("href");
    await center("#info-3");
    await page.waitForTimeout(15100);
    assert.equal(
      await locate(".modelDetail a:visible").getAttribute("href"),
      chosen,
    );
    await active('[data-model="3"]');
    await locate("#modelGrade").waitFor();
    assert.equal(await locate("#info-3 .modelStage").innerText(), developed);
    await click("#originalAI");
    assert(await locate("#modelGrade").isHidden());
    await locate("#modelGrade").waitFor();
    await click("#resumeModels");
    await playing("#pauseModel");
    await active('[data-model="0"]');
    await click("#pauseModel");
    await click('[data-model="3"]');
    await playing("#pauseModel", false);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForSelector("#pauseHero.still");
    await playing("#pauseDesk", false);
    await playing("#pauseModel", false);
    await click('[data-model="3"]');
    await locate("#modelGrade").waitFor();
    await center("#modelCanvas");
    await click("#pauseModel");
    await progress('[data-model="3"]', "--elapsed");
    assert.deepEqual(errors, []);
    console.log(path, "OK", width);
  } finally {
    await page.close();
  }
}
try {
  await Promise.all([
    exercise("/pt", 390, "Desenvolvido"),
    exercise("/", 1366, "Developed"),
    exercise("/es", 320, "Desarrollado"),
  ]);
} finally {
  await browser.close();
}
