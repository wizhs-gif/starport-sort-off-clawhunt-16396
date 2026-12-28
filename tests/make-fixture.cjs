const G=require('../reference/core.js'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const s=G.create(20261228),frames=[];
function step(a=0,b=0,n=1){for(let i=0;i<n&&s.phase!=='finished';i++){frames.push([a,b]);G.step(s,[a,b]);}}
function moveTo(x,y){const p=s.players[0];let limit=500;while(Math.hypot(p.x-x,p.y-y)>6&&limit--){let a=0;if(Math.abs(p.x-x)>4)a|=p.x<x?G.RIGHT:G.LEFT;if(Math.abs(p.y-y)>4)a|=p.y<y?G.DOWN:G.UP;step(a)}assert.ok(limit>0);}
const c=s.crates.find(c=>c.y===184&&[180,480,780].includes(c.x));moveTo(c.x,390);moveTo(c.x,c.y);step();step(G.ACT);step();assert.equal(s.players[0].carry,c.id);moveTo(G.DOCKS[c.color].x,184);moveTo(G.DOCKS[c.color].x,86);step();step(G.ACT);step();assert.equal(s.players[0].score,3);step(0,0,G.MAX_TICKS-s.tick);
fs.writeFileSync(path.join(__dirname,'preset-match.json'),JSON.stringify(G.encode(s.seed,frames),null,2)+'\n');
