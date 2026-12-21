export const pliegueGeometria=`
// Poliedro definido por seis pares de planos. Nada se proyecta sobre una foto.
vec4 placaPliegue(vec3 ro,vec3 rd,vec3 centro,vec3 medida,float angulo){
 vec3 p=ro-centro,q=rd;float a=cos(angulo),b=sin(angulo);
 mat2 giro=mat2(a,b,-b,a);p.xy=giro*p.xy;q.xy=giro*q.xy;
 vec3 iq=sign(q)/max(abs(q),vec3(.00013));
 vec3 u=(-medida-p)*iq,v=(medida-p)*iq;
 vec3 cerca=min(u,v),lejos=max(u,v);
 float t=max(cerca.x,max(cerca.y,cerca.z)),h=min(lejos.x,min(lejos.y,lejos.z));
 if(t<.02||h<t)return vec4(0.,1.,0.,900.);
 vec3 n=-sign(q)*step(cerca.yzx,cerca.xyz)*step(cerca.zxy,cerca.xyz);
 n.xy=mat2(a,-b,b,a)*n.xy;return vec4(n,t);
}
vec3 pliegue32(vec3 ro,vec3 rd,out float distancia){
 vec3 color=luzAfuera(rd);distancia=240.;
 vec3 luz=normalize(vec3(-.56,.56,.52));
 // Anverso y reverso son materia; la abertura central se deforma en perspectiva.
 for(int i=0;i<9;i++){
  float j=float(i),lado=mod(j,2.)*2.-1.,s=floor(j*.5);
  float giro=.22+.21*sin(time*.36+s*.49)+.10*sin(seg*.9+s);
  vec3 origen=vec3(lado*(6.8+s*1.8),6.4+s*2.3,-9.4-s*11.8);
  if(i==8)origen=vec3(0.,16.4,-32.);
  vec3 tam=i==8?vec3(8.7,.29,3.05):vec3(1.10+s*.28,5.8+s*1.4,2.0+s*.22);
  vec4 hit=placaPliegue(ro,rd,origen,tam,lado*giro);
  if(hit.w<distancia){
   distancia=hit.w;
   color=revestirPliegue(rd,ro+rd*hit.w,hit.xyz,hit.w,s);
  }
 }
 if(vuelo32<.5&&rd.y<-.001){
  float t=-ro.y/rd.y;vec3 p=ro+rd*t;
  float ancho=2.22+.30*sin(p.z*.27);
  if(t>.02&&t<distancia&&abs(p.x)<ancho){
   float placa=hash(vec2(floor(p.z*.72),floor(p.x*1.37)));
   float junta=1.-smoothstep(.012,.045,abs(fract(p.z*.72)-.52));
   float filo=1.-smoothstep(.025,.07,abs(abs(p.x)-ancho+.12));
   float reflejo=pow(1.-max(0.,-rd.y),4.);
   vec3 n=normalize(vec3(.012*sin(p.x*11.),1.,.010*sin(p.z*8.)));
   vec3 metal=mix(vec3(.055,.071,.105),texture2D(concreto,p.xz*.48).rgb*.21,.60);
   vec3 suelo=metal*(.70+.36*placa)*(1.-.69*junta)+luzAfuera(reflect(rd,n))*reflejo*.42;
   color=mix(suelo+filo*vec3(.328,.45,.53)*(.49+.24*beat),luzAfuera(rd),1.-exp(-t*.007));
   distancia=t;
  }
 }
 return pow(1.-exp(-max(color,0.)*1.8),vec3(.84));
}

`;
