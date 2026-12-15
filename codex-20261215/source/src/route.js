import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
const pi=Math.PI,V=T.Vector3
// Coordinates of the camera's subject. The audience faces the stage; turning
// around reveals the demo tables on the opposite side of the same aisle.
export function station(n){
 const rear=n>=13&&n<=15
 const x=rear?(n===15?127:140):Math.max(0,n-2)*13
 const sig=({4:2.36,9:1.63,14:.74,22:1.14,26:2.08,29:1.53})[n]||1
 const pitch=({4:21,9:19,14:3,22:7,26:20,29:7})[n]||0
 return {x,z:rear?12:0,yaw:rear?180:0,sig,pitch}
}
// Keep the camera on a straight chord in world coordinates. Rotation around
// a distant subject would otherwise sweep the eye into the foreground props.
function offset(s){
 return new V(0,1.72,6).sub(s.o).multiplyScalar(s.sig)
  .applyAxisAngle(new V(1,0,0),-s.pitch).applyAxisAngle(new V(0,1,0),s.yaw)
}
export function connect(w,ids,bays){
 const edge=n=>ids[n-1]+'>'+ids[n]
 for(let n=1;n<=28;n++){
  // 12/15 本人「横に遷移するときに一回上に上がるのがキモすぎる」：横の移動は高さを変えずまっすぐ（以前は 7・18・21・28 で山なりに上がっていた）
  const lift=0
  const long=[4,9,25,26].includes(n)
  w.FX[edge(n)]={dur:n===12?2650:lift||long?2150:n===13?1650:1420,hop:0,linear:true,
   cam(s,e,W,tr){
    const a=tr.SA,b=tr.SB,u=Math.sin(pi*e)
    const eye=offset(a).add(a.p).lerp(offset(b).add(b.p),e)
    eye.y+=lift*u
    s.pitch+=lift*.069*u
    s.p.copy(eye).sub(offset(s))
   }}
 }
 // 12/15 本人「14ページのエルフ届きましたはいらない」：13から15へまっすぐ
 w.FX[ids[12]+'>'+ids[14]]={...w.FX[edge(14)],dur:1650}
 // Orbit about the lettering, keeping the title legible as the horizon rises.
 w.FX[edge(1)]={dur:2070,hop:0,linear:true,cam(s,e,W,tr){
   const u=Math.max(0,Math.min(1,(W.u-.19)/.81))
   const k=1-u*u*(3-2*u),angle=pi/18*k
   const pivot=new V(0,1.72,2.6)
   s.pitch=angle
   s.p.copy(tr.SB.p).add(pivot).sub(s.o)
    .sub(pivot.clone().sub(s.o).applyAxisAngle(new V(1,0,0),-angle))
   s.p.z+=.34*k
 }}
 // The embedded display contains live 3D, not a preview of the next slide.
 const charcoal=new T.MeshStandardMaterial({color:0x232c36,metalness:.38,roughness:.25})
 const brass=new T.MeshStandardMaterial({color:0xae7841,metalness:.58,roughness:.3})
 const paper=new T.MeshStandardMaterial({color:0xf1e7cf})
 const red=new T.MeshStandardMaterial({color:0xa73f25})
 function block(g,m,x,y,z,a,b,c){
  const q=new T.Mesh(new RoundedBoxGeometry(a,b,c,1,Math.min(.025,c*.3)),m)
  q.position.set(x,y,z);g.add(q);return q
 }
 function windowAt(n,out,x,y,z,a,b,kind){
  const h=out?n+1:n,g=bays[h],id=ids[h-1],target=ids[out?n-1:n]
  if(kind==='phone'||kind==='video'){
   block(g,charcoal,x,y,z-.062,a+.075,b+.13,.104)
   block(g,brass,x,y+b/2+.027,z,.13,.013,.01)
   const base=y-b/2-.067
   block(g,charcoal,x,base/2,z-.1,.055,base,.08)
   block(g,brass,x,.03,z-.11,.54,.06,.44)
   // Unmarked neighbours: a stack of programmes and a paper cup.
   if(h===3||h===18||h===21){
    block(g,charcoal,x,base-.055,z-.09,1.95,.1,.87)
    for(const d of [-.83,.83])block(g,brass,x+d,base/2,z-.09,.055,base,.61)
    for(let i=0;i<4;i++)block(g,i%2?paper:red,x+.58,base+.02+i*.044,z,.48,.042,.56).rotation.y=.09*i
    const cup=new T.Mesh(new T.CylinderGeometry(.086,.059,.235,24),paper)
    cup.position.set(x-.62,base+.117,z);g.add(cup)
   }
  }
  if(kind==='arch'){
   for(const d of [-1,1])block(g,brass,x+d*(a/2+.07),y,z-.1,.14,b,.24)
   block(g,charcoal,x,y+b/2+.15,z-.1,a+.42,.3,.26)
   for(let i=0;i<6;i++)block(g,i%2?brass:paper,x+(i-2.5)*.24,y+b/2+.15,z+.04,.18,.08,.02)
  }
  if(kind==='photo'){
   block(g,brass,x,y,z-.055,a+.09,b+.1,.1)
   block(g,paper,x,y,z-.007,a+.045,b+.055,.01)
   for(const d of [-1,1])block(g,charcoal,x+d*.215,.81,z-.05,.06,.14,.22)
  }
  const q=new T.Mesh(new T.PlaneGeometry(a,b),charcoal)
  q.position.set(x,y,z);g.add(q)
  if(!w.W)return
  // 12/15 本人：次のページを前のページの画面・レンズに映さない（入るほうの窓は黒いまま）
  const p=w.makePortal(q,id,target,{w:a,h:b,still:true,dark:!out})
  if(kind==='lens')p.mat.uniforms.lens.value=2
  w.FX[edge(n)]={type:'PORTAL',portal:p,out,dur:kind==='lens'?2550:2110,over:kind==='lens'?1.72:1.14}
 }
 windowAt(3,false,.34,1.75,-2.46,.67,1.24,'phone')
 // Dolly into the physical display and continue down the Tokyo skyline.
 if(w.W){
  const entry=s=>({p:s.p.clone().add(new V(0,2.7,7.0))})
  const move=w.FX[edge(3)]
  Object.assign(move,{dive:true,via:entry,dur:1610})
  move.portal.restVia=entry
 }
 // windowAt(6,true,-1.11,1.48,-2.96,1.05,.6,'video')  // 12/15 本人「モニターから飛び出る演出が多すぎる」「似た背景なのに画面に入る意味がない」：まっすぐ移る
 windowAt(8,false,1.58,1.76,-4.7,1.76,3.52,'arch')
 windowAt(11,false,0,1.94,-3.42,.9,1.31,'book')
 windowAt(15,false,.60,2.485,-3.02,.69,.55,'lens')
 // windowAt(17,true,.23,1.79,-2.3,.69,1.28,'phone')  // 12/15 本人「モニターから飛び出る演出が多すぎる」「似た背景なのに画面に入る意味がない」：まっすぐ移る
 // windowAt(19,false,.16,1.36,-1.8,.42,.72,'phone')  // 12/15 本人「モニターから飛び出る演出が多すぎる」「似た背景なのに画面に入る意味がない」：まっすぐ移る
 // windowAt(20,true,1.2,1.62,-2.82,1.05,.63,'video')  // 12/15 本人「モニターから飛び出る演出が多すぎる」「似た背景なのに画面に入る意味がない」：まっすぐ移る
 // windowAt(22,true,.5,.91,-2.93,.39,.237,'laptop')  // 12/15 本人「モニターから飛び出る演出が多すぎる」「似た背景なのに画面に入る意味がない」：まっすぐ移る
 windowAt(24,false,-.28,1.19,-3.43,.72,.64,'photo')
 windowAt(27,false,0,2.25,-3.33,2.60,1.47,'screen')
}
