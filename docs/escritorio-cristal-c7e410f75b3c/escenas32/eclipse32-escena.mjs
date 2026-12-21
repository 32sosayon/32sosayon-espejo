import {pliegueMateriales} from './pliegue-materiales.mjs';
import {pliegueGeometria} from './pliegue-geometria.mjs';
// Eclipse de Cobre. Escena original, calculada desde rayos de una cámara 3D.
export const eclipseFragment=`
precision highp float;
uniform vec3 camara3;
uniform float vuelo32;
uniform vec2 res,camera;
uniform float time,beat,flavor,look,alto,marea,chapter,orbita,aguaY,bajo,seg,corte,ojoX,falla,reflejoActivo,tregua,mundo;
uniform sampler2D reflejoArtista,concreto;
uniform float concretoListo,atlasCausticoListo;
uniform sampler2D atlasCaustico;
uniform vec3 marcas[6];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.17,311.71)))*43758.5453);}
float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){return .57*noise2(p)+.28*noise2(p*2.04+vec2(3.2,-1.7))+.15*noise2(p*4.16+vec2(-5.6,3.2));}
float phase2(){return smoothstep(.15,1.45,chapter);}
vec3 estrella(){return normalize(vec3(-.52,.17,-.92));}
vec3 halo(vec3 ray,vec3 sun){
 float u=max(dot(ray,sun),0.);
 vec3 brillo=vec3(.99,.40,.13);
 return brillo*pow(u,12.)*.32+vec3(1.5,.82,.34)*pow(u,125.)*.42+vec3(2.6,1.62,.62)*smoothstep(.99938,.99955,u);
}
vec3 atmosfera(vec3 ray){
 float e=max(ray.y,0.);
 vec3 sun=estrella();float sombreado=phase2();
 vec3 horizonte=mix(vec3(.75,.317,.13),vec3(.16,.12,.23),sombreado);
 vec3 altoColor=mix(vec3(.029,.105,.19),vec3(.012,.023,.066),sombreado);
 vec3 aire=mix(horizonte,altoColor,1.-exp(-e*4.5)) + halo(ray,sun)*(1.-.48*sombreado);
 vec2 vue=ray.xz/max(.12,.30+ray.y)*vec2(1.6,3.4)+vec2(.022*time,0.);
 float manta=smoothstep(.42,.67,fbm(vue)) * smoothstep(.014,.11,e) * (1.-smoothstep(.6,.98,e));
 vec3 nube=mix(vec3(.075,.087,.13),vec3(.72,.385,.23),pow(max(dot(sun,ray),0.),4.));
 aire=mix(aire,nube,manta*.72*(1.-sombreado*.59));
 vec2 celda=vec2(atan(ray.z,ray.x),asin(clamp(ray.y,-1.,1.)))*180.;
 vec2 f=fract(celda),i=floor(celda);
 float destello=exp(-dot(f-.5,f-.5)*48.)*step(.983,hash(i));
 aire+=vec3(.74,.82,1.)*destello*.9*sombreado*smoothstep(.01,.24,e);
 aire+=tregua*vec3(.32,.16,.057)*exp(-e*2.1)*(.55+.45*pow(max(dot(ray,sun),0.),2.));
 return aire;
}
float interEsfera(vec3 ro,vec3 ray,vec3 center,float radio){
 vec3 d=ro-center;float h=dot(d,ray),det=h*h-dot(d,d)+radio*radio;
 return det>0.?-h-sqrt(det):-1.;
}
vec3 cielo(vec3 ray){
 vec3 col=atmosfera(ray);
 // Body and debris ring are geometry in a distant reference frame, not a backdrop.
 if(marea>.015){
  vec3 p0=vec3(mix(10.0,-27.3,orbita),mix(16.3,8.4,orbita),-48.);
  float alpha=smoothstep(.03,.94,marea);
  float d=interEsfera(vec3(0),ray,p0,11.5);
  vec3 eq=normalize(vec3(.29,.76,.58));
  float dv=dot(ray,eq),rplus=dot(p0,eq)/(abs(dv)>.001?dv:.001);
  float rex=length(ray*rplus-p0);
  float anillo=smoothstep(13.2,13.4,rex)*(1.-smoothstep(21.1,21.4,rex));
  anillo*=.30+.42*noise2(vec2(rex*1.5,0.0))+.13*sin(rex*6.0);
  if((d<0.||rplus<d)&&rplus>0.)col+=alpha*anillo*vec3(.82,.49,.31)*.30;
  if(d>0.){
   vec3 n=normalize(ray*d-p0), luz=normalize(vec3(-.68,.43,-.21));
   float diffuse=pow(max(dot(n,luz),0.),.85);
   vec2 p=vec2(atan(n.z,n.x),asin(clamp(n.y,-1.,1.)));
   float nubes=fbm(p*6.+vec2(noise2(p*2.)*2.,0.));
   float veta=.5+.5*sin(p.y*38.+nubes*4.2);
   vec3 polvo=mix(vec3(.16,.053,.042),vec3(.78,.411,.24),nubes*.77+veta*.20);
   float borde=pow(1.-max(dot(n,-ray),0.),3.6);
   vec3 planeta=polvo*(.075+diffuse*.95)+borde*vec3(.51,.38,.29)*(diffuse*.8+.18);
   col=mix(col,planeta,alpha);
  }
 }
 return col;
}
// A central astrolabe and two tilted rings are projected from actual world coordinates.
vec3 observatorio(vec3 o,vec3 r){
 if(mundo<.5||mundo>1.5||falla<.005)return vec3(0.);
 vec3 luz=vec3(0.);
 for(int i=0;i<3;i++){
  float k=float(i);
  vec3 centro=vec3(.8-k*4.,19.+k*2.,-47.-k*16.);
  vec3 n=normalize(vec3(sin(k*1.2+time*.15)*.48,.15+k*.31,.80));
  float denom=dot(r,n);
  if(abs(denom)>.025){
   float d=dot(centro-o,n)/denom;
   if(d>0.){
    vec3 q=o+d*r-centro;
    float radio=14.+k*8.;
    float borde=abs(length(q)-radio);
    float aro=1.-smoothstep(.16,.49,borde);
    float marcas=.36+.64*step(.60,sin(atan(q.y,q.x)*38.+k*3.));
    luz+=mix(vec3(.24,.86,1.),vec3(.94,.48,.20),k*.5)*(.77*aro*marcas+.19*exp(-borde*1.49));
   }
  }
 }
 return min(luz,vec3(.95))*falla;
}
// Irregular convex strata, clipped in ray space; local position fixes the surface texture.
void plano(vec3 p,vec3 d,vec3 n,float k,inout float entra,inout float sale,inout vec3 cara){
 float q=dot(n,d),l=k-dot(n,p);
 if(abs(q)<.0001){if(l<0.)sale=-1.;return;}
 float h=l/q;
 if(q<0.&&h>entra){entra=h;cara=n;}if(q>0.)sale=min(sale,h);
}
vec4 roca(vec3 ro,vec3 rd,vec3 center,vec3 e,float clase){
 vec3 p=(ro-center)/e,d=rd/e;float entra=-1.,sale=1800.;vec3 n=vec3(0);
 float s=clase*.43;
 plano(p,d,vec3(1.,.32,.25),.87,entra,sale,n);
 plano(p,d,vec3(-1.,.14,-.07),.96,entra,sale,n);
 plano(p,d,vec3(.22,.20,1.),1.02,entra,sale,n);
 plano(p,d,vec3(-.24,.18,-1.),.91,entra,sale,n);
 plano(p,d,vec3(s-.61,1.,.48),.68,entra,sale,n);
 plano(p,d,vec3(.44,1.,-.55+s),.81,entra,sale,n);
 plano(p,d,vec3(.08,-1.,.10),.72,entra,sale,n);
 plano(p,d,vec3(.73,.88,.50),.82,entra,sale,n);
 if(falla>.001){
  plano(p,d,vec3(-.58,.67,.55),mix(1.80,.62,falla),entra,sale,n);
  plano(p,d,vec3(.30,.56,-.92),mix(1.80,.53,falla),entra,sale,n);
  plano(p,d,vec3(.82,-.18,-.51),mix(1.80,.61,falla),entra,sale,n);
 }
 return vec4(sale>=entra?entra:-1.,normalize(n/e));
}
float encendido(vec2 superficie){
 float luz=0.;
 for(int i=0;i<6;i++){
  float edad=seg-marcas[i].z;
  if(edad>=0.&&edad<3.1){
   float d=distance(superficie,marcas[i].xy);
   float pulso=abs(d-.26-edad*.55);
   luz+=exp(-26.*pulso)*exp(-edad*.84)*smoothstep(.0,.09,edad);
  }
 }
 return min(.82,luz);
}
// Tres láminas de luz sobre el planeta. Se proyectan a distintas distancias,
 // de modo que moverse o mirar las revela sin alterar posición ni cámara.
vec3 quiebre(vec3 r){
 if(corte<.001||r.y<.012||r.z>-.19)return vec3(0.);
 vec3 luz=vec3(0.);
 for(int i=0;i<3;i++){
  float k=float(i);
  vec2 q=r.xy/(-r.z)+vec2(ojoX/(16.+k*13.),0.);
  q-=vec2(-.14+k*.32,.26+k*.074);
  float eje=q.y+.43*q.x+.085*sin(q.x*5.+k*1.7);
  float borde=.012+abs(q.x)*.011;
  float linea=1.-smoothstep(.002,borde,abs(eje));
  float resplandor=exp(-abs(eje)*24.);
  float ventana=1.-smoothstep(.12,.46,abs(q.x));
  vec3 color=mix(vec3(1.,.30,.06),vec3(.18,.62,1.),k*.5);
  luz+=(color*(.22*resplandor+.56*linea)+vec3(.45,.31,.21)*linea*linea)*ventana;
 }
 return min(luz,vec3(.72))*corte*smoothstep(.012,.095,r.y);
}
// Ocean roof and pressure arches: intersection with world-space surfaces.
float ondaOceanica(vec2 q){
 return .52*sin(q.x*.32+q.y*.46+time*.72)
       +.28*sin(q.x*1.04-q.y*.57-time*.84)
       +.13*sin(q.x*.93+q.y*1.42+time*1.18);
}
vec3 oceanoAire(vec3 r){
 float elev=clamp(r.y,0.,1.);
 float flanco=pow(max(dot(r,normalize(vec3(-.66,.22,-.68))),0.),7.);
 float frente=exp(-abs(r.y-.075)*6.);
 return mix(vec3(.017,.036,.047),vec3(.035,.12,.17),elev)
       +vec3(.09,.27,.32)*frente+vec3(.44,.32,.17)*flanco*.57;
}
// Solid elliptical arches, with front/back and inner/outer faces in world space.
void mirarArco(vec3 q,vec3 r,vec3 c,vec4 e,float borde,float t,vec3 n,inout float d,inout vec3 nn){
 vec3 p=q+t*r-c;float forma=length(p.xy/e.xy);
 if(t>.025&&t<d&&p.y>e.w&&abs(p.z)<e.z+.002&&forma<=1.002&&forma>=borde-.002){
   d=t;nn=n;
 }
}
vec4 arcoMaterial(vec3 q,vec3 r,vec3 c,vec4 e,float borde){
 float d=999.;vec3 nn=vec3(0.);
 vec3 lo=q-c;
 if(abs(r.z)>.0001){
  float t=(e.z*sign(-r.z)-lo.z)/r.z;
  mirarArco(q,r,c,e,borde,t,vec3(0.,0.,-sign(r.z)),d,nn);
 }
 vec2 o=lo.xy/e.xy,v=r.xy/e.xy;
 float a=max(dot(v,v),.00001),b=dot(o,v),c0=dot(o,o);
 for(int i=0;i<2;i++){
  float radio=i==0?1.:borde;float disc=b*b-a*(c0-radio*radio);
  if(disc>0.){
   float t=(-b-sqrt(disc))/a;
   if(i==1)t=(-b+sqrt(disc))/a;
   vec3 p=lo+t*r;
   vec3 n=normalize(vec3(p.xy/(e.xy*e.xy),0.))*(i==0?1.:-1.);
   mirarArco(q,r,c,e,borde,t,n,d,nn);
  }
 }
 return vec4(nn,d);
}
vec2 uvCaustica(vec2 q,float cuadro){
 vec2 tile=vec2(mod(cuadro,4.),floor(cuadro*.25));
 return (tile*98.+1.5+fract(q)*96.)/vec2(392.,294.);
}
float causticaBucle(vec2 q){
 float frame=mod(time*4.,12.),f=floor(frame);
 float u=fract(frame);
 return mix(texture2D(atlasCaustico,uvCaustica(q,f)).r,
            texture2D(atlasCaustico,uvCaustica(q,mod(f+1.,12.))).r,u*u*(3.-2.*u));
}
float redCaustica(vec2 q){
 if(atlasCausticoListo>.5){float v=causticaBucle(q*.12);return max(0.,v*v-.20)*1.27;}
 // A four-neighbour refractive sheet gives irregular edges rather than a repeating crosshatch.
 vec2 b=floor(q),f=fract(q);
 float a=10.,c=10.;
 for(int i=0;i<4;i++){
  vec2 j=vec2(mod(float(i),2.),floor(float(i)*.5));
  vec2 cel=b+j;
  vec2 ofs=vec2(hash(cel+3.16),hash(cel+9.87))*.46+.17;
  vec2 d=j+ofs-f+.13*sin(time*.39+cel.yx);
  float x=dot(d,d);
  c=min(c,max(a,x));a=min(a,x);
 }
 float valle=c-a;
 return exp(-abs(valle)*18.)*smoothstep(.025,.17,a);
}
vec3 oceanoSuspendido(vec3 ro,vec3 rd,out float profundidad){
 vec3 luzDir=normalize(vec3(-.58,.78,-.34));
 float apertura=clamp(falla,0.,1.);
 vec3 aire=oceanoAire(rd),color=aire;
 profundidad=130.;
 // Continuous lake floor and central footway, with joints and grooves in world space.
 if(rd.y<-.0008){
  float t=-ro.y/rd.y;vec3 p=ro+t*rd;
  if(t<profundidad){
   profundidad=t;
   float via=1.-smoothstep(3.38,3.51,abs(p.x));
   float lastra=1.-smoothstep(.013,.039,abs(fract((p.z+2.)*.32)-.5));
   vec3 material=texture2D(concreto,p.xz*.34).rgb;
   vec3 piedra=mix(vec3(.055,.066,.069),material*.32,concretoListo*.82);
   float Fres=pow(1.-clamp(-rd.y,0.,1.),4.);
   float borde=1.-smoothstep(.008,.055,abs(abs(p.x)-3.42));
   float guiado=exp(-.11*abs(p.z+17.));
   float reflejo=.25+.75*pow(.5+.5*sin(p.z*.49+p.x*.62+ondaOceanica(p.xz)*1.6),5.);
   float nervio=1.-smoothstep(.006,.017,abs(fract(p.x*2.3)-.5));
   float manchas=fbm(p.xz*.82);
   float placa=hash(vec2(floor((p.z+2.)*.32),floor((p.x+3.43)*1.04)));
   float juntaX=1.-smoothstep(.003,.022,abs(fract((p.x+3.43)*1.04)-.5));
   float junta=max(lastra,juntaX);
   vec3 piso=via*piedra*mix(.78,1.19,placa)*(.58+.42*manchas)*(1.-.64*junta)
       +vec3(.035,.087,.102)*Fres*reflejo*(1.-.7*junta);
   piso+=via*redCaustica(p.xz*.86)*vec3(.039,.100,.094);
   piso*=1.-nervio*.055;
   piso=mix(vec3(.017,.043,.052)+Fres*oceanoAire(reflect(rd,vec3(0.,1.,0.)))*.55,piso,via);
   piso+=borde*vec3(.40,.49,.36)*(.20+.28*guiado+.15*apertura)+encendido(p.xz)*vec3(.12,.29,.30)*.45;
   if(reflejoActivo>.5){
    vec4 artista=texture2D(reflejoArtista,gl_FragCoord.xy/res);
    piso=mix(piso,artista.rgb*.49,artista.a*Fres*mix(.68,.24,via));
   }
   color=mix(piso,aire,1.-exp(-t*.017));
  }
 }
 // Inverted water surface deforms in space. Two fixed depth corrections keep it inexpensive.
 if(rd.y>.013){
  float techo=mix(7.25,15.5,apertura);
  float t=(techo-ro.y)/rd.y;
  for(int i=0;i<2;i++){vec2 q=(ro+rd*t).xz;t=(techo+ondaOceanica(q)*mix(.15,.43,apertura)-ro.y)/rd.y;}
  if(t>.02&&t<profundidad){
   vec3 p=ro+t*rd;vec2 q=p.xz;
   vec2 centroOjo=vec2(-.8,-27.);
   float radioOjo=mix(.15,13.2,apertura),distOjo=length((q-centroOjo)*vec2(1.,.77));
   float hueco=smoothstep(-.20,.13,radioOjo-distOjo)*smoothstep(.11,.46,apertura);
   if(hueco<.99)profundidad=t;

   float onda=ondaOceanica(q),xx=ondaOceanica(q+vec2(.11,0.))-onda,zz=ondaOceanica(q+vec2(0.,.11))-onda;
   vec3 n=normalize(vec3(xx*mix(2.8,5.6,apertura),-1.,zz*mix(2.8,5.6,apertura)));
   vec2 lentes=q*vec2(.92,.86)+vec2(onda*.61,onda*.34);
   float rayo=redCaustica(lentes)+.19*redCaustica(lentes*1.77+vec2(1.3,-.6));
   float escamas=noise2(q*12.4+vec2(onda*2.));
   rayo*=.32+.68*smoothstep(.18,.75,escamas);
   float espe=pow(max(dot(reflect(rd,n),luzDir),0.),48.);
   float desigual=fbm(q*.245+vec2(onda*.28,-onda*.21));
   float filtra=smoothstep(.24,.81,desigual);
   float fres=pow(1.-max(dot(n,-rd),0.),4.);
   float espesor=1.5+5.4*(1.-filtra)+2.3*fres;
   vec3 transm=exp(-vec3(.83,.32,.21)*espesor);
   vec3 oceano=vec3(.012,.082,.115)+transm*vec3(.105,.36,.40);
   oceano+=rayo*vec3(.16,.30,.26)*(.45+.55*apertura);
   oceano+=espe*vec3(.87,.68,.38)*.55+vec3(.027,.14,.16)*fres;
   float bordeOjo=exp(-abs(distOjo-radioOjo)*1.45)*smoothstep(.11,.48,apertura);
   oceano+=vec3(.24,.31,.16)*bordeOjo*(.72+.20*onda);
   vec3 vacio=oceanoAire(rd)*vec3(.23,.34,.51);
   vec3 centro=vec3(-4.0,25.0,-40.0);
   float nucleo=interEsfera(ro,rd,centro,7.6);
   if(nucleo>t){
    vec3 pn=normalize(ro+rd*nucleo-centro);
    float pL=max(0.,dot(pn,normalize(vec3(-.66,.38,.25))));
    float fl=pow(1.-max(0.,dot(pn,-rd)),3.);
    float vena=.5+.5*sin(pn.y*34.+4.7*fbm(pn.xz*6.1));
    vacio=vec3(.095,.061,.046)+pL*(vec3(.53,.303,.121)*(.63+.37*vena))+fl*vec3(.24,.39,.39);
   }
   color=mix(mix(oceano,aire,1.-exp(-t*.013)),vacio,hueco);

  }
 }
 // Two cast-metal vaults over the walkable deck. Their depth and shading are geometric.
 for(int i=0;i<2;i++){
  float j=float(i);vec3 ctr=vec3(0.,0.,-10.4-j*15.8);
  vec4 hit=arcoMaterial(ro,rd,ctr,vec4(6.05+j*1.91,8.5+j*2.14,.58+.12*j,.25),.935);
  if(hit.w<profundidad){
   profundidad=hit.w;vec3 n=hit.xyz,p=ro+rd*hit.w;
   vec2 uv=vec2(p.x*.29+p.z*.18,p.y*.37);
   vec3 gr=texture2D(concreto,uv).rgb;
   float aspir=.54+.46*fbm(uv*7.8);
   float patina=smoothstep(.33,.67,noise2(uv*4.2));
   vec3 mate=mix(vec3(.072,.061,.052),vec3(.073,.096,.087),patina);
   mate*=.52+gr*.78;
   float l=.27+.73*max(0.,dot(n,luzDir));
   float o=pow(1.-max(0.,dot(n,-rd)),4.);
   float junta=1.-smoothstep(.01,.045,abs(fract(p.z*.94+p.y*.18)-.5));
   float sal=smoothstep(.56,.79,gr.g*.72+.28*aspir)*(1.-.69*junta);
   float reflejoN=pow(max(dot(reflect(rd,n),luzDir),0.),mix(43.,11.,patina));
   vec3 col=(mate*l+vec3(.115,.135,.125)*sal)*mix(1.,.56,junta);
   col+=vec3(.13,.18,.17)*o*.38+vec3(.32,.38,.32)*reflejoN*(.24+.38*aspir);
   col+=vec3(.10,.21,.18)*redCaustica(p.xz*.72+vec2(p.y*.24))*(.19+.27*apertura);
   color=mix(col,aire,1.-exp(-hit.w*.016));
  }
 }
 // Pressure towers rise on both sides, leaving the whole promenade free to travel.
 for(int i=0;i<8;i++){
  float j=float(i),lado=mod(j,2.)*2.-1.,paso=floor(j*.5);
  vec2 centro=vec2(lado*(5.65+paso*.40),-5.8-paso*10.6);
  vec2 d=ro.xz-centro;float ar=max(.0001,dot(rd.xz,rd.xz)),br=dot(d,rd.xz);
  float radio=mix(.57,.39,smoothstep(0.,2.,paso));float det=br*br-ar*(dot(d,d)-radio*radio);
  if(det>0.){
   float t=(-br-sqrt(det))/ar;vec3 p=ro+t*rd;
   if(t>.02&&t<profundidad&&p.y>=0.&&p.y<=18.){
    profundidad=t;
    vec3 n=vec3(normalize(p.xz-centro).x,0.,normalize(p.xz-centro).y);
    float panel=1.-smoothstep(.012,.057,abs(fract(p.y*.88+paso*.1)-.5));
    float luz=max(dot(luzDir,n),0.);
    float labio=pow(max(dot(reflect(rd,n),luzDir),0.),28.);
    float g=fbm(vec2(atan(n.z,n.x)*1.8,p.y*1.2));
    vec2 uv=vec2(atan(n.z,n.x)*.89+paso*.34,p.y*.38);
    vec3 erosion=texture2D(concreto,uv).rgb;
    vec3 aleacion=mix(vec3(.089,.121,.122),vec3(.14,.105,.067),smoothstep(.38,.76,g));
    aleacion*=mix(vec3(1.),.43+erosion*1.15,concretoListo*.85);
    float junta=1.-smoothstep(.002,.022,abs(fract(uv.x*3.2)-.5));
    vec3 col=aleacion*(.53+.34*g+.67*luz)*(1.-.44*junta);
    col+=panel*vec3(.037,.117,.124)*(.55+apertura)+labio*vec3(.25,.41,.45)*.34;
    col+=redCaustica(p.xz*.68+p.y*.15)*vec3(.025,.088,.089);
    color=mix(col,aire,1.-exp(-t*.022));
   }
  }
 }
 // Playable perspective and animated water share the same view ray.
 return color+vec3(.018,.047,.052)*apertura*exp(-abs(rd.y-.21)*3.4);
}
// Cuarto recinto original: puente suspendido sobre el núcleo incandescente.
vec3 fragua32(vec3 ro,vec3 rd,out float distancia){
 vec3 color=vec3(.008,.007,.027)+vec3(.072,.039,.091)*exp(-abs(rd.y+.22)*3.8);
 vec3 nucleo=vec3(0.,-7.3,-37.);
 vec3 luz=normalize(vec3(-.54,.53,.43));
 vec3 planeta=vec3(-46.,33.,-155.);
 float planetaT=interEsfera(ro,rd,planeta,31.);
 if(planetaT>.02){
  vec3 p=normalize(ro+rd*planetaT-planeta);
  float bandas=.5+.5*sin(p.y*39.+3.6*fbm(p.xz*4.));
  float dia=max(0.,dot(p,luz));
  float halo=pow(1.-max(0.,dot(p,-rd)),3.);
  color+=mix(vec3(.085,.11,.22),vec3(.29,.20,.28),bandas)*(.27+.73*dia)+vec3(.09,.15,.28)*halo;
 }
 float estrella=step(.997,hash(floor(rd.xy*446.)))*smoothstep(.05,.35,rd.y);
 color+=estrella*vec3(.54,.57,.72);
 float centro=interEsfera(ro,rd,nucleo,11.2);
 distancia=200.;
 if(centro>.05){
  vec3 n=normalize(ro+rd*centro-nucleo);
  float pliegue=fbm(n.xz*10.+vec2(n.y*4.,0.));float vena=pow(.5+.5*sin(pliegue*23.+n.y*8.),5.);
  float borde=pow(1.-max(0.,dot(n,-rd)),3.);
  color=mix(vec3(.075,.018,.019),vec3(1.00,.38,.09),.84*vena)+vec3(.90,.29,.16)*borde*.42;
  distancia=centro;
 }
 for(int i=0;i<4;i++){
  float j=float(i),f=time*.24+j*1.08;
  vec3 n=normalize(vec3(.14*sin(f),.68+.06*j,.86*cos(f)));
  float dn=dot(rd,n);
  if(abs(dn)>.001){
   float t=dot(nucleo-ro,n)/dn;
   vec3 p=ro+rd*t-nucleo;
   float radio=length(p)-(13.7+j*2.35);
   if(t>.03&&t<distancia&&abs(radio)<.42){
    float marca=pow(.5+.5*cos(atan(p.z,p.x)*42.+j*2.),10.);
    color=mix(vec3(.045,.026,.085),vec3(.92,.47,.21),marca*.68+.30*max(0.,dot(luz,n)));
    color+=vec3(.26,.12,.16)*pow(1.-abs(dn),2.);
    distancia=t;
   }
  }
 }
 if(rd.y<-.001){
  float t=-ro.y/rd.y;vec3 p=ro+rd*t;
  float ancho=2.2+.55*pow(.5+.5*sin(p.z*.11),4.);
  if(t>.02&&t<distancia&&abs(p.x)<ancho){
   float juntas=1.-smoothstep(.011,.035,abs(fract(p.z*.62)-.5));
   float borde=1.-smoothstep(.012,.061,abs(ancho-abs(p.x)-.08));
   vec3 mat=texture2D(concreto,p.xz*.33).rgb;
   color=(vec3(.09,.067,.13)+.20*mat)*(1.-.57*juntas)+borde*vec3(.64,.24,.091)*(.6+.25*beat);
   distancia=t;
  }
 }
 return 1.-exp(-max(color,0.)*1.54);
}
${pliegueMateriales}
${pliegueGeometria}
float prismaCaja32(vec3 ro,vec3 rd,vec3 c,vec3 h){
 vec3 s=sign(rd+vec3(.0000001))*max(abs(rd),vec3(.0001));
 vec3 a=(c-h-ro)/s,b=(c+h-ro)/s;
 vec3 mn=min(a,b),mx=max(a,b);
 float t=max(mn.x,max(mn.y,mn.z)), f=min(mx.x,min(mx.y,mx.z));
 return f>=max(t,.015)?(t>.015?t:f):-1.;
}
// Closest point on a finite light beam, clipped by the visible scene depth.
float rayoConcierto32(vec3 ro,vec3 rd,vec3 origen,vec3 fin,float prof){
 vec3 eje=fin-origen;float largo=length(eje);eje/=max(largo,.01);
 vec3 delta=ro-origen;float b=dot(rd,eje),d=dot(rd,delta),e=dot(eje,delta);
 float s=clamp((e-b*d)/max(1.-b*b,.001),0.,largo);
 float t=clamp(dot(origen+s*eje-ro,rd),0.,prof);
 s=clamp(dot(ro+t*rd-origen,eje),0.,largo);
 vec3 separacion=(ro+t*rd)-(origen+s*eje);
 float r2=dot(separacion,separacion);
 float corte=smoothstep(.015,.40,s)*(1.-smoothstep(largo*.84,largo,s));
 return corte*(.62*exp(-r2*103.)+.38*exp(-r2*11.));
}
vec3 estacionPrisma32(vec3 ro,vec3 rd,out float prof){
 float tras=clamp(falla,0.,1.),suave=tras*tras*(3.-2.*tras);
 float mezclaMontaje=smoothstep(0.,.70,corte);
 vec3 cobre=vec3(.81,.27,.12),cian=vec3(.26,.63,.76),ambar=vec3(.91,.68,.38);
 vec3 luz=mix(cobre,cian,suave);
 float ele=max(rd.y,0.);
 vec3 aire=mix(vec3(.083,.064,.054),vec3(.015,.022,.035),clamp(ele*2.9,0.,1.));
 aire=mix(aire,mix(vec3(.084,.106,.125),vec3(.023,.039,.056),clamp(ele*2.3,0.,1.)),suave);
 aire+=luz*.23*exp(-abs(rd.y-.11)*9.);
 vec3 col=aire;
 prof=175.;
 // Keep a single continuous promenade beneath the entire scene change.
 if(rd.y<-.0008){
  float z=-ro.y/rd.y;
  if(z>.02&&z<prof){
   vec3 q=ro+rd*z;prof=z;
   float baldosas=min(abs(fract(q.x*.63)-.5),abs(fract(q.z*.47)-.5));
   float junta=smoothstep(.012,.026,baldosas);
   float via=1.-smoothstep(3.14,3.29,abs(q.x));
   vec3 luzPiso=mix(vec3(.81,.27,.12),vec3(.07,.72,.95),suave);
   vec3 nieblaPiso=mix(mix(vec3(.095,.046,.062),vec3(.014,.018,.044),clamp(ele*2.9,0.,1.)),mix(vec3(.070,.103,.115),vec3(.019,.036,.059),clamp(ele*2.3,0.,1.)),suave);
   nieblaPiso+=luzPiso*.23*exp(-abs(rd.y-.11)*9.);
   float brillo=pow(1.-max(0.,-rd.y),3.)*exp(-abs(q.x+1.1)*.20);
   vec3 base=mix(vec3(.018,.027,.046),vec3(.08,.082,.105),via*junta)*(.58+.43*fbm(q.xz*.7));
   base+=luzPiso*brillo*(.13+.14*noise2(q.xz*1.9));
   base+=vec3(.91,.68,.38)*.13*suave*brillo*smoothstep(.51,.79,fbm(q.xz*.72));
   float linea=1.-smoothstep(.012,.065,abs(abs(q.x)-3.26));
   float distPulso=length(vec2(q.x*.69,(q.z+21.)*.56));
   float aroPiso=1.-smoothstep(.045,.15,abs(fract(distPulso*.44)-.5));
   float recorte=smoothstep(0.,1.8,distPulso)*(1.-smoothstep(10.,21.,distPulso));
   base+=linea*luzPiso*(.28+.16*suave+.08*beat)*(1.-mezclaMontaje*.83);
   base+=mezclaMontaje*recorte*aroPiso*mix(luzPiso,ambar,.53)*.34;
   col=mix(base,nieblaPiso,1.-exp(-z*.016));
  }
 }
 // Architecture opens continuously rather than cutting the camera.
 for(int i=0;i<16;i++){
  float j=float(i),lado=mod(j,2.)*2.-1.,fila=floor(j*.5);
  float altura=1.8+hash(vec2(j,17.))*5.8;
  float X=lado*(7.+fila*.46+suave*(1.+fila*.35));
  vec3 c=vec3(X,altura*.5+suave*(fila*.36+1.1),-6.-fila*6.4);
  vec3 h=vec3(1.0+hash(vec2(j,3.))*1.8,altura*.5,1.75);
  float z=prismaCaja32(ro,rd,c,h);
  if(z>.015&&z<prof){
   prof=z;vec3 p=ro+rd*z,local=(p-c)/h;
   float cara=abs(local.x)>.95?.68:abs(local.y)>.95?.48:1.;
   vec2 uv=abs(local.x)>.95?p.zy:p.xy;
   vec2 k=floor(uv*vec2(1.24,1.08));
   vec2 q=abs(fract(uv*vec2(1.24,1.08))-.5);
   float ventana=(1.-smoothstep(.09,.13,q.x))*(1.-smoothstep(.17,.21,q.y))*step(.43,hash(k+j));
   float tech=exp(-abs(abs(local.y)-.94)*42.)+exp(-abs(abs(local.z)-.97)*44.)*.54;
   vec3 cuerpo=mix(vec3(.069,.055,.049),vec3(.052,.069,.078),suave)*cara*(.65+.36*fbm(uv*4.));
   vec3 hormigon=texture2D(concreto,uv*.22).rgb;
   cuerpo+=.105*hormigon*(.52+.48*fbm(uv*6.7));
   cuerpo+=luz*ventana*(.34+.26*suave)+mix(luz,ambar,mod(j,3.)*.30)*tech*suave*.27;
   // The same facade changes language from mineral detail to contour-and-engraving.
   float inc=mezclaMontaje*smoothstep(.35,2.1,fila)*smoothstep(-.55,.55,17.*mezclaMontaje-p.y-fila*.46);
   float estria=1.-smoothstep(.065,.15,abs(fract(uv.y*1.44+uv.x*.49)-.5));
   float arista=1.-smoothstep(.036,.11,1.-min(abs(local.x)+.04,max(abs(local.y),abs(local.z))));
   float placas=1.-smoothstep(.018,.047,min(abs(fract(uv.x*.51)-.5),abs(fract(uv.y*.31)-.5)));
   vec3 lenguaje=mix(vec3(.055,.119,.132),vec3(.62,.62,.49),.42*fbm(uv*.95)+.13*cara);
   lenguaje+=ambar*(.31*placas+.19*estria+.30*arista)+luz*(.36*ventana+.22*tech);
   cuerpo=mix(cuerpo,lenguaje,inc*.83);
   col=mix(cuerpo,aire,1.-exp(-z*.020));
  }
 }
 // Floating prismatic stage; its upper ring spreads across the same world.
 vec3 centro=vec3(0.,2.4+suave*3.8,-23.);
 vec4 aro=arcoMaterial(ro,rd,centro,vec4(5.0+suave*4.0,4.5+suave*2.1,.45,-2.4),.914);
 if(aro.w<prof){
  prof=aro.w;vec3 p=ro+rd*aro.w;
  // Match-cut on the same world-space silhouette; no camera or collision changes.
  vec3 n=normalize(aro.xyz);
  vec2 uv=p.xy*.62+vec2(p.z*.13,0.);
  float poro=fbm(uv*8.);
  float junta=1.-smoothstep(.018,.075,abs(fract(p.x*.48+p.y*.09)-.5));
  float borde=pow(1.-max(dot(n,-rd),0.),3.);
  float clara=max(0.,dot(n,normalize(vec3(-.32,.57,.76))));
  vec3 baseMetal=mix(vec3(.079,.101,.113),vec3(.29,.37,.38),poro);
  baseMetal*=.54+.46*clara;
  baseMetal+=luz*(.23+.37*borde)+ambar*clara*.25;
  baseMetal*=1.-.23*junta;
  // The drawing is anchored to the metal, not the screen; it cannot shake the view.
  float fase=clamp(corte,0.,1.);
  float paso=smoothstep(.0,.35,fase)*smoothstep(-.18,.30,12.*fase-p.y);
  float trazo=1.-smoothstep(.05,.15,abs(fract(p.y*.92+p.x*.24)-.5));
  float papel=fbm(uv*2.7);
  vec3 grafica=mix(vec3(.15,.20,.22),vec3(.44,.51,.49),papel*.72+clara*.18);
  grafica+=ambar*trazo*(.16+.14*borde)+luz*borde*.34;
  vec3 cuerpo=mix(baseMetal,grafica,paso*.88);
  col=mix(cuerpo,aire,1.-exp(-prof*.012));
 }
 // Sky layers projected at altitude, with backlit cloud edges and no fixed object.
 if(rd.y>.025 && prof>170.){
  vec2 pC=rd.xz/(rd.y+.20);
  vec2 viento=vec2(.014,.008)*(time*suave);
  vec2 pB=pC*vec2(1.95,2.8)+vec2(2.6,-5.3)+viento;
  float detalle=fbm(pB*3.9+vec2(-4.9,2.3));
  float masa=fbm(pB+vec2(detalle)*.37)+detalle*.16;
  float op=smoothstep(.46,.75,masa);
  float luzBorde=clamp((masa-fbm(pB+vec2(-.05,.16)))*1.5+.17,0.,.6);
  float resplandor=exp(-pow((rd.x+.19)*2.3,2.)-pow((rd.y-.14)*4.5,2.));
  vec3 noche=mix(vec3(.054,.068,.087),vec3(.016,.027,.052),smoothstep(.06,.62,rd.y));
  vec3 horizonte=mix(vec3(.37,.24,.18),vec3(.16,.21,.32),suave)*resplandor;
  vec3 nube=mix(vec3(.038,.046,.057),vec3(.14,.15,.20),luzBorde)+horizonte*(.21+luzBorde*.78);
  float remoto=smoothstep(.032,.16,rd.y);
  col=mix(col,mix(noche+horizonte*.64,nube,op*.81),remoto*.96);
 }
 // Two finite stage-mounted fans with smooth movement and no flashes.
 if(suave>.002){
  float fase=sin(time*.39), impulso=.54+.17*beat;
  vec3 rayos=vec3(0.);
  for(int i=0;i<8;i++){
   float j=float(i),lado=i<4?-1.:1.,n=mod(j,4.)-1.5;
   vec3 foco=vec3(4.8*lado,3.4,-22.);
   vec3 llegada=vec3(-lado*(5.8+n*3.35)+fase*2.,12.3+n*.76,-7.-n*1.75);
   float haz=rayoConcierto32(ro,rd,foco,llegada,prof);
   rayos+=mix(cian,ambar,clamp(.45+.17*n+.22*lado,0.,1.))*haz;
  }
  col+=min(rayos,vec3(.72))*suave*impulso;
 }
 return 1.-exp(-max(col,0.)*1.36);
}
void main(){
 vec2 v=(2.*gl_FragCoord.xy-res)/res.y;
 vec3 ro=vec3((camera.x-50.)*.19,1.72,3.2+(camera.y-74.)*.31)+camara3;
 vec3 f=normalize(vec3(0.,.128,-1.));
 f.xz=mat2(cos(look),sin(look),-sin(look),cos(look))*f.xz;vec3 right=normalize(cross(f,vec3(0,1,0)));
 f=cos(alto)*f+sin(alto)*cross(right,f);vec3 up=cross(right,f);
 vec3 rd=normalize(f*1.57+right*v.x+up*v.y);
 if(mundo>2.5){float tFragua;vec3 colorFragua=pliegue32(ro,rd,tFragua);gl_FragColor=vec4(colorFragua,1.);return;}
 if(mundo<.5){
  float tunel;
  vec3 corte=estacionPrisma32(ro,rd,tunel);
  corte=mix(corte,corte*vec3(.43,.82,.92),bajo*.72);
  float grano=(hash(gl_FragCoord.xy+fract(time)*7.)-.5)*.010;
  corte=pow(1.-exp(-max(corte,0.)*2.12),vec3(.78));
  gl_FragColor=vec4(clamp(corte+grano,0.,1.),1.);
  return;
 }
 vec3 col=cielo(rd)+quiebre(rd)+observatorio(ro,rd);
 float t=rd.y<-.001?-ro.y/rd.y:1200.;
 vec3 centers[4];centers[0]=vec3(-7.1,.34,-12.5);centers[1]=vec3(8.8,.41,-24.);
 centers[2]=vec3(-19.,1.93,-49.);centers[3]=vec3(31.,4.8,-89.);
 vec3 sizes[4];sizes[0]=vec3(3.60,1.13,2.4);sizes[1]=vec3(4.3,1.7,3.0);
 sizes[2]=vec3(9.3,4.,7.2);sizes[3]=vec3(11.,7.6,9.);
 // Las cuatro siluetas que ya dibujábamos cambian de forma y alzado.
 centers[0]+=vec3(-5.0,4.4,-2.)*falla; centers[1]+=vec3(5.,6.7,0.)*falla;
 centers[2]+=vec3(-2.,9.7,-1.)*falla; centers[3]+=vec3(-8.,13.8,0.)*falla;
 sizes[0]+=vec3(2.4,8.1,1.6)*falla; sizes[1]+=vec3(3.1,12.0,1.5)*falla;
 sizes[2]+=vec3(1.3,13.8,2.5)*falla; sizes[3]+=vec3(3.2,15.2,3.3)*falla;
 if(mundo>.5&&mundo<1.5){
  centers[0].x-=7.*falla;centers[1].x+=7.*falla;centers[2].x-=6.*falla;centers[3].x+=6.*falla;
 }
 if(mundo>1.5){
  for(int i=0;i<4;i++){centers[i].y-=5.2*falla;sizes[i].y=mix(sizes[i].y,.52+float(i)*.31,falla);}
 }
 vec3 normal=vec3(0,1,0);bool stone=false;float piedraId=0.;
 for(int i=0;i<4;i++){
  vec4 hit=roca(ro,rd,centers[i],sizes[i],float(i));
  if(hit.x>.03&&hit.x<t){t=hit.x;normal=hit.yzw;stone=true;piedraId=float(i);}
 }
 if(t<420.){
  vec3 p=ro+t*rd;float grano=noise2(p.xz*26.8);
  if(stone){
   float pieza=fbm(p.xz*1.81+p.y*.4),l=max(dot(normal,estrella()),0.);
   col=mix(vec3(.025,.026,.034),vec3(.164,.113,.080),pieza)*(.53+.65*l);
   col*=.73+.25*smoothstep(0.,.18,abs(fract(p.y*7.0+pieza)-.5));
   if(falla>.002){
    vec2 pared=vec2(p.x*.74+p.z*.47,p.y-centers[0].y*.20);
    float micro=fbm(pared*3.4+piedraId*11.);
    float veta=p.y*.54+p.x*.11+p.z*.08+pieza*.55;
    float estrato=sin(veta*6.28);
    float cuarzo=pow(max(0.,1.-abs(estrato)*3.1),3.)*smoothstep(.48,.72,micro);
    float basalto=fbm(pared*.23+vec2(piedraId*.52,0.));
    float picado=noise2(pared*87.);
    float poro=smoothstep(.53,.97,picado);
    float borde=pow(1.-abs(dot(normal,-rd)),3.);
    vec3 obsidiana=mix(vec3(.027,.029,.033),vec3(.183,.149,.118),basalto*.68+micro*.32);
    obsidiana*=.46+.55*l+.18*estrato+.17*picado-.20*poro;
    obsidiana+=vec3(.06,.09,.11)*borde*.74+vec3(.43,.23,.11)*cuarzo*.56*(.74+.15*beat);
    col=mix(col,obsidiana,falla);
   }
  }else{
   float frente=(1.-smoothstep(-1.0,9.0,p.z+8.*marea+sin(.24*p.x)*1.5));
   float agua=clamp(.10+frente*.84+phase2()*.37+marea*.48,0.,1.);
   if(aguaY>.06)agua=max(agua,smoothstep(.0,.83,aguaY));
   float w=sin(p.z*2.11+p.x*.58-time*1.38);float w2=sin(p.x*2.29-p.z*1.04+time*.93);
   vec3 n=normalize(vec3(.026*w+.014*w2,1.,.041*w-.022*w2));
   vec3 ref=reflect(rd,n);
   float reflejo=pow(1.-abs(dot(rd,n)),4.2);
   vec3 mar=mix(vec3(.021,.046,.055),cielo(ref),.24+.72*reflejo);
   if(reflejoActivo>.5){
    vec2 sitio=gl_FragCoord.xy/res+vec2(w*.009,w2*.006);
    vec4 reflejado=texture2D(reflejoArtista,sitio);
    mar=mix(mar,reflejado.rgb*vec3(.65,.79,.88),reflejado.a*reflejo*.58*exp(-.007*t));
   }
   mar+=observatorio(p,ref)*(.24+.52*reflejo);
   mar+=quiebre(ref)*(.12+.38*reflejo);
   mar+=halo(ref,estrella())*.26*(.70+.12*beat);
   float espuma=smoothstep(.58,.90,noise2(p.xz*3.0+vec2(0,-time*.29)))*smoothstep(.29,.49,agua)*(1.-smoothstep(.51,.78,agua));
   mar+=vec3(.34,.37,.36)*espuma*.73;
   vec3 arena=mix(vec3(.044,.043,.047),vec3(.20,.134,.089),fbm(p.xz*1.2)*.74+grano*.26);
   col=mix(arena,mar,agua*.96);
   if(mundo>1.5&&falla>.002){
    vec2 celda=p.xz*.48+vec2(.17,-.36);
    celda+=vec2(noise2(celda*.7),noise2(celda*.8+1.8))*.31;
    vec2 a=abs(fract(celda)-.5);
    float grieta=1.-smoothstep(.021,.054,abs(max(a.x,a.y)-.445));
    float costra=fbm(p.xz*1.65+6.);
    vec3 sal=mix(vec3(.085,.113,.14),vec3(.48,.48,.43),costra*.57+grano*.31);
    sal*=1.-grieta*.46;
    vec3 lisa=cielo(reflect(rd,vec3(0.,1.,0.)));
    col=mix(col,mix(sal,lisa,.19+.47*reflejo),falla);
   }
   vec2 distanciaFoco=(p.xz-vec2(-1.,-18.))*vec2(.27,.15);
   col+=falla*exp(-dot(distanciaFoco,distanciaFoco))*vec3(.055,.083,.119)*(.77+.23*beat);
   float trazo=encendido(p.xz);
   float caustica1=sin(p.x*3.7+p.z*1.8+time*.82+sin(p.z*2.9-time*1.1)*.9);
   float caustica2=sin(p.z*4.6-p.x*2.9+time*.56+sin(p.x*3.8+time*.7)*.72);
   float filamentos=pow(max(0.,1.-abs(caustica1+caustica2)*1.6),6.);
   col+=vec3(.05,.30,.295)*filamentos*bajo*exp(-t*.06)*.82;
   col+=mix(vec3(.11,.73,.57),vec3(.34,.51,1.),flavor)*trazo*(.35+.65*bajo);
  }
  float niebla=1.-exp(-.015*t);
  vec3 aire=atmosfera(vec3(rd.x,max(rd.y,0.),rd.z));
  col=mix(col,mix(aire,vec3(.27,.20,.20),falla*.65),niebla*.94);
 }
 // El agua ocupa todo el recinto durante la ola. Mantiene la cámara en la posición del jugador.
 float distanciaSuperficie=abs(rd.y)>.002?(aguaY-ro.y)/rd.y:-1.;
 if(aguaY>.07&&distanciaSuperficie>0.&&distanciaSuperficie<t&&rd.y<-.002&&bajo<.9){
  vec3 p=ro+distanciaSuperficie*rd;
  vec3 n=normalize(vec3(.027*sin(p.z*2.2+time*1.8),1.,.034*sin(p.x*2.9-time*1.1)));
  float f=.12+.77*pow(1.-max(0.,dot(-rd,n)),3.5);
  vec3 reflejado=cielo(reflect(rd,n));float trazo=encendido(p.xz);
  vec3 aguaRes=vec3(.023,.09,.098)+reflejado*f+vec3(.12,.87,.65)*trazo*.4;
  col=mix(col,aguaRes,smoothstep(.07,.32,aguaY)*(1.-bajo));
 }
 if(bajo>.005){
  vec3 nieblaAgua=mix(vec3(.019,.080,.112),vec3(.026,.117,.123),flavor);
  vec3 caustica=vec3(.01,.13,.11)*( .45+.55*sin(rd.x*5.+rd.z*3.+time*.9));
  float recorrido=min(t,40.);
  if(rd.y>.003&&distanciaSuperficie>0.&&distanciaSuperficie<t){
   vec3 p=ro+distanciaSuperficie*rd;
   vec3 n=normalize(vec3(.072*sin(p.z*2.2+time*1.6),-1.,.058*sin(p.x*2.3-time*1.2)));
   vec3 salida=refract(rd,n,1.333);
   float trazo=encendido(p.xz);
   vec3 refr=length(salida)>.12?cielo(salida)*vec3(.76,1.04,1.03):nieblaAgua*1.35;
   col=mix(col,refr+vec3(.02,.23,.16)*trazo,bajo);
   recorrido=min(recorrido,distanciaSuperficie);
  }
  float velo=1.-exp(-recorrido*.075);
  float luzVol=pow(max(0.,dot(normalize(vec3(-.25,.64,-.42)),rd)),8.);
  vec3 filtrado=mix(col*vec3(.54,.90,.91),nieblaAgua+caustica,velo)+luzVol*vec3(.10,.43,.44)*.45;
  col=mix(col,filtrado,bajo);
 }
 float grano=(hash(gl_FragCoord.xy+fract(time)*7.)-.5)*.015;
 col=vec3(1.)-exp(-col*1.43);col=pow(max(vec3(0.),col),vec3(.83));
 gl_FragColor=vec4(clamp(col+grano,0.,1.),1.);
}`;
