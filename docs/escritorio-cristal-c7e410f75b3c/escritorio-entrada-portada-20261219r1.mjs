import {montarPortales32} from "./pasaporte32-portada-20261219r1.mjs";
import {PALETAS,KEY,leer as leerAcento,guardar as guardarAcento,elegir as elegirAcento,color as colorAcento,activar as activarAcento,marcar as marcarAcento,resumen as resumenAcento} from './acento32.mjs';
import {crearIndice,consultar} from './galeria-indice.mjs';
import {leer32,grabar32,orden32,imagen32} from './dock-perfil.mjs?fotorrealista=20261214';
const cat={
 orbe:['Orbe Cosmos','https://32sosayon.com/orbe/','<circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="9" ry="3.1" transform="rotate(-25 12 12)"/>'],
 biblioteca:['Biblioteca de juegos','./biblioteca32.html','<rect x="3" y="7" width="18" height="11" rx="4"/><path d="M7 12h4m-2-2v4m6-2h.01m3 1h.01"/>'],
 ciudad:['Ciudad 32','https://32sosayon.com/jugar/ciudad32/','<path d="M4 20V10h4v10m2 0V5h4v15m2 0V8h4v12M3 20h18"/>'],
 alertas:['Alertas','./alertas.html','<path d="M12 3 22 20H2zM12 9v4m0 3v1"/>'],
 mapa:['Mapa sin conexión','./mapa.html','<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>'],
 umbral:['Umbral 32','https://32sosayon.com/jugar/umbral32-mapa/','<path d="M4 8h16l2 8-3 3-4-4H9l-4 4-3-3zm3 3v5m-2-2h4m7-1h1m2 2h1"/>']
};
const fijos=['orbe','ciudad','umbral','alertas','mapa'];
cat.senda=['Senda Abisal','https://32sosayon.com/jugar/','<path d="M12 3l5 14-5-3-5 3 5-14zM7 20h10"/>'];
const portadas32={"orbe":"/32sosayon-espejo/apps-32/miniaturas-v1/cosmos.svg","tierra360":"/32sosayon-espejo/apps-32/miniaturas-v1/orbe.svg","memento-vivere":"/32sosayon-espejo/apps-32/miniaturas-v1/memento-vivere.svg","vigilia":"/32sosayon-espejo/apps-32/miniaturas-v1/vigilia.svg","ciudad":"/32sosayon-espejo/apps-32/miniaturas-v1/ciudad32.svg","fractura":"/32sosayon-espejo/apps-32/miniaturas-v1/fractura.svg","genesis":"/32sosayon-espejo/apps-32/miniaturas-v1/genesis.svg","senda":"/32sosayon-espejo/apps-32/miniaturas-v1/senda.svg","atlas":"/32sosayon-espejo/apps-32/miniaturas-v1/atlas.svg","juanita":"/32sosayon-espejo/apps-32/miniaturas-v1/juanita.svg","umbral":"/32sosayon-espejo/apps-32/miniaturas-v1/umbral-mapa.svg","umbral-voxel":"/32sosayon-espejo/apps-32/miniaturas-v1/umbral-voxel.svg","reinos":"/32sosayon-espejo/apps-32/miniaturas-v1/reinos.svg","ascension-dmt":"/32sosayon-espejo/apps-32/miniaturas-v1/ascension-dmt.svg","bahia-viva32":"/32sosayon-espejo/apps-32/miniaturas-v1/bahia-viva32.svg","bahia-beta":"/32sosayon-espejo/apps-32/miniaturas-v1/bahia-beta.svg","ciudad-evo32":"/32sosayon-espejo/apps-32/miniaturas-v1/ciudad-evo32.svg","costa-apex32":"/32sosayon-espejo/apps-32/miniaturas-v1/costa-apex32.svg","ofanim":"/32sosayon-espejo/apps-32/miniaturas-v1/ofanim.svg","ofanim-orbita32":"/32sosayon-espejo/apps-32/miniaturas-v1/ofanim-orbita32.svg","travesia32":"/32sosayon-espejo/apps-32/miniaturas-v1/travesia32.svg","vice32":"/32sosayon-espejo/apps-32/miniaturas-v1/vice32.svg","concierto32":"/32sosayon-espejo/apps-32/miniaturas-v1/concierto32.svg","biblioteca":"/32sosayon-espejo/apps-32/miniaturas-v1/biblioteca32.svg","ciudad-clasico":"/32sosayon-espejo/apps-32/miniaturas-v1/ciudad-clasico.svg","umbral-clasico":"/32sosayon-espejo/apps-32/miniaturas-v1/umbral-clasico.svg","mapa":"/32sosayon-espejo/apps-32/miniaturas-v1/mapa-conexion.svg","alertas":"https://32sosayon.com/apps-32/miniaturas-v1/alertas-ciudad.svg","estado-32":"/32sosayon-espejo/apps-32/miniaturas-v1/estado-32.svg","mesa-32":"/32sosayon-espejo/apps-32/miniaturas-v1/mesa-32.svg","taller-respaldo":"/32sosayon-espejo/apps-32/miniaturas-v1/taller-respaldo.svg"};
const destacadas32=Object.keys(cat);
Object.assign(cat,{"tierra360":["Orbe · Tierra 360°","/orbe/?mundo=tierra","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"memento-vivere":["Memento Vivere","/orbe/?mundo=memento","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"vigilia":["Vigilia · Calle Niebla","/orbe/?mundo=vigilia","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"fractura":["Fractura Nocturna","https://32sosayon.com/jugar/fractura-nocturna32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"genesis":["GÉNESIS‑∞","https://32sosayon.com/jugar/genesis32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"atlas":["Ciudad 32 · Atlas","https://32sosayon.com/jugar/atlas-prueba-32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"juanita":["Avenida Juanita","/jugar/atlas-prueba-32/juanita-atmosfera-32.html?entrada=avenida-juanita&cruce=jp2","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"umbral-voxel":["Umbral 32 · Voxel","https://32sosayon.com/jugar/umbral32-voxel/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"reinos":["Estudio de Reinos","https://32sosayon.com/jugar/estudio-reinos32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"ascension-dmt":["Ascensión DMT","https://32sosayon.com/jugar/ascension-dmt/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"bahia-viva32":["Bahía Viva 32","https://32sosayon.com/jugar/bahia-viva32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"bahia-beta":["Bahía Omega · Costa Violeta","/bahia-jugar-beta/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"ciudad-evo32":["Ciudad 32 · Evolución","https://32sosayon.com/jugar/ciudad-evo32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"costa-apex32":["Ofanim · Costa Apex","https://32sosayon.com/jugar/costa-apex32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"ofanim":["Universo Ofanim","https://32sosayon.com/jugar/ofanim/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"ofanim-orbita32":["Ofanim · Órbita 32","https://32sosayon.com/jugar/ofanim-orbita32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"travesia32":["Travesía 32","https://32sosayon.com/jugar/travesia32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"vice32":["Vice 32","https://32sosayon.com/jugar/vice32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"concierto32":["La Noche Cambia de Piel","https://32sosayon.com/escritorio-cristal-c7e410f75b3c/ciudad32/concierto.html","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"ciudad-clasico":["Ciudad 32 · Rodelillo","https://32sosayon.com/escritorio-cristal-c7e410f75b3c/ciudad32/ciudad32.html","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"umbral-clasico":["Umbral 32 · Juego mutable","https://32sosayon.com/escritorio-cristal-c7e410f75b3c/umbral32.html","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"estado-32":["Estado 32","/estado32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"mesa-32":["Mesa 32","/mesa/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"],"taller-respaldo":["Taller de respaldo 32","/taller-32/","<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"4\"/>"]});
Object.assign(cat,{"eclipse-arena-luz": ["ECLIPSE · Arena de Luz", "https://32sosayon.com/jugar/eclipse-arena-luz/", "<path d=\"M4 20V4h16v16z\"/>"], "muelle-en-vivo": ["Muelle 32 · En vivo", "https://32sosayon.com/jugar/muelle-en-vivo/", "<path d=\"M4 20V4h16v16z\"/>"], "video-en-vivo": ["Motor 32 · Edición local de video", "https://32sosayon.com/jugar/video-en-vivo/", "<path d=\"M4 20V4h16v16z\"/>"], "costa-neon-la-ruta": ["Costa Neón: La Ruta", "https://32sosayon.com/jugar/costa-neon-la-ruta/", "<path d=\"M4 20V4h16v16z\"/>"], "caos-voxel-clasico": ["Caos Voxel · Clásico 2D", "https://32sosayon.com/jugar/caos-voxel-clasico/", "<path d=\"M4 20V4h16v16z\"/>"]});Object.assign(portadas32,{"eclipse-arena-luz": "/32sosayon-espejo/apps-32/miniaturas-v1/eclipse-arena-luz.svg", "muelle-en-vivo": "/32sosayon-espejo/apps-32/miniaturas-v1/muelle-en-vivo.svg", "video-en-vivo": "/32sosayon-espejo/apps-32/miniaturas-v1/video-en-vivo.svg", "costa-neon-la-ruta": "/32sosayon-espejo/apps-32/miniaturas-v1/costa-neon-la-ruta.svg", "caos-voxel-clasico": "/32sosayon-espejo/apps-32/miniaturas-v1/caos-voxel-clasico.svg"});
cat['santiago-real32']=['Santiago Real 3D · Baquedano','https://32sosayon.com/santiago-real-3d/','<path d="M3 19v-7l4-6h10l4 6v7M7 19v-5h10v5M3 12h18"/>'];
portadas32['santiago-real32']='/32sosayon-espejo/apps-32/miniaturas-v1/baquedano-real32.webp';
cat['voz-32']=['Voz 32 · Guía del escritorio','/voz-32/','<path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3M6 11a6 6 0 0 0 12 0m-6 6v4m-4 0h8"/>'];
portadas32['voz-32']='/32sosayon-espejo/apps-32/miniaturas-v1/voz-32.svg';
cat.spawn32=['Spawn','https://32sosayon.com/spawn-32/','<path d="M5 5h14v14H5Z"/>'];
portadas32.spawn32='/32sosayon-espejo/apps-32/miniaturas-v1/spawn32.svg';
cat.marea32=['Muelle 32: Señales de Marea','https://32sosayon.com/jugar/senales-de-marea/','<path d="M6 18V6h12v12Z"/>'];
portadas32.marea32='/32sosayon-espejo/apps-32/miniaturas-v1/marea32.svg';
const retirados2d32=["caos-voxel-clasico", "costa-neon-la-ruta", "eclipse-arena-luz", "marea32", "muelle-en-vivo"];
for(const id of retirados2d32){delete cat[id];delete portadas32[id];}
cat["umbral-infinity-v4"]=["Umbral 32 · Infinity", "https://32sosayon.com/jugar/umbral-infinity-v4/", "<path d=\"M5 5h14v14H5Z\"/>"];
portadas32["umbral-infinity-v4"]="/32sosayon-espejo/apps-32/miniaturas-v1/umbral-infinity-v4.webp";
cat["director-ia32"]=["Director IA · Misiones", "/director-ia32/", "<path d=\"M5 5h14v14H5Z\"/>"];
portadas32["director-ia32"]="/32sosayon-espejo/apps-32/miniaturas-v1/director-ia32.svg";
cat["neon-coast-sandbox"]=["Neon Coast · Sandbox 3D", "https://32sosayon.com/jugar/neon-coast-sandbox/", "<path d=\"M5 5h14v14H5Z\"/>"];
portadas32["neon-coast-sandbox"]="/32sosayon-espejo/apps-32/miniaturas-v1/neon-coast-sandbox.svg";
cat["caos-voxel-3d"]=["Caos Voxel · Mundo Infinito 3D", "https://32sosayon.com/jugar/caos-voxel-3d/", "<path d=\"M5 5h14v14H5Z\"/>"];
portadas32["caos-voxel-3d"]="/32sosayon-espejo/apps-32/miniaturas-v1/caos-voxel-3d.svg";
cat["ciudad-bloques-32"]=["Ciudad de Bloques 32 · Puente de Carga", "https://32sosayon.com/jugar/ciudad-bloques-32/", "<path d=\"M5 19V5h14v14Z\"/>"];
portadas32["ciudad-bloques-32"]="/32sosayon-espejo/apps-32/miniaturas-v1/ciudad-bloques-32.webp";
cat["escaneos-reales32"]=["Escaneos del mundo · Atlas 3D", "https://32sosayon.com/santiago-real-3d/mundo/", "<path d=\"M5 19V5h14v14Z\"/>"];
portadas32["escaneos-reales32"]="/32sosayon-espejo/santiago-real-3d/mundo/fotos/petra.webp";
const tactilSolo=matchMedia('(pointer:coarse) and (hover:none)'),punteroFino=matchMedia('(any-pointer:fine)');
const pantallaChica32=matchMedia('(max-width: 720px), (max-height: 520px) and (orientation: landscape)');
const destacadosInicio32=["ciudad-bloques-32", "escaneos-reales32"];
const nuevos3d32=["umbral-infinity-v4", "director-ia32", "neon-coast-sandbox", "caos-voxel-3d", "santiago-real32"];
const inicioY3D=[...new Set([...destacadosInicio32,...nuevos3d32])];
const appsCatalogo=()=>[...inicioY3D.map(id=>[id,cat[id]]),...Object.entries(cat).filter(([id])=>!inicioY3D.includes(id))];
async function actualizarCatalogo(){document.getElementById('catalogo-estado').textContent=appsCatalogo().length+' aplicaciones en esta vista web.'}
const $=id=>document.getElementById(id),mesa=$('mesa'),ventanas=$('ventanas'),apps=$('apps');
const abiertas=new Map(); let capa=1;
const almacen=(()=>{try{return localStorage}catch{return null}})();
let perfil=leer32(almacen),ordenPendiente=false;
const acento=leerAcento(almacen);
const portales32=montarPortales32(cat,portadas32,almacen,(destino,origen)=>{
 if(origen&&abiertas.has(origen)){const anterior=abiertas.get(origen);anterior.hidden=true;visibilidadCiudad(anterior)}
 abrir(destino);
});
$('p32-apps')?.addEventListener('click',()=>portales32.ver());
function estadoColor(){
 const g=colorAcento(acento),p=PALETAS[g];
 document.body.dataset.acento=g;
 $('acento32').value=g;$('pruebaColor32').checked=acento.prueba;
 const resultados=resumenAcento(acento);
 $('colorEstado32').textContent=acento.prueba
  ? p.nombre+' asignado · '+resultados[g].dias+' días de uso · '+resultados[g].abrieron+' con apertura · '+resultados[g].regresos+' regresos al día siguiente. Solo en este navegador; no declara ganador.'
  : 'Modo manual · '+p.nombre+'. Sin medición de color.';
 for(const w of abiertas.values())visibilidadCiudad(w);
}
$('acento32').onchange=e=>{elegirAcento(acento,e.target.value);guardarAcento(almacen,acento);estadoColor()};
$('pruebaColor32').onchange=e=>{activarAcento(acento,e.target.checked);marcarAcento(acento);guardarAcento(almacen,acento);estadoColor()};
$('borrarColor32').onclick=()=>{acento.grupo=null;acento.dias={};acento.prueba=false;guardarAcento(almacen,acento);estadoColor()};
if(marcarAcento(acento))guardarAcento(almacen,acento);

function boton(c,clase,nombre,arte){
 const b=document.createElement('button');b.type='button';b.className=clase;b.dataset.app=c;b.setAttribute('aria-label',nombre);
 const x=document.createElement('span');x.className='appicon '+c;x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+arte+'</svg>';
 if(portadas32[c]){const im=new Image();im.src=portadas32[c];im.alt='';im.decoding='async';im.loading='lazy';x.replaceChildren(im);}
 const sm=document.createElement('small');sm.textContent=nombre;
 b.append(x,sm);return b;
}
let pagina=0,indice=null,grupo32='todas';
const tiposInicio32={
 jugar:new Set(['ciudad-bloques-32','umbral-infinity-v4','neon-coast-sandbox','caos-voxel-3d','ciudad','senda','memento-vivere','vigilia','fractura','genesis','umbral','umbral-voxel','ciudad-evo32','ciudad-clasico','vice32','umbral-clasico','bahia-viva32','bahia-beta','biblioteca']),
 explorar:new Set(['orbe','tierra360','escaneos-reales32','santiago-real32','atlas','juanita','ofanim','ofanim-orbita32','costa-apex32','travesia32','ascension-dmt','concierto32','spawn32']),
 crear:new Set(['director-ia32','voz-32','reinos','video-en-vivo','mesa-32','taller-respaldo'])
};
function ponerGrupo32(key){
 grupo32=Object.hasOwn(tiposInicio32,key)?key:'todas';indice=null;pagina=0;
 for(const b of document.querySelectorAll('#tipos-app32 [data-grupo32]'))b.setAttribute('aria-pressed',String(b.dataset.grupo32===grupo32));
}
for(const b of document.querySelectorAll('#tipos-app32 [data-grupo32]'))b.addEventListener('click',()=>{ponerGrupo32(b.dataset.grupo32);catalogo();});

function catalogo(){
 if(!indice)indice=crearIndice(appsCatalogo().filter(([id])=>grupo32==='todas'||tiposInicio32[grupo32].has(id)).map(([id,[nombre]])=>({id,nombre})));
 const resultado=consultar(indice,$('busca').value,pagina,24);
 if(pagina>0&&!resultado.apps.length){pagina=0;return catalogo()}
 $('rejilla').replaceChildren(...resultado.apps.map(({id:k})=>{const [n,,art]=cat[k],b=boton(k,'appitem',n,art);b.onclick=()=>abrir(k);return b}));
 $('catalogo-estado').textContent=resultado.total+' '+(resultado.total===1?'aplicación':'aplicaciones');
 $('sin').hidden=resultado.total!==0;$('paginador').hidden=resultado.total<=24;
 $('anterior32').disabled=pagina===0;$('siguiente32').disabled=24*(pagina+1)>=resultado.total;$('pagina32').textContent=1+pagina+' / '+Math.max(1,Math.ceil(resultado.total/24));
}
for(const entrada of [tactilSolo,punteroFino,pantallaChica32])entrada.addEventListener('change',()=>{indice=null;if(!apps.hidden){catalogo();}});
$('anterior32').onclick=()=>{if(pagina>0){pagina--;catalogo()}};
$('siguiente32').onclick=()=>{pagina++;catalogo()};
function visibilidadCiudad(el){
 if(el.dataset.ventana!=='ciudad')return;
 const juego=el.querySelector('iframe')?.contentWindow;
 juego?.postMessage({tipo:'sosayon:visibilidad-juego',visible:!el.hidden},location.origin);
 juego?.postMessage({tipo:'sosayon:acento',color:colorAcento(acento)},location.origin);
}
function activar(el){el.hidden=false;el.style.zIndex=String(++capa);visibilidadCiudad(el)}
addEventListener('message',e=>{
 if(e.origin!==location.origin)return;
 const biblioteca=abiertas.get('biblioteca');
 if(e.source===biblioteca?.querySelector('iframe')?.contentWindow&&e.data?.tipo==='sosayon:biblioteca-abrir-ciudad'){abrir('ciudad');return;}
 const w=abiertas.get('ciudad');
 if(!w||w.querySelector('iframe')?.contentWindow!==e.source)return;
 if(e.data?.tipo==='sosayon:ciudad-primer-cuadro')w.cerrarIntro32?.('primer-cuadro');
 if(e.data?.tipo==='sosayon:ventana-habla'&&['mapa','alertas','umbral'].includes(e.data.destino))abrir(e.data.destino);
 if(e.data?.tipo==='sosayon:acento-manual'&&elegirAcento(acento,e.data.color)){
  guardarAcento(almacen,acento);estadoColor();
 }
});
function introCiudad(win){
 const cover=document.createElement('section');
 cover.className='intro-ciudad32';cover.setAttribute('aria-label','Entrada de Ciudad 32');
 const texto=document.createElement('div');
 const marca=document.createElement('small');marca.textContent='SOSAYON PRESENTA';
 const h=document.createElement('h2');h.textContent='Ciudad 32';
 const st=document.createElement('p');st.setAttribute('role','status');st.textContent='Abriendo el mundo…';
 const skip=document.createElement('button');skip.type='button';skip.textContent='Saltar entrada';
 texto.append(marca,h,st,skip);cover.append(texto);
 const video=document.createElement('video');
 const ligero=matchMedia('(prefers-reduced-motion: reduce)').matches||navigator.connection?.saveData||['2g','slow-2g'].includes(navigator.connection?.effectiveType);
 if(!ligero){
  video.muted=true;video.defaultMuted=true;video.autoplay=true;video.playsInline=true;video.setAttribute('aria-hidden','true');
  video.poster='./ciudad-intro-poster.jpg';video.src='./ciudad-intro.mp4';cover.append(video);
 }
 let timer;
 const cerrar=razon=>{
  clearTimeout(timer);video.pause();video.removeAttribute('src');
  if(video.isConnected)video.load();
  cover.remove();win.dataset.introFin=razon;win.cerrarIntro32=null;
 };
 win.cerrarIntro32=cerrar;skip.onclick=()=>cerrar('omitida');
 cover.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();cerrar('omitida')}});
 video.onended=()=>{video.pause();video.hidden=true;};
 video.onerror=()=>{video.hidden=true;};
 cover.dataset.medio=ligero?'imagen':'video';
 timer=setTimeout(()=>{st.textContent='Si tarda más, puedes saltar la entrada.';video.pause();video.hidden=true;},9000);
 return cover;
}
function cerrarMenu(){apps.hidden=true}
function abrirMenu(enfocar=false){apps.hidden=false;ponerGrupo32('todas');$('busca').value='';catalogo();(enfocar===true||!soloTacto32()?$('busca'):apps).focus({preventScroll:true});}
function abrir(k,contar=true){
 cerrarMenu();
 if(!Object.hasOwn(cat,k))return;
 if(contar){portales32.visita(k);if(inicioGuardables32.has(k)){try{almacen?.setItem('pulso32-ultimo-mundo-v1',k)}catch{}actualizarVolver32();}}
 if(contar&&marcarAcento(acento,true)){guardarAcento(almacen,acento);estadoColor();}
 if(contar&&perfil.uso){perfil.aperturas[k]=Math.min(99999,(perfil.aperturas[k]||0)+1);grabar32(almacen,perfil);ordenPendiente=true;}const [nombre,ruta]=cat[k];
 if(abiertas.has(k)){activar(abiertas.get(k));return}
 const win=document.createElement('article');win.className='ventana';win.dataset.ventana=k;win.setAttribute('aria-label',nombre);
 const w=mesa.clientWidth,h=mesa.clientHeight,ancho=Math.min(w-14,k==='ciudad'?1020:940),alto=Math.min(h-14,610);
 const dx=(abiertas.size%3)*15;
 win.style.width=ancho+'px';win.style.height=alto+'px';win.style.left=Math.min(w-ancho,Math.max(7,(w-ancho)/2+dx))+'px';win.style.top=Math.min(h-alto,Math.max(7,(h-alto)/2+dx))+'px';
 const bar=document.createElement('div');bar.className='barra';
 const titulo=document.createElement('strong');titulo.textContent=nombre;
 const acciones=document.createElement('nav');
 const min=document.createElement('button'),fin=document.createElement('button');min.textContent='−';fin.textContent='×';min.setAttribute('aria-label','Minimizar '+nombre);fin.setAttribute('aria-label','Cerrar '+nombre);
 min.onclick=()=>{win.cerrarIntro32?.('minimizado');win.hidden=true;visibilidadCiudad(win);if(ordenPendiente)armarDock();document.querySelector('#dock [data-app="'+k+'"]')?.focus()};
 fin.onclick=()=>{win.cerrarIntro32?.('cerrado');win.remove();abiertas.delete(k);if(ordenPendiente)armarDock();document.querySelector('#dock [data-app="'+k+'"]')?.focus()};
 const salto=docPortales(cat[k][0],k);
 acciones.append(salto,min,fin);bar.append(titulo,acciones);
 const frame=document.createElement('iframe');frame.title=nombre;if(ruta.startsWith('/catalogo/'))frame.setAttribute('sandbox','allow-scripts');frame.src=ruta;if(portadas32[k]){frame.allow='fullscreen; gamepad';frame.allowFullscreen=true;}if(k==='ciudad'){frame.allow='accelerometer; gyroscope; fullscreen';frame.allowFullscreen=true;frame.addEventListener('load',()=>visibilidadCiudad(win));}
 win.append(bar,frame);ventanas.append(win);abiertas.set(k,win);activar(win);
 win.addEventListener('pointerdown',()=>activar(win));
 let drag=null;
 const coord=e=>matchMedia('(orientation:portrait) and (pointer:coarse)').matches&&document.documentElement.hasAttribute('data-juego-horizontal32')?[e.clientY,document.documentElement.clientWidth-e.clientX]:[e.clientX,e.clientY];
 bar.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button'))return;drag=[...coord(e),win.offsetLeft,win.offsetTop];bar.setPointerCapture(e.pointerId)});
 bar.addEventListener('pointermove',e=>{if(!drag)return;const [x,y,a,b]=drag,[u,v]=coord(e);win.style.left=Math.max(0,Math.min(mesa.clientWidth-120,a+u-x))+'px';win.style.top=Math.max(0,Math.min(mesa.clientHeight-41,b+v-y))+'px'});
 bar.addEventListener('lostpointercapture',()=>{drag=null});
}
$('verapps').onclick=()=>{if(!apps.hidden){cerrarMenu();return;}for(const w of abiertas.values()){w.cerrarIntro32?.('aplicaciones');w.hidden=true;visibilidadCiudad(w);}abrirMenu()};$('cerrarapps').onclick=cerrarMenu;$('busca').oninput=()=>{pagina=0;catalogo()};
$('verescritorio').onclick=()=>{cerrarMenu();for(const w of abiertas.values()){w.hidden=true;visibilidadCiudad(w)}};
const dock=$('dock');
const iconoApps='<rect x="4" y="4" width="6" height="6" rx="1.3"/><rect x="14" y="4" width="6" height="6" rx="1.3"/><rect x="4" y="14" width="6" height="6" rx="1.3"/><rect x="14" y="14" width="6" height="6" rx="1.3"/>';
function docPortales(nombre,k){
 const b=document.createElement('button');b.type='button';b.className='p32-abrir';b.textContent='Portales';b.setAttribute('aria-label','Portales desde '+nombre);
 b.onclick=()=>portales32.ver(k);return b;
}
function armarDock(){
 const rutas=[...new Set([...fijos,...destacadas32.filter(k=>k!=='biblioteca')])];
 const senales=rutas.reduce((total,k)=>total+(perfil.aperturas[k]||0),0);
 const perfilOrden=senales>=3?perfil:{...perfil,uso:false};
 const ordenAprendido=orden32(rutas,perfilOrden,innerWidth),order=['orbe',...ordenAprendido.filter(k=>k!=='orbe')].slice(0,ordenAprendido.length),keys=[...order,'apps'].join('|')+(perfil.avatar?'|personal':'');
 if(dock.dataset.orden===keys&&!ordenPendiente)return;
 const foco=String(document.activeElement?.dataset?.app||'');ordenPendiente=false;dock.dataset.orden=keys;
 const items=order.map(k=>{
  const [n,,art]=cat[k],b=boton(k,'dockitem',n,art);
  if(k==='ia'&&perfil.avatar){
   const img=new Image();img.src=perfil.avatar;img.alt='';img.className='avatar-ia32';b.querySelector('.appicon').replaceChildren(img);
  }
  b.onclick=()=>abrir(k);return b;
 });
 const bo=boton('apps','dockitem','Aplicaciones',iconoApps);bo.onclick=abrirMenu;bo.classList.add('cuadricula');
 dock.replaceChildren(...items,bo);
 if(foco)[...dock.children].find(x=>x.dataset.app===foco)?.focus();
}
function leerControles(){
 $('tono32').value=perfil.tono;$('fondo32').value=perfil.fondo;$('cantidad32').value=String(perfil.limite);$('uso32').checked=perfil.uso;$('agente32').checked=perfil.agente;
}
function cambio(){
 document.body.dataset.fondo32=perfil.fondo;document.body.dataset.tono32=perfil.tono;
 $('prefsEstado').textContent=grabar32(almacen,perfil)?'Preferencia guardada.':'No se pudo guardar.';
 ordenPendiente=true;armarDock();
}
$('verpreferencias').onclick=()=>{leerControles();estadoColor();$('preferencias').showModal()};
$('tono32').onchange=e=>{perfil.tono=e.target.value;cambio()};
$('otroTema32').onclick=()=>{perfil.tono=perfil.tono==='claro'?'oscuro':'claro';leerControles();cambio()};
$('fondo32').onchange=e=>{perfil.fondo=e.target.value;cambio()};
$('cantidad32').onchange=e=>{perfil.limite=Number(e.target.value);cambio()};
$('uso32').onchange=e=>{perfil.uso=e.target.checked;cambio()};
$('restablecerOrden32').onclick=()=>{perfil.aperturas={};cambio();$('prefsEstado').textContent='Orden aprendido restablecido.'};
$('agente32').onchange=e=>{perfil.agente=e.target.checked;cambio()};
$('quitarAvatar32').onclick=()=>{perfil.avatar='';cambio()};
$('avatar32').onchange=async e=>{
 try{if(e.target.files[0]){perfil.avatar=await imagen32(e.target.files[0]);cambio()}}
 catch(err){$('prefsEstado').textContent=err.message}
 finally{e.target.value=''}
};
dock.addEventListener('pointerleave',()=>{if(ordenPendiente)armarDock()});
addEventListener('resize',()=>armarDock());
document.body.dataset.fondo32=perfil.fondo;document.body.dataset.tono32=perfil.tono;armarDock();actualizarCatalogo();estadoColor();
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!apps.hidden){cerrarMenu();$('verapps').focus()}});
const reloj=()=>{$('hora').textContent=new Intl.DateTimeFormat('es-CL',{hour:'2-digit',minute:'2-digit'}).format(new Date())};reloj();setInterval(reloj,15000);
addEventListener('resize',()=>{for(const v of abiertas.values()){v.style.width=Math.min(v.offsetWidth||940,mesa.clientWidth-10)+'px';v.style.height=Math.min(v.offsetHeight||610,mesa.clientHeight-10)+'px';v.style.left=Math.min(v.offsetLeft,Math.max(0,mesa.clientWidth-v.offsetWidth))+'px';v.style.top=Math.min(v.offsetTop,Math.max(0,mesa.clientHeight-v.offsetHeight))+'px'}});



// Navigation stays inside the current document; no interception of Android or browser history.
function soloTacto32(){return pantallaChica32.matches&&tactilSolo.matches&&!punteroFino.matches;}
const estiloMovil32=document.createElement('style');
estiloMovil32.id='cajon-movil32';estiloMovil32.textContent=`
#navega-movil32{display:none}
html[data-apps-movil32] #apps{width:calc(100% - 24px);max-width:680px;top:6px;max-height:calc(100% - 10px);padding:12px 15px;overflow:auto;border-radius:22px;border-color:#7d9ba747;background:#101a27f3;box-shadow:0 12px 35px #0207149e}
html[data-apps-movil32] .appsheader h1{font-size:1.13rem}
html[data-apps-movil32] #busca{display:block;width:100%;min-height:42px;border:0;border-radius:18px;padding:8px 14px;background:#293649;font-size:1rem}
html[data-apps-movil32] #rejilla{grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:10px;margin-top:12px}
html[data-apps-movil32] #rejilla button{min-height:64px;padding:5px}
html[data-apps-movil32] #rejilla .appicon{width:43px;height:43px;border-radius:15px;background:#20394a;border-color:#8ab6cc77}
html[data-apps-movil32] #rejilla small{font-size:.75rem;text-align:center}
html[data-apps-movil32] #navega-movil32:not([hidden]){position:fixed;bottom:6px;left:50%;transform:translateX(-50%);z-index:110;display:flex;gap:8px;align-items:center;padding:3px 8px;border-radius:26px;background:#142236e8;border:1px solid #7d9ba766;box-shadow:0 5px 16px #050a1680}
#navega-movil32 button{font:inherit;font-size:.83rem;min-width:68px;min-height:44px;border:0;border-radius:19px;color:#f4f7fd;background:#26374b;padding:3px 10px}

html[data-apps-movil32] body[data-tono32=claro] #apps{background:#f1f5fcfa;border-color:#a3b4ce;color:#17273d}
html[data-apps-movil32] body:has(#navega-movil32:not([hidden])) > footer{visibility:hidden;pointer-events:none}
@media (orientation:portrait) and (pointer:coarse){
 html:not([data-juego-horizontal32]) body{inset:0;width:100dvw;height:100dvh;transform:none}
}
html[data-juego-horizontal32] #mesa{position:absolute;inset:0 0 56px;z-index:101}
html[data-juego-horizontal32] #ventanas .ventana[data-ventana=ciudad]:not([hidden]){
 inset:4px!important;width:auto!important;height:auto!important;min-width:0;min-height:0;resize:none
}

`;document.head.append(estiloMovil32);
apps.tabIndex=-1;
const navMovil32=document.createElement('nav');
navMovil32.id='navega-movil32';navMovil32.hidden=true;navMovil32.setAttribute('aria-label','Navegación dentro de Sosayon');
for(const [id,nombre] of [['atras-movil32','Atrás'],['inicio-movil32','Aplicaciones']]){
 const b=document.createElement('button');b.id=id;b.type='button';b.textContent=nombre;navMovil32.append(b);
}
mesa.after(navMovil32);
if(navMovil32){
 const visible32=()=>[...abiertas.values()].filter(w=>!w.hidden).sort((a,b)=>(+b.style.zIndex||0)-(+a.style.zIndex||0));
 const estadoNav32=()=>{
  const tacto=soloTacto32(),ventanasVivas=visible32();
  document.documentElement.toggleAttribute('data-apps-movil32',tacto);
  document.documentElement.toggleAttribute('data-juego-horizontal32',tacto&&apps.hidden&&ventanasVivas[0]?.dataset.ventana==='ciudad');
  navMovil32.hidden=!tacto||(apps.hidden&&!ventanasVivas.length);
 };
 $('atras-movil32').onclick=()=>{
  if(!apps.hidden){cerrarMenu();return;}
  visible32()[0]?.querySelector('.barra nav button:last-child')?.click();
 };
 $('inicio-movil32').onclick=()=>{$('verescritorio').click();abrirMenu()};
 for(const m of [tactilSolo,punteroFino,pantallaChica32])m.addEventListener('change',estadoNav32);
 new MutationObserver(estadoNav32).observe(ventanas,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','style']});
 new MutationObserver(estadoNav32).observe(apps,{attributes:true,attributeFilter:['hidden']});
 estadoNav32();
}

const hub32=$('portada-pulso32');
const inicioGuardables32=new Set([...tiposInicio32.jugar,...tiposInicio32.explorar]);
const ul32=$('pulso32-volver');
function actualizarVolver32(){
 let id='';try{id=almacen?.getItem('pulso32-ultimo-mundo-v1')||'';}catch{}
 ul32.hidden=!inicioGuardables32.has(id)||!Object.hasOwn(cat,id);
 if(!ul32.hidden){ul32.textContent='Volver a '+cat[id][0].split(' · ')[0];ul32.onclick=()=>abrir(id);}
}
actualizarVolver32();
$('companeros-inicio32').append($('acompanantes32'));
for(const b of hub32.querySelectorAll('[data-pulso-open]'))b.addEventListener('click',()=>abrir(b.dataset.pulsoOpen));
$('pulso32-buscar').onclick=()=>abrirMenu(true);
const plegar=$('pulso32-plegar');
function mostrarInicio32(v){
 hub32.toggleAttribute('data-plegado',!v);plegar.textContent=v?'Ver fondo':'Ver inicio';plegar.setAttribute('aria-expanded',String(v));$('pulso32-principal').hidden=!v;
}
plegar.onclick=()=>mostrarInicio32(plegar.getAttribute('aria-expanded')!=='true');
const vuelveInicio=$('verescritorio').onclick;
$('verescritorio').onclick=()=>{vuelveInicio();mostrarInicio32(true);};

if(new URLSearchParams(location.search).get('vista')==='apps')abrirMenu();
// La portada solo abre juegos cuando la persona usa sus accesos.
