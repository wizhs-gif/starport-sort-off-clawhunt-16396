// Original starter scaffold. No gameplay solution.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.Starport=api})(typeof globalThis==='object'?globalThis:this,()=>{
'use strict';
const W=960,H=540,HZ=60,ROUND=45*HZ,BREAK=3*HZ,MAX_TICKS=ROUND*3+BREAK*2;
const UP=1,DOWN=2,LEFT=4,RIGHT=8,ACT=16;
const COLORS=['金','青','紫'],PALETTE=['#f6b952','#58ddd8','#bc96ff'];
const DOCKS=[{x:180,y:86},{x:480,y:86},{x:780,y:86}];
const STAGES=[{name:'启航港',label:'DEPARTURE',accent:'#74d8e5'},{name:'日冕转运站',label:'SOLAR RELAY',accent:'#ffbf72'},{name:'星云快线',label:'NEBULA EXPRESS',accent:'#c4a7ff'}];
const BELTS=[{y:184,min:90,max:870,dir:1},{y:355,min:90,max:870,dir:-1}];
const OBST=[{x:341,y:245,w:84,h:60},{x:535,y:245,w:84,h:60}];
const SLOTS=[{x:180,y:184},{x:340,y:184},{x:480,y:184},{x:620,y:184},{x:780,y:184},{x:180,y:355},{x:340,y:355},{x:480,y:355},{x:620,y:355},{x:780,y:355},{x:105,y:270},{x:855,y:270}];
function create(seed=20261228){return {seed,phase:'todo',round:1,roundTick:0,players:[],crates:[],rounds:[]};}
function step(state,inputs){throw Error('TODO: implement deterministic gameplay');}
function encode(seed,frames){throw Error('TODO: implement replay codec');}
function decode(doc){throw Error('TODO: implement replay decoder');}
return {W,H,HZ,ROUND,BREAK,MAX_TICKS,UP,DOWN,LEFT,RIGHT,ACT,COLORS,PALETTE,DOCKS,OBST,SLOTS,STAGES,BELTS,create,step,encode,decode};
});
