// Procedural aggregate, rain slicks, joint bevels and wood fibre. All maps are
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
    const wet=smooth(clamp(.37+2.8*(noise(x,y,4)+.62*mineral+.16*grain)))
    // Staggered 81 x 41 cm sawn slabs with a narrow mortar bed.
    const col=i*stride,row=j*stride
    const u=((col+((row>>6)&1)*64)%128)+.5,v=(row%64)+.5
    const depth=Math.min(u,128-u,v,64-v)+micro*.7
    const joint=1-smooth(clamp((depth-.24)/1.65))
    const tone=noise(Math.floor((col+((row>>6)&1)*64)/128)/4,Math.floor(row/64)/8,4,8)
    const light=(84+tone*19+grain*29+mineral*13)*(1-.25*wet)*(1-.67*joint)
    albedo[k]=light*.88;albedo[k+1]=light;albedo[k+2]=light*1.09;albedo[k+3]=255
    roughness[k+1]=145-101*wet+31*grain+71*joint
    roughness[k+3]=255
    height[p]=(grain*.055+mineral*.06)*(1-.77*wet)-.41*joint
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
    roughnessMap:map(roughness),roughness:1,metalness:.045,envMapIntensity:.69})
  // PMREM supplies the sky. Project the three local ceiling strips onto the wet
  // surface in gallery coordinates, so reflections track the eye on camera moves.
  stone.onBeforeCompile=s=>{
    s.vertexShader='varying vec3 localEye; varying vec3 localFloor;\n'+s.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      localEye=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
      localFloor=position;
    `)
    s.fragmentShader='varying vec3 localEye; varying vec3 localFloor;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 toFloor=localFloor-localEye;
      vec2 hit=localFloor.xz+toFloor.xz*(5.21/max(.12,-toFloor.y));
      float inHall=smoothstep(30.,35.,hit.x)*(1.-smoothstep(239.,242.,hit.x));
      float delta=min(abs(hit.y+5.8),min(abs(hit.y+2.),abs(hit.y-.8)));
      float blur=.24+4.8*roughnessFactor*roughnessFactor;
      float strip=exp(-delta*delta/(blur*blur))*.22/blur;
      float pool=exp(-.16*pow(abs(localFloor.z+3.4),2.));
      float side=cos((localFloor.x+6.5)*.483322);
      vec3 wash=vec3(.17,.087,.036)*pow(abs(side),18.)+vec3(.018,.041,.063);
      outgoingLight+=inHall*(vec3(1.,.89,.7)*strip*(1.-roughnessFactor)+pool*wash);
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
    const ring=Math.sin(2*Math.PI*(13*u+noise(u,y,8,2)))
    const value=1+fibre*.44+ring*.062+noise(x,y,64,32)*.072
    albedo[k]=175*value;albedo[k+1]=103*value;albedo[k+2]=66*value;albedo[k+3]=255
    roughness[k+1]=114-fibre*48;roughness[k+3]=255
  }
  const oak=new T.MeshStandardMaterial({map:makeTexture(albedo,n,true),roughnessMap:makeTexture(roughness,n,false)})
  oak.userData.batch=true
  return oak
}
let cached
export function finishes(){
  if(!cached) cached={stone:pavement(),oak:oakVeneer()}
  const metal=(color,metalness,roughness)=>new T.MeshStandardMaterial({color,metalness,roughness})
  return {...cached,bronze:metal(0xeab170,.76,.27),steel:metal(0x91a3af,.72,.34),
    ink:metal(0x263344,.24,.38),chalk:metal(0xf4e9d9,.015,.76)}
}
