// Tiempos entre cuadros del propio concierto, no FPS prometidos.
const niveles=[240,288,340,400,480,560,680];
export function calidadPulso(){
 let nivel=2,buenas=0,cuadros=0,suma=0,tardes=0;
 return {
  ancho(){return niveles[nivel]},
  reiniciar(){cuadros=0;suma=0;tardes=0;buenas=0},
  cuadro(ms,anchoVisible,limitado){
   if(!Number.isFinite(ms)||ms<=0||ms>300)return;
   if(limitado){this.reiniciar();return}
   suma+=ms;cuadros++;if(ms>83)tardes++;
   if(cuadros<10)return;
   const demora=suma/cuadros,lentas=tardes;
   cuadros=0;suma=0;tardes=0;
   if(demora>72||lentas>=3){nivel=Math.max(0,nivel-1);buenas=0;return}
   if(demora<63&&lentas===0){
    if(++buenas===2){if(nivel<niveles.length-1&&anchoVisible>=niveles[nivel+1])nivel++;buenas=0}
   }else buenas=0;
  }
 };
}
