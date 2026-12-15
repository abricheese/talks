import * as T from 'three'

// An analytic probe at eye height. Keep the incident radiance in linear
// half floats, including the clerestory and strip lights, until Three
// convolves the probe into a roughness-dependent PMREM on first use.
export function installProbe(world, renderer) {
  const ow = world.sets
  if (!ow?.dome || !ow.W) return
  // Preserve both distant shorelines without changing near clipping or
  // drawing the stage UI through the mountains.
  const prev=world.scene.onBeforeRender
  world.scene.onBeforeRender=function(r,scene,cam,...args){
    if(cam.isPerspectiveCamera && cam.far===80){
      cam.far=155
      cam.updateProjectionMatrix()
    }
    prev.call(this,r,scene,cam,...args)
  }
  ow.W.traverse(q=>{
    if(!q.isMesh || q.geometry.parameters?.width!==530 || q.geometry.parameters?.height!==46)return
    q.material=shore(ow.dome.material.uniforms)
  })
  if(!renderer.extensions.has('EXT_color_buffer_float'))return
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
        const strip = Math.abs(z/y-1.15)<.045 && y>.27 ? 11 : 0
        const softbox = x<-.79 && y>.1 && y<.52 && z>0 ? 3.7 : 0
        const fin = x>.71 && y<.55 && z>.02 ? .67 : 0
        // A narrow sunset lobe gives glass and anodised edges a warm rim.
        const rim = 26*Math.pow(Math.max(0,-.38*x+.20*y-.903*z),180)
        r=.67*sky+strip+softbox+fin+rim
        g=.89*sky+.82*strip+.94*softbox+.53*fin+.54*rim
        b=1.15*sky+.64*strip+softbox+.25*fin+.19*rim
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
const atmosphericNoise = `
uniform vec3 top;
uniform vec3 hor;
uniform float star;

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
vec3 shoulder(vec3 c){
  vec3 hi=max(c-.63,vec3(0.));
  return min(c,vec3(.63))+.37*hi/(.37+hi);
}
`

// Apply separate near and far aerial perspective in linear light. Distant
// hills should never converge to the exact orange of the horizon.
function shore(uniforms){
  return new T.ShaderMaterial({
    side:T.DoubleSide, uniforms, toneMapped:false,
    vertexShader:`varying vec3 p;
      varying vec3 N;
      void main(){
        p=position;
        N=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:atmosphericNoise+`
      varying vec3 p;
      varying vec3 N;
      void main(){
        float farHill=smoothstep(66.,71.,-p.z);
        float day=1.-smoothstep(.28,.81,star);
        float light=clamp(dot(normalize(N),normalize(vec3(-.7,.42,.35))),0.,1.);
        float ridge=fb(p.xy*vec2(.76,.22)+p.z*.074);
        float gravel=n2(p.xy*5.5);
        float detail=.58+.48*ridge+.11*gravel+.26*light;
        float mist=exp(-max(p.y,0.)*.29);
        vec3 rock=mix(vec3(.004,.009,.025),vec3(.041,.070,.103),day);
        vec3 haze=mix(vec3(.018,.027,.065),vec3(.17,.18,.235),day)+hor*.075;
        vec3 result=mix(rock*detail,haze,.055+.31*mist+.37*farHill);
        gl_FragColor=vec4(result,1.);
        #include <colorspace_fragment>
      }`
  })
}

export const skyFragment=atmosphericNoise+`
varying vec3 vP;
void main(){
  vec3 d=normalize(vP);
  float alt=max(0.,d.y);
  float day=1.-smoothstep(.25,.72,star);
  float dusk=smoothstep(.02,.24,star)*(1.-smoothstep(.28,.60,star));
  vec3 sun=normalize(vec3(-.38,mix(.49,.20,dusk),-1.));
  float dist=length(d-sun);
  vec3 zenith=mix(top,vec3(.037,.09,.192),dusk);
  vec3 edge=mix(hor,vec3(.93,.44,.20),dusk);
  vec3 sky=mix(zenith,edge,exp(-alt*5.7));
  sky+=vec3(.24,.09,.025)*dusk*exp(-abs(alt-.092)*13.);
  vec3 glow=mix(vec3(.9,.9,1.),vec3(1.,.62,.245),dusk);
  sky+=day*glow*(.82*exp(-dist*6.3)+1.75*exp(-dist*38.)+6.*(1.-smoothstep(.009,.011,dist)));
  if(alt>.008){
    vec2 uv=d.xz/(alt+.13);
    float wisp=n2(uv*vec2(2.,7.)+vec2(.75,1.5));
    vec2 ray=uv*vec2(1.8,4.6)+vec2(.47*wisp,.9*wisp);
    float density=fb(ray);
    float cirrus=n2(ray*vec2(2.5,4.6)+density*2.);
    float alpha=smoothstep(.41,.85,density+.095*cirrus);
    float rim=smoothstep(.45,.59,density)*(1.-smoothstep(.59,.77,density));
    float haze=1.-smoothstep(.08,.45,alt);
    vec3 cloud=mix(vec3(.014,.024,.058),vec3(.91,.935,.98),day);
    cloud=mix(cloud,mix(vec3(.198,.145,.168),vec3(.52,.30,.214),haze),dusk);
    cloud*=1.2-.63*density;
    cloud+=day*glow*rim*(.2+.68*exp(-dist*5.));
    sky=mix(sky,cloud,alpha*smoothstep(.008,.11,alt)*.88);
    vec2 p=d.xy*305.;
    float pointStar=smoothstep(.997,1.,hash2(floor(p)));
    sky+=vec3(star*pointStar*(1.-smoothstep(0.,.34,length(fract(p)-.5)))*(1.-alpha)*smoothstep(.11,.36,alt));
  }
  gl_FragColor=vec4(shoulder(sky),1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(hash2(gl_FragCoord.xy)-.5)/255.;
}
`
