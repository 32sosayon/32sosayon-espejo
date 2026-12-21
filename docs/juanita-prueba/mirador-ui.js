(() => {
 const status=document.getElementById("mirador32");
 const text=[
  "Sigue derecho al oriente hasta la pasarela iluminada.",
  "Mirador de Niebla · Acércate a la baliza verde en la plataforma.",
  "Baliza registrada · Regresa por la pasarela a Juanita.",
  "Recorrido completado · Puedes seguir explorando."
 ];
 function estado(value){
  let step=Number(value);
  const salto=document.getElementById("salto-directo32");
  const desdeAyuda=document.getElementById("salto");
  if(step===-1){status.hidden=true;salto.hidden=true;desdeAyuda.hidden=true; document.getElementById("help").open=false;return true;}
  if(!Number.isInteger(step)||step<0||step>=text.length)return false;
  status.hidden=false;salto.hidden=false;desdeAyuda.hidden=false;
  status.dataset.phase=String(step);
  status.textContent=text[step];
  return true;
 }
 window.JasperNative.register("MiradorNiebla32",{estado});
})();
