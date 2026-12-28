'use strict';
const G=window.Starport,canvas=document.querySelector('#field'),ctx=canvas.getContext('2d');
ctx.fillStyle='#152b41';ctx.fillRect(0,0,G.W,G.H);
G.DOCKS.forEach((d,i)=>{ctx.fillStyle=G.PALETTE[i];ctx.fillRect(d.x-64,d.y-33,128,66);ctx.fillStyle='#152333';ctx.font='bold 18px sans-serif';ctx.textAlign='center';ctx.fillText(G.COLORS[i],d.x,d.y+5)});
G.OBST.forEach(r=>{ctx.fillStyle='#45647c';ctx.fillRect(r.x,r.y,r.w,r.h)});
ctx.font='22px sans-serif';ctx.fillStyle='#d6ebfa';ctx.textAlign='center';ctx.fillText('TODO：实现三轮双人分拣赛',480,420);
document.querySelector('#start').onclick=()=>{document.querySelector('#status').textContent='待完成：从原始需求实现输入、规则、计时、评分、回放、结果界面。'};
// TODO add simultaneous input bitmasks, fixed timestep, render state, feedback and menu.
