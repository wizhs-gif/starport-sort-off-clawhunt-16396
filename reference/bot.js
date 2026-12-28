// Optional local practice opponent. Uses the exact same input masks as human players.
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./core.js'));else root.StarportBot=factory(root.Starport)})(typeof globalThis==='object'?globalThis:this,function(G){
'use strict';
const corners=G.OBST.flatMap(o=>[{x:o.x-25,y:o.y-25},{x:o.x+o.w+25,y:o.y-25},{x:o.x-25,y:o.y+o.h+25},{x:o.x+o.w+25,y:o.y+o.h+25}]);
function segment(a,b){let n=Math.max(1,Math.ceil(G.dist(a,b)/7));for(let i=0;i<=n;i++)if(G.blocked(a.x+(b.x-a.x)*i/n,a.y+(b.y-a.y)*i/n,19))return false;return true;}
function nextWaypoint(p,target){if(segment(p,target))return target;
 const nodes=[p,target,...corners],dist=nodes.map(()=>Infinity),prev=nodes.map(()=>-1),used=new Set();dist[0]=0;
 for(let k=0;k<nodes.length;k++){let u=-1;for(let i=0;i<nodes.length;i++)if(!used.has(i)&&(u<0||dist[i]<dist[u]))u=i;if(u<0||!Number.isFinite(dist[u]))break;used.add(u);if(u===1)break;
 for(let i=0;i<nodes.length;i++)if(!used.has(i)&&segment(nodes[u],nodes[i])){let d=dist[u]+G.dist(nodes[u],nodes[i]);if(d<dist[i]){dist[i]=d;prev[i]=u;}}}
 if(prev[1]<0)return target;let j=1;while(prev[j]>0)j=prev[j];return nodes[j];
}
function movement(p,t){let dx=t.x-p.x,dy=t.y-p.y,m=0;if(Math.abs(dx)>3)m|=dx>0?G.RIGHT:G.LEFT;if(Math.abs(dy)>3)m|=dy>0?G.DOWN:G.UP;return m}
function create(){return {round:0,crate:null,target:null,way:null,lastAct:-1000,lastPlan:-1000,lastX:0,lastY:0,lastMove:0};}
function input(s,b,difficulty='normal',id=1){
 if(s.phase!=='active')return 0;
 const p=s.players[id],other=s.players[1-id];if(b.round!==s.round){Object.assign(b,create());b.round=s.round;}
 let target,held=s.crates.find(c=>c.id===p.carry);
 if(held){const ix=G.DOCKS.findIndex((d,i)=>G.dockColor(s,i)===held.color);target=G.DOCKS[ix];b.crate=null;if(G.dist(p,target)<=48&&s.tick-b.lastAct>6&&!(s.lastInputs[id]&G.ACT)){b.lastAct=s.tick;return G.ACT;}}
 else{let c=s.crates.find(c=>c.id===b.crate&&c.carrier===null);
 if(!c||s.tick-b.lastPlan>90){let candidates=s.crates.filter(c=>c.carrier===null).map(c=>{const dock=G.DOCKS.find((d,i)=>G.dockColor(s,i)===c.color);return {c,cost:G.dist(p,c)+G.dist(c,dock)*.75+(G.dist(other,c)<60?35:0)+(segment(p,c)?0:90)}}).sort((a,b)=>a.cost-b.cost||a.c.id-b.c.id);c=candidates[0]?.c;b.crate=c?.id??null;b.lastPlan=s.tick;}
 if(!c)return 0;target=c;if(G.dist(p,c)<=39&&s.tick-b.lastAct>6&&!(s.lastInputs[id]&G.ACT)){b.lastAct=s.tick;return G.ACT;}
 }
 if(!target)return 0;
 if(difficulty==='easy'&&(s.tick%2===0||s.tick-b.lastAct<45))return 0;
 if(difficulty==='normal'&&(s.tick%4===0||s.tick-b.lastAct<14))return 0;
 const way=nextWaypoint(p,target);
 // Avoid camping against another loader. A small, deterministic sidestep retains fair movement.
 if(G.dist(p,other)<37&&s.tick%60<12){const dx=p.x-other.x,dy=p.y-other.y;return Math.abs(dx)>Math.abs(dy)?(s.tick%120<60?G.UP:G.DOWN):(s.tick%120<60?G.LEFT:G.RIGHT);}
 return movement(p,way);
}
return{create,input,nextWaypoint};
});
