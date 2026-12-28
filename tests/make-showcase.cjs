const G=require('../reference/core.js'),B=require('../reference/bot.js'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const seed=20261228,s=G.create(seed),bots=[B.create(),B.create()],frames=[];
for(let i=0;i<G.MAX_TICKS;i++){const f=[B.input(s,bots[0],'normal',0),B.input(s,bots[1],'normal',1)];frames.push(f);G.step(s,f)}
const data=G.encode(seed,frames);
assert.equal(s.phase,'finished');assert.ok(s.rounds.every(r=>r.correct.every(n=>n>0)));assert.deepEqual(G.replay(data),s);
fs.writeFileSync(path.join(__dirname,'showcase-match.json'),JSON.stringify(data,null,2)+'\n');
fs.writeFileSync(path.join(__dirname,'../reference/demo.js'),'// Generated from actual deterministic bot input by tests/make-showcase.cjs; not precomputed score.\nwindow.StarportDemo='+JSON.stringify(data)+';\n');
console.log(JSON.stringify({seed,ticks:s.tick,phase:s.phase,rounds:s.rounds,totals:G.totals(s),winner:s.winner},null,2))
