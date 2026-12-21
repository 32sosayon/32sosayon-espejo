export function estadoShow(seg,repeticion=0,gusto='atardecer',bpm=103){
 const barra=240/(Number.isFinite(bpm)&&bpm>=60&&bpm<=180?bpm:103);
 const segundo=Math.max(0,Number.isFinite(seg)?seg:0);
 const acto=segundo>=barra*8?2:segundo>=barra*4?1:0;
 const base=gusto==='ciudad'?1:gusto==='taller'?2:0;
 const variante=((Math.floor(Math.max(0,repeticion))+base)%7)/6;
 return {acto,variante,titulo:['Costa de cobre','Sube la marea','Eclipse de cobre'][acto]};
}
export function actualizarCalidad(ancho,promedio){
 if(!Number.isFinite(promedio))return ancho;
 if(promedio>87)return Math.max(340,Math.floor(ancho*.82));
 if(promedio<58)return Math.min(680,ancho+20);
 return ancho;
}

// Un remate por vuelta, con entrada y salida suaves; no pulsa cada fotograma.
export function corteCobre(pulso,reducido=false){
 if(reducido||!Number.isFinite(pulso)||pulso<=33||pulso>=45)return 0;
 const suave=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)};
 return suave((pulso-33)/1.5)*suave((45-pulso)/3)*(1-.23*suave((pulso-38)/2));
}

// Movimiento de escenografía, separado de la cámara y del reloj de render.
export function fallaCobre(pulso,reducido=false){
 if(reducido||!Number.isFinite(pulso))return 0;
 const ease=(a,b)=>{const x=Math.max(0,Math.min(1,(pulso-a)/(b-a)));return x*x*(3-2*x)};
 return ease(32,37)*(1-ease(43,48));
}

// Reveal in sync with the track; the return happens with the next loop.
export function giganteCobre(pulso,reducido=false){
 if(reducido||!Number.isFinite(pulso))return 0;
 const suavizar=(a,b)=>{const t=Math.max(0,Math.min(1,(pulso-a)/(b-a)));return t*t*(3-2*t)};
 return suavizar(36.5,39.5)*(1-suavizar(43.25,47.9));
}

export function arcoCobre(pulso){
 const p=Number.isFinite(pulso)?Math.max(0,pulso):0;
 const curva=(a,b)=>{const t=Math.max(0,Math.min(1,(p-a)/(b-a)));return t*t*(3-2*t)};
 const suspenso=curva(27,31)*(1-curva(33,35));
 const tregua=curva(43,47);
 return {ganancia:1-.57*suspenso-.13*tregua,tregua,
  etapa:p>=43?'Alivio':p>=34?'Aparición':p>=27?'Suspenso':p>=16?'Inmersión':'Calma'};
}

// A deliberately small vocabulary from the existing profile. No emotion inference.
export function puestaCobre(ambiente){
 if(ambiente==='ciudad')return {nombre:'Escala',escala:1};
 if(ambiente==='taller')return {nombre:'Cercanía',escala:.14};
 return {nombre:'Equilibrio',escala:.36};
}

const mundosCobre=Object.freeze([
 Object.freeze({id:0,nombre:'El Océano Suspendido'}),
 Object.freeze({id:1,nombre:'Observatorio orbital'}),
 Object.freeze({id:2,nombre:'Salar de espejos'}),
 Object.freeze({id:3,nombre:'El órgano de los pliegues'})
]);
export const recintoCobre=id=>mundosCobre[id]??mundosCobre[3];
export function mundoCobre(ambiente,vuelta=0,anterior=-1,pesos=[]){
 const orden=ambiente==='ciudad'?[1,3,0,2]:ambiente==='taller'?[2,3,0,1]:[3,0,2,1];
 const i=Number.isSafeInteger(vuelta)&&vuelta>=0?vuelta%orden.length:0;
 const rotado=orden.slice(i).concat(orden.slice(0,i)).filter(id=>id!==anterior);
 // Every third round retains the original rotation, preserving discovery.
 const elegido=vuelta%3===2?rotado[0]:rotado.reduce((a,id)=>valorCobre(pesos[id])>valorCobre(pesos[a])?id:a);
 return mundosCobre[elegido];
}

// Learn from intentional buttons only. At most one bounded weight per existing scene.
export const valorCobre=n=>Number.isInteger(n)?Math.max(-6,Math.min(6,n)):0;
export function reaccionCobre(pesos,id,signo){
 const p=[0,1,2,3].map(i=>valorCobre(pesos?.[i]));
 if(Number.isInteger(id)&&id>=0&&id<4&&(signo===-1||signo===1))p[id]=valorCobre(p[id]+signo*2);
 return p;
}

const atuendosCobre=['Bombardero cobre','Bombardero carmesí','Traje orbital','Traje de titanio','Abrigo de sal','Abrigo de nácar'];
export function vestuarioCobre(mundo,serie=0,anterior=-1){
 const familia=Number.isInteger(mundo)&&mundo>=0&&mundo<=2?mundo:1;
 const turno=Number.isSafeInteger(serie)&&serie>=0?serie%2:0;
 const candidato=familia*2+turno;
 const id=candidato===anterior?familia*2+1-turno:candidato;
 return {id,nombre:atuendosCobre[id]};
}
