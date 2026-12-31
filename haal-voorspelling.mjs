// Haalt de waterstandsvoorspelling per pegel op en schrijft voorspelling.json. Draait elk uur via GitHub Actions.
import fs from "node:fs";
const PEGELS = ["23700200","23700600","23700700","23900200","25100100","25100300","25300200","25700100","25900700","27100400","2710080","2730010","2750010","2770010","2770040","2790020"];
const BESTAND = "voorspelling.json";
let oud = {};
try { oud = JSON.parse(fs.readFileSync(BESTAND, "utf8")).pegels ?? {}; } catch {}
const pegels = {}; let goed = 0;
for (const nr of PEGELS) {
  try {
    const r = await fetch("https://www.hochwasser.rlp.de/api/v1/measurement-site/" + nr, { headers: { accept: "application/json" }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error("bron gaf " + r.status);
    const W = (await r.json()).W, laag = new Map(W.predictions.p10.map(q => [q.x, q.y])), t = [], p10 = [], p50 = [];
    for (const q of W.predictions.p50) {
      const x = Date.parse(q.x), a = laag.get(q.x);
      if (Number.isFinite(x) && Number.isFinite(a) && Number.isFinite(q.y)) { t.push(x); p10.push(a); p50.push(q.y); }
    }
    if (t.length < 2) throw new Error("geen voorspelling");
    pegels[nr] = { uitgifte: W.time, t, p10, p50 }; goed++;
  } catch (e) {
    console.log(nr + ": " + e.message);
    if (oud[nr]?.t?.at(-1) > Date.now()) pegels[nr] = oud[nr]; // vorige voorspelling loopt nog
  }
}
console.log(goed + " van " + PEGELS.length + " pegels opgehaald");
if (!goed) process.exit(1); // oude bestand blijft staan, GitHub meldt de fout
fs.writeFileSync(BESTAND, JSON.stringify({ opgehaald: new Date().toISOString(), pegels }));
