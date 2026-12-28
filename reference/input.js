// Shared input helper: touch joystick direction is quantized to original keyboard bits.
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.StarportInput=factory()})(typeof globalThis==='object'?globalThis:this,()=>{
'use strict';
function joystickMask(dx,dy,radius){if(!Number.isFinite(dx)||!Number.isFinite(dy)||!Number.isFinite(radius)||radius<=0)return 0;const len=Math.hypot(dx,dy);if(len<radius*.22)return 0;let m=0;if(Math.abs(dx)>len*.43)m|=dx>0?8:4;if(Math.abs(dy)>len*.43)m|=dy>0?2:1;return m}
function combine(keys,touch,action){let m=(keys|touch)&15;if((m&3)===3)m&=~3;if((m&12)===12)m&=~12;return m|(action?16:0)}
return {joystickMask,combine};
});
