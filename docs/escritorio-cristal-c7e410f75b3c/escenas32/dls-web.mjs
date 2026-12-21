// Adaptación RGBA y vertical del modo detalle del DLS CPU de 32 Sosayon.
export function dlsDetalle(src,iw,ih,ow,oh,dst,invertir=false){
  if(iw*ih*4!==src.length||ow*oh*4!==dst.length||
     ![iw,ih,ow,oh].every(v=>Number.isInteger(v)&&v>0&&v<=1920))throw Error('Tamaño DLS inválido');
  const ax=(n,i,o)=>{
    const q=Math.floor((2*n+1)*i*128/o)-128;
    if(q<=0)return [0,0,0];if(q>=(i-1)*256)return [i-1,i-1,0];
    return [q>>8,(q>>8)+1,q&255];
  };
  const xs=Array.from({length:ow},(_,x)=>ax(x,iw,ow));
  for(let y=0,j=0;y<oh;y++){
    const [a,b,v]=ax(y,ih,oh),r=(invertir?ih-1-a:a)*iw*4,s=(invertir?ih-1-b:b)*iw*4;
    for(let x=0;x<ow;x++){
      const [A,B,u]=xs[x];const a0=r+A*4,b0=r+B*4,c0=s+A*4,d0=s+B*4;
      for(let c=0;c<3;c++){
        const a=src[a0+c],b=src[b0+c],e=src[c0+c],f=src[d0+c];
        const q0=a*(256-u)+b*u,q1=e*(256-u)+f*u;
        let out=(q0*(256-v)+q1*v+32768)>>16;
        if(u||v){
          const mid=(a+b+e+f+2)>>2,lift=Math.trunc((out-mid)/4);
          out=Math.max(Math.min(a,b,e,f),Math.min(Math.max(a,b,e,f),out+lift));
        }
        dst[j++]=out;
      }
      dst[j++]=255;
    }
  }
  return dst;
}
