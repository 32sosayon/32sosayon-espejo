const $=id=>document.getElementById(id);
const hora=new Intl.DateTimeFormat('es-CL',{hour:'2-digit',minute:'2-digit'});
let mes='';
function calendario(d){
 const m=d.getMonth(),a=d.getFullYear(),disp=new Date(a,m,1);
 $('mes-widget').textContent=new Intl.DateTimeFormat('es-CL',{month:'long',year:'numeric'}).format(d);
 const grid=$('calendario'),part=document.createDocumentFragment(),add=(n,k)=>{const cel=document.createElement('span');cel.textContent=n;cel.className=k||'';if(k==='hoy'){cel.setAttribute('aria-current','date');cel.setAttribute('aria-label','Hoy, día '+n)}part.append(cel)};
 for(const q of ['L','M','X','J','V','S','D'])add(q,'sem');
 for(let j=0;j<(disp.getDay()+6)%7;j++)add('');
 for(let j=1;j<=new Date(a,m+1,0).getDate();j++)add(j,j===d.getDate()?'hoy':'');
 grid.replaceChildren(part);
}
function tic(){
 const d=new Date(),k=d.getFullYear()+'/'+d.getMonth()+'/'+d.getDate();
 $('reloj-widget').textContent=hora.format(d);
 $('manoHora').style.transform='rotate('+((d.getHours()%12)*30+d.getMinutes()*.5)+'deg)';
 $('manoMin').style.transform='rotate('+d.getMinutes()*6+'deg)';
 if(k!==mes){mes=k;calendario(d)}
}
let visible=false, reloj=0;
try{$('nota-widget').value=(localStorage.getItem('pulso-widget-nota-v1')||'').slice(0,280);visible=localStorage.getItem('pulso-widgets-visible')==='si'}catch{}
function sincronizarReloj(){
 const encendido=visible&&!document.hidden;
 if(encendido&&!reloj){tic();reloj=setInterval(tic,15000)}
 if(!encendido&&reloj){clearInterval(reloj);reloj=0}
}
function visibilidad(){
 $('widgets').hidden=!visible;$('verwidgets').setAttribute('aria-expanded',String(visible));
 sincronizarReloj();
}
$('verwidgets').onclick=()=>{visible=!visible;visibilidad();try{localStorage.setItem('pulso-widgets-visible',visible?'si':'no')}catch{}};
$('nota-widget').oninput=e=>{try{localStorage.setItem('pulso-widget-nota-v1',e.target.value.slice(0,280));$('nota-estado').textContent='Guardada solo aquí.'}catch{$('nota-estado').textContent='No se pudo guardar la nota.'}};
document.addEventListener('visibilitychange',sincronizarReloj);visibilidad();
const dock=$('dock');let pendiente=0,ultimo;
function acercar(){
 pendiente=0;
 const x=ultimo;
 for(const b of dock.children){
  const rect=b.getBoundingClientRect(),dist=Math.abs(rect.x+rect.width*.5-x),c=Math.exp(-.5*Math.pow(dist/47,2));
  b.style.setProperty('--aumentar',String(1+.49*c));b.style.setProperty('--saltar',(-8*c)+'px');b.style.setProperty('--plano',String(Math.round(1+7*c)));
 }
}
dock.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;ultimo=e.clientX;if(!pendiente)pendiente=requestAnimationFrame(acercar)});
dock.addEventListener('pointerleave',()=>{if(pendiente){cancelAnimationFrame(pendiente);pendiente=0}for(const b of dock.children)for(const k of ['--aumentar','--saltar','--plano'])b.style.removeProperty(k)});
const panel=$('widgets'),key='pulso-web-orden-widgets';
function notasPersonales(){
 const clave='pulso-widgets-personales-v1',max=8;
 const crear=(tipo,texto)=>{const el=document.createElement(tipo);if(texto)el.textContent=texto;return el};
 const tarjeta=(titulo,nota)=>({titulo:titulo.trim().slice(0,48),nota:nota.trim().slice(0,280)});
 let notas=[],edicion=null;
 try{
  const datos=localStorage.getItem(clave);
  if(datos&&datos.length<=12000){
   const lista=JSON.parse(datos);
   if(Array.isArray(lista))notas=lista.slice(0,max).filter(e=>e&&typeof e.titulo==='string'&&typeof e.nota==='string').map(e=>tarjeta(e.titulo,e.nota)).filter(e=>e.titulo);
  }
 }catch{}
 const grupo=crear('section');grupo.className='widget nota-widget widgets-personales';grupo.setAttribute('aria-labelledby','widgets-personales-t');
 const titulo=crear('h2','Notas personales');titulo.id='widgets-personales-t';
 const lista=crear('div');lista.className='widgets-personales-lista';
 const form=crear('form');form.className='widgets-personales-form';
 const nombre=crear('input');nombre.type='text';nombre.required=true;nombre.maxLength=48;
 const texto=crear('textarea');texto.maxLength=280;texto.rows=2;
 const etiqueta=(valor,campo)=>{const l=crear('label',valor);l.append(campo);return l};
 const boton=(nombre,tipo='button')=>{const b=crear('button',nombre);b.type=tipo;return b};
 const guardar=boton('Crear widget','submit'),cancelar=boton('Cancelar edición');
 const estado=crear('small');estado.setAttribute('role','status');estado.textContent='Hasta 8 tarjetas, solo en este navegador.';
 const mandos=crear('div');mandos.append(guardar,cancelar);
 form.append(etiqueta('Título del widget',nombre),etiqueta('Texto del widget',texto),mandos);
 grupo.append(titulo,lista,form,estado);panel.append(grupo);
 function seleccionar(i=null){
  edicion=i;const actual=i===null?null:notas[i];
  nombre.value=actual?.titulo||'';texto.value=actual?.nota||'';
  guardar.textContent=actual?'Guardar cambios':'Crear widget';
  cancelar.hidden=!actual;nombre.disabled=texto.disabled=guardar.disabled=!actual&&notas.length>=max;
 }
 function guardarNotas(siguientes,mensaje){
  notas=siguientes;
  try{localStorage.setItem(clave,JSON.stringify(notas));estado.textContent=mensaje}
  catch{estado.textContent='Cambio en esta sesión; no se pudo guardar en este navegador.'}
  seleccionar();pintar();
 }
 function pintar(){
  const parte=document.createDocumentFragment();
  notas.forEach((n,i)=>{
   const item=crear('article');item.className='widget-personal';
   const nombre=crear('h3',n.titulo),contenido=crear('p',n.nota);
   const editar=boton('Editar'),borrar=boton('Quitar');
   editar.setAttribute('aria-label','Editar '+n.titulo);borrar.setAttribute('aria-label','Quitar '+n.titulo);
   editar.onclick=()=>{seleccionar(i);form.querySelector('input').focus()};
   borrar.onclick=()=>{guardarNotas(notas.filter((_,j)=>i!==j),'Widget quitado.');form.querySelector('input').focus()};
   item.append(nombre,contenido,editar,borrar);parte.append(item);
  });
  lista.replaceChildren(parte);
 }
 form.onsubmit=e=>{
  e.preventDefault();const n=tarjeta(nombre.value,texto.value);
  if(!n.titulo){estado.textContent='Escribe un título para tu widget.';return}
  if(edicion===null&&notas.length>=max){estado.textContent='Quita una tarjeta antes de crear otra.';return}
  const siguientes=notas.slice();
  if(edicion===null)siguientes.push(n);else siguientes[edicion]=n;
  guardarNotas(siguientes,'Widget guardado solo aquí.');
 };
 cancelar.onclick=()=>{seleccionar();nombre.focus()};
 seleccionar();pintar();
}
notasPersonales();
const tarjetas=[...panel.querySelectorAll('.widget')];
const guardarOrden=()=>{try{localStorage.setItem(key,JSON.stringify([...panel.children].map(e=>e.getAttribute('aria-labelledby'))))}catch{}};
try{const orden=JSON.parse(localStorage.getItem(key));if(Array.isArray(orden)&&new Set(orden).size===orden.length&&orden.every(id=>tarjetas.some(t=>t.getAttribute('aria-labelledby')===id))){const porId=id=>tarjetas.find(t=>t.getAttribute('aria-labelledby')===id);for(const card of [...orden.map(porId),...tarjetas.filter(t=>!orden.includes(t.getAttribute('aria-labelledby'))) ])panel.append(card)}}catch{}
for(const card of tarjetas){
 const h=card.querySelector('h2');h.tabIndex=0;h.title='Arrastra para ordenar o usa las flechas';
 h.onkeydown=e=>{const d={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[e.key];if(!d)return;const otro=d<0?card.previousElementSibling:card.nextElementSibling;if(!otro)return;e.preventDefault();if(d<0)otro.before(card);else otro.after(card);h.focus();guardarOrden()};
 h.onpointerdown=e=>{if(e.button!==0)return;h.setPointerCapture(e.pointerId);card.dataset.moviendo=''};
 h.onpointerup=e=>{if(!('moviendo'in card.dataset))return;const otro=document.elementFromPoint(e.clientX,e.clientY)?.closest('.widget');if(otro&&otro!==card&&panel.contains(otro)){if(card.compareDocumentPosition(otro)&Node.DOCUMENT_POSITION_FOLLOWING)otro.after(card);else otro.before(card);guardarOrden()}delete card.dataset.moviendo};
 h.onlostpointercapture=()=>{delete card.dataset.moviendo};
}


