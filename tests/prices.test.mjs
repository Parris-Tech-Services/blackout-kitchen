import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
const h=readFileSync(new URL('../prices.html',import.meta.url),'utf8');
const d=JSON.parse(h.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1]);
const ids=new Set();for(const p of d.products){assert.ok(!ids.has(p.id),'dup '+p.id);ids.add(p.id);assert.ok(p.price>0&&p.src&&p.basis);
 if(p.kcal){assert.ok(Math.abs(p.usd_per_1000kcal-p.price/p.kcal*1000)<0.01,p.id)}
 if(p.years&&p.usd_per_1000kcal)assert.ok(Math.abs(p.per_1000kcal_per_year-p.usd_per_1000kcal/p.years)<0.002,p.id);
 if(p.basis==='unknown')assert.equal(p.years,null,'unknown basis must not carry years: '+p.id);
 if(p.years)assert.equal(p.replace_50y,Math.round(p.price*Math.ceil(50/p.years)*100)/100)}
const fr=d.products.filter(p=>p.pareto);assert.ok(fr.length>=1);
for(const p of fr)for(const q of d.products.filter(q=>q.usd_per_1000kcal&&q.years))assert.ok(!(q.usd_per_1000kcal<p.usd_per_1000kcal&&q.years>p.years),'pareto violated '+p.id);
const b44=d.products.find(p=>p.id==='bdh-2044'),b45=d.products.find(p=>p.id==='bdh-2045');assert.ok(b44.per_1000kcal_per_year<b45.per_1000kcal_per_year);
console.log('prices.test: all checks passed');
