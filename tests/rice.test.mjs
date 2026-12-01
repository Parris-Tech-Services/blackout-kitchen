import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
const h=readFileSync(new URL('../rice.html',import.meta.url),'utf8');
const links=[...h.matchAll(/href="(https:[^"]+)"/g)].map(m=>m[1]);
assert.ok(links.length>=7,'expected purchase and source links');
for(const l of links)assert.match(l,/^https:\/\/(www\.)?(grocerize\.com\.au|bunnings\.com\.au|ebay\.com\.au|amazon\.com\.au|u-buy\.com\.au|doi\.org)\//,'unexpected link host '+l);
for(const must of ['botulism','brown rice','Open the absorbers','doi:10.3109/09637486.2013.866638'])assert.ok(h.includes(must),must);
console.log('rice.test: all checks passed');
