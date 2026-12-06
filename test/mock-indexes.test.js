import test from 'node:test';
import assert from 'node:assert/strict';
import {providers,demoResults,demoPage} from '../src/mock-indexes.js';
test('23 distinct provider labels and synthetic results only',()=>{assert.equal(providers.length,23);assert.equal(new Set(providers.map(x=>x[0])).size,23);assert.ok(demoResults().every(x=>x.simulated&&!x.url&&!x.infoHash));});
test('source, type and quality filters',()=>{const rows=demoResults(new URLSearchParams('apply=1&provider=YTS&type=movie&quality=1080p'));assert.equal(rows.length,1);assert.equal(rows[0].provider,'YTS');assert.equal(demoResults(new URLSearchParams('apply=1')).length,0);});
test('sort and page output',()=>{const rows=demoResults();assert.ok(rows.every((r,i)=>!i||rows[i-1].seeders>=r.seeders));assert.match(demoPage(),/SIMULATION ONLY/);});
