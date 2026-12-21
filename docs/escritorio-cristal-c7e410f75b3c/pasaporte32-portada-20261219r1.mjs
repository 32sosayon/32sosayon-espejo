const key32='sosayon-pasaporte32-v1';
const propios=Object.freeze({
 'ciudad-bloques-32':{reto:'Termina el puente y entrega la carga sin caerte.',destinos:['caos-voxel-3d','neon-coast-sandbox','umbral-infinity-v4']},
 'escaneos-reales32':{reto:'Explora dos lugares reales en 3D.',destinos:['santiago-real32','orbe']},
 'umbral-infinity-v4':{reto:'Entra a otro distrito del Atlas y cambia de vehículo.',destinos:['atlas','santiago-real32','director-ia32']},
 'santiago-real32':{reto:'Recorre el escaneo a pie y ubica la misma entrada desde arriba.',destinos:['atlas','tierra360','orbe']},
 spawn32:{destinos:['orbe','tierra360']},

 orbe:{reto:'Aterriza en Saturno y vuelve a la órbita.',destinos:['tierra360','spawn32','senda','ofanim-orbita32']},
 tierra360:{reto:'Encuentra dos ciudades y compara sus panoramas con un lente distinto.',destinos:['santiago-real32','orbe','atlas','juanita']},
 'memento-vivere':{reto:'Llega al umbral de piedra y observa qué refleja.',destinos:['vigilia','senda','ascension-dmt']},
 vigilia:{reto:'Activa la sirena y vuelve a la calle con niebla.',destinos:['fractura','memento-vivere','concierto32']},
 ciudad:{reto:'Recorre un distrito a pie antes de volver a conducir.',destinos:['juanita','vice32','atlas']},
 umbral:{reto:'Cambia de sector y busca qué distingue a cada barrio.',destinos:['umbral-voxel','ascension-dmt','juanita']},
 'umbral-voxel':{reto:'Construye una señal de tres bloques para orientarte.',destinos:['umbral','reinos','genesis']},
 vice32:{reto:'Completa un tramo del GPS sin perder el camino.',destinos:['ciudad','juanita','costa-apex32']},
 fractura:{reto:'Encuentra el portal de obsidiana en la avenida neón.',destinos:['vigilia','ascension-dmt','genesis']},
 senda:{reto:'Pasa de la costa a la órbita y encuentra otra ruta.',destinos:['orbe','ofanim-orbita32','bahia-viva32']},


 'video-en-vivo':{reto:'Prueba dos ajustes de color y extrae un fotograma de un archivo tuyo.',destinos:['reinos','concierto32']},

 });
const unique=(arr,valid)=>Array.isArray(arr)?[...new Set(arr.filter(x=>typeof x==='string'&&valid.has(x)))].slice(0,64):[];
const validKeys=reg=>new Set(Object.keys(reg));
function clampState(raw,reg){
 const known=validKeys(reg);
 return {vistos:unique(raw?.vistos,known),favoritos:unique(raw?.favoritos,known),retos:unique(raw?.retos,known),ruta:Array.isArray(raw?.ruta)?raw.ruta.filter(x=>known.has(x)).slice(-24):[]};
}
function load(storage,reg){try{return clampState(JSON.parse(storage?.getItem(key32)||'{}'),reg)}catch{return clampState(null,reg)}}
function store(storage,data){try{if(!storage)return false;storage.setItem(key32,JSON.stringify(data));return true}catch{return false}}
export function rutaSegura32(path){return typeof path==='string'&&/^\/(?![\/\\])/.test(path)&&!/[\\\u0000-\u001f]/.test(path)}
export function relacionados32(reg,from,num=3){
 const keys=validKeys(reg), idx=[...keys].indexOf(from), all=[...keys], window=idx<0?all:all.slice(idx+1).concat(all.slice(0,idx));
 return [...new Set([...(propios[from]?.destinos||[]),...window])].filter(k=>keys.has(k)&&k!==from&&rutaSegura32(reg[k]?.[1])).slice(0,Math.max(0,Math.min(num,8)));
}
export function azar32(reg,from,visited=[],random=Math.random){
 const all=Object.keys(reg).filter(k=>k!==from&&rutaSegura32(reg[k]?.[1]));
 const noVistos=all.filter(k=>!visited.includes(k));const pool=noVistos.length?noVistos:all;
 if(!pool.length)return null;
 const raw=Number(random()), idx=Number.isFinite(raw)?Math.min(pool.length-1,Math.max(0,Math.floor(raw*pool.length))):0;
 return pool[idx];
}
export function progreso32(reg,storage){
 let s=load(storage,reg); const has=k=>Object.hasOwn(reg,k)&&rutaSegura32(reg[k]?.[1]);
 const flip=(field,k)=>{if(!has(k))return false;s[field]=s[field].includes(k)?s[field].filter(x=>x!==k):[...s[field],k].slice(-64);store(storage,s);return s[field].includes(k)};
 return {snapshot:()=>clampState(s,reg),reto:k=>propios[k]?.reto||null,
  anterior:k=>[...s.ruta].reverse().find(x=>x!==k&&has(x))||null,
  visita:k=>{if(!has(k))return;if(!s.vistos.includes(k))s.vistos.push(k);if(s.ruta.at(-1)!==k)s.ruta=[...s.ruta,k].slice(-24);store(storage,s)},
  guardar:k=>flip('favoritos',k),terminar:k=>propios[k]?.reto?flip('retos',k):false};
}
export function montarPortales32(reg,miniaturas,storage,viaje,doc=document){
 const $=id=>doc.getElementById(id);
 const dialog=$('portales32');
 if(!dialog||!doc.createElement)return {ver(){},visita(){}};
 const store=progreso32(reg,storage);
 let origen=null,regreso=null;
 const title=$('p32-titulo'),grid=$('p32-destinos'),status=$('p32-estado'),back=$('p32-volver'),star=$('p32-favorito'),task=$('p32-reto'),done=$('p32-listo'),launch=$('p32-aparte'),opts=$('p32-favoritos');
 const to=(k)=>{if(!Object.hasOwn(reg,k)||!rutaSegura32(reg[k]?.[1]))return;const anterior=origen;dialog.close();viaje(k,anterior)};
 const card=(k)=>{const b=doc.createElement('button');b.type='button';b.className='p32-card';b.dataset.destino=k;
  const pic=miniaturas[k];if(rutaSegura32(pic)){const im=doc.createElement('img');im.src=pic;im.alt='';im.width=384;im.height=240;im.loading='lazy';b.append(im)}
  const n=doc.createElement('span');n.textContent=reg[k][0];b.append(n);b.onclick=()=>to(k);return b};
 function render(){
  const p=store.snapshot(), exists=Object.hasOwn(reg,origen??'');
  title.textContent=exists?'Portales · '+reg[origen][0]:'Portales 32';
  const previous=store.anterior(origen);
  back.hidden=!previous;back.textContent=previous?'Volver a '+reg[previous][0]:'Volver';back.onclick=()=>to(previous);
  grid.replaceChildren(...relacionados32(reg,origen,3).map(card));
  status.textContent=p.vistos.length+' mundos visitados · '+p.retos.length+' retos marcados';
  const favoritos=p.favoritos.filter(k=>k!==origen);opts.hidden=favoritos.length===0;$('p32-favoritos-lista').replaceChildren(...favoritos.map(card));
  const reto=store.reto(origen);task.hidden=!reto;done.hidden=!reto;task.textContent=reto?'Reto libre: '+reto:'';
  done.textContent=p.retos.includes(origen)?'Quitar marca de reto':'Marcar reto hecho';done.setAttribute('aria-pressed',String(p.retos.includes(origen)));
  star.hidden=!exists;star.textContent=p.favoritos.includes(origen)?'Quitar favorito':'Guardar favorito';star.setAttribute('aria-pressed',String(p.favoritos.includes(origen)));
  launch.hidden=!exists||!rutaSegura32(reg[origen]?.[1]);if(!launch.hidden)launch.href=reg[origen][1];else launch.removeAttribute('href');
 }
 $('p32-cerrar').onclick=()=>dialog.close();
 $('p32-azar').onclick=()=>to(azar32(reg,origen,store.snapshot().vistos));
 star.onclick=()=>{store.guardar(origen);render()};
 done.onclick=()=>{store.terminar(origen);render()};
 dialog.addEventListener('close',()=>{if(regreso?.isConnected&&!regreso.closest('[hidden]'))regreso.focus({preventScroll:true})});
 return {visita:k=>store.visita(k),ver(k=null){origen=k;regreso=doc.activeElement;render();if(!dialog.open)dialog.showModal();$('p32-cerrar').focus({preventScroll:true})}};
}
