import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

// Metric props. Bake local transforms and tint into a single geometry per finish.
const enamel=new T.MeshStandardMaterial({vertexColors:true,roughness:.61})
const brushed=new T.MeshStandardMaterial({vertexColors:true,roughness:.33,metalness:.55})
const lit=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})
const oak=0xae6943, pale=0xf4d19a, cream=0xe5e0d0, grey=0x808a99, dark=0x212631, blue=0x3dc9f5, orange=0xff933e, red=0xcf3d2b
const V=T.Vector3,pi=Math.PI,up=new V(0,1,0),cube=new T.BoxGeometry(),pipe=new T.CylinderGeometry(1,1,1,12),globe=new T.SphereGeometry(1,12,8)
export function exhibit(g,n){
 const mats=new Map()
 function place(geo,col,x,y,z,a,b,d,mat=enamel,q){
  const rot=q?.isQuaternion?q:new T.Quaternion().setFromEuler(new T.Euler(...(q||[0,0,0])))
  const shape=(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(new T.Matrix4().compose(new V(x,y,z),rot,new V(a,b,d)))
  const color=new T.Color(col),tint=new Float32Array(shape.attributes.position.count*3)
  for(let i=0;i<tint.length;i+=3)color.toArray(tint,i)
  shape.setAttribute('color',new T.BufferAttribute(tint,3))
  if(!mats.has(mat))mats.set(mat,[])
  mats.get(mat).push(shape)
 }
 const box=(...args)=>place(cube,...args)
 const ball=(...args)=>place(globe,...args)
 const round=(col,x,y,z,a,b,d,r)=>place(new RoundedBoxGeometry(a,b,d,1,r),col,x,y,z,1,1,1)
 function rod(col,a,b,r,mat=brushed){
  const start=new V(...a),delta=new V(...b).sub(start),len=delta.length()
  start.addScaledVector(delta,.5)
  place(pipe,col,...start.toArray(),r,len,r,mat,new T.Quaternion().setFromUnitVectors(up,delta.normalize()))
 }
 const ring=(col,x,y,z,r,t,mat=brushed)=>place(new T.TorusGeometry(r,t,8,44),col,x,y,z,1,1,1,mat)
 function desk(x,z,w,h=.76,d=.68){
  box(oak,x,h-.035,z,w,.07,d)
  for(const dx of [-1,1])for(const dz of [-1,1])box(grey,x+dx*(w/2-.084),h/2,z+dz*(d/2-.077),.043,h,.043,brushed)
 }
 function laptop(x,y,z){
  box(grey,x,y+.014,z,.42,.028,.28,brushed)
  box(dark,x,y+.03,z-.026,.38,.008,.14)
  box(dark,x,y+.15,z-.13,.42,.27,.024)
  box(0x294663,x,y+.15,z-.117,.395,.241,.005,lit)
  for(let j=0;j<7;j++)box(j%2?blue:pale,x-.095,y+.23-j*.027,z-.112,.115+.05*Math.sin(j),.008,.003,lit)
 }
 function mic(x,y,z){
  rod(dark,[x,y,z],[x,y+.25,z],.017)
  rod(grey,[x,y+.25,z],[x-.16,y+.39,z-.18],.011)
  ball(dark,x-.16,y+.39,z-.18,.039,.044,.063)
 }
 function screen(x,y,z,w,h){
  box(dark,x,y,z,w+.1,h+.1,.085)
  box(0x163143,x,y,z+.045,w,h,.012,lit)
  for(let j=0;j<20;j++)box(j%3?blue:pale,x+(j-9.5)*w*.046,y,z+.055,w*.021,h*(.15+.52*Math.cos(j*.57)**2),.008,lit)
 }
 function lectern(x,z,y){
  box(dark,x,y+.52,z,.75,1.04,.5)
  for(let j=0;j<12;j++)box(oak,x-.33+.06*j,y+.54,z+.26,.042,.98,.046)
  box(cream,x,y+1.07,z,.9,.06,.6)
  mic(x+.31,y+1.1,z+.2)
  laptop(x-.07,y+1.1,z)
 }
 function tripod(x,z,h){
  for(let i=0;i<3;i++){
   let a=i*2*pi/3
   rod(dark,[x,h*.83,z],[x+.51*Math.sin(a),0,z+.51*Math.cos(a)],.026)
  }
  rod(grey,[x,h*.82,z],[x,h,z],.032)
 }
 if(n===2){
  // Trailhead, weathered log steps, wayfinding arms, backpack
  for(let j=0;j<8;j++){
   const y=(j+1)*.152,z=-2.36-j*.46
   box(0x796049,2,y*.5,z,1.7,y,.46)
   rod(oak,[1.12,y-.04,z+.22],[2.88,y-.04,z+.22],.065,enamel)
  }
  rod(oak,[0,0,-3.84],[0,2.72,-3.84],.095,enamel)
  for(const k of [-1,1]){
   const y=2.07+k*.21
   box(k===1?pale:oak,.2*k,y,-3.72,1.24,.28,.076)
   for(const j of [-1,1])box(dark,.62*k,y+.044*j,-3.674,.15,.042,.016,enamel,[0,0,-j*k*.68])
   ball(grey,0,y,-3.66,.033,.033,.017,brushed)
  }
  desk(0,-3.12,1.56,.52,.49)
  round(0xb34927,0,.9,-3.12,.46,.76,.32,.11)
  round(0x672e21,0,1.19,-3.075,.49,.19,.39,.062)
  round(0xca6838,0,.76,-2.94,.33,.33,.105,.051)
  for(const d of [-1,1]){
   box(dark,d*.14,.98,-2.867,.035,.4,.02)
   rod(cream,[d*.49,0,-2.82],[d*.32,1.46,-3.11],.012)
   rod(dark,[d*.335,1.31,-3.08],[d*.314,1.49,-3.115],.026)
  }
 }else if(n===5||n===19){
  box(dark,1.8,.21,-3.97,7,.42,3.9)
  box(n===5?blue:orange,1.8,.33,-2.013,7,.032,.018,lit)
  if(n===5){
   lectern(0,-3.24,.42)
   box(dark,0,2.05,-5.82,.09,3.3,.12)
   box(grey,0,3.61,-5.68,.055,.62,.23)
   for(let k=0;k<4;k++)ring(k%2?blue:cream,0,2.38,-5.6-k*.04,1.02+k*.19,.021,lit)
  }else{
   for(let x of [-.47,.71]){
    lectern(x,-3.41,.42)
    for(let j=-2;j<=2;j++)box(j%2?oak:pale,x+j*.18,2.02,-5.67,.105,3.2,.11)
   }
   tripod(2.86,-2.61,1.55)
   round(dark,2.86,1.66,-2.61,.28,.24,.39,.04)
   rod(grey,[2.86,1.66,-2.81],[2.86,1.66,-3.03],.105)
  }
 }else if(n===9){
  const truss=(a,b)=>{
   const u=new V(...a),v=new V(...b),count=Math.round(u.distanceTo(v)/.27)
   const pt=(i,j)=>u.clone().lerp(v,i/count).add(new V(a[0]===b[0]?.13*j:0,a[0]!==b[0]?.13*j:0,0)).toArray()
   for(let k of [-1,1])rod(grey,pt(0,k),pt(count,k),.035)
   for(let i=0;i<count;i++)rod(cream,pt(i,i%2?1:-1),pt(i+1,i%2?-1:1),.021)
  }
  for(let z of [-5.57,-2.95]){
   for(let x of [-.73,3.29])truss([x,0,z],[x,3.23,z])
   truss([-.86,3.23,z],[3.42,3.23,z])
   for(let x of [0,1.22,2.5]){
    rod(dark,[x,3.19,z],[x,2.9,z],.109)
    rod(pale,[x,2.9,z],[x,2.87,z],.09,lit)
   }
  }
  for(let x of [-.73,3.29])rod(grey,[x,3.23,-5.57],[x,3.23,-2.95],.052)
  box(cream,1.28,1.37,-5.52,3.74,2.74,.11)
  for(let x of [.34,2.22]){
   screen(x,1.88,-5.415,1.46,.88)
   box(cream,x,.52,-3.78,1.44,1.04,.61)
   laptop(x,1.04,-3.78)
  }
 }else if(n===12){
  desk(.71,-3.38,3.36,.96,.9)
  screen(0,1.92,-3.75,1.64,.96)
  box(grey,0,1.2,-3.75,.14,.48,.102)
  laptop(.94,.96,-3.34)
  for(let x of [-.48,.08]){
   for(let d of [-1,1]){
    ring(dark,x+d*.043,1.02,-3.14,.038,.006)
    rod(dark,[x+d*.08,1.046,-3.14],[x+d*.08,.97,-3.28],.01)
   }
   box(grey,x,1.04,-3.14,.035,.009,.014)
   box(dark,x,.976,-3.23,.215,.032,.231)
  }
  tripod(1.74,-2.41,1.53)
  ring(cream,1.74,1.88,-2.41,.355,.039,lit)
  box(dark,1.74,1.71,-2.41,.085,.41,.052)
 }else if(n===16||n===17){
  const y=1.87
  box(oak,.95,y,-5.32,4.2,1.58,.117)
  box(0x1e5244,.95,y,-5.25,4.1,1.46,.025)
  box(cream,.95,y-.76,-5.19,4.2,.045,.22)
  for(let x of [-.97,2.87])box(grey,x,.55,-5.32,.065,1.1,.065)
  for(let j=0;j<3;j++)box(j?cream:pale,-.27+j*.18,1.15,-5.14,.13,.03,.03)
  ring(cream,0,2.92,-5.31,.224,.026)
  rod(cream,[0,2.92,-5.31],[0,2.92,-5.36],.213)
  rod(dark,[0,2.92,-5.27],[.12,3.01,-5.27],.011)
  rod(dark,[0,2.92,-5.27],[0,2.82,-5.27],.013)
  box(grey,0,2.66,-5.32,.06,.21,.05)
  if(n===16)for(let j=0;j<2;j++)for(let x of [-.46,.46,1.38,2.3,3.22]){
   const z=-4.12+j*1.39
   desk(x,z,.69,.73,.5)
   desk(x,z+.54,.398,.45,.378)
   for(let d of [-1,1])rod(grey,[x+d*.15,.43,z+.69],[x+d*.15,.82,z+.73],.015)
   box(oak,x,.79,z+.73,.434,.19,.042)
   if(j===0)laptop(x,.73,z)
  }else{
   lectern(0,-3.63,0)
   screen(1.92,1.87,-5.13,1.8,1.03)
  }
 }else if(n===-22){
  // 12/15 本人「意味わからん観覧車」：使わない。ループはXR Kaigiのループ図を写真として出す
  // Three stations on an upright trade-fair wheel
  const z=-3.6
  for(const d of [-1,1]){
   rod(grey,[0,1.83,z-.13],[d*.68,0,z-.13],.066)
   ring(d===1?blue:pale,0,1.83,z+d*.14,.94,.032,lit)
  }
  rod(dark,[0,1.83,z-.2],[0,1.83,z+.2],.134)
  for(let i=0;i<3;i++){
   const x=.94*Math.sin(i*2*pi/3),y=1.83+.94*Math.cos(i*2*pi/3)
   rod(cream,[0,1.83,z],[x,y,z],.021)
   rod(grey,[x,y,z-.18],[x,y,z+.27],.033)
   box(oak,x,y-.082,z+.31,.61,.08,.43)
   if(i===0)laptop(x,y-.042,z+.31)
   if(i===1){
    round(cream,x,y+.08,z+.28,.42,.25,.26,.079)
    round(dark,x,y+.08,z+.405,.37,.18,.11,.052)
    for(let d of [-1,1])ball(blue,x+d*.098,y+.08,z+.454,.023,.023,.018,lit)
   }
   if(i===2){
    for(let d of [-1,1])rod(cream,[x+d*.24,y-.06,z+.24],[x+d*.24,y+.24,z+.24],.013)
    for(let j=-3;j<=3;j++)box(j%2?red:cream,x+j*.084,y+.26,z+.31,.084,.064,.4)
    box(cream,x,y+.02,z+.35,.44,.12,.24)
   }
  }
 }else if(n===23){
  desk(.82,-2.83,2.56)
  laptop(.5,.76,-2.83)
  for(let i=0;i<5;i++)box(i%2?cream:pale,-.18+i*.16,.764,-2.68,.131,.008,.128)
  for(let d of [-1,1]){
   box(grey,d*.83,1.09,-4.18,.054,2.18,.062)
   box(grey,d*.83,.049,-4.18,.073,.091,.84)
  }
  box(cream,0,1.91,-4.18,1.93,1.36,.108)
  for(let i=0;i<8;i++)box(grey,(i-3.5)*.24,1.91,-4.117,.008,1.12,.02)
  for(let j=0;j<=5;j++)box(grey,0,1.35+j*.224,-4.116,1.68,.008,.02)
  for(let i of [3,6,12,15,19,22,27])box(i%2?orange:blue,(i%7-3)*.24,1.462+Math.floor(i/7)*.224,-4.10,.18,.144,.01)
 }else if(n===25){
  // Grey shrine gate, modelled on the steps in icchy-torii.jpg
  for(let j=0;j<10;j++){
   const h=(j+1)*.116
   box(0x797876,0,h*.5,-2.51-j*.38,2.37,h,.38)
  }
  for(let d of [-1,1]){
   rod(0xa29f92,[d*.9,.44,-4.12],[d*.81,3.42,-4.12],.115,enamel)
   rod(0x6d6a61,[d*.9,.44,-4.12],[d*.89,.86,-4.12],.17,enamel)
   for(let i=0;i<6;i++)ball(i%2?0x4a652e:0x274532,d*1.5,.41+i*.167,-2.87-i*.6,.48,.62,.6)
  }
  box(0x99978e,0,2.76,-4.12,2.47,.164,.144)
  box(0xbbbab2,0,3.33,-4.12,2.57,.169,.25)
  box(0x88867d,0,3.48,-4.12,2.73,.14,.34)
  box(0xa39e89,0,3.04,-4.04,.32,.489,.086)
 }else if(n===27){
  box(dark,0,2.25,-3.42,2.72,1.59,.132)
  for(const d of [-1,1]){
   box(grey,d*1.288,.74,-3.42,.069,1.48,.068)
   box(dark,d*1.288,.039,-3.42,.103,.08,.92)
   box(pale,0,2.25+d*.763,-3.349,2.64,.012,.008,lit)
  }
 }
 for(const [material,geos] of mats){
  const o=new T.Mesh(mergeGeometries(geos),material)
  o.receiveShadow=o.castShadow=material!==lit
  g.add(o)
 }
}
