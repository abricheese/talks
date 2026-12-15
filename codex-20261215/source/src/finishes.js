// Honed stone, compressed mineral bands, joint bevels and wood fibre. Material maps are
// periodic, deterministic and generated once. No image requests or canvas reads.
import * as T from 'three'

const clamp = t => Math.max(0,Math.min(t,1))
const smooth = t => t*t*(3-2*t)
function tileNoise(seed) {
  const a = new Float32Array(256*256)
  for(let i=0;i<a.length;i++) {
    seed = Math.imul(1664525, seed)+1013904223 >>> 0
    a[i] = seed/4294967296-.5
  }
  return (x,y,n,m=n)=>{
    x*=n; y*=m
    const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
    const left=i&(n-1),right=(i+1)&(n-1)
    const bottom=(j&(m-1))<<8,top=((j+1)&(m-1))<<8
    return (1-v)*((1-u)*a[bottom+left]+u*a[bottom+right])+v*((1-u)*a[top+left]+u*a[top+right])
  }
}
function makeTexture(buffer,size,srgb,repeatX=1,repeatY=1) {
  const texture = new T.DataTexture(new Uint8Array(buffer.buffer),size,size)
  texture.generateMipmaps=true
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.magFilter=T.LinearFilter
  texture.minFilter=T.LinearMipmapLinearFilter
  texture.repeat.set(repeatX,repeatY)
  texture.anisotropy=4
  if(srgb) texture.colorSpace=T.SRGBColorSpace
  texture.needsUpdate=true
  return texture
}
// Bake the footprint of every low object into a single ambient contact atlas.
// Traverse invisible bays too, in floor coordinates, so the occlusion is stable
// during culling and does not depend on how far the camera has travelled.
function bakeContacts(floor){
  const root=floor.parent?.parent
  if(!root || typeof document==='undefined')return null
  const width=4096,height=304
  const canvas=document.createElement('canvas')
  canvas.width=width;canvas.height=height
  const c=canvas.getContext('2d')
  if(!c || typeof c.filter!=='string')return null
  const m=new T.Matrix4(),inv=new T.Matrix4().copy(floor.matrixWorld).invert()
  const a=new T.Vector3(),b=new T.Vector3(),d=new T.Vector3()
  c.fillStyle='#fff';c.fillRect(0,0,width,height)
  c.fillStyle='#111';c.strokeStyle='#111';c.lineWidth=.95
  c.beginPath()
  root.traverse(q=>{
    if(!q.isMesh||q===floor||q.material?.transparent||q.isInstancedMesh)return
    const geo=q.geometry,pos=geo?.attributes?.position
    if(!pos)return
    q.updateWorldMatrix(true,false)
    m.multiplyMatrices(inv,q.matrixWorld)
    const index=geo.index?.array
    const count=index?index.length:pos.count
    for(let k=0;k<count;k+=3){
      a.fromBufferAttribute(pos,index?index[k]:k).applyMatrix4(m)
      if(a.y<-.025||a.y>.19||a.z< -11.5||a.z>19.5)continue
      b.fromBufferAttribute(pos,index?index[k+1]:k+1).applyMatrix4(m)
      d.fromBufferAttribute(pos,index?index[k+2]:k+2).applyMatrix4(m)
      if(b.y<-.025||d.y<-.025||b.y>.19||d.y>.19)continue
      if(a.distanceToSquared(b)>12||a.distanceToSquared(d)>12)continue
      c.moveTo((a.x+35)*width/422,(a.z+11.5)*height/31)
      c.lineTo((b.x+35)*width/422,(b.z+11.5)*height/31)
      c.lineTo((d.x+35)*width/422,(d.z+11.5)*height/31)
      c.closePath()
    }
  })
  c.fill();c.stroke()
  const baked=document.createElement('canvas')
  baked.width=width;baked.height=height
  const blur=baked.getContext('2d')
  blur.filter='blur(3px)';blur.drawImage(canvas,0,0)
  blur.filter='blur(.65px)';blur.globalAlpha=.53;blur.drawImage(canvas,0,0)
  const tex=new T.CanvasTexture(baked)
  tex.generateMipmaps=true
  return tex
}
function pavement() {
  const n=/Android|iPhone|iPad/i.test(globalThis.navigator?.userAgent || "") ? 128 : 256
  const stride=512/n,mask=n-1,noise=tileNoise(911)
  const albedo=new Uint8ClampedArray(4*n*n),roughness=new Uint8ClampedArray(4*n*n)
  const normals=new Uint8ClampedArray(4*n*n),height=new Float32Array(n*n)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const p=i+n*j,k=p*4,x=(i+.5)/n,y=(j+.5)/n
    const micro=noise(x,y,256),chips=noise(x,y,128)
    const grain=micro+.68*chips+.45*noise(x,y,64)
    const mineral=noise(x,y,8)+.49*noise(x,y,16)+.22*noise(x,y,32)
    const band=noise(x+.07*mineral,y+.031*mineral,4,64)
    const fleck=smooth(clamp((micro+.5*chips-.18)*7))
    // Staggered 81 x 41 cm sawn slabs with a narrow mortar bed.
    const col=i*stride,row=j*stride
    const u=((col+((row>>6)&1)*64)%128)+.5,v=(row%64)+.5
    const depth=Math.min(u,128-u,v,64-v)+micro*.7
    const joint=1-smooth(clamp((depth-.24)/1.65))
    const tone=noise(Math.floor((col+((row>>6)&1)*64)/128)/4,Math.floor(row/64)/8,4,8)
    const light=(95+tone*14+grain*21+mineral*6+band*8+fleck*13)*(1-.49*joint)
    albedo[k]=light*.99;albedo[k+1]=light;albedo[k+2]=light*1.018;albedo[k+3]=255
    roughness[k+1]=131+tone*8+21*grain+9*band+49*joint
    roughness[k+3]=255
    height[p]=grain*.023+band*.009-.105*joint
  }
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const k=(i+n*j)*4
    const dx=height[((i-1)&mask)+j*n]-height[((i+1)&mask)+j*n]
    const dy=height[i+((j-1)&mask)*n]-height[i+((j+1)&mask)*n]
    const scale=127/Math.sqrt(1+dx*dx+dy*dy)
    normals[k]=128+scale*dx;normals[k+1]=128+scale*dy
    normals[k+2]=128+scale;normals[k+3]=255
  }
  const map=(data,srgb=false)=>makeTexture(data,n,srgb,422/3.25,31/3.25)
  const stone=new T.MeshStandardMaterial({map:map(albedo,true),normalMap:map(normals),
    roughnessMap:map(roughness),roughness:1,metalness:0,envMapIntensity:.38})
  const fallback=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1)
  fallback.needsUpdate=true
  const contact={value:fallback}
  let baked=false
  stone.onBeforeRender=(r,s,c,g,floor)=>{
    if(baked)return
    baked=true
    contact.value=bakeContacts(floor)||fallback
  }
  // PMREM supplies the sky. Project the three local ceiling strips onto the satin
  // surface in gallery coordinates, so reflections track the eye on camera moves.
  stone.onBeforeCompile=s=>{
    s.uniforms.contactMap=contact
    s.vertexShader='varying vec3 localEye; varying vec3 localFloor;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      localFloor=position;
    `)
    s.fragmentShader='uniform sampler2D contactMap; varying vec3 localEye; varying vec3 localFloor;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 toFloor=localFloor-localEye;
      vec2 hit=localFloor.xz+toFloor.xz*(5.21/max(.12,-toFloor.y));
      float inHall=smoothstep(43.,47.,hit.x)*(1.-smoothstep(214.,220.,hit.x));
      inHall*=smoothstep(6.,8.,abs(hit.x-97.5))*smoothstep(5.,8.,abs(hit.x-162.5));
      float delta=min(abs(hit.y+5.8),min(abs(hit.y+2.),abs(hit.y-.8)));
      float blur=.29+2.6*roughnessFactor*roughnessFactor;
      float strip=exp(-delta*delta/(blur*blur))*.105/blur;
      float pool=exp(-.16*pow(abs(localFloor.z+3.4),2.));
      float side=cos((localFloor.x+6.5)*.483322);
      vec3 wash=vec3(.044,.026,.012)*pow(abs(side),18.)+vec3(.011,.017,.024);
      outgoingLight+=inHall*(vec3(1.,.89,.7)*strip*(1.-roughnessFactor)+pool*wash);
      vec4 contactSample=texture2D(contactMap,vec2((localFloor.x+35.)/422.,(19.5-localFloor.z)/31.));
      outgoingLight*=.35+.65*contactSample.r;
      #include <opaque_fragment>
    `)
  }
  return stone
}

function oakVeneer() {
  const n=128,noise=tileNoise(85)
  const albedo=new Uint8ClampedArray(4*n*n),roughness=new Uint8ClampedArray(4*n*n)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)/n,y=(j+.5)/n,k=4*(j*n+i)
    const u=x+noise(x,y,4,2)*.055
    const fibre=noise(u,y,128,4)*.5+noise(u,y,32,4)*.34
    const arc=Math.sin(2*Math.PI*(13*u+noise(u,y,8,2)))
    const ring=.5-Math.pow((arc+1)*.5,6)
    const value=1+fibre*.31+ring*.127+noise(x,y,64,32)*.06
    albedo[k]=162*value;albedo[k+1]=100*value;albedo[k+2]=60*value;albedo[k+3]=255
    roughness[k+1]=114-fibre*48;roughness[k+3]=255
  }
  const oak=new T.MeshStandardMaterial({map:makeTexture(albedo,n,true),roughnessMap:makeTexture(roughness,n,false)})
  oak.userData.batch=true
  return oak
}
let cached
export function finishes(){
  if(!cached) cached={stone:pavement(),oak:oakVeneer()}
  if(!cached.brush){
    const n=128,noise=tileNoise(7359),data=new Uint8ClampedArray(n*n*4)
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const p=4*(x+y*n)
      data[p+1]=218+noise(x/n,y/n,8,128)*44+noise(x/n,y/n,64,64)*13
      data[p+3]=255
    }
    cached.brush=makeTexture(data,n,false)
  }
  const metal=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness,roughnessMap:metalness>.5?cached.brush:null})
  return {stone:cached.stone,oak:cached.oak,bronze:metal(0xe1a669,.79,.34),steel:metal(0xa3aab3,.77,.41),
    ink:metal(0x263344,.24,.38),chalk:metal(0xf4e9d9,.015,.76)}
}
