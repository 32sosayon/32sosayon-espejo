const normal=x=>x.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').trim();
export function crearIndice(items){
 return items.map(({id,nombre})=>({id,nombre,llave:normal(nombre)}));
}
export function consultar(indice,t,pagina=0,limite=24){
 const q=normal(String(t).slice(0,90)),apps=[];
 const len=Math.min(48,Math.max(1,Math.floor(limite)||24)),desde=Math.max(0,Math.floor(pagina)||0)*len;
 let total=0;
 for(const a of indice){
  if(q&&!a.llave.includes(q))continue;
  if(total>=desde&&apps.length<len)apps.push({id:a.id,nombre:a.nombre});
  total++;
 }
 return {apps,total};
}
