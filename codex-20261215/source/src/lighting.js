import * as T from 'three'

// An analytic probe at eye height. Keep the incident radiance in linear
// half floats, including the clerestory and strip lights, until Three
// convolves the probe into a roughness-dependent PMREM on first use.
export function installProbe(world, renderer) {
  const ow = world.sets
  if (!ow?.dome || !ow.W || !renderer.extensions.has('EXT_color_buffer_float')) return
  const w = ow.low ? 128 : 256, h = w/2
  const pixels = new Uint16Array(w*h*4)
  const half = T.DataUtils.toHalfFloat
  for (let j=0; j<h; j++) {
    const el = ((j+.5)/h-.5)*Math.PI, y = Math.sin(el)
    for (let i=0; i<w; i++) {
      const az = ((i+.5)/w-.5)*Math.PI*2
      const x = Math.cos(az)*Math.cos(el), z = Math.sin(az)*Math.cos(el)
      let r,g,b
      if(y>0){
        // Sky through glazing and bounced light from the bronze wall fins.
        const sky = z<-.05 ? (.9-.55*y) : .14
        const strip = Math.abs(z/y-1.15)<.057 && y>.27 ? 9 : 0
        const softbox = x<-.79 && y>.1 && y<.52 && z>0 ? 3.7 : 0
        const fin = x>.71 && y<.55 && z>.02 ? .67 : 0
        r=.69*sky+strip+softbox+fin
        g=.89*sky+.82*strip+.94*softbox+.53*fin
        b=1.15*sky+.64*strip+softbox+.25*fin
      } else {
        // Approximate first diffuse bounce on basalt, L = rho * E / pi.
        const E = (1.52+2.2*Math.max(0,-z))/Math.PI
        const reflected = Math.abs(z/y+1.1)<.2 && y<-.32 ? .25 : 0
        r=.12*E+reflected;g=.16*E+reflected*.8;b=.21*E+reflected*.59
      }
      const p=(j*w+i)*4
      pixels[p]=half(r);pixels[p+1]=half(g);pixels[p+2]=half(b);pixels[p+3]=half(1)
    }
  }
  const env = new T.DataTexture(pixels,w,h,T.RGBAFormat,T.HalfFloatType)
  env.mapping=T.EquirectangularReflectionMapping
  env.colorSpace=T.LinearSRGBColorSpace
  env.magFilter=env.minFilter=T.LinearFilter
  env.needsUpdate=true
  world.scene.environment=env
  ow.probeScene=world.scene
  world.scene.environmentIntensity=.75
  // Compress just the gallery highlights. Leave screen text, movie frames,
  // QR codes and camera textures on the original display transfer function.
  const seen=new Set()
  ow.W.traverse(q=>{
    if(!q.isMesh || !q.material?.isMeshStandardMaterial)return
    q.receiveShadow=ow.shadows
    if (!q.geometry.boundingBox) q.geometry.computeBoundingBox()
    const size=q.geometry.boundingBox.getSize(new T.Vector3())
    q.castShadow=ow.shadows && size.x<24 && size.y<12
    const m=q.material
    if(seen.has(m))return
    seen.add(m)
    const prior=m.onBeforeCompile
    m.onBeforeCompile=function(shader,r){
      prior.call(this,shader,r)
      shader.fragmentShader=shader.fragmentShader.replace('#include <tonemapping_fragment>',`
        vec3 surplus=max(gl_FragColor.rgb-0.58,vec3(0.));
        gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(0.58))+0.42*surplus/(0.42+surplus);
      `)
    }
    m.needsUpdate=true
  })
}

// High cirrus and a lower broken cloud deck, projected on two horizontal
// layers. Use the same interpolated sky and horizon as the transition.
export const skyFragment = `
uniform vec3 top;
uniform vec3 hor;
uniform float star;
varying vec3 vP;
float hash2(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float n2(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),
             mix(hash2(i+vec2(0,1)),hash2(i+vec2(1)),f.x),f.y);
}
float fb(vec2 p){
  float a=.52,v=0.;
  for(int i=0;i<5;i++){
    v+=a*n2(p); p=mat2(1.61,1.22,-1.22,1.61)*p+11.7;
    a*=.49;
  }
  return v;
}
void main(){
  vec3 d=normalize(vP);
  float alt=max(0.,d.y);
  float day=1.-smoothstep(.18,.72,star);
  vec3 sky=mix(hor,top,1.-exp(-alt*4.2));
  vec3 sun=normalize(vec3(-.42,.245,-1.));
  float dist=length(d-sun);
  vec3 glow=mix(vec3(.21,.35,.68),vec3(1.,.65,.36),day);
  sky+=glow*(.38*exp(-dist*6.)+1.65*exp(-dist*37.)+1.-smoothstep(.013,.015,dist));
  if(alt>.014){
    vec2 uv=d.xz/(alt+.08);
    float cloud=fb(uv*vec2(1.4,2.7)+vec2(2.3,4.));
    float cirrus=n2(uv*vec2(1.6,10.)+cloud)*.16;
    float detail=smoothstep(.43,.76,cloud+cirrus);
    float rim=smoothstep(.49,.61,cloud)*(1.-smoothstep(.61,.69,cloud));
    vec3 silver=mix(hor*.7+top*.32,vec3(.96,.87,.74),day*.46);
    silver+=glow*rim*exp(-dist*2.5);
    sky=mix(sky,silver,detail*smoothstep(.014,.115,alt)*.72);
    vec2 p=d.xy*390.;
    float twinkle=smoothstep(.996,1.,hash2(floor(p)));
    sky+=vec3(star*twinkle*(1.-smoothstep(0.,.4,length(fract(p)-.5)))*(1.-detail));
  }
  gl_FragColor=vec4(sky/(1.+max(sky-vec3(.75),vec3(0.))),1.);
  #include <colorspace_fragment>
}
`
