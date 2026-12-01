import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
const h=readFileSync(new URL('../canned.html',import.meta.url),'utf8');
const d=JSON.parse(h.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const ids=[39,40,41,42,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69];
assert.deepEqual(d.products.map(p=>p.id).sort((a,b)=>a-b),ids,'all 23 canned IDs present once');
assert.deepEqual(d.products.map(p=>p.prio).sort((a,b)=>a-b),ids.map((_,i)=>i+1),'priorities 1..23 unique');
for(const p of d.products){assert.ok(d.classes[p.cls],'class '+p.cls);assert.ok(p.qty>0);assert.ok(!/\d{2}\/\d{2}\/\d{4}/.test(p.mark),'no fabricated printed date for #'+p.id)}
for(const c of Object.values(d.classes)){for(const y of ['1','2','3','5','10','15','20'])assert.match(c.ev[y],/^[SLIN]$/)}
assert.equal(d.scenarios.map(s=>s.t).join(),'15,20,25,30,35,40,45,50,55');
for(const s of d.scenarios)for(const k of Object.keys(d.classes))assert.ok(s[k],`scenario ${s.t} ${k}`);
for(const s of d.scenarios.filter(s=>s.t>=40))for(const k of Object.keys(d.classes))assert.match(s[k],/avoid|do not|harmful/i,`heat warning ${s.t} ${k}`);
for(const v of Object.values(d.review))assert.match(v,/^\d{2}\/\d{2}\/\d{4}$/);
assert.equal(d.products.reduce((a,p)=>a+p.qty,0),76);
console.log('canned.test: all checks passed');
