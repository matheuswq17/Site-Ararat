import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.argv[2] || "http://127.0.0.1:3302";
const browser = await chromium.launch({executablePath:process.env.CHROME_BIN});
try {
  for(const [path,width,height] of [["/pt",1440,900],["/pt",390,844],["/es",320,740],["/",1024,768]]) {
    const page=await browser.newPage({viewport:{width,height},hasTouch:width<600});
    page.setDefaultTimeout(11000);
    const errors=[];
    page.on("pageerror",err=>errors.push(err.message));
    await page.goto(base+path,{waitUntil:"domcontentloaded"});
    const cards=page.locator(".caseGrid a");
    assert.equal(await cards.count(),3);
    assert.equal(await page.locator(".viewerFull").count(),1);
    await cards.nth(1).click();
    const root=page.locator("#video");
    const row=root.locator(".ar-row");
    const video=root.locator("video");
    await root.locator(".filmAll").waitFor();
    assert.equal(await row.count(),6);
    await page.waitForFunction(()=>document.querySelector("#video video")?.currentTime>39.19);
    await row.nth(3).click();
    await page.waitForFunction(()=>document.querySelector(".ar-row[aria-current]")?.dataset.time==="51.74");
    await root.locator(".ar-toggle").click();
    assert(await video.evaluate(v=>v.paused&&v.muted&&v.duration===114.3));
    await row.nth(3).evaluate(el => Promise.all(el.getAnimations({subtree:true}).filter(a=>a instanceof CSSTransition).map(a=>a.finished)));
    for(const selector of [".ar-stamp","i"]) {
      const color = await row.nth(3).locator(selector).evaluate(el=>getComputedStyle(el)[el.tagName==="I"?"backgroundColor":"color"]);
      assert.equal(color,"rgb(255, 255, 255)");
    }
    const time=()=>video.evaluate(v=>v.currentTime);
    const initial=await time();
    for(const [key,n] of [["forward",5],["rewind",0]]) {
      const control=root.locator(".ar-"+key);
      assert(await control.isVisible());
      await control.click();
      assert(Math.abs((await time())-initial-n)<0.1);
    }
    for(const muted of [false,true]) {
      await root.locator(".ar-sound").click();
      assert.equal(await video.evaluate(v=>v.muted),muted);
    }
    assert(await root.locator(".ar-player").evaluate(el=>el.scrollWidth<=el.clientWidth+1));
    assert(await root.locator(".ar-full").evaluate(el=>el.getBoundingClientRect().right<=innerWidth));
    await root.locator(".filmAll").click();
    await page.waitForFunction(()=>{const v=document.querySelector("#video video");return !v.paused&&v.currentTime>0&&v.currentTime<3});
    await page.waitForFunction(()=>document.querySelector(".viewerSubs").textContent.trim().length>0);
    assert.deepEqual(errors,[]);
    console.log("OK",path,width,"6 capítulos, seleção branca, busca, áudio, início e legendas");
    await page.close();
  }
}finally{await browser.close()}
