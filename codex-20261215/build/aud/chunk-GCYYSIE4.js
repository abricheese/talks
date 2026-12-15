import{A as $,B as V,K as j,P as q,Za as Z,ab as Q,d as B,da as Y,e as U,h as H,ja as X,jb as ee,k as J,nb as te,o as I,r as G,va as E,z as W}from"./chunk-L4A5ZPJD.js";function Me(e,n){let t=e.sets;if(!t?.dome||!t.W)return;let o=e.scene.onBeforeRender;if(e.scene.onBeforeRender=function(a,h,s,...m){s.isPerspectiveCamera&&s.far===80&&(s.far=155,s.updateProjectionMatrix()),o.call(this,a,h,s,...m)},t.W.traverse(a=>{!a.isMesh||a.geometry.parameters?.width!==530||a.geometry.parameters?.height!==46||(a.material=le(t.dome.material.uniforms))}),!n.extensions.has("EXT_color_buffer_float"))return;let r=t.low?128:256,c=r/2,i=new Uint16Array(r*c*4),p=Y.toHalfFloat;for(let a=0;a<c;a++){let h=((a+.5)/c-.5)*Math.PI,s=Math.sin(h);for(let m=0;m<r;m++){let S=((m+.5)/r-.5)*Math.PI*2,b=Math.cos(S)*Math.cos(h),g=Math.sin(S)*Math.cos(h),P,N,O;if(s>0){let w=g<-.05?.9-.55*s:.14,v=Math.abs(g/s-1.15)<.045&&s>.27?11:0,R=b<-.79&&s>.1&&s<.52&&g>0?3.7:0,L=b>.71&&s<.55&&g>.02?.67:0,_=26*Math.pow(Math.max(0,-.38*b+.2*s-.903*g),180);P=.67*w+v+R+L+_,N=.89*w+.82*v+.94*R+.53*L+.54*_,O=1.15*w+.64*v+R+.25*L+.19*_}else{let w=(1.52+2.2*Math.max(0,-g))/Math.PI,v=Math.abs(g/s+1.1)<.2&&s<-.32?.25:0;P=.12*w+v,N=.16*w+v*.8,O=.21*w+v*.59}let k=(a*r+m)*4;i[k]=p(P),i[k+1]=p(N),i[k+2]=p(O),i[k+3]=p(1)}}let u=new E(i,r,c,$,W);u.mapping=J,u.colorSpace=j,u.magFilter=u.minFilter=G,u.needsUpdate=!0,e.scene.environment=u,t.probeScene=e.scene,e.scene.environmentIntensity=.75;let M=new Set;t.W.traverse(a=>{if(!a.isMesh||!a.material?.isMeshStandardMaterial)return;a.receiveShadow=t.shadows,a.geometry.boundingBox||a.geometry.computeBoundingBox();let h=a.geometry.boundingBox.getSize(new q);a.castShadow=t.shadows&&h.x<24&&h.y<12;let s=a.material;if(M.has(s))return;M.add(s);let m=s.onBeforeCompile;s.onBeforeCompile=function(S,b){m.call(this,S,b),S.fragmentShader=S.fragmentShader.replace("#include <tonemapping_fragment>",`
        vec3 surplus=max(gl_FragColor.rgb-0.58,vec3(0.));
        gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(0.58))+0.42*surplus/(0.42+surplus);
      `)},s.needsUpdate=!0})}var ne=`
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
`;function le(e){return new X({side:H,uniforms:e,toneMapped:!1,vertexShader:`varying vec3 p;
      varying vec3 N;
      void main(){
        p=position;
        N=normal;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:ne+`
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
      }`})}var be=ne+`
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
`;var x=(()=>{try{let e=new URLSearchParams(location.search).get("look");return e==="toon"||e==="clay"?e:"flat"}catch{return"flat"}})(),fe=x!=="flat",ke=x==="clay"?.09:.06;var y=null;function pe(){if(y)return y;let e=new Uint8Array([105,175,255]);return y=new E(e,3,1,V),y.minFilter=y.magFilter=I,y.generateMipmaps=!1,y.needsUpdate=!0,y}function Ee(e){return x==="toon"?new Q({...e,gradientMap:pe()}):new Z({...e,roughness:.82,metalness:0})}function Ae(e){let n=new ee("#ffffff",x==="clay"?"#6a5a50":"#8a8aa0",x==="clay"?1.5:1.7),t=new te("#fff7ea",x==="clay"?2.6:2.3);t.position.set(-4,7,6),t.target.position.set(0,1,-3),t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let o=t.shadow.camera;return o.left=-9,o.right=9,o.top=7,o.bottom=-5,o.near=.5,o.far=30,t.shadow.bias=-6e-4,t.shadow.normalBias=.02,t.shadow.radius=x==="clay"?5:2,e.add(n,t,t.target),{hemi:n,sun:t}}function Ce(e){fe&&(e.shadowMap.enabled=!0,e.shadowMap.type=x==="clay"?U:B)}var d=typeof window<"u"&&window.DECK;if(d&&d.scenes){let e=d.scenes.findIndex(t=>t.id==="p02x"),n=d.scenes.findIndex(t=>t.id==="p02");if(e>=0&&n>=0&&e!==n+1){let t=d.sceneIdx||d.scenes.map((i,p)=>p),[o]=d.scenes.splice(e,1),[r]=t.splice(e,1),c=d.scenes.findIndex(i=>i.id==="p02")+1;d.scenes.splice(c,0,o),t.splice(c,0,r),d.sceneIdx=t}}var Ne=new TextEncoder;var l=window.DECK;if(window.DECK_LOCAL&&window.DECK_LOCAL.photos)for(let e of l.scenes)window.DECK_LOCAL.photos[e.id]&&(e.photos=window.DECK_LOCAL.photos[e.id]);var ue={\u5927:"big",\u4E2D:"mid",\u5C0F:"small"};for(let e of l.scenes){if(!e.screen||!e.screen.some(c=>/^【[大中小]】/.test(c)))continue;let n=[],t=[],o=[],r=null;for(let c of e.screen)c.split(/\s*→\s*(?=【[大中小]】)/).forEach((i,p)=>{let u=i.match(/^【([大中小])】\s*/),M=u?ue[u[1]]:"mid",a=u?i.slice(u[0].length):i;if(a==="\uFF08\u898B\u51FA\u3057\uFF09"){r=M;return}n.push(a),t.push(M),o.push(p>0)});Object.assign(e,{screen:n,lv:t,sub:o,titleLv:r}),!r&&e.kind!=="cover"&&(e.hideTitle=!0),e.big=t.flatMap((c,i)=>c==="big"?[i]:[])}var Ue=(e,n)=>e.lv&&e.lv[n]||"mid",K=l.scenes,He=l.ns?"-"+l.ns:"",Je=K.length;var Ie=e=>e&&e.loop?e.loop==="all"?l.loopSteps.map(n=>n.id):e.loop.split("-"):[],Ge=new URLSearchParams(location.search),We='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans CJK JP", "Noto Sans JP", "BIZ UDPGothic", Meiryo, sans-serif';function $e(e,n){try{if(n===void 0)return localStorage.getItem(e);localStorage.setItem(e,n)}catch{}return null}function F(){return l.hashtags.map(e=>"#"+e).join(" ")}function de(){let e=new URL("https://x.com/intent/post");return e.searchParams.set("text",l.postFull||F()+" "),e.toString()}function Ve(e){let n=new URL("https://x.com/intent/post"),t=(e&&e.postText)??l.postText??"\u300C\u5730\u65B9\u3082\u4F01\u696D\u3082 -XR\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u3092\u7D9A\u3051\u308B\u5DE5\u592B\u3068\u751F\u307E\u308C\u305F\u5909\u5316-\u300D\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u805E\u304D\u307E\u3059\uFF01";return n.searchParams.set("text",l.postFull&&!(e&&e.postText)?l.postFull:t?t+`
`+F():F()+" "),n.toString()}function je(){return l.qrTarget==="page"?l.publicUrl:de()}var f={managed:!1,active:new Set,vids:new Map,texs:new Map},he=e=>/\.(mp4|webm|mov)(\?|#|$)/i.test(e);function Xe(e){if(e&&e.isVideoTexture&&e.image){let n=f.texs.get(e.image);n||f.texs.set(e.image,n=new Set),n.add(e)}return e}function Ze(e){let n=f.texs.get(e);if(n)for(let t of n)t.needsUpdate=!0}var Qe=e=>!f.managed||f.active.has(e),oe=e=>{let n=e.play();n&&n.catch&&n.catch(()=>{})},re=e=>{let n=K[e];return new Set((n&&n.photos||[]).map(t=>t.src).filter(t=>t&&he(t)))};function et(e){f.managed=!0;for(let n of re(e)){f.active.add(n);let t=f.vids.get(n);t&&(t.currentTime=0,oe(t))}}function tt(e){f.managed=!0;let n=re(e),t=f.active;f.active=n;for(let[o,r]of f.vids)n.has(o)?(!t.has(o)||r.paused)&&(t.has(o)||(r.currentTime=0),oe(r)):(r.pause(),r.currentTime!==0&&(r.currentTime=0))}typeof window<"u"&&(window.__vids=f);var A={z:2.6,half:1.25,top:2.9,bottom:1.8},z={x:-1.75,z:A.z-1},me={s:.7,dx:0},T=6,C=1.72,ye=38,xe=1.85,ge=.7,we=.4,D=16/9;function ot(e){e>.2&&(D=e)}function ve(e,n=D){let t=T-A.z,o=2*Math.atan((A.half+.3)/t/n),r=Math.min(100,Math.max(ye,o*180/Math.PI))*Math.PI/360,c=xe-Math.max(0,Math.min(.35,(1/n-.8)*.25)),i=Math.atan((c-C)/T),p=T-e;return{bottom:C+p*Math.tan(i-r),halfW:n*Math.tan(r)*p*Math.cos(r)/Math.cos(i-r)}}function Se(e=0,n=D){let t=ve(z.z,n).halfW;return Math.max(Math.max(z.x,-t+ge)+e+me.dx,-t+we)}function rt(e=0,n=D){let t=(T-A.z)/(T-z.z),o=Se(e,n)*t;return{cx:o,x1:o+.36,y1:C+(1.5-C)*t+.18}}function at(e){try{let n=e("xrk26-person3");if(n)return JSON.parse(n)||{};let t=JSON.parse(e("xrk26-person2")||"{}")||{},o={};return Number.isFinite(t.x)&&(o.dx=t.x),Number.isFinite(t.y)&&(o.y=t.y),Number.isFinite(t.h)&&(o.h=t.h),o}catch{return{}}}var ie=()=>{let e=globalThis.__SPARK;if(!e)throw new Error("3D\u30B9\u30AD\u30E3\u30F3\u306E\u90E8\u54C1\u306F\u307E\u3060\u8AAD\u3093\u3067\u3044\u307E\u305B\u3093");return e},ae=class{constructor(n){return new(ie()).SparkRenderer(n)}},se=class{constructor(n){return new(ie()).SplatMesh(n)}};export{Me as a,be as b,x as c,fe as d,ke as e,Ee as f,Ae as g,Ce as h,l as i,Ue as j,K as k,Ie as l,We as m,$e as n,F as o,Ve as p,je as q,f as r,Xe as s,Ze as t,Qe as u,et as v,tt as w,A as x,z as y,ot as z,Se as A,rt as B,at as C,ae as D,se as E};
