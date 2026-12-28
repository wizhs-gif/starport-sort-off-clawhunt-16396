// Starport Sort-Off: original deterministic simulation, no external assets/dependencies.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Starport=api})(typeof globalThis==='object'?globalThis:this,()=>{
'use strict';
const W=960,H=540,HZ=60,ROUND=45*HZ,BREAK=3*HZ,MAX_TICKS=ROUND*3+BREAK*2;
const UP=1,DOWN=2,LEFT=4,RIGHT=8,ACT=16;
const COLORS=['金','青','紫']; const PALETTE=['#f6b952','#58ddd8','#bc96ff'];
const DOCKS=[{x:180,y:86},{x:480,y:86},{x:780,y:86}];
const STAGES=[{name:'启航港',label:'DEPARTURE',accent:'#74d8e5'},{name:'日冕转运站',label:'SOLAR RELAY',accent:'#ffbf72'},{name:'星云快线',label:'NEBULA EXPRESS',accent:'#c4a7ff'}];
const BELTS=[{y:184,min:90,max:870,dir:1},{y:355,min:90,max:870,dir:-1}];
const OBST=[{x:341,y:245,w:84,h:60},{x:535,y:245,w:84,h:60}];
const SLOTS=[{x:180,y:184},{x:340,y:184},{x:480,y:184},{x:620,y:184},{x:780,y:184},{x:180,y:355},{x:340,y:355},{x:480,y:355},{x:620,y:355},{x:780,y:355},{x:105,y:270},{x:855,y:270}];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const round=(n)=>Math.round(n*1000)/1000;
function rng(s){let x=s.rng>>>0;x^=x<<13;x^=x>>>17;x^=x<<5;s.rng=x>>>0;return s.rng/4294967296;}
function irand(s,n){return Math.floor(rng(s)*n)}
function normalizeSeed(seed){const n=Number(seed);return Number.isFinite(n)?(Math.trunc(n)>>>0)||1:20261228}
function create(seed=20261228){const s={version:3,seed:normalizeSeed(seed),rng:normalizeSeed(seed),phase:'active',round:1,tick:0,roundTick:0,breakLeft:0,players:[],crates:[],nextId:1,spawnClock:0,rounds:[],rule:{kind:'normal',start:0,end:0},logs:[],lastInputs:[0,0],winner:null};setupRound(s);return s;}
function setupRound(s){
 s.phase='active';s.roundTick=0;s.breakLeft=0;s.crates=[];s.spawnClock=0;s.lastInputs=[0,0];
 s.players=[{id:0,x:140,y:460,score:0,carry:null,correct:0,wrong:0},{id:1,x:820,y:460,score:0,carry:null,correct:0,wrong:0}];
 const kind=irand(s,2)===0?'swap':'double';const start=(13+irand(s,7))*HZ;
 s.rule={kind,start,end:start+9*HZ};
 for(let i=0;i<8;i++)spawn(s); event(s,'round',{round:s.round,kind,start:s.rule.start,end:s.rule.end});
}
function spawn(s){
 const empty=SLOTS.filter(p=>s.crates.every(c=>c.carrier!==null||dist(p,c)>36)&&s.players.every(b=>dist(p,b)>26));
 if(!empty.length||s.crates.length>=10)return false;
 const p=empty[irand(s,empty.length)];s.crates.push({id:s.nextId++,color:irand(s,3),x:p.x,y:p.y,carrier:null});return true;
}
function event(s,type,data={}){s.logs.push({tick:s.tick,round:s.round,type,...data});if(s.logs.length>24)s.logs.shift()}
function ruleAt(s){return s.phase==='active'&&s.roundTick>=s.rule.start&&s.roundTick<s.rule.end?s.rule.kind:'normal'}
function dockColor(s,index){return ruleAt(s)==='swap'?(index+1)%3:index;}
// Deterministic cargo conveyors. Only uncarried boxes drift; pilots brake on key release.
function beltDir(s,i){if(s.round===1||s.phase!=='active')return 0;return BELTS[i].dir*(s.round===3&&Math.floor(s.roundTick/(6*HZ))%2?-1:1)}
function conveyor(s){if(s.round<2)return;for(let i=0;i<BELTS.length;i++){const belt=BELTS[i],dir=beltDir(s,i);if(!dir)continue;
 const list=s.crates.filter(c=>c.carrier===null&&Math.abs(c.y-belt.y)<=20&&c.x>=belt.min&&c.x<=belt.max).sort((a,b)=>dir*(b.x-a.x)||a.id-b.id);
 for(const c of list){const next=round(clamp(c.x+dir*(s.round===3?1.0:.72),belt.min,belt.max));if(!s.crates.some(z=>z!==c&&z.carrier===null&&Math.hypot(z.x-next,z.y-c.y)<34)&&!blocked(next,c.y,16))c.x=next;}
 }}
function blocked(x,y,r=18){if(x<r+8||x>W-r-8||y<r+8||y>H-r-8)return true;return OBST.some(o=>{const dx=x-clamp(x,o.x,o.x+o.w),dy=y-clamp(y,o.y,o.y+o.h);return dx*dx+dy*dy<r*r})}
function move(s,p,m){
 let dx=Number(!!(m&RIGHT))-Number(!!(m&LEFT)),dy=Number(!!(m&DOWN))-Number(!!(m&UP));
 let len=Math.hypot(dx,dy);if(!len)return;const speed=p.carry===null?4.05:2.95;dx=dx/len*speed;dy=dy/len*speed;
 if(!blocked(p.x+dx,p.y))p.x=round(p.x+dx);if(!blocked(p.x,p.y+dy))p.y=round(p.y+dy);
}
function resolvePlayers(s){
 const [a,b]=s.players,dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
 if(d>=36)return;const ux=d?dx/d:1,uy=d?dy/d:0,shift=(36-d)/2;
 const ax=round(a.x-ux*shift),ay=round(a.y-uy*shift),bx=round(b.x+ux*shift),by=round(b.y+uy*shift);
 if(!blocked(ax,ay)&&!blocked(bx,by)){a.x=ax;a.y=ay;b.x=bx;b.y=by}
 else if(!blocked(b.x+ux*(36-d),b.y+uy*(36-d))){b.x=round(b.x+ux*(36-d));b.y=round(b.y+uy*(36-d))}
 else if(!blocked(a.x-ux*(36-d),a.y-uy*(36-d))){a.x=round(a.x-ux*(36-d));a.y=round(a.y-uy*(36-d))}
}
function action(s,p){
 if(p.carry!==null){
   const c=s.crates.find(c=>c.id===p.carry);if(!c){p.carry=null;return}
   const dock=DOCKS.findIndex(d=>dist(p,d)<=58);
   if(dock!==-1){
    const correct=c.color===dockColor(s,dock),delta=correct?(ruleAt(s)==='double'?6:3):-2;
    p.score+=delta;p.correct+=Number(correct);p.wrong+=Number(!correct);
    s.crates=s.crates.filter(item=>item.id!==c.id);p.carry=null;event(s,'sort',{player:p.id,dock,color:c.color,correct,delta,score:p.score,rule:ruleAt(s)});
   }else{
    c.carrier=null;c.x=p.x;c.y=p.y;p.carry=null;event(s,'drop',{player:p.id,crate:c.id});
   }return;
 }
 const list=s.crates.filter(c=>c.carrier===null&&dist(p,c)<=44).sort((a,b)=>dist(p,a)-dist(p,b)||a.id-b.id);
 if(list.length){const c=list[0];c.carrier=p.id;p.carry=c.id;event(s,'pickup',{player:p.id,crate:c.id,color:c.color})}
}
function finishRound(s){
 s.rounds.push({round:s.round,scores:s.players.map(p=>p.score),correct:s.players.map(p=>p.correct),wrong:s.players.map(p=>p.wrong)});
 event(s,'round_end',{scores:s.players.map(p=>p.score)});
 if(s.round===3){s.phase='finished';const t=totals(s);s.winner=t[0]===t[1]?'tie':t[0]>t[1]?0:1;event(s,'result',{winner:s.winner,totals:t});}
 else {s.phase='intermission';s.breakLeft=BREAK;}
}
function totals(s){let t=[0,0];for(const r of s.rounds){t[0]+=r.scores[0];t[1]+=r.scores[1]}return t;}
function step(s,input=[0,0]){
 if(s.phase==='finished')return s;
 const m=[(input[0]|0)&31,(input[1]|0)&31];s.tick++;
 if(s.phase==='intermission'){s.breakLeft--;if(s.breakLeft<=0){s.round++;setupRound(s)}s.lastInputs=m;return s;}
 // Movement is simultaneous. Contested pickups alternate tie priority by tick.
 for(let i=0;i<2;i++)move(s,s.players[i],m[i]);resolvePlayers(s);
 const order=s.tick%2?[0,1]:[1,0];
 for(const i of order)if((m[i]&ACT)&&!(s.lastInputs[i]&ACT))action(s,s.players[i]);
 for(const p of s.players)if(p.carry!==null){const c=s.crates.find(c=>c.id===p.carry);if(c){c.x=p.x;c.y=p.y;}}
 conveyor(s);s.lastInputs=m;s.spawnClock++;if(s.spawnClock>=120){s.spawnClock=0;spawn(s);}
 s.roundTick++;if(s.round===3&&s.roundTick%(6*HZ)===0&&s.roundTick<ROUND)event(s,'belt_reverse',{directions:BELTS.map((_,i)=>beltDir(s,i))});if(s.roundTick===s.rule.start)event(s,'rule_start',{kind:s.rule.kind});if(s.roundTick===s.rule.end)event(s,'rule_end',{kind:s.rule.kind});if(s.roundTick>=ROUND)finishRound(s);return s;
}
function snapshot(s){return JSON.parse(JSON.stringify(s))}
function encode(seed,frames){let runs=[];for(const a of frames){const m=[a[0]&31,a[1]&31];const z=runs[runs.length-1];if(z&&z[0]===m[0]&&z[1]===m[1])z[2]++;else runs.push([m[0],m[1],1])}return {format:'starport-replay-v3',seed:normalizeSeed(seed),runs}}
function decode(doc){if(!doc||doc.format!=='starport-replay-v3'||!Number.isInteger(doc.seed)||doc.seed<1||doc.seed>4294967295||!Array.isArray(doc.runs)||doc.runs.length>MAX_TICKS)throw Error('回放格式错误');const frames=[];for(const r of doc.runs){if(!Array.isArray(r)||r.length!==3||r.some(n=>!Number.isInteger(n))||r[0]<0||r[0]>31||r[1]<0||r[1]>31||r[2]<1||frames.length+r[2]>MAX_TICKS)throw Error('回放帧数或按键非法');for(let i=0;i<r[2];i++)frames.push([r[0],r[1]])}return {seed:doc.seed,frames};}
function replay(doc){const {seed,frames}=decode(doc);let s=create(seed);for(const f of frames)step(s,f);return s;}
return {W,H,HZ,ROUND,BREAK,MAX_TICKS,UP,DOWN,LEFT,RIGHT,ACT,COLORS,PALETTE,DOCKS,OBST,SLOTS,STAGES,BELTS,beltDir,create,step,ruleAt,dockColor,totals,snapshot,encode,decode,replay,normalizeSeed,blocked,dist};
});
