export const PALETAS=Object.freeze({
 laguna:Object.freeze({nombre:'Laguna',acento:'#78e0e3',tinta:'#10232a'}),
 coral:Object.freeze({nombre:'Coral',acento:'#ffad9f',tinta:'#301c23'})
});
export const KEY='sosayon.acento.32.v1';
export const valido=v=>Object.hasOwn(PALETAS,v);
export function leer(store){
 try{
  const x=JSON.parse(store?.getItem(KEY)||'null');
  if(x&&valido(x.modo)&&(!x.grupo||valido(x.grupo))){
   const dias=Object.fromEntries(Object.entries(x.dias||{}).filter(([k,v])=>/^\d{4}-\d\d-\d\d$/.test(k)&&valido(v?.grupo)&&typeof v?.abierta==='boolean').sort().slice(-31));
   return {modo:x.modo,grupo:x.grupo||null,prueba:x.prueba===true&&valido(x.grupo),dias};
  }
 }catch{}
 return {modo:'laguna',grupo:null,prueba:false,dias:{}};
}
export function guardar(store,s){try{store?.setItem(KEY,JSON.stringify(s));return !!store}catch{return false}}
export function elegir(s,v){if(!valido(v))return false;s.modo=v;s.prueba=false;return true}
export const color=s=>s.prueba?s.grupo:s.modo;
export function activar(s,si,sorteo=()=>Math.random()){
 s.prueba=!!si;
 if(si&&!s.grupo)s.grupo=sorteo()<.5?'laguna':'coral';
}
export function marcar(s,abierta=false,dia=new Date().toISOString().slice(0,10)){
 if(!s.prueba||!/^\d{4}-\d\d-\d\d$/.test(dia))return false;
 const a=s.dias[dia];s.dias[dia]={grupo:s.grupo,abierta:abierta||a?.abierta===true};
 for(const k of Object.keys(s.dias).sort().slice(0,-31))delete s.dias[k];
 return true;
}
export function resumen(s){
 const rows=Object.entries(s.dias).sort();
 return Object.fromEntries(Object.keys(PALETAS).map(g=>{
  const rr=rows.filter(([,v])=>v.grupo===g);
  return [g,{dias:rr.length,abrieron:rr.filter(([,v])=>v.abierta).length,regresos:rr.filter(([k],i)=>i&&Date.parse(k)-Date.parse(rr[i-1][0])===86400000).length}];
 }));
}
export function contraste(a,b){
 const lin=h=>h<=.04045?h/12.92:((h+.055)/1.055)**2.4;
 const lum=h=>[.2126,.7152,.0722].reduce((v,c,i)=>v+c*lin(parseInt(h.slice(1+i*2,3+i*2),16)/255),0);
 const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);
}
