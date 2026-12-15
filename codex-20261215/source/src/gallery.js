import {skyline} from './tokyo.js'
import {station,connect} from './route.js'
import {exhibit} from './exhibits.js'
import {product} from './products.js'
import {street} from './street.js'
import {finishes} from './finishes.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {rng} from './owkit.js'

// One uninterrupted waterfront walk. +Z is the clear camera aisle.
export function buildGallery(w,A){
 w.uiAll=w.personStay=true
 w.pageOf=id=>window.DECK.placeIds.indexOf(id)
 const rand=rng(1215), V=T.Vector3, pi=Math.PI
 const basic=color=>new T.MeshBasicMaterial({color}), surface=(color,metalness=.1,roughness=.5)=>new T.MeshStandardMaterial({color,metalness,roughness})
 const {stone,bronze,steel,ink,oak,chalk}=finishes()
 const amber=basic(0xffcc86), white=basic(0xfff4dd), blue=basic(0x72e2fc), vermilion=basic(0xf35928)
 const glass=new T.MeshPhongMaterial({color:0x255570,specular:0xffffff,shininess:35,transparent:true,opacity:.58})
 const plane=new T.PlaneGeometry(),cube=new T.BoxGeometry()
 const mesh=(g,geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q);return q}
 function box(g,m,x,y,z,a,b,c){const q=mesh(g,cube,m,x,y,z);q.scale.set(a,b,c);return q}
 function rod(g,m,a,b,r=.024){const v=new V(...a),d=new V(...b).sub(v);let q=mesh(g,new T.CylinderGeometry(r,r,d.length(),10),m,...v.addScaledVector(d,.5).toArray());q.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());return q}
 function hoop(g,m,x,y,z,r,t=.024){return mesh(g,new T.TorusGeometry(r,t,10,56),m,x,y,z)}
 // Bake static parts by finish within each bay to keep mobile draw calls down.
 function batch(g){
  const groups=new Map()
  for(const q of [...g.children]){
   if(!q.isMesh||q.material.transparent||(q.material.map&&!q.material.userData.batch)||q.geometry.attributes.color)continue
   q.updateMatrix();let b=groups.get(q.material)||[];groups.set(q.material,b)
   b.push((q.geometry.index?q.geometry.toNonIndexed():q.geometry.clone()).applyMatrix4(q.matrix));g.remove(q)
  }
  for(const [m,list] of groups)mesh(g,mergeGeometries(list),m,0,0,0)
 }
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=512
 const c=canvas.getContext('2d');c.fillStyle='#101c2e';c.fillRect(0,0,256,512)
 for(let j=0;j<18;j++)for(let k=0;k<6;k++){
  c.fillStyle=rand()<.32?(rand()<.55?'#fed898':'#9ebcd5'):'#203248'
  c.fillRect(3+k*42,j*28,36,17);c.fillStyle="#182130";c.fillRect(19+k*42,j*28,2,19);c.fillRect(2+k*42,j*28+14,39,3)
 }
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace
 const facades=[0x79859c,0xb3a29a,0x5e697b,0x839da8].map(color=>new T.MeshBasicMaterial({map:tex,color}))
 // 12/15 本人「14ページのエルフ届きましたはいらない」：会場はページ番号のまま29か所を建て、デッキの順番からは114を外す
 const ids=[0,...Array.from({length:28},(_,i)=>101+i)]
 const bays=[]
 const deck=w.place(0,0,0,0,{far:true})
 // polished basalt with linear inlays, reflection of the clerestory
 const floor=new T.PlaneGeometry(422,31).rotateX(-pi/2).translate(176,-.015,4)
 mesh(deck,floor,stone,0,0,0).receiveShadow=true
 for(let z of [-5,-4.88,1.35])box(deck,bronze,176,0,z,422,.012,.025)
 // Two ridgelines with eroded flanks above the bay
 for(let j=0;j<2;j++){
  const geo=new T.PlaneGeometry(530,46,450,36);let p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   let x=p.getX(i)+172,t=(p.getY(i)+23)/46,h=5+2*Math.sin(.12*x)+Math.sin(x*.32)
   for(let center of [2,290,312,355]) h+=(j?13:8)*Math.exp(-(((x-center)/(j?17:11))**2))
   p.setXYZ(i,x,-5+t*(h+rand()*1.6),-43-30*j-20*t+Math.cos(x*.64)*2+rand()*2)
  }
  geo.computeVertexNormals();mesh(deck,geo,surface(j?0x57647a:0x314450),0,0,0)
 }
 box(deck,surface(0x225470,.24,.21),170,-1.25,-35,480,.1,54)
 for(let n=1;n<=29;n++){
  const id=ids[n-1],{x,z,yaw,sig,pitch}=station(n),hall=n>=5&&n<=20,lab=n>=9&&n<=17
  const mood=n<=3||n>=25?'dusk':lab?'room':hall?'city':'night'
  A(id,new V(x,0,z),yaw,mood,{fog:.012,hz:-3.6,sig,pitch,ux:[10,13,14,15,28].includes(n)?-.69:undefined,sway:.2})
  if(n===1||n===14)continue
  const g=bays[n]=w.place(x,0,z,yaw,{r:47,only:w.places?undefined:ids.filter((id,j)=>Math.abs(j+1-n)<=(n>=13&&n<=15?2:1))})
  // glass curtain wall, cable railing and posts
  for(let k=-2;k<2;k++){
   let u=1.625+3.25*k
   box(g,steel,u,hall?3:.56,-7,.065,hall?6:1.12,.095)
   if(hall)box(g,bronze,u,3,-6.94,.024,6,.028)
  }
  for(let y of [.28,.56,.84,1.11])box(g,y>1?bronze:steel,0,y,-7,13,.027,.036)
  if(n>=4&&n<=20){
   box(g,ink,0,-3.5,-30,13,5,22)
   box(g,ink,0,-1.55,-15,13,1,9)
   for(let j=0;j<3;j++)box(g,steel,0,-1.12-j*.26,-18.9,13,.18,.24)
   for(let j=0;j<7;j++){
    let u=-6+j*2,h=4+rand()*6,z=-24-rand()*14
    box(g,facades[(j+n)%4],u,h*.5-5,z,1.4+rand(),h+6,2.1)
    box(g,ink,u,h-1.83,z,.85,.33,.9)
    box(g,vermilion,u,h-1.62,z,.07,.07,.07)
   }
  }
  if(hall&&![5,9,10,18,19].includes(n)){
   box(g,ink,0,5.85,-1,13,.25,13)
   for(let k=0;k<26;k++)box(g,lab?steel:oak,k*.5-6.25,5.6,-1,.1,.26,13)
   for(let z of [-5.8,-2,.8]){
    box(g,steel,0,5.29,z,13,.14,.16);box(g,white,0,5.2,z,12.8,.04,.1)
    for(let u=-6;u<=6;u+=2){
     let q=mesh(g,new T.CylinderGeometry(.115,.14,.32,16),ink,u,5,z);q.rotation.x=-.44
     mesh(g,new T.CylinderGeometry(.115,.115,.018,16),white,u,4.85,z+.073).rotation.x=-.44
    }
   }
   for(let k=0;k<24;k++)box(g,lab?chalk:oak,5+k*.12,2.7,-5.9,.07,5.4,.27)
   box(g,lab?blue:amber,4.91,2.7,-5.84,.032,5.4,.048)
  }
  const custom=[2,5,9,12,16,17,19,22,23,25,27].includes(n)
  if(n===12){
   // A lit demo island across the return aisle, visible mid-turn.
   for(let z of [2.1,9.9]){
    box(g,steel,19,2.42,z,.24,4.84,.24)
    box(g,blue,18.86,2.38,z,.04,4.68,.08)
   }
   box(g,ink,19,4.85,6,1.4,.34,8.3)
   box(g,white,18.28,4.82,6,.05,.075,8)
   for(let i=0;i<3;i++){
    const z=3.64+i*2.36
    box(g,oak,18.7,.52,z,1.8,1.04,2.18)
    box(g,ink,18.7,1.1,z,1.85,.12,2.22)
    box(g,steel,19.1,1.61,z,.08,.9,.08)
    box(g,ink,19.1,2.14,z,.1,1.03,1.8)
    for(let j=0;j<18;j++)box(g,i===1?amber:blue,19.03,2.14,z-.76+j*.09,.045,.1+.65*Math.sin(j*.74+i)**2,.046)
    box(g,chalk,18.22,1.18,z,.33,.04,.93)
   }
  }
  if(n===28){
   const m=basic(0xffffff)
   if(typeof Image!=='undefined'){
    m.map=new T.TextureLoader().load(new URL('../codex-20261215/loop-stage.jpg',document.baseURI).href)
    m.map.colorSpace=T.SRGBColorSpace
   }else m.color.setHex(0x17283e)
   box(g,steel,-1.5,1.8,-5.7,.15,3.6,.18)
   box(g,ink,-1.5,4.32,-5.7,2.94,1.715,.13)
   mesh(g,plane,m,-1.5,4.32,-5.62).scale.set(2.8,1.575,1)
  }
  if(custom){}else if(n===4){
   const city=w.place(x,0,z,0,{r:47,only:[id,ids[4]]})
   city.userData.tokyo=true
   skyline(city,box,rod,mesh,rng(333));batch(city)
  }else if([7,8,10,11,13,14,15,16,21,22,28].includes(n)){
   mesh(g,new T.CylinderGeometry(.9,1,1.1,48),ink,0,.55,-3.6)
   for(let y of [.12,1.08])mesh(g,new T.CylinderGeometry(.94,.94,.035,48),lab?blue:amber,0,y,-3.6)
   if(n===7||n===8){
    const profile=[[.46,0],[.46,.13],[.26,.2],[.09,.4],[.09,.7],[.36,.86],[.58,1.18],[.65,1.72],[.59,1.72],[.49,1.2],[0,.94]]
    mesh(g,new T.LatheGeometry(profile.map(a=>new T.Vector2(...a)),64),bronze,0,1.11,-3.6)
    for(let d of [-1,1])hoop(g,bronze,.61*d,2.39,-3.6,.34,.047)
    hoop(g,amber,0,2.83,-3.6,.63,.018).rotation.x=pi/2
    }else if([10,13,14,15,28].includes(n)){
    product(g,n)
   }else if(n===11){
    mesh(g,new RoundedBoxGeometry(1.12,1.54,.17,3,.07),ink,0,1.94,-3.55)
    box(g,chalk,0,1.94,-3.45,1,1.44,.02)
    box(g,steel,0,1.25,-3.55,.26,.3,.11)
   }else for(let j=0;j<3;j++)hoop(g,[blue,amber,white][j],0,2.19,-3.6,.84,.044).rotation.set(.3,j*.93,.4)
  }else if(hall){
   // auditorium seating with bent plywood backs
   for(let j=0;j<3;j++)for(let k=-2;k<10;k++){
    let u=.84*k,z=-5.7+j*.91
    box(g,ink,u,.42,z,.69,.14,.54);box(g,oak,u,.77,z-.29,.7,.62,.09).rotation.x=-.13
    box(g,steel,u,.2,z,.09,.4,.12)
   }
  }else if(n>=23&&n<=27){
   for(let j=-2;j<6;j++){
    let u=j*1.45,y=2.94-.03*(j-2)**2
    rod(g,ink,[u,y,-4],[u+1.45,2.94-.03*(j-1)**2,-4],.012)
    mesh(g,new T.SphereGeometry(.17,20,12),amber,u,y-.21,-4).scale.y=1.25
    box(g,ink,u,y,-4,.14,.12,.14)
   }
   for(let u of [-2.9,8.7])box(g,oak,u,1.6,-4,.09,3.2,.09)
   box(g,oak,2,.74,-4,6,.1,1.4)
   for(let u of [-.8,4.8])for(let z of [-4.5,-3.5])box(g,ink,u,.35,z,.1,.7,.1)
  }else{
   for(let j=0;j<3;j++){
    let u=j*4-1
    rod(g,steel,[u,0,-5],[u,3.3,-5],.036)
    rod(g,steel,[u,3.3,-5],[u+.65,3.3,-5],.04)
    box(g,amber,u+.46,3.24,-5,.44,.067,.11)
   }
  }
  if(n>=21&&n<=27)street(g,n)
  batch(g)
  if(custom)exhibit(g,n)
 }
 connect(w,ids,bays)
}
