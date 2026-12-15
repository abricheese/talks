// The shore-side street is seen across a narrow lane. Coordinates in metres.
// Static vertex streams keep the entire block to five draws per section.
import * as T from 'three'
const boxShape=new T.BoxGeometry(), pipe=new T.CylinderGeometry(1,1,1,10)
const leaf=new T.IcosahedronGeometry(1), pot=new T.CylinderGeometry(1,.68,1,10)
const matte = new T.MeshStandardMaterial({vertexColors:true,roughness:.89})
const metal = new T.MeshStandardMaterial({vertexColors:true,metalness:.42,roughness:.38})
const glow = new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
const up=new T.Vector3(0,1,0), V=T.Vector3
// Shared facade atlas. Top row holds linen, slatted blinds and sheer curtains.
// Lower row bakes eave occlusion, uneven cladding and warm bounce near the entry.
let atlas
function plaster(){
 if(atlas)return atlas
 const W=512,H=512,buf=new Uint8ClampedArray(W*H*4)
 let seed=543
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let i=0;i<W;i++){
  const drip=random()**8
  for(let j=0;j<H;j++){
   const u=(i%256)/256,v=(j%256)/256,t=i>=256,b=4*(j*W+i)
   const grain=(random()-.5)*.16
   let r,g,bv
   if(j<256){
    let bright=.79+grain+.024*Math.sin(33*u+v*9)+.034*Math.sin(45*u)
    // Stucco or horizontal clapboard, sooty rain streaks below the roof.
    if(t)bright*=.8+.18*((v*19)%1)-.25*((v*19)%1<.09)
    bright*=1-.37*v**8-.25*drip*v**4-.24*(1-v)**8
    bright*=1-.41*Math.exp(-Math.min(u,1-u)*35)
    for(const a of [.267,.733]){
     const d=Math.max(Math.abs(u-a)-.153,0)
     bright*=1-.57*Math.exp(-d*44-Math.abs(v-.77)*10)
     bright*=1-.31*Math.exp(-d*43-Math.abs(v-.237)*31)
    }
    const spill=Math.exp(-((u-.078)**2*158+(v-.632)**2*36))*.92
    r=bright+spill;g=bright+spill*.59;bv=bright+spill*.19
   }else{
    const light=Math.exp(-((u-.62)**2*6+(v-.71)**2*3))
    const fold=.084*Math.sin(59*u+1.5*v)+.052*Math.sin(93*u-v*2)
    const blind=(v*20)%1
    let f=.46+.37*light+grain*.32+(t?.18*blind-.34*(blind<.19):fold)
    f*=1-.24*Math.exp(-Math.min(u,1-u)*19)-.31*(1-v)**4
    r=1.17*f;g=.97*f;bv=.81*f
   }
   buf[b]=r*255;buf[b+1]=g*255;buf[b+2]=bv*255;buf[b+3]=255
  }
 }
 atlas=new T.DataTexture(new Uint8Array(buf.buffer),W,H)
 atlas.generateMipmaps=true;atlas.minFilter=T.LinearMipmapLinearFilter
 atlas.magFilter=T.LinearFilter;atlas.colorSpace=T.SRGBColorSpace;atlas.needsUpdate=true
 return atlas
}
const facade=new T.MeshStandardMaterial({map:plaster(),emissiveMap:plaster(),emissive:0x38322b,vertexColors:true,roughness:.89})
const litWindow=new T.MeshBasicMaterial({map:plaster(),vertexColors:true,toneMapped:false})
const flat=new T.PlaneGeometry()
export function street(g,n){
 if(n<21||n>27)return
 let seed=989+n*31
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const streams=new Map()
 const scale=new V(),pos=new V(),q=new T.Quaternion(),m=new T.Matrix4(),nor=new T.Matrix3(),v=new V(),c=new T.Color()
 function part(shape,color,x,y,z,a,b,d,material=matte,rot,tile=0){
  let s=streams.get(material)
  if(!s){s={i:[],p:[],n:[],c:[],uv:[]};streams.set(material,s)}
  const offset=s.p.length/3, attr=shape.attributes
  scale.set(a,b,d);pos.set(x,y,z)
  m.compose(pos,rot||q.identity(),scale);nor.getNormalMatrix(m)
  c.set(color)
  for(let j=0;j<attr.position.count;j++){
   v.fromBufferAttribute(attr.position,j).applyMatrix4(m);s.p.push(v.x,v.y,v.z)
   // ground occlusion and uneven paint
   if(material.map)s.uv.push((tile%2+.01+.98*attr.uv.getX(j))*.5,((tile>>1)+.01+.98*attr.uv.getY(j))*.5)
   const mul=material===glow||material.map?1:(.98+.04*random())*Math.min(1,.45+Math.max(0,v.y-.15)*1.3)
   s.c.push(c.r*mul,c.g*mul,c.b*mul)
   v.fromBufferAttribute(attr.normal,j).applyNormalMatrix(nor);s.n.push(v.x,v.y,v.z)
  }
  if(shape.index)for(const i of shape.index.array)s.i.push(i+offset)
  else for(let i=0;i<attr.position.count;i++)s.i.push(offset+i)
 }
 const B=(...args)=>part(boxShape,...args)
 function rod(color,a,b,r,mat=metal){
  const va=new V(...a),dir=new V(...b).sub(va),length=dir.length()
  va.addScaledVector(dir,.5)
  part(pipe,color,va.x,va.y,va.z,r,length,r,mat,q.setFromUnitVectors(up,dir.normalize()))
 }
 const dark=0x26272c, rail=0x6d726e, tile=0x394455, concrete=0x999891, cream=0xe4dfd2, wood=0x8e5535
 // curb, drainage, off-white paint and service trench
 B(0x323942,0,-.08,-10,13,.20,4,metal)
 B(0x848079,0,.025,-15,13,.29,6)
 for(const z of [-8.34,-11.66])B(0xc3bda6,0,.023,z,13,.006,.108)
 for(let i=0;i<13;i++){
  const x=i-6
  B(i%3?concrete:0x777872,x,.086,-12,.99,.14,.34)
  if(i%4===2){
   B(dark,x,.16,-12,.65,.016,.27,metal)
   for(let j=-5;j<=5;j++)B(rail,x+j*.055,.17,-12,.025,.015,.27,metal)
  }
 }
 function house(x,width,front,stories,color){
  const peak=stories*2.92+.26,depth=17.6+front
  B(color,x,(peak+.2)/2,front-depth/2,width,peak-.2,depth)
  B(0x696966,x,.35,front-depth/2,width+.07,.36,depth+.04)
  // deep tiled eaves, fascia, ceramic ridge caps and rainwater leader
  const pitch=.38,half=(depth+.64)/2
  for(const sign of [-1,1]){
   const z=front-depth/2+sign*half/2
   const r=new T.Quaternion().setFromAxisAngle(new V(1,0,0),sign*pitch)
   B(tile,x,peak+half*Math.tan(pitch)/2,z,width+.7,.15,half/Math.cos(pitch),metal,r)
   for(let j=0;j<6;j++){
    const t=j/6
    B(j%2?0x495260:tile,x,peak+.09+t*half*Math.tan(pitch),front-depth/2+sign*half*(1-t),width+.7,.052,.11,metal,r)
   }
  }
  B(0x24262b,x,peak-.14,front+.22,width+.64,.20,.18)
  B(rail,x,peak-.1,front+.38,width+.74,.09,.12,metal)
  const drain=x+width*.5-.16
  rod(rail,[drain,.19,front+.12],[drain,peak-.14,front+.12],.044)
  rod(rail,[drain,peak-.14,front+.12],[drain,peak-.14,front+.37],.044)
  // Recess shadows below the lintels, dual sliding sashes, paper blinds
  for(let floor=0;floor<stories;floor++){
   const base=floor*2.92+.19
   const timber=(n+(x>0?1:0))%2
   part(flat,color,x,base+1.46,front+.012,width,2.92,1,facade,null,timber)
   B(timber?wood:rail,x,base+.055,front+.04,width,.085,.10)
   for(const side of [-1,1]){
    B(timber?wood:rail,x+side*(width/2-.05),base+1.46,front+.033,.097,2.92,.084)
    for(let k=0;k<3;k++)B(0x544238,x+side*(.27+k*.86),base+2.76,front+.136,.088,.12,.34)
    const u=x+side*width*.233,door=floor===0&&side===-1
    const h=door?2.03:1.42,w=door?1.23:width*.338,y=base+2.18-h/2
    B(dark,u,y,front+.044,w+.15,h+.14,.10)
    const lit=random()<.64
    if(lit){
     part(flat,door?0xffba71:floor?0xffe7b8:0xffdaa1,u,y,front+.122,w,h,1,litWindow,null,2+((n+floor+(side>0?1:0))%2))
    }else{
     B(0x30435a,u,y,front+.105,w,h,.025,metal)
     for(let k=0;k<9;k++)B(0x55616c,u,y+.5-k*.079,front+.123,w,.033,.015,metal)
    }
    for(const sign of [-1,1]){
     B(rail,u+sign*(w/2+.033),y,front+.15,.053,h+.1,.09,metal)
     B(rail,u,y+sign*h/2,front+.149,w+.1,.043,.096,metal)
    }
    if(!door&&floor===1&&timber){
     const p=u-side*(w/2+.19)
     B(0x513931,p,y,front+.081,.272,h+.14,.071)
     for(let k=0;k<12;k++)B(wood,p,y+.664-k*.121,front+.13,.262,.071,.034)
    }
    B(wood,u,y,front+.14,.057,h,.05)
    B(rail,u,y+h/2-.27,front+.141,w,.032,.045)
    B(tile,u,base+2.42,front+.23,w+.36,.09,.48,metal)
    if(door){
     B(concrete,u,.242,front+.33,w+.32,.14,.66)
     for(let j=-5;j<=5;j++)B(wood,u+j*w/12,y,front+.15,.042,h,.04)
     B(0xffdea1,u-w*.5-.35,base+1.84,front+.1,.18,.33,.18,glow)
     for(let k of [-1,1])B(dark,u-w*.5-.35,base+1.84+k*.165,front+.10,.21,.047,.22)
     B(dark,u-.4,y,front+.193,.036,.38,.067,metal)
     B(dark,u+.96,base+1.12,front+.094,.24,.36,.14)
     B(rail,u+.96,base+1.19,front+.18,.19,.038,.043,metal)
    }else if(floor>0){
     B(dark,u,base+.58,front+.24,w+.27,.09,.55)
     B(rail,u,base+1.28,front+.49,w+.25,.052,.044,metal)
     for(let j=-5;j<=5;j++)B(rail,u+j*(w+.22)/10,base+.93,front+.49,.028,.71,.031,metal)
    }
   }
  }
  const ac=x+width*.28,z=front+.42
  B(cream,ac,.59,z,.91,.69,.36)
  for(const j of [-1,1])B(concrete,ac+j*.29,.22,z,.11,.10,.41)
  rod(dark,[ac-.1,.59,z+.18],[ac-.1,.59,z+.20],.29)
  for(let j=-4;j<=4;j++)B(rail,ac-.1,.59+j*.059,z+.22,.59,.02,.027)
  rod(cream,[ac+.43,.6,z],[drain-.22,.6,z],.03)
  rod(cream,[drain-.22,.6,z],[drain-.22,2.44,z],.03)
  rod(cream,[drain-.22,2.44,z],[drain-.22,2.44,front],.03)
  for(let k=0;k<3;k++){
   const u=x-width*.5+.2+k*.41,t=front+.86+.06*k
   part(pot,0xad6443,u,.345,t,.18,.35,.18)
   for(let j=0;j<8;j++){
    const a=2.4*j,r=.14+random()*.22
    part(leaf,j%2?0x668737:0x3f632a,u+Math.cos(a)*.14,.52+r*.68,t+Math.sin(a)*.14,.115,r,.10,matte,q.setFromAxisAngle(new V(-Math.sin(a),0,Math.cos(a)),.6))
   }
  }
 }
 const paints=[0xb9a695,0xe3d1ad,0x7a5b46,0xa6bab3,0xb4b39e]
 house(-3.35,4.96,-13.81-random()*.55,n===25?1:2,paints[n%5])
 if(n!==26&&n!==22)house(2.95,5.26,-13.65-random()*.8,n%3?2:1,paints[(n+3)%5])
 // Clipped garden trees at the edge of the lot, layered against the eaves.
 for(const side of [-1,1]){
  const x=side*6.02,z=-13.57,h=1.8+random()*1.7
  rod(0x4b3528,[x,.17,z],[x,h,z],.073,matte)
  for(let j=0;j<6;j++){
   const a=2.4*j,y=h+.36*Math.sin(j*3.7),u=x+.32*Math.cos(a),t=z+.55*Math.sin(a)
   rod(0x503d30,[x,h*.54,z],[u,y,t],.035,matte)
   for(let k=0;k<6;k++){
    part(leaf,[0x30502c,0x405d24,0x59732c,0x859639][k%4],u+.22*Math.cos(k),y+.22*Math.sin(k),t+.22*Math.sin(k*2.4),.24+random()*.14,.16+random()*.22,.31)
   }
  }
 }
 // Utility poles, distribution cans and catenaries across block boundaries.
 const z=-12.48
 rod(concrete,[0,.17,z],[0,7.78,z],.125,matte)
 for(const y of [4.26,5.9,7.31])B(rail,0,y,z,.11,.12,1.7,metal)
 part(pipe,rail,.32,5.12,z,.253,.84,.253,metal)
 B(dark,.24,4.67,z,.66,.08,.30)
 for(const y of [4.43,6.07,7.48])for(const dz of [-.65,.65]){
  part(pipe,cream,0,y-.086,z+dz,.076,.21,.076)
  for(const s of [-1,1]){
   if(n===21&&s<0||n===27&&s>0)continue
   const pt=i=>[s*i*1.3,y-.28*Math.sin(i*Math.PI/10),z+dz]
   for(let i=0;i<5;i++)rod(dark,pt(i),pt(i+1),y<5?.024:.013)
  }
 }
 rod(rail,[0,3.5,z],[0,4.1,z+1.56],.048)
 B(rail,0,4.1,z+1.64,.32,.13,.66,metal)
 B(0xffdeae,0,4.018,z+1.64,.28,.06,.6,glow)
 for(let j of [1.62,2.12,3.28,4.75,5.3])part(pipe,dark,0,j,z,.14,.05,.14,metal)
 B(rail,.17,2.7,z+.064,.22,.56,.19)
 rod(dark,[.137,1.48,z+.07],[.137,4.67,z+.07],.026)
 for(let j=0;j<6;j++)part(pipe,j%2?dark:0xfbb42d,0,.67+j*.15,z,.13,.145,.13)
 for(const [material,s] of streams){
  const geo=new T.BufferGeometry()
  geo.setIndex(s.i)
  if(s.uv.length)geo.setAttribute("uv",new T.Float32BufferAttribute(s.uv,2))
  for(const [name,data] of [['position',s.p],['normal',s.n],['color',s.c]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
  const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;g.add(mesh)
 }
}
