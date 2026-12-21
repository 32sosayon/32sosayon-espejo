import {dlsDetalle} from './dls-web.mjs';

// Presentación en CPU. Reutiliza el filtro de detalle de 32 Sosayon.
export function dlsVivo(box, gl, reportar, reloj=()=>performance.now()){
 let salida,ctx,bits,imagen,w0=0,h0=0,desbordes=0,pedida=true,tope=240;
 const publicar=estado=>{if(box.dataset.dls!==estado){box.dataset.dls=estado;reportar(estado)}};
 function ocultar(){if(salida)salida.hidden=true}
 function activar(si){
  pedida=si;desbordes=0;tope=240;ocultar();publicar(si?'preparando':'apagado');
 }
 function presentar(w,h,anchoPantalla,activo){
  if(!activo||!pedida){ocultar();return}
  const ow=Math.min(Math.floor(w*1.5),anchoPantalla,600),oh=Math.round(h*ow/w);
  if(ow<=w||oh<h){ocultar();publicar('sin-escalado');return}
  try{
   if(!salida){
    salida=document.createElement('canvas');salida.className='dls-vivo';salida.hidden=true;
    salida.setAttribute('aria-hidden','true');ctx=salida.getContext('2d',{alpha:false});
    if(!ctx)throw Error('Canvas 2D no disponible');
    box.append(salida);
   }
   if(w!==w0||h!==h0){bits=new Uint8Array(w*h*4);w0=w;h0=h}
   if(!imagen||ow!==salida.width||oh!==salida.height){salida.width=ow;salida.height=oh;imagen=ctx.createImageData(ow,oh)}
   const inicio=reloj();
   gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,bits);
   if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('Fotograma no disponible');
   dlsDetalle(bits,w,h,ow,oh,imagen.data,true);
   ctx.putImageData(imagen,0,0);
   const ms=reloj()-inicio;
   box.dataset.dlsCpuMs=ms.toFixed(1);
   desbordes=ms>28?desbordes+1:0;
   if(desbordes>=3){if(tope>192){tope=192;desbordes=0}else{pedida=false;ocultar();publicar('respaldo');return}}
   salida.hidden=false;box.dataset.dlsSalida=ow+'×'+oh;
   publicar('activo');
  }catch{pedida=false;ocultar();publicar('respaldo')}
 }
 return {activar,presentar,tope:()=>pedida?tope:Infinity};
}
