import {telefonoMalla} from './telefono-malla.mjs';
import {entrada32} from './entrada-cobre.mjs';
const vs=`
attribute vec3 p,n;
attribute vec2 uv;
attribute float mat,joint;
uniform vec3 eye,forward,right,up,hi,ci,hd,cd,baseJugador;
uniform float esJugador,giroJugador,faseJugador,marchaJugador;
varying highp vec3 L;
uniform vec4 sn,cs;
uniform vec2 codos;
uniform vec2 res;
uniform float growth,bounce,t,espejo,gigante,traje,recinto;
uniform vec2 postura;uniform vec4 pasos;
uniform vec4 musloI,tibiaI,musloD,tibiaD;uniform vec2 raiz,pieI,pieD;uniform float entrada;
varying highp vec3 N,W;varying highp float frontal;
varying highp vec2 U;
varying highp float M;
vec3 rz(vec3 v,float s,float c){return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z);}
vec3 rx(vec3 v,float s,float c){return vec3(v.x,c*v.y-s*v.z,s*v.y+c*v.z);}
vec3 flexion(vec3 v,vec4 b,vec2 pivote){
 vec3 rotada=rx(vec3(0.,v.yz-pivote),b.x,b.y);
 return vec3(v.x,rotada.y+b.z,rotada.z+b.w);
}
void main(){
 vec3 v=p,nn=n;L=p;
 // The original skeleton stays intact. Only clothing vertices change cut and drape.
 float familia=floor(traje*.5);
 bool chaqueta=mat>.5&&mat<1.5&&p.y>.82;
 float cuerpo=1.-step(.5,joint);
 float bajoChaqueta=(1.-smoothstep(.86,1.24,p.y))*cuerpo;
 if(chaqueta){
  float corteOrbital=step(.5,familia)*(1.-step(1.5,familia));
  float gabardina=step(1.5,familia);
  v.x*=1.+corteOrbital*.12*(1.-cuerpo)+gabardina*.10*bajoChaqueta;
  v.z*=1.+corteOrbital*.12+gabardina*.05;
  v.y-=gabardina*.20*bajoChaqueta;
 }
 if(mat<.5&&joint>4.5)v.x*=1.+step(1.5,familia)*.055;

 if(mat>7.5&&mat<8.5){
  // Flexión de guante dentro del gesto del brazo. La muñeca y la palma quedan fijas.
  float flex=1.-smoothstep(.795,.847,p.y);
  float pulso=.35+.65*(.5+.5*cos(t*1.35+step(2.5,joint)*2.4));
  v.z+=flex*.028*pulso;
  v.y+=flex*.008*pulso;
  float a=.26*flex*pulso;nn=rx(nn,sin(a),cos(a));
 }
 if(joint>.5&&joint<4.5){
  bool izquierda=joint<2.5;
  float alCodo=clamp(joint-(izquierda?1.:3.),0.,1.);
  vec3 hombro=izquierda?hi:hd,codo=izquierda?ci:cd;
  vec2 rotHombro=izquierda?vec2(sn.x,cs.x):vec2(sn.z,cs.z);
  // Blend the actual angle rather than averaging rotated positions:
  // this keeps each section from collapsing toward the bone at the bend.
  float a=(izquierda?codos.x:codos.y)*alCodo,sa=sin(a),ca=cos(a);
  v=codo+rx(v-codo,sa,ca);nn=rx(nn,sa,ca);
  float w=1.-smoothstep(1.36,1.55,p.y);
  v=mix(v,hombro+rz(v-hombro,rotHombro.x,rotHombro.y),w);
  nn=normalize(mix(nn,rz(nn,rotHombro.x,rotHombro.y),w));
 }
 float y=max(0.,v.y);
 float piernas=smoothstep(.04,.96,y),pecho=smoothstep(.63,1.46,y);
 // A planted foot keeps its origin until the next transfer. The lifted foot follows a bounded arc.
 if(joint>4.5){
  bool ladoI=joint<5.5||(joint>6.5&&joint<7.5);
  if(joint<6.5){
   vec4 m=ladoI?musloI:musloD,l=ladoI?tibiaI:tibiaD;
   float r=smoothstep(.448,.606,y);
   vec3 pose=mix(flexion(v,l,vec2(.535,.015)),flexion(v,m,vec2(.94,0.)),r);
   vec3 nr=mix(rx(nn,l.x,l.y),rx(nn,m.x,m.y),r);
   v=mix(v,pose,entrada);nn=mix(nn,nr,entrada);
  }else v.yz+=entrada*(ladoI?pieI:pieD);
 }else{
  v.x+=postura.x*(.021*piernas+.020*pecho);
  v.z+=postura.y*(.022*piernas+.024*pecho);
  v.y+=bounce*smoothstep(.18,1.16,y);
  // All upper-body layers (including the hem, cuffs and hands)
  // share the same root transform. Only the legs own a separate IK chain.
  v.yz+=raiz*entrada;
 }
 if(p.y>1.606){float hc=cos(postura.x*.134),hs=sin(postura.x*.134);
  v.xz=mat2(hc,hs,-hs,hc)*v.xz;nn.xz=mat2(hc,hs,-hs,hc)*nn.xz;}

 float scale=mix(mix(2.3,7.7,growth),16.4,gigante)*mix(1.,.47,recinto);
 // Keep the soles at the waterline and the whole pose growing around the planted base.
 vec3 world=(v-vec3(0.,.014,0.))*scale+vec3(.42,0.,-24.8+2.6*growth+5.0*recinto);
 if(esJugador>.5){
  if(joint>4.5){
   float lado=(joint<5.5||(joint>6.5&&joint<7.5))?1.:-1.;
   float a=.23*sin(faseJugador)*lado*marchaJugador;
   vec3 cadera=vec3(0.,.89,0.);
   v=cadera+rx(v-cadera,sin(a),cos(a));nn=rx(nn,sin(a),cos(a));
   v.y=max(.014,v.y);
  }
  float c=cos(giroJugador),s=sin(giroJugador);
  mat2 r=mat2(c,s,-s,c);
  vec3 local=v-vec3(0.,.014,0.);
  local.xz=r*local.xz;nn.xz=r*nn.xz;
  world=local+baseJugador;
 }
 world.y=mix(world.y,-world.y,espejo);
 vec3 d=world-eye;float z=dot(d,forward);
 gl_Position=vec4(dot(d,right)*1.57*res.y/res.x,dot(d,up)*1.57,(z/90.-1.)*z,z);
 N=nn;W=world;frontal=n.z;U=uv;M=mat;
}`;
const fs=`
precision highp float;
varying highp vec3 N,W;varying highp float frontal;varying highp vec2 U;varying highp float M;
uniform vec3 eye;
uniform float growth,debajo,espejo,foco,traje,esJugador,selloListo;
uniform sampler2D sello32;
varying highp vec3 L;
void main(){
 vec3 suelo=vec3(W.x,mix(W.y,-W.y,espejo),W.z);
 vec3 n=normalize(N),v=normalize(eye-suelo);
 vec3 sol=normalize(vec3(-.80,.38,-.42)), relleno=normalize(vec3(.50,.60,.75));
 float d=max(dot(n,sol),0.),f=max(dot(n,relleno),0.);
 float borde=pow(1.-max(dot(n,v),0.),2.9);
 float weave=(sin(U.x*500.)*sin(U.y*610.))*.1;
 float surco=.060*sin(U.y*61.+sin(U.x*23.+U.y*6.)*1.2);
 vec3 base=vec3(.072,.066,.058),frio=vec3(.42,.55,.78);
 float rough=.56;
 if(M>40.5){
  vec2 p=U;
  float icono=1.-smoothstep(.074,.087,length(p-vec2(.31,.67)));
  float barra=step(abs(p.x-.5),.24)*step(abs(p.y-.11),.019);
  vec3 pantalla=mix(vec3(.024,.11,.14),vec3(.10,.38,.43),p.y);
  gl_FragColor=vec4(pantalla+vec3(.48,.63,.66)*max(icono,barra),1.);return;
 }
 if(M>39.5){gl_FragColor=vec4(vec3(.025,.029,.04)+vec3(.13)*borde,1.);return;}
 if(M>.5&&M<1.5){base=vec3(.229,.119,.066)*(1.+weave+surco);rough=.42;}
 if(M>1.5&&M<2.5){base=vec3(.050,.052,.061)*(1.+weave);rough=.59;}
 float familia=floor(traje*.5), variante=mod(traje,2.);
 if(M>.5&&M<1.5){
  if(familia>.5&&familia<1.5){
   vec3 nylon=mix(vec3(.083,.182,.267),vec3(.305,.365,.435),variante);
   float hombro=smoothstep(.66,.72,U.y);
   float panel=smoothstep(.46,.49,U.x)*(1.-smoothstep(.54,.58,U.x));
   base=nylon*(.85+.24*weave+.22*hombro)+vec3(.14,.24,.29)*panel*.46;rough=.32;
  }else if(familia>1.5){
   vec3 lana=mix(vec3(.56,.47,.34),vec3(.69,.66,.61),variante);
   base=lana*(.83+weave+surco);rough=.79;
  }else base=mix(base,vec3(.31,.056,.091)*(1.+weave+surco),variante);
 }
 if(M<.5){
  if(familia>.5&&familia<1.5){base=vec3(.041,.076,.119);rough=.46;}
  if(familia>1.5){base=vec3(.158,.149,.134)*(1.+weave);rough=.74;}
 }
 if(M>2.5&&M<3.5){base=vec3(.014,.016,.022);rough=.46;}
 if(M>3.5&&M<4.5){base=vec3(.36,.252,.158);rough=.34;}
 if(M>5.5&&M<6.5){base=vec3(.030,.034,.046)*(.88+.18*sin(U.x*146.+sin(U.y*28.)*.7));rough=.62;}
 if(M>6.5&&M<7.5){base=vec3(.42,.30,.267);rough=.69;}
 if(M>7.5&&M<8.5){
  float panel=smoothstep(.20,.42,U.x)*(1.-smoothstep(.61,.79,U.x));
  base=mix(vec3(.071,.059,.056),vec3(.121,.094,.081),panel)*(.86+.10*weave+.07*surco);
  rough=mix(.53,.68,panel);
 }
 if((M>9.5&&M<10.5)||(M>14.5&&M<15.5)){
  // Local pigment and subtle pores, not baked shadows or a face image.
  float piel=sin(U.x*435.+sin(U.y*173.))*sin(U.y*357.+sin(U.x*152.));
  float mej=max(0.,1.-abs(U.y-.60)*9.);
  base=vec3(.417,.273,.219)*(1.+.017*piel)+mej*vec3(.021,.003,.002);
  if(M>14.5)base*=.79+.21*smoothstep(.08,.64,U.y);
  rough=.63;
 }
 if(M>10.5&&M<11.5){
  vec2 iris=(U-vec2(.495,.48))*vec2(3.6,1.55);
  float radio=length(iris);
  float radial=sin(87.*atan(iris.y,iris.x)+sin(radio*29.));
  vec3 colorIris=mix(vec3(.154,.078,.043),vec3(.077,.044,.029),smoothstep(.78,.99,radio));
  colorIris*=1.+radial*.11;
  base=mix(colorIris,vec3(.595,.553,.50),smoothstep(.94,1.04,radio));
  base=mix(vec3(.018,.014,.012),base,smoothstep(.36,.46,radio));
  base*=.77+.23*sin(U.y*3.14159);
  rough=.24;
 }
 if(M>11.5&&M<12.5){
  float linea=exp(-pow((U.y-.47)*18.,2.));
  base=mix(vec3(.365,.183,.151),vec3(.158,.073,.067),linea*.66);
  base*=.95+.05*sin(U.x*123.);rough=.52;
 }
 if(M>12.5&&M<13.5){base=vec3(.076,.048,.035)*(1.+.21*sin(U.x*195.+U.y*13.));rough=.68;}
 if(M>13.5&&M<14.5){base=vec3(.337,.202,.154)*(1.-.19*exp(-U.y*5.));rough=.58;}
 if(M>15.5){
  float hilo=.79+.21*sin(U.x*475.+9.*sin(U.y*4.));
  base=vec3(.041,.035,.034)*hilo;rough=.48;
 }

 vec3 H=normalize(sol+v);float spec=pow(max(dot(n,H),0.),2./(rough*rough))*.10;
 vec3 c=base*(.29+.44*f+.62*d)+spec*vec3(.92,.55,.29);
 c+=borde*(vec3(.46,.225,.10)*d+frio*f*.14)*(.42+.15*growth);
 vec3 clave=normalize(vec3(-5.,11.,-13.)-suelo);
 float iluminado=max(dot(n,clave),0.);
 if(esJugador>.5&&selloListo>.5&&M>.5&&M<1.5&&L.z<-.035){
  vec2 punto=vec2((L.x+.16)/.32,(1.46-L.y)/.31);
  if(punto.x>0.&&punto.x<1.&&punto.y>0.&&punto.y<1.){
   vec4 sello=texture2D(sello32,punto);
   c=mix(c,vec3(.66,.48,.28)*(.51+.49*d),sello.a*.82);
  }
 }
 float seda=pow(max(dot(n,normalize(clave+v)),0.),14.+35.*(1.-rough));
 c+=foco*(base*vec3(.86,.99,1.42)*iluminado*.69+seda*vec3(.26,.39,.55)*.13);
 c=mix(c,vec3(.078,.071,.093),.16);
 vec3 filtrado=mix(c*vec3(.46,.92,.94),vec3(.025,.117,.137),1.-exp(-length(W-eye)*.074));
 c=mix(c,filtrado,debajo);
 gl_FragColor=vec4(pow(max(c,0.),vec3(.83)),1.);
}`;
export function pisadas32(pulsos){
 const t=Number.isFinite(pulsos)?pulsos:0;
 const arco=t=>{const f=((t%8)+8)%8;const u=Math.min(1,Math.max(0,(f-.5)/2.8));return [Math.sin(Math.PI*u)*.073,Math.sin(Math.PI*u)**2*.095];};
 return [...arco(t),...arco(t-4)];
}
export function ensayar(pulsos,crece){
 const q=x=>.5+.5*Math.cos(Math.PI*x*.5),a=q(pulsos),b=q(pulsos-2),g=Math.max(0,Math.min(1,crece));
 return [-.15-.59*a*a*(.7+.3*g),-.26-.84*a*a,.15+.59*b*b*(.7+.3*g),-.26-.84*b*b];
}
export async function cargarArtistaCobre(gl,shader){
 const response=await fetch(new URL('artista-cobre.bin',import.meta.url));if(!response.ok)throw Error('Malla no disponible.');
 const data=await response.arrayBuffer();
 if(data.byteLength<56||new TextDecoder().decode(data.slice(0,4))!=='AC01')throw Error('Malla inválida.');
 const n=new DataView(data).getUint32(4,true);
 if(n<3||n%3||data.byteLength!==56+n*40||n>60000)throw Error('Geometría fuera de presupuesto.');
 const piv=new Float32Array(data,8,12);
 const cuerpo=new Float32Array(data,56),telefono=telefonoMalla();
 const unido=new Float32Array(cuerpo.length+telefono.length);unido.set(cuerpo);unido.set(telefono,cuerpo.length);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,unido,gl.STATIC_DRAW);
 const p=gl.createProgram();gl.attachShader(p,shader(gl.VERTEX_SHADER,vs));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
 const attrs=[['p',3,0],['n',3,12],['uv',2,24],['mat',1,32],['joint',1,36]].map(([a,s,o])=>[gl.getAttribLocation(p,a),s,o]).filter(([a])=>a>=0);
 const selloTex=gl.createTexture();gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,selloTex);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
 let selloListo=false;
 for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
 for(const w of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,w,gl.LINEAR);
 gl.activeTexture(gl.TEXTURE0);
 const imagen=new Image();
 imagen.onload=()=>{
  gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,selloTex);
  const cuadro=document.createElement('canvas');cuadro.width=168;cuadro.height=159;
  const ctx=cuadro.getContext('2d');if(!ctx){gl.activeTexture(gl.TEXTURE0);return}
  ctx.drawImage(imagen,0,0,168,159);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,cuadro);
  gl.activeTexture(gl.TEXTURE0);selloListo=gl.getError()===gl.NO_ERROR;
 };
 imagen.src=new URL('sello-32.svg',import.meta.url).href;
 const u=Object.fromEntries(['baseJugador','esJugador','giroJugador','faseJugador','marchaJugador','sello32','selloListo','eye','forward','right','up','hi','ci','hd','cd','sn','cs','codos','growth','bounce','t','res','postura','pasos','musloI','tibiaI','musloD','tibiaD','raiz','pieI','pieD','entrada','debajo','espejo','foco','gigante','traje','recinto'].map(a=>[a,gl.getUniformLocation(p,a)]));
 return (x,y,yaw,tilt,w,h,secs,pulsos,growth,vista=null,debajo=0,espejo=0,foco=0,gigante=0,traje=0,recinto=0,jugador=null)=>{
  const pose=ensayar(pulsos,growth);
  if(jugador?.mano>0){
   const k=jugador.mano;pose[0]=pose[0]*(1-k)-.38*k;pose[1]=pose[1]*(1-k)+1.98*k;
  }
  const norm=v=>{const m=Math.hypot(...v);return v.map(n=>n/m)}, cruz=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d];
  const eye=vista?.eye??[(x-50)*.19,1.72,3.2+(y-74)*.31];
  const [fx,fy,fz]=norm([0,.128,-1]),c=Math.cos(yaw),s=Math.sin(yaw),f=[c*fx-s*fz,fy,s*fx+c*fz];
  const right=norm(cruz(f,[0,1,0])),up0=cruz(right,f);
  const forward=vista?norm(vista.aim.map((v,i)=>v-eye[i])):f.map((v,i)=>v*Math.cos(tilt)+up0[i]*Math.sin(tilt));
  const rightVista=vista?norm(cruz(forward,[0,1,0])):right;const up=cruz(rightVista,forward);
  gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  attrs.forEach(([a,s,o])=>{gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,s,gl.FLOAT,false,40,o)});
  for(const [k,v] of Object.entries({eye,forward,right:rightVista,up}))gl.uniform3fv(u[k],v);
  ['hi','ci','hd','cd'].forEach((k,i)=>gl.uniform3fv(u[k],piv.subarray(i*3,i*3+3)));
  gl.uniform4fv(u.sn,pose.map(Math.sin));gl.uniform4fv(u.cs,pose.map(Math.cos));
  gl.uniform2f(u.codos,pose[1],pose[3]);
  gl.uniform2f(u.postura,Math.sin(pulsos*Math.PI*.5+.32),Math.sin(pulsos*Math.PI+.18));
  gl.uniform4fv(u.pasos,pisadas32(pulsos));
  const e=entrada32(pulsos-34.8);
  gl.uniform4fv(u.musloI,e.izquierda.muslo);gl.uniform4fv(u.tibiaI,e.izquierda.tibia);gl.uniform4fv(u.musloD,e.derecha.muslo);gl.uniform4fv(u.tibiaD,e.derecha.tibia);
  gl.uniform2f(u.raiz,e.cadera[0]-.94,e.cadera[1]);
  gl.uniform2f(u.pieI,e.izquierda.y,e.izquierda.z);gl.uniform2f(u.pieD,e.derecha.y,e.derecha.z);
  gl.uniform1f(u.entrada,jugador?0:e.mezcla);
  gl.uniform1f(u.esJugador,jugador?1:0);gl.uniform1f(u.giroJugador,jugador?.giro??0);
  gl.uniform3fv(u.baseJugador,jugador?.base??[0,0,0]);gl.uniform1f(u.faseJugador,jugador?.fase??0);gl.uniform1f(u.marchaJugador,jugador?.marcha??0);
  gl.activeTexture(gl.TEXTURE4);gl.bindTexture(gl.TEXTURE_2D,selloTex);gl.uniform1i(u.sello32,4);
  gl.uniform1f(u.selloListo,selloListo?1:0);gl.activeTexture(gl.TEXTURE0);
  gl.uniform1f(u.espejo,espejo);gl.uniform1f(u.gigante,gigante);gl.uniform1f(u.traje,traje);gl.uniform1f(u.recinto,recinto);gl.uniform1f(u.foco,foco);
  gl.uniform1f(u.growth,growth);gl.uniform1f(u.debajo,debajo);gl.uniform1f(u.bounce,Math.sin(pulsos*Math.PI*2)*.020);gl.uniform1f(u.t,secs);
  gl.uniform2f(u.res,w,h);gl.drawArrays(gl.TRIANGLES,0,n+(jugador?.mano>.09?telefono.length/10:0));attrs.forEach(([a])=>gl.disableVertexAttribArray(a));
  return [...pose,...pisadas32(pulsos),e.cadera[1],e.izquierda.apoyado?1:0,e.derecha.apoyado?1:0];
 };
}
