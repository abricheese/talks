// Enlarged gallery exhibits. Profiles from the speaker's AURA case and ELF-MN1 photos.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const {Vector3:V}=T
const material=(color,metalness,roughness,extra)=>new T.MeshStandardMaterial({color,metalness,roughness,...extra})
const shell=material(0x91979f,.56,.29),rim=material(0x383d46,.6,.21),poly=material(0x20232a,.07,.4)
const optical=material(0x080e19,.28,.105),lens=new T.MeshPhysicalMaterial({color:0x1f2a3c,roughness:.14,metalness:.2,clearcoat:1,clearcoatRoughness:.045,transparent:true,opacity:.89,side:T.DoubleSide})
const stand=material(0xaddaf4,.18,.14,{transparent:true,opacity:.46})
const edge=material(0xe2edff,.48,.23),glint=new T.MeshBasicMaterial({color:0xbad8ff})
let screen
export function product(g,n){
 const elf=n===13||n===14
 const pose=new T.Matrix4().makeRotationY(({10:.58,13:.42,14:-.29,15:.05,28:.7})[n]||0)
 if(!elf)pose.scale(new T.Vector3(.78,.86,.78));pose.setPosition(0,1.10,-3.6)
 function add(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const mat=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z)
  geo.applyMatrix4(mat.premultiply(pose))
  const obj=new T.Mesh(geo,m)
  obj.castShadow=!m.transparent&&!m.map
  obj.receiveShadow=true
  g.add(obj)
 }
 function box(m,w,h,d,r,...loc){add(new RoundedBoxGeometry(w,h,d,2,r),m,...loc)}
 function wire(m,r,points){
  const curve=new T.CatmullRomCurve3(points.map(a=>new V(...a)))
  add(new T.TubeGeometry(curve,22,r,10,false),m)
 }
 if(elf){
  // 77 x 154 mm case, 68 x 136 mm active display, tilted 25 degrees.
  const k=.0158,a=-25*Math.PI/180,sa=Math.sin(a),ca=Math.cos(a)
  const panel=(geo,m,x,y,z)=>add(geo,m,x,.099+ca*y-sa*z,.51+sa*y+ca*z,a)
  box(stand,1.53,.09,1.13,.034,0,.045,.005)
  box(stand,.91,1.36,.048,.019,0,.747,-.317,.19)
  box(shell,1.32,.033,.127,.01,0,.099,.492)
  panel(new RoundedBoxGeometry(77*k,154*k,.11,3,.044),rim,0,77*k,-.055)
  panel(new RoundedBoxGeometry(75*k,152*k,.019,2,.009),optical,0,77*k,.002)
  if(!screen){
   screen=new T.MeshBasicMaterial({color:0x273344})
   if(typeof Image!=='undefined'){
    const texture=new T.TextureLoader().load('../furikaeri-20261215/elf-mn1.jpg')
    texture.colorSpace=T.SRGBColorSpace
    screen.map=texture
    screen.color.setHex(0xffffff)
   }
  }
  // Sample only the display, rectifying the photograph's converging sides.
  const surface=new T.PlaneGeometry(68*k,136*k,10,22),uv=surface.attributes.uv
  for(let i=0;i<uv.count;i++){
   let x=uv.getX(i),y=uv.getY(i)
   uv.setXY(i,(156+x*(279+21*y)+4*y)/615,1-(712+12*x-(582+9*x)*y)/820)
  }
  panel(surface,screen,0,72*k,.013)
  for(const i of [-1,0,1]){
   panel(new T.CylinderGeometry(.026,.026,.013,20).rotateX(Math.PI/2),rim,i*.36,146*k,.014)
   panel(new T.SphereGeometry(.019,18,10),optical,i*.36,146*k,.015)
   panel(new T.SphereGeometry(.005,10,8),glint,i*.36+.005,146*k+.006,.032)
  }
  wire(poly,.016,[[-.42,1.31,-.22],[-.52,.96,-.46],[-.54,.26,-.56],[-.6,.02,-.62],[-.73,.017,-.45],[-.83,.017,-.03],[-.68,.016,.09]])
  return
 }
 const H=1.63,Z=.57
 // A light brushed-metal cradle under the nose and the folded temples.
 box(rim,1.04,.056,.64,.027,0,.028,0)
 box(shell,.19,.045,.54,.018,0,.065,.21)
 wire(shell,.031,[[0,.06,.24],[0,H-.25,.24],[0,H-.12,.34],[0,H+.028,.43]])
 box(poly,.19,.06,.15,.025,0,H+.031,.427)
 // Continuous brow curves into the bridge. Offset the complete blank, including
 // its lens apertures, on the same cylindrical arc before adding bevels.
 const frame=new T.Shape()
 frame.moveTo(0,.449)
  frame.bezierCurveTo(.47,.47,.87,.573,1.315,.449)
  frame.quadraticCurveTo(1.538,.405,1.479,.179)
  frame.bezierCurveTo(1.32,.085,1.464,-.51,.841,-.541)
  frame.bezierCurveTo(.16,-.58,.16,-.308,.123,-.033)
  frame.quadraticCurveTo(.11,.062,0,.062)
 frame.quadraticCurveTo(-.11,.062,-.123,-.033)
 frame.bezierCurveTo(-.16,-.308,-.16,-.58,-.841,-.541)
 frame.bezierCurveTo(-1.464,-.51,-1.32,.085,-1.479,.179)
 frame.quadraticCurveTo(-1.538,.405,-1.315,.449)
 frame.bezierCurveTo(-.87,.573,-.47,.47,0,.449)
 function bent(shape,depth,bevel,convex=false){
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelThickness:bevel,bevelSize:bevel,curveSegments:13})
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i)
   const sag=convex?.072*(1-((Math.abs(x)-.736)**2/.35+y*y/.245)):0
   p.setZ(i,p.getZ(i)-x*x*.108+sag)
  }
  geo.computeVertexNormals()
  return geo
 }
 for(const s of [-1,1]){
  const pane=new T.Shape()
  pane.moveTo(s*.175,.089)
  pane.bezierCurveTo(s*.175,.375,s*.53,.44,s*.859,.424)
  pane.bezierCurveTo(s*1.18,.407,s*1.341,.282,s*1.286,-.059)
  pane.bezierCurveTo(s*1.23,-.407,s*1.122,-.482,s*.812,-.493)
  pane.bezierCurveTo(s*.301,-.513,s*.182,-.338,s*.175,.089)
  frame.holes.push(pane)
  add(bent(pane,.022,.009,true),lens,0,H,Z+.019)
  // Rear optical assembly, pivot, vents, temples and curved earpieces.
  box(poly,1.13,.114,.186,.045,s*.746,H+.323,Z-.124,0,s*.15)
  box(poly,.184,.235,.287,.058,s*1.338,H+.302,Z-.33)
  box(rim,.178,.215,1.05,.062,s*1.342,H+.274,Z-.993,-.032)
  for(let j=0;j<8;j++)box(optical,.01,.08,.022,.005,s*1.431,H+.288,Z-.58-j*.049)
  wire(poly,.074,[[s*1.342,H+.257,Z-1.45],[s*1.33,H+.223,Z-1.806],[s*1.237,H+.13,Z-2.158],[s*1.167,H-.14,Z-2.48]])
  box(poly,.122,.211,.175,.045,s*.135,H-.062,Z-.138,0,0,-s*.29)
 }
 add(bent(frame,.059,.012),shell,0,H,Z)
 box(optical,.301,.228,.15,.069,0,H+.216,Z+.003)
 for(const s of [-1,0,1]){
  const x=s*1.356,y=H+(s?.31:.228),z=Z+.078-.108*x*x,angle=s*.266
  add(new T.CylinderGeometry(.095,.092,.055,28).rotateX(Math.PI/2),rim,x,y,z,0,angle)
  add(new T.SphereGeometry(.073,24,14).scale(1,1,.77),optical,x+s*.009,y,z+.024)
  add(new T.TorusGeometry(.042,.005,6,24),shell,x+s*.022,y,z+.067,0,angle)
  add(new T.SphereGeometry(.012,10,8),glint,x+s*.025-.018,y+.02,z+.076)
 }
}
