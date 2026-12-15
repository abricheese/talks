// Enlarged gallery exhibits. Profiles from the speaker's AURA case and ELF-MN1 photos.
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const {Vector3:V}=T
const material=(color,metalness,roughness,extra)=>new T.MeshStandardMaterial({color,metalness,roughness,...extra})
const shell=material(0x91979f,.56,.29),rim=material(0x383d46,.6,.21),poly=material(0x20232a,.07,.4)
const optical=material(0x080e19,.28,.105),lens=new T.MeshPhysicalMaterial({color:0x101827,roughness:.11,metalness:.25,clearcoat:1,clearcoatRoughness:.054,transparent:true,opacity:.94,side:T.FrontSide})
const stand=material(0xaddaf4,.18,.14,{transparent:true,opacity:.46})
const edge=material(0xe2edff,.48,.23),glint=new T.MeshBasicMaterial({color:0xbad8ff})
// Finite strip lights over the showcase. Reflections track the eye and
// wrap on the curved optical surfaces, including in a stereo view.
lens.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>', `
  vec3 ray = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
  float line = ray.y + .21 * ray.x;
  float softbox = (1. - smoothstep(.10,.31,abs(line-.335))) *
                  (1. - smoothstep(.22,.42,abs(ray.x+.38)));
  float shaft = 1. - smoothstep(.012,.04,abs(line-.367));
  float windowBar = 1. - smoothstep(.006,.028,abs(ray.x-.26*ray.y-.39));
  outgoingLight += vec3(.65,.83,1.)*(softbox*(.092+.30*shaft)+.072*windowBar);
  outgoingLight += vec3(.025,.041,.077)*smoothstep(-.14,.47,ray.y);
  #include <opaque_fragment>
 `)
}
let screen
export function product(g,n){
 const elf=n===13||n===14
 const pose=new T.Matrix4().makeRotationY(({10:.58,13:.42,14:-.29,15:.05,28:.7})[n]||0)
 if(!elf)pose.scale(new T.Vector3(.78,.86,.78))
 pose.setPosition(0,1.10,-3.6)
 function add(geo,m,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  const mat=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)).setPosition(x,y,z)
  geo.applyMatrix4(mat.premultiply(pose))
  const obj=new T.Mesh(geo,m)
  obj.castShadow=!m.transparent&&!m.map
  obj.receiveShadow=true
  g.add(obj)
 }
 function box(m,w,h,d,r,...loc){add(new RoundedBoxGeometry(w,h,d,r<.02?1:2,r),m,...loc)}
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
  // Fine stepped rim where the cover glass seats in the aluminium.
  for (const s of [-1,1]){
   panel(new T.BoxGeometry(.009,149*k,.016),shell,s*37.85*k,77*k,.001)
   panel(new T.BoxGeometry(.012,1.55,.014),poly,s*.607,1.32,-.069)
   for(let j=0;j<13;j++)panel(new T.BoxGeometry(.005,.014,.043),optical,s*.611,.45+j*.032,-.058)
   box(edge,.009,.009,1.024,.003,s*.748,.074,0)
   box(rim,.175,.024,.16,.011,s*.56,.012,-.314)
   panel(new T.BoxGeometry(.006,135*k,.007),rim,s*34.32*k,72*k,.012)
  }
  // Narrow upper camera island with the two IR illuminators.
  panel(new RoundedBoxGeometry(1.005,.112,.014,1,.006),poly,0,146*k,.012)
  panel(new T.SphereGeometry(.009,12,8),glint,.466,146*k,.021)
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
 // Silver compute puck resting beside the plinth support (speaker's photo).
 // Build the broad corner radii in profile so the thin wall does not limit them.
 if(n===15||n===28){
  const outline=new T.Shape()
  outline.moveTo(-.18,-.54)
  outline.lineTo(.18,-.54);outline.quadraticCurveTo(.268,-.54,.268,-.452)
  outline.lineTo(.268,.452);outline.quadraticCurveTo(.268,.54,.18,.54)
  outline.lineTo(-.18,.54);outline.quadraticCurveTo(-.268,.54,-.268,.452)
  outline.lineTo(-.268,-.452);outline.quadraticCurveTo(-.268,-.54,-.18,-.54)
  const puck=(y,depth,bevel,m)=>add(new T.ExtrudeGeometry(outline,{depth,curveSegments:5,bevelSegments:2,bevelSize:bevel,bevelThickness:bevel}),m,-.806,y,0,-Math.PI/2)
  puck(.012,.089,.01,shell);puck(.103,.009,.005,rim);puck(.114,.006,.004,edge)
  box(optical,.071,.007,.021,.003,-.806,.125,-.475)
  box(poly,.106,.033,.017,.008,-.806,.056,.551)
  for(const side of [-1,1])for(let j=0;j<6;j++)
   box(rim,.012,.016,.013,.004,-.806+side*(.111+j*.022),.055,.551)
 }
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
 // Make a single optical shell with analytic normals. An extrusion's
 // triangulated cap would otherwise reflect the gallery as flat facets.
 function glassSurface(shape,s){
  const points=shape.getSpacedPoints(56).slice(0,-1)
  const pos=[],norm=[],uv=[],idx=[],steps=7,count=points.length
  for(let i=0;i<=steps;i++)for(const point of points){
   const r=i/steps,dx=(point.x-s*.736)*r,x=s*.736+dx,y=point.y*r
   pos.push(x,y,.022-.108*x*x+.072*(1-dx*dx/.35-y*y/.245))
   norm.push(...new V(.216*x+.144*dx/.35,.144*y/.245,1).normalize().toArray())
   uv.push(.5+dx*.8,.5+y*.88)
  }
  for(let i=1;i<=steps;i++)for(let j=0;j<count;j++){
   const a=(i-1)*count+j,b=(i-1)*count+(j+1)%count
   if(i>1)idx.push(a,b,a+count)
   idx.push(b,b+count,a+count)
  }
  if(s<0)idx.reverse()
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('normal',new T.Float32BufferAttribute(norm,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  return geo.setIndex(idx)
 }
 function bent(shape,depth,bevel){
  const geo=new T.ExtrudeGeometry(shape,{depth,bevelSegments:2,bevelThickness:bevel,bevelSize:bevel,curveSegments:13})
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   const x=p.getX(i),y=p.getY(i)
   p.setZ(i,p.getZ(i)-x*x*.108)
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
  add(glassSurface(pane,s),lens,0,H,Z+.019)
  // Rear optical assembly, pivot, vents, temples and curved earpieces.
  box(poly,1.13,.114,.186,.045,s*.746,H+.323,Z-.124,0,s*.15)
  box(poly,.184,.235,.287,.058,s*1.338,H+.302,Z-.33)
  box(rim,.178,.215,1.05,.062,s*1.342,H+.274,Z-.993,-.032)
  add(new T.CylinderGeometry(.078,.078,.245,16),shell,s*1.339,H+.295,Z-.429)
  add(new T.CylinderGeometry(.045,.045,.008,12),poly,s*1.339,H+.42,Z-.429)
  box(rim,.044,.008,.008,.002,s*1.339,H+.425,Z-.429)
  box(shell,.009,.012,.79,.004,s*1.431,H+.311,Z-1.001,-.032)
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
  add(new T.TorusGeometry(.088,.007,5,28),edge,x+s*.007,y,z+.027,0,angle)
  add(new T.TorusGeometry(.042,.005,6,24),shell,x+s*.022,y,z+.067,0,angle)
  add(new T.SphereGeometry(.012,10,8),glint,x+s*.025-.018,y+.02,z+.076)
 }
}
