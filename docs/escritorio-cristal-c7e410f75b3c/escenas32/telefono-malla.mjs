// Teléfono original, mismo sistema de coordenadas y hueso que el guante izquierdo.
export function telefonoMalla(){
 const v=[],cx=-.309,cy=.857,cz=-.005,w=.078,h=.151;
 const a=-1.30,c=Math.cos(a),s=Math.sin(a);
 const vertices=(x,y,z,u,t,n,mat)=>v.push(x+cx,c*y-s*z+cy,s*y+c*z+cz,n[0],c*n[1]-s*n[2],s*n[1]+c*n[2],u,t,mat,2);
 const plano=(x,y,z,n,mat)=>{
  const p=[[-x,-y,0,0],[x,-y,1,0],[x,y,1,1],[-x,y,0,1]];
  for(const i of [0,1,2,0,2,3]){const [xx,yy,u,t]=p[i];vertices(xx,yy,z,u,t,n,mat)}
 };
 plano(w/2,h/2,.008,[0,0,1],40);
 plano(w/2,h/2,-.012,[0,0,-1],40);
 plano(w*.418,h*.438,-.014,[0,0,-1],41);
 for(const side of [-1,1]){
  for(const i of [0,1,2,0,2,3]){
   const [yy,zz]=[[-h/2,-.012],[h/2,-.012],[h/2,.008],[-h/2,.008]][i];
   vertices(w*.5*side,yy,zz,0,0,[side,0,0],40);
   const [xx,zz2]=[[-w/2,-.012],[w/2,-.012],[w/2,.008],[-w/2,.008]][i];
   vertices(xx,h*.5*side,zz2,0,0,[0,side,0],40);
  }
 }
 return new Float32Array(v);
}
