(() => {
 let pending=0,last=-Infinity,eventAt=-Infinity;
 const reset=()=>{pending=0;last=eventAt=-Infinity};
 const mobile=document.getElementById("salto-directo32");
 const button=document.getElementById("salto");
 const scene=document.getElementById("mirador32");
 const canvas=document.getElementById("canvas");
 function record() {
  if(scene.hidden || !document.getElementById("loading").hidden) return;
  const now=performance.now();
  if(now-last<=330){pending=2;last=-Infinity;}
  else {pending=pending===2?2:1;last=now;}
  eventAt=now;
 }
 function press(e){
  if(e instanceof MouseEvent&&e.button===0)record();
 }
 function count(){
  if(scene.hidden){reset();return 0;}
  const n=performance.now()-eventAt<=900?pending:0;pending=0;return n;
 }
 mobile.onclick=press;button.onclick=press;
 document.addEventListener("keydown", e => {
  if(e.code==="Space" && e.target===canvas && !scene.hidden){
   e.preventDefault();
   if(!e.repeat) record();
  }
 },true);
 document.addEventListener("visibilitychange",reset);
 window.addEventListener("blur",reset);
 window.JasperNative.register("SaltoMirador32",{getClicks:count});
})();
