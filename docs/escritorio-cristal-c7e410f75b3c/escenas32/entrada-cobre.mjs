const limite=(x,a,b)=>Math.min(b,Math.max(a,x));
const smooth=x=>{const t=limite(x,0,1);return t*t*(3-2*t)};
const H=[.94,0],K=[.535,.015],A=[.135,.007], L=.406,R=.404;
const largo=.235;
function contacto(q,lado){
 let z=0,y=0,apoyado=true;
 for(let k=0;k<4;k++){
  if(k%2!==lado)continue;
  const fase=limite((q-2*k-.12)/1.64,0,1), meta=(k+1)*largo;
  z+= (meta-(k===lado?0:(k-1)*largo))*smooth(fase);
  if(fase>0&&fase<1){y=.093*Math.sin(Math.PI*fase)**2;apoyado=false}
 }
 return {y,z,apoyado};
}
function giro(p0,p1,a,b){
 const base=Math.atan2(p1[1]-p0[1],p1[0]-p0[0]);
 const fin=Math.atan2(b[1]-a[1],b[0]-a[0]),ang=fin-base;
 return [Math.sin(ang),Math.cos(ang),a[0],a[1]];
}
function resolver(cadera,tobillo){
 const dy=tobillo[0]-cadera[0],dz=tobillo[1]-cadera[1],d=Math.hypot(dy,dz);
 const alcance=L+R;
 if(d<.01||d>alcance)throw RangeError('Paso fuera de alcance');
 const uy=dy/d,uz=dz/d,h=(L*L-R*R+d*d)/(2*d),b=Math.sqrt(Math.max(0,L*L-h*h));
 return [cadera[0]+h*uy+b*uz,cadera[1]+h*uz-b*uy];
}
export function entrada32(pulsosDesdeEntrada){
 const q=limite(Number.isFinite(pulsosDesdeEntrada)?pulsosDesdeEntrada:0,0,8);
 const i=contacto(q,0),d=contacto(q,1),centro=(i.z+d.z)*.5;
 const base=.944-.052*smooth(q/.9);
 const cadera=[base+.009*Math.sin(q*Math.PI*.5)**2,centro];
 const crear=pie=>{
  const tobillo=[A[0]+pie.y,A[1]+pie.z],rodilla=resolver(cadera,tobillo);
  return {...pie,tobillo,rodilla,muslo:giro(H,K,cadera,rodilla),tibia:giro(K,A,rodilla,tobillo)};
 };
 return {q,mezcla:smooth(q/.64),cadera,izquierda:crear(i),derecha:crear(d)};
}
