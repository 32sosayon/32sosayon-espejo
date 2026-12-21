const smooth=(a,b,x)=>{const y=Math.min(1,Math.max(0,(x-a)/(b-a)));return y*y*(3-2*y)};
export function ola32(pulsos){
 const p=Number.isFinite(pulsos)?Math.max(0,pulsos):0;
 const altura=2.65*smooth(15.8,20,p)*(1-smooth(27.7,33.8,p));
 return {altura,debajo:smooth(1.57,1.88,altura),estado:altura>1.83?'sumergido':altura>.32?'marea':'superficie'};
}
export function huellas32(){
 const datos=new Float32Array(18);let ultima=null,slot=0,reloj=-Infinity;
 const limpiar=()=>{for(let i=0;i<18;i+=3)datos[i+2]=-100;ultima=null;slot=0;reloj=-Infinity};
 const tiempo=t=>{if(!Number.isFinite(t))return false;if(t+.03<reloj)limpiar();reloj=Math.max(reloj,t);return true};
 limpiar();
 return {datos,limpiar,paso(x,y,t){
  if(![x,y].every(Number.isFinite)||!tiempo(t))return;
  const px=(x-50)*.19,pz=3.2+(y-74)*.31;
  if(ultima&&(Math.hypot(px-ultima.x,pz-ultima.z)<.37||t-ultima.t<.13))return;
  datos.set([px,pz,t],(slot++%6)*3);ultima={x:px,z:pz,t};
 },visibles(t){if(!tiempo(t))return 0;let cuenta=0;for(let i=2;i<18;i+=3)if(t>=datos[i]&&t-datos[i]<3.1)cuenta++;return cuenta}};
}
