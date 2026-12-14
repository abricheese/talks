import{A as z,B as G,K as q,P as W,Za as V,ab as Y,d as F,da as $,e as U,jb as j,k as B,nb as X,o as H,r as J,va as M,z as I}from"./chunk-L4A5ZPJD.js";function ye(e,n){let t=e.sets;if(!t?.dome||!t.W||!n.extensions.has("EXT_color_buffer_float"))return;let o=t.low?128:256,r=o/2,a=new Uint16Array(o*r*4),s=$.toHalfFloat;for(let i=0;i<r;i++){let d=((i+.5)/r-.5)*Math.PI,c=Math.sin(d);for(let g=0;g<o;g++){let v=((g+.5)/o-.5)*Math.PI*2,b=Math.cos(v)*Math.cos(d),S=Math.sin(v)*Math.cos(d),C,O,P;if(c>0){let x=S<-.05?.9-.55*c:.14,w=Math.abs(S/c-1.15)<.057&&c>.27?9:0,L=b<-.79&&c>.1&&c<.52&&S>0?3.7:0,R=b>.71&&c<.55&&S>.02?.67:0;C=.69*x+w+L+R,O=.89*x+.82*w+.94*L+.53*R,P=1.15*x+.64*w+L+.25*R}else{let x=(1.52+2.2*Math.max(0,-S))/Math.PI,w=Math.abs(S/c+1.1)<.2&&c<-.32?.25:0;C=.12*x+w,O=.16*x+w*.8,P=.21*x+w*.59}let E=(i*o+g)*4;a[E]=s(C),a[E+1]=s(O),a[E+2]=s(P),a[E+3]=s(1)}}let l=new M(a,o,r,z,I);l.mapping=B,l.colorSpace=q,l.magFilter=l.minFilter=J,l.needsUpdate=!0,e.scene.environment=l,t.probeScene=e.scene,e.scene.environmentIntensity=.75;let y=new Set;t.W.traverse(i=>{if(!i.isMesh||!i.material?.isMeshStandardMaterial)return;i.receiveShadow=t.shadows,i.geometry.boundingBox||i.geometry.computeBoundingBox();let d=i.geometry.boundingBox.getSize(new W);i.castShadow=t.shadows&&d.x<24&&d.y<12;let c=i.material;if(y.has(c))return;y.add(c);let g=c.onBeforeCompile;c.onBeforeCompile=function(v,b){g.call(this,v,b),v.fragmentShader=v.fragmentShader.replace("#include <tonemapping_fragment>",`
        vec3 surplus=max(gl_FragColor.rgb-0.58,vec3(0.));
        gl_FragColor.rgb=min(gl_FragColor.rgb,vec3(0.58))+0.42*surplus/(0.42+surplus);
      `)},c.needsUpdate=!0})}var xe=`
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
`;var m=(()=>{try{let e=new URLSearchParams(location.search).get("look");return e==="toon"||e==="clay"?e:"flat"}catch{return"flat"}})(),re=m!=="flat",ge=m==="clay"?.09:.06;var h=null;function ae(){if(h)return h;let e=new Uint8Array([105,175,255]);return h=new M(e,3,1,G),h.minFilter=h.magFilter=H,h.generateMipmaps=!1,h.needsUpdate=!0,h}function ve(e){return m==="toon"?new Y({...e,gradientMap:ae()}):new V({...e,roughness:.82,metalness:0})}function Se(e){let n=new j("#ffffff",m==="clay"?"#6a5a50":"#8a8aa0",m==="clay"?1.5:1.7),t=new X("#fff7ea",m==="clay"?2.6:2.3);t.position.set(-4,7,6),t.target.position.set(0,1,-3),t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let o=t.shadow.camera;return o.left=-9,o.right=9,o.top=7,o.bottom=-5,o.near=.5,o.far=30,t.shadow.bias=-6e-4,t.shadow.normalBias=.02,t.shadow.radius=m==="clay"?5:2,e.add(n,t,t.target),{hemi:n,sun:t}}function Te(e){re&&(e.shadowMap.enabled=!0,e.shadowMap.type=m==="clay"?U:F)}var u=typeof window<"u"&&window.DECK;if(u&&u.scenes){let e=u.scenes.findIndex(t=>t.id==="p02x"),n=u.scenes.findIndex(t=>t.id==="p02");if(e>=0&&n>=0&&e!==n+1){let t=u.sceneIdx||u.scenes.map((s,l)=>l),[o]=u.scenes.splice(e,1),[r]=t.splice(e,1),a=u.scenes.findIndex(s=>s.id==="p02")+1;u.scenes.splice(a,0,o),t.splice(a,0,r),u.sceneIdx=t}}var Me=new TextEncoder;var f=window.DECK;if(window.DECK_LOCAL&&window.DECK_LOCAL.photos)for(let e of f.scenes)window.DECK_LOCAL.photos[e.id]&&(e.photos=window.DECK_LOCAL.photos[e.id]);var se={\u5927:"big",\u4E2D:"mid",\u5C0F:"small"};for(let e of f.scenes){if(!e.screen||!e.screen.some(a=>/^【[大中小]】/.test(a)))continue;let n=[],t=[],o=[],r=null;for(let a of e.screen)a.split(/\s*→\s*(?=【[大中小]】)/).forEach((s,l)=>{let y=s.match(/^【([大中小])】\s*/),i=y?se[y[1]]:"mid",d=y?s.slice(y[0].length):s;if(d==="\uFF08\u898B\u51FA\u3057\uFF09"){r=i;return}n.push(d),t.push(i),o.push(l>0)});Object.assign(e,{screen:n,lv:t,sub:o,titleLv:r}),!r&&e.kind!=="cover"&&(e.hideTitle=!0),e.big=t.flatMap((a,s)=>a==="big"?[s]:[])}var Ne=(e,n)=>e.lv&&e.lv[n]||"mid",K=f.scenes,Ke=f.ns?"-"+f.ns:"",_e=K.length;var Fe=e=>e&&e.loop?e.loop==="all"?f.loopSteps.map(n=>n.id):e.loop.split("-"):[],Ue=new URLSearchParams(location.search),Be='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans CJK JP", "Noto Sans JP", "BIZ UDPGothic", Meiryo, sans-serif';function He(e,n){try{if(n===void 0)return localStorage.getItem(e);localStorage.setItem(e,n)}catch{}return null}function N(){return f.hashtags.map(e=>"#"+e).join(" ")}function ie(){let e=new URL("https://x.com/intent/post");return e.searchParams.set("text",f.postFull||N()+" "),e.toString()}function Je(e){let n=new URL("https://x.com/intent/post"),t=(e&&e.postText)??f.postText??"\u300C\u5730\u65B9\u3082\u4F01\u696D\u3082 -XR\u30B3\u30DF\u30E5\u30CB\u30C6\u30A3\u3092\u7D9A\u3051\u308B\u5DE5\u592B\u3068\u751F\u307E\u308C\u305F\u5909\u5316-\u300D\u306E\u30BB\u30C3\u30B7\u30E7\u30F3\u3092\u805E\u304D\u307E\u3059\uFF01";return n.searchParams.set("text",f.postFull&&!(e&&e.postText)?f.postFull:t?t+`
`+N():N()+" "),n.toString()}function Ie(){return f.qrTarget==="page"?f.publicUrl:ie()}var p={managed:!1,active:new Set,vids:new Map,texs:new Map},ce=e=>/\.(mp4|webm|mov)(\?|#|$)/i.test(e);function qe(e){if(e&&e.isVideoTexture&&e.image){let n=p.texs.get(e.image);n||p.texs.set(e.image,n=new Set),n.add(e)}return e}function We(e){let n=p.texs.get(e);if(n)for(let t of n)t.needsUpdate=!0}var $e=e=>!p.managed||p.active.has(e),Z=e=>{let n=e.play();n&&n.catch&&n.catch(()=>{})},Q=e=>{let n=K[e];return new Set((n&&n.photos||[]).map(t=>t.src).filter(t=>t&&ce(t)))};function Ve(e){p.managed=!0;for(let n of Q(e)){p.active.add(n);let t=p.vids.get(n);t&&(t.currentTime=0,Z(t))}}function Ye(e){p.managed=!0;let n=Q(e),t=p.active;p.active=n;for(let[o,r]of p.vids)n.has(o)?(!t.has(o)||r.paused)&&(t.has(o)||(r.currentTime=0),Z(r)):(r.pause(),r.currentTime!==0&&(r.currentTime=0))}typeof window<"u"&&(window.__vids=p);var k={z:2.6,half:1.25,top:2.9,bottom:1.8},_={x:-1.75,z:k.z-1},le={s:.7,dx:0},T=6,A=1.72,fe=38,pe=1.85,ue=.7,de=.4,D=16/9;function Xe(e){e>.2&&(D=e)}function he(e,n=D){let t=T-k.z,o=2*Math.atan((k.half+.3)/t/n),r=Math.min(100,Math.max(fe,o*180/Math.PI))*Math.PI/360,a=pe-Math.max(0,Math.min(.35,(1/n-.8)*.25)),s=Math.atan((a-A)/T),l=T-e;return{bottom:A+l*Math.tan(s-r),halfW:n*Math.tan(r)*l*Math.cos(r)/Math.cos(s-r)}}function me(e=0,n=D){let t=he(_.z,n).halfW;return Math.max(Math.max(_.x,-t+ue)+e+le.dx,-t+de)}function Ze(e=0,n=D){let t=(T-k.z)/(T-_.z),o=me(e,n)*t;return{cx:o,x1:o+.36,y1:A+(1.5-A)*t+.18}}function Qe(e){try{let n=e("xrk26-person3");if(n)return JSON.parse(n)||{};let t=JSON.parse(e("xrk26-person2")||"{}")||{},o={};return Number.isFinite(t.x)&&(o.dx=t.x),Number.isFinite(t.y)&&(o.y=t.y),Number.isFinite(t.h)&&(o.h=t.h),o}catch{return{}}}var ne=()=>{let e=globalThis.__SPARK;if(!e)throw new Error("3D\u30B9\u30AD\u30E3\u30F3\u306E\u90E8\u54C1\u306F\u307E\u3060\u8AAD\u3093\u3067\u3044\u307E\u305B\u3093");return e},ee=class{constructor(n){return new(ne()).SparkRenderer(n)}},te=class{constructor(n){return new(ne()).SplatMesh(n)}};export{ye as a,xe as b,m as c,re as d,ge as e,ve as f,Se as g,Te as h,f as i,Ne as j,K as k,Fe as l,Be as m,He as n,N as o,Je as p,Ie as q,p as r,qe as s,We as t,$e as u,Ve as v,Ye as w,k as x,_ as y,Xe as z,me as A,Ze as B,Qe as C,ee as D,te as E};
