// The shore-side street is seen across a narrow lane. Coordinates in metres.
// Static vertex streams keep the entire block to three draws per section.
import * as T from 'three'
const boxShape=new T.BoxGeometry(), pipe=new T.CylinderGeometry(1,1,1,10)
const leaf=new T.IcosahedronGeometry(1), pot=new T.CylinderGeometry(1,.68,1,10)
const matte = new T.MeshStandardMaterial({vertexColors:true,roughness:.89})
const metal = new T.MeshStandardMaterial({vertexColors:true,metalness:.42,roughness:.38})
const glow = new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
const up=new T.Vector3(0,1,0), V=T.Vector3
export function street(g,n){
 if(n<21||n>27)return
 let seed=989+n*31
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const streams=new Map()
 const scale=new V(),pos=new V(),q=new T.Quaternion(),m=new T.Matrix4(),nor=new T.Matrix3(),v=new V(),c=new T.Color()
 function part(shape,color,x,y,z,a,b,d,material=matte,rot){
  let s=streams.get(material)
  if(!s){s={i:[],p:[],n:[],c:[]};streams.set(material,s)}
  const offset=s.p.length/3, attr=shape.attributes
  scale.set(a,b,d);pos.set(x,y,z)
  m.compose(pos,rot||q.identity(),scale);nor.getNormalMatrix(m)
  c.set(color)
  for(let j=0;j<attr.position.count;j++){
   v.fromBufferAttribute(attr.position,j).applyMatrix4(m);s.p.push(v.x,v.y,v.z)
   // ground occlusion and uneven paint
   const mul=material===glow?1:(.98+.04*random())*Math.min(1,.45+Math.max(0,v.y-.15)*1.3)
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
   for(const side of [-1,1]){
    const u=x+side*width*.233,door=floor===0&&side===-1
    const h=door?2.03:1.42,w=door?1.23:width*.338,y=base+2.18-h/2
    B(dark,u,y,front+.044,w+.15,h+.14,.10)
    const lit=random()<.64
    B(lit?(door?0xf7aa50:0xffd28b):0x30435a,u,y,front+.105,w,h,.025,lit?glow:metal)
    B(wood,u,y,front+.14,.057,h,.05)
    B(rail,u,y+h/2-.27,front+.141,w,.032,.045)
    B(tile,u,base+2.42,front+.23,w+.36,.09,.48,metal)
    if(door){
     B(concrete,u,.242,front+.33,w+.32,.14,.66)
     for(let j=-5;j<=5;j++)B(wood,u+j*w/12,y,front+.15,.042,h,.04)
     B(0xfab163,u-w*.5-.35,base+1.84,front+.1,.18,.33,.18,glow)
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
 for(let j=0;j<6;j++)part(pipe,j%2?dark:0xfbb42d,0,.67+j*.15,z,.13,.145,.13)
 for(const [material,s] of streams){
  const geo=new T.BufferGeometry()
  geo.setIndex(s.i)
  for(const [name,data] of [['position',s.p],['normal',s.n],['color',s.c]])geo.setAttribute(name,new T.Float32BufferAttribute(data,3))
  const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;g.add(mesh)
 }
}
