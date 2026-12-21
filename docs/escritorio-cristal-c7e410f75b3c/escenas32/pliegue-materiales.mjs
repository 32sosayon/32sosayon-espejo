export const pliegueMateriales=`
vec3 luzAfuera(vec3 rd){
 float cielo=smoothstep(-.22,.7,rd.y),horizonte=exp(-abs(rd.y+.11)*5.6);
 vec3 color=mix(vec3(.010,.018,.071),vec3(.092,.187,.252),cielo);
 color+=vec3(.385,.125,.089)*horizonte*.42;
 float nube=fbm(rd.xz*4.1+vec2(rd.y*1.8));
 color+=vec3(.22,.19,.36)*smoothstep(.48,.78,nube)*exp(-abs(rd.y-.11)*3.);
 vec3 sol=normalize(vec3(-.47,.31,-.78));
 float corona=max(0.,dot(rd,sol));
 color+=vec3(.81,.53,.33)*(pow(corona,48.)*.32+pow(corona,2800.)*1.3);
 color+=step(.9978,hash(floor(rd.xy*530.)))*smoothstep(.1,.43,rd.y)*.22;
 return color;
}

// Cerámica y metal propios: oclusión de juntas, reflexión angular y emisión separadas.
vec3 revestirPliegue(vec3 rd,vec3 p,vec3 n,float distancia,float semilla){
 vec2 uv=p.xz*.18+vec2(p.y*.12,-p.y*.23);
 vec3 gr=texture2D(concreto,uv).rgb;
 float veta=fbm(uv*8.);
 float surco=1.-smoothstep(.018,.05,abs(fract(p.y*.39+semilla*.15)-.5));
 float nd=max(0.,dot(n,-rd)),fres=.048+.952*pow(1.-nd,5.);
 float frontal=max(0.,dot(n,normalize(vec3(-.56,.56,.52))));
 vec3 base=mix(vec3(.068,.090,.141),vec3(.175,.200,.27),veta)*(.54+.62*gr);
 vec3 reflejo=luzAfuera(reflect(rd,n));
 vec3 color=base*(.20+.72*frontal)*(1.-fres)+reflejo*fres+vec3(.12,.52,.68)*surco*(.34+.29*beat);
 return mix(color,luzAfuera(rd),1.-exp(-distancia*.006));
}
`;
