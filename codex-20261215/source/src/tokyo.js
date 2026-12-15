import * as T from 'three'
// Night view from the waterfront. Heights on the lattice use a 333 m datum.
export function skyline(g,box,rod,mesh,rand){
 const unlit=color=>new T.MeshBasicMaterial({color})
 const iron=unlit(0xaf3919),light=unlit(0xff932e),hot=unlit(0xffdf9b),ivory=unlit(0xfff5e2),red=unlit(0xff2812),shade=unlit(0x451b1b),black=unlit(0x121824)
 const S=.0245,ang=.36,cs=Math.cos(ang),sn=Math.sin(ang)
 const at=(x,h,z)=>[1.38+S*(cs*x-sn*z),h*S-.02,-9.45+S*(sn*x+cs*z)]
 const width=h=>h<150?10.5+37*(1-h/150)**2.1:Math.max(2,10.5-(h-150)*.079)
 const band=h=>h<150||Math.floor((h-150)/21)%2?light:ivory
 const levels=[0,7,15,24,32,40,47,55,64,74,85,97,108,119,131,141,150,...Array.from({length:17},(_,i)=>157+i*7)]
 function beam(a,b,m,r){rod(g,m,at(...a),at(...b),r*S)}
 for(let i=0;i<levels.length-1;i++){
  let h=levels[i],j=levels[i+1],a=width(h),b=width(j),m=band(h)
  for(let k=0;k<4;k++){
   const side=(t,x,r)=>k===0?[x,t,r]:k===1?[r,t,-x]:k===2?[-x,t,-r]:[-r,t,x]
   const l=side(h,-a,a),r=side(h,a,a),u=side(j,-b,b),v=side(j,b,b)
   beam(l,u,k===2?iron:m,h<55?1.25:h<150?.92:.49)
   if(h<40){
    const edge=a*.64,top=b*.64
    for(let d of [-1,1]){
     beam(side(h,d*edge,a),side(j,d*top,b),iron,.8)
     beam(side(h,d*edge,a),side(j,d*b,b),hot,.44)
     beam(side(h,d*a,a),side(j,d*top,b),light,.43)
     beam(side(h,d*edge,a),side(h,d*a,a),hot,.38)
    }
   }else{
    beam(l,r,i%3?iron:hot,.36)
    beam(l,v,k===2?iron:m,.32);beam(r,u,k===1?hot:m,.32)
   }
   if(i===0)for(let j=0;j<20;j++){
    const arch=t=>side(16+24*Math.sin(t*Math.PI),25*Math.cos(t*Math.PI),width(16+24*Math.sin(t*Math.PI)))
    beam(arch(j/20),arch((j+1)/20),hot,.85)
   }
  }
 }
 function deck(y,w,h,m){
  const q=box(g,m,...at(0,y,0),w*S,h*S,w*S);q.rotation.y=-ang
 }
 deck(3,41,6,black);deck(6,43,.9,hot)
 deck(92,3,104,shade)
 for(const [h,r] of [[145,32],[250,16]]){
  deck(h-5,r+3,2,iron);deck(h,r,9,black)
  for(let j of [-4,-.5,4])deck(h+j,r+1,.85,hot)
  for(let k=0;k<4;k++)for(let j=-6;j<=6;j++){
   const a=j*r/13,b=r/2+.1
   const q=box(g,j%4?hot:light,...at(...[[a,h,b],[-a,h,-b],[b,h,a],[-b,h,a]][k]),(k<2?r/16:.3)*S,5*S,(k<2?.3:r/16)*S)
   q.rotation.y=-ang
  }
  deck(h+5,r+2,1.2,light)
 }
 for(let i=0;i<12;i++)deck(271+i*5.35,3.4-i*.23,5.38,i%2?ivory:red)
 for(let y of [150,255,333])mesh(g,new T.SphereGeometry(.038,10,8),red,...at(0,y,0))
 // Street grid, low roofs, mechanical penthouses, rooftop light strips.
 const walls=[0x20283a,0x272838,0x182135,0x343642,0x17182a].map(unlit)
 const lamps=[0xffcf81,0xfff0c2,0xa9d8ff,0xfa8549,0x666b84].map(unlit)
 box(g,black,3,-1.63,-32,72,1,44)
 for(let j=0;j<8;j++){
  let z=-12.7-2.6*j
  box(g,lamps[3],3,-1.09,z+1.31,60,.015,.028)
  for(let i=-9;i<14;i++){
   let x=i*2.25+.2,w=1+rand()*.99,d=1.2+rand()*.85,h=.45+rand()**2*(1.9+.73*j)
   const mat=walls[Math.floor(rand()*5)]
   box(g,mat,x,h/2-1.13,z,w,h,d)
   box(g,black,x,h-1.12,z,w+.045,.05,d+.045)
   box(g,mat,x-.12,h-1.02,z,w*.37,.21,d*.44)
   if(h>4.5)box(g,red,x,h-.9,z,.055,.055,.055)
   for(let k=0;k<h-.17;k+=.245){
    const m=lamps[Math.floor(rand()*5)]
    if(rand()<.64)box(g,m,x+w*(rand()-.5)*.32,k-.96,z+d*.5+.01,w*(.12+.55*rand()),.046,.014)
    if(rand()<.48)box(g,m,x-w*.5-.01,k-.96,z,.015,.048,d*.6)
   }
  }
 }
}
