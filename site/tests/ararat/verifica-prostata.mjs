import assert from "node:assert/strict";
import { scan } from "../../components/ararat/aprovada/prostata.mjs";

// Amostro o plano a cada milissegundo, incluindo a passagem de um ciclo ao outro.
const intervals = [];
let start = null;
let last = scan(0);
assert.equal(last.opacity, 0);
for (let ms = 1; ms <= 24_000; ms++) {
  const current = scan(ms / 1000);
  const crossed = (last.plane - 0.14) * (current.plane - 0.14) < 0;
  assert.equal(current.opacity > 0 && !last.opacity, crossed);
  if (crossed) start = ms;
  if (current.opacity > 0) {
    assert.equal(current.viewerOpacity, 0);
    assert(current.opacity <= 1);
  } else if (last.opacity) {
    assert.equal(ms - start, 1500);
    intervals.push([start, ms]);
  }
  last = current;
}
assert.equal(intervals.length, 4);
console.log("Duas passagens por ciclo, com realce de 1,5 s em cada uma.", intervals);
