import {readFileSync} from 'node:fs';import assert from 'node:assert/strict';
const h=readFileSync(new URL('../gas.html',import.meta.url),'utf8');
for(const must of ['direct sun','sealed plastic tub','children','40 degrees','triple zero','up high in a cool indoor room','does not give a temperature number','heavier than air'])assert.ok(h.includes(must),'missing: '+must);
assert.ok(!/50 ?°?C? (is|as) (the )?(Gasmate|manufacturer) (limit|maximum)/i.test(h),'must not claim an unverified Gasmate 50°C limit');
assert.ok(!/<table/i.test(h),'listen-aloud page must not rely on tables');
console.log('gas.test: all checks passed');
