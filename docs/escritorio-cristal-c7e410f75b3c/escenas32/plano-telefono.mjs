// Traslado óptico, no toca el estado ni la posición del jugador.
export function planoTelefono(reloj=()=>performance.now()){
 let desde=0,hasta=0,inicio=0,lapso=0;
 const valor=()=>{
  if(lapso<=0)return hasta;
  const p=Math.max(0,Math.min(1,(reloj()-inicio)/lapso));
  const curva=p*p*(3-2*p);
  return desde+(hasta-desde)*curva;
 };
 return {
  valor,
  cambiar(abrir,{sinMovimiento=false,duracion=430}={}){
   const ahora=valor();
   desde=ahora;hasta=abrir&&!sinMovimiento?1:0;inicio=reloj();
   lapso=sinMovimiento?0:Math.max(0,Math.min(620,duracion));
  }
 };
}
