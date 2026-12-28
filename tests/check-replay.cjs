const G=require('../reference/core.js'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const fixture=JSON.parse(fs.readFileSync(path.join(__dirname,'preset-match.json'),'utf8'));
const result=G.replay(fixture);
assert.equal(result.phase,'finished');assert.equal(result.rounds.length,3);assert.equal(result.winner,0);assert.deepEqual(G.totals(result),[3,0]);
console.log(JSON.stringify({seed:result.seed,ticks:result.tick,rounds:result.rounds,totals:G.totals(result),winner:result.winner},null,2));
