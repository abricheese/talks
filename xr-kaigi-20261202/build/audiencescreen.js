(()=>{var Yp=Object.create;var nc=Object.defineProperty;var Kp=Object.getOwnPropertyDescriptor;var Zp=Object.getOwnPropertyNames;var Jp=Object.getPrototypeOf,$p=Object.prototype.hasOwnProperty;var Po=(i,e)=>()=>(i&&(e=i(i=0)),e);var jp=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Qp=(i,e)=>{for(var t in e)nc(i,t,{get:e[t],enumerable:!0})},em=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Zp(e))!$p.call(i,s)&&s!==t&&nc(i,s,{get:()=>e[s],enumerable:!(n=Kp(e,s))||n.enumerable});return i};var tm=(i,e,t)=>(t=i!=null?Yp(Jp(i)):{},em(e||!i||!i.__esModule?nc(t,"default",{value:i,enumerable:!0}):t,i));function Sn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function hh(i,e){return(i%e+e)%e}function nm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function im(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function sm(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function rm(i,e=1){return e-Math.abs(hh(i,e*2)-e)}function om(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function am(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function lm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function cm(i,e){return i+Math.random()*(e-i)}function hm(i){return i*(.5-Math.random())}function um(i){i!==void 0&&(Uu=i);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function fm(i){return i*Fs}function dm(i){return i*ts}function pm(i){return(i&i-1)===0&&i!==0}function mm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function gm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Cn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function dt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function uh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cd(){let i=zs("canvas");return i.style.display="block",i}function Gs(i){i in Fu||(Fu[i]=!0,console.warn(i))}function hd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function _m(){let i={enabled:!0,workingColorSpace:Ht,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pt&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Gs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ht]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:e,whitePoint:n,transfer:pt,toXYZ:Bu,fromXYZ:ku,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),i}function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function ac(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ki.fromArray(i,r);let a=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function vc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Pm(i,e,t,n,s,r,o,a){let l;if(e.side===$t?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===cn,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Go),i.getVertexPosition(l,Vo),i.getVertexPosition(c,Wo);let u=Pm(i,e,t,n,Go,Vo,Wo,Ju);if(u){let h=new D;li.getBarycoord(Ju,Go,Vo,Wo,h),s&&(u.uv=li.getInterpolatedAttribute(s,a,l,c,h,new pe)),r&&(u.uv1=li.getInterpolatedAttribute(r,a,l,c,h,new pe)),o&&(u.normal=li.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};li.getNormal(Go,Vo,Wo,f.normal),u.face=f,u.barycoord=h}return u}function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Wt(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Lm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}function jo(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(xa.fromBufferAttribute(a,s),_a.fromBufferAttribute(a,r),t.distanceSqToSegment(xa,_a,wc,cf)>n)return;wc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wc);if(!(c<e.near||c>e.far))return{distance:c,point:cf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function df(i,e,t,n,s,r,o){let a=kc.distanceSqToPoint(i);if(a<t){let l=new D;kc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function pf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Gm(i,e){let t=1-i;return t*t*e}function Vm(i,e){return 2*(1-i)*i*e}function Wm(i,e){return i*i*e}function Rr(i,e,t,n){return Gm(i,e)+Vm(i,t)+Wm(i,n)}function Xm(i,e){let t=1-i;return t*t*t*e}function qm(i,e){let t=1-i;return 3*t*t*i*e}function Ym(i,e){return 3*(1-i)*i*i*e}function Km(i,e){return i*i*i*e}function Cr(i,e,t,n,s){return Xm(i,e)+qm(i,t)+Ym(i,n)+Km(i,s)}function Zm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=dd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=e0(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Jr(r,o,t,a,l,c,0),o}function dd(i,e,t,n,s){let r;if(s===u0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=mf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=mf(o/n|0,i[o],i[o+1],r);return r&&Js(r,r.next)&&(jr(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Js(t,t.next)||wt(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Jr(i,e,t,n,s,r,o){if(!i)return;!o&&r&&r0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$m(i,n,s,r):Jm(i)){e.push(l.i,i.i,c.i),jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=jm(os(i),e),Jr(i,e,t,n,s,r,2)):o===2&&Qm(i,e,t,n,s,r):Jr(os(i),e,t,n,s,r,1);break}}}function Jm(i){let e=i.prev,t=i,n=i.next;if(wt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&wr(s,a,r,l,o,c,p.x,p.y)&&wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $m(i,e,t,n){let s=i.prev,r=i,o=i.next;if(wt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),g=zc(d,p,e,t,n),y=zc(x,m,e,t,n),v=i.prevZ,_=i.nextZ;for(;v&&v.z>=g&&_&&_.z<=y;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&wr(a,u,l,h,c,f,v.x,v.y)&&wt(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&wr(a,u,l,h,c,f,_.x,_.y)&&wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=g;){if(v.x>=d&&v.x<=x&&v.y>=p&&v.y<=m&&v!==s&&v!==o&&wr(a,u,l,h,c,f,v.x,v.y)&&wt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==s&&_!==o&&wr(a,u,l,h,c,f,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function jm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Js(n,s)&&md(n,t,t.next,s)&&$r(n,s)&&$r(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function Qm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&l0(o,a)){let l=gd(o,a);o=os(o,o.next),l=os(l,l.next),Jr(o,e,t,n,s,r,0),Jr(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function e0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=dd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(a0(c))}s.sort(t0);for(let r=0;r<s.length;r++)t=n0(s[r],t);return t}function t0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function n0(i,e){let t=i0(i,e);if(!t)return e;let n=gd(t,i);return os(n,n.next),os(t,t.next)}function i0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Js(i,t))return t;do{if(Js(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&pd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);$r(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&s0(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function s0(i,e){return wt(i.prev,i,e.prev)<0&&wt(e.next,i,i.next)<0}function r0(i,e,t,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,o0(s)}function o0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function a0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function pd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function wr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&pd(i,e,t,n,s,r,o,a)}function l0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!c0(i,e)&&($r(i,e)&&$r(e,i)&&h0(i,e)&&(wt(i.prev,i,e.prev)||wt(i,e.prev,e))||Js(i,e)&&wt(i.prev,i,i.next)>0&&wt(e.prev,e,e.next)>0)}function wt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Js(i,e){return i.x===e.x&&i.y===e.y}function md(i,e,t,n){let s=oa(wt(i,e,t)),r=oa(wt(i,e,n)),o=oa(wt(t,n,i)),a=oa(wt(t,n,e));return!!(s!==r&&o!==a||s===0&&ra(i,t,e)||r===0&&ra(i,n,e)||o===0&&ra(t,i,n)||a===0&&ra(t,e,n))}function ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function oa(i){return i>0?1:i<0?-1:0}function c0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&md(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $r(i,e){return wt(i.prev,i,i.next)<0?wt(i,e,i.next)>=0&&wt(i,i.prev,e)>=0:wt(i,e,i.prev)<0||wt(i,i.next,e)<0}function h0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gd(i,e){let t=Gc(i.i,i.x,i.y),n=Gc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mf(i,e,t,n){let s=Gc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function gf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function xf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function d0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function p0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}function aa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function m0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function g0(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _f(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function xd(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function x0(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qn;case"vector":case"vector2":case"vector3":case"vector4":return Kn;case"color":return no;case"quaternion":return Yn;case"bool":case"boolean":return _i;case"string":return yi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _0(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=x0(i.type);if(i.times===void 0){let t=[],n=[];xd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}function gh(i,e,t,n){let s=A0(n);switch(t){case sh:return i*e;case rr:return i*e/s.components*s.byteLength;case Za:return i*e/s.components*s.byteLength;case oh:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case rh:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case tl:return Math.max(i,16)*Math.max(e,8)/4;case ja:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case vl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(i){switch(i){case Nn:case eh:return{byteLength:1,components:1};case tr:case th:case nr:return{byteLength:2,components:1};case Ya:case Ka:return{byteLength:2,components:4};case zi:case qa:case En:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var Na,Sf,Zc,Ef,co,Ua,$n,cn,$t,St,Si,hi,gn,Jc,$c,bf,Fi,Tf,wf,Af,Rf,Cf,If,Pf,Lf,ca,ha,Df,Nf,Uf,Of,Ff,Bf,kf,Hf,zf,Oa,Fa,Ba,ji,ka,Ha,za,Ga,jc,Gf,Vf,Ei,Wf,Xf,qf,Yf,Kf,Zf,Jf,Nc,$f,Qc,fs,ds,Va,Wa,ho,Bi,kn,ks,Dt,Xa,ps,Zt,er,Dn,Nn,eh,th,tr,qa,zi,En,nr,Ya,Ka,ir,nh,ih,sh,rh,xn,Hs,sr,rr,Za,oh,Ja,$a,uo,fo,po,mo,ja,Qa,el,tl,nl,il,sl,rl,ol,al,ll,cl,hl,ul,fl,dl,pl,ml,gl,xl,_l,yl,vl,Ml,Sl,El,bl,Tl,Qi,es,la,Uc,Oc,Fc,jf,ah,go,or,Qf,ed,wl,td,bi,ht,Ht,Ir,pt,$i,Bc,nd,id,sd,lh,rd,od,ad,ld,ua,ch,In,Pr,ui,Gt,Uu,Fs,ts,Ti,pe,Lt,D,ic,Ou,Ze,sc,Fu,Bu,ku,st,Es,fa,ym,Vs,vm,oc,Nt,at,da,Gn,Lr,pa,hn,ni,wn,Lo,bs,Ts,ws,Pi,Li,Yi,_r,Do,No,Ki,Mm,yr,lc,Qt,ii,cc,Uo,Di,hc,Oo,uc,ns,qe,As,An,Sm,Em,Ni,Fo,an,Hu,zu,un,Dr,bm,Gu,Rs,si,Bo,vr,Tm,wm,Vu,Wu,Xu,qu,Am,Cs,fc,Et,Rn,ri,dc,oi,Is,Ps,Yu,pc,mc,gc,xc,_c,yc,li,ud,Ui,ko,we,Vt,Rm,Jt,tt,It,Ho,Cm,yt,Nr,Ur,Ye,Im,Mn,Mc,Ls,ln,Mr,Bt,ut,Ku,Zi,zo,Zu,Go,Vo,Wo,Sc,Xo,Ju,qo,Oe,Vn,fd,Dm,Nm,fn,Or,Oi,$u,ju,Pt,Ds,Ns,ma,Fr,ga,et,Um,Ws,Br,kr,Xs,Kt,qs,Qu,ef,tf,Om,nf,Ko,Ec,sf,bc,Hr,Ys,is,rf,Fm,zr,Wn,Us,of,Zo,af,Bm,Sr,Er,fi,Tc,km,Hm,Bn,Ji,zm,Jo,Ks,en,xa,_a,lf,br,$o,wc,cf,ss,hf,uf,dn,Gr,Pn,ff,kc,Qo,ea,Ln,pn,Vr,Wr,di,pi,ki,Xr,ta,na,Ac,ia,Xn,mn,Zs,ya,sa,Rc,Cc,Ic,va,qr,Ma,Yr,Sa,Kr,Ea,Zr,Hc,ba,rs,mi,Vc,Hn,Qr,f0,$s,js,gt,as,eo,ls,Hi,gi,tn,to,Ta,wa,xi,Aa,Ra,Ca,nn,_i,no,qn,Ia,Yn,yi,Kn,io,zn,Pa,_d,Zn,ai,Wc,Qs,Os,La,Jn,cs,hs,Pc,yf,vf,so,Xc,ro,Mf,Tr,Lc,qc,oo,us,Yc,vi,Mi,Dc,ao,Da,ph,y0,mh,v0,M0,S0,E0,b0,T0,w0,Kc,_t,By,lo,xh=Po(()=>{Na="180",Sf=0,Zc=1,Ef=2,co=1,Ua=2,$n=3,cn=0,$t=1,St=2,Si=0,hi=1,gn=2,Jc=3,$c=4,bf=5,Fi=100,Tf=101,wf=102,Af=103,Rf=104,Cf=200,If=201,Pf=202,Lf=203,ca=204,ha=205,Df=206,Nf=207,Uf=208,Of=209,Ff=210,Bf=211,kf=212,Hf=213,zf=214,Oa=0,Fa=1,Ba=2,ji=3,ka=4,Ha=5,za=6,Ga=7,jc=0,Gf=1,Vf=2,Ei=0,Wf=1,Xf=2,qf=3,Yf=4,Kf=5,Zf=6,Jf=7,Nc="attached",$f="detached",Qc=300,fs=301,ds=302,Va=303,Wa=304,ho=306,Bi=1e3,kn=1001,ks=1002,Dt=1003,Xa=1004,ps=1005,Zt=1006,er=1007,Dn=1008,Nn=1009,eh=1010,th=1011,tr=1012,qa=1013,zi=1014,En=1015,nr=1016,Ya=1017,Ka=1018,ir=1020,nh=35902,ih=35899,sh=1021,rh=1022,xn=1023,Hs=1026,sr=1027,rr=1028,Za=1029,oh=1030,Ja=1031,$a=1033,uo=33776,fo=33777,po=33778,mo=33779,ja=35840,Qa=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,rl=37808,ol=37809,al=37810,ll=37811,cl=37812,hl=37813,ul=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,yl=36492,vl=36494,Ml=36495,Sl=36283,El=36284,bl=36285,Tl=36286,Qi=2300,es=2301,la=2302,Uc=2400,Oc=2401,Fc=2402,jf=2500,ah=0,go=1,or=2,Qf=3200,ed=3201,wl=0,td=1,bi="",ht="srgb",Ht="srgb-linear",Ir="linear",pt="srgb",$i=7680,Bc=519,nd=512,id=513,sd=514,lh=515,rd=516,od=517,ad=518,ld=519,ua=35044,ch="300 es",In=2e3,Pr=2001,ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Uu=1234567,Fs=Math.PI/180,ts=180/Math.PI;Ti={DEG2RAD:Fs,RAD2DEG:ts,generateUUID:Sn,clamp:Qe,euclideanModulo:hh,mapLinear:nm,inverseLerp:im,lerp:Ar,damp:sm,pingpong:rm,smoothstep:om,smootherstep:am,randInt:lm,randFloat:cm,randFloatSpread:hm,seededRandom:um,degToRad:fm,radToDeg:dm,isPowerOfTwo:pm,ceilPowerOfTwo:mm,floorPowerOfTwo:gm,setQuaternionFromProperEuler:xm,normalize:dt,denormalize:Cn},pe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==p){let m=1-a,g=l*f+c*d+u*p+h*x,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,g*y);m=Math.sin(m*E)/T,a=Math.sin(a*E)/T}let _=a*y;if(l=l*m+f*_,c=c*m+d*_,u=u*m+p*_,h=h*m+x*_,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ic.copy(this).projectOnVector(e),this.sub(ic)}reflect(e){return this.sub(ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ic=new D,Ou=new Lt,Ze=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],v=s[4],_=s[7],T=s[2],E=s[5],R=s[8];return r[0]=o*x+a*y+l*T,r[3]=o*m+a*v+l*E,r[6]=o*g+a*_+l*R,r[1]=c*x+u*y+h*T,r[4]=c*m+u*v+h*E,r[7]=c*g+u*_+h*R,r[2]=f*x+d*y+p*T,r[5]=f*m+d*v+p*E,r[8]=f*g+d*_+p*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sc.makeScale(e,t)),this}rotate(e){return this.premultiply(sc.makeRotation(-e)),this}translate(e,t){return this.premultiply(sc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sc=new Ze;Fu={};Bu=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ku=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st=_m();fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Es===void 0&&(Es=zs("canvas")),Es.width=e.width,Es.height=e.height;let s=Es.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ym=0,Vs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(rc(s[o].image)):r.push(rc(s[o]))}else r=rc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};vm=0,oc=new D,Nt=class i extends ui{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=kn,s=kn,r=Zt,o=Dn,a=xn,l=Nn,c=i.DEFAULT_ANISOTROPY,u=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Sn(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oc).x}get height(){return this.source.getSize(oc).y}get depth(){return this.source.getSize(oc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case ks:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case ks:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nt.DEFAULT_IMAGE=null;Nt.DEFAULT_MAPPING=Qc;Nt.DEFAULT_ANISOTROPY=1;at=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(d+1)/2,T=(g+1)/2,E=(u+f)/4,R=(h+x)/4,b=(p+m)/4;return v>_&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=R/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=R/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},da=class extends ui{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Nt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends da{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Lr=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pa=class extends Nt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Lo.copy(n.boundingBox)),Lo.applyMatrix4(e.matrixWorld),this.union(Lo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_r),Do.subVectors(this.max,_r),bs.subVectors(e.a,_r),Ts.subVectors(e.b,_r),ws.subVectors(e.c,_r),Pi.subVectors(Ts,bs),Li.subVectors(ws,Ts),Yi.subVectors(bs,ws);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!ac(t,bs,Ts,ws,Do)||(t=[1,0,0,0,1,0,0,0,1],!ac(t,bs,Ts,ws,Do))?!1:(No.crossVectors(Pi,Li),t=[No.x,No.y,No.z],ac(t,bs,Ts,ws,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new D,new D,new D,new D,new D,new D,new D,new D],wn=new D,Lo=new hn,bs=new D,Ts=new D,ws=new D,Pi=new D,Li=new D,Yi=new D,_r=new D,Do=new D,No=new D,Ki=new D;Mm=new hn,yr=new D,lc=new D,Qt=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yr.subVectors(e,this.center);let t=yr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(yr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yr.copy(e.center).add(lc)),this.expandByPoint(yr.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ii=new D,cc=new D,Uo=new D,Di=new D,hc=new D,Oo=new D,uc=new D,ns=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cc.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(cc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uo),a=Di.dot(this.direction),l=-Di.dot(Uo),c=Di.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(cc).addScaledVector(Uo,f),d}intersectSphere(e,t){ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){hc.subVectors(t,e),Oo.subVectors(n,e),uc.crossVectors(hc,Oo);let o=this.direction.dot(uc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let l=a*this.direction.dot(Oo.crossVectors(Di,Oo));if(l<0)return null;let c=a*this.direction.dot(hc.cross(Di));if(c<0||l+c>o)return null;let u=-a*Di.dot(uc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qe=class i{constructor(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m)}set(e,t,n,s,r,o,a,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Em)}lookAt(e,t,n){let s=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Ni.crossVectors(n,an),Ni.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Ni.crossVectors(n,an)),Ni.normalize(),Fo.crossVectors(an,Ni),s[0]=Ni.x,s[4]=Fo.x,s[8]=an.x,s[1]=Ni.y,s[5]=Fo.y,s[9]=an.y,s[2]=Ni.z,s[6]=Fo.z,s[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],v=n[7],_=n[11],T=n[15],E=s[0],R=s[4],b=s[8],M=s[12],S=s[1],w=s[5],I=s[9],F=s[13],k=s[2],G=s[6],W=s[10],ie=s[14],J=s[3],ue=s[7],ge=s[11],ve=s[15];return r[0]=o*E+a*S+l*k+c*J,r[4]=o*R+a*w+l*G+c*ue,r[8]=o*b+a*I+l*W+c*ge,r[12]=o*M+a*F+l*ie+c*ve,r[1]=u*E+h*S+f*k+d*J,r[5]=u*R+h*w+f*G+d*ue,r[9]=u*b+h*I+f*W+d*ge,r[13]=u*M+h*F+f*ie+d*ve,r[2]=p*E+x*S+m*k+g*J,r[6]=p*R+x*w+m*G+g*ue,r[10]=p*b+x*I+m*W+g*ge,r[14]=p*M+x*F+m*ie+g*ve,r[3]=y*E+v*S+_*k+T*J,r[7]=y*R+v*w+_*G+T*ue,r[11]=y*b+v*I+_*W+T*ge,r[15]=y*M+v*F+_*ie+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15];return p*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+g*(-s*a*u-t*l*h+t*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=h*m*c-x*f*c+x*l*d-a*m*d-h*l*g+a*f*g,v=p*f*c-u*m*c-p*l*d+o*m*d+u*l*g-o*f*g,_=u*x*c-p*h*c+p*a*d-o*x*d-u*a*g+o*h*g,T=p*h*l-u*x*l-p*a*f+o*x*f+u*a*m-o*h*m,E=t*y+n*v+s*_+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=y*R,e[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*g-n*f*g)*R,e[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*g+n*l*g)*R,e[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*R,e[4]=v*R,e[5]=(u*m*r-p*f*r+p*s*d-t*m*d-u*s*g+t*f*g)*R,e[6]=(p*l*r-o*m*r-p*s*c+t*m*c+o*s*g-t*l*g)*R,e[7]=(o*f*r-u*l*r+u*s*c-t*f*c-o*s*d+t*l*d)*R,e[8]=_*R,e[9]=(p*h*r-u*x*r-p*n*d+t*x*d+u*n*g-t*h*g)*R,e[10]=(o*x*r-p*a*r+p*n*c-t*x*c-o*n*g+t*a*g)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*R,e[12]=T*R,e[13]=(u*x*s-p*h*s+p*n*f-t*x*f-u*n*m+t*h*m)*R,e[14]=(p*a*s-o*x*s-p*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,y=l*c,v=l*u,_=l*h,T=n.x,E=n.y,R=n.z;return s[0]=(1-(x+g))*T,s[1]=(d+_)*T,s[2]=(p-v)*T,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+v)*R,s[9]=(m-y)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),a=As.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],An.copy(this);let c=1/r,u=1/o,h=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=In,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===In)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Pr)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=In,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===In)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Pr)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new D,An=new qe,Sm=new D(0,0,0),Em=new D(1,1,1),Ni=new D,Fo=new D,an=new D,Hu=new qe,zu=new Lt,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";Dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bm=0,Gu=new D,Rs=new Lt,si=new qe,Bo=new D,vr=new D,Tm=new D,wm=new Lt,Vu=new D(1,0,0),Wu=new D(0,1,0),Xu=new D(0,0,1),qu={type:"added"},Am={type:"removed"},Cs={type:"childadded",child:null},fc={type:"childremoved",child:null},Et=class i extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new un,n=new Lt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new Ze}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(Vu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(vr,Bo,this.up):si.lookAt(Bo,vr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(si),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Am),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,wm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Et.DEFAULT_UP=new D(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Rn=new D,ri=new D,dc=new D,oi=new D,Is=new D,Ps=new D,Yu=new D,pc=new D,mc=new D,gc=new D,xc=new at,_c=new at,yc=new at,li=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),ri.subVectors(n,t),dc.subVectors(e,t);let o=Rn.dot(Rn),a=Rn.dot(ri),l=Rn.dot(dc),c=ri.dot(ri),u=ri.dot(dc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return xc.setScalar(0),_c.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(e,t),_c.fromBufferAttribute(e,n),yc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(xc,r.x),o.addScaledVector(_c,r.y),o.addScaledVector(yc,r.z),o}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),ri.subVectors(e,t),Rn.cross(ri).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Rn.cross(ri).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Is.subVectors(s,n),Ps.subVectors(r,n),pc.subVectors(e,n);let l=Is.dot(pc),c=Ps.dot(pc);if(l<=0&&c<=0)return t.copy(n);mc.subVectors(e,s);let u=Is.dot(mc),h=Ps.dot(mc);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Is,o);gc.subVectors(e,r);let d=Is.dot(gc),p=Ps.dot(gc);if(p>=0&&d<=p)return t.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Ps,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Yu.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector(Yu,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(n).addScaledVector(Is,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ko={h:0,s:0,l:0};we=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=hh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vc(o,r,e+1/3),this.g=vc(o,r,e),this.b=vc(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=ht){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=ud[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return st.workingToColorSpace(Vt.copy(this),e),Math.round(Qe(Vt.r*255,0,255))*65536+Math.round(Qe(Vt.g*255,0,255))*256+Math.round(Qe(Vt.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=ht){st.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ko);let n=Ar(Ui.h,ko.h,t),s=Ar(Ui.s,ko.s,t),r=Ar(Ui.l,ko.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new we;we.NAMES=ud;Rm=0,Jt=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=hi,this.side=cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ca,this.blendDst=ha,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new we(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ca&&(n.blendSrc=this.blendSrc),this.blendDst!==ha&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tt=class extends Jt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new we(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},It=new D,Ho=new pe,Cm=0,yt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=En,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ua&&(e.usage=this.usage),e}},Nr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ur=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ye=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Im=0,Mn=new qe,Mc=new Et,Ls=new D,ln=new hn,Mr=new hn,Bt=new D,ut=class i extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(uh(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Mc.lookAt(e),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(ln.min,Mr.min),ln.expandByPoint(Bt),Bt.addVectors(ln.max,Mr.max),ln.expandByPoint(Bt)):(ln.expandByPoint(Mr.min),ln.expandByPoint(Mr.max))}ln.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Ls.fromBufferAttribute(e,c),Bt.add(Ls)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<n.count;b++)a[b]=new D,l[b]=new D;let c=new D,u=new D,h=new D,f=new pe,d=new pe,p=new pe,x=new D,m=new D;function g(b,M,S){c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,b),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let w=1/(d.x*p.y-p.x*d.y);isFinite(w)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(w),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(w),a[b].add(x),a[M].add(x),a[S].add(x),l[b].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let b=0,M=y.length;b<M;++b){let S=y[b],w=S.start,I=S.count;for(let F=w,k=w+I;F<k;F+=3)g(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let v=new D,_=new D,T=new D,E=new D;function R(b){T.fromBufferAttribute(s,b),E.copy(T);let M=a[b];v.copy(M),v.sub(T.multiplyScalar(T.dot(M))).normalize(),_.crossVectors(E,M);let w=_.dot(l[b])<0?-1:1;o.setXYZW(b,v.x,v.y,v.z,w)}for(let b=0,M=y.length;b<M;++b){let S=y[b],w=S.start,I=S.count;for(let F=w,k=w+I;F<k;F+=3)R(e.getX(F+0)),R(e.getX(F+1)),R(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new yt(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ku=new qe,Zi=new ns,zo=new Qt,Zu=new D,Go=new D,Vo=new D,Wo=new D,Sc=new D,Xo=new D,Ju=new D,qo=new D,Oe=class extends Et{constructor(e=new ut,t=new tt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Sc.fromBufferAttribute(h,e),o?Xo.addScaledVector(Sc,u):Xo.addScaledVector(Sc.sub(t),u))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(zo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(zo,Zu)===null||Zi.origin.distanceToSquared(Zu)>(e.far-e.near)**2))&&(Ku.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Ku),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=v;_<T;_+=3){let E=a.getX(_),R=a.getX(_+1),b=a.getX(_+2);s=Yo(this,g,e,n,c,u,h,E,R,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=Yo(this,o,e,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,T=v;_<T;_+=3){let E=_,R=_+1,b=_+2;s=Yo(this,g,e,n,c,u,h,E,R,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,_=m+2;s=Yo(this,o,e,n,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};Vn=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function p(x,m,g,y,v,_,T,E,R,b,M){let S=_/R,w=T/b,I=_/2,F=T/2,k=E/2,G=R+1,W=b+1,ie=0,J=0,ue=new D;for(let ge=0;ge<W;ge++){let ve=ge*w-F;for(let Be=0;Be<G;Be++){let We=Be*S-I;ue[x]=We*y,ue[m]=ve*v,ue[g]=k,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[g]=E>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(Be/R),h.push(1-ge/b),ie+=1}}for(let ge=0;ge<b;ge++)for(let ve=0;ve<R;ve++){let Be=f+ve+G*ge,We=f+ve+G*(ge+1),je=f+(ve+1)+G*(ge+1),$=f+(ve+1)+G*ge;l.push(Be,We,$),l.push(We,je,$),J+=6}a.addGroup(d,J,M),d+=J,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};fd={clone:ms,merge:Wt},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends Jt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Or=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Oi=new D,$u=new pe,ju=new pe,Pt=class extends Or{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ts*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ts*2*Math.atan(Math.tan(Fs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Oi.x,Oi.y).multiplyScalar(-e/Oi.z)}getViewSize(e,t){return this.getViewBounds(e,$u,ju),t.subVectors(ju,$u)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ds=-90,Ns=1,ma=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Ds,Ns,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Ds,Ns,e,t);r.layers=this.layers,this.add(r);let o=new Pt(Ds,Ns,e,t);o.layers=this.layers,this.add(o);let a=new Pt(Ds,Ns,e,t);a.layers=this.layers,this.add(a);let l=new Pt(Ds,Ns,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Ds,Ns,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fr=class extends Nt{constructor(e=[],t=fs,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vn(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Si});r.uniforms.tEquirect.value=t;let o=new Oe(s,r),a=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Zt),new ma(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},et=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},Um={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Um)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Br=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new we(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},kr=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ua,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Sn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kt=new D,qs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=dt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=dt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=dt(t,this.array),n=dt(n,this.array),s=dt(s,this.array),r=dt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qu=new D,ef=new at,tf=new at,Om=new D,nf=new qe,Ko=new D,Ec=new Qt,sf=new qe,bc=new ns,Hr=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nc,this.bindMatrix=new qe,this.bindMatrixInverse=new qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(s),e.ray.intersectsSphere(Ec)!==!1&&(sf.copy(s).invert(),bc.copy(e.ray).applyMatrix4(sf),!(this.boundingBox!==null&&bc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$f?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ef.fromBufferAttribute(s.attributes.skinIndex,e),tf.fromBufferAttribute(s.attributes.skinWeight,e),Qu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=tf.getComponent(r);if(o!==0){let a=ef.getComponent(r);nf.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Om.copy(Qu).applyMatrix4(nf),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ys=class extends Et{constructor(){super(),this.isBone=!0,this.type="Bone"}},is=class extends Nt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Dt,u=Dt,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rf=new qe,Fm=new qe,zr=class i{constructor(e=[],t=[]){this.uuid=Sn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Fm;rf.multiplyMatrices(a,t[r]),rf.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new is(t,e,e,xn,En);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Ys),this.bones.push(o),this.boneInverses.push(new qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Wn=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new qe,of=new qe,Zo=[],af=new hn,Bm=new qe,Sr=new Oe,Er=new Qt,fi=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Bm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),af.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(af)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Er.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Er)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Er.copy(this.boundingSphere),Er.applyMatrix4(n),e.ray.intersectsSphere(Er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Us),of.multiplyMatrices(n,Us),Sr.matrixWorld=of,Sr.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new is(new Float32Array(s*this.count),s,this.count,rr,En));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tc=new D,km=new D,Hm=new Ze,Bn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(km.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hm.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new Qt,zm=new pe(.5,.5),Jo=new D,Ks=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],_=r[14],T=r[15];if(s[0].setComponents(c-o,d-u,g-p,T-y).normalize(),s[1].setComponents(c+o,d+u,g+p,T+y).normalize(),s[2].setComponents(c+a,d+h,g+x,T+v).normalize(),s[3].setComponents(c-a,d-h,g-x,T-v).normalize(),n)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,g-m,T-_).normalize();else if(s[4].setComponents(c-l,d-f,g-m,T-_).normalize(),t===In)s[5].setComponents(c+l,d+f,g+m,T+_).normalize();else if(t===Pr)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=zm.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},en=class extends Jt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new we(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},xa=new D,_a=new D,lf=new qe,br=new ns,$o=new Qt,wc=new D,cf=new D,ss=class extends Et{constructor(e=new ut,t=new en){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)xa.fromBufferAttribute(t,s-1),_a.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=xa.distanceTo(_a);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;lf.copy(s).invert(),br.copy(e.ray).applyMatrix4(lf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),v=jo(this,e,br,l,g,y,x);v&&t.push(v)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=jo(this,e,br,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=jo(this,e,br,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=jo(this,e,br,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};hf=new D,uf=new D,dn=class extends ss{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hf.fromBufferAttribute(t,s),uf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hf.distanceTo(uf);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Gr=class extends ss{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Pn=class extends Jt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new we(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ff=new qe,kc=new ns,Qo=new Qt,ea=new D,Ln=class extends Et{constructor(e=new ut,t=new Pn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,e.ray.intersectsSphere(Qo)===!1)return;ff.copy(s).invert(),kc.copy(e.ray).applyMatrix4(ff);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,x=d;p<x;p++){let m=c.getX(p);ea.fromBufferAttribute(h,m),df(ea,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let p=f,x=d;p<x;p++)ea.fromBufferAttribute(h,p),df(ea,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};pn=class extends Nt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Vr=class extends Nt{constructor(e,t,n=zi,s,r,o,a=Dt,l=Dt,c,u=Hs,h=1){if(u!==Hs&&u!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Wr=class extends Nt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,u=new pe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pi=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function y(){let _=new D,T=new D,E=0,R=(t-e)/n;for(let b=0;b<=r;b++){let M=[],S=b/r,w=S*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,k=F*l+a,G=Math.sin(k),W=Math.cos(k);T.x=w*G,T.y=-S*n+m,T.z=w*W,h.push(T.x,T.y,T.z),_.set(G,R,W).normalize(),f.push(_.x,_.y,_.z),d.push(F,1-S),M.push(p++)}x.push(M)}for(let b=0;b<s;b++)for(let M=0;M<r;M++){let S=x[M][b],w=x[M+1][b],I=x[M+1][b+1],F=x[M][b+1];(e>0||M!==0)&&(u.push(S,w,F),E+=3),(t>0||M!==r-1)&&(u.push(w,I,F),E+=3)}c.addGroup(g,E,0),g+=E}function v(_){let T=p,E=new pe,R=new D,b=0,M=_===!0?e:t,S=_===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),p++;let w=p;for(let I=0;I<=s;I++){let k=I/s*l+a,G=Math.cos(k),W=Math.sin(k);R.x=M*W,R.y=m*S,R.z=M*G,h.push(R.x,R.y,R.z),f.push(0,S,0),E.x=G*.5+.5,E.y=W*.5*S+.5,d.push(E.x,E.y),p++}for(let I=0;I<s;I++){let F=T+I,k=w+I;_===!0?u.push(k,k+1,F):u.push(k+1,k,F),b+=3}c.addGroup(g,b,_===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ki=class i extends pi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new D,_=new D,T=new D;for(let E=0;E<t.length;E+=3)d(t[E+0],v),d(t[E+1],_),d(t[E+2],T),l(v,_,T,y)}function l(y,v,_,T){let E=T+1,R=[];for(let b=0;b<=E;b++){R[b]=[];let M=y.clone().lerp(_,b/E),S=v.clone().lerp(_,b/E),w=E-b;for(let I=0;I<=w;I++)I===0&&b===E?R[b][I]=M:R[b][I]=M.clone().lerp(S,I/w)}for(let b=0;b<E;b++)for(let M=0;M<2*(E-b)-1;M++){let S=Math.floor(M/2);M%2===0?(f(R[b][S+1]),f(R[b+1][S]),f(R[b][S])):(f(R[b][S+1]),f(R[b+1][S+1]),f(R[b+1][S]))}}function c(y){let v=new D;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new D;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(_,1-T)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],T=o[y+4],E=Math.max(v,_,T),R=Math.min(v,_,T);E>.9&&R<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function p(){let y=new D,v=new D,_=new D,T=new D,E=new pe,R=new pe,b=new pe;for(let M=0,S=0;M<r.length;M+=9,S+=6){y.set(r[M+0],r[M+1],r[M+2]),v.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),E.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),b.set(o[S+4],o[S+5]),T.copy(y).add(v).add(_).divideScalar(3);let w=m(T);x(E,S+0,y,w),x(R,S+2,v,w),x(b,S+4,_,w)}}function x(y,v,_,T){T<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},ta=new D,na=new D,Ac=new D,ia=new li,Xn=class extends ut{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Fs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:x,b:m,c:g}=ia;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ia.getNormal(Ac),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,h[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let y=0;y<3;y++){let v=(y+1)%3,_=h[y],T=h[v],E=ia[u[y]],R=ia[u[v]],b=`${_}_${T}`,M=`${T}_${_}`;M in f&&f[M]?(Ac.dot(f[M].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(R.x,R.y,R.z)),f[M]=null):b in f||(f[b]={index0:c[y],index1:c[v],normal:Ac.clone()})}}for(let p in f)if(f[p]){let{index0:x,index1:m}=f[p];ta.fromBufferAttribute(a,x),na.fromBufferAttribute(a,m),d.push(ta.x,ta.y,ta.z),d.push(na.x,na.y,na.z)}this.setAttribute("position",new Ye(d,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new pe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new qe;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Qe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Qe(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Zs=class extends mn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new pe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends Zs{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};sa=new D,Rc=new dh,Cc=new dh,Ic=new dh,va=class extends mn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),c=sa);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Rc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,m),Cc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,m),Ic.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Cc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Ic.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Rc.calc(l),Cc.calc(l),Ic.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};qr=class extends mn{constructor(e=new pe,t=new pe,n=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends mn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Cr(e,s.x,r.x,o.x,a.x),Cr(e,s.y,r.y,o.y,a.y),Cr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yr=class extends mn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends mn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends mn{constructor(e=new pe,t=new pe,n=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new pe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(e,s.x,r.x,o.x),Rr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends mn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Rr(e,s.x,r.x,o.x),Rr(e,s.y,r.y,o.y),Rr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(pf(a,l.x,c.x,u.x,h.x),pf(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Hc=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:va,CubicBezierCurve:qr,CubicBezierCurve3:Ma,EllipseCurve:Zs,LineCurve:Yr,LineCurve3:Sa,QuadraticBezierCurve:Kr,QuadraticBezierCurve3:Ea,SplineCurve:Zr}),ba=class extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hc[s.type]().fromJSON(s))}return this}},rs=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Kr(this.currentPoint.clone(),new pe(e,t),new pe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new qr(this.currentPoint.clone(),new pe(e,t),new pe(n,s),new pe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Zs(e,t,n,s,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mi=class extends rs{constructor(e){super(e),this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new rs().fromJSON(s))}return this}};Vc=class{static triangulate(e,t,n=2){return Zm(e,t,n)}},Hn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];gf(e),xf(n,e);let o=e.length;t.forEach(gf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,xf(n,t[l]);let a=Vc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Qr=class i extends ut{constructor(e=new mi([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(s,3)),this.setAttribute("uv",new Ye(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:f0,v,_=!1,T,E,R,b;g&&(v=g.getSpacedPoints(u),_=!0,f=!1,T=g.computeFrenetFrames(u,!1),E=new D,R=new D,b=new D),f||(m=0,d=0,p=0,x=0);let M=a.extractPoints(c),S=M.shape,w=M.holes;if(!Hn.isClockWise(S)){S=S.reverse();for(let j=0,V=w.length;j<V;j++){let K=w[j];Hn.isClockWise(K)&&(w[j]=K.reverse())}}function F(j){let K=10000000000000001e-36,Z=j[0];for(let oe=1;oe<=j.length;oe++){let re=oe%j.length,ce=j[re],Ne=ce.x-Z.x,Ie=ce.y-Z.y,L=Ne*Ne+Ie*Ie,A=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Z.x),Math.abs(Z.y)),q=K*A*A;if(L<=q){j.splice(re,1),oe--;continue}Z=ce}}F(S),w.forEach(F);let k=w.length,G=S;for(let j=0;j<k;j++){let V=w[j];S=S.concat(V)}function W(j,V,K){return V||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(V,K)}let ie=S.length;function J(j,V,K){let Z,oe,re,ce=j.x-V.x,Ne=j.y-V.y,Ie=K.x-j.x,L=K.y-j.y,A=ce*ce+Ne*Ne,q=ce*L-Ne*Ie;if(Math.abs(q)>Number.EPSILON){let te=Math.sqrt(A),he=Math.sqrt(Ie*Ie+L*L),ne=V.x-Ne/te,Ue=V.y+ce/te,_e=K.x-L/he,Pe=K.y+Ie/he,Le=((_e-ne)*L-(Pe-Ue)*Ie)/(ce*L-Ne*Ie);Z=ne+ce*Le-j.x,oe=Ue+Ne*Le-j.y;let fe=Z*Z+oe*oe;if(fe<=2)return new pe(Z,oe);re=Math.sqrt(fe/2)}else{let te=!1;ce>Number.EPSILON?Ie>Number.EPSILON&&(te=!0):ce<-Number.EPSILON?Ie<-Number.EPSILON&&(te=!0):Math.sign(Ne)===Math.sign(L)&&(te=!0),te?(Z=-Ne,oe=ce,re=Math.sqrt(A)):(Z=ce,oe=Ne,re=Math.sqrt(A/2))}return new pe(Z/re,oe/re)}let ue=[];for(let j=0,V=G.length,K=V-1,Z=j+1;j<V;j++,K++,Z++)K===V&&(K=0),Z===V&&(Z=0),ue[j]=J(G[j],G[K],G[Z]);let ge=[],ve,Be=ue.concat();for(let j=0,V=k;j<V;j++){let K=w[j];ve=[];for(let Z=0,oe=K.length,re=oe-1,ce=Z+1;Z<oe;Z++,re++,ce++)re===oe&&(re=0),ce===oe&&(ce=0),ve[Z]=J(K[Z],K[re],K[ce]);ge.push(ve),Be=Be.concat(ve)}let We;if(m===0)We=Hn.triangulateShape(G,w);else{let j=[],V=[];for(let K=0;K<m;K++){let Z=K/m,oe=d*Math.cos(Z*Math.PI/2),re=p*Math.sin(Z*Math.PI/2)+x;for(let ce=0,Ne=G.length;ce<Ne;ce++){let Ie=W(G[ce],ue[ce],re);O(Ie.x,Ie.y,-oe),Z===0&&j.push(Ie)}for(let ce=0,Ne=k;ce<Ne;ce++){let Ie=w[ce];ve=ge[ce];let L=[];for(let A=0,q=Ie.length;A<q;A++){let te=W(Ie[A],ve[A],re);O(te.x,te.y,-oe),Z===0&&L.push(te)}Z===0&&V.push(L)}}We=Hn.triangulateShape(j,V)}let je=We.length,$=p+x;for(let j=0;j<ie;j++){let V=f?W(S[j],Be[j],$):S[j];_?(R.copy(T.normals[0]).multiplyScalar(V.x),E.copy(T.binormals[0]).multiplyScalar(V.y),b.copy(v[0]).add(R).add(E),O(b.x,b.y,b.z)):O(V.x,V.y,0)}for(let j=1;j<=u;j++)for(let V=0;V<ie;V++){let K=f?W(S[V],Be[V],$):S[V];_?(R.copy(T.normals[j]).multiplyScalar(K.x),E.copy(T.binormals[j]).multiplyScalar(K.y),b.copy(v[j]).add(R).add(E),O(b.x,b.y,b.z)):O(K.x,K.y,h/u*j)}for(let j=m-1;j>=0;j--){let V=j/m,K=d*Math.cos(V*Math.PI/2),Z=p*Math.sin(V*Math.PI/2)+x;for(let oe=0,re=G.length;oe<re;oe++){let ce=W(G[oe],ue[oe],Z);O(ce.x,ce.y,h+K)}for(let oe=0,re=w.length;oe<re;oe++){let ce=w[oe];ve=ge[oe];for(let Ne=0,Ie=ce.length;Ne<Ie;Ne++){let L=W(ce[Ne],ve[Ne],Z);_?O(L.x,L.y+v[u-1].y,v[u-1].x+K):O(L.x,L.y,h+K)}}}U(),N();function U(){let j=s.length/3;if(f){let V=0,K=ie*V;for(let Z=0;Z<je;Z++){let oe=We[Z];Y(oe[2]+K,oe[1]+K,oe[0]+K)}V=u+m*2,K=ie*V;for(let Z=0;Z<je;Z++){let oe=We[Z];Y(oe[0]+K,oe[1]+K,oe[2]+K)}}else{for(let V=0;V<je;V++){let K=We[V];Y(K[2],K[1],K[0])}for(let V=0;V<je;V++){let K=We[V];Y(K[0]+ie*u,K[1]+ie*u,K[2]+ie*u)}}n.addGroup(j,s.length/3-j,0)}function N(){let j=s.length/3,V=0;H(G,V),V+=G.length;for(let K=0,Z=w.length;K<Z;K++){let oe=w[K];H(oe,V),V+=oe.length}n.addGroup(j,s.length/3-j,1)}function H(j,V){let K=j.length;for(;--K>=0;){let Z=K,oe=K-1;oe<0&&(oe=j.length-1);for(let re=0,ce=u+m*2;re<ce;re++){let Ne=ie*re,Ie=ie*(re+1),L=V+Z+Ne,A=V+oe+Ne,q=V+oe+Ie,te=V+Z+Ie;ae(L,A,q,te)}}}function O(j,V,K){l.push(j),l.push(V),l.push(K)}function Y(j,V,K){se(j),se(V),se(K);let Z=s.length/3,oe=y.generateTopUV(n,s,Z-3,Z-2,Z-1);P(oe[0]),P(oe[1]),P(oe[2])}function ae(j,V,K,Z){se(j),se(V),se(Z),se(V),se(K),se(Z);let oe=s.length/3,re=y.generateSideWallUV(n,s,oe-6,oe-3,oe-2,oe-1);P(re[0]),P(re[1]),P(re[3]),P(re[1]),P(re[2]),P(re[3])}function se(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function P(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return d0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hc[s.type]().fromJSON(s)),new i(n,e.options)}},f0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],u=e[s*3+1];return[new pe(r,o),new pe(a,l),new pe(c,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new pe(o,1-l),new pe(c,1-h),new pe(f,1-p),new pe(x,1-g)]:[new pe(a,1-l),new pe(u,1-h),new pe(d,1-p),new pe(m,1-g)]}};$s=class i extends Xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},js=class i extends Xr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},gt=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<c;v++){let _=v*h-r;p.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,_=y+c*(g+1),T=y+1+c*(g+1),E=y+1+c*g;d.push(v,_,E),d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},as=class i extends ut{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/s,d=new D,p=new pe;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,v=y,_=y+n+1,T=y+n+2,E=y+1;a.push(v,_,E),a.push(_,T,E)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},eo=class i extends ut{constructor(e=new mi([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(r,3)),this.setAttribute("uv",new Ye(o,2));function c(u){let h=s.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Hn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Hn.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=Hn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],v=y[0]+h,_=y[1]+h,T=y[2]+h;n.push(v,_,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return p0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};ls=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,d=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],v=g/n,_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+v*a),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-v),y.push(c++)}u.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=u[g][y+1],_=u[g][y],T=u[g+1][y],E=u[g+1][y+1];(g!==0||o>0)&&d.push(v,_,E),(g!==n-1||l<Math.PI)&&d.push(_,T,E)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Hi=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],u=new D,h=new D,f=new D;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){let x=p/s*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(p/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){let x=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,y=(s+1)*d+p;o.push(x,m,y),o.push(m,g,y)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},gi=class extends Jt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new we(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tn=class extends gi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new we(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new we(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new we(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},to=class extends Jt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new we(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new we(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ta=class extends Jt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends Jt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Aa=class extends xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Oc:r=e,a=2*t-n;break;case Fc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:o=e,l=2*n-t;break;case Fc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+y*o[c+T]+v*o[l+T]+_*o[h+T];return r}},Ra=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Ca=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qi:t=this.InterpolantFactoryMethodDiscrete;break;case es:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qi;case this.InterpolantFactoryMethodLinear:return es;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&m0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.ValueTypeName="";nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=es;_i=class extends nn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="bool";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Qi;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;no=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};no.prototype.ValueTypeName="color";qn=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};qn.prototype.ValueTypeName="number";Ia=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let u=c+a;c!==u;c+=4)Lt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yn=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Yn.prototype.ValueTypeName="quaternion";Yn.prototype.InterpolantFactoryMethodSmooth=void 0;yi=class extends nn{constructor(e,t,n){super(e,t,n)}};yi.prototype.ValueTypeName="string";yi.prototype.ValueBufferType=Array;yi.prototype.DefaultInterpolation=Qi;yi.prototype.InterpolantFactoryMethodLinear=void 0;yi.prototype.InterpolantFactoryMethodSmooth=void 0;Kn=class extends nn{constructor(e,t,n,s){super(e,t,n,s)}};Kn.prototype.ValueTypeName="vector";io=class{constructor(e="",t=-1,n=[],s=jf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Sn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_0(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(nn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=g0(l);l=_f(l,1,u),c=_f(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new qn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,p,x){if(d.length!==0){let m=[],g=[];xd(d,m,g,p),m.length!==0&&x.push(new h(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let x=0;x<f[p].morphTargets.length;x++)d[f[p].morphTargets[x]]=-1;for(let x in d){let m=[],g=[];for(let y=0;y!==f[p].morphTargets.length;++y){let v=f[p];m.push(v.time),g.push(v.morphTarget===x?1:0)}s.push(new qn(".morphTargetInfluence["+x+"]",m,g))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Kn,d+".position",f,"pos",s),n(Yn,d+".quaternion",f,"rot",s),n(Kn,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};zn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Pa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},_d=new Pa,Zn=class{constructor(e){this.manager=e!==void 0?e:_d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Zn.DEFAULT_MATERIAL_NAME="__DEFAULT";ai={},Wc=class extends Error{constructor(e,t){super(e),this.response=t}},Qs=class extends Zn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ai[e]!==void 0){ai[e].push({onLoad:t,onProgress:n,onError:s});return}ai[e]=[],ai[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=ai[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0,x=0,m=new ReadableStream({start(g){y();function y(){h.read().then(({done:v,value:_})=>{if(v)g.close();else{x+=_.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:d});for(let E=0,R=u.length;E<R;E++){let b=u[E];b.onProgress&&b.onProgress(T)}g.enqueue(_),y()}},v=>{g.error(v)})}}});return new Response(m)}else throw new Wc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{zn.add(`file:${e}`,c);let u=ai[e];delete ai[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=ai[e];if(u===void 0)throw this.manager.itemError(e),c;delete ai[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Os=new WeakMap,La=class extends Zn{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Os.get(o);h===void 0&&(h=[],Os.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=zs("img");function l(){u(),t&&t(this);let h=Os.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Os.delete(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),zn.remove(`image:${e}`);let f=Os.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}},Jn=class extends Zn{constructor(e){super(e)}load(e,t,n,s){let r=new Nt,o=new La(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},cs=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new we(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},hs=class extends cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new we(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pc=new qe,yf=new D,vf=new D,so=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yf.setFromMatrixPosition(e.matrixWorld),t.position.copy(yf),vf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vf),t.updateMatrixWorld(),Pc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xc=class extends so{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ts*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ro=class extends cs{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mf=new qe,Tr=new D,Lc=new D,qc=class extends so{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Tr),Lc.copy(n.position),Lc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lc),n.updateMatrixWorld(),s.makeTranslation(-Tr.x,-Tr.y,-Tr.z),Mf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mf,n.coordinateSystem,n.reversedDepth)}},oo=class extends cs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends Or{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yc=class extends so{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vi=class extends cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Dc=new WeakMap,ao=class extends Zn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Dc.has(o)===!0)s&&s(Dc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return zn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Dc.set(l,c),zn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});zn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Da=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ph="\\[\\]\\.:\\/",y0=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",v0="[^"+ph.replace("\\.","")+"]",M0=/((?:WC+[\/:])*)/.source.replace("WC",mh),S0=/(WCOD+)?/.source.replace("WCOD",v0),E0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),b0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),T0=new RegExp("^"+M0+S0+E0+b0+"$"),w0=["material","materials","bones","map"],Kc=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(e){let t=T0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);w0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=Kc;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];By=new Float32Array(1),lo=class extends dn{constructor(e=10,t=10,n=4473924,s=8947848){n=new we(n),s=new we(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=f===r?n:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let u=new ut;u.setAttribute("position",new Ye(l,3)),u.setAttribute("color",new Ye(c,3));let h=new en({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Na}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Na)});function Gd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function R0(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}function cx(i,e,t,n,s,r,o){let a=new we(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?t:e).get(_)),_}function x(v){let _=!1,T=p(v);T===null?g(a,l):T&&T.isColor&&(g(T,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,_){let T=p(_);T&&(T.isCubeTexture||T.mapping===ho)?(u===void 0&&(u=new Oe(new Vn(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:ms(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),gs.copy(_.backgroundRotation),gs.x*=-1,gs.y*=-1,gs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lx.makeRotationFromEuler(gs)),u.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,(h!==T||f!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Oe(new gt(2,2),new fn({name:"BackgroundMaterial",uniforms:ms(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=st.getTransfer(T.colorSpace)!==pt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,_){v.getRGB(Al,fh(i)),n.buffers.color.setClear(Al.r,Al.g,Al.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m,dispose:y}}function hx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,w,I,F,k){let G=!1,W=h(F,I,w);r!==W&&(r=W,c(r.object)),G=d(S,F,I,k),G&&p(S,F,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,_(S,w,I,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,w,I){let F=I.wireframe===!0,k=n[S.id];k===void 0&&(k={},n[S.id]=k);let G=k[w.id];G===void 0&&(G={},k[w.id]=G);let W=G[F];return W===void 0&&(W=f(l()),G[F]=W),W}function f(S){let w=[],I=[],F=[];for(let k=0;k<t;k++)w[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:I,attributeDivisors:F,object:S,attributes:{},index:null}}function d(S,w,I,F){let k=r.attributes,G=w.attributes,W=0,ie=I.getAttributes();for(let J in ie)if(ie[J].location>=0){let ge=k[J],ve=G[J];if(ve===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(ve=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(ve=S.instanceColor)),ge===void 0||ge.attribute!==ve||ve&&ge.data!==ve.data)return!0;W++}return r.attributesNum!==W||r.index!==F}function p(S,w,I,F){let k={},G=w.attributes,W=0,ie=I.getAttributes();for(let J in ie)if(ie[J].location>=0){let ge=G[J];ge===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor));let ve={};ve.attribute=ge,ge&&ge.data&&(ve.data=ge.data),k[J]=ve,W++}r.attributes=k,r.attributesNum=W,r.index=F}function x(){let S=r.newAttributes;for(let w=0,I=S.length;w<I;w++)S[w]=0}function m(S){g(S,0)}function g(S,w){let I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[S]=1,F[S]===0&&(i.enableVertexAttribArray(S),F[S]=1),k[S]!==w&&(i.vertexAttribDivisor(S,w),k[S]=w)}function y(){let S=r.newAttributes,w=r.enabledAttributes;for(let I=0,F=w.length;I<F;I++)w[I]!==S[I]&&(i.disableVertexAttribArray(I),w[I]=0)}function v(S,w,I,F,k,G,W){W===!0?i.vertexAttribIPointer(S,w,I,k,G):i.vertexAttribPointer(S,w,I,F,k,G)}function _(S,w,I,F){x();let k=F.attributes,G=I.getAttributes(),W=w.defaultAttributeValues;for(let ie in G){let J=G[ie];if(J.location>=0){let ue=k[ie];if(ue===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let ge=ue.normalized,ve=ue.itemSize,Be=e.get(ue);if(Be===void 0)continue;let We=Be.buffer,je=Be.type,$=Be.bytesPerElement,U=je===i.INT||je===i.UNSIGNED_INT||ue.gpuType===qa;if(ue.isInterleavedBufferAttribute){let N=ue.data,H=N.stride,O=ue.offset;if(N.isInstancedInterleavedBuffer){for(let Y=0;Y<J.locationSize;Y++)g(J.location+Y,N.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let Y=0;Y<J.locationSize;Y++)m(J.location+Y);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Y=0;Y<J.locationSize;Y++)v(J.location+Y,ve/J.locationSize,je,ge,H*$,(O+ve/J.locationSize*Y)*$,U)}else{if(ue.isInstancedBufferAttribute){for(let N=0;N<J.locationSize;N++)g(J.location+N,ue.meshPerAttribute);S.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let N=0;N<J.locationSize;N++)m(J.location+N);i.bindBuffer(i.ARRAY_BUFFER,We);for(let N=0;N<J.locationSize;N++)v(J.location+N,ve/J.locationSize,je,ge,ve*$,ve/J.locationSize*N*$,U)}}else if(W!==void 0){let ge=W[ie];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(J.location,ge);break;case 3:i.vertexAttrib3fv(J.location,ge);break;case 4:i.vertexAttrib4fv(J.location,ge);break;default:i.vertexAttrib1fv(J.location,ge)}}}}y()}function T(){b();for(let S in n){let w=n[S];for(let I in w){let F=w[I];for(let k in F)u(F[k].object),delete F[k];delete w[I]}delete n[S]}}function E(S){if(n[S.id]===void 0)return;let w=n[S.id];for(let I in w){let F=w[I];for(let k in F)u(F[k].object),delete F[k];delete w[I]}delete n[S.id]}function R(S){for(let w in n){let I=n[w];if(I[S.id]===void 0)continue;let F=I[S.id];for(let k in F)u(F[k].object),delete F[k];delete I[S.id]}}function b(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function ux(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==xn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let b=R===nr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Nn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==En&&!b)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:T,maxSamples:E}}function dx(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Bn,a=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,_=g.clippingState||null;l.value=_,_=u(p,f,v,d);for(let T=0;T!==v;++T)_[T]=t[T];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function px(i){let e=new WeakMap;function t(o,a){return a===Va?o.mapping=fs:a===Wa&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Va||a===Wa)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ga(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function gx(i){let e=[],t=[],n=[],s=i,r=i-lr+1+yd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-lr?l=yd[o-i+lr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*d),v=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,b=E>2?0:-1,M=[R,b,0,R+2/3,b,0,R+2/3,b+1,0,R,b,0,R+2/3,b+1,0,R,b+1,0];y.set(M,x*p*E),v.set(f,m*p*E);let S=[E,E,E,E,E,E];_.set(S,g*p*E)}let T=new ut;T.setAttribute("position",new yt(y,x)),T.setAttribute("uv",new yt(v,m)),T.setAttribute("faceIndex",new yt(_,g)),e.push(T),s>lr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sd(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function xx(i,e,t){let n=new Float32Array(ys),s=new D(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Ed(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function bd(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Lh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function _x(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Va||l===Wa,u=l===fs||l===ds;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Il(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(t===null&&(t=new Il(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function yx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Gs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let T=y[v+0],E=y[v+1],R=y[v+2];f.push(T,E,E,R,R,T)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let T=v+0,E=v+1,R=v+2;f.push(T,E,E,R,R,T)}}else return;let m=new(uh(f)?Ur:Nr)(f,1);m.version=x;let g=r.get(h);g&&e.remove(g),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Mx(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function u(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function h(f,d,p,x){if(p===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*x[y];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Sx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ex(i,e,t){let n=new WeakMap,s=new at;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*T*4*h),R=new Lr(E,_,T,h);R.type=En,R.needsUpdate=!0;let b=v*4;for(let S=0;S<h;S++){let w=m[S],I=g[S],F=y[S],k=_*T*4*S;for(let G=0;G<w.count;G++){let W=G*b;d===!0&&(s.fromBufferAttribute(w,G),E[k+W+0]=s.x,E[k+W+1]=s.y,E[k+W+2]=s.z,E[k+W+3]=0),p===!0&&(s.fromBufferAttribute(I,G),E[k+W+4]=s.x,E[k+W+5]=s.y,E[k+W+6]=s.z,E[k+W+7]=0),x===!0&&(s.fromBufferAttribute(F,G),E[k+W+8]=s.x,E[k+W+9]=s.y,E[k+W+10]=s.z,E[k+W+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:R,size:new pe(_,T)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function bx(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}function hr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=Ad[e];t===void 0&&(t=new Int32Array(e),Ad[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Tx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Id.set(n),i.uniformMatrix2fv(this.addr,!1,Id),Ot(t,n)}}function Ix(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Cd.set(n),i.uniformMatrix3fv(this.addr,!1,Cd),Ot(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Rd.set(n),i.uniformMatrix4fv(this.addr,!1,Rd),Ot(t,n)}}function Lx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function Ox(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function kx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function Hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Td.compareFunction=lh,r=Td):r=Vd,t.setTexture2D(e||r,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xd,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qd,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function Wx(i){switch(i){case 5126:return Tx;case 35664:return wx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Ix;case 35676:return Px;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return Ox;case 36294:return Fx;case 36295:return Bx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Hx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Xx(i,e){i.uniform1fv(this.addr,e)}function qx(i,e){let t=hr(e,this.size,2);i.uniform2fv(this.addr,t)}function Yx(i,e){let t=hr(e,this.size,3);i.uniform3fv(this.addr,t)}function Kx(i,e){let t=hr(e,this.size,4);i.uniform4fv(this.addr,t)}function Zx(i,e){let t=hr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Jx(i,e){let t=hr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $x(i,e){let t=hr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jx(i,e){i.uniform1iv(this.addr,e)}function Qx(i,e){i.uniform2iv(this.addr,e)}function e_(i,e){i.uniform3iv(this.addr,e)}function t_(i,e){i.uniform4iv(this.addr,e)}function n_(i,e){i.uniform1uiv(this.addr,e)}function i_(i,e){i.uniform2uiv(this.addr,e)}function s_(i,e){i.uniform3uiv(this.addr,e)}function r_(i,e){i.uniform4uiv(this.addr,e)}function o_(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Vd,r[o])}function a_(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function l_(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function c_(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function h_(i){switch(i){case 5126:return Xx;case 35664:return qx;case 35665:return Yx;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return $x;case 5124:case 35670:return jx;case 35667:case 35671:return Qx;case 35668:case 35672:return e_;case 35669:case 35673:return t_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}function Pd(i,e){i.seq.push(e),i.map[e.id]=e}function u_(i,e,t){let n=i.name,s=n.length;for(Eh.lastIndex=0;;){let r=Eh.exec(n),o=Eh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pd(t,c===void 0?new bh(a,i,e):new Th(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new wh(a),Pd(t,h)),t=h}}}function Ld(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function p_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function m_(i){st._getMatrix(Dd,st.workingColorSpace,i);let e=`mat3( ${Dd.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Nd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(e),a)}else return r}function g_(i,e){let t=m_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function x_(i,e){let t;switch(e){case Wf:t="Linear";break;case Xf:t="Reinhard";break;case qf:t="Cineon";break;case Yf:t="ACESFilmic";break;case Zf:t="AgX";break;case Jf:t="Neutral";break;case Kf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function __(){st.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function v_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function M_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function xo(i){return i!==""}function Ud(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Od(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ah(i){return i.replace(S_,b_)}function b_(i,e){let t=$e[e];if(t===void 0){let n=E_.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ah(t)}function Fd(i){return i.replace(T_,w_)}function w_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Bd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function A_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===co?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ua?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(e="SHADOWMAP_TYPE_VSM"),e}function R_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case ds:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function C_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function I_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jc:e="ENVMAP_BLENDING_MULTIPLY";break;case Gf:e="ENVMAP_BLENDING_MIX";break;case Vf:e="ENVMAP_BLENDING_ADD";break}return e}function P_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function L_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=A_(t),c=R_(t),u=C_(t),h=I_(t),f=P_(t),d=y_(t),p=v_(r),x=s.createProgram(),m,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xo).join(`
`),g.length>0&&(g+=`
`)):(m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),g=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?$e.tonemapping_pars_fragment:"",t.toneMapping!==Ei?x_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,g_("linearToOutputTexel",t.outputColorSpace),__(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),o=Ah(o),o=Ud(o,t),o=Od(o,t),a=Ah(a),a=Ud(a,t),a=Od(a,t),o=Fd(o),a=Fd(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+m+o,_=y+g+a,T=Ld(s,s.VERTEX_SHADER,v),E=Ld(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(E)||"",G=I.trim(),W=F.trim(),ie=k.trim(),J=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,E);else{let ge=Nd(s,T,"vertex"),ve=Nd(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+ge+`
`+ve)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(W===""||ie==="")&&(ue=!1);ue&&(w.diagnostics={runnable:J,programLog:G,vertexShader:{log:W,prefix:m},fragmentShader:{log:ie,prefix:g}})}s.deleteShader(T),s.deleteShader(E),b=new cr(s,x),M=M_(s,x)}let b;this.getUniforms=function(){return b===void 0&&R(this),b};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,f_)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=E,this}function N_(i,e,t,n,s,r,o){let a=new Dr,l=new Rh,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,w,I,F){let k=I.fog,G=F.geometry,W=M.isMeshStandardMaterial?I.environment:null,ie=(M.isMeshStandardMaterial?t:e).get(M.envMap||W),J=ie&&ie.mapping===ho?ie.image.height:null,ue=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ge=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ve=ge!==void 0?ge.length:0,Be=0;G.morphAttributes.position!==void 0&&(Be=1),G.morphAttributes.normal!==void 0&&(Be=2),G.morphAttributes.color!==void 0&&(Be=3);let We,je,$,U;if(ue){let ft=jn[ue];We=ft.vertexShader,je=ft.fragmentShader}else We=M.vertexShader,je=M.fragmentShader,l.update(M),$=l.getVertexShaderID(M),U=l.getFragmentShaderID(M);let N=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),O=F.isInstancedMesh===!0,Y=F.isBatchedMesh===!0,ae=!!M.map,se=!!M.matcap,P=!!ie,j=!!M.aoMap,V=!!M.lightMap,K=!!M.bumpMap,Z=!!M.normalMap,oe=!!M.displacementMap,re=!!M.emissiveMap,ce=!!M.metalnessMap,Ne=!!M.roughnessMap,Ie=M.anisotropy>0,L=M.clearcoat>0,A=M.dispersion>0,q=M.iridescence>0,te=M.sheen>0,he=M.transmission>0,ne=Ie&&!!M.anisotropyMap,Ue=L&&!!M.clearcoatMap,_e=L&&!!M.clearcoatNormalMap,Pe=L&&!!M.clearcoatRoughnessMap,Le=q&&!!M.iridescenceMap,fe=q&&!!M.iridescenceThicknessMap,Te=te&&!!M.sheenColorMap,Ve=te&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Ee=!!M.specularColorMap,Je=!!M.specularIntensityMap,B=he&&!!M.transmissionMap,xe=he&&!!M.thicknessMap,ye=!!M.gradientMap,Re=!!M.alphaMap,de=M.alphaTest>0,le=!!M.alphaHash,De=!!M.extensions,Ke=Ei;M.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let vt={shaderID:ue,shaderType:M.type,shaderName:M.name,vertexShader:We,fragmentShader:je,defines:M.defines,customVertexShaderID:$,customFragmentShaderID:U,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Y,batchingColor:Y&&F._colorsTexture!==null,instancing:O,instancingColor:O&&F.instanceColor!==null,instancingMorph:O&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:N===null?i.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Ht,alphaToCoverage:!!M.alphaToCoverage,map:ae,matcap:se,envMap:P,envMapMode:P&&ie.mapping,envMapCubeUVHeight:J,aoMap:j,lightMap:V,bumpMap:K,normalMap:Z,displacementMap:f&&oe,emissiveMap:re,normalMapObjectSpace:Z&&M.normalMapType===td,normalMapTangentSpace:Z&&M.normalMapType===wl,metalnessMap:ce,roughnessMap:Ne,anisotropy:Ie,anisotropyMap:ne,clearcoat:L,clearcoatMap:Ue,clearcoatNormalMap:_e,clearcoatRoughnessMap:Pe,dispersion:A,iridescence:q,iridescenceMap:Le,iridescenceThicknessMap:fe,sheen:te,sheenColorMap:Te,sheenRoughnessMap:Ve,specularMap:Fe,specularColorMap:Ee,specularIntensityMap:Je,transmission:he,transmissionMap:B,thicknessMap:xe,gradientMap:ye,opaque:M.transparent===!1&&M.blending===hi&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:de,alphaHash:le,combine:M.combine,mapUv:ae&&x(M.map.channel),aoMapUv:j&&x(M.aoMap.channel),lightMapUv:V&&x(M.lightMap.channel),bumpMapUv:K&&x(M.bumpMap.channel),normalMapUv:Z&&x(M.normalMap.channel),displacementMapUv:oe&&x(M.displacementMap.channel),emissiveMapUv:re&&x(M.emissiveMap.channel),metalnessMapUv:ce&&x(M.metalnessMap.channel),roughnessMapUv:Ne&&x(M.roughnessMap.channel),anisotropyMapUv:ne&&x(M.anisotropyMap.channel),clearcoatMapUv:Ue&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:_e&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&x(M.sheenRoughnessMap.channel),specularMapUv:Fe&&x(M.specularMap.channel),specularColorMapUv:Ee&&x(M.specularColorMap.channel),specularIntensityMapUv:Je&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:xe&&x(M.thicknessMap.channel),alphaMapUv:Re&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Z||Ie),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(ae||Re),fog:!!k,useFog:M.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:H,skinning:F.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Be,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:ae&&M.map.isVideoTexture===!0&&st.getTransfer(M.map.colorSpace)===pt,decodeVideoTextureEmissive:re&&M.emissiveMap.isVideoTexture===!0&&st.getTransfer(M.emissiveMap.colorSpace)===pt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===$t,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:De&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&M.extensions.multiDraw===!0||Y)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return vt.vertexUv1s=c.has(1),vt.vertexUv2s=c.has(2),vt.vertexUv3s=c.has(3),c.clear(),vt}function g(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)S.push(w),S.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(y(S,M),v(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function v(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let S=p[M.type],w;if(S){let I=jn[S];w=fd.clone(I.uniforms)}else w=M.uniforms;return w}function T(M,S){let w;for(let I=0,F=u.length;I<F;I++){let k=u[I];if(k.cacheKey===S){w=k,++w.usedTimes;break}}return w===void 0&&(w=new L_(i,S,M,r),u.push(w)),w}function E(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function R(M){l.remove(M)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:T,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:b}}function U_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,d,p,x,m){let g=i[e];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:x,group:m},i[e]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=x,g.group=m),e++,g}function a(h,f,d,p,x,m){let g=o(h,f,d,p,x,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function l(h,f,d,p,x,m){let g=o(h,f,d,p,x,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function c(h,f){t.length>1&&t.sort(h||O_),n.length>1&&n.sort(f||kd),s.length>1&&s.sort(f||kd)}function u(){for(let h=e,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function F_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hd,i.set(n,[o])):s>=r.length?(o=new Hd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new we};break;case"SpotLight":t={position:new D,direction:new D,color:new we,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new we,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new we,groundColor:new we};break;case"RectAreaLight":t={color:new we,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function k_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G_(i){let e=new B_,t=k_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new qe,o=new qe;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,_=0,T=0,E=0,R=0;c.sort(z_);for(let M=0,S=c.length;M<S;M++){let w=c[M],I=w.color,F=w.intensity,k=w.distance,G=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=I.r*F,h+=I.g*F,f+=I.b*F;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],F);R++}else if(w.isDirectionalLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let ie=w.shadow,J=t.get(w);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize=ie.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=w.shadow.matrix,y++}n.directional[d]=W,d++}else if(w.isSpotLight){let W=e.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(I).multiplyScalar(F),W.distance=k,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[x]=W;let ie=w.shadow;if(w.map&&(n.spotLightMap[T]=w.map,T++,ie.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[x]=ie.matrix,w.castShadow){let J=t.get(w);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize=ie.mapSize,n.spotShadow[x]=J,n.spotShadowMap[x]=G,_++}x++}else if(w.isRectAreaLight){let W=e.get(w);W.color.copy(I).multiplyScalar(F),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=W,m++}else if(w.isPointLight){let W=e.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){let ie=w.shadow,J=t.get(w);J.shadowIntensity=ie.intensity,J.shadowBias=ie.bias,J.shadowNormalBias=ie.normalBias,J.shadowRadius=ie.radius,J.shadowMapSize=ie.mapSize,J.shadowCameraNear=ie.camera.near,J.shadowCameraFar=ie.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=w.shadow.matrix,v++}n.point[p]=W,p++}else if(w.isHemisphereLight){let W=e.get(w);W.skyColor.copy(w.color).multiplyScalar(F),W.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[g]=W,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let b=n.hash;(b.directionalLength!==d||b.pointLength!==p||b.spotLength!==x||b.rectAreaLength!==m||b.hemiLength!==g||b.numDirectionalShadows!==y||b.numPointShadows!==v||b.numSpotShadows!==_||b.numSpotMaps!==T||b.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,b.directionalLength=d,b.pointLength=p,b.spotLength=x,b.rectAreaLength=m,b.hemiLength=g,b.numDirectionalShadows=y,b.numPointShadows=v,b.numSpotShadows=_,b.numSpotMaps=T,b.numLightProbes=R,n.version=H_++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let v=c[g];if(v.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function zd(i){let e=new G_(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function V_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zd(i),e.set(s,[a])):r>=o.length?(a=new zd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function q_(i,e,t){let n=new Ks,s=new pe,r=new pe,o=new at,a=new Ta({depthPacking:ed}),l=new wa,c={},u=t.maxTextureSize,h={[cn]:$t,[$t]:cn,[St]:St},f=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let g=this.type;this.render=function(E,R,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Si),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=g!==$n&&this.type===$n,k=g===$n&&this.type!==$n;for(let G=0,W=E.length;G<W;G++){let ie=E[G],J=ie.shadow;if(J===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let ue=J.getFrameExtents();if(s.multiply(ue),r.copy(J.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,J.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,J.mapSize.y=r.y)),J.map===null||F===!0||k===!0){let ve=this.type!==$n?{minFilter:Dt,magFilter:Dt}:{};J.map!==null&&J.map.dispose(),J.map=new Gn(s.x,s.y,ve),J.map.texture.name=ie.name+".shadowMap",J.camera.updateProjectionMatrix()}i.setRenderTarget(J.map),i.clear();let ge=J.getViewportCount();for(let ve=0;ve<ge;ve++){let Be=J.getViewport(ve);o.set(r.x*Be.x,r.y*Be.y,r.x*Be.z,r.y*Be.w),I.viewport(o),J.updateMatrices(ie,ve),n=J.getFrustum(),_(R,b,J.camera,ie,this.type)}J.isPointLightShadow!==!0&&this.type===$n&&y(J,b),J.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,w)};function y(E,R){let b=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,b,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,b,d,x,null)}function v(E,R,b,M){let S=null,w=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)S=w;else if(S=b.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let I=S.uuid,F=R.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let G=k[F];G===void 0&&(G=S.clone(),k[F]=G,R.addEventListener("dispose",T)),S=G}if(S.visible=R.visible,S.wireframe=R.wireframe,M===$n?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:h[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let I=i.properties.get(S);I.light=b}return S}function _(E,R,b,M,S){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&S===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let F=e.update(E),k=E.material;if(Array.isArray(k)){let G=F.groups;for(let W=0,ie=G.length;W<ie;W++){let J=G[W],ue=k[J.materialIndex];if(ue&&ue.visible){let ge=v(E,ue,M,S);E.onBeforeShadow(i,E,R,b,F,ge,J),i.renderBufferDirect(b,null,F,ge,E,J),E.onAfterShadow(i,E,R,b,F,ge,J)}}}else if(k.visible){let G=v(E,k,M,S);E.onBeforeShadow(i,E,R,b,F,G,null),i.renderBufferDirect(b,null,F,G,E,null),E.onAfterShadow(i,E,R,b,F,G,null)}}let I=E.children;for(let F=0,k=I.length;F<k;F++)_(I[F],R,b,M,S)}function T(E){E.target.removeEventListener("dispose",T);for(let b in c){let M=c[b],S=E.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function K_(i,e){function t(){let B=!1,xe=new at,ye=null,Re=new at(0,0,0,0);return{setMask:function(de){ye!==de&&!B&&(i.colorMask(de,de,de,de),ye=de)},setLocked:function(de){B=de},setClear:function(de,le,De,Ke,vt){vt===!0&&(de*=Ke,le*=Ke,De*=Ke),xe.set(de,le,De,Ke),Re.equals(xe)===!1&&(i.clearColor(de,le,De,Ke),Re.copy(xe))},reset:function(){B=!1,ye=null,Re.set(-1,0,0,0)}}}function n(){let B=!1,xe=!1,ye=null,Re=null,de=null;return{setReversed:function(le){if(xe!==le){let De=e.get("EXT_clip_control");le?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),xe=le;let Ke=de;de=null,this.setClear(Ke)}},getReversed:function(){return xe},setTest:function(le){le?N(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(le){ye!==le&&!B&&(i.depthMask(le),ye=le)},setFunc:function(le){if(xe&&(le=Y_[le]),Re!==le){switch(le){case Oa:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case ka:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case Ga:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=le}},setLocked:function(le){B=le},setClear:function(le){de!==le&&(xe&&(le=1-le),i.clearDepth(le),de=le)},reset:function(){B=!1,ye=null,Re=null,de=null,xe=!1}}}function s(){let B=!1,xe=null,ye=null,Re=null,de=null,le=null,De=null,Ke=null,vt=null;return{setTest:function(ft){B||(ft?N(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(ft){xe!==ft&&!B&&(i.stencilMask(ft),xe=ft)},setFunc:function(ft,ti,Fn){(ye!==ft||Re!==ti||de!==Fn)&&(i.stencilFunc(ft,ti,Fn),ye=ft,Re=ti,de=Fn)},setOp:function(ft,ti,Fn){(le!==ft||De!==ti||Ke!==Fn)&&(i.stencilOp(ft,ti,Fn),le=ft,De=ti,Ke=Fn)},setLocked:function(ft){B=ft},setClear:function(ft){vt!==ft&&(i.clearStencil(ft),vt=ft)},reset:function(){B=!1,xe=null,ye=null,Re=null,de=null,le=null,De=null,Ke=null,vt=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,v=null,_=null,T=null,E=null,R=new we(0,0,0),b=0,M=!1,S=null,w=null,I=null,F=null,k=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ie=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(J)[1]),W=ie>=1):J.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),W=ie>=2);let ue=null,ge={},ve=i.getParameter(i.SCISSOR_BOX),Be=i.getParameter(i.VIEWPORT),We=new at().fromArray(ve),je=new at().fromArray(Be);function $(B,xe,ye,Re){let de=new Uint8Array(4),le=i.createTexture();i.bindTexture(B,le),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ye;De++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(xe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(xe+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return le}let U={};U[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),U[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),U[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),U[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),N(i.DEPTH_TEST),o.setFunc(ji),K(!1),Z(Zc),N(i.CULL_FACE),j(Si);function N(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function H(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function O(B,xe){return h[B]!==xe?(i.bindFramebuffer(B,xe),h[B]=xe,B===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=xe),B===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=xe),!0):!1}function Y(B,xe){let ye=d,Re=!1;if(B){ye=f.get(xe),ye===void 0&&(ye=[],f.set(xe,ye));let de=B.textures;if(ye.length!==de.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let le=0,De=de.length;le<De;le++)ye[le]=i.COLOR_ATTACHMENT0+le;ye.length=de.length,Re=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ye)}function ae(B){return p!==B?(i.useProgram(B),p=B,!0):!1}let se={[Fi]:i.FUNC_ADD,[Tf]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};se[Af]=i.MIN,se[Rf]=i.MAX;let P={[Cf]:i.ZERO,[If]:i.ONE,[Pf]:i.SRC_COLOR,[ca]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Lf]:i.ONE_MINUS_SRC_COLOR,[ha]:i.ONE_MINUS_SRC_ALPHA,[Of]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Bf]:i.CONSTANT_COLOR,[kf]:i.ONE_MINUS_CONSTANT_COLOR,[Hf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function j(B,xe,ye,Re,de,le,De,Ke,vt,ft){if(B===Si){x===!0&&(H(i.BLEND),x=!1);return}if(x===!1&&(N(i.BLEND),x=!0),B!==bf){if(B!==m||ft!==M){if((g!==Fi||_!==Fi)&&(i.blendEquation(i.FUNC_ADD),g=Fi,_=Fi),ft)switch(B){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $c:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,v=null,T=null,E=null,R.set(0,0,0),b=0,m=B,M=ft}return}de=de||xe,le=le||ye,De=De||Re,(xe!==g||de!==_)&&(i.blendEquationSeparate(se[xe],se[de]),g=xe,_=de),(ye!==y||Re!==v||le!==T||De!==E)&&(i.blendFuncSeparate(P[ye],P[Re],P[le],P[De]),y=ye,v=Re,T=le,E=De),(Ke.equals(R)===!1||vt!==b)&&(i.blendColor(Ke.r,Ke.g,Ke.b,vt),R.copy(Ke),b=vt),m=B,M=!1}function V(B,xe){B.side===St?H(i.CULL_FACE):N(i.CULL_FACE);let ye=B.side===$t;xe&&(ye=!ye),K(ye),B.blending===hi&&B.transparent===!1?j(Si):j(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Re=B.stencilWrite;a.setTest(Re),Re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),re(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(B){S!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),S=B)}function Z(B){B!==Sf?(N(i.CULL_FACE),B!==w&&(B===Zc?i.cullFace(i.BACK):B===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),w=B}function oe(B){B!==I&&(W&&i.lineWidth(B),I=B)}function re(B,xe,ye){B?(N(i.POLYGON_OFFSET_FILL),(F!==xe||k!==ye)&&(i.polygonOffset(xe,ye),F=xe,k=ye)):H(i.POLYGON_OFFSET_FILL)}function ce(B){B?N(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function Ne(B){B===void 0&&(B=i.TEXTURE0+G-1),ue!==B&&(i.activeTexture(B),ue=B)}function Ie(B,xe,ye){ye===void 0&&(ue===null?ye=i.TEXTURE0+G-1:ye=ue);let Re=ge[ye];Re===void 0&&(Re={type:void 0,texture:void 0},ge[ye]=Re),(Re.type!==B||Re.texture!==xe)&&(ue!==ye&&(i.activeTexture(ye),ue=ye),i.bindTexture(B,xe||U[B]),Re.type=B,Re.texture=xe)}function L(){let B=ge[ue];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function te(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Te(B){We.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),We.copy(B))}function Ve(B){je.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),je.copy(B))}function Fe(B,xe){let ye=c.get(xe);ye===void 0&&(ye=new WeakMap,c.set(xe,ye));let Re=ye.get(B);Re===void 0&&(Re=i.getUniformBlockIndex(xe,B.name),ye.set(B,Re))}function Ee(B,xe){let Re=c.get(xe).get(B);l.get(xe)!==Re&&(i.uniformBlockBinding(xe,Re,B.__bindingPointIndex),l.set(xe,Re))}function Je(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,ge={},h={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,v=null,_=null,T=null,E=null,R=new we(0,0,0),b=0,M=!1,S=null,w=null,I=null,F=null,k=null,We.set(0,0,i.canvas.width,i.canvas.height),je.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:N,disable:H,bindFramebuffer:O,drawBuffers:Y,useProgram:ae,setBlending:j,setMaterial:V,setFlipSided:K,setCullFace:Z,setLineWidth:oe,setPolygonOffset:re,setScissorTest:ce,activeTexture:Ne,bindTexture:Ie,unbindTexture:L,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Le,texImage3D:fe,updateUBOMapping:Fe,uniformBlockBinding:Ee,texStorage2D:_e,texStorage3D:Pe,texSubImage2D:te,texSubImage3D:he,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ue,scissor:Te,viewport:Ve,reset:Je}}function Z_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(L,A){return d?new OffscreenCanvas(L,A):zs("canvas")}function x(L,A,q){let te=1,he=Ie(L);if((he.width>q||he.height>q)&&(te=q/Math.max(he.width,he.height)),te<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ne=Math.floor(te*he.width),Ue=Math.floor(te*he.height);h===void 0&&(h=p(ne,Ue));let _e=A?p(ne,Ue):h;return _e.width=ne,_e.height=Ue,_e.getContext("2d").drawImage(L,0,0,ne,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ne+"x"+Ue+")."),_e}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),L;return L}function m(L){return L.generateMipmaps}function g(L){i.generateMipmap(L)}function y(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,A,q,te,he=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ne=A;if(A===i.RED&&(q===i.FLOAT&&(ne=i.R32F),q===i.HALF_FLOAT&&(ne=i.R16F),q===i.UNSIGNED_BYTE&&(ne=i.R8)),A===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.R8UI),q===i.UNSIGNED_SHORT&&(ne=i.R16UI),q===i.UNSIGNED_INT&&(ne=i.R32UI),q===i.BYTE&&(ne=i.R8I),q===i.SHORT&&(ne=i.R16I),q===i.INT&&(ne=i.R32I)),A===i.RG&&(q===i.FLOAT&&(ne=i.RG32F),q===i.HALF_FLOAT&&(ne=i.RG16F),q===i.UNSIGNED_BYTE&&(ne=i.RG8)),A===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),q===i.UNSIGNED_INT&&(ne=i.RG32UI),q===i.BYTE&&(ne=i.RG8I),q===i.SHORT&&(ne=i.RG16I),q===i.INT&&(ne=i.RG32I)),A===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),q===i.UNSIGNED_INT&&(ne=i.RGB32UI),q===i.BYTE&&(ne=i.RGB8I),q===i.SHORT&&(ne=i.RGB16I),q===i.INT&&(ne=i.RGB32I)),A===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),q===i.BYTE&&(ne=i.RGBA8I),q===i.SHORT&&(ne=i.RGBA16I),q===i.INT&&(ne=i.RGBA32I)),A===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),A===i.RGBA){let Ue=he?Ir:st.getTransfer(te);q===i.FLOAT&&(ne=i.RGBA32F),q===i.HALF_FLOAT&&(ne=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ne=Ue===pt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(L,A){let q;return L?A===null||A===zi||A===ir?q=i.DEPTH24_STENCIL8:A===En?q=i.DEPTH32F_STENCIL8:A===tr&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===zi||A===ir?q=i.DEPTH_COMPONENT24:A===En?q=i.DEPTH_COMPONENT32F:A===tr&&(q=i.DEPTH_COMPONENT16),q}function T(L,A){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Dt&&L.minFilter!==Zt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function E(L){let A=L.target;A.removeEventListener("dispose",E),b(A),A.isVideoTexture&&u.delete(A)}function R(L){let A=L.target;A.removeEventListener("dispose",R),S(A)}function b(L){let A=n.get(L);if(A.__webglInit===void 0)return;let q=L.source,te=f.get(q);if(te){let he=te[A.__cacheKey];he.usedTimes--,he.usedTimes===0&&M(L),Object.keys(te).length===0&&f.delete(q)}n.remove(L)}function M(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let q=L.source,te=f.get(q);delete te[A.__cacheKey],o.memory.textures--}function S(L){let A=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(A.__webglFramebuffer[te]))for(let he=0;he<A.__webglFramebuffer[te].length;he++)i.deleteFramebuffer(A.__webglFramebuffer[te][he]);else i.deleteFramebuffer(A.__webglFramebuffer[te]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[te])}else{if(Array.isArray(A.__webglFramebuffer))for(let te=0;te<A.__webglFramebuffer.length;te++)i.deleteFramebuffer(A.__webglFramebuffer[te]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let te=0;te<A.__webglColorRenderbuffer.length;te++)A.__webglColorRenderbuffer[te]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[te]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=L.textures;for(let te=0,he=q.length;te<he;te++){let ne=n.get(q[te]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(q[te])}n.remove(L)}let w=0;function I(){w=0}function F(){let L=w;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),w+=1,L}function k(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function G(L,A){let q=n.get(L);if(L.isVideoTexture&&ce(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let te=L.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{U(q,L,A);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+A)}function W(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){U(q,L,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+A)}function ie(L,A){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){U(q,L,A);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+A)}function J(L,A){let q=n.get(L);if(L.version>0&&q.__version!==L.version){N(q,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+A)}let ue={[Bi]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[ks]:i.MIRRORED_REPEAT},ge={[Dt]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[ps]:i.NEAREST_MIPMAP_LINEAR,[Zt]:i.LINEAR,[er]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},ve={[nd]:i.NEVER,[ld]:i.ALWAYS,[id]:i.LESS,[lh]:i.LEQUAL,[sd]:i.EQUAL,[ad]:i.GEQUAL,[rd]:i.GREATER,[od]:i.NOTEQUAL};function Be(L,A){if(A.type===En&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Zt||A.magFilter===er||A.magFilter===ps||A.magFilter===Dn||A.minFilter===Zt||A.minFilter===er||A.minFilter===ps||A.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ue[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ue[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ue[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,ge[A.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,ge[A.minFilter]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Dt||A.minFilter!==ps&&A.minFilter!==Dn||A.type===En&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function We(L,A){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",E));let te=A.source,he=f.get(te);he===void 0&&(he={},f.set(te,he));let ne=k(A);if(ne!==L.__cacheKey){he[ne]===void 0&&(he[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),he[ne].usedTimes++;let Ue=he[L.__cacheKey];Ue!==void 0&&(he[L.__cacheKey].usedTimes--,Ue.usedTimes===0&&M(A)),L.__cacheKey=ne,L.__webglTexture=he[ne].texture}return q}function je(L,A,q){return Math.floor(Math.floor(L/q)/A)}function $(L,A,q,te){let ne=L.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,q,te,A.data);else{ne.sort((fe,Te)=>fe.start-Te.start);let Ue=0;for(let fe=1;fe<ne.length;fe++){let Te=ne[Ue],Ve=ne[fe],Fe=Te.start+Te.count,Ee=je(Ve.start,A.width,4),Je=je(Te.start,A.width,4);Ve.start<=Fe+1&&Ee===Je&&je(Ve.start+Ve.count-1,A.width,4)===Ee?Te.count=Math.max(Te.count,Ve.start+Ve.count-Te.start):(++Ue,ne[Ue]=Ve)}ne.length=Ue+1;let _e=i.getParameter(i.UNPACK_ROW_LENGTH),Pe=i.getParameter(i.UNPACK_SKIP_PIXELS),Le=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let fe=0,Te=ne.length;fe<Te;fe++){let Ve=ne[fe],Fe=Math.floor(Ve.start/4),Ee=Math.ceil(Ve.count/4),Je=Fe%A.width,B=Math.floor(Fe/A.width),xe=Ee,ye=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Je),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,Je,B,xe,ye,q,te,A.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_e),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),i.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function U(L,A,q){let te=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(te=i.TEXTURE_3D);let he=We(L,A),ne=A.source;t.bindTexture(te,L.__webglTexture,i.TEXTURE0+q);let Ue=n.get(ne);if(ne.version!==Ue.__version||he===!0){t.activeTexture(i.TEXTURE0+q);let _e=st.getPrimaries(st.workingColorSpace),Pe=A.colorSpace===bi?null:st.getPrimaries(A.colorSpace),Le=A.colorSpace===bi||_e===Pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let fe=x(A.image,!1,s.maxTextureSize);fe=Ne(A,fe);let Te=r.convert(A.format,A.colorSpace),Ve=r.convert(A.type),Fe=v(A.internalFormat,Te,Ve,A.colorSpace,A.isVideoTexture);Be(te,A);let Ee,Je=A.mipmaps,B=A.isVideoTexture!==!0,xe=Ue.__version===void 0||he===!0,ye=ne.dataReady,Re=T(A,fe);if(A.isDepthTexture)Fe=_(A.format===sr,A.type),xe&&(B?t.texStorage2D(i.TEXTURE_2D,1,Fe,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,Te,Ve,null));else if(A.isDataTexture)if(Je.length>0){B&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,Je[0].width,Je[0].height);for(let de=0,le=Je.length;de<le;de++)Ee=Je[de],B?ye&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Te,Ve,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Fe,Ee.width,Ee.height,0,Te,Ve,Ee.data);A.generateMipmaps=!1}else B?(xe&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,fe.width,fe.height),ye&&$(A,fe,Te,Ve)):t.texImage2D(i.TEXTURE_2D,0,Fe,fe.width,fe.height,0,Te,Ve,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){B&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Fe,Je[0].width,Je[0].height,fe.depth);for(let de=0,le=Je.length;de<le;de++)if(Ee=Je[de],A.format!==xn)if(Te!==null)if(B){if(ye)if(A.layerUpdates.size>0){let De=gh(Ee.width,Ee.height,A.format,A.type);for(let Ke of A.layerUpdates){let vt=Ee.data.subarray(Ke*De/Ee.data.BYTES_PER_ELEMENT,(Ke+1)*De/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ke,Ee.width,Ee.height,1,Te,vt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,fe.depth,Te,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,Fe,Ee.width,Ee.height,fe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,fe.depth,Te,Ve,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,Fe,Ee.width,Ee.height,fe.depth,0,Te,Ve,Ee.data)}else{B&&xe&&t.texStorage2D(i.TEXTURE_2D,Re,Fe,Je[0].width,Je[0].height);for(let de=0,le=Je.length;de<le;de++)Ee=Je[de],A.format!==xn?Te!==null?B?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Te,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,Fe,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ye&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Te,Ve,Ee.data):t.texImage2D(i.TEXTURE_2D,de,Fe,Ee.width,Ee.height,0,Te,Ve,Ee.data)}else if(A.isDataArrayTexture)if(B){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,Fe,fe.width,fe.height,fe.depth),ye)if(A.layerUpdates.size>0){let de=gh(fe.width,fe.height,A.format,A.type);for(let le of A.layerUpdates){let De=fe.data.subarray(le*de/fe.data.BYTES_PER_ELEMENT,(le+1)*de/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,fe.width,fe.height,1,Te,Ve,De)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Te,Ve,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Fe,fe.width,fe.height,fe.depth,0,Te,Ve,fe.data);else if(A.isData3DTexture)B?(xe&&t.texStorage3D(i.TEXTURE_3D,Re,Fe,fe.width,fe.height,fe.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Te,Ve,fe.data)):t.texImage3D(i.TEXTURE_3D,0,Fe,fe.width,fe.height,fe.depth,0,Te,Ve,fe.data);else if(A.isFramebufferTexture){if(xe)if(B)t.texStorage2D(i.TEXTURE_2D,Re,Fe,fe.width,fe.height);else{let de=fe.width,le=fe.height;for(let De=0;De<Re;De++)t.texImage2D(i.TEXTURE_2D,De,Fe,de,le,0,Te,Ve,null),de>>=1,le>>=1}}else if(Je.length>0){if(B&&xe){let de=Ie(Je[0]);t.texStorage2D(i.TEXTURE_2D,Re,Fe,de.width,de.height)}for(let de=0,le=Je.length;de<le;de++)Ee=Je[de],B?ye&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Te,Ve,Ee):t.texImage2D(i.TEXTURE_2D,de,Fe,Te,Ve,Ee);A.generateMipmaps=!1}else if(B){if(xe){let de=Ie(fe);t.texStorage2D(i.TEXTURE_2D,Re,Fe,de.width,de.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Ve,fe)}else t.texImage2D(i.TEXTURE_2D,0,Fe,Te,Ve,fe);m(A)&&g(te),Ue.__version=ne.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function N(L,A,q){if(A.image.length!==6)return;let te=We(L,A),he=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let ne=n.get(he);if(he.version!==ne.__version||te===!0){t.activeTexture(i.TEXTURE0+q);let Ue=st.getPrimaries(st.workingColorSpace),_e=A.colorSpace===bi?null:st.getPrimaries(A.colorSpace),Pe=A.colorSpace===bi||Ue===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let Le=A.isCompressedTexture||A.image[0].isCompressedTexture,fe=A.image[0]&&A.image[0].isDataTexture,Te=[];for(let le=0;le<6;le++)!Le&&!fe?Te[le]=x(A.image[le],!0,s.maxCubemapSize):Te[le]=fe?A.image[le].image:A.image[le],Te[le]=Ne(A,Te[le]);let Ve=Te[0],Fe=r.convert(A.format,A.colorSpace),Ee=r.convert(A.type),Je=v(A.internalFormat,Fe,Ee,A.colorSpace),B=A.isVideoTexture!==!0,xe=ne.__version===void 0||te===!0,ye=he.dataReady,Re=T(A,Ve);Be(i.TEXTURE_CUBE_MAP,A);let de;if(Le){B&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,Ve.width,Ve.height);for(let le=0;le<6;le++){de=Te[le].mipmaps;for(let De=0;De<de.length;De++){let Ke=de[De];A.format!==xn?Fe!==null?B?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,0,0,Ke.width,Ke.height,Fe,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,Je,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,0,0,Ke.width,Ke.height,Fe,Ee,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De,Je,Ke.width,Ke.height,0,Fe,Ee,Ke.data)}}}else{if(de=A.mipmaps,B&&xe){de.length>0&&Re++;let le=Ie(Te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,Je,le.width,le.height)}for(let le=0;le<6;le++)if(fe){B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Te[le].width,Te[le].height,Fe,Ee,Te[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Te[le].width,Te[le].height,0,Fe,Ee,Te[le].data);for(let De=0;De<de.length;De++){let vt=de[De].image[le].image;B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,0,0,vt.width,vt.height,Fe,Ee,vt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,Je,vt.width,vt.height,0,Fe,Ee,vt.data)}}else{B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Fe,Ee,Te[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,Je,Fe,Ee,Te[le]);for(let De=0;De<de.length;De++){let Ke=de[De];B?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,0,0,Fe,Ee,Ke.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,De+1,Je,Fe,Ee,Ke.image[le])}}}m(A)&&g(i.TEXTURE_CUBE_MAP),ne.__version=he.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function H(L,A,q,te,he,ne){let Ue=r.convert(q.format,q.colorSpace),_e=r.convert(q.type),Pe=v(q.internalFormat,Ue,_e,q.colorSpace),Le=n.get(A),fe=n.get(q);if(fe.__renderTarget=A,!Le.__hasExternalTextures){let Te=Math.max(1,A.width>>ne),Ve=Math.max(1,A.height>>ne);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,ne,Pe,Te,Ve,A.depth,0,Ue,_e,null):t.texImage2D(he,ne,Pe,Te,Ve,0,Ue,_e,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,he,fe.__webglTexture,0,oe(A)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,he,fe.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function O(L,A,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let te=A.depthTexture,he=te&&te.isDepthTexture?te.type:null,ne=_(A.stencilBuffer,he),Ue=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=oe(A);re(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_e,ne,A.width,A.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ne,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ne,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,L)}else{let te=A.textures;for(let he=0;he<te.length;he++){let ne=te[he],Ue=r.convert(ne.format,ne.colorSpace),_e=r.convert(ne.type),Pe=v(ne.internalFormat,Ue,_e,ne.colorSpace),Le=oe(A);q&&re(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Pe,A.width,A.height):re(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le,Pe,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(L,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=n.get(A.depthTexture);te.__renderTarget=A,(!te.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),G(A.depthTexture,0);let he=te.__webglTexture,ne=oe(A);if(A.depthTexture.format===Hs)re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,he,0);else if(A.depthTexture.format===sr)re(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,he,0);else throw new Error("Unknown depthTexture format")}function ae(L){let A=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let te=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),te){let he=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,te.removeEventListener("dispose",he)};te.addEventListener("dispose",he),A.__depthDisposeCallback=he}A.__boundDepthTexture=te}if(L.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let te=L.texture.mipmaps;te&&te.length>0?Y(A.__webglFramebuffer[0],L):Y(A.__webglFramebuffer,L)}else if(q){A.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[te]),A.__webglDepthbuffer[te]===void 0)A.__webglDepthbuffer[te]=i.createRenderbuffer(),O(A.__webglDepthbuffer[te],L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ne)}}else{let te=L.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),O(A.__webglDepthbuffer,L,!1);else{let he=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(L,A,q){let te=n.get(L);A!==void 0&&H(te.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ae(L)}function P(L){let A=L.texture,q=n.get(L),te=n.get(A);L.addEventListener("dispose",R);let he=L.textures,ne=L.isWebGLCubeRenderTarget===!0,Ue=he.length>1;if(Ue||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=A.version,o.memory.textures++),ne){q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[_e]=[];for(let Pe=0;Pe<A.mipmaps.length;Pe++)q.__webglFramebuffer[_e][Pe]=i.createFramebuffer()}else q.__webglFramebuffer[_e]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let _e=0;_e<A.mipmaps.length;_e++)q.__webglFramebuffer[_e]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let _e=0,Pe=he.length;_e<Pe;_e++){let Le=n.get(he[_e]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&re(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _e=0;_e<he.length;_e++){let Pe=he[_e];q.__webglColorRenderbuffer[_e]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[_e]);let Le=r.convert(Pe.format,Pe.colorSpace),fe=r.convert(Pe.type),Te=v(Pe.internalFormat,Le,fe,Pe.colorSpace,L.isXRRenderTarget===!0),Ve=oe(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ve,Te,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,q.__webglColorRenderbuffer[_e])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),O(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Be(i.TEXTURE_CUBE_MAP,A);for(let _e=0;_e<6;_e++)if(A.mipmaps&&A.mipmaps.length>0)for(let Pe=0;Pe<A.mipmaps.length;Pe++)H(q.__webglFramebuffer[_e][Pe],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Pe);else H(q.__webglFramebuffer[_e],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);m(A)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let _e=0,Pe=he.length;_e<Pe;_e++){let Le=he[_e],fe=n.get(Le),Te=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Te=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Te,fe.__webglTexture),Be(Te,Le),H(q.__webglFramebuffer,L,Le,i.COLOR_ATTACHMENT0+_e,Te,0),m(Le)&&g(Te)}t.unbindTexture()}else{let _e=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(_e=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(_e,te.__webglTexture),Be(_e,A),A.mipmaps&&A.mipmaps.length>0)for(let Pe=0;Pe<A.mipmaps.length;Pe++)H(q.__webglFramebuffer[Pe],L,A,i.COLOR_ATTACHMENT0,_e,Pe);else H(q.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,_e,0);m(A)&&g(_e),t.unbindTexture()}L.depthBuffer&&ae(L)}function j(L){let A=L.textures;for(let q=0,te=A.length;q<te;q++){let he=A[q];if(m(he)){let ne=y(L),Ue=n.get(he).__webglTexture;t.bindTexture(ne,Ue),g(ne),t.unbindTexture()}}}let V=[],K=[];function Z(L){if(L.samples>0){if(re(L)===!1){let A=L.textures,q=L.width,te=L.height,he=i.COLOR_BUFFER_BIT,ne=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(L),_e=A.length>1;if(_e)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);let Pe=L.texture.mipmaps;Pe&&Pe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),_e){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let fe=n.get(A[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,fe,0)}i.blitFramebuffer(0,0,q,te,0,0,q,te,he,i.NEAREST),l===!0&&(V.length=0,K.length=0,V.push(i.COLOR_ATTACHMENT0+Le),L.depthBuffer&&L.resolveDepthBuffer===!1&&(V.push(ne),K.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,V))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_e)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);let fe=n.get(A[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function oe(L){return Math.min(s.maxSamples,L.samples)}function re(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ce(L){let A=o.render.frame;u.get(L)!==A&&(u.set(L,A),L.update())}function Ne(L,A){let q=L.colorSpace,te=L.format,he=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Ht&&q!==bi&&(st.getTransfer(q)===pt?(te!==xn||he!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=W,this.setTexture3D=ie,this.setTextureCube=J,this.rebindTextures=se,this.setupRenderTarget=P,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=H,this.useMultisampledRTT=re}function J_(i,e){function t(n,s=bi){let r,o=st.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===eh)return i.BYTE;if(n===th)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===nr)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===xn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===sr)return i.DEPTH_STENCIL;if(n===rr)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return o===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===vl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return o===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===El||n===bl||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function ey(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$t&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$t&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,xs.copy(_),xs.x*=-1,xs.y*=-1,xs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(xs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$t&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ty(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(p(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let T=v.program;n.updateUBOMapping(y,T);let E=e.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let _=i.createBuffer(),T=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,R=_.length;E<R;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,S=b.length;M<S;M++){let w=b[M];if(d(w,E,M,T)===!0){let I=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],k=0;for(let G=0;G<F.length;G++){let W=F[G],ie=x(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,I+k,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,k),k+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,_,T){let E=y.value,R=v+"_"+_;if(T[R]===void 0)return typeof E=="number"||typeof E=="boolean"?T[R]=E:T[R]=E.clone(),!0;{let b=T[R];if(typeof E=="number"||typeof E=="boolean"){if(b!==E)return T[R]=E,!0}else if(b.equals(E)===!1)return b.copy(E),!0}return!1}function p(y){let v=y.uniforms,_=0,T=16;for(let R=0,b=v.length;R<b;R++){let M=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,w=M.length;S<w;S++){let I=M[S],F=Array.isArray(I.value)?I.value:[I.value];for(let k=0,G=F.length;k<G;k++){let W=F[k],ie=x(W),J=_%T,ue=J%ie.boundary,ge=J+ue;_+=ue,ge!==0&&T-ge<ie.storage&&(_+=T-ge),I.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=_,_+=ie.storage}}}let E=_%T;return E>0&&(_+=T-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var C0,I0,P0,L0,D0,N0,U0,O0,F0,B0,k0,H0,z0,G0,V0,W0,X0,q0,Y0,K0,Z0,J0,$0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,fg,dg,pg,mg,gg,xg,_g,yg,vg,Mg,Sg,Eg,bg,Tg,wg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ng,Ug,Og,Fg,Bg,kg,Hg,zg,Gg,Vg,Wg,Xg,qg,Yg,Kg,Zg,Jg,$g,jg,Qg,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,x1,_1,y1,v1,M1,S1,E1,b1,T1,w1,A1,R1,C1,I1,P1,L1,D1,N1,U1,O1,F1,B1,k1,H1,z1,G1,V1,W1,X1,q1,Y1,K1,Z1,J1,$1,j1,Q1,ex,tx,nx,ix,sx,rx,ox,ax,$e,Se,jn,Al,gs,lx,lr,yd,ys,_h,vd,yh,vh,Mh,Sh,_s,ar,Md,mx,Il,Vd,Td,Wd,Xd,qd,wd,Ad,Rd,Cd,Id,bh,Th,wh,Eh,cr,f_,d_,Dd,Cl,S_,E_,T_,D_,Rh,Ch,H_,W_,X_,Y_,$_,j_,Ih,Ph,xs,Q_,Pl,Un=Po(()=>{xh();xh();C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,G0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,V0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,j0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,eg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ng=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ig=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",og=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ag=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Rg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Bg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,e1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,s1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,r1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,o1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,l1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,u1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,f1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,d1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,p1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,g1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,x1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,_1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,y1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,S1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,E1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,b1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,A1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,R1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,D1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,U1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,O1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,F1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,k1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,V1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,W1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Y1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,K1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Z1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,J1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Q1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ex=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nx=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ix=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sx=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ox=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ax=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:C0,alphahash_pars_fragment:I0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:N0,aomap_fragment:U0,aomap_pars_fragment:O0,batching_pars_vertex:F0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:H0,bsdfs:z0,iridescence_fragment:G0,bumpmap_pars_fragment:V0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:K0,color_pars_fragment:Z0,color_pars_vertex:J0,color_vertex:$0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:eg,displacementmap_pars_vertex:tg,displacementmap_vertex:ng,emissivemap_fragment:ig,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:og,envmap_fragment:ag,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:fg,fog_pars_vertex:dg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:yg,lights_pars_begin:vg,lights_toon_fragment:Sg,lights_toon_pars_fragment:Eg,lights_phong_fragment:bg,lights_phong_pars_fragment:Tg,lights_physical_fragment:wg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Ig,logdepthbuf_fragment:Pg,logdepthbuf_pars_fragment:Lg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Og,map_particle_fragment:Fg,map_particle_pars_fragment:Bg,metalnessmap_fragment:kg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:zg,morphcolor_vertex:Gg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Wg,morphtarget_vertex:Xg,normal_fragment_begin:qg,normal_fragment_maps:Yg,normal_pars_fragment:Kg,normal_pars_vertex:Zg,normal_vertex:Jg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:jg,clearcoat_normal_fragment_maps:Qg,clearcoat_pars_fragment:e1,iridescence_pars_fragment:t1,opaque_fragment:n1,packing:i1,premultiplied_alpha_fragment:s1,project_vertex:r1,dithering_fragment:o1,dithering_pars_fragment:a1,roughnessmap_fragment:l1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:h1,shadowmap_pars_vertex:u1,shadowmap_vertex:f1,shadowmask_pars_fragment:d1,skinbase_vertex:p1,skinning_pars_vertex:m1,skinning_vertex:g1,skinnormal_vertex:x1,specularmap_fragment:_1,specularmap_pars_fragment:y1,tonemapping_fragment:v1,tonemapping_pars_fragment:M1,transmission_fragment:S1,transmission_pars_fragment:E1,uv_pars_fragment:b1,uv_pars_vertex:T1,uv_vertex:w1,worldpos_vertex:A1,background_vert:R1,background_frag:C1,backgroundCube_vert:I1,backgroundCube_frag:P1,cube_vert:L1,cube_frag:D1,depth_vert:N1,depth_frag:U1,distanceRGBA_vert:O1,distanceRGBA_frag:F1,equirect_vert:B1,equirect_frag:k1,linedashed_vert:H1,linedashed_frag:z1,meshbasic_vert:G1,meshbasic_frag:V1,meshlambert_vert:W1,meshlambert_frag:X1,meshmatcap_vert:q1,meshmatcap_frag:Y1,meshnormal_vert:K1,meshnormal_frag:Z1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:j1,meshphysical_frag:Q1,meshtoon_vert:ex,meshtoon_frag:tx,points_vert:nx,points_frag:ix,shadow_vert:sx,shadow_frag:rx,sprite_vert:ox,sprite_frag:ax},Se={common:{diffuse:{value:new we(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new we(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new we(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new we(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},jn={basic:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Wt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new we(0)},specular:{value:new we(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Wt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new we(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Wt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new we(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Wt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Wt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Wt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Wt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Wt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Wt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Wt([Se.common,Se.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Wt([Se.lights,Se.fog,{color:{value:new we(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};jn.physical={uniforms:Wt([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new we(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new we(0)},specularColor:{value:new we(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};Al={r:0,b:0,g:0},gs=new un,lx=new qe;lr=4,yd=[.125,.215,.35,.446,.526,.582],ys=20,_h=new us,vd=new we,yh=null,vh=0,Mh=0,Sh=!1,_s=(1+Math.sqrt(5))/2,ar=1/_s,Md=[new D(-_s,ar,0),new D(_s,ar,0),new D(-ar,0,_s),new D(ar,0,_s),new D(0,_s,-ar),new D(0,_s,ar),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],mx=new D,Il=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mx}=r;yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,vh,Mh),this._renderer.xr.enabled=Sh,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),vh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Zt,minFilter:Zt,generateMipmaps:!1,type:nr,format:xn,colorSpace:Ht,depthBuffer:!1},s=Sd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gx(r)),this._blurMaterial=xx(r,e,t)}return s}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,_h)}_sceneToCubeUV(e,t,n,s,r){let l=new Pt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(vd),h.toneMapping=Ei,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new tt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),m=new Oe(new Vn,x),g=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,g=!0):(x.color.copy(vd),g=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let T=this._cubeSize;Rl(s,_*T,v>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=y}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===fs||e.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ed());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Rl(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,_h)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Md[(s-r-1)%Md.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Oe(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ys-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let g=[],y=0;for(let R=0;R<ys;++R){let b=R/x,M=Math.exp(-b*b/2);g.push(M),R===0?y+=M:R<m&&(y+=2*M)}for(let R=0;R<g.length;R++)g[R]=g[R]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-n;let _=this._sizeLods[s],T=3*_*(s>v-lr?s-v+lr:0),E=4*(this._cubeSize-_);Rl(t,T,E,3*_,2*_),l.setRenderTarget(t),l.render(h,_h)}};Vd=new Nt,Td=new Vr(1,1),Wd=new Lr,Xd=new pa,qd=new Fr,wd=[],Ad=[],Rd=new Float32Array(16),Cd=new Float32Array(9),Id=new Float32Array(4);bh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Wx(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Eh=/(\w+)(\])?(\[|\.)?/g;cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);u_(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};f_=37297,d_=0;Dd=new Ze;Cl=new D;S_=/^[ \t]*#include +<([\w\d./]+)>/gm;E_=new Map;T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;D_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=D_++,this.code=e,this.usedTimes=0}};H_=0;W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;Y_={[Oa]:Fa,[Ba]:za,[ka]:Ga,[ji]:Ha,[Fa]:Oa,[za]:Ba,[Ga]:ka,[Ha]:ji};$_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:$_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends ui{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ih,g={},y=t.getContextAttributes(),v=null,_=null,T=[],E=[],R=new pe,b=null,M=new Pt;M.viewport=new at;let S=new Pt;S.viewport=new at;let w=[M,S],I=new Da,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let N=T[U];return N===void 0&&(N=new Ws,T[U]=N),N.getTargetRaySpace()},this.getControllerGrip=function(U){let N=T[U];return N===void 0&&(N=new Ws,T[U]=N),N.getGripSpace()},this.getHand=function(U){let N=T[U];return N===void 0&&(N=new Ws,T[U]=N),N.getHandSpace()};function G(U){let N=E.indexOf(U.inputSource);if(N===-1)return;let H=T[N];H!==void 0&&(H.update(U.inputSource,U.frame,c||o),H.dispatchEvent({type:U.type,data:U.inputSource}))}function W(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ie);for(let U=0;U<T.length;U++){let N=E[U];N!==null&&(E[U]=null,T[U].disconnect(N))}F=null,k=null,m.reset();for(let U in g)delete g[U];e.setRenderTarget(v),d=null,f=null,h=null,s=null,_=null,$.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){a=U,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ie),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,O=null,Y=null;y.depth&&(Y=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=y.stencil?sr:Hs,O=y.stencil?ir:zi);let ae={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Gn(f.textureWidth,f.textureHeight,{format:xn,type:Nn,depthTexture:new Vr(f.textureWidth,f.textureHeight,O,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,H),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Gn(d.framebufferWidth,d.framebufferHeight,{format:xn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(U){for(let N=0;N<U.removed.length;N++){let H=U.removed[N],O=E.indexOf(H);O>=0&&(E[O]=null,T[O].disconnect(H))}for(let N=0;N<U.added.length;N++){let H=U.added[N],O=E.indexOf(H);if(O===-1){for(let ae=0;ae<T.length;ae++)if(ae>=E.length){E.push(H),O=ae;break}else if(E[ae]===null){E[ae]=H,O=ae;break}if(O===-1)break}let Y=T[O];Y&&Y.connect(H)}}let J=new D,ue=new D;function ge(U,N,H){J.setFromMatrixPosition(N.matrixWorld),ue.setFromMatrixPosition(H.matrixWorld);let O=J.distanceTo(ue),Y=N.projectionMatrix.elements,ae=H.projectionMatrix.elements,se=Y[14]/(Y[10]-1),P=Y[14]/(Y[10]+1),j=(Y[9]+1)/Y[5],V=(Y[9]-1)/Y[5],K=(Y[8]-1)/Y[0],Z=(ae[8]+1)/ae[0],oe=se*K,re=se*Z,ce=O/(-K+Z),Ne=ce*-K;if(N.matrixWorld.decompose(U.position,U.quaternion,U.scale),U.translateX(Ne),U.translateZ(ce),U.matrixWorld.compose(U.position,U.quaternion,U.scale),U.matrixWorldInverse.copy(U.matrixWorld).invert(),Y[10]===-1)U.projectionMatrix.copy(N.projectionMatrix),U.projectionMatrixInverse.copy(N.projectionMatrixInverse);else{let Ie=se+ce,L=P+ce,A=oe-Ne,q=re+(O-Ne),te=j*P/L*Ie,he=V*P/L*Ie;U.projectionMatrix.makePerspective(A,q,te,he,Ie,L),U.projectionMatrixInverse.copy(U.projectionMatrix).invert()}}function ve(U,N){N===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(N.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let N=U.near,H=U.far;m.texture!==null&&(m.depthNear>0&&(N=m.depthNear),m.depthFar>0&&(H=m.depthFar)),I.near=S.near=M.near=N,I.far=S.far=M.far=H,(F!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),F=I.near,k=I.far),I.layers.mask=U.layers.mask|6,M.layers.mask=I.layers.mask&3,S.layers.mask=I.layers.mask&5;let O=U.parent,Y=I.cameras;ve(I,O);for(let ae=0;ae<Y.length;ae++)ve(Y[ae],O);Y.length===2?ge(I,M,S):I.projectionMatrix.copy(M.projectionMatrix),Be(U,I,O)};function Be(U,N,H){H===null?U.matrix.copy(N.matrixWorld):(U.matrix.copy(H.matrixWorld),U.matrix.invert(),U.matrix.multiply(N.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(N.projectionMatrix),U.projectionMatrixInverse.copy(N.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=ts*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(U){return g[U]};let We=null;function je(U,N){if(u=N.getViewerPose(c||o),p=N,u!==null){let H=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let O=!1;H.length!==I.cameras.length&&(I.cameras.length=0,O=!0);for(let P=0;P<H.length;P++){let j=H[P],V=null;if(d!==null)V=d.getViewport(j);else{let Z=h.getViewSubImage(f,j);V=Z.viewport,P===0&&(e.setRenderTargetTextures(_,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(_))}let K=w[P];K===void 0&&(K=new Pt,K.layers.enable(P),K.viewport=new at,w[P]=K),K.matrix.fromArray(j.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(j.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(V.x,V.y,V.width,V.height),P===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),O===!0&&I.cameras.push(K)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let P=h.getDepthInformation(H[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(Y&&Y.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<H.length;P++){let j=H[P].camera;if(j){let V=g[j];V||(V=new Wr,g[j]=V);let K=h.getCameraImage(j);V.sourceTexture=K}}}}for(let H=0;H<T.length;H++){let O=E[H],Y=T[H];O!==null&&Y!==void 0&&Y.update(O,N,c||o)}We&&We(U,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),p=null}let $=new Gd;$.setAnimationLoop(je),this.setAnimationLoop=function(U){We=U},this.dispose=function(){}}},xs=new un,Q_=new qe;Pl=class{constructor(e={}){let{canvas:t=cd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=ht;let E=0,R=0,b=null,M=-1,S=null,w=new at,I=new at,F=null,k=new we(0),G=0,W=t.width,ie=t.height,J=1,ue=null,ge=null,ve=new at(0,0,W,ie),Be=new at(0,0,W,ie),We=!1,je=new Ks,$=!1,U=!1,N=new qe,H=new D,O=new at,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function se(){return b===null?J:1}let P=n;function j(C,z){return t.getContext(C,z)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Na}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",de,!1),P===null){let z="webgl2";if(P=j(z,C),P===null)throw j(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let V,K,Z,oe,re,ce,Ne,Ie,L,A,q,te,he,ne,Ue,_e,Pe,Le,fe,Te,Ve,Fe,Ee,Je;function B(){V=new yx(P),V.init(),Fe=new J_(P,V),K=new fx(P,V,e,Fe),Z=new K_(P,V),K.reversedDepthBuffer&&f&&Z.buffers.depth.setReversed(!0),oe=new Sx(P),re=new U_,ce=new Z_(P,V,Z,re,K,Fe,oe),Ne=new px(_),Ie=new _x(_),L=new R0(P),Ee=new hx(P,L),A=new vx(P,L,oe,Ee),q=new bx(P,A,L,oe),fe=new Ex(P,K,ce),_e=new dx(re),te=new N_(_,Ne,Ie,V,K,Ee,_e),he=new ey(_,re),ne=new F_,Ue=new V_(V),Le=new cx(_,Ne,Ie,Z,q,d,l),Pe=new q_(_,q,K),Je=new ty(P,oe,K,Z),Te=new ux(P,V,oe),Ve=new Mx(P,V,oe),oe.programs=te.programs,_.capabilities=K,_.extensions=V,_.properties=re,_.renderLists=ne,_.shadowMap=Pe,_.state=Z,_.info=oe}B();let xe=new Ph(_,P);this.xr=xe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=V.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=V.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(C){C!==void 0&&(J=C,this.setSize(W,ie,!1))},this.getSize=function(C){return C.set(W,ie)},this.setSize=function(C,z,Q=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,ie=z,t.width=Math.floor(C*J),t.height=Math.floor(z*J),Q===!0&&(t.style.width=C+"px",t.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(W*J,ie*J).floor()},this.setDrawingBufferSize=function(C,z,Q){W=C,ie=z,J=Q,t.width=Math.floor(C*Q),t.height=Math.floor(z*Q),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,z,Q,ee){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,z,Q,ee),Z.viewport(w.copy(ve).multiplyScalar(J).round())},this.getScissor=function(C){return C.copy(Be)},this.setScissor=function(C,z,Q,ee){C.isVector4?Be.set(C.x,C.y,C.z,C.w):Be.set(C,z,Q,ee),Z.scissor(I.copy(Be).multiplyScalar(J).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(C){Z.setScissorTest(We=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){ge=C},this.getClearColor=function(C){return C.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,Q=!0){let ee=0;if(C){let X=!1;if(b!==null){let me=b.texture.format;X=me===$a||me===Ja||me===Za}if(X){let me=b.texture.type,be=me===Nn||me===zi||me===tr||me===ir||me===Ya||me===Ka,Ce=Le.getClearColor(),Ae=Le.getClearAlpha(),Ge=Ce.r,Xe=Ce.g,ke=Ce.b;be?(p[0]=Ge,p[1]=Xe,p[2]=ke,p[3]=Ae,P.clearBufferuiv(P.COLOR,0,p)):(x[0]=Ge,x[1]=Xe,x[2]=ke,x[3]=Ae,P.clearBufferiv(P.COLOR,0,x))}else ee|=P.COLOR_BUFFER_BIT}z&&(ee|=P.DEPTH_BUFFER_BIT),Q&&(ee|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Le.dispose(),ne.dispose(),Ue.dispose(),re.dispose(),Ne.dispose(),Ie.dispose(),q.dispose(),Ee.dispose(),Je.dispose(),te.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Fn),xe.removeEventListener("sessionend",Cu),Xi.stop()};function ye(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let C=oe.autoReset,z=Pe.enabled,Q=Pe.autoUpdate,ee=Pe.needsUpdate,X=Pe.type;B(),oe.autoReset=C,Pe.enabled=z,Pe.autoUpdate=Q,Pe.needsUpdate=ee,Pe.type=X}function de(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function le(C){let z=C.target;z.removeEventListener("dispose",le),De(z)}function De(C){Ke(C),re.remove(C)}function Ke(C){let z=re.get(C).programs;z!==void 0&&(z.forEach(function(Q){te.releaseProgram(Q)}),C.isShaderMaterial&&te.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,Q,ee,X,me){z===null&&(z=Y);let be=X.isMesh&&X.matrixWorld.determinant()<0,Ce=zp(C,z,Q,ee,X);Z.setMaterial(ee,be);let Ae=Q.index,Ge=1;if(ee.wireframe===!0){if(Ae=A.getWireframeAttribute(Q),Ae===void 0)return;Ge=2}let Xe=Q.drawRange,ke=Q.attributes.position,it=Xe.start*Ge,mt=(Xe.start+Xe.count)*Ge;me!==null&&(it=Math.max(it,me.start*Ge),mt=Math.min(mt,(me.start+me.count)*Ge)),Ae!==null?(it=Math.max(it,0),mt=Math.min(mt,Ae.count)):ke!=null&&(it=Math.max(it,0),mt=Math.min(mt,ke.count));let At=mt-it;if(At<0||At===1/0)return;Ee.setup(X,ee,Ce,Q,Ae);let Mt,xt=Te;if(Ae!==null&&(Mt=L.get(Ae),xt=Ve,xt.setIndex(Mt)),X.isMesh)ee.wireframe===!0?(Z.setLineWidth(ee.wireframeLinewidth*se()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(X.isLine){let He=ee.linewidth;He===void 0&&(He=1),Z.setLineWidth(He*se()),X.isLineSegments?xt.setMode(P.LINES):X.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else X.isPoints?xt.setMode(P.POINTS):X.isSprite&&xt.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Gs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))xt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,bt=X._multiDrawCounts,ot=X._multiDrawCount,rn=Ae?L.get(Ae).bytesPerElement:1,Ss=re.get(ee).currentProgram.getUniforms();for(let on=0;on<ot;on++)Ss.setValue(P,"_gl_DrawID",on),xt.render(He[on]/rn,bt[on])}else if(X.isInstancedMesh)xt.renderInstances(it,At,X.count);else if(Q.isInstancedBufferGeometry){let He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,bt=Math.min(Q.instanceCount,He);xt.renderInstances(it,At,bt)}else xt.render(it,At)};function vt(C,z,Q){C.transparent===!0&&C.side===St&&C.forceSinglePass===!1?(C.side=$t,C.needsUpdate=!0,Io(C,z,Q),C.side=cn,C.needsUpdate=!0,Io(C,z,Q),C.side=St):Io(C,z,Q)}this.compile=function(C,z,Q=null){Q===null&&(Q=C),g=Ue.get(Q),g.init(z),v.push(g),Q.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),C!==Q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let ee=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let me=X.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){let Ce=me[be];vt(Ce,Q,X),ee.add(Ce)}else vt(me,Q,X),ee.add(me)}),g=v.pop(),ee},this.compileAsync=function(C,z,Q=null){let ee=this.compile(C,z,Q);return new Promise(X=>{function me(){if(ee.forEach(function(be){re.get(be).currentProgram.isReady()&&ee.delete(be)}),ee.size===0){X(C);return}setTimeout(me,10)}V.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let ft=null;function ti(C){ft&&ft(C)}function Fn(){Xi.stop()}function Cu(){Xi.start()}let Xi=new Gd;Xi.setAnimationLoop(ti),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(C){ft=C,xe.setAnimationLoop(C),C===null?Xi.stop():Xi.start()},xe.addEventListener("sessionstart",Fn),xe.addEventListener("sessionend",Cu),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(z),z=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,z,b),g=Ue.get(C,v.length),g.init(z),v.push(g),N.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),je.setFromProjectionMatrix(N,In,z.reversedDepth),U=this.localClippingEnabled,$=_e.init(this.clippingPlanes,U),m=ne.get(C,y.length),m.init(),y.push(m),xe.enabled===!0&&xe.isPresenting===!0){let me=_.xr.getDepthSensingMesh();me!==null&&ec(me,z,-1/0,_.sortObjects)}ec(C,z,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(ue,ge),ae=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,ae&&Le.addToRenderList(m,C),this.info.render.frame++,$===!0&&_e.beginShadows();let Q=g.state.shadowsArray;Pe.render(Q,C,z),$===!0&&_e.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=m.opaque,X=m.transmissive;if(g.setupLights(),z.isArrayCamera){let me=z.cameras;if(X.length>0)for(let be=0,Ce=me.length;be<Ce;be++){let Ae=me[be];Pu(ee,X,C,Ae)}ae&&Le.render(C);for(let be=0,Ce=me.length;be<Ce;be++){let Ae=me[be];Iu(m,C,Ae,Ae.viewport)}}else X.length>0&&Pu(ee,X,C,z),ae&&Le.render(C),Iu(m,C,z);b!==null&&R===0&&(ce.updateMultisampleRenderTarget(b),ce.updateRenderTargetMipmap(b)),C.isScene===!0&&C.onAfterRender(_,C,z),Ee.resetDefaultState(),M=-1,S=null,v.pop(),v.length>0?(g=v[v.length-1],$===!0&&_e.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ec(C,z,Q,ee){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)Q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||je.intersectsSprite(C)){ee&&O.setFromMatrixPosition(C.matrixWorld).applyMatrix4(N);let be=q.update(C),Ce=C.material;Ce.visible&&m.push(C,be,Ce,Q,O.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||je.intersectsObject(C))){let be=q.update(C),Ce=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),O.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),O.copy(be.boundingSphere.center)),O.applyMatrix4(C.matrixWorld).applyMatrix4(N)),Array.isArray(Ce)){let Ae=be.groups;for(let Ge=0,Xe=Ae.length;Ge<Xe;Ge++){let ke=Ae[Ge],it=Ce[ke.materialIndex];it&&it.visible&&m.push(C,be,it,Q,O.z,ke)}}else Ce.visible&&m.push(C,be,Ce,Q,O.z,null)}}let me=C.children;for(let be=0,Ce=me.length;be<Ce;be++)ec(me[be],z,Q,ee)}function Iu(C,z,Q,ee){let X=C.opaque,me=C.transmissive,be=C.transparent;g.setupLightsView(Q),$===!0&&_e.setGlobalState(_.clippingPlanes,Q),ee&&Z.viewport(w.copy(ee)),X.length>0&&Co(X,z,Q),me.length>0&&Co(me,z,Q),be.length>0&&Co(be,z,Q),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Pu(C,z,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new Gn(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?nr:Nn,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let me=g.state.transmissionRenderTarget[ee.id],be=ee.viewport||w;me.setSize(be.z*_.transmissionResolutionScale,be.w*_.transmissionResolutionScale);let Ce=_.getRenderTarget(),Ae=_.getActiveCubeFace(),Ge=_.getActiveMipmapLevel();_.setRenderTarget(me),_.getClearColor(k),G=_.getClearAlpha(),G<1&&_.setClearColor(16777215,.5),_.clear(),ae&&Le.render(Q);let Xe=_.toneMapping;_.toneMapping=Ei;let ke=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),$===!0&&_e.setGlobalState(_.clippingPlanes,ee),Co(C,Q,ee),ce.updateMultisampleRenderTarget(me),ce.updateRenderTargetMipmap(me),V.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let mt=0,At=z.length;mt<At;mt++){let Mt=z[mt],xt=Mt.object,He=Mt.geometry,bt=Mt.material,ot=Mt.group;if(bt.side===St&&xt.layers.test(ee.layers)){let rn=bt.side;bt.side=$t,bt.needsUpdate=!0,Lu(xt,Q,ee,He,bt,ot),bt.side=rn,bt.needsUpdate=!0,it=!0}}it===!0&&(ce.updateMultisampleRenderTarget(me),ce.updateRenderTargetMipmap(me))}_.setRenderTarget(Ce,Ae,Ge),_.setClearColor(k,G),ke!==void 0&&(ee.viewport=ke),_.toneMapping=Xe}function Co(C,z,Q){let ee=z.isScene===!0?z.overrideMaterial:null;for(let X=0,me=C.length;X<me;X++){let be=C[X],Ce=be.object,Ae=be.geometry,Ge=be.group,Xe=be.material;Xe.allowOverride===!0&&ee!==null&&(Xe=ee),Ce.layers.test(Q.layers)&&Lu(Ce,z,Q,Ae,Xe,Ge)}}function Lu(C,z,Q,ee,X,me){C.onBeforeRender(_,z,Q,ee,X,me),C.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(_,z,Q,ee,C,me),X.transparent===!0&&X.side===St&&X.forceSinglePass===!1?(X.side=$t,X.needsUpdate=!0,_.renderBufferDirect(Q,z,ee,X,C,me),X.side=cn,X.needsUpdate=!0,_.renderBufferDirect(Q,z,ee,X,C,me),X.side=St):_.renderBufferDirect(Q,z,ee,X,C,me),C.onAfterRender(_,z,Q,ee,X,me)}function Io(C,z,Q){z.isScene!==!0&&(z=Y);let ee=re.get(C),X=g.state.lights,me=g.state.shadowsArray,be=X.state.version,Ce=te.getParameters(C,X.state,me,z,Q),Ae=te.getProgramCacheKey(Ce),Ge=ee.programs;ee.environment=C.isMeshStandardMaterial?z.environment:null,ee.fog=z.fog,ee.envMap=(C.isMeshStandardMaterial?Ie:Ne).get(C.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",le),Ge=new Map,ee.programs=Ge);let Xe=Ge.get(Ae);if(Xe!==void 0){if(ee.currentProgram===Xe&&ee.lightsStateVersion===be)return Nu(C,Ce),Xe}else Ce.uniforms=te.getUniforms(C),C.onBeforeCompile(Ce,_),Xe=te.acquireProgram(Ce,Ae),Ge.set(Ae,Xe),ee.uniforms=Ce.uniforms;let ke=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=_e.uniform),Nu(C,Ce),ee.needsLights=Vp(C),ee.lightsStateVersion=be,ee.needsLights&&(ke.ambientLightColor.value=X.state.ambient,ke.lightProbe.value=X.state.probe,ke.directionalLights.value=X.state.directional,ke.directionalLightShadows.value=X.state.directionalShadow,ke.spotLights.value=X.state.spot,ke.spotLightShadows.value=X.state.spotShadow,ke.rectAreaLights.value=X.state.rectArea,ke.ltc_1.value=X.state.rectAreaLTC1,ke.ltc_2.value=X.state.rectAreaLTC2,ke.pointLights.value=X.state.point,ke.pointLightShadows.value=X.state.pointShadow,ke.hemisphereLights.value=X.state.hemi,ke.directionalShadowMap.value=X.state.directionalShadowMap,ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ke.spotShadowMap.value=X.state.spotShadowMap,ke.spotLightMatrix.value=X.state.spotLightMatrix,ke.spotLightMap.value=X.state.spotLightMap,ke.pointShadowMap.value=X.state.pointShadowMap,ke.pointShadowMatrix.value=X.state.pointShadowMatrix),ee.currentProgram=Xe,ee.uniformsList=null,Xe}function Du(C){if(C.uniformsList===null){let z=C.currentProgram.getUniforms();C.uniformsList=cr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function Nu(C,z){let Q=re.get(C);Q.outputColorSpace=z.outputColorSpace,Q.batching=z.batching,Q.batchingColor=z.batchingColor,Q.instancing=z.instancing,Q.instancingColor=z.instancingColor,Q.instancingMorph=z.instancingMorph,Q.skinning=z.skinning,Q.morphTargets=z.morphTargets,Q.morphNormals=z.morphNormals,Q.morphColors=z.morphColors,Q.morphTargetsCount=z.morphTargetsCount,Q.numClippingPlanes=z.numClippingPlanes,Q.numIntersection=z.numClipIntersection,Q.vertexAlphas=z.vertexAlphas,Q.vertexTangents=z.vertexTangents,Q.toneMapping=z.toneMapping}function zp(C,z,Q,ee,X){z.isScene!==!0&&(z=Y),ce.resetTextureUnits();let me=z.fog,be=ee.isMeshStandardMaterial?z.environment:null,Ce=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:Ht,Ae=(ee.isMeshStandardMaterial?Ie:Ne).get(ee.envMap||be),Ge=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Xe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!Q.morphAttributes.position,it=!!Q.morphAttributes.normal,mt=!!Q.morphAttributes.color,At=Ei;ee.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(At=_.toneMapping);let Mt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xt=Mt!==void 0?Mt.length:0,He=re.get(ee),bt=g.state.lights;if($===!0&&(U===!0||C!==S)){let Yt=C===S&&ee.id===M;_e.setState(ee,C,Yt)}let ot=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==bt.state.version||He.outputColorSpace!==Ce||X.isBatchedMesh&&He.batching===!1||!X.isBatchedMesh&&He.batching===!0||X.isBatchedMesh&&He.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&He.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&He.instancing===!1||!X.isInstancedMesh&&He.instancing===!0||X.isSkinnedMesh&&He.skinning===!1||!X.isSkinnedMesh&&He.skinning===!0||X.isInstancedMesh&&He.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&He.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&He.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&He.instancingMorph===!1&&X.morphTexture!==null||He.envMap!==Ae||ee.fog===!0&&He.fog!==me||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==_e.numPlanes||He.numIntersection!==_e.numIntersection)||He.vertexAlphas!==Ge||He.vertexTangents!==Xe||He.morphTargets!==ke||He.morphNormals!==it||He.morphColors!==mt||He.toneMapping!==At||He.morphTargetsCount!==xt)&&(ot=!0):(ot=!0,He.__version=ee.version);let rn=He.currentProgram;ot===!0&&(rn=Io(ee,z,X));let Ss=!1,on=!1,xr=!1,Tt=rn.getUniforms(),yn=He.uniforms;if(Z.useProgram(rn.program)&&(Ss=!0,on=!0,xr=!0),ee.id!==M&&(M=ee.id,on=!0),Ss||S!==C){Z.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Tt.setValue(P,"projectionMatrix",C.projectionMatrix),Tt.setValue(P,"viewMatrix",C.matrixWorldInverse);let jt=Tt.map.cameraPosition;jt!==void 0&&jt.setValue(P,H.setFromMatrixPosition(C.matrixWorld)),K.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),S!==C&&(S=C,on=!0,xr=!0)}if(X.isSkinnedMesh){Tt.setOptional(P,X,"bindMatrix"),Tt.setOptional(P,X,"bindMatrixInverse");let Yt=X.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Tt.setValue(P,"boneTexture",Yt.boneTexture,ce))}X.isBatchedMesh&&(Tt.setOptional(P,X,"batchingTexture"),Tt.setValue(P,"batchingTexture",X._matricesTexture,ce),Tt.setOptional(P,X,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",X._indirectTexture,ce),Tt.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",X._colorsTexture,ce));let vn=Q.morphAttributes;if((vn.position!==void 0||vn.normal!==void 0||vn.color!==void 0)&&fe.update(X,Q,rn),(on||He.receiveShadow!==X.receiveShadow)&&(He.receiveShadow=X.receiveShadow,Tt.setValue(P,"receiveShadow",X.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(yn.envMap.value=Ae,yn.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&z.environment!==null&&(yn.envMapIntensity.value=z.environmentIntensity),on&&(Tt.setValue(P,"toneMappingExposure",_.toneMappingExposure),He.needsLights&&Gp(yn,xr),me&&ee.fog===!0&&he.refreshFogUniforms(yn,me),he.refreshMaterialUniforms(yn,ee,J,ie,g.state.transmissionRenderTarget[C.id]),cr.upload(P,Du(He),yn,ce)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(cr.upload(P,Du(He),yn,ce),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Tt.setValue(P,"center",X.center),Tt.setValue(P,"modelViewMatrix",X.modelViewMatrix),Tt.setValue(P,"normalMatrix",X.normalMatrix),Tt.setValue(P,"modelMatrix",X.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Yt=ee.uniformsGroups;for(let jt=0,tc=Yt.length;jt<tc;jt++){let qi=Yt[jt];Je.update(qi,rn),Je.bind(qi,rn)}}return rn}function Gp(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Vp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(C,z,Q){let ee=re.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),re.get(C.texture).__webglTexture=z,re.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Q,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){let Q=re.get(C);Q.__webglFramebuffer=z,Q.__useDefaultFramebuffer=z===void 0};let Wp=P.createFramebuffer();this.setRenderTarget=function(C,z=0,Q=0){b=C,E=z,R=Q;let ee=!0,X=null,me=!1,be=!1;if(C){let Ae=re.get(C);if(Ae.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(P.FRAMEBUFFER,null),ee=!1;else if(Ae.__webglFramebuffer===void 0)ce.setupRenderTarget(C);else if(Ae.__hasExternalTextures)ce.rebindTextures(C,re.get(C.texture).__webglTexture,re.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ke=C.depthTexture;if(Ae.__boundDepthTexture!==ke){if(ke!==null&&re.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(C)}}let Ge=C.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(be=!0);let Xe=re.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[z])?X=Xe[z][Q]:X=Xe[z],me=!0):C.samples>0&&ce.useMultisampledRTT(C)===!1?X=re.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[Q]:X=Xe,w.copy(C.viewport),I.copy(C.scissor),F=C.scissorTest}else w.copy(ve).multiplyScalar(J).floor(),I.copy(Be).multiplyScalar(J).floor(),F=We;if(Q!==0&&(X=Wp),Z.bindFramebuffer(P.FRAMEBUFFER,X)&&ee&&Z.drawBuffers(C,X),Z.viewport(w),Z.scissor(I),Z.setScissorTest(F),me){let Ae=re.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,Q)}else if(be){let Ae=z;for(let Ge=0;Ge<C.textures.length;Ge++){let Xe=re.get(C.textures[Ge]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Ge,Xe.__webglTexture,Q,Ae)}}else if(C!==null&&Q!==0){let Ae=re.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ae.__webglTexture,Q)}M=-1},this.readRenderTargetPixels=function(C,z,Q,ee,X,me,be,Ce=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae){Z.bindFramebuffer(P.FRAMEBUFFER,Ae);try{let Ge=C.textures[Ce],Xe=Ge.format,ke=Ge.type;if(!K.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-ee&&Q>=0&&Q<=C.height-X&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce),P.readPixels(z,Q,ee,X,Fe.convert(Xe),Fe.convert(ke),me))}finally{let Ge=b!==null?re.get(b).__webglFramebuffer:null;Z.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,z,Q,ee,X,me,be,Ce=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=re.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Ae=Ae[be]),Ae)if(z>=0&&z<=C.width-ee&&Q>=0&&Q<=C.height-X){Z.bindFramebuffer(P.FRAMEBUFFER,Ae);let Ge=C.textures[Ce],Xe=Ge.format,ke=Ge.type;if(!K.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.bufferData(P.PIXEL_PACK_BUFFER,me.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ce),P.readPixels(z,Q,ee,X,Fe.convert(Xe),Fe.convert(ke),0);let mt=b!==null?re.get(b).__webglFramebuffer:null;Z.bindFramebuffer(P.FRAMEBUFFER,mt);let At=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await hd(P,At,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,it),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,me),P.deleteBuffer(it),P.deleteSync(At),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,Q=0){let ee=Math.pow(2,-Q),X=Math.floor(C.image.width*ee),me=Math.floor(C.image.height*ee),be=z!==null?z.x:0,Ce=z!==null?z.y:0;ce.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,Q,0,0,be,Ce,X,me),Z.unbindTexture()};let Xp=P.createFramebuffer(),qp=P.createFramebuffer();this.copyTextureToTexture=function(C,z,Q=null,ee=null,X=0,me=null){me===null&&(X!==0?(Gs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=X,X=0):me=0);let be,Ce,Ae,Ge,Xe,ke,it,mt,At,Mt=C.isCompressedTexture?C.mipmaps[me]:C.image;if(Q!==null)be=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,Ae=Q.isBox3?Q.max.z-Q.min.z:1,Ge=Q.min.x,Xe=Q.min.y,ke=Q.isBox3?Q.min.z:0;else{let vn=Math.pow(2,-X);be=Math.floor(Mt.width*vn),Ce=Math.floor(Mt.height*vn),C.isDataArrayTexture?Ae=Mt.depth:C.isData3DTexture?Ae=Math.floor(Mt.depth*vn):Ae=1,Ge=0,Xe=0,ke=0}ee!==null?(it=ee.x,mt=ee.y,At=ee.z):(it=0,mt=0,At=0);let xt=Fe.convert(z.format),He=Fe.convert(z.type),bt;z.isData3DTexture?(ce.setTexture3D(z,0),bt=P.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ce.setTexture2DArray(z,0),bt=P.TEXTURE_2D_ARRAY):(ce.setTexture2D(z,0),bt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);let ot=P.getParameter(P.UNPACK_ROW_LENGTH),rn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ss=P.getParameter(P.UNPACK_SKIP_PIXELS),on=P.getParameter(P.UNPACK_SKIP_ROWS),xr=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ge),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ke);let Tt=C.isDataArrayTexture||C.isData3DTexture,yn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){let vn=re.get(C),Yt=re.get(z),jt=re.get(vn.__renderTarget),tc=re.get(Yt.__renderTarget);Z.bindFramebuffer(P.READ_FRAMEBUFFER,jt.__webglFramebuffer),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,tc.__webglFramebuffer);for(let qi=0;qi<Ae;qi++)Tt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,re.get(C).__webglTexture,X,ke+qi),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,re.get(z).__webglTexture,me,At+qi)),P.blitFramebuffer(Ge,Xe,be,Ce,it,mt,be,Ce,P.DEPTH_BUFFER_BIT,P.NEAREST);Z.bindFramebuffer(P.READ_FRAMEBUFFER,null),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||re.has(C)){let vn=re.get(C),Yt=re.get(z);Z.bindFramebuffer(P.READ_FRAMEBUFFER,Xp),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,qp);for(let jt=0;jt<Ae;jt++)Tt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vn.__webglTexture,X,ke+jt):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vn.__webglTexture,X),yn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,me,At+jt):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,me),X!==0?P.blitFramebuffer(Ge,Xe,be,Ce,it,mt,be,Ce,P.COLOR_BUFFER_BIT,P.NEAREST):yn?P.copyTexSubImage3D(bt,me,it,mt,At+jt,Ge,Xe,be,Ce):P.copyTexSubImage2D(bt,me,it,mt,Ge,Xe,be,Ce);Z.bindFramebuffer(P.READ_FRAMEBUFFER,null),Z.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else yn?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(bt,me,it,mt,At,be,Ce,Ae,xt,He,Mt.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(bt,me,it,mt,At,be,Ce,Ae,xt,Mt.data):P.texSubImage3D(bt,me,it,mt,At,be,Ce,Ae,xt,He,Mt):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,me,it,mt,be,Ce,xt,He,Mt.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,me,it,mt,Mt.width,Mt.height,xt,Mt.data):P.texSubImage2D(P.TEXTURE_2D,me,it,mt,be,Ce,xt,He,Mt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ot),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,rn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ss),P.pixelStorei(P.UNPACK_SKIP_ROWS,on),P.pixelStorei(P.UNPACK_SKIP_IMAGES,xr),me===0&&z.generateMipmaps&&P.generateMipmap(bt),Z.unbindTexture()},this.initRenderTarget=function(C){re.get(C).__webglFramebuffer===void 0&&ce.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ce.setTextureCube(C,0):C.isData3DTexture?ce.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ce.setTexture2DArray(C,0):ce.setTexture2D(C,0),Z.unbindTexture()},this.resetState=function(){E=0,R=0,b=null,Z.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}});function Gh(i,e){if(e===ah)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===or||e===go){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===or)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var hp=Po(()=>{Un()});var gp={};Qp(gp,{GLTFLoader:()=>qh});function _y(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function My(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new gi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:cn})),i.DefaultMaterial}function Ms(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Sy(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Ey(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function by(i){let e,t=i.extensions&&i.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xh(t.attributes):e=i.indices+":"+Xh(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Xh(i.targets[n]);return e}function Xh(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ty(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function Ay(i,e,t){let n=e.attributes,s=new hn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let u=xu(pr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){let x=xu(pr[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Qt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function pp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=gu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return st.workingColorSpace!==Ht&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${st.workingColorSpace}" not supported.`),ei(i,e),Ay(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Sy(i,e.targets,t):i})}var qh,nt,Yh,Kh,Zh,Jh,$h,jh,Qh,eu,tu,nu,iu,su,ru,ou,au,lu,cu,hu,mp,Mo,up,uu,fu,du,pu,Hl,yy,mu,Tn,pr,fp,dp,Vh,gu,Wi,vy,Wh,wy,_u,xp=Po(()=>{Un();hp();qh=class extends Zn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jh(t)}),this.register(function(t){return new $h(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new Qh(t)}),this.register(function(t){return new eu(t)}),this.register(function(t){return new tu(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new Zh(t)}),this.register(function(t){return new iu(t)}),this.register(function(t){return new jh(t)}),this.register(function(t){return new ru(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new Yh(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new hu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Mi.extractUrlBase(e);o=Mi.resolveURL(c,this.path)}else o=Mi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Qs(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===mp){try{o[nt.KHR_BINARY_GLTF]=new uu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _u(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case nt.KHR_MATERIALS_UNLIT:o[h]=new Kh;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[h]=new fu(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[h]=new du;break;case nt.KHR_MESH_QUANTIZATION:o[h]=new pu;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yh=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new we(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Ht);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new vi(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new oo(u),c.distance=h;break;case"spot":c=new ro(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ei(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Kh=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return tt}extendParams(e,t,n){let s=[];e.color=new we(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Ht),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,ht))}return Promise.all(s)}},Zh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Jh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new pe(a,a)}return Promise.all(r)}},$h=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},jh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Qh=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new we(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Ht)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,ht)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},eu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},tu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new we().setRGB(a[0],a[1],a[2],Ht),Promise.all(r)}},nu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},iu=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new we().setRGB(a[0],a[1],a[2],Ht),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,ht)),Promise.all(r)}},su=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},ru=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:tn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},au=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lu=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cu=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,s.mode,s.filter),d})})}else return null}},hu=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Tn.TRIANGLES&&c.mode!==Tn.TRIANGLE_STRIP&&c.mode!==Tn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let p of h){let x=new qe,m=new D,g=new Lt,y=new D(1,1,1),v=new fi(p.geometry,p.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,g,y));for(let _ in l)if(_==="_COLOR_0"){let T=l[_];v.instanceColor=new Wn(T.array,T.itemSize,T.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&p.geometry.setAttribute(_,l[_]);Et.prototype.copy.call(v,p),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},mp="glTF",Mo=12,up={JSON:1313821514,BIN:5130562},uu=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Mo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==mp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Mo,r=new DataView(e,Mo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===up.JSON){let c=new Uint8Array(e,Mo+o,a);this.content=n.decode(c)}else if(l===up.BIN){let c=Mo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=gu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=gu[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=pr[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(d){for(let p in d.attributes){let x=d.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}h(d)},a,c,Ht,f)})})}},du=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},pu=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Hl=class extends xi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,f=h*h,d=f*h,p=e*c,x=p-c,m=-2*d+3*f,g=d-f,y=1-m,v=g-f+h;for(let _=0;_!==a;_++){let T=o[x+_+a],E=o[x+_+l]*u,R=o[p+_+a],b=o[p+_]*u;r[_]=y*T+v*E+m*R+g*b}return r}},yy=new Lt,mu=class extends Hl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yy.fromArray(r).normalize().toArray(r),r}},Tn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},fp={9728:Dt,9729:Zt,9984:Xa,9985:er,9986:ps,9987:Dn},dp={33071:kn,33648:ks,10497:Bi},Vh={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Wi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vy={CUBICSPLINE:void 0,LINEAR:es,STEP:Qi},Wh={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};wy=new qe,_u=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new _y,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Jn(this.options.manager):this.textureLoader=new ao(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Qs(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ms(r,a,s),ei(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Mi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Vh[s.type],a=pr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new yt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Vh[s.type],c=pr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,m;if(d&&d!==h){let g=Math.floor(f/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,v=t.cache.get(y);v||(x=new c(a,g*d,s.count*d/u),v=new Xs(x,d/u),t.cache.add(y,v)),m=new qs(v,l,f%d/u,p)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),m=new yt(x,l,p);if(s.sparse!==void 0){let g=Vh.SCALAR,y=pr[s.sparse.indices.componentType],v=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,T=new y(o[1],v,s.sparse.count*g),E=new c(o[2],_,s.sparse.count*l);a!==null&&(m=new yt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,b=T.length;R<b;R++){let M=T[R];if(m.setX(M,E[R*l]),l>=2&&m.setY(M,E[R*l+1]),l>=3&&m.setZ(M,E[R*l+2]),l>=4&&m.setW(M,E[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=fp[f.magFilter]||Zt,u.minFilter=fp[f.minFilter]||Dn,u.wrapS=dp[f.wrapS]||Bi,u.wrapT=dp[f.wrapT]||Bi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Dt&&u.minFilter!==Zt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(x){let m=new Nt(x);m.needsUpdate=!0,f(m)}),t.load(Mi.resolveURL(h,r.path),p,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),ei(h,o),h.userData.mimeType=o.mimeType||Ty(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Pn,Jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new en,Jt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return gi}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[nt.KHR_MATERIALS_UNLIT]){let h=s[nt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new we(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Ht),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,ht)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=St);let u=r.alphaMode||Wh.OPAQUE;if(u===Wh.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wh.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new pe(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==tt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tt){let h=r.emissiveFactor;a.emissive=new we().setRGB(h[0],h[1],h[2],Ht)}return r.emissiveTexture!==void 0&&o!==tt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,ht)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ei(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ms(s,h,r),h})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return pp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=by(c),h=s[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=pp(new ut,c,t),s[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?My(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,p=u.length;d<p;d++){let x=u[d],m=o[d],g,y=c[d];if(m.mode===Tn.TRIANGLES||m.mode===Tn.TRIANGLE_STRIP||m.mode===Tn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Hr(x,y):new Oe(x,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Tn.TRIANGLE_STRIP?g.geometry=Gh(g.geometry,go):m.mode===Tn.TRIANGLE_FAN&&(g.geometry=Gh(g.geometry,or));else if(m.mode===Tn.LINES)g=new dn(x,y);else if(m.mode===Tn.LINE_STRIP)g=new ss(x,y);else if(m.mode===Tn.LINE_LOOP)g=new Gr(x,y);else if(m.mode===Tn.POINTS)g=new Ln(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ey(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ei(g,r),m.extensions&&Ms(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let d=0,p=h.length;d<p;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ms(s,h[0],r),h[0];let f=new et;r.extensions&&Ms(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=h.length;d<p;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(Ti.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new us(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ei(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new qe;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new zr(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let d=s.channels[h],p=s.samplers[d.sampler],x=d.target,m=x.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",y)),c.push(p),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],p=h[2],x=h[3],m=h[4],g=[];for(let v=0,_=f.length;v<_;v++){let T=f[v],E=d[v],R=p[v],b=x[v],M=m[v];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let S=n._createAnimationTracks(T,E,R,b,M);if(S)for(let w=0;w<S.length;w++)g.push(S[w])}let y=new io(r,void 0,g);return ei(y,s),y})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,wy)});for(let d=0,p=h.length;d<p;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Ys:c.length>1?u=new et:c.length===1?u=c[0]:u=new Et,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ei(u,r),r.extensions&&Ms(n,u,r),r.matrix!==void 0){let h=new qe;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new et;n.name&&(r.name=s.createUniqueName(n.name)),ei(r,n),n.extensions&&Ms(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of s.associations)(f instanceof Jt||f instanceof Nt)&&h.set(f,d);return u.traverse(f=>{let d=s.associations.get(f);d!=null&&h.set(f,d)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Wi[r.path]===Wi.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Wi[r.path]){case Wi.weights:c=qn;break;case Wi.rotation:c=Yn;break;case Wi.translation:case Wi.scale:c=Kn;break;default:switch(n.itemSize){case 1:c=qn;break;case 2:case 3:default:c=Kn;break}break}let u=s.interpolation!==void 0?vy[s.interpolation]:es,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let p=new c(l[f]+"."+Wi[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Yn?mu:Hl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var wp=jp((bp,Tp)=>{var Ep=function(){var i=function(y,v){var _=236,T=17,E=y,R=t[v],b=null,M=0,S=null,w=[],I={},F=function($,U){M=E*4+17,b=function(N){for(var H=new Array(N),O=0;O<N;O+=1){H[O]=new Array(N);for(var Y=0;Y<N;Y+=1)H[O][Y]=null}return H}(M),k(0,0),k(M-7,0),k(0,M-7),ie(),W(),ue($,U),E>=7&&J($),S==null&&(S=Be(E,R,w)),ge(S,U)},k=function($,U){for(var N=-1;N<=7;N+=1)if(!($+N<=-1||M<=$+N))for(var H=-1;H<=7;H+=1)U+H<=-1||M<=U+H||(0<=N&&N<=6&&(H==0||H==6)||0<=H&&H<=6&&(N==0||N==6)||2<=N&&N<=4&&2<=H&&H<=4?b[$+N][U+H]=!0:b[$+N][U+H]=!1)},G=function(){for(var $=0,U=0,N=0;N<8;N+=1){F(!0,N);var H=s.getLostPoint(I);(N==0||$>H)&&($=H,U=N)}return U},W=function(){for(var $=8;$<M-8;$+=1)b[$][6]==null&&(b[$][6]=$%2==0);for(var U=8;U<M-8;U+=1)b[6][U]==null&&(b[6][U]=U%2==0)},ie=function(){for(var $=s.getPatternPosition(E),U=0;U<$.length;U+=1)for(var N=0;N<$.length;N+=1){var H=$[U],O=$[N];if(b[H][O]==null)for(var Y=-2;Y<=2;Y+=1)for(var ae=-2;ae<=2;ae+=1)Y==-2||Y==2||ae==-2||ae==2||Y==0&&ae==0?b[H+Y][O+ae]=!0:b[H+Y][O+ae]=!1}},J=function($){for(var U=s.getBCHTypeNumber(E),N=0;N<18;N+=1){var H=!$&&(U>>N&1)==1;b[Math.floor(N/3)][N%3+M-8-3]=H}for(var N=0;N<18;N+=1){var H=!$&&(U>>N&1)==1;b[N%3+M-8-3][Math.floor(N/3)]=H}},ue=function($,U){for(var N=R<<3|U,H=s.getBCHTypeInfo(N),O=0;O<15;O+=1){var Y=!$&&(H>>O&1)==1;O<6?b[O][8]=Y:O<8?b[O+1][8]=Y:b[M-15+O][8]=Y}for(var O=0;O<15;O+=1){var Y=!$&&(H>>O&1)==1;O<8?b[8][M-O-1]=Y:O<9?b[8][15-O-1+1]=Y:b[8][15-O-1]=Y}b[M-8][8]=!$},ge=function($,U){for(var N=-1,H=M-1,O=7,Y=0,ae=s.getMaskFunction(U),se=M-1;se>0;se-=2)for(se==6&&(se-=1);;){for(var P=0;P<2;P+=1)if(b[H][se-P]==null){var j=!1;Y<$.length&&(j=($[Y]>>>O&1)==1);var V=ae(H,se-P);V&&(j=!j),b[H][se-P]=j,O-=1,O==-1&&(Y+=1,O=7)}if(H+=N,H<0||M<=H){H-=N,N=-N;break}}},ve=function($,U){for(var N=0,H=0,O=0,Y=new Array(U.length),ae=new Array(U.length),se=0;se<U.length;se+=1){var P=U[se].dataCount,j=U[se].totalCount-P;H=Math.max(H,P),O=Math.max(O,j),Y[se]=new Array(P);for(var V=0;V<Y[se].length;V+=1)Y[se][V]=255&$.getBuffer()[V+N];N+=P;var K=s.getErrorCorrectPolynomial(j),Z=o(Y[se],K.getLength()-1),oe=Z.mod(K);ae[se]=new Array(K.getLength()-1);for(var V=0;V<ae[se].length;V+=1){var re=V+oe.getLength()-ae[se].length;ae[se][V]=re>=0?oe.getAt(re):0}}for(var ce=0,V=0;V<U.length;V+=1)ce+=U[V].totalCount;for(var Ne=new Array(ce),Ie=0,V=0;V<H;V+=1)for(var se=0;se<U.length;se+=1)V<Y[se].length&&(Ne[Ie]=Y[se][V],Ie+=1);for(var V=0;V<O;V+=1)for(var se=0;se<U.length;se+=1)V<ae[se].length&&(Ne[Ie]=ae[se][V],Ie+=1);return Ne},Be=function($,U,N){for(var H=a.getRSBlocks($,U),O=l(),Y=0;Y<N.length;Y+=1){var ae=N[Y];O.put(ae.getMode(),4),O.put(ae.getLength(),s.getLengthInBits(ae.getMode(),$)),ae.write(O)}for(var se=0,Y=0;Y<H.length;Y+=1)se+=H[Y].dataCount;if(O.getLengthInBits()>se*8)throw"code length overflow. ("+O.getLengthInBits()+">"+se*8+")";for(O.getLengthInBits()+4<=se*8&&O.put(0,4);O.getLengthInBits()%8!=0;)O.putBit(!1);for(;!(O.getLengthInBits()>=se*8||(O.put(_,8),O.getLengthInBits()>=se*8));)O.put(T,8);return ve(O,H)};I.addData=function($,U){U=U||"Byte";var N=null;switch(U){case"Numeric":N=c($);break;case"Alphanumeric":N=u($);break;case"Byte":N=h($);break;case"Kanji":N=f($);break;default:throw"mode:"+U}w.push(N),S=null},I.isDark=function($,U){if($<0||M<=$||U<0||M<=U)throw $+","+U;return b[$][U]},I.getModuleCount=function(){return M},I.make=function(){if(E<1){for(var $=1;$<40;$++){for(var U=a.getRSBlocks($,R),N=l(),H=0;H<w.length;H++){var O=w[H];N.put(O.getMode(),4),N.put(O.getLength(),s.getLengthInBits(O.getMode(),$)),O.write(N)}for(var Y=0,H=0;H<U.length;H++)Y+=U[H].dataCount;if(N.getLengthInBits()<=Y*8)break}E=$}F(!1,G())},I.createTableTag=function($,U){$=$||2,U=typeof U>"u"?$*4:U;var N="";N+='<table style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: "+U+"px;",N+='">',N+="<tbody>";for(var H=0;H<I.getModuleCount();H+=1){N+="<tr>";for(var O=0;O<I.getModuleCount();O+=1)N+='<td style="',N+=" border-width: 0px; border-style: none;",N+=" border-collapse: collapse;",N+=" padding: 0px; margin: 0px;",N+=" width: "+$+"px;",N+=" height: "+$+"px;",N+=" background-color: ",N+=I.isDark(H,O)?"#000000":"#ffffff",N+=";",N+='"/>';N+="</tr>"}return N+="</tbody>",N+="</table>",N},I.createSvgTag=function($,U,N,H){var O={};typeof arguments[0]=="object"&&(O=arguments[0],$=O.cellSize,U=O.margin,N=O.alt,H=O.title),$=$||2,U=typeof U>"u"?$*4:U,N=typeof N=="string"?{text:N}:N||{},N.text=N.text||null,N.id=N.text?N.id||"qrcode-description":null,H=typeof H=="string"?{text:H}:H||{},H.text=H.text||null,H.id=H.text?H.id||"qrcode-title":null;var Y=I.getModuleCount()*$+U*2,ae,se,P,j,V="",K;for(K="l"+$+",0 0,"+$+" -"+$+",0 0,-"+$+"z ",V+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',V+=O.scalable?"":' width="'+Y+'px" height="'+Y+'px"',V+=' viewBox="0 0 '+Y+" "+Y+'" ',V+=' preserveAspectRatio="xMinYMin meet"',V+=H.text||N.text?' role="img" aria-labelledby="'+We([H.id,N.id].join(" ").trim())+'"':"",V+=">",V+=H.text?'<title id="'+We(H.id)+'">'+We(H.text)+"</title>":"",V+=N.text?'<description id="'+We(N.id)+'">'+We(N.text)+"</description>":"",V+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',V+='<path d="',P=0;P<I.getModuleCount();P+=1)for(j=P*$+U,ae=0;ae<I.getModuleCount();ae+=1)I.isDark(P,ae)&&(se=ae*$+U,V+="M"+se+","+j+K);return V+='" stroke="transparent" fill="black"/>',V+="</svg>",V},I.createDataURL=function($,U){$=$||2,U=typeof U>"u"?$*4:U;var N=I.getModuleCount()*$+U*2,H=U,O=N-U;return g(N,N,function(Y,ae){if(H<=Y&&Y<O&&H<=ae&&ae<O){var se=Math.floor((Y-H)/$),P=Math.floor((ae-H)/$);return I.isDark(P,se)?0:1}else return 1})},I.createImgTag=function($,U,N){$=$||2,U=typeof U>"u"?$*4:U;var H=I.getModuleCount()*$+U*2,O="";return O+="<img",O+=' src="',O+=I.createDataURL($,U),O+='"',O+=' width="',O+=H,O+='"',O+=' height="',O+=H,O+='"',N&&(O+=' alt="',O+=We(N),O+='"'),O+="/>",O};var We=function($){for(var U="",N=0;N<$.length;N+=1){var H=$.charAt(N);switch(H){case"<":U+="&lt;";break;case">":U+="&gt;";break;case"&":U+="&amp;";break;case'"':U+="&quot;";break;default:U+=H;break}}return U},je=function($){var U=1;$=typeof $>"u"?U*2:$;var N=I.getModuleCount()*U+$*2,H=$,O=N-$,Y,ae,se,P,j,V={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},K={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},Z="";for(Y=0;Y<N;Y+=2){for(se=Math.floor((Y-H)/U),P=Math.floor((Y+1-H)/U),ae=0;ae<N;ae+=1)j="\u2588",H<=ae&&ae<O&&H<=Y&&Y<O&&I.isDark(se,Math.floor((ae-H)/U))&&(j=" "),H<=ae&&ae<O&&H<=Y+1&&Y+1<O&&I.isDark(P,Math.floor((ae-H)/U))?j+=" ":j+="\u2588",Z+=$<1&&Y+1>=O?K[j]:V[j];Z+=`
`}return N%2&&$>0?Z.substring(0,Z.length-N-1)+Array(N+1).join("\u2580"):Z.substring(0,Z.length-1)};return I.createASCII=function($,U){if($=$||1,$<2)return je(U);$-=1,U=typeof U>"u"?$*2:U;var N=I.getModuleCount()*$+U*2,H=U,O=N-U,Y,ae,se,P,j=Array($+1).join("\u2588\u2588"),V=Array($+1).join("  "),K="",Z="";for(Y=0;Y<N;Y+=1){for(se=Math.floor((Y-H)/$),Z="",ae=0;ae<N;ae+=1)P=1,H<=ae&&ae<O&&H<=Y&&Y<O&&I.isDark(se,Math.floor((ae-H)/$))&&(P=0),Z+=P?j:V;for(se=0;se<$;se+=1)K+=Z+`
`}return K.substring(0,K.length-1)},I.renderTo2dContext=function($,U){U=U||2;for(var N=I.getModuleCount(),H=0;H<N;H++)for(var O=0;O<N;O++)$.fillStyle=I.isDark(H,O)?"black":"white",$.fillRect(H*U,O*U,U,U)},I};i.stringToBytesFuncs={default:function(y){for(var v=[],_=0;_<y.length;_+=1){var T=y.charCodeAt(_);v.push(T&255)}return v}},i.stringToBytes=i.stringToBytesFuncs.default,i.createStringToBytes=function(y,v){var _=function(){for(var E=x(y),R=function(){var W=E.read();if(W==-1)throw"eof";return W},b=0,M={};;){var S=E.read();if(S==-1)break;var w=R(),I=R(),F=R(),k=String.fromCharCode(S<<8|w),G=I<<8|F;M[k]=G,b+=1}if(b!=v)throw b+" != "+v;return M}(),T=63;return function(E){for(var R=[],b=0;b<E.length;b+=1){var M=E.charCodeAt(b);if(M<128)R.push(M);else{var S=_[E.charAt(b)];typeof S=="number"?(S&255)==S?R.push(S):(R.push(S>>>8),R.push(S&255)):R.push(T)}}return R}};var e={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},t={L:1,M:0,Q:3,H:2},n={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=function(){var y=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],v=1335,_=7973,T=21522,E={},R=function(b){for(var M=0;b!=0;)M+=1,b>>>=1;return M};return E.getBCHTypeInfo=function(b){for(var M=b<<10;R(M)-R(v)>=0;)M^=v<<R(M)-R(v);return(b<<10|M)^T},E.getBCHTypeNumber=function(b){for(var M=b<<12;R(M)-R(_)>=0;)M^=_<<R(M)-R(_);return b<<12|M},E.getPatternPosition=function(b){return y[b-1]},E.getMaskFunction=function(b){switch(b){case n.PATTERN000:return function(M,S){return(M+S)%2==0};case n.PATTERN001:return function(M,S){return M%2==0};case n.PATTERN010:return function(M,S){return S%3==0};case n.PATTERN011:return function(M,S){return(M+S)%3==0};case n.PATTERN100:return function(M,S){return(Math.floor(M/2)+Math.floor(S/3))%2==0};case n.PATTERN101:return function(M,S){return M*S%2+M*S%3==0};case n.PATTERN110:return function(M,S){return(M*S%2+M*S%3)%2==0};case n.PATTERN111:return function(M,S){return(M*S%3+(M+S)%2)%2==0};default:throw"bad maskPattern:"+b}},E.getErrorCorrectPolynomial=function(b){for(var M=o([1],0),S=0;S<b;S+=1)M=M.multiply(o([1,r.gexp(S)],0));return M},E.getLengthInBits=function(b,M){if(1<=M&&M<10)switch(b){case e.MODE_NUMBER:return 10;case e.MODE_ALPHA_NUM:return 9;case e.MODE_8BIT_BYTE:return 8;case e.MODE_KANJI:return 8;default:throw"mode:"+b}else if(M<27)switch(b){case e.MODE_NUMBER:return 12;case e.MODE_ALPHA_NUM:return 11;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 10;default:throw"mode:"+b}else if(M<41)switch(b){case e.MODE_NUMBER:return 14;case e.MODE_ALPHA_NUM:return 13;case e.MODE_8BIT_BYTE:return 16;case e.MODE_KANJI:return 12;default:throw"mode:"+b}else throw"type:"+M},E.getLostPoint=function(b){for(var M=b.getModuleCount(),S=0,w=0;w<M;w+=1)for(var I=0;I<M;I+=1){for(var F=0,k=b.isDark(w,I),G=-1;G<=1;G+=1)if(!(w+G<0||M<=w+G))for(var W=-1;W<=1;W+=1)I+W<0||M<=I+W||G==0&&W==0||k==b.isDark(w+G,I+W)&&(F+=1);F>5&&(S+=3+F-5)}for(var w=0;w<M-1;w+=1)for(var I=0;I<M-1;I+=1){var ie=0;b.isDark(w,I)&&(ie+=1),b.isDark(w+1,I)&&(ie+=1),b.isDark(w,I+1)&&(ie+=1),b.isDark(w+1,I+1)&&(ie+=1),(ie==0||ie==4)&&(S+=3)}for(var w=0;w<M;w+=1)for(var I=0;I<M-6;I+=1)b.isDark(w,I)&&!b.isDark(w,I+1)&&b.isDark(w,I+2)&&b.isDark(w,I+3)&&b.isDark(w,I+4)&&!b.isDark(w,I+5)&&b.isDark(w,I+6)&&(S+=40);for(var I=0;I<M;I+=1)for(var w=0;w<M-6;w+=1)b.isDark(w,I)&&!b.isDark(w+1,I)&&b.isDark(w+2,I)&&b.isDark(w+3,I)&&b.isDark(w+4,I)&&!b.isDark(w+5,I)&&b.isDark(w+6,I)&&(S+=40);for(var J=0,I=0;I<M;I+=1)for(var w=0;w<M;w+=1)b.isDark(w,I)&&(J+=1);var ue=Math.abs(100*J/M/M-50)/5;return S+=ue*10,S},E}(),r=function(){for(var y=new Array(256),v=new Array(256),_=0;_<8;_+=1)y[_]=1<<_;for(var _=8;_<256;_+=1)y[_]=y[_-4]^y[_-5]^y[_-6]^y[_-8];for(var _=0;_<255;_+=1)v[y[_]]=_;var T={};return T.glog=function(E){if(E<1)throw"glog("+E+")";return v[E]},T.gexp=function(E){for(;E<0;)E+=255;for(;E>=256;)E-=255;return y[E]},T}();function o(y,v){if(typeof y.length>"u")throw y.length+"/"+v;var _=function(){for(var E=0;E<y.length&&y[E]==0;)E+=1;for(var R=new Array(y.length-E+v),b=0;b<y.length-E;b+=1)R[b]=y[b+E];return R}(),T={};return T.getAt=function(E){return _[E]},T.getLength=function(){return _.length},T.multiply=function(E){for(var R=new Array(T.getLength()+E.getLength()-1),b=0;b<T.getLength();b+=1)for(var M=0;M<E.getLength();M+=1)R[b+M]^=r.gexp(r.glog(T.getAt(b))+r.glog(E.getAt(M)));return o(R,0)},T.mod=function(E){if(T.getLength()-E.getLength()<0)return T;for(var R=r.glog(T.getAt(0))-r.glog(E.getAt(0)),b=new Array(T.getLength()),M=0;M<T.getLength();M+=1)b[M]=T.getAt(M);for(var M=0;M<E.getLength();M+=1)b[M]^=r.gexp(r.glog(E.getAt(M))+R);return o(b,0).mod(E)},T}var a=function(){var y=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],v=function(E,R){var b={};return b.totalCount=E,b.dataCount=R,b},_={},T=function(E,R){switch(R){case t.L:return y[(E-1)*4+0];case t.M:return y[(E-1)*4+1];case t.Q:return y[(E-1)*4+2];case t.H:return y[(E-1)*4+3];default:return}};return _.getRSBlocks=function(E,R){var b=T(E,R);if(typeof b>"u")throw"bad rs block @ typeNumber:"+E+"/errorCorrectionLevel:"+R;for(var M=b.length/3,S=[],w=0;w<M;w+=1)for(var I=b[w*3+0],F=b[w*3+1],k=b[w*3+2],G=0;G<I;G+=1)S.push(v(F,k));return S},_}(),l=function(){var y=[],v=0,_={};return _.getBuffer=function(){return y},_.getAt=function(T){var E=Math.floor(T/8);return(y[E]>>>7-T%8&1)==1},_.put=function(T,E){for(var R=0;R<E;R+=1)_.putBit((T>>>E-R-1&1)==1)},_.getLengthInBits=function(){return v},_.putBit=function(T){var E=Math.floor(v/8);y.length<=E&&y.push(0),T&&(y[E]|=128>>>v%8),v+=1},_},c=function(y){var v=e.MODE_NUMBER,_=y,T={};T.getMode=function(){return v},T.getLength=function(b){return _.length},T.write=function(b){for(var M=_,S=0;S+2<M.length;)b.put(E(M.substring(S,S+3)),10),S+=3;S<M.length&&(M.length-S==1?b.put(E(M.substring(S,S+1)),4):M.length-S==2&&b.put(E(M.substring(S,S+2)),7))};var E=function(b){for(var M=0,S=0;S<b.length;S+=1)M=M*10+R(b.charAt(S));return M},R=function(b){if("0"<=b&&b<="9")return b.charCodeAt(0)-48;throw"illegal char :"+b};return T},u=function(y){var v=e.MODE_ALPHA_NUM,_=y,T={};T.getMode=function(){return v},T.getLength=function(R){return _.length},T.write=function(R){for(var b=_,M=0;M+1<b.length;)R.put(E(b.charAt(M))*45+E(b.charAt(M+1)),11),M+=2;M<b.length&&R.put(E(b.charAt(M)),6)};var E=function(R){if("0"<=R&&R<="9")return R.charCodeAt(0)-48;if("A"<=R&&R<="Z")return R.charCodeAt(0)-65+10;switch(R){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+R}};return T},h=function(y){var v=e.MODE_8BIT_BYTE,_=y,T=i.stringToBytes(y),E={};return E.getMode=function(){return v},E.getLength=function(R){return T.length},E.write=function(R){for(var b=0;b<T.length;b+=1)R.put(T[b],8)},E},f=function(y){var v=e.MODE_KANJI,_=y,T=i.stringToBytesFuncs.SJIS;if(!T)throw"sjis not supported.";(function(b,M){var S=T(b);if(S.length!=2||(S[0]<<8|S[1])!=M)throw"sjis not supported."})("\u53CB",38726);var E=T(y),R={};return R.getMode=function(){return v},R.getLength=function(b){return~~(E.length/2)},R.write=function(b){for(var M=E,S=0;S+1<M.length;){var w=(255&M[S])<<8|255&M[S+1];if(33088<=w&&w<=40956)w-=33088;else if(57408<=w&&w<=60351)w-=49472;else throw"illegal char at "+(S+1)+"/"+w;w=(w>>>8&255)*192+(w&255),b.put(w,13),S+=2}if(S<M.length)throw"illegal char at "+(S+1)},R},d=function(){var y=[],v={};return v.writeByte=function(_){y.push(_&255)},v.writeShort=function(_){v.writeByte(_),v.writeByte(_>>>8)},v.writeBytes=function(_,T,E){T=T||0,E=E||_.length;for(var R=0;R<E;R+=1)v.writeByte(_[R+T])},v.writeString=function(_){for(var T=0;T<_.length;T+=1)v.writeByte(_.charCodeAt(T))},v.toByteArray=function(){return y},v.toString=function(){var _="";_+="[";for(var T=0;T<y.length;T+=1)T>0&&(_+=","),_+=y[T];return _+="]",_},v},p=function(){var y=0,v=0,_=0,T="",E={},R=function(M){T+=String.fromCharCode(b(M&63))},b=function(M){if(!(M<0)){if(M<26)return 65+M;if(M<52)return 97+(M-26);if(M<62)return 48+(M-52);if(M==62)return 43;if(M==63)return 47}throw"n:"+M};return E.writeByte=function(M){for(y=y<<8|M&255,v+=8,_+=1;v>=6;)R(y>>>v-6),v-=6},E.flush=function(){if(v>0&&(R(y<<6-v),y=0,v=0),_%3!=0)for(var M=3-_%3,S=0;S<M;S+=1)T+="="},E.toString=function(){return T},E},x=function(y){var v=y,_=0,T=0,E=0,R={};R.read=function(){for(;E<8;){if(_>=v.length){if(E==0)return-1;throw"unexpected end of file./"+E}var M=v.charAt(_);if(_+=1,M=="=")return E=0,-1;if(M.match(/^\s$/))continue;T=T<<6|b(M.charCodeAt(0)),E+=6}var S=T>>>E-8&255;return E-=8,S};var b=function(M){if(65<=M&&M<=90)return M-65;if(97<=M&&M<=122)return M-97+26;if(48<=M&&M<=57)return M-48+52;if(M==43)return 62;if(M==47)return 63;throw"c:"+M};return R},m=function(y,v){var _=y,T=v,E=new Array(y*v),R={};R.setPixel=function(w,I,F){E[I*_+w]=F},R.write=function(w){w.writeString("GIF87a"),w.writeShort(_),w.writeShort(T),w.writeByte(128),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(0),w.writeByte(255),w.writeByte(255),w.writeByte(255),w.writeString(","),w.writeShort(0),w.writeShort(0),w.writeShort(_),w.writeShort(T),w.writeByte(0);var I=2,F=M(I);w.writeByte(I);for(var k=0;F.length-k>255;)w.writeByte(255),w.writeBytes(F,k,255),k+=255;w.writeByte(F.length-k),w.writeBytes(F,k,F.length-k),w.writeByte(0),w.writeString(";")};var b=function(w){var I=w,F=0,k=0,G={};return G.write=function(W,ie){if(W>>>ie)throw"length over";for(;F+ie>=8;)I.writeByte(255&(W<<F|k)),ie-=8-F,W>>>=8-F,k=0,F=0;k=W<<F|k,F=F+ie},G.flush=function(){F>0&&I.writeByte(k)},G},M=function(w){for(var I=1<<w,F=(1<<w)+1,k=w+1,G=S(),W=0;W<I;W+=1)G.add(String.fromCharCode(W));G.add(String.fromCharCode(I)),G.add(String.fromCharCode(F));var ie=d(),J=b(ie);J.write(I,k);var ue=0,ge=String.fromCharCode(E[ue]);for(ue+=1;ue<E.length;){var ve=String.fromCharCode(E[ue]);ue+=1,G.contains(ge+ve)?ge=ge+ve:(J.write(G.indexOf(ge),k),G.size()<4095&&(G.size()==1<<k&&(k+=1),G.add(ge+ve)),ge=ve)}return J.write(G.indexOf(ge),k),J.write(F,k),J.flush(),ie.toByteArray()},S=function(){var w={},I=0,F={};return F.add=function(k){if(F.contains(k))throw"dup key:"+k;w[k]=I,I+=1},F.size=function(){return I},F.indexOf=function(k){return w[k]},F.contains=function(k){return typeof w[k]<"u"},F};return R},g=function(y,v,_){for(var T=m(y,v),E=0;E<v;E+=1)for(var R=0;R<y;R+=1)T.setPixel(R,E,_(R,E));var b=d();T.write(b);for(var M=p(),S=b.toByteArray(),w=0;w<S.length;w+=1)M.writeByte(S[w]);return M.flush(),"data:image/gif;base64,"+M};return i}();(function(){Ep.stringToBytesFuncs["UTF-8"]=function(i){function e(t){for(var n=[],s=0;s<t.length;s++){var r=t.charCodeAt(s);r<128?n.push(r):r<2048?n.push(192|r>>6,128|r&63):r<55296||r>=57344?n.push(224|r>>12,128|r>>6&63,128|r&63):(s++,r=65536+((r&1023)<<10|t.charCodeAt(s)&1023),n.push(240|r>>18,128|r>>12&63,128|r>>6&63,128|r&63))}return n}return e(i)}})();(function(i){typeof define=="function"&&define.amd?define([],i):typeof bp=="object"&&(Tp.exports=i())})(function(){return Ep})});Un();Un();Un();var Qn=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i==="toon"||i==="clay"?i:"flat"}catch{return"flat"}})(),bn=Qn!=="flat",vs=Qn==="clay"?.09:.06;var Vi=null;function ny(){if(Vi)return Vi;let i=new Uint8Array([105,175,255]);return Vi=new is(i,3,1,rr),Vi.minFilter=Vi.magFilter=Dt,Vi.generateMipmaps=!1,Vi.needsUpdate=!0,Vi}function Yd(i){return Qn==="toon"?new to({...i,gradientMap:ny()}):new gi({...i,roughness:.82,metalness:0})}function Kd(i){let e=new hs("#ffffff",Qn==="clay"?"#6a5a50":"#8a8aa0",Qn==="clay"?1.5:1.7),t=new vi("#fff7ea",Qn==="clay"?2.6:2.3);t.position.set(-4,7,6),t.target.position.set(0,1,-3),t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let n=t.shadow.camera;return n.left=-9,n.right=9,n.top=7,n.bottom=-5,n.near=.5,n.far=30,t.shadow.bias=-6e-4,t.shadow.normalBias=.02,t.shadow.radius=Qn==="clay"?5:2,i.add(e,t,t.target),{hemi:e,sun:t}}function Zd(i){bn&&(i.shadowMap.enabled=!0,i.shadowMap.type=Qn==="clay"?Ua:co)}var ur=(i,e,t)=>Math.max(e,Math.min(t,i)),Jd=i=>i.keep||i.focus||[0,0,1,1];function Uh(i){let e=Jd(i),t=e[2]-e[0],n=e[3]-e[1],s=t*i.ar,r=i.ar/n,o=Math.min(r,Math.max(s,.55)),a=Math.max(o,Math.min(r,3));return[o,a]}function $d(i,e){let t=Jd(i),[n,s]=Uh(i);e=ur(e,n,s);let r=e/i.ar,o=1;r>1&&(r=1,o=i.ar/e);let a=(t[0]+t[2])/2,l=(t[1]+t[3])/2,c=ur(a-r/2,0,1-r),u=ur(l-o/2,0,1-o);return t[0]<c&&(c=Math.max(0,t[0])),t[2]>c+r&&(c=Math.min(1-r,t[2]-r)),t[1]<u&&(u=Math.max(0,t[1])),t[3]>u+o&&(u=Math.min(1-o,t[3]-o)),[c,u,r,o]}function iy(i,e){let[t,n]=Uh(i),s=e.w/e.h,r=ur(s,t,n),o=e.w,a=e.h;return r<s?o=a*r:r>s&&(a=o/r),{x:e.x+(e.w-o)/2,y:e.y+(e.h-a)/2,w:o,h:a,crop:$d(i,r)}}function sy(i){let e=s=>s;if(i===1)return[e(0)];if(i===2)return[{d:"h",k:[0,1]},{d:"v",k:[0,1]}];if(i===3){let s=[{d:"h",k:[0,1,2]},{d:"v",k:[0,1,2]}];for(let r=0;r<3;r++){let o=[0,1,2].filter(a=>a!==r);s.push({d:"h",k:[r,{d:"v",k:o}]},{d:"v",k:[r,{d:"h",k:o}]})}return s}let t=[...Array(i).keys()],n=[{d:"h",k:t},{d:"v",k:t}];return i===4&&n.push({d:"h",k:[{d:"v",k:[0,1]},{d:"v",k:[2,3]}]},{d:"v",k:[{d:"h",k:[0,1]},{d:"h",k:[2,3]}]},{d:"v",k:[0,{d:"h",k:[1,2,3]}]},{d:"h",k:[0,{d:"v",k:[1,2,3]}]}),i===5&&n.push({d:"v",k:[0,{d:"h",k:[1,2,3,4]}]},{d:"h",k:[0,{d:"v",k:[1,2,3,4]}]},{d:"v",k:[{d:"h",k:[0,1]},{d:"h",k:[2,3,4]}]},{d:"h",k:[{d:"v",k:[0,1]},{d:"v",k:[2,3,4]}]},{d:"v",k:[0,{d:"h",k:[{d:"v",k:[1,2]},{d:"v",k:[3,4]}]}]},{d:"h",k:[0,{d:"v",k:[{d:"h",k:[1,2]},{d:"h",k:[3,4]}]}]}),n}function Dh(i,e,t,n){if(typeof i=="number"){let r=e[i],[o,a]=Uh(r),l=ur(ur(r.ar,o,a)*t,o,a);return n[i]=l,l}let s=i.k.map(r=>Dh(r,e,t,n));return i.d==="h"?s.reduce((r,o)=>r+o,0):1/s.reduce((r,o)=>r+1/o,0)}function Nh(i,e,t,n,s,r,o,a,l){if(typeof i=="number"){l[i]={x:n+a/2,y:s+a/2,w:Math.max(.01,r-a),h:Math.max(.01,o-a)};return}let c=i.k.map(f=>jd(f,t)),u=i.d==="h"?c.reduce((f,d)=>f+d,0):c.reduce((f,d)=>f+1/d,0),h=0;i.k.forEach((f,d)=>{if(i.d==="h"){let p=r*c[d]/u;Nh(f,e,t,n+h,s,p,o,a,l),h+=p}else{let p=o*(1/c[d])/u;Nh(f,e,t,n,s+h,r,p,a,l),h+=p}})}function jd(i,e){if(typeof i=="number")return e[i];let t=i.k.map(n=>jd(n,e));return i.d==="h"?t.reduce((n,s)=>n+s,0):1/t.reduce((n,s)=>n+1/s,0)}function Dl(i,e,t=.05){if(!i.length)return[];let n=e.w/e.h,s=null;for(let l of sy(i.length)){let c=.1,u=10,h={};for(let g=0;g<40;g++){let y=Math.sqrt(c*u);Dh(l,i,y,h={})<n?c=y:u=y}h={};let f=Dh(l,i,Math.sqrt(c*u),h),d=Math.min(e.w,e.h*f),p=d/f,x=0;for(let g in h){let y=$d(i[g],h[g]);x+=y[2]*y[3]}let m=d*p*Math.pow(x/i.length,.35);(!s||m>s.score)&&(s={score:m,tree:l,ts:h,w:d,h:p})}let r=[],o=e.x+(e.w-s.w)/2,a=e.y+(e.h-s.h)/2;return Nh(s.tree,i,s.ts,o,a,s.w,s.h,t,r),r.map((l,c)=>i[c].src===null?{...l,crop:[0,0,1,1]}:iy(i[c],l))}var hS=new TextEncoder;var zt=window.DECK;if(window.DECK_LOCAL&&window.DECK_LOCAL.photos)for(let i of zt.scenes)window.DECK_LOCAL.photos[i.id]&&(i.photos=window.DECK_LOCAL.photos[i.id]);var ry={\u5927:"big",\u4E2D:"mid",\u5C0F:"small"};for(let i of zt.scenes){if(!i.screen||!i.screen.some(r=>/^【[大中小]】/.test(r)))continue;let e=[],t=[],n=[],s=null;for(let r of i.screen)r.split(/\s*→\s*(?=【[大中小]】)/).forEach((o,a)=>{let l=o.match(/^【([大中小])】\s*/),c=l?ry[l[1]]:"mid",u=l?o.slice(l[0].length):o;if(u==="\uFF08\u898B\u51FA\u3057\uFF09"){s=c;return}e.push(u),t.push(c),n.push(a>0)});Object.assign(i,{screen:e,lv:t,sub:n,titleLv:s}),!s&&i.kind!=="cover"&&(i.hideTitle=!0),i.big=t.flatMap((r,o)=>r==="big"?[o]:[])}var fr=(i,e)=>i.lv&&i.lv[e]||"mid",dr=zt.scenes,_S=dr.length;var Oh=i=>i&&i.loop?i.loop==="all"?zt.loopSteps.map(e=>e.id):i.loop.split("-"):[],yS=new URLSearchParams(location.search),sn='"Hiragino Sans", "Hiragino Kaku Gothic ProN", "Noto Sans CJK JP", "Noto Sans JP", "BIZ UDPGothic", Meiryo, sans-serif';function Fh(){return zt.hashtags.map(i=>"#"+i).join(" ")}function oy(){let i=new URL("https://x.com/intent/post");return i.searchParams.set("text",Fh()+" "),i.toString()}function Qd(){return zt.qrTarget==="page"?zt.publicUrl:oy()}Un();Un();function ay(i,e,t,n,{transparent:s=!0}={}){let r=document.createElement("canvas");r.width=i,r.height=e;let o=r.getContext("2d"),a=new pn(r);a.colorSpace=ht,a.anisotropy=4;let l=new tt({map:a,transparent:s,depthWrite:!1,side:St,toneMapped:!1}),c=new Oe(new gt(t,t*e/i),l),u={mesh:c,canvas:r,ctx:o,redraw(...h){o.clearRect(0,0,i,e),n(o,i,e,...h),a.needsUpdate=!0}};return c.userData.panel=u,u}function ep(i,e,{color:t="#e8f4f2",weight:n=700,px:s=96}={}){let r=document.createElement("canvas").getContext("2d");r.font=`${n} ${s}px ${sn}`;let o=Math.ceil(r.measureText(i).width)+s*.6,a=Math.ceil(s*1.5),l=ay(o,a,e*o/a,c=>{c.font=`${n} ${s}px ${sn}`,c.textBaseline="middle",c.textAlign="center",c.fillStyle=t,c.fillText(i,o/2,a/2)});return l.redraw(),l.mesh}var _o=new we("#7fe3c4"),Bh=new we("#ffc46b"),ly=new we("#3b5560"),Nl=class{constructor({labelHeight:e=.17}={}){this.group=new et,this.spin=new et,this.group.add(this.spin),this.active=new Set,this.fade=1;let t=new tt({color:_o,transparent:!0,opacity:.55});this.ring=new Oe(new Hi(1,.012,8,160),t),this.spin.add(this.ring);let n=new Oe(new Hi(1,.05,8,160),new tt({color:_o,transparent:!0,opacity:.08,blending:gn,depthWrite:!1}));this.spin.add(n);let s=[Math.PI/2,0,-Math.PI/2,Math.PI];this.nodes=zt.loopSteps.map((o,a)=>{let l=s[a],c=new D(Math.cos(l),Math.sin(l),0),u=new tt({color:_o.clone(),transparent:!0,opacity:1}),h=new Oe(new ls(.075,24,16),u);h.position.copy(c);let f=new Oe(new ls(.16,24,16),new tt({color:Bh,transparent:!0,opacity:0,blending:gn,depthWrite:!1}));h.add(f);let d=ep(o.label,e),p=d.geometry.parameters.width;return a===0?d.position.set(0,1+e*1.1,0):a===2?d.position.set(0,-1-e*1.1,0):d.position.set((1+.14+p/2)*Math.sign(c.x),0,0),this.group.add(h,d),{id:o.id,ball:h,glow:f,text:d,a:l}});for(let o=0;o<4;o++){let a=s[o]-Math.PI/4,l=new Oe(new ki(.045,.11,12),new tt({color:_o,transparent:!0,opacity:.8}));l.position.set(Math.cos(a),Math.sin(a),0),l.rotation.z=a+Math.PI,this.spin.add(l)}this.dots=[];let r=new ls(.022,8,6);for(let o=0;o<28;o++){let a=new Oe(r,new tt({color:Bh,transparent:!0,opacity:.7,blending:gn,depthWrite:!1}));a.userData.t=o/28,this.spin.add(a),this.dots.push(a)}this.setActive([])}setActive(e){this.active=new Set(e),this.all=e.length===4}tick(e){let t=e/1e3;for(let s of this.nodes){let r=this.active.has(s.id),o=r?1+Math.sin(t*3+s.a)*.12:1;s.ball.scale.setScalar((r?1.45:.9)*o),s.ball.material.color.lerp(r?Bh:this.active.size?ly:_o,.12),s.glow.material.opacity+=((r?.35:0)-s.glow.material.opacity)*.1,s.text.material.opacity+=((r||!this.active.size?1:.35)*this.fade-s.text.material.opacity)*.12}let n=this.active.size?.09:.04;for(let s of this.dots){let r=Math.PI/2-(s.userData.t+t*n)%1*Math.PI*2;s.position.set(Math.cos(r),Math.sin(r),0),s.material.opacity=.7*this.fade}this.ring.material.opacity=.55*this.fade}};Un();var tp={UW3:{"\u3002":6699,\u306B:3897,"\u3001":4784,\u306E:3706,\u304C:4162,\u3092:5769,\u306F:4221,\u3068:2900,\u308B:2971,\u304F:2902,\u3082:3155,\u3046:2242,\u3066:2447,\u3067:3372,\u305F:2217,\u3044:1855,\u306A:2357,\u3063:-1853,\u65B9:2814,\u3089:1353,\u3093:967,\u3070:1790,"\uFF3D":2166,\u304B:1899,"\uFF0C":3358,\u308A:1013,"\uFF01":3252,\u30FC:-102,\u3084:2149,"\uFF1F":3703,"\uFF0E":2093,"\u30FB":1074,"\u2026":2428,\u90E8:1732,\u3069:992,\u3054:-2327,"\uFF09":2573,\u30C3:-2137,"\u2606":2675,\u304A:-1495,\u4E0A:428,\u4EE5:-1870,\u3064:1078,"\u300D":1608,"\u266A":2714,\u96FB:-1669,\u30AF:335,\u3060:866,\u3078:2073,\u308D:1142,\u7B11:2335,\u305A:1456,\u9762:475,\u3073:514,\u3042:1179,\u4ECA:1080,\u3050:2053,\u5206:1111,\u611F:1389,\u5927:-1134,\u4EAC:-1396,\u4E2D:998,\u4EBA:486,\u5834:-794,\u30A4:-568,\u3059:938,\u3055:-599,\u307E:-370,\u5229:-681,\u9593:752,"\uFF10":-870,\u3041:1322,\u30D5:-1285,\u30F3:-284,"\u300C":-1434,\u5F53:-337,\u304D:530,\u65E5:713,\u30B9:-901,\u3083:1112,\u5F8C:1224,\u3005:1435,\u30B7:-1196,\u5EA6:982,\u89B3:-976,\u98DF:-517,\u884C:-725,\u30C9:-995,\u30EA:-636,\u3048:728,\u7A7A:902,\u591C:1480,\u30A2:-700,"\u300F":1404,"\uFF11":-550,\u4F53:1e3,\u79CB:1464,\u5165:-819,\u30D7:-718,\u6614:1287,"\uFF3B":-960,\u984C:1113,\u80FD:-710,\u7686:1294,\u3080:920,\u5B66:-552,\u614B:-749,\u6708:584,\u4FC2:701,\u5909:328,\u8D85:976,\u3076:672,\u7136:515,"\u301C":489,\u308C:295,\u7531:680,\u6BB5:13,\u975E:768,\u5149:-218,\u610F:-477,\u305E:825,\u5E74:344,\u3079:-711,\u6A5F:-463,\u8A00:-419,\u3061:363,\u6C17:130,\u307F:275,\uFF4F:-520,"\uFF1E":588,\u3057:181,\u3051:159,\u79FB:-635,\u898B:160,\u30BA:304,\u81EA:-352,\u679C:767,\u756A:252,\u8272:469,"\u3000":257,\u3071:454,\u51FA:-160,\u5C4B:338,\u30AB:-102,\u30E1:-136,\u6307:-240,\u5E97:203,\u4E00:-50,\u5225:285,\u982D:486,\u671D:270,\u60F3:398,\u5473:101,\u751F:-160,\u8A9E:159,"\u201D":215,\u7740:-149,\u6240:189,"\uFF1A":94,\u795E:-111,\u5FDC:149,\u7A0B:145,\u4E0D:-93,\u6599:-76,\u5BFA:50,\u6C34:54,\u30EC:-54,\u30D1:-29,\u30B5:33,\u30B0:12,\u6709:-16},UW4:{"\u3002":-7440,\u306E:-4018,\u304C:-3577,\u306B:-4299,\u3066:-3839,\u308B:-5462,"\u3001":-7452,\u306F:-3332,\u3063:-4313,\u3067:-3120,\u3092:-4861,\u3046:-2446,\u3068:-2917,\u308A:-4081,\u307E:-1296,\u305F:-1675,\u3042:501,\u308C:-4326,\u306A:-1928,\u305D:456,\u304F:-2884,\u304B:-2662,\u3089:-4391,\u3054:591,\u3057:-1725,\u3053:-517,\u3060:-2037,\u304D:-2074,\u3044:-1531,\u3093:-3821,\u30FC:-2899,\u3082:-2746,\u307F:-1111,\u98DF:652,\u884C:411,\u601D:1386,\u3059:-1159,\u7A7A:2526,\u5927:788,"\u300D":-5393,\u3058:-2352,\u3084:-1257,\u3051:-3441,\u3081:-1867,\u3055:-1716,\u3088:-643,"\u300C":2301,\u8868:1003,\u65E5:695,\u5E83:1811,\u5834:333,\u4E00:576,\u6642:564,\u3061:-1762,\u51B7:2351,\u4EAC:614,"\uFF0C":-4205,\u308F:-1624,\u4EBA:512,\u79C1:1957,"\uFF01":-4469,\u3048:-1844,\u30C3:-2189,\u5F53:384,"\u30FB":-677,\u30F3:-2078,"\uFF11":710,\u65B9:-816,\u3079:-2964,\u624B:270,\u6765:430,\u308D:-2793,\u305B:-1498,\u30EB:-1178,\u3070:-2432,\u3064:-1195,\u4F7F:1131,"\uFF08":2399,\u6301:180,"\u2026":-2208,\u3086:-2265,"\uFF1F":-3412,"\uFF09":-4207,\u3076:-2267,\u4F55:1291,\u5F7C:1247,\u3073:-1619,\u7B11:-3444,\u672C:-1249,\u3069:-697,"\uFF3B":1760,"\uFF0E":-2874,\u8A00:227,\u304A:820,\u305A:-1966,\u30A4:-507,\u4ECA:1002,\u3083:-2441,\u898B:386,\u81EA:792,"\uFF12":533,\u6700:1072,\u7528:-716,\u5E2F:-1138,\u9593:-393,\u643A:441,\u591A:1062,\u30EA:-707,\u80FD:-1270,"\u300F":-3209,"\uFF3D":-1427,\u6C17:235,\u5165:412,\u6709:744,\u306D:-1659,\u767D:451,\u3041:-1501,\u304E:-1428,\u4E2D:34,\u3072:1076,\u904A:1409,"\u201D":-817,\u98A8:673,\u30B3:344,\u3087:-1527,\u6C34:286,\u60C5:-375,"\uFF10":-374,\u3080:-1261,\u5408:-948,\u516C:724,\u307C:-949,"\u266A":-1513,\u5C0F:736,\u50D5:856,"\u2606":-1296,"\u301C":-1156,\u30C9:-76,\u697D:308,\u5168:475,\u66F8:411,\u30B9:-218,\u4E8C:481,\u614B:-582,\u5C11:436,\u4E0D:505,\u8FD4:-347,\u5B9A:-356,\u305C:-907,\u9AD8:229,\u7279:623,\u796D:413,\u4ED6:368,\u3065:-776,\u76EE:117,\u305E:-935,\u8A71:316,\u5B50:-233,\u3050:-840,\u5E74:-625,"\uFF13":22,\u9053:181,\u7684:-500,\uFF4F:-489,\u5B9F:368,\u8CB7:366,\u7121:192,\u8857:443,\u6771:470,\u7269:-204,\u30E5:-434,\u307B:-176,\u8FBC:-568,\u7518:383,\u30BF:-212,\u63DB:-278,\u73FE:191,\u65B0:150,\u590F:403,\u30D5:-157,\u30C8:-148,\u3052:-455,\u3056:-327,\u30C7:174,\u5238:-471,\u611F:28,\u79CB:307,\u96E3:179,\u5916:153,\u3078:-247,\u30E7:-156,\u6D41:254,\u821E:138,\u30B5:75,\u524D:-75,\u5E97:101,\u62BC:264,\u958B:61,"\u3000":-148,"\uFF3E":-256,\u5EA6:-125,"\uFF15":52,\u3005:-142,\u5199:159,\u56DE:-154,\u30E9:-56,\u95A2:-145,\u5B89:63,\u76F8:54,\u53C2:45,\u767E:45,\u53D6:-45,\u30E0:-41,\u5C4B:-8,\u901A:-8,\u52DD:4,\u7F8E:4},UW5:{"\u3002":-2177,\u3067:-955,\u3059:-681,"\u3001":-1011,\u306A:-608,\u307E:-353,\u3066:169,\u3063:964,\u308B:175,\u306F:-874,\u304D:1177,\u3057:-394,\u304A:345,\u3092:-674,\u304F:287,\u3053:500,\u3058:886,\u306B:-612,\u305D:-421,\u80FD:219,\u308F:710,\u3079:1871,\u3048:637,\u3093:1001,\u3042:-271,\u305F:198,\u307F:293,\u3044:345,"\u30FB":-1082,\u3068:-617,\u3088:-587,\u306E:-641,\u308D:-360,\u4E0A:-1087,\u304B:210,\u3060:-338,\u3081:851,\u5E2F:303,\u308C:495,\u3056:1494,\u3089:222,\u305A:1173,\u3055:-327,\u3064:1091,\u30EB:-472,\u9762:776,"\u300D":-1068,\u96FB:-285,\u307C:1415,\u65E5:342,\u304C:-272,\u3073:826,\u305B:-303,\u601D:-891,\u3061:572,\u51B7:1123,\u308A:409,\u5E74:876,\u4F7F:-1390,\u5229:365,\u8449:791,"\uFF01":-384,"\uFF3D":-470,\u5408:255,\u3076:15,\u5238:-1133,\u610F:708,\u3050:159,\u30D0:-254,\u3082:-93,\u3046:325,\u5165:-341,\u79FB:-571,\u30C8:-313,\u4F53:-1085,\u5F53:401,\u3005:505,\u5206:173,\u30A4:171,\u898B:-272,\u6765:-122,\u6599:579,\u5BFA:-461,\u304E:348,\u624B:179,\u7D9A:-872,\u3080:458,\u901A:-209,"\uFF0E":-184,\u30BF:244,\u884C:-180,"\uFF1F":-192,\u6C34:-154,\u5148:-562,\u90FD:40,\u4E00:-151,\u3069:-41,\u3070:209,\u30A2:-123,\u5B66:49,\u6700:-116,\u964D:104,\uFF4F:95,\u3078:-146,\u4F55:-176,\u52B9:111,\u30F3:-30,\u3087:90,\u30FC:4,"\u3000":-135,"\uFF08":-67,\u7A2E:42,"\uFF17":-101,\u7684:-54,\u6210:46,\u30E9:29,\uFF2E:104,"\uFF11":-29,\u6709:-37,\u4E2D:8,\u5834:4},UW2:{"\u3002":-1401,"\u3001":-1370,\u3092:-2403,\u306B:-1207,\u304C:-653,\u306F:-1010,\u304B:18,\u308C:5,\u3063:269,\u4EE5:2215,\u3066:-985,\u3046:-489,\u5168:1762,\u306E:-695,\u305D:-534,\u3067:-810,\u3060:523,\u3086:1668,\u3055:922,\u304F:-812,\u3081:81,\u3068:-751,\u3082:-813,\u3042:-233,\u4E00:1197,\u3057:-49,\u3093:344,\u304A:-711,\u98DF:981,\u3054:-682,\u304D:-556,\u6BCE:1671,\u7D50:1952,\u5F7C:754,\u5C11:676,\u6700:445,\u307B:1001,\u308F:-118,\u821E:2257,\u4E0A:-421,\u3088:577,\u540C:567,\u308A:-479,\u6A5F:1341,\u4EBA:201,\u610F:531,\u306A:-492,"\u300C":-482,\u3070:-464,\u95A2:745,\u4EAC:-377,\u672C:694,\u3044:-79,\u5927:266,\u76EE:-1004,\u591A:387,\u7740:-477,\u3064:-423,\u30B1:-246,\u632F:-1313,\u3083:283,\u984C:848,\u624B:663,\u3072:-1353,\u5BB9:956,\u6C34:335,\u6211:-1421,\u308B:-207,\u88CF:-1437,\u30FC:274,\u305C:567,\u3071:396,\u540D:341,\u30D5:-264,\u5BFA:-551,\u8449:787,\u307E:-173,\u5915:826,\u3076:435,\u7D76:1181,\u9AD8:498,\u4ECA:276,\u53CB:494,\u3089:-91,\u30F3:167,\u305F:-109,\u307F:-123,\u6599:70,\u30A4:-122,\u96FB:315,\u51B7:-664,\u6253:557,\u30E1:-47,\u4E16:-793,\u30D1:289,\u5973:-487,\uFF52:990,\u30D7:-195,\u53D6:-360,"\uFF3E":149,\u5834:190,\u3053:161,"\uFF0C":-306,\u843D:-499,\u9078:313,\u77E5:-361,\u6975:748,\u5165:-160,\u826F:183,\u30E9:-210,\u30B9:54,\u904A:-310,\u7528:-161,\u5F0F:93,\u3005:80,\u8ECA:124,\u7ACB:-292,\u4E0B:154,\u30EB:31,\u7518:227,\u5B9F:97,\u91CD:159,\u4E57:-115,\u5F53:94,"\uFF1A":106,"\uFF3D":-50,\uFF28:-84,\u7684:42,\u76F8:75,\u4E09:58,\u3051:16,\u683C:130,\u6B63:100,"\uFF3B":-16,\u65E5:-25,\u516C:-33,"\uFF14":20,\u30A3:-12,\u308D:-4},UW6:{\u304C:320,"\u3002":-307,\u3066:-16,\u3067:219,\u306F:307,\u3057:581,\u5165:621,\u3069:828,\u3042:-496,\u7A7A:1589,\u306A:218,\u3059:-90,\u3060:95,\u3081:1415,\u5238:1711,\u3055:555,\u3054:-283,\u306E:85,\u6027:2064,\u3046:35,\u3084:819,\u308A:578,\u5834:-864,\u306B:245,\u3064:506,\u308D:352,\u304D:-17,\u3063:301,\u308B:71,\u304B:231,\u3044:365,\u3089:65,\u305D:-101,\u3070:527,\u3051:-213,\u30FC:-66,\u3093:324,\u5F7C:-1272,\u30AF:-346,\u30EB:207,"\uFF10":626,\u304F:240,"\u3001":180,\u98DF:-284,\u904A:-906,\u5BFA:611,"\u30FB":-639,"\uFF1A":1217,\u8A00:-361,\u3086:755,\u614B:221,\u8FBC:679,\u3092:85,\u7684:479,\u53EF:567,\u30BF:380,\u6C17:415,\u601D:-111,\u3071:813,\u307E:170,\u30E1:239,\u304A:-18,\u30D4:780,\u30AB:292,\u9001:-896,\u6765:-261,\u904E:846,\u30A4:-244,\u52B9:-725,\u30B7:-130,\u30B1:-388,\u305A:-403,\u3076:-248,\u713C:643,\u308C:119,\u5E83:-150,\u6A5F:216,\u308F:60,\u30F3:-64,\u65B9:-235,"\uFF11":33,\u3053:41,\u5E97:164,\u5370:360,\u3073:129,\u56DE:-94,\u304E:280,\u4E0D:204,\u3082:-18,\u81EA:123,\u3080:168,\u30D1:-112,\u5468:275,\u51FA:68,\u53C2:114,\u795E:33,\u7740:-20,\u9593:-4,\u7DF4:8,\u3083:-4},UW1:{\u306F:-273,\u3046:275,\u307E:128,\u304A:922,\u3054:890,\u3068:165,\u304C:-385,\u308B:-34,\u305B:210,\u3044:-91,\u3093:289,\u3042:-230,\u3067:-127,\u5B66:209,\u308A:-102,\u6D6E:1464,\u306B:-344,\u7518:-1424,\u3064:241,\u30D0:511,\u306A:-220,\u3066:60,\u6C34:1969,"\u3001":-26,\u96FB:127,\u5F53:-1038,\u3075:1899,\u3089:72,\u308C:-44,\u643A:-86,\u3092:-176,\u305D:137,\u3063:194,\u308D:303,"\uFF3B":-601,\u30FC:113,\u304B:-110,\u9593:572,\u3061:285,\u3086:-428,\u3057:-30,\u5916:301,\u30D5:-155,\u3082:-96,"\uFF10":275,\u7A7A:-524,\u30B9:-251,\u304F:134,\u81EA:412,\u3059:151,\u7528:599,\u3055:-164,\u30C1:183,\u30B1:-196,\u5165:266,\u30C4:134,\u56F0:574,\u5229:-371,\u751F:254,\u6A5F:318,\u5B89:-400,\u753B:-53,\u5EAD:619,\u30A4:211,"\uFF13":-258,\u30E1:96,\u9762:-306,\u4F55:173,\u3053:64,\u554F:588,\u65B9:124,\u767D:-248,\u3058:-49,\u793E:225,\u69D8:365,\u7530:137,\u56FD:-382,\u8FBC:42,\u306E:-31,\u9AD8:170,"\u3002":-17,\u30C3:117,\u3060:63,\u65B0:178,"\uFF0E":-72,\u30E9:92,\u4F7F:-79,\u898B:76,"\uFF1F":113,\u632F:209,"\uFF01":65,\u64AE:-182,\u5238:79,\u3056:120,\u5468:137,\u9577:144,\u3084:-42,\u5C71:114,\u30D1:63,\u597D:50,\u30DA:126,\u7740:-16,\u3081:-12,\u307F:-8,\u500B:-79,\u4E0A:12,\u3048:-8,\u9023:-29,\u30DC:16},BW2:{\u305F\u3068:1475,\u3068\u304A:-3875,\u3068\u3044:274,\u3046\u3084:-2003,\u306A\u3044:-2999,\u306E\u307F:-2622,\u3066\u3044:-1296,\u3067\u3042:-3302,\u306E\u3088:-838,\u3067\u3059:-3035,\u305F\u307E:-2116,\u3044\u305F:-1737,\u306E\u6A5F:-2082,\u306E\u3067:-921,\u3067\u304D:-2119,\u306B\u306F:-1012,\u306B\u3082:-1213,\u306F\u3058:-2465,"\u3001\u305D":-1810,\u304C\u3068:-1022,\u304F\u306A:-1771,\u3067\u3082:-1689,\u306F\u306A:-331,\u306E\u306F:-1100,\u308B\u3068:-643,\u3066\u304A:-2518,\u306A\u3069:-1807,\u5E2F\u96FB:-1351,\u3067\u3057:-1856,"\u3001\u3068":-558,\u307E\u305F:-2737,\u305F\u3060:-2687,\u304F\u3057:-1520,\u308B\u3088:-944,\u3044\u3082:709,\u3082\u3042:-935,\u308A\u3082:-1014,\u3066\u3042:-2039,\u305F\u3044:-1183,\u3066\u307F:-1524,\u305D\u3053:-652,\u3082\u3057:-490,\u3066\u304F:-1248,\u3069\u3082:-675,\u3046\u3069:-1684,\u306E\u524D:-820,\u306E\u3060:-873,\u306A\u304F:-956,\u306B\u306A:-362,\u4EBA\u304C:1674,\u3093\u3069:-722,\u3082\u306E:-753,\u3044\u307E:-421,\u3068\u601D:545,\u308C\u305F:-890,\u306F\u3044:-770,\u3059\u3054:-1196,\u304F\u3060:-1043,"\u30FB\u30FB":-1221,\u3066\u304D:-1069,\u304C\u3063:-1494,\u306F\u3042:-1185,\u3067\u306F:-1027,\u3044\u3064:-659,\u3068\u306A:159,\u6642\u9593:-681,\u304C\u3057:280,\u306B\u3057:-458,\u3046\u307E:-1227,\u305F\u3061:-851,\u306E\u304A:458,\u3070\u3044:-968,"\u3001\u306A":-145,\u305F\u6642:421,\u306E\u3082:-489,\u3068\u304B:-782,\u3089\u306A:-64,\u306A\u304B:-299,\u306E\u304B:-278,\u3067\u306A:-1003,\u305F\u3082:318,\u3068\u3053:-337,\u3082\u306A:-157,\u3057\u305F:-402,\u3082\u3064:-433,\u3044\u3044:-357,\u30FC\u30C9:-523,\u3068\u304D:-230,\u3082\u3061:-157,\u305F\u3088:-393,\u306F\u3067:41,\u3068\u3082:-359,\u3044\u3057:-401,\u3044\u3088:-494,\u306F\u305A:-333,\u3084\u3059:-524,\u3068\u540C:-442,\u3088\u3046:-175,\u3044\u306A:-144,\u30FC\u306A:476,\u308B\u306E:-197,\u3057\u3044:-297,"\u3001\uFF11":-643,\u3066\u3082:-151,\u308A\u306A:191,\u304C\u3088:195,\u306E\uFF11:-539,\u3046\u304B:-137,"\u3001\u6E05":-374,\u4ECA\u65E5:-360,\u3068\u3059:-127,\u3064\u306E:186,"\uFF3D\u4EAC":-152,\u3046\u3044:-93,\u306E\u304C:-101,\u3044\u4EBA:80,\u3051\u3069:-126,\u30FC\u3067:83,\u304C\u3061:62,\u306E\u65B9:96,\u3089\u3044:-54,\u3067\u3044:-33,\u3066\u305F:-37,\u3069\u3053:-20},BW1:{\u306E\u307F:3058,\u4EE5\u4E0A:1223,\u307E\u307E:2830,\u304B\u3089:1723,\u305F\u307E:2162,\u308C\u305F:1494,\u767D\u3044:3534,\u3061\u304C:-2703,\u3081\u3066:969,\u306A\u3044:1045,\u305D\u306E:-1066,\u3067\u306F:-518,\u3063\u305F:166,\u305F\u3068:-948,\u3053\u3068:-1455,\u304F\u308C:922,\u3068\u304B:1688,\u308B\u306E:-1593,\u3046\u306A:513,\u305F\u306E:-1543,\u306E\u306F:1277,\u3088\u308A:1376,\u3067\u3082:667,\u3068\u304C:-1393,\u3057\u3044:917,\u304B\u3082:-1290,\u30C3\u30AF:631,\u3088\u3046:-1620,\u3093\u306A:471,\u3068\u3046:1085,"\u3002\u30FB":2456,\u305F\u3089:949,\u6C17\u306B:-70,\u3066\u3082:623,\u5229\u7528:1018,\u6700\u8FD1:1515,\u304C\u3068:-1545,\u3053\u306E:-1039,\u306B\u3082:816,\u3082\u3064:1694,"\u304C\u3001":1178,\u308C\u3066:-1090,\u308A\u304C:-96,\u308A\u3068:1198,\u3093\u3067:-325,\u307E\u3060:1343,\u306B\u306F:588,\u3082\u3046:1414,\u5C11\u3057:1375,\u3068\u304D:1349,\u3053\u305D:1413,\u308A\u3082:1231,\u308C\u3070:936,\u3051\u3069:1014,\u540C\u3058:1427,\u308B\u3068:202,"\u305F\uFF0E":1736,\u307E\u308A:1018,\u3044\u3046:138,"\u306F\u3001":436,\u3068\u3044:-725,"\u3044\u3001":-329,\u306A\u3089:1251,\u601D\u3044:-1273,"\u3066\u3001":702,\u3042\u308B:141,\u3063\u3066:-196,"\u3067\u3001":572,\u306A\u305C:1571,\u308A\u306B:356,\u308A\u306E:-399,\u307E\u308B:-429,\u308C\u308B:350,\u305F\u3044:242,\u305D\u308C:293,\u3082\u3057:1050,\u306E\u9593:1155,\u306A\u3069:1137,\u3044\u306E:-369,\u3046\u3084:-1096,\u3060\u3051:391,\u3066\u3044:-522,\u3068\u3067:941,\u304F\u3066:680,\u3093\u3060:515,\u30B1\u30FC:-781,\u3044\u3067:-844,\u666E\u6BB5:655,\u306E\u3082:725,\u601D\u3046:57,\u3048\u3070:791,\u304D\u306A:687,\u306B\u611F:-579,\u3044\u305F:310,"\u3001\u3068":310,\u3082\u306E:-538,\u305F\u3060:398,\u306E\u304C:482,\u3066\u308B:372,\u5927\u5909:401,\u306E\u5F8C:753,\u308B\u4EBA:626,\u3057\u304B:96,\u3067\u304D:-364,\u308B\u3067:252,\u307E\u3041:444,\u4F7F\u3044:-715,\u3053\u3046:-591,\u304B\u306A:-137,\u8CB7\u3044:-698,"\uFF01\uFF01":322,\u3081\u308B:-429,"\u306B\u3001":564,"\uFF10\u5186":304,"\u3001\u4ECA":302,\u30FC\u30B8:789,\u3059\u308B:-159,\u53CB\u9054:625,\u30AF\u30EB:437,\u308B\u306B:-442,\u3084\u3089:416,"\u3002\u3042":-619,\u304D\u308A:449,"\u3068\u3001":245,\u306E\u4E0A:589,\u305F\u3081:524,\u307E\u3067:160,"\u304B\u3001":-255,\u3046\u3061:218,\u306A\u304F:149,\u6765\u3066:386,\u304D\u305F:236,\u3079\u304D:424,\u3058\u3066:254,\u3071\u308A:342,\u3093\u3069:-303,"\u30FB\u30FB":237,\u3060\u306A:-302,\u308D\u3046:-315,\u73FE\u5728:281,"\u3002\uFF13":274,\u304A\u5E97:199,\u3066\u305F:147,\u3059\u3089:190,\u3044\u3082:-216,\u306B\u304B:180,\u3044\u306A:-98,\u6C17\u304C:115,\u305F\u308A:102,\u308F\u3089:-71,\u5B9F\u969B:83,\u3068\u306B:-20,"\u3082\u3001":29,\u304F\u3055:-24,\u56FD\u4EBA:24,\u3046\u304B:12,\u306F\uFF11:37,\u3068\u306F:-4},BW3:{\u3046\u307E:4971,\u3082\u306E:3479,\u3042\u308A:1053,\u3044\u305F:712,\u3088\u3046:-404,\u3044\u3046:719,\u4E0A\u304C:1571,\u307E\u3059:-943,\u306F\u3058:3173,\u3068\u3046:-693,\u305F\u307E:1383,\u3061\u304C:1979,\u3044\u3044:1237,\u304A\u308A:-2875,\u306E\u307F:3096,\u53EF\u80FD:402,\u3061\u3083:-1016,\u3053\u3068:899,\u305D\u3053:647,\u3067\u3082:1643,\u305D\u306E:1844,\u306A\u3063:-512,\u3068\u3044:-1257,\u3042\u308B:-339,\u3053\u306E:1656,\u3068\u304D:1917,\u305D\u3046:-1050,\u624B\u306B:1242,\u304B\u3089:-1223,\u6301\u3063:1098,\u3067\u304D:980,\u304B\u3051:2909,\u3068\u3066:2245,\u306A\u308B:481,\u306F\u3057:3011,\u3061\u3087:1986,\u3057\u3066:278,\u3068\u304A:678,\u3082\u3089:2538,\u30E1\u30FC:364,\u3053\u308D:-190,\u305D\u3057:-184,\u304B\u304B:1752,\u3082\u3046:2306,\u3069\u3093:-397,"\u30FB\u30FB":-1499,\u3088\u308A:-1463,\u3057\u307E:-93,\u3068\u3082:1038,\u3081\u3066:-1778,\u3082\u3093:1078,\u3044\u308D:832,\u307E\u3041:1442,\u3060\u3051:-941,\u3057\u305F:813,\u3055\u3093:-1566,\u3046\u3061:444,\u304D\u3063:727,\u3088\u304F:1082,\u3059\u3054:897,\u4EE5\u4E0A:-807,\u306A\u3044:287,\u305F\u3081:686,\u3053\u308C:1075,\u3069\u3046:296,\u306F\u307E:1041,"\u3059\u3002":-152,\u3068\u3063:917,\u6765\u305F:408,\u3057\u3083:1283,\u304B\u3063:-802,\u305F\u3060:1198,\u3057\u3044:-519,\u3059\u3050:1094,\u3082\u3068:1264,\u3084\u3063:422,\u304B\u3082:-670,\u3081\u308B:-1304,\u96FB\u8ECA:121,\u307E\u3057:-670,\u3044\u304B:480,\u30D1\u30BD:589,\u308F\u304B:691,\u306A\u304F:348,\u3044\u308B:556,\u3068\u3053:742,\u4E2D\u3067:414,\u3055\u3044:-672,\u307F\u305F:-739,\u304B\u3064:821,\u3044\u3066:-372,\u306A\u304B:198,\u306A\u3089:-160,\u3060\u3044:680,\u3042\u3063:-93,\u3082\u3063:626,\u307E\u305F:-479,\u3044\u3084:732,\u8003\u3048:429,\u3046\u304B:-268,\u3082\u3064:666,\u307E\u3060:296,\u304D\u307E:-514,\u307E\u3067:-677,\u304A\u8336:627,\u3053\u305D:-520,\u3068\u308A:539,\u3044\u3089:621,\u3067\u3059:-239,\u307E\u308A:-596,\u51FA\u6765:-428,\u3064\u306A:437,\u307B\u3057:-350,\u305F\u3044:-238,\u3053\u3053:552,\u306F\u3044:272,\u884C\u304D:-218,\u697D\u3057:128,"\u3057\u3001":-136,\u3081\u3063:260,\u3093\u306F:438,\u51FA\u3066:128,\u3044\u307E:85,\u3064\u3051:251,\u307F\u304C:-374,\u307E\u305A:233,\u3060\u308D:-357,\u30EB\u30FC:249,\u304C\u3061:-345,\u6599\u7406:8,\u796D\u308A:214,\u4F7F\u3063:109,\u3068\u601D:-161,\u307C\u304F:329,\u30A4\u30F3:203,\u9006\u306B:246,"\u3067\u3001":119,\u3069\u3053:46,\u305A\u3063:121,\u3064\u3044:62,\u307E\u305B:-58,\u3042\u306E:71,\u904E\u304E:-95,\u59CB\u3081:-28,\u307E\u3063:-24,\u7A0B\u5EA6:-24,\u66F8\u3044:12},TW3:{\u3068\u3044\u3046:970,\u3082\u306A\u304F:-1899,\u3068\u3053\u308D:-1724,\u3068\u3057\u3066:655,"\u3001\u3042\u308B":-2756,\u3066\u3044\u308B:-1375,\u306F\u306A\u3044:-473,\u306E\u307E\u307E:-961,\u3059\u3053\u3068:710,\u3066\u3057\u307E:-1361,\u3089\u306A\u3044:-1075,\u306F\u305D\u308C:-1539,\u3066\u3044\u304F:-289,\u3068\u3057\u305F:-1169,\u3068\u8A00\u3063:-1166,\u3066\u3044\u3046:769,\u3067\u3042\u308B:-749,"\u3001\u306A\u3093":-293,\u308B\u3053\u3068:-49,\u3067\u3042\u3063:-812,\u3068\u306A\u3063:229,\u306A\u3093\u3067:574,\u3044\u3068\u3053:75,\u3082\u3044\u3044:-408,\u3082\u3042\u308A:-183,\u3067\u3042\u308A:-535,\u3046\u3044\u3046:-120,\u3070\u3044\u3044:-137,\u306B\u3057\u3066:-37,\u3066\u3044\u305F:-66,\u308B\u3068\u304D:108,\u3067\u3057\u305F:-54,\u3046\u3053\u3068:-4},TW4:{\u3068\u3053\u308D:2195,\u3088\u3046\u306B:-1673,\u304F\u3089\u3044:1598,"\u3057\u305F\u3002":-1569,\u3042\u308A\u307E:-1767,\u304B\u306A\u308A:2848,\u3067\u304D\u305F:2069,"\u307E\u3059\u3002":-1366,\u3088\u3046\u306A:-2232,\u3053\u3068\u304C:-824,"\u3044\u305F\u3002":1066,\u3060\u304B\u3089:1092,\u3046\u3069\u3093:1258,\u305D\u3046\u3067:-925,\u3053\u3068\u306B:-856,\u3082\u3061\u308D:1697,\u3057\u304B\u3057:1383,\u3053\u3068\u3067:380,"\u306A\u3044\u3002":191,\u3053\u3068\u3082:-588,"\u3042\u308A\u3001":-595,\u3061\u306A\u307F:1130,\u3060\u3063\u305F:-1150,\u3059\u308B\u3068:406,"\u3053\u3068\u3002":683,"\u3067\u3082\u3001":628,\u3044\u308D\u3044:590,\u3044\u304B\u306A:651,\u30E1\u30FC\u30EB:256,\u3088\u3046\u3067:-896,\u306A\u304B\u306A:669,\u306A\u304F\u306A:253,\u3057\u306A\u3044:438,\u30BD\u30D5\u30C8:512,\u3053\u3068\u3092:255,\u308F\u3051\u3067:-234,\u307E\u3063\u3066:-824,\u306A\u3093\u3068:481,\u3059\u3054\u3044:314,\u3057\u3066\u304D:278,\u3044\u3048\u3070:397,\u3089\u3057\u3044:424,\u3057\u304B\u3082:494,\u3053\u3068\u306F:-232,\u3042\u305F\u308A:-390,\u98DF\u3079\u3066:140,\u3057\u3066\u3082:-174,\u3067\u304D\u307E:52,\u306A\u3093\u304B:116,\u306A\u3093\u3066:-102,\u3044\u304F\u3089:170,\u89B3\u5149\u5BA2:-75,\u3044\u3044\u3068:-63,"\u3044\u308B\u3002":37,\u3061\u3087\u3063:20,\u305D\u3046\u3044:16},TW2:{\u6C17\u306B\u5165:-4086,\u3067\u306F\u306A:-1086,\u3068\u304C\u3042:-1130,\u304B\u3082\u3057:-463,\u3093\u3067\u3044:-2306,\u305D\u3082\u305D:-1441,\u3046\u306B\u306A:-803,\u3057\u3066\u3044:-406,\u3067\u3082\u3042:-936,\u3063\u305F\u3053:-267,\u3057\u304B\u306A:440,\u3068\u3082\u3042:-757,\u304B\u3089\u306A:-477,\u3048\u308B\u3053:-436,\u3067\u3082\u306A:-207,\u3068\u306F\u3044:-59,\u3048\u3066\u3044:50,\u3057\u3066\u304A:-37},TW1:{\u3068\u3044\u3046:545,\u3066\u3044\u304F:1686,\u3088\u3046\u306A:1298,"\u30FB\u30FB\u30FB":1104,\u6301\u3063\u3066:-1851,\u3057\u304B\u3057:2079,\u3066\u304F\u308C:1444,\u306E\u307E\u307E:1162,\u304B\u306A\u308A:2083,\u3084\u306F\u308A:1728,\u306A\u304C\u3089:1223,\u3087\u3046\u3069:1174,\u3082\u306A\u304F:947,\u601D\u3063\u305F:811,\u3068\u3093\u3069:1250,"\u3001\u305D\u308C":412,"\u306A\u3044\u3001":-1039,\u306A\u3093\u3068:-691,\u3092\u5229\u7528:-1017,\u304C\u3063\u3066:-418,\u3072\u3068\u3064:732,\u3068\u601D\u3046:251,\u307E\u3057\u305F:-268,\u3067\u3042\u308B:267,\u304B\u306A\u304B:698,\u305D\u3057\u3066:556,\u3063\u304B\u308A:599,"\u3002\u305F\u3060":676,\u30EA\u30FC\u30B0:309,\u304D\u306A\u3044:141,\u306F\u305D\u306E:-68,\u3061\u308D\u3093:196,\u304F\u3055\u3093:225,\u308B\u3053\u3068:-271,\u3060\u3063\u3066:164,\u306A\u3063\u3066:-86,\u3059\u3054\u304F:163,\u308D\u3044\u308D:54,"\u3002\u305D\u306E":16,\u304F\u3089\u3044:4}};var yo=window;var np=i=>new yo.DOMParser().parseFromString(i,"text/html");var Ul=class{constructor(e){this.model=new Map(Object.entries(e).map(([t,n])=>[t,new Map(Object.entries(n))])),this.baseScore=-.5*[...this.model.values()].map(t=>[...t.values()]).flat().reduce((t,n)=>t+n,0)}parse(e){if(e==="")return[];let t=this.parseBoundaries(e),n=[],s=0;for(let r of t)n.push(e.slice(s,r)),s=r;return n.push(e.slice(s)),n}parseBoundaries(e){var t,n,s,r,o,a,l,c,u,h,f,d,p;let x=[];for(let m=1;m<e.length;m++){let g=this.baseScore;g+=((t=this.model.get("UW1"))===null||t===void 0?void 0:t.get(e.substring(m-3,m-2)))||0,g+=((n=this.model.get("UW2"))===null||n===void 0?void 0:n.get(e.substring(m-2,m-1)))||0,g+=((s=this.model.get("UW3"))===null||s===void 0?void 0:s.get(e.substring(m-1,m)))||0,g+=((r=this.model.get("UW4"))===null||r===void 0?void 0:r.get(e.substring(m,m+1)))||0,g+=((o=this.model.get("UW5"))===null||o===void 0?void 0:o.get(e.substring(m+1,m+2)))||0,g+=((a=this.model.get("UW6"))===null||a===void 0?void 0:a.get(e.substring(m+2,m+3)))||0,g+=((l=this.model.get("BW1"))===null||l===void 0?void 0:l.get(e.substring(m-2,m)))||0,g+=((c=this.model.get("BW2"))===null||c===void 0?void 0:c.get(e.substring(m-1,m+1)))||0,g+=((u=this.model.get("BW3"))===null||u===void 0?void 0:u.get(e.substring(m,m+2)))||0,g+=((h=this.model.get("TW1"))===null||h===void 0?void 0:h.get(e.substring(m-3,m)))||0,g+=((f=this.model.get("TW2"))===null||f===void 0?void 0:f.get(e.substring(m-2,m+1)))||0,g+=((d=this.model.get("TW3"))===null||d===void 0?void 0:d.get(e.substring(m-1,m+2)))||0,g+=((p=this.model.get("TW4"))===null||p===void 0?void 0:p.get(e.substring(m,m+3)))||0,g>0&&x.push(m)}return x}};var Ct=console.assert,ip=8203,sp=String.fromCharCode(ip),kh={ELEMENT_NODE:1,TEXT_NODE:3},ze={Inline:0,Block:1,Skip:2,Break:3,NoBreak:4,BreakOpportunity:5},cy={AREA:ze.Skip,BASE:ze.Skip,BASEFONT:ze.Skip,DATALIST:ze.Skip,HEAD:ze.Skip,LINK:ze.Skip,META:ze.Skip,NOEMBED:ze.Skip,NOFRAMES:ze.Skip,PARAM:ze.Skip,RP:ze.Skip,SCRIPT:ze.Skip,STYLE:ze.Skip,TEMPLATE:ze.Skip,TITLE:ze.Skip,NOSCRIPT:ze.Skip,HR:ze.Break,LISTING:ze.Skip,PLAINTEXT:ze.Skip,PRE:ze.Skip,XMP:ze.Skip,BR:ze.Break,RT:ze.Skip,WBR:ze.BreakOpportunity,INPUT:ze.Skip,SELECT:ze.Skip,BUTTON:ze.Skip,TEXTAREA:ze.Skip,ABBR:ze.Skip,CODE:ze.Skip,IFRAME:ze.Skip,TIME:ze.Skip,VAR:ze.Skip,NOBR:ze.NoBreak},hy=new Set(["HTML","BODY","ADDRESS","BLOCKQUOTE","CENTER","DIALOG","DIV","FIGURE","FIGCAPTION","FOOTER","FORM","HEADER","LEGEND","LISTING","MAIN","P","ARTICLE","ASIDE","H1","H2","H3","H4","H5","H6","HGROUP","NAV","SECTION","DIR","DD","DL","DT","MENU","OL","UL","LI","TABLE","CAPTION","COL","TR","TD","TH","FIELDSET","DETAILS","SUMMARY","MARQUEE"]),uy={ELEMENT:1,TEXT:3};function fy(i){return i==="inline"?ze.Inline:i==="block"?ze.Block:i.startsWith("ruby")?i==="ruby-text"?ze.Skip:ze.Inline:ze.Block}function dy(i){let e=i.nodeName,t=cy[e];if(t!==void 0)return t;if(typeof yo.getComputedStyle=="function"){let n=yo.getComputedStyle(i);switch(n.whiteSpace){case"nowrap":case"pre":return ze.NoBreak}let s=n.display;if(s)return fy(s)}return hy.has(e)?ze.Block:ze.Inline}var py=i=>{i.style.wordBreak="keep-all",i.style.overflowWrap="anywhere"},Ol=class i{constructor(e){this.chunks=[],this.hasBreakOpportunityAfter=!1,this.nodeOrText=e}static isString(e){return typeof e=="string"}get canSplit(){return!i.isString(this.nodeOrText)}get text(){return i.isString(this.nodeOrText)?this.nodeOrText:this.nodeOrText.nodeValue}get length(){var e,t;return(t=(e=this.text)===null||e===void 0?void 0:e.length)!==null&&t!==void 0?t:0}split(e){let t=this.chunks;if(Ct(t.length===0||t.join("")===this.text),t.length<=1||i.isString(this.nodeOrText))return;let n=this.nodeOrText;if(typeof e=="string"){n.nodeValue=t.join(e);return}let s=n.ownerDocument,r=[];for(let o of t)o&&r.push(s.createTextNode(o)),r.push(null);r.pop(),r=r.map(o=>o||e.cloneNode(!0)),n.replaceWith(...r)}};var Hh=class{constructor(e){this.nodes=[],this.element=e}isEmpty(){return this.nodes.length===0}get text(){return this.nodes.map(e=>e.text).join("")}get lastNode(){return this.nodes.length?this.nodes[this.nodes.length-1]:void 0}setHasBreakOpportunityAfter(){let e=this.lastNode;e&&(e.hasBreakOpportunityAfter=!0)}getForcedOpportunities(){let e=[],t=0;for(let n of this.nodes){if(n.canSplit){let s=n.text;if(s)for(let r=0;r<s.length;++r)s.charCodeAt(r)===ip&&e.push(t+r+1)}t+=n.length,n.hasBreakOpportunityAfter&&e.push(t)}return e}excludeForcedOpportunities(e){let t=this.getForcedOpportunities();if(!t.length)return e;let n=new Set(t);return e.filter(s=>!n.has(s))}};var Fl=class{constructor(e,t){this.separator=sp,this.parser_=e,t!==void 0&&(t.className!==void 0&&(this.className=t.className),t.separator!==void 0&&(this.separator=t.separator))}static hasChildTextNode(e){for(let t of e.childNodes)if(t.nodeType===uy.TEXT)return!0;return!1}applyToElement(e){for(let t of this.getBlocks(e))Ct(!t.isEmpty()),this.applyToParagraph(t)}*getBlocks(e,t){if(Ct(e.nodeType===kh.ELEMENT_NODE),this.className&&e.classList.contains(this.className))return;let n=dy(e);if(n===ze.Skip)return;if(n===ze.Break){t&&!t.isEmpty()&&(t.setHasBreakOpportunityAfter(),yield t,t.nodes=[]),Ct(!e.firstChild);return}if(n===ze.BreakOpportunity){t&&t.setHasBreakOpportunityAfter();return}Ct(n===ze.Block||n===ze.Inline||n===ze.NoBreak);let s=!t||n===ze.Block,r=s?new Hh(e):t;for(let o of e.childNodes)switch(o.nodeType){case kh.ELEMENT_NODE:for(let a of this.getBlocks(o,r))yield a;break;case kh.TEXT_NODE:if(n===ze.NoBreak){let a=o.nodeValue;a&&r.nodes.push(new Ol(a));break}r.nodes.push(new Ol(o));break}s&&!r.isEmpty()&&(yield r)}applyToParagraph(e){if(Ct(e.nodes.length>0),!e.nodes.some(r=>r.canSplit))return;let t=e.text;if(/^\s*$/.test(t))return;let n=this.parser_.parseBoundaries(t);if(n.length<=0)return;Ct(n[0]>0),Ct(n.every((r,o)=>o===0||r>n[o-1])),Ct(n[n.length-1]<t.length);let s=e.excludeForcedOpportunities(n);s.push(t.length+1),this.splitNodes(e.nodes,s),this.applyBlockStyle(e.element)}splitNodes(e,t){var n;Ct(t.length>0),Ct(t.every((c,u)=>u===0||c>t[u-1]));let s=e.reduce((c,u)=>c+u.length,0);Ct(t[t.length-1]>s);let r=0,o=t[0];Ct(o>0);let a=0,l=null;for(let c of e){Ct(o>=a),Ct(c.chunks.length===0);let u=c.text;if(!u)continue;let h=u.length,f=a+h;if(Ct(!l||l.canSplit),!c.canSplit){for(l&&o===a&&(l.chunks.length===0&&l.chunks.push((n=l.text)!==null&&n!==void 0?n:""),l.chunks.push(""));o<f;)o=t[++r];l=null,a=f;continue}if(l=c,o>=f){a=f;continue}let d=c.chunks,p=0;for(;o<f;){let x=o-a;Ct(x>=p),d.push(u.slice(p,x)),p=x,o=t[++r]}Ct(p<h),d.push(u.slice(p)),a=f}Ct(a===s),Ct(r<t.length),Ct(t[r]>=s);for(let c of e)c.split(this.separator)}applyBlockStyle(e){if(this.className){e.classList.add(this.className);return}py(e)}},Bl=class extends Ul{constructor(e,t={separator:sp}){super(e),this.htmlProcessor=new Fl(this,t)}applyElement(e){console.warn("`applyElement` is deprecated. Please use `applyToElement` instead. `applyElement` will be removed in v0.7.0."),this.applyToElement(e)}applyToElement(e){this.htmlProcessor.applyToElement(e)}translateHTMLString(e){if(e==="")return e;let t=np(e);if(Fl.hasChildTextNode(t.body)){let n=t.createElement("span");n.append(...t.body.childNodes),t.body.append(n)}return this.applyToElement(t.body.childNodes[0]),t.body.innerHTML}};var rp=()=>new Bl(tp);var my=rp(),gy=["XR Kaigi 2024","XR Kaigi 2025","\u3082\u304F\u3082\u304F\u4F1A","\u3082\u304F\u3082\u304F","\u3086\u308B\u3044","\u8FFD\u3044\u98A8","\u304B\u6708","\u76DB\u308A\u4E0A\u304C\u308B","\u5408\u3044\u305D\u3046\u306A","\u304A\u3059\u305D\u5206\u3051",...window.DECK&&window.DECK.keepWords||[]],op=/[\u3400-\u9fff々〆]/;function ap(i){let e=new Set,t=0;for(let r of my.parse(i))t+=r.length,e.add(t);for(let r=1;r<i.length;r++)i[r-1]===" "&&i[r]!==" "&&e.add(r);i.replace(/[A-Za-z]{4,}(?=[^\x00-\x7f])/g,(r,o)=>(e.add(o+r.length),r)),e.delete(i.length);for(let r of[...e])op.test(i[r-1])&&op.test(i[r])&&e.delete(r);for(let r of gy){let o=i.indexOf(r);for(;o>=0;){for(let a=o+1;a<o+r.length;a++)e.delete(a);o=i.indexOf(r,o+1)}}for(let r of[...e].sort((o,a)=>o-a))([...e].filter(a=>a>r).sort((a,l)=>a-l)[0]??i.length)-r<=1&&e.delete(r);let n=[],s=0;for(let r of[...e].sort((o,a)=>o-a))n.push(i.slice(s,r)),s=r;return n.push(i.slice(s)),n}var wi=720,lp=document.createElement("canvas").getContext("2d");function zh(i,e,t){let n=[],s="",r=!1;for(let a of i){let l=s+a;if(!s||t(l.trim())<=e){s=l;continue}n.push(s.trim()),s=a.trimStart()}s.trim()&&n.push(s.trim());let o=[];for(let a of n){if(t(a)<=e){o.push(a);continue}r=!0;let l="";for(let c of a)l&&t(l+c)>e?(o.push(l),l=c):l+=c;o.push(l)}return{lines:o,broken:r}}function kl(i,e,t,n,s=!0){lp.font=`${t} ${e}px ${sn}`;let r=l=>lp.measureText(l).width,o=ap(i),a=zh(o,n,r);if(s&&a.lines.length>1&&!a.broken){let l=Math.max(...o.map(u=>r(u.trim()))),c=n;for(let u=0;u<14;u++){let h=(l+c)/2,f=zh(o,h,r);f.lines.length<=a.lines.length&&!f.broken?c=h:l=h}a=zh(o,c,r)}return a}var cp=document.createElement("canvas").getContext("2d");function vo(i,{size:e,min:t,maxLines:n=2,maxWidth:s,weight:r=800,plate:o=null,...a}){let l=e;for(;l>t;l*=.95){let c=o?o.pad??l*.6:l*.15,u=kl(i,Math.round(l*wi),r,(s-c*2)*wi),h=u.lines.length>1&&u.lines.some(f=>[...f.replace(/[、。・）」』\s]/g,"")].length<3);if(u.lines.length<=n&&!u.broken&&!h)break}return xy(i,{size:Math.max(l,t),maxWidth:s,weight:r,plate:o,...a})}function xy(i,{size:e=.2,maxWidth:t=3,weight:n=800,color:s="#eef7f5",align:r="left",lineHeight:o=1.28,plate:a=null,outline:l=null,glow:c=null,balance:u=!0}={}){let h=Math.round(e*wi),f=a?a.pad??e*.6:e*.15,{lines:d}=kl(i,h,n,t*wi-f*2*wi,u);cp.font=`${n} ${h}px ${sn}`;let p=Math.max(...d.map(w=>cp.measureText(w).width)),x=Math.round(f*wi),m=Math.ceil(p+x*2),g=Math.ceil(d.length*h*o+x*2-h*(o-1)+h*.12),y=Math.min(1,4096/m,4096/g),v=document.createElement("canvas");v.width=Math.ceil(m*y),v.height=Math.ceil(g*y);let _=v.getContext("2d");if(_.scale(y,y),a){let w=(a.radius??e*.5)*wi,I=3,F=_.createLinearGradient(0,0,m,g);F.addColorStop(0,a.fill[0]),F.addColorStop(1,a.fill[1]),_.beginPath(),_.roundRect(I,I,m-I*2,g-I*2,w),_.fillStyle=F,_.fill(),a.stroke&&(_.lineWidth=I*1.4,_.strokeStyle=a.stroke,_.stroke())}_.font=`${n} ${h}px ${sn}`,_.textBaseline="top",_.textAlign=r;let T=r==="center"?m/2:r==="right"?m-x:x;d.forEach((w,I)=>{let F=x+I*h*o+h*.02;if(l){_.lineWidth=l.width,_.strokeStyle=l.color,_.lineJoin="round",_.strokeText(w,T,F);return}c&&(_.shadowColor=c,_.shadowBlur=h*.35),_.fillStyle=s,_.fillText(w,T,F),_.shadowBlur=0});let E=new pn(v);E.colorSpace=ht,E.anisotropy=8;let R=m/wi,b=g/wi,M=new gt(R,b);M.translate(R/2,-b/2,0);let S=new Oe(M,new tt({map:E,transparent:!0,depthWrite:!1,side:St,toneMapped:!1}));return(window.__textLog=window.__textLog||[]).push(d.join(" / ")+"  ["+e.toFixed(3)+"]"),{mesh:S,width:R,height:b,lines:d}}var kt={teal:"#7fe3c4",warm:"#ffc46b",coral:"#ff7a59",ink:"#eef7f5",bg:"#05090f"},So=i=>Math.max(0,Math.min(1,i)),Ry=(i,e=1.25)=>1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2),Cy=i=>i*i*i,_p=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,lt={z:2.6,half:1.25,top:2.9,bottom:1.8},yp=new Map;function yu(i,e){let t=yp.get(i);t||(t={tex:null,cbs:[]},yp.set(i,t),new Jn().load(i,n=>{n.colorSpace=ht,t.tex=n;for(let s of t.cbs)s(n);t.cbs=[]})),t.tex?e(t.tex):t.cbs.push(e)}var Iy={halfW:lt.half+.17,top:lt.top+.1,portrait:!1},vp=typeof location<"u"&&new URLSearchParams(location.search).get("layout")==="old";function Py(i){let e=i&&i.portrait?1.3:1,t={\u5927:1,\u4E2D:.6,\u5C0F:.4,...zt.textLevels||{}},n=.2/(t.\u5927||1),s={big:n*t.\u5927*e,mid:n*t.\u4E2D*e,small:n*t.\u5C0F*e};return{...s,title:s.big,chip:s.mid}}function Mp(i){let e=i.top-i.bottom,t=e*.045;if(i.portrait){let a=i.top-t-(e-2*t)*.58,l={x0:-i.halfW+t,x1:i.halfW-t,y0:a,y1:i.top-t},c={x0:-i.halfW,x1:i.halfW,y0:i.bottom,y1:a};return{main:l,scene:c,m:t,u:0,v:((a+i.bottom+(i.qrH||0))/2-(i.top+i.bottom)/2)/(e/2)}}let n=-i.halfW+2*i.halfW*.63,s={x0:-i.halfW+t,x1:n,y0:i.bottom+t,y1:i.top-t},r=i.feedL?Math.max(n+e*.25,i.halfW-i.feedL-t*.4):i.halfW,o={x0:n,x1:r,y0:i.bottom+t,y1:i.top};return{main:s,scene:o,m:t,u:(n+r)/2/i.halfW,v:((o.y0+o.y1)/2-(i.top+i.bottom)/2)/(e/2)}}var Mu=class{constructor(e,{delay:t=0,spin:n=.5,pushable:s=!1,center:r=null,halo:o=null,enterLift:a=.2}={}){this.obj=e,this.home=e.position.clone(),this.homeRotY=e.rotation.y,this.homeScale=e.scale.x,this.mats=[],e.traverse(l=>{if(l.material)for(let c of[].concat(l.material))c.transparent=!0,c.userData.base==null&&(c.userData.base=c.opacity),this.mats.push(c)}),this.delay=t,this.spin=n,this.pushable=s,this.enterLift=a,this.center=r||new D,this.halo=o,this.push=new D,this.glow=0,this.state="hidden",this.t0=0,this.dir=1,this.phase=Math.random()*6.28,e.visible=!1}alpha(e){for(let t of this.mats)t!==(this.halo&&this.halo.material)&&(t.opacity=t.userData.base*e)}},Sp=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),mr={chip:{fill:["rgba(22,58,68,.94)","rgba(10,24,32,.84)"],stroke:"rgba(127,227,196,.55)",pad:.05,radius:.04},big:{fill:["rgba(60,44,18,.95)","rgba(24,16,8,.88)"],stroke:"rgba(255,196,107,.8)",pad:.07,radius:.05},title:{fill:["rgba(6,14,20,.66)","rgba(6,14,20,.52)"],stroke:null,pad:.06,radius:.06}},zl=class{constructor({wipes:e=!0,background:t=!0,lite:n=!1,face:s="audience",Sets:r=null,quality:o="high"}={}){this.scene=new kr,t&&(this.scene.fog=new Br(kt.bg,.045)),this.root=new et,this.scene.add(this.root),this.k=0,this.lite=n,this.pushers=[],this.pointers=[],this.wipesOn=e,this.flips=[],this.buildBackdrop(),this.sets=r&&!n?new r(this.root,{quality:o}):null,this.sets&&bn&&(Kd(this.scene),this.lit=!0),this.sets&&(this.bgCol=new we(kt.bg),this.tmpCol=new we,this.farFloor=new Oe(new gt(240,240),new tt({color:kt.bg,fog:!1,toneMapped:!1})),this.farFloor.rotation.x=-Math.PI/2,this.farFloor.position.y=.002,this.root.add(this.farFloor)),this.loop=new Nl({labelHeight:.17}),this.loop.group.scale.setScalar(.001),this.root.add(this.loop.group),this.loop.group.traverse(a=>{a.isMesh&&a.material&&a.material.map&&(a.userData.read=!0)}),this.loopTarget={pos:new D,scale:.001},this.clusters=dr.map((a,l)=>this.buildCluster(a,l)),e&&this.buildWipes(),this.buildCover(),this.person=null,this.last=0,this.root.traverse(a=>{a.isMesh&&a.userData.read&&this.flips.push(a)}),this.face="audience",this.setFacing(s),this.go(0,{instant:!0})}setFacing(e){if(e===this.face)return;this.face=e;let t=e==="presenter";for(let n of this.flips){if(n.userData.cx==null){n.geometry.computeBoundingBox();let s=n.geometry.boundingBox;n.userData.cx=(s.min.x+s.max.x)/2,n.userData.baseX=n.position.x,n.userData.baseRY=n.rotation.y}n.rotation.y=n.userData.baseRY+(t?Math.PI:0),n.position.x=n.userData.baseX+(t?2*n.userData.cx*Math.cos(n.userData.baseRY):0)}}buildBackdrop(){let e=this.lite?1400:3200,t=new Float32Array(e*3),n=new Float32Array(e*3),s=[new we(kt.teal),new we("#9fb8ff"),new we("#ffffff"),new we(kt.warm)];for(let l=0;l<e;l++){this.lite?t.set([(Math.random()-.5)*30,2.4+Math.random()*8,-14+Math.random()*30],l*3):t.set([(Math.random()-.5)*26,-1+Math.random()*9,-16+Math.random()*21],l*3);let c=s[l%4];n.set([c.r,c.g,c.b],l*3)}let r=new ut;r.setAttribute("position",new yt(t,3)),r.setAttribute("color",new yt(n,3)),this.dust=new Ln(r,new Pn({size:.028,vertexColors:!0,transparent:!0,opacity:this.lite?.4:.6,depthWrite:!1,blending:gn})),this.scene.add(this.dust);let o=new lo(40,80,"#1e3b47","#11232c");o.material.transparent=!0,o.material.opacity=.55,o.material.depthWrite=!1,this.grid=o;let a=new Oe(new di(1.1,64),new tt({color:kt.teal,transparent:!0,opacity:.07,blending:gn,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.005,this.spot=a,this.floorOn=!1}showFloor(e){if(e!==this.floorOn){this.floorOn=e;for(let t of[this.grid,this.spot])e?this.root.add(t):this.root.remove(t)}}buildCluster(e,t){let n=[],s=e.kind||"page",r=(S,w)=>{this.root.add(S);let I=new Mu(S,w);return n.push(I),I};if(s==="cover")return{s:e,items:n,kind:s};let o=Oh(e).length>0&&s!=="loop",a=(e.photos||[]).map(S=>typeof S=="string"?{src:S}:S);if(this.view&&this.view.bottom!=null&&!vp)return this.buildMain(e,t,n,r,a,s,o);if(s==="shots")return this.buildShots(e,t,n,r,a);let l=lt.half*2,c=lt.top,u=!e.hideTitle&&e.title,h=Math.max(a.length,e.photoSlots||0),f=this.view||Iy,d=h&&f.portrait&&f.top-.12-(lt.top+.1)>.45,p=h&&!d?1:o?.55:0,x=l-p,m=-lt.half,g={\u5927:1,\u4E2D:.6,\u5C0F:.4,...zt.textLevels||{}},y={big:.15*g.\u5927/g.\u5927,mid:.15*g.\u4E2D/g.\u5927,small:.15*g.\u5C0F/g.\u5927};if(u){let S=vo(e.title,{size:s==="loop"?.2:y[e.titleLv||"big"]*1.13,min:.08,maxWidth:s==="loop"?l:x,weight:900,glow:"rgba(127,227,196,.45)",plate:mr.title});S.mesh.userData.read=!0;let w=new et;w.add(S.mesh);let I=s==="loop"?-S.width/2:m+(x-S.width)/2;w.position.set(I,c,lt.z),r(w,{delay:.1,spin:.35,pushable:!0,center:new D(S.width/2,-S.height/2,0),halo:vu(S.width,S.height,w)}),c-=S.height+.05}let v=e.screen.length>3,_=e.screen.map((S,w)=>fr(e,w)==="big"?vo(S,{size:y.big,min:.08,maxWidth:x,weight:900,color:kt.warm,plate:mr.big}):vo(S,{size:y[fr(e,w)]*(v?.85:1),min:.05,maxWidth:x,weight:700,plate:mr.chip})),T=v?.025:.04,E=_.reduce((S,w)=>S+w.height+T,0)-T,R=Math.min(1,(c-lt.bottom)/Math.max(.01,E)),b=Math.max(0,..._.map(S=>S.width))*R,M=m+(x-b)/2;if(_.forEach((S,w)=>{S.mesh.userData.read=!0;let I=new et;I.add(S.mesh),I.scale.setScalar(R),I.position.set(M,c,lt.z+.02+w*.01),r(I,{delay:.22+w*.09,spin:.5,pushable:!0,center:new D(S.width/2,-S.height/2,0),halo:vu(S.width,S.height,I)}),c-=(S.height+T)*R}),h){let S=[];for(let F=0;F<h;F++)S.push(a[F]?{ar:a[F].ar||4/3,keep:a[F].keep||a[F].focus,src:a[F].src}:{ar:4/3,src:null});let w;if(d){let F=Math.min(f.halfW-.1,lt.half+.05),k=Math.min(f.top-.12,lt.top+1.5);w={x:-F,y:k,w:F*2,h:k-(lt.top+.1)}}else{let F=lt.half-p+.06,k=Math.max(lt.half+.05,Math.min(f.halfW-.12,lt.half+.95)),G=o?lt.top-.42:lt.top+.05;w={x:F,y:G,w:k-F,h:G-(lt.bottom-.08)}}Dl(S,{x:0,y:0,w:w.w,h:w.h},.05).forEach((F,k)=>{let G=S[k],W=new et,ie=new tt({color:"#ffffff",transparent:!0,opacity:G.src?1:.06,depthWrite:!!G.src,toneMapped:!1,side:St}),J=new Oe(new gt(1,1),ie);J.userData.read=!0,J.scale.set(F.w,F.h,1),W.add(J),G.src?yu(G.src,ue=>{let ge=ue.clone(),[ve,Be,We,je]=F.crop;ge.repeat.set(We,je),ge.offset.set(ve,1-Be-je),ge.needsUpdate=!0,ie.map=ge,ie.needsUpdate=!0}):W.add(new dn(new Xn(new gt(F.w,F.h)),new en({color:kt.teal,transparent:!0,opacity:.45}))),W.position.set(w.x+F.x+F.w/2,w.y-F.y-F.h/2,lt.z-.05-k*.01),r(W,{delay:.3+k*.1,spin:.8,pushable:!0})})}for(let[S,w]of(e.models||[]).entries()){let I=new et;if(I.position.set(...w.pos||[lt.half+.2,2.2,lt.z-.2]),I.scale.setScalar(w.scale||.5),I.rotation.y=w.rotY||0,I.userData.spin=w.spin??.2,Promise.resolve().then(()=>(xp(),gp)).then(({GLTFLoader:F})=>new F().load(w.src,k=>{I.add(k.scene);let G=n.find(W=>W.obj===I);G&&(G.mats=[],I.traverse(W=>{if(W.material)for(let ie of[].concat(W.material))ie.transparent=!0,ie.userData.base=ie.opacity,G.mats.push(ie)}))})),!this.lit){this.scene.add(new hs("#dff","#203038",1.4));let F=new vi("#fff",1.6);F.position.set(2,4,3),this.scene.add(F),this.lit=!0}r(I,{delay:.35+S*.1,spin:1.2,pushable:!0})}return{s:e,items:n,kind:s,hasLoop:o}}buildMain(e,t,n,s,r,o,a){let l=this.view,c=Mp(l),u=lt.z,h=(zt.pageQrPages||[]).includes(t)&&!l.portrait?{...c.main,y0:c.main.y0+(l.qrH||0)+c.m*.6}:c.main,f=h.x1-h.x0,d=h.y1-h.y0,p=c.m*.55,x=Math.max(r.length,e.photoSlots||0),m=(O,Y)=>vo(O,Y),g=(O,Y,ae,se,P)=>{O.mesh.userData.read=!0;let j=new et;j.add(O.mesh),j.position.set(Y,ae,u+.02+se*.01),s(j,{delay:P,spin:.5,pushable:!0,center:new D(O.width/2,-O.height/2,0),halo:vu(O.width,O.height,j)})},y=(O,Y,ae=.3)=>{let se=Dl(O,{x:0,y:0,w:Y.w,h:Y.h},p*.8);return se.forEach((P,j)=>{let V=O[j],K=new et,Z=new tt({color:"#ffffff",transparent:!0,opacity:V.src?1:.06,depthWrite:!!V.src,toneMapped:!1,side:St}),oe=new Oe(new gt(1,1),Z);oe.userData.read=!0,oe.scale.set(P.w,P.h,1),K.add(oe),K.add(new dn(new Xn(new gt(P.w,P.h)),new en({color:"#ffffff",transparent:!0,opacity:V.src?.5:.45}))),V.src&&yu(V.src,re=>{let ce=re.clone(),[Ne,Ie,L,A]=P.crop;ce.repeat.set(L,A),ce.offset.set(Ne,1-Ie-A),ce.needsUpdate=!0,Z.map=ce,Z.needsUpdate=!0}),K.position.set(Y.x+P.x+P.w/2,Y.y-P.y-P.h/2,u-.05-j*.01),s(K,{delay:ae+j*.1,spin:.8,pushable:!0})}),se};if(o==="shots"){let O=r.map(K=>({src:K.src,ar:K.ar||.8,focus:[0,0,1,1]}));if(!O.length)for(let K=0;K<x;K++)O.push({src:null,ar:.8});let Y=h.x0,ae=l.portrait?h.x1:l.halfW-c.m*2-(l.qrW||0),se=ae-Y,P=()=>{let K=O.map(ce=>ce.ar),Z=K.reduce((ce,Ne)=>ce+Ne,0),oe=Math.min(d,(se-p*2*(O.length-1))/Z),re=Y+(se-(Z*oe+p*2*(O.length-1)))/2;return O.map((ce,Ne)=>{let Ie=ce.ar*oe,L={x:re+Ie/2,y:h.y1-(d-oe)/2-oe/2,w:Ie,h:oe};return re+=Ie+p*2,L})},j=O.map((K,Z)=>{let oe=new et,re=new tt({color:"#ffffff",transparent:!0,opacity:K.src?1:.07,toneMapped:!1,depthWrite:!1,side:St}),ce=new Oe(new gt(1,1),re);ce.userData.read=!0;let Ne=new dn(new Xn(new gt(1,1)),new en({color:"#ffffff",transparent:!0,opacity:.4}));return oe.add(ce,Ne),oe.userData.mesh=ce,oe.userData.frame=Ne,K.src&&yu(K.src,Ie=>{re.map=Ie,re.needsUpdate=!0,K.ar=Ie.image.width/Ie.image.height,queueMicrotask(()=>V())}),oe}),V=()=>P().forEach((K,Z)=>{let oe=j[Z];oe.userData.mesh.scale.set(K.w,K.h,1),oe.userData.frame.scale.set(K.w,K.h,1),oe.position.set(K.x,K.y,u-.04-Z*.01);let re=n.find(ce=>ce.obj===oe);re&&re.home.copy(oe.position)});return V(),j.forEach((K,Z)=>s(K,{delay:.15+Z*.14,spin:.7,pushable:!0})),V(),{s:e,items:n,kind:o,hasLoop:!1}}let v=!e.hideTitle&&e.title,_=e.big||[],T=o==="loop",E=O=>{O&&(O.mesh.geometry.dispose(),O.mesh.material.map&&O.mesh.material.map.dispose(),O.mesh.material.dispose())},R=Py(l),b=R[e.titleLv||"big"],M=v?m(e.title,{size:b,min:b*.85,maxLines:2,maxWidth:f,weight:900,glow:"rgba(127,227,196,.45)",plate:mr.title}):null,S=[],w=M?[M]:[],I=w.length?w.reduce((O,Y)=>O+Y.height,0)+p*.5*(w.length-1)+p:0,F=O=>{let Y=O;w.forEach((ae,se)=>{g(ae,h.x0,Y,0,.1+se*.06),Y-=ae.height+p*.5})},k=h.y1-I,G=k,W=G-h.y0,ie=e.screen.map((O,Y)=>({t:O,j:Y})).filter(O=>!S.includes(O.j)),J=[1,.92,.85,.78,.7,.62,.55],ue=(O,Y)=>{for(let ae of J){let se=Math.max(.7,ae),P=ie.map(({t:Z,j:oe})=>{let re=fr(e,oe),ce=R[re],Ne=re==="big"?m(Z,{size:ce*ae,min:ce*ae*.9,maxLines:3,maxWidth:O,weight:900,color:kt.warm,plate:{...mr.big,pad:ce*.32*se}}):m(Z,{size:ce*ae,min:ce*ae*.9,maxLines:re==="small"?3:4,maxWidth:O,weight:700,plate:{...mr.chip,pad:ce*.45*se}});return Ne.sub=!!(e.sub&&e.sub[oe]),Ne.big=re==="big",Ne}),j=R.chip*.38*se,V=(Z,oe)=>oe===0?0:Z.sub?j*.3:j,K=P.reduce((Z,oe,re)=>Z+oe.height+V(oe,re),0);if(K<=Y||ae===J[J.length-1])return{chips:P,cg:j,gapOf:V,need:K,k:ae,w:Math.max(0,...P.map(Z=>Z.width))};P.forEach(E)}},ge=[];for(let O=0;O<x;O++)ge.push(r[O]?{ar:r[O].ar||4/3,keep:r[O].keep||r[O].focus,src:r[O].src}:{ar:4/3,src:null});let ve=O=>Dl(ge,{x:0,y:0,w:O.w,h:O.h},p*.8).reduce((Y,ae)=>Y+ae.w*ae.h,0),Be,We=null,je=a?Math.min(f*.3,W*.42):0,$=0;if(x&&ie.length){let O=[],Y=Math.max(...ie.map(se=>[...se.t].length*R[fr(e,se.j)]));if(!l.portrait){let se=Y*1.02+R.chip*1.1,P=Math.max(0,...ie.filter(Z=>fr(e,Z.j)==="big").map(Z=>[...Z.t].length*R.big)),j=Math.min(f*.6,Math.max(f*.26,P*.66+R.big*.5,se<=f*.6?se:se/2+R.chip*.6)),V=ue(j,W-(a?je+p:0)),K={x:h.x0+Math.max(Math.min(j,V.w+.02),je*1.3)+p,y:G,w:0,h:W};K.w=h.x1-K.x,O.push({t:V,box:K,score:ve(K)*Math.pow(V.k,.6)})}if(!a||l.portrait){let se=ue(f,l.portrait?W*.45:W*.36),P=G-se.need-p,j={x:h.x0,y:P,w:f,h:P-h.y0};O.push({t:se,box:j,score:ve(j)*Math.pow(se.k,.6)})}let ae=se=>se.chips.some(P=>P.big&&(P.lines?Array.isArray(P.lines)?P.lines.length:P.lines:1)>2);O.forEach(se=>{se.score=ve(se.box)*(se.t.k<1?.3*se.t.k:1)*(ae(se.t)?.2:1)}),O.sort((se,P)=>P.score-se.score),Be=O[0].t,We=O[0].box;for(let se of O.slice(1))se.t.chips.forEach(E)}else x?(Be={chips:[],cg:0,gapOf:()=>0,need:0},We={x:h.x0,y:G,w:f,h:W}):(Be=ue(a?f-je-p:f,W),!a&&!T&&($=Math.max(0,(W-Be.need)*.4)));F(h.y1-$),k-=$,Be.chips.forEach((O,Y)=>{k-=Be.gapOf(O,Y),g(O,h.x0,k,Y+1,.22+Y*.09),k-=O.height});let U=k,N=a?{L:je}:null,H=null;if(T){let O=U-p,Y=O-h.y0,ae=Math.min(f,Y);H={pos:new D(h.x0+f/2,O-Y/2,u),scale:ae/2.9}}else if(a){let O=N.L;H={pos:new D(h.x0+O*(x?.72:.95),h.y0+O/2,u),scale:O/2.9}}return x&&y(ge,We),{s:e,items:n,kind:o,hasLoop:a,loopAt:H}}buildWipes(){this.wipes=[[.32,kt.teal,3.6],[.6,kt.warm,3.3],[.18,kt.coral,3.9]].map(([e,t,n],s)=>{let r=new Oe(new gt(e,7),new tt({color:t,transparent:!0,opacity:.92,depthWrite:!1,toneMapped:!1}));return r.rotation.z=.32,r.position.set(0,1.8,n),r.visible=!1,r.userData.i=s,this.root.add(r),r}),this.wipeT0=-1e9}setWipeColors(e){!this.wipes||!e||[e.a,e.b,e.c].forEach((t,n)=>t&&this.wipes[n].material.color.set(t))}buildShots(e,t,n,s,r){let o=Math.max(r.length,e.photoSlots||0),a=1,l=.16,c=new Jn,u=[];for(let f=0;f<o;f++){let d=new et,p=r[f],x=new tt({color:"#ffffff",transparent:!0,opacity:p?1:.07,toneMapped:!1,depthWrite:!1,side:St}),m=new Oe(new gt(1,1),x);m.userData.read=!0;let g=new dn(new Xn(new gt(1,1)),new en({color:kt.teal,transparent:!0,opacity:p?.35:.6}));d.add(m,g);let y={g:d,w:a*.95},v=_=>{y.w=a*_,m.scale.set(y.w,a,1),g.scale.set(y.w,a,1),h()};v(.95),p&&c.load(p.src,_=>{_.colorSpace=ht,x.map=_,x.needsUpdate=!0,v(_.image.width/_.image.height)}),u.push(y),s(d,{delay:.15+f*.14,spin:.7,pushable:!0})}function h(){let f=u.reduce((x,m)=>x+m.w,0)+l*(u.length-1),d=Math.min(1,(lt.half*2+.3)/f),p=-f*d/2;u.forEach((x,m)=>{x.g.scale.setScalar(d),x.g.position.set(p+x.w*d/2,lt.bottom+.02+a*d/2,lt.z-Math.abs(m-(u.length-1)/2)*.12),x.g.rotation.y=(m-(u.length-1)/2)*.12;let g=n.find(y=>y.obj===x.g);g&&(g.home.copy(x.g.position),g.homeRotY=x.g.rotation.y,g.homeScale=d),p+=(x.w+l)*d})}return h(),{s:e,items:n,kind:"shots",hasLoop:!1}}buildCover(){let e=document.createElement("canvas"),t=new pn(e);t.colorSpace=ht;let n=new Oe(new gt(1,1),new tt({map:t,toneMapped:!1,transparent:!0}));n.renderOrder=10;let s=new et;s.add(n);let r=new fn({uniforms:{uT:{value:0},uSize:{value:4},uW:{value:1}},vertexShader:`
        attribute vec3 aColor; attribute vec4 aRand; attribute float aInk;
        uniform float uT, uSize, uW;
        varying vec3 vColor; varying float vA;
        void main() {
          float d = clamp(uT * 1.65 - aRand.x * 0.35 - (position.x / uW + 0.5) * 0.3, 0.0, 1.0);
          float e = d * d;
          vec3 p = position;
          p += vec3((aRand.y - 0.5) * 2.4, (aRand.z - 0.35) * 1.8, -0.4 - aRand.w * 4.0) * e * 2.2;
          p.x += sin(d * 5.0 + aRand.w * 30.0) * 0.18 * d;
          p.y += cos(d * 4.0 + aRand.y * 30.0) * 0.18 * d;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          // \u5730\u306E\u767D\u306F\u65E9\u3081\u306B\u9752\u7DD1\u3078\u6EB6\u3051\u3066\u6D88\u3048\u3001\u6587\u5B57\u3084\u8272\u306E\u7C92\u306F\u9577\u304F\u6B8B\u3063\u3066\u5149\u308B
          float bg = 1.0 - aInk;
          gl_PointSize = uSize * (1.0 + bg * 0.5 + d * (0.8 + aInk * 1.2) - bg * smoothstep(0.05, 0.5, d) * 0.7) / -mv.z;
          vColor = mix(aColor, vec3(0.5, 0.89, 0.77), bg * smoothstep(0.0, 0.35, d) * 0.85);
          vA = mix(1.0 - smoothstep(0.55, 1.0, d), 1.0 - smoothstep(0.08, 0.55, d), bg);
        }`,fragmentShader:`
        varying vec3 vColor; varying float vA;
        void main() {
          float r = length(gl_PointCoord - 0.5);
          if (r > 0.5) discard;
          gl_FragColor = vec4(vColor, vA * (1.0 - smoothstep(0.32, 0.5, r)));
        }`,transparent:!0,depthWrite:!1,depthTest:!1}),o=new Ln(new ut,r);o.renderOrder=11,o.frustumCulled=!1,o.visible=!1,s.add(o),this.cover={group:s,plane:n,points:o,canvas:e,tex:t,state:"slide",t:0,t0:0,w:0,h:0}}layoutCover(e,t){let n=this.cover;if(Math.abs(n.w-e)<1e-4&&Math.abs(n.h-t)<1e-4)return;n.w=e,n.h=t;let s=1920,r=Math.round(s*t/e);n.canvas.width=s,n.canvas.height=r,Ly(n.canvas.getContext("2d"),s,r,dr[0]),n.tex.needsUpdate=!0,n.plane.scale.set(e,t,1);let o=6,a=n.canvas.getContext("2d").getImageData(0,0,s,r).data,l=[],c=[],u=[],h=[],f=[a[0],a[1],a[2]];for(let p=0;p<r;p+=o)for(let x=0;x<s;x+=o){let m=(p*s+x)*4,g=Math.abs(a[m]-f[0])+Math.abs(a[m+1]-f[1])+Math.abs(a[m+2]-f[2]),y=Math.min(1,g/90);y<.5&&Math.random()>.33||(h.push(y),l.push((x/s-.5)*e,(.5-p/r)*t,0),c.push(a[m]/255,a[m+1]/255,a[m+2]/255),u.push(Math.random(),Math.random(),Math.random(),Math.random()))}let d=new ut;d.setAttribute("position",new Ye(l,3)),d.setAttribute("aColor",new Ye(c,3)),d.setAttribute("aRand",new Ye(u,4)),d.setAttribute("aInk",new Ye(h,1)),n.points.geometry.dispose(),n.points.geometry=d,n.points.material.uniforms.uW.value=e,n.cols=s/o}setViewport(e,t){let n=this.cover;if(!n.cols)return;let s=e/(2*Math.tan(Ti.degToRad(t)/2));n.points.material.uniforms.uSize.value=n.w/n.cols*s*1.6}get coverShown(){return this.cover.state!=="gone"}go(e,{instant:t=!1}={}){let n=this.k,s=performance.now();if(e===n&&!t)return;this.k=e;let r=e>=n?1:-1,o=this.cover,a=.22;t?(o.state=e===0?"slide":"gone",o.t=e===0?0:1):n===0&&e>0?(o.state="reveal",o.t0=s,a=1):e===0?(o.state="reform",o.t0=s):this.wipes&&!this.sets&&(this.wipeT0=s,this.wipeDir=r),this.sets&&(this.sets.go(e,{instant:t}),this.palette=this.sets.palette(e),this.setWipeColors(this.palette),!t&&e>0&&n>0&&(a=.45)),this.clusters.forEach((u,h)=>u.items.forEach(f=>{if(t){f.state=h===e?"idle":"hidden",f.obj.visible=h===e,f.t0=s;return}h===e?(f.state="in",f.t0=s+(a+f.delay)*1e3,f.dir=r):f.state!=="hidden"&&(f.state="out",f.t0=s+f.delay*300,f.dir=r)}));let l=dr[e],c=this.clusters[e];this.loop.setActive(Oh(l)),c.loopAt?this.loopTarget={pos:c.loopAt.pos.clone(),scale:c.loopAt.scale}:c.kind==="loop"?this.loopTarget={pos:new D(0,2.2,lt.z),scale:.33}:c.hasLoop?this.loopTarget={pos:new D(lt.half-.22,2.62,lt.z),scale:.17}:this.loopTarget={pos:new D(0,2.3,lt.z-2),scale:.001},t&&(this.loop.group.position.copy(this.loopTarget.pos),this.loop.group.scale.setScalar(Math.max(.001,this.loopTarget.scale)))}setView(e){let t=[e.halfW.toFixed(2),e.top.toFixed(2),(e.bottom??0).toFixed(2),(e.qrH??0).toFixed(2),e.portrait].join("|");if(t===this.viewKey)return;this.viewKey=t,this.view=e;let n=performance.now(),s=e.bottom!=null&&!vp;this.sets&&this.sets.setView&&this.sets.setView(s?{...e,frame:Mp(e)}:null),dr.forEach((o,a)=>{if((o.kind||"page")==="cover"||!s&&(!(o.photos&&o.photos.length)||(o.kind||"page")==="shots"))return;let l=this.clusters[a];for(let u of l.items)this.root.remove(u.obj),u.obj.traverse(h=>{if(h.isMesh){let f=this.flips.indexOf(h);f>=0&&this.flips.splice(f,1)}});let c=this.buildCluster(o,a);for(let u of c.items)u.obj.traverse(h=>{h.isMesh&&h.userData.read&&this.flips.push(h)});for(let u of c.items)u.state=a===this.k?"idle":"hidden",u.obj.visible=a===this.k,u.t0=n;this.clusters[a]=c});let r=this.clusters[this.k];r&&r.loopAt&&(this.loopTarget={pos:r.loopAt.pos.clone(),scale:r.loopAt.scale})}setPerson(e){this.person&&this.root.remove(this.person),this.person=e,e&&this.root.add(e)}cameraOffset(e){return this.sets&&this.sets.cameraOffset?this.sets.cameraOffset(e):null}tick(e){let t=Math.min(.1,(e-(this.last||e))/1e3);this.last=e;let n=e/1e3,s=1-Math.exp(-t*10),r=this.cover;if(r.state==="reveal"?(r.t=So((e-r.t0)/2600),r.t>=1&&(r.state="gone")):r.state==="reform"&&(r.t=1-So((e-r.t0)/1500),r.t<=0&&(r.state="slide")),r.plane.visible=r.state==="slide"||r.state==="reveal"&&r.t<.45||r.state==="reform"&&r.t<.4,r.plane.material.opacity=r.state==="slide"?1:r.state==="reveal"?1-Sp(r.t/.45):1-Sp(r.t/.4),r.points.visible=r.state==="reveal"||r.state==="reform",r.points.material.uniforms.uT.value=r.state==="reform"?_p(r.t):r.t,r.group.visible=r.state!=="gone",this.sets){this.sets.tick(e);let d=this.sets.colors(),p=1-Math.exp(-t*6);this.bgCol.lerp(this.tmpCol.set(d?d.wall:kt.bg),p),this.farFloor.material.color.lerp(this.tmpCol.set(d?d.floor:kt.bg),p),this.scene.background=this.bgCol,this.scene.fog&&this.scene.fog.color.copy(this.bgCol)}let o=new D,a=new D,l=new D,c=new D,u=this.root.getWorldQuaternion(new Lt).invert();for(let d of this.clusters)for(let p of d.items){if(p.state==="hidden")continue;let x=p.obj,m=(e-p.t0)/1e3,g=0,y=0,v=0,_=1,T=1,E=0;if(p.state==="in"){if(m<0){x.visible=!1;continue}x.visible=!0;let b=Ry(So(m/.95));g=p.dir*3.2*(1-b),y=p.enterLift*(1-b),v=p.dir*p.spin*(1-b),E=-.8*(1-b),_=So(m/.3),T=.7+.3*Math.min(1,b),m>=.95&&(p.state="idle")}else if(p.state==="out"){let b=Cy(So(m/.55));if(g=-p.dir*3.6*b,y=.3*b,v=-p.dir*p.spin*b,E=-.5*b,_=1-b,m>=.55){p.state="hidden",x.visible=!1;continue}}else y=Math.sin(n*.7+p.phase)*.008;let R=0;if(o.set(0,0,0),p.pushable&&p.state==="idle"&&(this.pushers.length||this.pointers.length)){l.copy(p.center).multiplyScalar(x.scale.x).add(p.home),this.root.localToWorld(a.copy(l));for(let M of this.pushers){let S=a.clone().sub(M.p),w=M.r||.3,I=S.length();if(I<w*1.6&&(R=1),I<w){let F=Math.pow(1-I/w,2)*.3;S.normalize().multiplyScalar(F),o.add(S)}}this.pushers.length&&o.applyQuaternion(u);let b=.5*Math.hypot(p.center.x*2,p.center.y*2)*x.scale.x;for(let M of this.pointers){c.copy(l).sub(M.o);let S=c.dot(M.d);if(S<=.2)continue;c.addScaledVector(M.d,-S).length()<Math.max(.12,b*.8)&&(R=1,o.addScaledVector(M.d,-.06))}}p.push.lerp(o,s),p.glow+=(R-p.glow)*s,x.position.set(p.home.x+g+p.push.x,p.home.y+y+p.push.y,p.home.z+E+p.push.z),x.rotation.y=p.homeRotY+v+(x.userData.spin?n*x.userData.spin:0),x.scale.setScalar(p.homeScale*T*(1+p.glow*.07)),p.alpha(_),p.halo&&(p.halo.material.opacity=p.glow*.5*_)}if(this.wipes){let d=(e-this.wipeT0)/1e3;this.wipes.forEach(p=>{let x=(d-p.userData.i*.07)/.85;p.visible=x>0&&x<1,p.visible&&(p.position.x=this.wipeDir*(5.5-_p(x)*12))})}let h=this.loop.group;h.position.lerp(this.loopTarget.pos,1-Math.exp(-t*5));let f=h.scale.x+(this.loopTarget.scale-h.scale.x)*(1-Math.exp(-t*5));h.scale.setScalar(Math.max(.001,f)),this.loop.spin.rotation.z=-n*.08,this.loop.fade=Math.min(1,f/.1),this.loop.tick(e),this.dust.rotation.y=n*.006}};function vu(i,e,t){let n=new Oe(new gt(i+.08,e+.08),new tt({color:kt.warm,transparent:!0,opacity:0,blending:gn,depthWrite:!1}));return n.position.set(i/2,-e/2,-.01),n.material.userData.base=0,t.add(n),n}function Ly(i,e,t,n){let s='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP",Meiryo,sans-serif';i.fillStyle="#f6f5f1",i.fillRect(0,0,e,t);let r=Math.min(e/1920,t/1080),o=e*.08;i.fillStyle="#1f6f62",i.fillRect(o,t*.2,90*r,10*r),i.fillStyle="#6b6b66",i.font=`700 ${40*r}px ${s}`,i.textBaseline="top",i.fillText(zt.event,o,t*.2+34*r);let[a,...l]=n.title.split(/\s+/);i.fillStyle="#14181c",i.font=`900 ${150*r}px ${s}`,i.fillText(a,o-6*r,t*.2+110*r),i.font=`700 ${58*r}px ${s}`,i.fillStyle="#2c3338",i.fillText(l.join(" "),o,t*.2+300*r),i.fillStyle="#14181c";let c=n.screen.join("\u3000\uFF0F\u3000"),u=46*r;i.font=`700 ${u}px ${s}`;let h=e-o*2,f=i.measureText(c).width;f>h&&(u*=h/f,i.font=`700 ${u}px ${s}`),i.fillText(c,o,t*.78),i.fillStyle="#d9d6cc",i.fillRect(o,t*.78-30*r,e-o*2,2*r)}Un();var Eu=tm(wp(),1);function Su(i,e,t){let n=new pn(t);n.colorSpace=ht,n.anisotropy=4;let s=new Oe(new gt(i,e),new tt({map:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1}));return s.renderOrder=50,s}var Gl=class{constructor(e){this.camera=e,this.group=new et,this.body=new et,this.group.add(this.body),e.add(this.group),this.accent="#7fe3c4",this.posts=[],this.cards=[],this.feedOn=!1,this.qrOn=!0,this.shown=!1,this.vis=0,this.buildQr(),this.buildPageQr(),this.prevQ=new Lt,this.sway=new pe,this.swayV=new pe,this.layout(16/9,38)}buildQr(){let e=(0,Eu.default)(0,"M");e.addData(Qd()),e.make();let t=e.getModuleCount(),n=10,s=3,r=(t+s*2)*n,o=560,a=24,l=o-a*2,c=84,u=document.createElement("canvas");u.width=o,u.height=o+c;let h=u.getContext("2d");this.qrCanvas=u,this.drawQrCard=()=>{h.clearRect(0,0,u.width,u.height),h.beginPath(),h.roundRect(4,4,o-8,u.height-8,30),h.fillStyle="rgba(8,16,22,.9)",h.fill(),h.lineWidth=6,h.strokeStyle=this.accent,h.stroke(),h.fillStyle="#fff",h.beginPath(),h.roundRect(a,a,l,l,14),h.fill(),h.imageSmoothingEnabled=!1;let f=document.createElement("canvas");f.width=f.height=r;let d=f.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,r,r),d.fillStyle="#06121a";for(let m=0;m<t;m++)for(let g=0;g<t;g++)e.isDark(m,g)&&d.fillRect((g+s)*n,(m+s)*n,n,n);h.drawImage(f,a,a,l,l);let p=Fh(),x=46;for(h.font=`900 ${x}px ${sn}`;h.measureText(p).width>o-a*2&&x>24;)x-=2,h.font=`900 ${x}px ${sn}`;h.fillStyle=this.accent,h.textBaseline="middle",h.textAlign="center",h.fillText(p,o/2,o+c/2-6),h.textAlign="left",this.qrMesh&&(this.qrMesh.material.map.needsUpdate=!0)},this.drawQrCard(),this.qrMesh=Su(1,(o+c)/o,u),this.body.add(this.qrMesh)}buildPageQr(){this.pageGroup=new et,this.camera.add(this.pageGroup),this.pageOn=!1,this.pageVis=0;let e=(0,Eu.default)(0,"M");e.addData(zt.publicUrl),e.make();let t=e.getModuleCount(),n=10,s=3,r=(t+s*2)*n,o=560,a=24,l=o-a*2,c=84,u=document.createElement("canvas");u.width=o,u.height=o+c;let h=u.getContext("2d");this.drawPageCard=()=>{h.clearRect(0,0,u.width,u.height),h.beginPath(),h.roundRect(4,4,o-8,u.height-8,30),h.fillStyle="rgba(8,16,22,.9)",h.fill(),h.lineWidth=6,h.strokeStyle="#f3efe6",h.stroke(),h.fillStyle="#fff",h.beginPath(),h.roundRect(a,a,l,l,14),h.fill(),h.imageSmoothingEnabled=!1;let f=document.createElement("canvas");f.width=f.height=r;let d=f.getContext("2d");d.fillStyle="#fff",d.fillRect(0,0,r,r),d.fillStyle="#06121a";for(let p=0;p<t;p++)for(let x=0;x<t;x++)e.isDark(p,x)&&d.fillRect((x+s)*n,(p+s)*n,n,n);h.drawImage(f,a,a,l,l),h.font=`900 44px ${sn}`,h.fillStyle="#f3efe6",h.textBaseline="middle",h.textAlign="center",h.fillText("\u624B\u5143\u3067\u30B9\u30E9\u30A4\u30C9\u3092\u898B\u308B",o/2,o+c/2-6),h.textAlign="left",this.pageMesh&&(this.pageMesh.material.map.needsUpdate=!0)},this.drawPageCard(),this.pageMesh=Su(1,(o+c)/o,u),this.pageGroup.add(this.pageMesh)}setPage(e){this.pageOn=(zt.pageQrPages||[]).includes(e);let t=e===0;t!==this.pageRight&&(this.pageRight=t,this.pageVis=0,this.placePage())}placePage(){if(!this.pageTw)return;let e=this.pageTw-this.pageMargin-this.qrW/2;this.pageGroup.position.set(this.pageRight?e:-e,-this.pageTh+this.pageMargin+this.qrH/2,-1)}layout(e,t){this.aspect=e,this.fov=t;let n=1,s=Math.tan(Ti.degToRad(t)/2)*n,r=s*e;this.H=s*2;let o=Math.min(this.H*.2,r*2*.24),a=o*this.qrMesh.geometry.parameters.height;this.qrMesh.scale.set(o,o,1);let l=this.H*.03;this.group.position.set(r-l-o/2,-s+l+a/2,-n),this.qrH=a,this.qrW=o,this.pageMesh.scale.set(o,o,1),this.pageTw=r,this.pageTh=s,this.pageMargin=l,this.placePage(),this.placeCards(!0)}setAccent(e){!e||e===this.accent||(this.accent=e,this.drawQrCard(),this.cards.forEach(t=>t.draw()))}setShown(e){this.shown=e}setVisible({qr:e,feed:t}){e!=null&&(this.qrOn=e),t!=null&&(this.feedOn=t),this.qrMesh.visible=this.qrOn,this.placeCards(!0)}addPosts(e){for(let t of e){let s=document.createElement("canvas");s.width=560;let r=kl((t.text||"").replace(/\s+/g," ").trim(),28,600,504,!1).lines.slice(0,4);s.height=70+r.length*40+18;let o=s.getContext("2d"),a={draw:()=>{o.clearRect(0,0,s.width,s.height),o.beginPath(),o.roundRect(3,3,554,s.height-6,22),o.fillStyle="rgba(10,22,30,.88)",o.fill(),o.lineWidth=3,o.strokeStyle="rgba(255,255,255,.14)",o.stroke(),o.textBaseline="top",o.font=`800 26px ${sn}`,o.fillStyle=this.accent,o.fillText(t.name||"",26,20);let c=o.measureText(t.name||"").width;o.font=`600 20px ${sn}`,o.fillStyle="#8aa2a8",o.fillText(t.user?"@"+t.user:"",26+c+12,26),o.font=`600 28px ${sn}`,o.fillStyle="#eef7f5",r.forEach((u,h)=>o.fillText(u,26,64+h*40)),l.material.map.needsUpdate=!0}},l=Su(1,s.height/560,s);a.mesh=l,a.h=s.height/560,a.born=performance.now(),a.y=null,a.draw(),this.body.add(l),this.cards.push(a)}for(;this.cards.length>6;){let t=this.cards.shift();this.body.remove(t.mesh),t.mesh.material.map.dispose(),t.mesh.material.dispose()}this.placeCards()}placeCards(e=!1){let t=this.qrW*1.25,n=this.H*.012,s=this.H*.47,r=(this.qrOn?this.qrH/2:-this.qrH/2)+n;for(let o=this.cards.length-1;o>=0;o--){let a=this.cards[o],l=a.h*t;a.target=r+l/2,a.mesh.scale.set(t,t,1),a.mesh.position.x=this.qrW/2-t/2,a.fade=this.feedOn&&r+l<s?1:0,(e||a.y==null)&&(a.y=a.target-(e?0:l*.6)),r+=l+n}}tick(e,t){let n=this.camera.getWorldQuaternion(new Lt),s=this.prevQ.clone().invert().multiply(n);this.prevQ.copy(n);let r=new un().setFromQuaternion(s,"YXZ");if(t>0){this.swayV.x+=-r.y/t*.02,this.swayV.y+=r.x/t*.02;let c=60,u=9;this.swayV.x+=(-c*this.sway.x-u*this.swayV.x)*t,this.swayV.y+=(-c*this.sway.y-u*this.swayV.y)*t,this.sway.addScaledVector(this.swayV,t),this.sway.clampScalar(-.05,.05)}this.vis+=((this.shown?1:0)-this.vis)*(1-Math.exp(-t*(this.shown?4:12)));let o=this.vis<.003?0:this.vis;this.group.visible=o>0,this.pageVis+=((this.pageOn?1:0)-this.pageVis)*(1-Math.exp(-t*(this.pageOn?4:12)));let a=this.pageVis<.003?0:this.pageVis;this.pageGroup.visible=a>0,this.pageMesh.material.opacity=a,this.pageMesh.position.y=-(1-a)*this.H*.06,this.qrMesh.material.opacity=o,this.body.position.set(this.sway.x*.6,this.sway.y*.6-(1-o)*this.H*.06,0),this.body.rotation.set(this.sway.y*1.5,-.18+this.sway.x*2,this.sway.x*.8);let l=1-Math.exp(-t*8);for(let c of this.cards){c.y+=(c.target-c.y)*l,c.mesh.position.y=c.y,c.op=(c.op??0)+((c.fade??1)-(c.op??0))*l;let u=c.op*o;c.mesh.material.opacity=u,c.mesh.visible=u>.02}}};var Vl=class{constructor(){throw new Error("3D\u30B9\u30AD\u30E3\u30F3\u306F\u3053\u306E\u7248\u3067\u306F\u4F7F\u3048\u307E\u305B\u3093")}},Wl=class{constructor(){throw new Error("3D\u30B9\u30AD\u30E3\u30F3\u306F\u3053\u306E\u7248\u3067\u306F\u4F7F\u3048\u307E\u305B\u3093")}};var Ap=38,Ai=new D(0,1.72,6),Xl=new D(0,1.85,0),ql=class{constructor(e,{onCover:t,Sets:n=null,quality:s="high",dock:r=!0,maxDpr:o=2}={}){if(this.host=e,this.renderer=new Pl({antialias:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(o,devicePixelRatio)),this.renderer.setClearColor(kt.bg),this.renderer.domElement.className="gl",Zd(this.renderer),e.append(this.renderer.domElement),this.world=new zl({wipes:!0,Sets:n,quality:s}),n&&s!=="low")try{this.world.scene.add(new Vl({renderer:this.renderer}))}catch(l){console.warn("splat",l)}n||this.world.showFloor(!0),this.camera=new Pt(Ap,16/9,.05,80),this.world.scene.add(this.camera),this.camera.add(this.world.cover.group),this.dock=new Gl(this.camera),this.noDock=!r,this.noDock&&(this.dock.group.visible=!1,this.dock.pageGroup.visible=!1),this.personOn=!1,this.onCover=t,this.coverWas=null,this.t0=-1e9,this.look=Xl.clone(),new ResizeObserver(()=>this.resize()).observe(e),this.resize();let a=l=>{this.tick(l),requestAnimationFrame(a)};requestAnimationFrame(a)}resize(){let e=this.host.clientWidth||1,t=this.host.clientHeight||1;this.renderer.setSize(e,t,!1),this.renderer.domElement.style.width=e+"px",this.renderer.domElement.style.height=t+"px";let n=this.camera.aspect=e/t,s=Ai.z-lt.z,r=lt.half+.3,o=2*Math.atan(Math.tan(Math.atan(r/s))/n)*180/Math.PI;this.camera.fov=Math.min(100,Math.max(Ap,o)),this.lookY=Xl.y-Math.max(0,Math.min(.35,(1/n-.8)*.25)),this.camera.updateProjectionMatrix();let a=Math.tan(Ti.degToRad(this.camera.fov)/2),l=.5625,c=l*n;this.world.layoutCover(c,l),this.world.cover.group.position.set(0,0,-l/2/a),this.world.setViewport(t*this.renderer.getPixelRatio(),this.camera.fov);let u=a*s,h=Ai.y+(this.lookY-Ai.y)*s/Ai.z;this.dock.layout(n,this.camera.fov),this.world.setView({halfW:u*n,top:h+u,bottom:h-u,portrait:n<.95,aspect:n,tanH:a,eyeZ:Ai.z,dist:s,qrW:this.noDock?0:this.dock.qrW*s,qrH:this.noDock?0:this.dock.qrH*s,feedL:this.noDock?0:(this.dock.pageMargin+this.dock.qrW*1.25)*s})}go(e,t=!1){this.world.go(e,{instant:t}),this.dock.setPage(e),this.t0=performance.now()}setPerson(e){this.world.setPerson(e),this.personOn=!!e}tick(e){let t=e/1e3,n=Math.min(.1,(e-(this.last||e))/1e3);this.last=e;let s=this.world.cameraOffset(e),r=Math.sin(t*.11)*(bn?.075:.035);this.camera.position.set(Ai.x+Math.sin(r)*Ai.z,Ai.y+Math.sin(t*.17)*(bn?.07:.025),Ai.z*Math.cos(r)),this.look.copy(Xl),this.look.y=this.lookY??Xl.y,s&&(this.camera.position.add(s.pos),this.look.add(s.look)),this.camera.lookAt(this.look),s&&s.roll&&this.camera.rotateZ(s.roll),this.world.tick(e),this.world.palette&&this.dock.setAccent(this.world.palette.a);let o=this.world.cover;this.noDock||this.dock.setShown(!(o.state==="slide"||o.state==="reform"||o.state==="reveal"&&o.t<.55)),this.noDock||this.dock.tick(e,n);let a=this.world.coverShown;if(a!==this.coverWas&&(this.coverWas=a,this.onCover&&this.onCover(a)),this.renderer.render(this.world.scene,this.camera),this.grabCb){let l=this.renderer.domElement,c=this.grabCanvas||(this.grabCanvas=document.createElement("canvas")),u=640,h=Math.round(u*l.height/l.width);(c.width!==u||c.height!==h)&&(c.width=u,c.height=h),c.getContext("2d").drawImage(l,0,0,u,h);let f=this.grabCb;this.grabCb=null,f(c.toDataURL("image/jpeg",.6))}}overlapReport(){let e=this.renderer.domElement.clientWidth,t=this.renderer.domElement.clientHeight,n=this.camera;this.world.scene.updateMatrixWorld(!0),n.updateMatrixWorld(!0);let s=p=>{for(let x=p;x;x=x.parent)if(!x.visible)return!1;return!0},r=new D,o=(p,x)=>{let m=1e9,g=1e9,y=-1e9,v=-1e9;for(let _=0;_<8;_++){r.set(_&1?p.max.x:p.min.x,_&2?p.max.y:p.min.y,_&4?p.max.z:p.min.z),x&&r.applyMatrix4(x),r.project(n);let T=(r.x+1)/2*e,E=(1-r.y)/2*t;m=Math.min(m,T),y=Math.max(y,T),g=Math.min(g,E),v=Math.max(v,E)}return[m,g,y,v]},a=(p,x=1)=>{let m=null,g=y=>{m?(m[0]=Math.min(m[0],y[0]),m[1]=Math.min(m[1],y[1]),m[2]=Math.max(m[2],y[2]),m[3]=Math.max(m[3],y[3])):m=y.slice()};if(p.traverse(y=>{if(s(y)){if(y.getBoundingBox&&y.packedSplats!==void 0){try{let v=y.getBoundingBox(!0);isFinite(v.min.x)&&g(o(v,y.matrixWorld))}catch{}return}(y.isMesh||y.isLine||y.isPoints)&&(y.geometry.boundingBox||y.geometry.computeBoundingBox(),g(o(y.geometry.boundingBox,y.matrixWorld)))}}),m&&x!==1){let y=(m[0]+m[2])/2,v=(m[1]+m[3])/2,_=(m[2]-m[0])/2*x,T=(m[3]-m[1])/2*x;m=[y-_,v-T,y+_,v+T]}return m},l=[],c=this.world,u=c.clusters&&c.clusters[c.k];if(u)for(let p of u.items)p.obj.traverse(x=>{if(x.isMesh&&x.userData.read&&s(x)){let m=a(x);m&&l.push(["main",m])}});let h=this.dock;h.group.visible&&h.qrOn!==!1&&h.qrMesh&&s(h.qrMesh)&&l.push(["qr",a(h.qrMesh)]);for(let p of h.cards||[])p.fade>0&&p.mesh&&s(p.mesh)&&l.push(["x",a(p.mesh)]);h.pageMesh&&h.pageVis>.05&&s(h.pageMesh)&&l.push(["pageqr",a(h.pageMesh)]);let f=c.sets&&c.sets.sets[c.k],d=[];for(let p of f&&f.keeps||[]){let x=a(p.obj,p.k);if(!x){d.push({name:p.name,hidden:!0});continue}let m=0,g=0,y=0,v={};for(let _=0;_<24;_++)for(let T=0;T<24;T++){let E=x[0]+(_+.5)/24*(x[2]-x[0]),R=x[1]+(T+.5)/24*(x[3]-x[1]);if(m++,E<0||R<0||E>e||R>t){g++;continue}let b=l.find(([,M])=>E>=M[0]&&E<=M[2]&&R>=M[1]&&R<=M[3]);b&&(y++,v[b[0]]=(v[b[0]]||0)+1)}d.push({name:p.name,rect:x.map(Math.round),hidPct:Math.round(y/m*100),offPct:Math.round(g/m*100),by:v})}return{W:e,H:t,k:c.k,occ:l.map(([p,x])=>[p,x.map(Math.round)]),keeps:d}}grab(e){this.grabCb=e}};Un();var ct=D,Me=Math.PI,rt=Me*2,qt=i=>Math.max(0,Math.min(1,i)),Ci=(i,e,t)=>i+(e-i)*t,wu=(i,e=1.5)=>1+(e+1)*Math.pow(i-1,3)+e*Math.pow(i-1,2),Ao=i=>1-Math.pow(1-i,3),bu=i=>i*i*i,Rp=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,Rt=i=>(i=qt(i),i*i*(3-2*i)),_n=i=>Math.sin(Me*qt(i));function Ii(i){let e=(i*7919+13)%233280;return()=>(e=(e*9301+49297)%233280)/233280}var Yl=new ct(0,1.72,6);function Eo(i,e){let t=(Yl.z-e)/(Yl.z-i.z);return new ct(i.x*t,Yl.y+(i.y-Yl.y)*t,e)}var Cp=new Map;function Ft(i,e){let t=Cp.get(i);return t||Cp.set(i,t=e()),t}var Tu=new ct(.5,.75,.6).normalize();function Ro(i){i.index&&(i=i.toNonIndexed()),i.computeVertexNormals();let e=i.attributes.normal,t=new Float32Array(e.count*3);for(let n=0;n<e.count;n++){let s=e.getX(n)*Tu.x+e.getY(n)*Tu.y+e.getZ(n)*Tu.z;t.fill(.6+.4*qt(s*.5+.5),n*3,n*3+3)}return i.setAttribute("color",new yt(t,3)),i}function Bp(i){let e=new mi;return i.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.closePath(),e}function Xt(i,e,t){let n=new mi,s=-i/2,r=-e/2;return t=Math.min(t,i/2,e/2),n.moveTo(s+t,r),n.lineTo(s+i-t,r),n.absarc(s+i-t,r+t,t,-Me/2,0,!1),n.lineTo(s+i,r+e-t),n.absarc(s+i-t,r+e-t,t,0,Me/2,!1),n.lineTo(s+t,r+e),n.absarc(s+t,r+e-t,t,Me/2,Me,!1),n.lineTo(s,r+t),n.absarc(s+t,r+t,t,Me,Me*1.5,!1),n}function Ip(i,e,t,n,s=0){let r=[[-i/2,-e/2],[i/2,-e/2]],o=48;for(let a=o;a>=0;a--){let l=a/o;r.push([-i/2+i*l,e/2+Math.sin(l*n*rt+s)*t])}return Bp(r)}function gr(i,e,t,n){let s=1-n;return[s*s*i[0]+2*s*n*e[0]+n*n*t[0],s*s*i[1]+2*s*n*e[1]+n*n*t[1]]}var Kl=(i={})=>bn&&!i.add&&(i.opacity??1)>=.99;function Pp(i,e,t){let n=t?.014:0,s=new Qr(i,{depth:vs-n*2,curveSegments:e,bevelEnabled:t,bevelThickness:n,bevelSize:n*.7,bevelSegments:2});return s.translate(0,0,-vs/2+n),s}function Dy(i,e,t){let n=new mi;if(t>=rt-1e-4){n.absarc(0,0,1,0,rt,!1);let s=new rs;s.absarc(0,0,Math.max(i,.001),0,rt,!0),n.holes.push(s)}else n.absarc(0,0,1,e,e+t,!1),n.absarc(0,0,Math.max(i,.001),e+t,e,!0),n.closePath();return n}var Au=class{constructor(e,t,n){this.k=e,this.pal=t,this.low=n,this.nv=!1,this.group=new et,this.group.visible=!1,this.parts=[],this.mats=[],this.matMap=new Map,this.idle=[],this.focus=new ct(0,2.4,-4),this.focusIn=null,this.exit=null,this.floorM=null,this.tIn=0,this._a=-1,this._p=-1}m(e,t={}){let n=e+"|"+(t.shaded?1:0)+"|"+(t.opacity??1)+"|"+(t.add?1:0),s=this.matMap.get(n);if(!s){let r=(t.opacity??1)<1||!!t.add;s=bn&&!t.add?Yd({color:e,transparent:r,opacity:t.opacity??1,fog:!0,side:St,depthWrite:!r,toneMapped:!1}):new tt({color:e,vertexColors:!!t.shaded,transparent:r,opacity:t.opacity??1,fog:!1,side:t.shaded?cn:St,depthWrite:!r,blending:t.add?gn:hi,toneMapped:!1}),this.reg(s),this.matMap.set(n,s)}return s}reg(e){return e.userData.base=e.opacity,e.userData.tr=e.transparent,this.mats.push(e),e}own(e,t){let n=this.m(e,t).clone();return this.reg(n)}at(e,t,n,s){return e.position.set(t,n,s),e}pl(e,t,n,s=0,r=0,o=0,a=0,l){let c=new Oe(Kl(l)?Ft("plS",()=>new Vn(1,1,vs)):Ft("pl",()=>new gt(1,1)),this.m(n,l));return c.scale.set(e,t,1),c.rotation.z=a,this.at(c,s,r,o)}ci(e,t,n=0,s=0,r=0,o){let a=new Oe(Kl(o)?Ft("ciS",()=>new pi(1,1,vs,56).rotateX(Me/2)):Ft("ci",()=>new di(1,56)),this.m(t,o));return a.scale.set(e,e,1),this.at(a,n,s,r)}rg(e,t,n,s=0,r=0,o=0,a={}){let l=a.seg||64,c=a.a0||0,u=a.len??rt,h=Kl(a)?Ft(`rgS${(e/t).toFixed(4)}|${l}|${c.toFixed(3)}|${u.toFixed(3)}`,()=>Pp(Dy(e/t,c,u),l,!1)):Ft(`rg${(e/t).toFixed(4)}|${l}|${c.toFixed(3)}|${u.toFixed(3)}`,()=>new as(e/t,1,l,1,c,u)),f=new Oe(h,this.m(n,a));return f.scale.set(t,t,1),this.at(f,s,r,o)}po(e,t,n=0,s=0,r=0,o){let a=Array.isArray(e)?Bp(e):e,l=Kl(o)?Pp(a,10,Qn==="clay"):new eo(a,10);return this.at(new Oe(l,this.m(t,o)),n,s,r)}bx(e,t,n,s,r=0,o=0,a=0,l){let c=new Oe(Ft("bx",()=>Ro(new Vn(1,1,1))),this.m(s,{shaded:!0,...l}));return c.scale.set(e,t,n),this.at(c,r,o+t/2,a)}cy(e,t,n,s,r=0,o=0,a=0,l=10,c){let u=Ft(`cy${(e/Math.max(t,1e-6)).toFixed(3)}|${l}|${t>0?1:0}`,()=>Ro(t>0?new pi(e/t,1,1,l):new pi(1,0,1,l))),h=new Oe(u,this.m(s,{shaded:!0,...c})),f=t>0?t:e;return h.scale.set(f,n,f),this.at(h,r,o+n/2,a)}oc(e,t,n=0,s=0,r=0){let o=new Oe(Ft("oc",()=>Ro(new js(1))),this.m(t,{shaded:!0}));return o.scale.setScalar(e),this.at(o,n,s,r)}sp(e,t,n=0,s=0,r=0){let o=new Oe(Ft("sp",()=>Ro(new $s(1,1))),this.m(t,{shaded:!0}));return o.scale.setScalar(e),this.at(o,n,s,r)}wire(e,t,n=0,s=0,r=0){let o=this.matMap.get("ln"+t);return o||(o=this.reg(new en({color:t,fog:!1,toneMapped:!1})),this.matMap.set("ln"+t,o)),this.at(new dn(new Xn(e),o),n,s,r)}inst(e,t,n,s){let r=new fi(e,this.m(t,s),n);return r.frustumCulled=!1,r}pts(e,t,n,s=1){let r=new ut;r.setAttribute("position",new Ye(e,3));let o=this.reg(new Pn({color:t,size:n,transparent:!0,opacity:s,depthWrite:!1,fog:!1,toneMapped:!1,map:kp()})),a=new Ln(r,o);return a.frustumCulled=!1,a}G(e,t,n,...s){let r=new et;r.position.set(e,t,n);for(let o of s)r.add(o);return r}flat(e,t,n,s=.012){return e.rotation.x=-Me/2,e.position.set(t,bn&&e.geometry.type!=="PlaneGeometry"&&e.geometry.type!=="CircleGeometry"&&e.geometry.type!=="RingGeometry"&&e.geometry.type!=="ShapeGeometry"?s-vs/2:s,n),e}put(e){return this.group.add(e),e}splat(e,{s:t=1,x:n=0,z:s=0,floor:r=0,cx:o=0,cz:a=0,face:l=0}={}){if(this.low)return null;let c=new Wl({url:e});c.position.set(-o,-r,-a);let u=new et;u.rotation.y=l*Me/180,u.add(c);let h=new et;return h.add(u),h.position.set(n,0,s),h.scale.setScalar(t),(this.splats||(this.splats=[])).push(c),h}add(e,t="pop",n=0){return this.group.add(e),this.parts.push({obj:e,from:t,delay:qt(n),pos:e.position.clone(),sc:e.scale.clone()}),e}on(e){this.idle.push(e)}alt(e,t,n,s){return e&&(this.alts||(this.alts=[])).push({obj:e,l:t,p:n,n:s,pos:e.position.clone(),sc:e.scale.clone()}),e}keep(e,t,n=1){return t&&(this.keeps||(this.keeps=[])).push({name:e,obj:t,k:n}),t}stage(e,t){this.wallHex=e,this.floorHex=t,this.wallM=this.put(this.pl(26,7.8,e,0,3.4,-5.4)),this.floorM=this.put(this.flat(this.pl(26,12.4,t),0,.8,.006))}setAlpha(e){if(e!==this._a){if(this._a=e,this.splats)for(let t of this.splats)t.opacity=e;for(let t of this.mats){t.opacity=t.userData.base*e;let n=t.userData.tr||e<.999;t.transparent!==n&&(t.transparent=n,t.needsUpdate=!0)}}}setPresence(e){if(e!==this._p){this._p=e;for(let t of this.parts){let n=qt((e-t.delay*.55)/.45),s=t.obj;if(s.visible=n>.001&&!s.userData.off,s.position.copy(t.pos),s.scale.copy(t.sc),t.from==="pop")s.scale.multiplyScalar(Math.max(1e-4,wu(n)));else if(t.from==="grow")s.scale.y=t.sc.y*Math.max(1e-4,wu(n,1.1));else{let r=1-Ao(n);t.from==="down"?s.position.y+=r*7:t.from==="up"?s.position.y-=r*5:t.from==="left"?s.position.x-=r*12:t.from==="right"&&(s.position.x+=r*12)}}}}pose({p:e=1,a:t=1,ox:n=0,oy:s=0,s:r=1,fx:o=0,fy:a=0}={}){this.group.visible=t>.002,this.setAlpha(t),this.setPresence(e);let l=this.vk||1,c=this.hx||0;this.group.scale.set(r*l,r*l,1),this.group.position.set(l*(o*(1-r)+n)+c*(1-l)+(this.sx||0),l*(a*(1-r)+s)+(this.sy||0),0),this.floorM&&(this.floorM.visible=s<.4)}hide(){this.group.visible=!1,this.exit&&this.exit(0)}},Zl=null;function kp(){if(Zl)return Zl;let i=document.createElement("canvas");i.width=i.height=32;let e=i.getContext("2d");return e.fillStyle="#fff",e.beginPath(),e.arc(16,16,14,0,rt),e.fill(),Zl=new pn(i),Zl}var Ny=[[[-1,-.62],[-.84,-.44],[-.76,-.6],[-.8,-.84],[-.9,-.95],[-.98,-.86]],[[-.68,-.52],[-.46,-.44],[-.42,-.55],[-.62,-.66]],[[-.74,-.36],[-.3,-.3],[.05,-.1],[.28,.14],[.4,.5],[.56,.64],[.52,.2],[.38,-.14],[.12,-.36],[-.3,-.47],[-.7,-.46]],[[.5,.72],[.72,.62],[.92,.82],[.76,1],[.56,.93]]],bo=[-.87,-.86],Jl=[.2,-.2],Lp=[.4,.02];function To(i,e,t,n,s,r,o){let a=i.G(t,n,s);for(let l of Ny)a.add(i.po(l.map(c=>[c[0]*r,c[1]*o]),e));return a.userData.loc=(l,c,u=.03)=>new ct(t+l*r,n+c*o,s+u),a}function $l(i,e,t,n=.22){return i.G(0,0,0,i.po([[0,0],[-n*.78,n*1.25],[n*.78,n*1.25]],e),i.ci(n,e,0,n*1.7,0),i.ci(n*.42,t,0,n*1.7,.01))}function wo(i,e,t,n,s){return i.G(0,0,0,i.po([[-n/2,0],[-n*.16,s],[n*.16,s],[n/2,0]],e),i.po([[-n*.16,s],[n*.16,s],[n*.16*1.35,s*.8],[n*.04,s*.7],[-n*.07,s*.84],[-n*.16*1.5,s*.74]],t,0,0,.01))}function jl(i,e,t,n=2.6){let s=i.G(0,0,0,i.bx(.05,n,.05,t,0,0,0),i.bx(.5,.04,.04,t,.24,n-.08,0)),r=i.pl(.46,n*.72,e,.28,n*.6,.01);s.add(r);for(let o=0;o<4;o++)s.add(i.pl(.07,.07,t,.04,n*.3+o*n*.2,.02));return s.userData.flag=r,s}function Dp(i,e,t,n=.2){return i.G(0,0,0,i.bx(.015,.14,.015,t,0,-.14,0),i.cy(n*.55,n*.55,.06,t,0,-.2,0,8),i.cy(n,n*.8,n*.7,e,0,-.2-n*.7,0,8),i.cy(n*.8,n,n*.7,e,0,-.2-n*1.4,0,8),i.cy(n*.55,n*.55,.06,t,0,-.26-n*1.4,0,8))}function Np(i,e,t,n=1.8,s=1.5){let r=i.G(0,0,0);for(let[a,l]of[[-1,-1],[1,-1],[-1,1],[1,1]])r.add(i.bx(.06,s,.06,t,a*n/2,0,l*n/2));let o=i.cy(.05,n*.78,.7,e,0,s,0,4);return o.rotation.y=Me/4,r.add(o),r.add(i.bx(n+.12,.16,n+.12,t,0,s-.1,0)),r}function Uy(i,e,t,n,s,r=.8){return i.G(0,0,0,i.bx(.07,r+.1,.07,s,-e*.32,0,-.03),i.bx(.07,r+.1,.07,s,e*.32,0,-.03),i.pl(e+.14,t+.14,s,0,r+t/2,0),i.pl(e,t,n,0,r+t/2,.012))}function Oy(i,e,t,n,s=.95){return i.G(0,0,0,i.bx(s*1.35,.22,s*1.35,t,0,0,0),i.bx(s,n-.5,s,e,0,.22,0),i.bx(s*1.25,.14,s*1.25,t,0,n-.28,0),i.bx(s*1.45,.14,s*1.45,e,0,n-.14,0))}function Up(i,{cx:e=0,cz:t=-3.2,r:n=2.2,track:s,station:r,cap:o,dashed:a=!1,glow:l=null}){let c=i.G(e,.015,t);c.rotation.x=-Me/2;let u=.18,h=[Me*.25,-Me*.25,-Me*.75,Me*.75];if(a){c.add(i.rg(n-u,n+u,s,0,0,0,{seg:72,a0:-Me*.75,len:Me*1.5}));for(let d=0;d<7;d++)c.add(i.rg(n-u,n+u,s,0,0,0,{seg:6,a0:Me*.75+(d+.25)*(Me/2/7),len:Me/2/7*.5}))}else c.add(i.rg(n-u,n+u,s,0,0,0,{seg:96}));l&&c.add(i.rg(n+u+.08,n+u+.16,l,0,0,0,{seg:96}));let f=h.map((d,p)=>{let x=e+Math.cos(d)*n,m=t-Math.sin(d)*n,g=p===1||p===2?1.75:2.5,y=i.G(x,0,m,i.cy(.34,.4,.3,r,0,0,0,12),i.cy(.36,.36,.05,o,0,.3,0,12),i.bx(.06,g,.06,o,0,.3,0),i.ci(.34,r,0,g+.5,0),i.ci(.2,o,0,g+.5,.012));return y.userData.head=y.children[4],y});return{g:c,posts:f,st:h,r:n,cx:e,cz:t}}var On={cream:"#f4ead6",ink:"#121214",white:"#f5f7f6"},Ri=[{pal:["#7fe3c4","#ffc46b","#ff7a59"]},{pal:["#1cc4e8","#f5f7f6","#12245a"],tr:["T2"]},{pal:["#ffd21f","#151515","#fbf7ea"],tr:["T5"]},{pal:["#e6247d","#4b1f8a","#f6ead2"],tr:["T1",0,1]},{pal:["#e03a2f","#141414","#f3e6c8"],tr:["T3",1,0]},{pal:["#2ee6ff","#0a1433","#f5f7f6"],tr:["T3",-1,0]},{pal:["#ff8a1f","#16130f","#f6ecd6"],tr:["T2"]},{pal:["#12a5a5","#ff6f59","#f4ead6"],tr:["T5"]},{pal:["#ffcf24","#14204f","#f4ead6"],tr:["T3",1,0]},{pal:["#6a35b8","#ffd23f","#141216"],tr:["T2"]},{pal:["#e8452c","#f4ead6","#141212"],tr:["T3",0,-1]},{pal:["#29c5e6","#101c44","#f4ead6"],tr:["T3",1,0]},{pal:["#ff7a1a","#3b1466","#141014"],tr:["T4","sun"]},{pal:["#e0218a","#f2b632","#140a14"],tr:["T2"]},{pal:["#2bd0f0","#f5f7f6","#10161c"],tr:["T3",-1,0]},{pal:["#e2392e","#f4ead6","#151313"],tr:["T2"]},{pal:["#ffd426","#141414","#f5f7f6"],tr:["T1",1,0]},{pal:["#ff5fa2","#141c4a","#f4ead6"],tr:["T3",1,0]},{pal:["#58b7e8","#e8472b","#f4ead6"],tr:["T4","dusk"]},{pal:["#ffd23a","#0e1640","#ea4b2d"],tr:["T5"]},{pal:["#6cc3ee","#f4ead6","#16181c"],tr:["T1",0,-1]},{pal:["#e6247d","#4b1f8a","#f2b632"]}],Op=[null,i=>{let[e,t,n]=i.pal;i.stage("#14286a","#0c1848");for(let m=0;m<6;m++)i.put(i.pl(.5,7.2,"#172f7a",-6.4+m*2.6,3.3,-5.38,-.5));i.add(i.ci(2.5,"#1b3a8e",3.9,3,-5.34),"pop",0);let s=i.ci(1.5,e,0,0,-.06,{opacity:.22,add:!0}),r=i.po(Xt(3,1.1,.5),e,0,0,.02),o=i.G(3.75,2.75,-4.3,s,i.pl(4.6,.34,"#0a143c",0,.05,-.02),i.po(Xt(3.6,1.7,.78),t),i.po(Xt(3.2,1.3,.6),"#0a143c",0,0,.01),r,i.po([[-.3,-.56],[0,-.14],[.3,-.56]],"#0a143c",0,0,.03),i.pl(.16,.9,t,-.75,.04,.04,-.5,{opacity:.85}),i.pl(.07,.9,t,-.48,.04,.04,-.5,{opacity:.85}));o.rotation.z=-.06,i.add(o,"pop",.25);let a=i.G(0,0,.02);for(let m=0;m<16;m++)a.add(i.rg(1.42,1.5,e,0,0,0,{seg:4,a0:m*rt/16,len:rt/32}));let l=new Jn().load("img/abricheese-icon.png");l.colorSpace=ht;let c=i.reg(new tt({map:l,transparent:!0,toneMapped:!1,fog:!1})),u=new Oe(new di(.98,48),c);u.position.z=bn?.01+vs/2+.015:.03;let h=i.G(-4.5,2.25,-4.6,i.ci(1.3,t),i.ci(1.08,t,0,0,.01),u,a);i.add(h,"pop",.1);let f=i.add(i.G(-4.5,0,-4.6,i.bx(.08,1.5,.08,t,0,0,0),i.bx(.9,.08,.4,t,0,0,0)),"grow",.3),d=i.put(i.flat(i.ci(1.5,"#14286a"),0,-2.6)),p=i.splat("scans/gadgets.spz",{s:1.2,z:-2.6,floor:-.43,cx:-.01,cz:.06,face:87.5});p&&(i.add(p,"pop",.35),i.on(m=>{p.rotation.y=m*.2}));let x=[[-2.4,1,-3.2,e],[2.2,.9,-2.6,t],[-5.9,1.4,-4,e],[6.2,5.2,-4.8,t],[-2.6,5.3,-5,e]].map(([m,g,y,v],_)=>i.add(i.oc(.14,v,m,g,y),"pop",.5+_*.08));i.alt(h,{x:3.8,y:4.55,s:.62},{x:2.85,y:2.2,s:.5}),i.alt(o,{x:3.75,y:2.75,s:.52},{x:4.6,y:2.3,s:.36}),i.alt(p,{x:3.3},{x:3.4,s:.85}),i.alt(d,{x:3.3,s:.8},{x:3.4,s:.7}),i.mainHide=[f],i.keep("\u30D0\u30A4\u30B6\u30FC",o),i.keep("\u30A2\u30A4\u30B3\u30F3",h),i.keep("\u30AC\u30B8\u30A7\u30C3\u30C8\u306E\u30B9\u30AD\u30E3\u30F3",p,.7),i.focus.set(3.75,2.75,-4.3),i.on(m=>{o.position.y=(o.userData.y0??2.75)+Math.sin(m*.7)*.07,o.rotation.z=-.06+Math.sin(m*.45)*.02,s.scale.setScalar(1.5+Math.sin(m*1.1)*.18),a.rotation.z=m*.12,x.forEach((g,y)=>{g.rotation.y=m*.6+y,g.position.y=g.userData.y0??(g.userData.y0=g.position.y),g.position.y=g.userData.y0+Math.sin(m*.8+y*1.7)*.08})})},i=>{let[e,t,n]=i.pal;i.stage("#171717","#0e0e0e");let s=3.9,r=3.3,o=i.G(s,r,-5.36);for(let h=0;h<12;h++)o.add(i.rg(0,3.7,"#2a2613",0,0,0,{seg:1,a0:h*rt/12,len:rt/24}));i.put(o),i.add(i.ci(2.05,e,s,r,-5.3),"pop",0),i.add(i.rg(2.3,2.42,e,s,r,-5.3),"pop",.1);let a=i.G(0,1.25,0,i.cy(.34,.42,.12,"#2a2a2a",0,0,0,8),i.cy(.07,.07,.34,"#2a2a2a",0,.12,0,8),i.cy(.5,.16,.62,"#2a2a2a",0,.46,0,8),i.cy(.54,.54,.07,n,0,1.08,0,8));for(let h of[-1,1])a.add(i.rg(.16,.22,"#2a2a2a",h*.56,.82,0,{seg:20,a0:h>0?-Me/2:Me/2,len:Me}));let l=i.oc(.2,n,0,2.75,0),c=i.G(2.75,0,-3,i.bx(1,1.1,1,n,0,0,0),i.bx(1.16,.15,1.16,e,0,1.1,0),a,l);i.add(c,"grow",.2),i.put(i.flat(i.ci(1.25,"#2a2613"),2.75,-3)),[[-5.9,3.3,e],[-4.75,2.6,n],[-3.6,1.9,e]].forEach(([h,f,d],p)=>i.add(i.G(h,6.2,-4.9,i.po([[-.42,0],[.42,0],[.42,-f],[0,-f+.45],[-.42,-f]],d)),"down",.15+p*.12)),[[-5.2,.6,1.3],[-4,.95,1.1],[-2.9,.4,.9]].forEach(([h,f,d],p)=>i.add(i.G(h,0,-3.6,i.bx(d,f,.9,p===1?e:n,0,0,0)),"grow",.35+p*.1));let u=[[1.5,4.6,.2],[5.9,4.9,.26],[5.6,1.5,.16],[-1.9,5.1,.14],[-6.3,1.2,.18]].map(([h,f,d],p)=>i.add(i.G(h,f,-4.8,i.pl(d*2,d*.36,n),i.pl(d*.36,d*2,n)),"pop",.55+p*.07));i.keep("\u30C8\u30ED\u30D5\u30A3\u30FC",c),i.focus.set(2.75,2.9,-3),i.on(h=>{o.rotation.z=h*.035,l.rotation.y=h*.9,l.position.y=2.75+Math.sin(h*1.3)*.06,a.rotation.y=Math.sin(h*.4)*.35,u.forEach((f,d)=>{f.rotation.z=h*.3+d;let p=1+Math.sin(h*1.1+d*2.1)*.22;f.scale.set(p,p,1)})})},i=>Fp(i,!1),i=>{let[e,t,n]=i.pal;i.stage(e,"#101010"),i.add(i.ci(1.9,n,4.6,1.6,-5.36),"up",0),i.put(i.pl(14.6,.12,"#b92a22",0,4.9,-5.37)),i.put(i.pl(14.6,.3,"#b92a22",0,4.4,-5.37));let s=Ii(4),r=i.G(0,0,-5.2),o=-7.2;for(;o<7.2;){let u=.55+s()*.75,h=Math.abs(o+u/2)<1.5,f=h?2.75:1.3+s()*2.6,d=h?0:Math.floor(s()*3),p=d===0?[[0,0],[u,0],[u,f],[0,f]]:d===1?[[0,0],[u,0],[u,f-u*.6],[0,f]]:[[0,0],[u,0],[u,f*.8],[u*.5,f],[0,f*.8]];if(r.add(i.po(p,t,o,0,0)),!h&&s()>.45)for(let x=0;x<3;x++)r.add(i.pl(.1,.16,"#5a1a16",o+u*.3,.5+x*.42,.01),i.pl(.1,.16,"#5a1a16",o+u*.7,.5+x*.42,.01));o+=u+.04}i.add(r,"grow",.05),[[-4.9,3,2.3,1.2],[3.4,3.5,1.9,1],[5.9,2.5,1.5,1.1]].forEach(([u,h,f,d],p)=>i.add(i.G(u,h,-5,i.pl(.08,1.2,t,-f*.3,-.6,0),i.pl(.08,1.2,t,f*.3,-.6,0),i.pl(f+.16,d+.16,t,0,d/2,.01),i.pl(f,d,n,0,d/2,.02)),"pop",.3+p*.12));let a=i.G(-2.9,0,-1.9,i.flat(i.po([[-.9,-.2],[-.3,-.55],[.5,-.4],[.95,.1],[.4,.5],[-.5,.45]],n),0,0),i.cy(.1,.42,.42,e,.2,.01,0,5),i.cy(.12,.1,.05,n,.2,.42,0,5)),l=$l(i,e,n,.13);l.position.set(-.4,.05,.1),a.add(l),i.add(a,"pop",.5);let c=[[-3.2,5.3,1.7],[1.2,5.6,1.2],[5.2,5,1.5]].map(([u,h,f])=>i.put(i.G(u,h,-5.3,i.po(Xt(f,.22,.11),n),i.po(Xt(f*.6,.22,.11),n,f*.25,-.26,0))));i.alt(a,{x:-3.35}),i.keep("\u624B\u524D\u306E\u9E7F\u5150\u5CF6",a),i.focus.set(-3.3,.35,-1.8),i.on(u=>{c.forEach((h,f)=>{h.position.x=((h.userData.x0??(h.userData.x0=h.position.x))+u*.05*(1+f*.3)+8.5)%17-8.5}),l.position.y=.05+Math.abs(Math.sin(u*1.4))*.07})},i=>{let[e,t,n]=i.pal;i.stage("#0a1433","#070e26");let s=3.1,r=i.put(To(i,"#3358b8",.5,4,-5.36,s,s*.46)),o=r.userData.loc,a=Ii(5),l=[];for(let E=0;E<(i.low?60:150);E++)l.push(-7+a()*14,.2+a()*5.6,-5.33);let c=i.put(i.pts(l,e,.07,.4)),u=o(...bo),h=o(...Jl);i.add(i.G(u.x,u.y,u.z,i.ci(.2,n),i.ci(.11,"#0a1433",0,0,.01)),"pop",.2);let f=$l(i,n,e,.24);f.position.copy(h),i.add(f,"down",.3);let d=i.put(i.rg(.86,1,e,h.x,h.y+.4,h.z-.005,{opacity:.8}));d.material=i.own(e,{opacity:.8});let p=s/6.3,x=[u.x,u.y],m=[h.x,h.y+.1],g=[(u.x+h.x)/2-.4*p,u.y+2.9*p],y=[(u.x+h.x)/2+.8*p,u.y+.2*p];for(let E of[g,y])for(let R=1;R<22;R++){let b=gr(x,E,m,R/22);i.put(i.ci(.035,"#3c62c4",b[0],b[1],u.z))}let v=i.put(i.ci(.15,e,0,0,u.z+.02)),_=i.put(i.ci(.15,n,0,0,u.z+.02)),T=[];for(let E=0;E<5;E++)T.push(i.put(i.flat(i.pl(2.2+E*.5,.05,"#1d3a8a"),(E%2?-1:1)*(2.4+E*.7),-1.2-E*.8)));i.keep("\u5730\u56F3",r),i.keep("\u4E09\u91CD\u306E\u30D4\u30F3",f),i.focus.copy(h).add(new ct(0,.4,0)),i.focusIn=i.focus,i.hero=o((bo[0]+Jl[0])/2,(bo[1]+Jl[1])/2+.15),i.on((E,R)=>{let b=R%9/9,M=Rt(b/.42),S=1-Rt((b-.9)/.1),w=Math.min(1,b*20)*S,I=gr(x,g,m,M),F=gr(x,y,m,M);v.position.set(I[0],I[1],u.z+.02),_.position.set(F[0],F[1],u.z+.025),v.scale.setScalar(.15*w),_.scale.setScalar(.15*w);let k=qt((b-.42)/.4);d.scale.setScalar(.3+k*1.3),d.material.opacity=(k>0?(1-k)*.8:0)*i._a,f.scale.setScalar(1+_n((b-.42)/.15)*.25),c.material.opacity=(.33+Math.sin(E*.5)*.08)*i._a,T.forEach((G,W)=>{G.position.x+=Math.sin(E*.5+W)*.002})})},i=>{let[e,t,n]=i.pal;i.stage("#1d1712","#120e0a"),i.put(i.pl(14.6,1.1,"#2a2018",0,.55,-5.38));let s=i.nv?.52:.62,r=i.nv?-2.2:-3.7,o=i.nv?3.4:3.15,a=i.G(r,o,-5.2,i.po([[-1.9,2.3],[.2,2.6],[2,2],[2.2,.2],[1.7,-1.9],[1.1,-2.3],[.9,-.4],[.2,.5],[-.5,.3],[-.6,-1.6],[-1.3,-2.5],[-2,-1]],e),i.po([[-.05,-.75],[.5,-.75],[.3,-.3],[.12,-.3]],t,0,0,.01));a.scale.setScalar(s),i.add(a,"pop",.05);let l=[[-.35,-.5],[-1.35,.05],[.55,.95]],c=[],u=l.map(([h,f],d)=>{let p=$l(i,n,t,.2);p.position.set(r+h*s,o+f*s,-5.15),d===2&&p.add(i.po(Xt(.24,.1,.05),e,0,.34,.02));let x=i.put(i.rg(.8,1,n,r+h*s,o+f*s+.34,-5.17));return x.material=i.own(n,{opacity:.7}),c.push(x),i.add(p,"down",.3+d*.12)});[[1.5,-2.2,1.1],[6,-4.2,1.5],[-6.3,-3.6,1.3]].forEach(([h,f,d],p)=>i.add(i.G(h,0,f,i.bx(.05,d,.05,n,0,0,0),i.po([[0,0],[.5,-.16],[0,-.32]],e,.03,d,0)),"grow",.5+p*.1)),i.put(i.flat(i.pl(14.6,.35,e),0,-4.6)),i.keep("\u770C\u3068\u30D4\u30F3",a),i.focus.set(r+l[2][0]*s,o+l[2][1]*s+.34,-5.15),i.hero=new ct(r,o,-5.2),i.on((h,f)=>{let d=f*.45%3;u.forEach((p,x)=>{let m=_n(d-x);p.scale.setScalar(1+m*.3),c[x].scale.setScalar(.25+qt(d-x)*.6),c[x].material.opacity=(d>=x&&d<x+1?(1-(d-x))*.7:0)*i._a})})},i=>{let[e,t,n]=i.pal;i.stage("#0b5f68","#083f47");let s=[["#0d6f78",3.6,.9],["#0f7f86",2.3,1.4],["#0a505a",.9,.6]].map(([y,v,_],T)=>i.put(i.po(Ip(14.6,1.5,.16,2.6,T*2),y,0,v,-5.37+T*.01))),r=i.G(-4.45,2.9,-4.4,i.ci(1.65,n),i.ci(1.32,"#083f47",0,0,.01),i.ci(1.2,e,0,0,.02));for(let y=0;y<8;y++)r.add(i.ci(.07,t,Math.cos(y*rt/8)*1.48,Math.sin(y*rt/8)*1.48,.02));let o=i.G(0,-.05,.03,i.rg(.52,.7,t,.05,.25,0,{seg:32,a0:-Me*.3,len:Me*1.3}),i.rg(.26,.42,t,-.08,-.38,0,{seg:32,a0:Me*.75,len:Me*1.45}),i.ci(.2,t,.5,.66,0),i.ci(.07,"#083f47",.55,.7,.01));r.add(o),i.add(i.G(0,0,0,r),"pop",.1),i.mainHide=[r];let a=i.G(0,0,.03,i.pl(.08,.95,t,0,.42,0)),l=i.G(0,0,.03,i.pl(.1,.6,n,0,.26,0)),c=i.G(4.35,3.15,-4.5,i.rg(1.28,1.5,t),i.ci(1.28,"#083f47",0,0,-.01),a,l,i.ci(.1,n,0,0,.04));for(let y=0;y<12;y++){let v=y*rt/12,_=i.pl(y%3?.05:.09,y%3?.14:.24,n,Math.cos(v)*1.08,Math.sin(v)*1.08,.02,v-Me/2);c.add(_)}i.add(c,"pop",.25);let u=[[-6.4,3.6,e],[-5.9,2.5,"#0f7f86"],[6.3,3.2,e],[5.7,2.2,"#0f7f86"],[2.2,1.2,e],[-2.2,1,"#0f7f86"]].map(([y,v,_],T)=>i.add(i.G(y,0,-3.9+T%2*.5,i.po([[-.16,0],[.16,0],[.22,v*.5],[0,v],[-.1,v*.5]],_)),"grow",.35+T*.05)),h=[[-3.3,-2.3],[3,-2.6],[5,-3.4]].map(([y,v],_)=>i.add(i.G(y,0,v,i.cy(0,.2,.55,t,0,0,0,5),i.cy(0,.15,.4,t,.26,0,.05,5),i.cy(0,.13,.34,t,-.22,0,.1,5)),"grow",.5+_*.06)),f=i.low?14:30,d=Ii(7),p=i.inst(Ft("rgb",()=>new as(.78,1,20)),n,f),x=[];for(let y=0;y<f;y++)x.push([(d()<.5?-1:1)*(1.5+d()*5),d()*6,-1.5-d()*3.4,.05+d()*.1,.25+d()*.3]);i.put(p);let m=new qe,g=i.splat("scans/xrkaigi2024-booth-v2.spz",{s:.75,z:-3.4,floor:-1.08,cx:-.13,cz:.24,face:335});g&&(i.add(g,"pop",.2),i.on(y=>{g.rotation.y=Math.sin(y*.22)*(i.nv?.16:.3)})),i.alt(c,{x:3.35,y:4.45,s:.6}),i.alt(g,{x:3.15,z:-3,s:.74/.75}),i.alt(h[1],{x:1.75,z:-2.4,s:.8}),i.alt(h[2],{x:4.75,z:-3.6,s:.8}),i.nv&&(i.hero=new ct(3.2,2.6,-3.8)),i.keep("\u6642\u8A08",c),i.keep("\u30D6\u30FC\u30B9\u306E\u30B9\u30AD\u30E3\u30F3",g,.7),i.focus.set(3.2,5.4,-4.2),i.on(y=>{s.forEach((v,_)=>{v.position.y=[3.6,2.3,.9][_]+Math.sin(y*.4*(_*.3+1)+_*2)*.12,v.scale.y=1+Math.sin(y*.3+_)*.06}),a.rotation.z=-y*.5,l.rotation.z=-y*.5/12,o.rotation.z=Math.sin(y*.6)*.12,r.position.y=2.9+Math.sin(y*.5)*.05,u.forEach((v,_)=>{v.rotation.z=Math.sin(y*.7+_*1.3)*.07}),x.forEach((v,_)=>{let T=(v[1]+y*v[4])%6.2;m.makeScale(v[3],v[3],1),m.setPosition(v[0]+Math.sin(y*.8+_)*.12,T,v[2]),p.setMatrixAt(_,m)}),p.instanceMatrix.needsUpdate=!0})},i=>{let[e,t,n]=i.pal;i.stage("#14204f","#0c1436");let s=i.nv,r=s?.62:1,o=i.put(s?To(i,"#22357c",.4,3.7,-5.36,1.4,.64):To(i,"#22357c",.4,3,-5.36,6.2,2.8)),a=o.userData.loc,l=a(...bo),c=a(...Lp);s&&(i.hero=new ct(.4,3.7,-5.36));let u=[[-.6,-.56],[-.5,-.38],[-.1,-.3],Jl,Lp,[.45,.4],[.72,.82],[.1,-.1]].map(x=>a(x[0],x[1])),h=wo(i,e,n,.9*r,.55*r);h.position.set(l.x-.2*r,l.y-.1*r,l.z),i.add(h,"pop",.2);let f=i.put(i.rg(.82,1,e,l.x,l.y+.1*r,l.z-.01));f.material=i.own(e,{opacity:.6}),f.userData.q=r;let d=u.map((x,m)=>({a:[x.x,x.y],b:[l.x,l.y+.15*r],cc:[(x.x+l.x)/2+.3*r,Math.max(x.y,l.y)+(.5+m%3*.3)*r]}));d.forEach(x=>{for(let m=1;m<16;m++){let g=gr(x.a,x.cc,x.b,m/16);i.put(i.ci(.028*(s?.8:1),"#5a6dc0",g[0],g[1],l.z))}}),u.forEach((x,m)=>{let g=$l(i,n,t,(m===4?.2:.14)*r);g.position.copy(x),i.add(g,"down",.25+m*.05)});let p=d.map(()=>i.put(i.pl(.2*r,.2*r,e,0,0,l.z+.03,Me/4)));[[2,-1.9,1.15],[3.25,-2.5,1.3],[4.5,-3.1,1.45],[5.75,-3.7,1.6],[-2.2,-2,1.1],[-3.6,-2.7,1.3],[-5,-3.4,1.5]].forEach(([x,m,g],y)=>{let v=Uy(i,g,g*.62,n,y%2?e:"#0c1436",.55);v.position.set(x,0,m),v.rotation.y=x>0?-.3:.3,i.add(v,"grow",.4+y*.06)}),i.put(i.flat(i.pl(14.6,.25,e),0,-4.9)),i.keep("\u5730\u56F3",o),i.keep("\u9E7F\u5150\u5CF6\u306E\u706B\u5C71",h),i.focus.copy(c).add(new ct(0,.3,0)),i.focusIn=new ct(l.x,l.y,l.z),i.on((x,m)=>{p.forEach((y,v)=>{let _=(m*.16+v*.37)%1,T=gr(d[v].a,d[v].cc,d[v].b,Rt(_));y.position.x=T[0],y.position.y=T[1];let E=_n(_)>.2?1:_n(_)*5;y.scale.set(.2*E,.2*E,1)});let g=x*.4%1;f.scale.setScalar(.3+g*.7),f.material.opacity=(1-g)*.6*i._a})},i=>{let[e,t,n]=i.pal;i.stage("#4a2390","#2c1260"),i.add(i.rg(0,3,"#5a2ca6",-4.2,0,-5.36,{seg:40,a0:0,len:Me}),"up",0),i.put(i.pl(14.6,.5,"#3a1a78",0,.25,-5.37));let s=i.G(0,0,-2.8,i.bx(11.6,.1,1.1,n,0,.82,0),i.bx(11.3,.3,.9,"#221026",0,.52,0));for(let l of[-5.5,-1.9,1.9,5.5])s.add(i.bx(.1,.82,.9,n,l,0,0));i.add(s,"grow",.05);let r=[()=>new Vn(.75,.75,.75),()=>new $s(.5,0),()=>new ki(.45,.9,6),()=>new Hi(.36,.14,6,10),()=>new js(.5),()=>new pi(.35,.35,.8,8)],o=[-5,-3.6,-2.2,2,3.4,4.8],a=o.map((l,c)=>{let u=Ft("lodge"+c,r[c]),h=i.wire(u,c%2?t:On.cream),f=new Oe(Ft("lodgeS"+c,()=>Ro(r[c]())),i.m(c%2?e:t,{shaded:!0}));f.scale.setScalar(.62),h.scale.setScalar(1.05);let d=i.G(l,1.52,-2.8,h,f);d.userData.solid=f;let p=i.add(i.G(l,.92,-2.8,i.cy(.3,.34,.07,t,0,0,0,10)),"pop",.3+c*.06);return d.userData.base=p,i.add(d,"pop",.35+c*.07)});[[-6.2,4.3],[6.2,3.9],[-2.6,5.2]].forEach(([l,c],u)=>i.add(i.G(l,7,-4.4,i.pl(.03,7-c,n,0,-(7-c)/2,0),i.cy(.1,.45,.4,t,0,-(7-c)-.4,0,8)),"down",.4+u*.1));for(let l=0;l<9;l++)i.put(i.po([[0,0],[.5,0],[.25,-.42]],l%2?t:n,2.3+l*.52,5.95-Math.sin(l/8*Me)*.3,-5.3));i.mainHide=[],a.forEach((l,c)=>{if(c<3){i.mainHide.push(l,l.userData.base);return}let u=2.5+(c-3)*.76;i.alt(l,{x:u,s:.72}),i.alt(l.userData.base,{x:u,s:.72}),i.keep("\u4F5C\u308A\u304B\u3051"+(c-2),l)}),i.focus.set(3.4,1.5,-2.8),i.on(l=>{a.forEach((c,u)=>{c.rotation.y=l*.35*(u%2?1:-1)+u,c.rotation.x=Math.sin(l*.3+u)*.2,c.position.y=(c.userData.y0??1.52)+Math.sin(l*.8+u*1.1)*.05,c.userData.solid.scale.setScalar(.56+Math.sin(l*.6+u*2)*.1)})})},i=>{let[e,t,n]=i.pal;i.stage("#191614","#eadfc6"),i.add(i.rg(4.3,5,t,0,0,-5.36,{seg:64,a0:0,len:Me}),"up",0);for(let f=0;f<9;f++)i.put(i.rg(4.3,5,"#191614",0,0,-5.355,{seg:3,a0:Me*.5+(f+.3)*Me*.5/9,len:Me*.5/9*.45}));i.add(i.rg(0,2.2,e,0,0,-5.35,{seg:40,a0:0,len:Me}),"up",.1),i.put(i.pl(14.6,.14,t,0,5.75,-5.37));let s=Up(i,{track:n,station:e,cap:n,dashed:!0});i.add(s.g,"pop",.15),s.posts.forEach((f,d)=>i.add(f,"grow",.35+d*.1));let r=10,o=i.inst(Ft("arr",()=>{let f=new ki(.11,.3,3);return f.rotateX(Me/2),f.rotateY(Me/2),f.scale(1,.25,1),f}),e,r);i.put(o);let a=new qe,l=new Lt,c=new ct(0,1,0),u=new ct(1,1,1),h=new ct;[[-5.6,2.2],[-6.5,1.5],[5.4,2.4],[6.4,1.6]].forEach(([f,d],p)=>i.add(i.G(f,0,-4.6,i.bx(.5,d,.5,p%2?e:t,0,0,0)),"grow",.5+p*.07)),i.keep("\u8F2A\u306E\u7DDA\u8DEF",s.g),i.focus.set(s.cx+Math.cos(s.st[1])*s.r,.5,s.cz-Math.sin(s.st[1])*s.r),i.focusIn=new ct(0,.6,-3.1),i.on(f=>{for(let d=0;d<r;d++){let p=Me*.75-(d/r+f*.05)%1*rt;h.set(s.cx+Math.cos(p)*s.r,.05,s.cz-Math.sin(p)*s.r),l.setFromAxisAngle(c,p-Me/2),a.compose(h,l,u),o.setMatrixAt(d,a)}o.instanceMatrix.needsUpdate=!0,s.posts.forEach((d,p)=>{let x=1+_n(((f*.2-p*.25)%1+1)%1*3)*.2;d.userData.head.scale.set(.34*x,.34*x,1)})})},i=>{let[e,t,n]=i.pal;i.stage("#122050","#0b1538");let s=i.G(0,3.9,-5.36);for(let[p,x]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.add(i.po(Xt(2.5,1.5,.2),"#182a66",p*1.35,x*.85,0));i.add(s,"pop",0),i.put(i.pl(14.6,.6,"#0e1a44",0,.3,-5.37));let r=[],o=(p,x,m)=>{let g=i.pl(x-.12,x*.58-.12,m,0,.4+x*.29,.045);return g.material=i.own(m),r.push(g),i.G(p,.98,0,i.bx(.3,.04,.22,n,0,0,0),i.bx(.06,.4,.05,n,0,0,-.03),i.bx(x,x*.58,.07,n,0,.4,0),g)},a=(p,x,m)=>i.G(p,0,-2.6,i.bx(x,.09,1,n,0,.89,0),i.bx(.09,.89,.9,"#c9bfa8",-x/2+.15,0,0),i.bx(.09,.89,.9,"#c9bfa8",x/2-.15,0,0),...m),l=a(-3.5,4,[o(-1.05,1.45,e),o(.75,1.25,"#7fe0f2"),i.bx(.6,.03,.2,t,-1,.98,.34),i.cy(.08,.07,.16,e,1.65,.98,.2,8)]),c=i.G(1.05,.98,-.1,i.cy(.12,.14,.04,t,0,0,0,8),i.bx(.035,.6,.035,t,0,0,0),i.cy(.07,.2,.22,e,-.12,.56,0,8)),u=a(3.3,3,[o(-.35,1.5,"#b8f0fa"),c,i.bx(.6,.03,.2,t,-.3,.98,.34)]);i.add(l,"grow",.1),i.add(u,"grow",.2);let h=[[-4.5,e],[-2.7,n],[3,e]].map(([p,x],m)=>i.add(i.G(p,0,-1.7,i.bx(.06,.55,.06,t,0,0,0),i.bx(.62,.07,.5,t,0,.5,0),i.po(Xt(.62,.62,.16),x,0,1,.05)),"grow",.4+m*.08)),f=[-5.2,5.4].map((p,x)=>{let m=i.cy(.2,1.3,3.4,e,0,-3.9,0,16,{opacity:.07,add:!0});return i.add(i.G(p,7,-3.6,i.pl(.03,1.6,n,0,-.8,0),i.cy(.08,.36,.3,n,0,-1.9,0,10),m),"down",.3+x*.1),m});i.put(i.flat(i.ci(1.5,"#13245c"),0,-2.4)),i.put(i.flat(i.po(Xt(4.4,1.5,.5),"#13245c"),-3.5,-1.9));let d=[e,"#7fe0f2","#b8f0fa","#f4ead6"].map(p=>new we(p));i.alt(l,{x:3.95,z:-4.4,s:.55},null,{x:4.05,s:.44}),i.alt(u,{x:3.4,s:.68},null,{x:3.55,s:.52}),i.alt(h[2],{x:3.3,z:-1.95,s:.7},null,{x:3.45,s:.54}),i.mainHide=[h[0],h[1]],i.keep("\u673A\u3068\u30E2\u30CB\u30BF\u30FC\u5965",l),i.keep("\u673A\u3068\u30E2\u30CB\u30BF\u30FC\u624B\u524D",u),i.focus.set(3.3,1.4,-2.6),i.focusIn=new ct(1.7,.5,-1.5),i.on(p=>{r.forEach((x,m)=>{let g=(p*.12+m*.9)%d.length,y=Math.floor(g);x.material.color.copy(d[y]).lerp(d[(y+1)%d.length],Rt(g-y))})})},i=>{let[e,t,n]=i.pal;i.stage("#3b1466","#170a2a");let s=i.add(i.ci(1.7,e,-4.3,4.2,-5.36),"up",0),r=i.add(i.ci(1.7,"#3b1466",-3.6,4.5,-5.355),"up",.02),o=i.G(0,0,-5.3);[[-5.6,2.6,1.7],[-3.2,1.9,1.2],[2.9,2.2,1.4],[5.5,3,2]].forEach(([h,f,d])=>{o.add(i.pl(f,d,"#2a0d4c",h,d/2,0),i.po([[-f*.75,0],[f*.75,0],[f*.4,.4],[-f*.4,.4]],"#2a0d4c",h,d,0),i.po([[-f*.5,0],[f*.5,0],[f*.22,.36],[-f*.22,.36]],"#2a0d4c",h,d+.55,0),i.pl(f*.5,.2,"#2a0d4c",h,d+.47,0))}),o.add(i.pl(14.6,.9,"#2a0d4c",0,.45,0)),i.add(o,"grow",.05);let a=[];[[-1.9,-1.5],[-2.9,-2.4],[-3.9,-3.3],[-4.9,-4.2],[1.9,-1.5],[2.9,-2.4],[3.9,-3.3]].forEach(([h,f],d)=>{let p=jl(i,d%2?n:e,d%2?e:On.cream,2.5+d%3*.25);p.position.set(h,0,f),h>0&&(p.scale.x=-1),a.push(p),i.add(p,"grow",.2+d*.06)});let l=Np(i,e,n,2,1.5);l.position.set(4.7,0,-3.9),i.add(l,"grow",.3),l.add(i.bx(1.9,.75,.5,"#2a0d4c",0,0,.6),i.bx(2,.06,.6,e,0,.75,.6));let c=[];for(let h of[-1,1])for(let f=0;f<5;f++){let d=f/4,p=h*(6.3-d*3.1),x=5.6-Math.sin(d*Me)*.5-d*.5,m=Dp(i,e,n,.2);if(m.position.set(p,x,-4.6),c.push(m),i.add(m,"down",.4+f*.05),f<4){let g=h*(6.3-(f+1)/4*3.1),y=5.6-Math.sin((f+1)/4*Me)*.5-(f+1)/4*.5;i.put(i.pl(Math.hypot(g-p,y-x),.025,n,(p+g)/2,(x+y)/2,-4.6,Math.atan2(y-x,g-p)))}}i.put(i.flat(i.pl(1.6,4.8,"#231040"),0,-3));let u=i.splat("scans/sengoku-halloween.spz",{s:.62,z:-3.9,floor:-.53,cx:-.17,cz:-.41,face:311.9});u&&(i.add(u,"pop",.2),i.on(h=>{u.rotation.y=Math.sin(h*.2)*.25})),i.alt(u,{x:2.85,z:-3.6,s:.4/.62}),i.alt(s,{x:3.4,y:4.75,s:.5}),i.alt(r,{x:3.75,y:4.9,s:.5}),i.nv&&(i.hero=new ct(3.2,2.4,-4),i.mainHide=[l,a[4],a[5]],i.alt(a[6],{x:4.55,z:-4.5,s:.8})),i.keep("\u6226\u56FD\u30CF\u30ED\u30A6\u30A3\u30F3\u306E\u30B9\u30AD\u30E3\u30F3",u,.7),i.focus.set(-4.3,4.2,-5.3),i.on(h=>{c.forEach((f,d)=>{f.rotation.z=Math.sin(h*.9+d*.8)*.07}),a.forEach((f,d)=>{f.userData.flag.scale.x=.46*(1+Math.sin(h*1.2+d)*.05),f.rotation.z=Math.sin(h*.5+d)*.012})})},i=>{let[e,t,n]=i.pal;i.stage("#160a16","#0d060d");let s=i.G(0,3.3,-5.36,i.rg(2.9,3,"#3c0f2c"),i.rg(2.3,2.38,"#3c0f2c",0,0,0,{seg:6}),i.rg(3.4,3.44,"#3c0f2c")),r=i.G(0,0,.005,i.rg(2.55,2.63,"#3c0f2c",0,0,0,{seg:3}),i.rg(2.55,2.63,"#3c0f2c",0,0,0,{seg:3,a0:Me}));s.add(r),i.add(s,"pop",0),i.put(i.pl(14.6,.5,e,0,.25,-5.37));let o=i.G(0,.015,-2.9);o.rotation.x=-Me/2;let a=i.G(0,0,0,i.rg(2,2.12,e),i.rg(1.78,1.82,t));for(let f=0;f<12;f++)a.add(i.ci(.07,t,Math.cos(f*rt/12)*1.9,Math.sin(f*rt/12)*1.9,.004));let l=i.G(0,0,.004,i.rg(1.5,1.58,t,0,0,0,{seg:3}),i.rg(1.5,1.58,t,0,0,0,{seg:3,a0:Me})),c=i.G(0,0,.008,i.rg(.82,.9,e,0,0,0,{seg:4}),i.rg(.82,.9,e,0,0,0,{seg:4,a0:Me/4}),i.rg(.5,.54,t));o.add(i.ci(2.12,"#220a1c",0,0,-.004),a,l,c),i.add(o,"pop",.1);for(let f of[-1,1]){let d=Np(i,f<0?e:t,n==="#140a14"?"#2a1228":n,1.9,1.5);d.position.set(f*4.6,0,-3.8),i.add(d,"grow",.25),d.add(i.bx(1.8,.7,.5,"#2a1228",0,0,.6),i.bx(1.9,.06,.6,f<0?t:e,0,.7,.6));let p=jl(i,f<0?t:e,"#2a1228",2.9);p.position.set(f*2.9,0,-3.2),f>0&&(p.scale.x=-1),i.add(p,"grow",.4);let x=jl(i,f<0?e:t,"#2a1228",3.3);x.position.set(f*6.3,0,-4.4),f>0&&(x.scale.x=-1),i.add(x,"grow",.45)}let u=[[-2.2,1.7,-2.6],[2.2,1.9,-2.6],[-1.5,2.4,-3.8],[1.6,2.5,-3.8]].map(([f,d,p],x)=>i.add(i.oc(.15,x%2?e:t,f,d,p),"pop",.5+x*.07)),h=i.splat("scans/tsukafes2026.spz",{s:1,z:-2.9,floor:-1.29,cx:-.06,cz:.21,face:54.2});h&&(i.add(h,"pop",.2),i.on(f=>{h.rotation.y=Math.sin(f*.25)*.45})),i.alt(h,{x:3.1,s:.58}),i.alt(o,{x:3.1,s:.5}),i.alt(s,{x:3.35,y:3.9,s:.5}),i.nv&&(i.hero=new ct(3.2,1.2,-2.9)),i.keep("TSUKA FES\u306E\u30B9\u30AD\u30E3\u30F3",h,.7),i.keep("\u5E8A\u306E\u5186",o),i.focus.set(0,.2,-2.9),i.on(f=>{a.rotation.z=f*.12,l.rotation.z=-f*.2,c.rotation.z=f*.3,s.rotation.z=-f*.03,r.rotation.z=f*.08,u.forEach((d,p)=>{d.rotation.y=f*.8+p,d.position.y+=Math.sin(f*.9+p*1.6)*.0012})})},i=>{let[e,t,n]=i.pal;i.stage("#10202a","#0a141a"),i.put(i.po([[-7.3,-.5],[-2.5,-.5],[1.5,7.3],[-3.3,7.3]],"#14303e",0,0,-5.38)),i.put(i.po([[.5,-.5],[2.2,-.5],[6.2,7.3],[4.5,7.3]],"#14303e",0,0,-5.38));let s=i.nv,r=Up(i,{track:t,station:e,cap:"#0a141a",glow:e,...s?{r:1.2,cz:-3.1}:{}});i.add(r.g,"pop",.1),r.posts.forEach((x,m)=>i.add(x,"grow",.3+m*.08));let o=i.po([[0,0],[2.3,.25],[1.9,1.6],[1.1,2.9],[0,4.1]],t),a=i.po([[0,.3],[-1.3,.45],[-.9,1.6],[0,3.2]],e,-.12,0,0),l=i.G(4.3,0,-4.3,i.pl(.09,4.6,"#0a141a",-.06,2.6,-.01),i.G(0,.75,0,o),i.G(0,.75,0,a),i.po([[-1.9,.6],[2.6,.6],[2,0],[-1.3,0]],e,0,0,.01),i.pl(4.2,.1,t,.3,.52,.02));l.children[1].add(i.pl(1.7,.16,e,.95,1.2,.01,-.06)),s&&(l.position.set(.55,0,-4.7),l.scale.setScalar(.55),i.hero=new ct(.85,1.45,-3.8)),i.add(l,"grow",.2);let c=i.low?8:16,u=Ii(14),h=i.inst(Ft("pl",()=>new gt(1,1)),t,c,{opacity:.8}),f=[];i.put(h);for(let x=0;x<c;x++)f.push([u()*20,2.5+u()*3.4,-3.5-u()*1.7,.8+u()*2.2,.5+u()*.7,u()<.3?.07:.03]);let d=[];for(let x=0;x<10;x++)d.push(i.put(i.cy(.11,.11,.14,x%3?t:e,0,.02,0,8)));let p=new qe;i.keep("\u5E06",l),i.keep("\u8F2A\u306E\u7DDA\u8DEF",r.g),i.focus.set(-5.5,3.2,-4.8),i.focusIn=new ct(0,.4,-3.1),i.on((x,m)=>{f.forEach((g,y)=>{let v=(g[0]+x*g[4])%20-10;p.makeScale(g[3],g[5],1),p.setPosition(v,g[1],g[2]),h.setMatrixAt(y,p)}),h.instanceMatrix.needsUpdate=!0,o.scale.x=1+Math.sin(x*.9)*.05,a.scale.x=1+Math.sin(x*.9+.6)*.07,l.rotation.z=Math.sin(x*.5)*.015,d.forEach((g,y)=>{let v=qt((m-.8-y*.9)/.5),_=Me*.75-(y*.618+x*.02)%1*rt,T=wu(v)*(1+Math.sin(x*1.5+y)*.08);g.visible=v>0,g.position.set(r.cx+Math.cos(_)*r.r,.03,r.cz-Math.sin(_)*r.r),g.scale.set(.11*T,.14*T,.11*T)})})},i=>{let[e,t,n]=i.pal;i.stage("#efe2c6","#1a1616"),i.put(i.pl(14.6,1,e,0,.5,-5.37)),i.put(i.pl(14.6,.12,n,0,1.06,-5.365));let s=i.nv,r=3.45,o=s?2.55:2.95,a=s?.47:.92,l=i.put(s?To(i,"#e4d3ae",2.75+.87*1.2,4.35+.86*.58,-5.36,1.2,.58):To(i,"#e4d3ae",-1.2,3.3,-5.36,5,2.4)),c=l.userData.loc(...bo),u=s?wo(i,e,n,.5,.32):wo(i,e,n,.8,.5);u.position.set(c.x,c.y-.05,c.z),i.add(u,"pop",.3);let h=s?[r+.35,o+2.36*a+.1]:[3,3.3],f=s?[r+.4,c.y+.7]:[0,5.8];for(let v=0;v<14;v++){let _=gr(h,f,[c.x+.1,c.y+(s?.4:.6)],v/13);i.put(i.ci(s?.035:.045,n,_[0],_[1],c.z))}let d=8,p=i.G(0,0,0),x=[e,t,n,t,e,n,t,n];for(let v=0;v<d;v++)p.add(i.rg(.5,2.15,x[v],0,0,0,{seg:8,a0:Me/2-Me/d+v*rt/d,len:rt/d}));let m=wo(i,n,t,.62,.42);m.position.set(0,1.25,.012),p.add(m);for(let v=0;v<d;v++)p.add(i.ci(.06,n,Math.cos(v*rt/d+Me/d+Me/2)*2.02,Math.sin(v*rt/d+Me/d+Me/2)*2.02,.012));let g=i.G(r,o,-4.5,i.ci(2.36,n,0,0,-.012),p,i.ci(.5,n,0,0,.014),i.ci(.2,t,0,0,.02),i.po([[-.24,2.62],[.24,2.62],[0,2.12]],n,0,0,.03));g.scale.setScalar(a),i.add(g,"pop",.15);let y=o-2.36*a*.5;i.add(i.G(r,0,-4.5,i.po([[-.9*a/.92,0],[.9*a/.92,0],[.16,y],[-.16,y]],n,0,0,-.03)),"grow",.1),[[-5.6,1.9],[-4.8,1.3],[1.9,.9]].forEach(([v,_],T)=>i.add(i.G(v,0,-3.9,i.bx(.6,_,.6,T%2?e:n,0,0,0)),"grow",.45+T*.08)),i.keep("\u30EB\u30FC\u30EC\u30C3\u30C8",g),i.keep("\u9E7F\u5150\u5CF6\u306E\u706B\u5C71",u),i.focus.set(3.45,2.95,-4.5),i.on((v,_)=>{let T=_%16,E=qt(T/4.5);p.rotation.z=-rt*3*Math.pow(1-E,3)+(E>=1?Math.sin(v*.8)*.012:0),m.scale.setScalar(1+(E>=1?_n((T-4.5)/.6)*.3:0))})},i=>{let[e,t,n]=i.pal;i.stage("#181818","#0d0d0d"),i.put(i.pl(14.6,.08,"#3a3520",0,4.6,-5.37)),i.put(i.pl(14.6,.3,"#24211a",0,5.2,-5.37)),i.add(i.ci(1.5,e,5.1,3.3,-5.36),"pop",0),i.add(i.rg(1.75,1.85,e,5.1,3.3,-5.36),"pop",.05),i.add(i.ci(.5,"#181818",5.1,3.3,-5.35),"pop",.1);for(let v=0;v<7;v++)i.add(i.po([[0,0],[.62,0],[.31,-.6]],v%2?n:e,-6.9+v*.7,5.5-Math.sin(v/6*Me)*.5-v*.12,-5.3),"down",.1+v*.04);let s=[],r=Ii(16);for(let v=0;v<2;v++)for(let _=0;_<26;_++)s.push(-7+_*.56+v*.28,.45+v*.42,-5.3+v*.01);i.put(i.pts(s,"#3b382f",.42));let o=i.nv,a=o?.5:1,l=-3.1,c=i.G(0,0,l,i.cy(.5,.7,.62,"#2a2822",0,0,0,12),i.cy(2.1,2.1,.1,e,0,.62,0,28),i.cy(1.5,1.5,.02,"#e0b810",0,.72,0,28));c.scale.setScalar(a),i.add(c,"grow",.05);let u=[.16,.3,.44,.56,.7,.84,-.1,1.1].map(v=>v*Me),h=u.map((v,_)=>{let T=Math.cos(v)*2.85*a,E=l+(-Math.sin(v)*1.9+(v<0||v>Me?.5:0))*a,R=i.cy(.1,.22,.55,n,0,0,0,8),b=i.sp(.17,n,0,.72,0);R.material=b.material=i.own(n,{shaded:!0});let M=i.G(T,(v<0||v>Me?0:.2)*a,E,R,b);return M.scale.setScalar(o?.62:1),M.userData.s=M.scale.x,i.add(M,"pop",.25+_*.05)}),f=i.cy(.12,.62,5.6,e,0,0,0,20,{opacity:.16,add:!0});f.material=i.own(e,{opacity:.16,add:!0});let d=i.flat(i.ci(.62,e,0,0,0,{opacity:.35,add:!0}),0,0,.03);d.material=i.own(e,{opacity:.35,add:!0}),d.scale.setScalar(o?.6:1),f.scale.set(o?.6:1,1,o?.6:1);let p=i.put(i.G(0,0,0,f,d));o&&(i.hero=new ct(0,.8,l));let x=i.add(i.G(0,6.4,-3.6,i.cy(.2,.36,.4,e,0,-.4,0,10),i.pl(.04,1.2,"#3a3520",0,.4,0)),"down",.3),m=[1,4,0,5,2,3],g=new we(n),y=new we(e);i.keep("\u4E38\u3044\u673A",c),i.focus.set(4.5,2.4,-4),i.on((v,_)=>{let T=_/4.5,E=Math.floor(T)%m.length,R=T-Math.floor(T),b=Rt((R-.82)/.18),M=h[m[E]].position,S=h[m[(E+1)%m.length]].position,w=1-_n(b)*.85;p.position.set(Ci(M.x,S.x,b),M.y,Ci(M.z,S.z,b)),f.material.opacity=.16*w*i._a,d.material.opacity=.35*w*i._a,x.position.x=p.position.x*.9,h.forEach((I,F)=>{let k=F===m[E]?1-b:F===m[(E+1)%m.length]?b:0;I.children[0].material.color.copy(g).lerp(y,k),I.scale.setScalar(I.userData.s*(1+k*.25+Math.sin(v*1.2+F)*.02))})})},i=>{let[e,t,n]=i.pal;i.stage("#162056","#0d1438");for(let h of[-1,1]){let f=[[0,0],[1.5,0],[1.5,-5.6]];for(let p=3;p>=0;p--)f.push([p*.375+.19,-5.3-p%2*.25],[p*.375,-5.6]);let d=i.po(f.map(p=>[p[0]*h,p[1]]),e,h*-7.2,7,-5);i.add(d,"down",.05)}i.put(i.pl(14.6,.34,"#1c2a6c",0,6.2,-5.37));let s=i.G(0,0,-4.9),r=Ii(17),o=[];for(let h=0;h<22;h++){let f=-6.6+h*.63;if(Math.abs(f)<1.15)continue;let d=[n,e,"#2b3c8c"][Math.floor(r()*3)],p=.5+r()*.35;s.add(i.ci(.2,d,f,p+.2,0),i.po(Xt(.5,p+.5,.24),d,f,p/2-.25,-.005)),o.push([f,p+.2])}i.add(s,"grow",.1);let a=(h,f,d,p)=>i.G(0,0,0,i.po(Xt(h,f,Math.min(h,f)*.34),d),i.po([[-.16,-f/2+.03],[.26,-f/2+.03],[p*-.3,-f/2-.42]],d,p*h*.18,0,0)),l=i.nv,c=l?[[2.7,4.3,.58],[3.75,3.05,.62],[2.75,1.9,.9]]:null,u=[[-4.5,3.45,2.5,1.7,n,-1],[4.4,3,2.2,1.5,e,1],[-2.4,1.35,1.25,.85,e,1]].map(([h,f,d,p,x,m],g)=>{let y=a(d,p,x,m);return l&&([h,f]=c[g],y.scale.setScalar(c[g][2])),y.position.set(h,f,-4.5+g*.3),y.userData.y=f,i.add(y,"pop",.35+g*.15)});l&&(i.hero=new ct(3.2,3,-4.5)),i.put(i.flat(i.pl(14.6,.3,e),0,-4.5)),[[2.3,1.2,n],[5.9,1,n],[-6,5.4,n]].forEach(([h,f,d],p)=>i.add(i.oc(.12,d,h,f,-4.3),"pop",.6+p*.05)),u.forEach((h,f)=>i.keep("\u5439\u304D\u51FA\u3057"+(f+1),h)),i.focus.set(5.2,.8,-4.9),i.on(h=>{u.forEach((f,d)=>{f.position.y=f.userData.y+Math.sin(h*.7+d*2)*.09,f.rotation.z=Math.sin(h*.5+d)*.03}),s.children.forEach((f,d)=>{f.position.y+=Math.sin(h*1.1+d*.7)*6e-4})})},i=>{let[e,t,n]=i.pal;i.stage("#63bdea","#2b86c6"),i.put(i.pl(14.6,2.6,"#7ccbf0",0,1.3,-5.38)),i.add(i.ci(.95,n,-5.5,4.9,-5.36),"pop",0);let s=i.nv,r=s?3.45:2.6,o=s?.5:1,a=.5+2.7*o,l=wo(i,"#2f6f9e",n,7.2*o,2.7*o);l.position.set(r,.5,-5.3),i.add(l,"grow",.05);let c=[0,1,2].map(p=>i.put(i.ci((.26+p*.1)*(s?.6:1),n,r,a+.2,-5.28)));i.put(i.pl(14.6,.55,"#2b86c6",0,.27,-5.25)),i.put(i.pl(14.6,.07,n,0,.55,-5.24));let u=i.G(-3.6,0,-3.5,i.rg(1.35,1.85,t,0,1.7,0,{seg:32,a0:0,len:Me}),i.pl(.5,1.7,t,-1.6,.85,0),i.pl(.5,1.7,t,1.6,.85,0),i.rg(1.2,1.3,n,0,1.7,.01,{seg:32,a0:0,len:Me}),i.pl(.62,.16,n,-1.6,.08,.01),i.pl(.62,.16,n,1.6,.08,.01));s&&(i.alt(u,{x:2.75,y:0,z:-3.5,s:.52},null,{x:2.95,s:.42}),i.alt(l,{},null,{x:3.15}),i.hero=new ct(3,1.8,-4.3)),i.add(u,"grow",.2);let h=[[-6.2,-4.3,t],[-1.7,-2.2,n],[2,-2.4,t],[3.4,-3.3,n]].map(([p,x,m],g)=>{let y=jl(i,m,m===n?t:n,2.5+g%2*.3);return y.position.set(p,0,x),p>0&&(y.scale.x=-1),i.add(y,"grow",.35+g*.08)}),f=[];for(let p=0;p<8;p++)f.push(i.put(i.flat(i.pl(.9+p%3*.4,.05,n),-6+p*1.75,-1.2-p%4*.95)));let d=[[-1.5,5.6,1.8],[5,5.2,1.4]].map(([p,x,m])=>i.put(i.G(p,x,-5.34,i.po(Xt(m,.26,.13),n),i.po(Xt(m*.55,.26,.13),n,-m*.2,.26,0))));i.keep("\u706B\u5C71",l,.6),i.keep("\u30A2\u30FC\u30C1",u),i.focus.set(2.6,3.2,-5.3),i.focusIn=new ct(2.6,1.2,-5.3),i.on(p=>{c.forEach((x,m)=>{let g=(p*.07+m/3)%1;x.position.set(r+g*1.5*o,a+.1+g*1.2*o,-5.28+m*.002),x.scale.setScalar((.2+g*.4)*(g>.85?(1-g)/.15:1))}),f.forEach((x,m)=>{x.position.x=(-6+m*1.75+p*.12+7.5)%15-7.5}),h.forEach((x,m)=>{x.userData.flag.scale.x=.46*(1+Math.sin(p*1.3+m)*.06)}),d.forEach((x,m)=>{x.position.x+=8e-4*(m+1),x.position.x>8.5&&(x.position.x=-8.5)})})},i=>{let[e,t,n]=i.pal;i.stage("#0e1640","#080d28");let s=Ii(19),r=[];for(let E=0;E<(i.low?40:90);E++)r.push(-7+s()*14,1.4+s()*4.6,-5.36);let o=i.put(i.pts(r,On.cream,.06,.6));i.add(i.ci(.8,e,-5.4,4.9,-5.35),"pop",0),i.add(i.ci(.72,"#0e1640",-5.05,5.1,-5.345),"pop",.02),i.put(i.po(Ip(14.6,1,.2,2.5,1),"#141f56",0,.5,-5.33));let a=i.G(-3.7,0,-2.9,i.bx(3.6,.09,1,On.cream,0,.82,0),i.bx(3.4,.5,.9,n,0,.32,0),i.bx(.08,.82,.08,On.cream,-1.7,0,0),i.bx(.08,.82,.08,On.cream,1.7,0,0),i.bx(.4,.4,.4,e,-1.1,.91,0),i.cy(0,.22,.5,On.cream,-.2,.91,0,6),i.bx(.7,.2,.4,"#141f56",.9,.91,0)),l=i.nv,c=l?1.95:-5.9,u=l?1.5:4.4,h=l?2.05:3.3,f=l?-2.1:-3.3,d=l?.13:.19,p=l?.2:.35;l&&(a.position.set(3,0,-1.6),a.scale.setScalar(.42)),i.add(a,"grow",.1);let x=[];for(let E=0;E<5;E++){let R=E/4,b=c+R*u,M=h-Math.sin(R*Me)*p,S=Dp(i,e,n,d);if(S.position.set(b,M,f),x.push(S),i.add(S,"down",.3+E*.05),E<4){let w=c+(E+1)/4*u,I=h-Math.sin((E+1)/4*Me)*p;i.put(i.pl(Math.hypot(w-b,I-M),.02,On.cream,(b+w)/2,(M+I)/2,f,Math.atan2(I-M,w-b)))}}i.add(i.G(c-.1,0,f,i.bx(.06,h+.05,.06,On.cream,0,0,0)),"grow",.25),i.add(i.G(c+u+.05,0,f,i.bx(.06,h+.05,.06,On.cream,0,0,0)),"grow",.25);let m=i.G(3.5,0,-3.4,i.bx(2.2,.22,1.6,"#1c2a6c",0,0,0),i.bx(1.2,.12,1,n,0,.22,0));for(let E=0;E<4;E++)m.add(i.bx(.07,3,.07,n,1+E%2*.4,.22,-.2+Math.floor(E/2)*.4));for(let E=0;E<5;E++)m.add(i.bx(.5,.05,.5,n,1.2,.6+E*.6,0),i.pl(.72,.05,n,1.2,.9+E*.6,.21,(E%2?1:-1)*.98));m.add(i.bx(.7,.07,.1,n,.65,2.3,0));let g=l?.72:1,y=3.5;l&&(m.position.x=y,m.scale.setScalar(g),i.hero=new ct(3.3,1.6,-3)),i.add(m,"grow",.15);let v=i.cy(.16,0,.5,e,0,-.5,0,6),_=i.G(3.5,.5,-3.4,i.cy(.3,.34,1.7,On.cream,0,.2,0,8),i.cy(0,.3,.62,n,0,1.9,0,8),i.cy(.34,.26,.2,n,0,0,0,8),i.ci(.13,t,0,1.35,.33),i.rg(.13,.17,e,0,1.35,.331),i.cy(.345,.345,.12,e,0,.75,0,8),v);for(let E=0;E<3;E++){let R=i.po([[0,0],[.42,-.25],[.42,.25],[0,.75]],n),b=i.G(0,.1,0,R);R.position.x=.3,b.rotation.y=E*rt/3+.3,_.add(b)}l&&(_.position.set(y,.5*g,-3.4),_.scale.setScalar(g)),i.add(_,"grow",.35);let T=[0,1,2,3].map(E=>i.put(i.ci(.2*g,"#27367c",y+(E-1.5)*.5*g,.42*g,-3+E%2*.1)));v.visible=!1,i.keep("\u30ED\u30B1\u30C3\u30C8\u3068\u767A\u5C04\u53F0",m),i.keep("\u673A\u3068\u3061\u3087\u3046\u3061\u3093",a),i.focus.set(3.5,5.3,-3.4),i.exit=E=>{let R=Math.pow(qt(E/.45),2);_.position.y=.5*g+R*7,v.visible=E>.01,v.scale.y=.5+R*1.2},i.on(E=>{x.forEach((R,b)=>{R.rotation.z=Math.sin(E*.8+b)*.06}),T.forEach((R,b)=>{R.scale.setScalar(.2+Math.sin(E*.9+b*1.4)*.05)}),o.material.opacity=(.5+Math.sin(E*.6)*.1)*i._a,_.rotation.y=Math.sin(E*.3)*.25})},i=>{let[e,t,n]=i.pal;i.stage("#6cc3ee","#f4ead6"),i.put(i.pl(14.6,2.2,"#85cff2",0,1.1,-5.38)),i.put(i.pl(14.6,1.6,"#5ab6e6",0,6.3,-5.38));let s=i.G(0,0,-5.3);for(let l=0;l<13;l++)s.add(i.ci(.7+l%3*.12,t,-6.6+l*1.1,.33,0));i.add(s,"grow",0);let r=l=>i.G(0,0,0,i.po(Xt(l,.34,.17),t),i.po(Xt(l*.6,.34,.17),t,-l*.12,.32,0),i.po(Xt(l*.45,.34,.17),t,l*.2,-.32,0)),o=[[-5.2,4.6,2.2,-5.2],[5,3.6,1.9,-5.1],[-4.6,1.7,1.4,-5],[3.6,5.6,1.5,-5.25],[.4,6.1,1.1,-5.3]].map(([l,c,u,h],f)=>{let d=r(u);return d.position.set(l,c,h),d.userData.x=l,i.add(d,f%2?"right":"left",f*.12)}),a=[[4.8,5],[5.4,4.75],[-5.9,3.3]].map(([l,c])=>i.put(i.G(l,c,-5,i.pl(.26,.04,n,-.1,0,0,.5),i.pl(.26,.04,n,.1,0,0,-.5))));i.focus.set(0,.5,-4.5),i.on(l=>{o.forEach((c,u)=>{c.position.x=c.userData.x+Math.sin(l*.08+u*1.9)*.5,c.position.y+=Math.sin(l*.3+u)*3e-4}),a.forEach((c,u)=>{c.position.x+=.0012*(u===2?1:-1),c.children[0].rotation.z=.5+Math.sin(l*2.2+u)*.22,c.children[1].rotation.z=-.5-Math.sin(l*2.2+u)*.22})})},i=>Fp(i,!0)];function Fp(i,e){let[t,n,s]=[i.pal[0],i.pal[1],"#f6ead2"],r="#f2b632";if(i.stage("#3a1670","#260e50"),i.add(i.rg(0,5.2,"#44198a",0,0,-5.38,{seg:48,a0:0,len:Me}),"up",0),i.add(i.rg(0,3.4,"#4f1f9c",0,0,-5.375,{seg:48,a0:0,len:Me}),"up",.06),i.put(i.pl(14.6,.16,t,0,5.95,-5.37)),e){let f=i.G(0,2.75,-5.3,i.rg(2.82,3.12,r,0,0,0,{seg:96}),i.rg(3.26,3.32,r,0,0,0,{seg:96})),d=i.G(0,0,.01);for(let p=0;p<4;p++)d.add(i.ci(.34,t,Math.cos(p*Me/2+Me/4)*2.97,Math.sin(p*Me/2+Me/4)*2.97,0),i.ci(.2,s,Math.cos(p*Me/2+Me/4)*2.97,Math.sin(p*Me/2+Me/4)*2.97,.01));f.add(d),f.userData.ring=!0,i.add(f,"pop",.05),i.put(i.flat(i.rg(2.3,2.5,r,0,0,0,{seg:96}),0,-3.15,.014)),i.on(p=>{d.rotation.z=-p*.06})}let o=-5,a=[[-1.4,3.3,s,t],[0,4.1,t,s],[1.4,3.3,s,t]].map(([f,d,p,x],m)=>{let g=Oy(i,p,x,d,.75);return g.position.set(f,0,o),g.userData.sh=i.put(i.flat(i.po([[-.6,0],[.6,0],[1.3,-2.4],[.1,-2.4]],"#1c0a3c"),f,o+.5,.012)),g.userData.h=d,i.add(g,"grow",.15+m*.14)}),l=a.map((f,d)=>i.add(i.oc(.24,e?r:d===1?s:t,f.position.x,(d===1?4.1:3.3)+.6,o),"pop",.55+d*.1)),c=[-1,1].map(f=>{let d=i.cy(.1,1.5,6.2,e?r:s,0,-6.2,0,16,{opacity:.07,add:!0}),p=i.G(f*5.6,7,-4.6,d);return i.put(p),p});[[-6.1,1.3],[6.1,1.3],[-5.2,.7],[5.2,.7]].forEach(([f,d],p)=>i.add(i.G(f,0,-4.7,i.bx(.8,d,.8,p<2?n:t,0,0,0)),"grow",.5+p*.05));let u=e?.52:.55,h=e?.66:.68;a.forEach((f,d)=>{let p=f.position.x*u+(e?0:.05);i.alt(f,{x:p,s:h}),i.alt(f.userData.sh,{x:p,s:h}),i.alt(l[d],{x:p,y:f.userData.h*h+.55}),i.keep("\u67F1"+(d+1),f)}),e&&i.alt(i.group.children.find(f=>f.userData.ring),{y:2.75*h+.1,s:.82}),i.focus.set(0,2.2,o),i.focusIn=new ct(0,3,o),i.on(f=>{l.forEach((d,p)=>{d.rotation.y=f*.7+p*2,d.position.y=(d.userData.y0??(p===1?4.1:3.3)+.6)+.02+Math.sin(f*.9+p*1.5)*.08}),c.forEach((d,p)=>{d.rotation.z=(p?-1:1)*(.32+Math.sin(f*.3+p*2)*.1)})})}var Ru=class{constructor(e,t){this.g=new et,e.add(this.g),this.low=t;let n=(u={})=>new tt({color:"#fff",fog:!1,toneMapped:!1,side:St,transparent:!0,depthWrite:!1,...u}),s=Ft("pl",()=>new gt(1,1));this.nLines=t?28:64,this.lines=new fi(s,n(),this.nLines),this.lines.frustumCulled=!1,this.lines.renderOrder=6;let r=Ii(77);this.lineSeed=[];for(let u=0;u<this.nLines;u++)this.lineSeed.push([r(),r()*2-1,r(),1.5+r()*4.5,r()<.25?.09:.03,Math.floor(r()*3)]);this.lines.instanceColor=new Wn(new Float32Array(this.nLines*3),3);let o=Ft("ci",()=>new di(1,56));this.disc=new Oe(o,n({transparent:!1,depthWrite:!0})),this.iris=[0,1].map(()=>new Oe(Ft("iris",()=>new as(1,40,72,1)),n({transparent:!1,depthWrite:!0}))),this.wipe=[0,1,2].map(()=>new Oe(s,n({transparent:!1,depthWrite:!0}))),this.sun=new Oe(o,n({transparent:!1,depthWrite:!0})),this.rays=new et,this.rayM=[n({transparent:!1,depthWrite:!0}),n({transparent:!1,depthWrite:!0})];let a=Ft("wedge",()=>{let u=new ut,h=Math.tan(Me/16)*1.02;return u.setAttribute("position",new Ye([0,0,0,h,1,0,-h,1,0],3)),u});for(let u=0;u<16;u++){let h=new Oe(a,this.rayM[u%2]);h.rotation.z=u*rt/16,h.frustumCulled=!1,this.rays.add(h)}this.nP=t?90:260;let l=new ut;l.setAttribute("position",new yt(new Float32Array(this.nP*3),3)),l.setAttribute("color",new yt(new Float32Array(this.nP*3),3)),this.burst=new Ln(l,new Pn({size:.2,vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,map:kp()})),this.burst.frustumCulled=!1,this.burst.renderOrder=7;let c=Ii(5);this.pSeed=[];for(let u=0;u<this.nP;u++){let h=c()*rt,f=2+c()*9;this.pSeed.push([Math.cos(h)*f,Math.sin(h)*f,c()])}this.nDash=36,this.dash=new fi(s,n({transparent:!1,depthWrite:!0}),this.nDash),this.dash.frustumCulled=!1,this.rider=new et,this.riderA=new Oe(o,n({transparent:!1,depthWrite:!0})),this.riderB=new Oe(o,n({transparent:!1,depthWrite:!0})),this.riderB.position.z=.005,this.riderB.scale.setScalar(.45),this.rider.add(this.riderA,this.riderB),this.all=[this.lines,this.disc,...this.iris,...this.wipe,this.sun,this.rays,this.burst,this.dash,this.rider];for(let u of this.all)u.visible=!1,this.g.add(u);this.mt=new qe,this.q=new Lt,this.v=new ct,this.s=new ct,this.col=new we}off(){for(let e of this.all)e.visible=!1}speed(e,t,n,s,r=1){let o=_n(e)*r;if(this.lines.visible=o>.02,!this.lines.visible)return;let a=Math.atan2(n,t);this.q.setFromAxisAngle(new ct(0,0,1),a);for(let l=0;l<this.nLines;l++){let c=this.lineSeed[l],u=((c[0]+e*(1.6+c[2]*1.6))%1-.5)*22,h=c[1]*5.2,f=-.66-c[2]*1.6;this.v.set(-t*u-n*h,2.2+-n*u+t*h,f),Math.abs(this.v.x)<.75&&this.v.y<2.2&&this.v.y>.4&&Math.abs(t)>.5&&(this.v.y+=2.2),this.s.set(c[3]*(.3+o),c[4]*o,1),this.mt.compose(this.v,this.q,this.s),this.lines.setMatrixAt(l,this.mt),this.lines.setColorAt(l,this.col.set(s[c[5]]))}this.lines.instanceMatrix.needsUpdate=!0,this.lines.instanceColor.needsUpdate=!0}},Ql=class{constructor(e,{quality:t="high"}={}){this.root=e,this.low=t==="low",this.holder=new et,this.holder.name="sets",e.add(this.holder),this.sets=new Array(Ri.length).fill(null),this.fx=new Ru(this.holder,this.low),this.k=0,this.cur=null,this.tr=null,this.now=0,this.pending=null,this.cam={pos:new ct,look:new ct,roll:0}}setView(e){this.view=e;for(let t of this.sets)t&&this.shift(t);this.cur&&!this.tr&&this.cur.pose({p:1,a:1})}shift(e){let t=this.view;for(let o of e.mainHide||[])o.userData.off=!!t,o.visible=!t;for(let o of e.alts||[]){let a=t?t.portrait?o.p||o.l:o.n&&t.aspect<1.7?{...o.l,...o.n}:o.l:null,l=o.obj;l.position.set(a&&a.x!=null?a.x:o.pos.x,a&&a.y!=null?a.y:o.pos.y,a&&a.z!=null?a.z:o.pos.z),a&&a.s!=null?l.scale.copy(o.sc).multiplyScalar(a.s):l.scale.copy(o.sc),l.userData.y0=l.position.y;let c=e.parts.find(u=>u.obj===l);c&&(c.pos.copy(l.position),c.sc.copy(l.scale))}if(!t){e.sx=e.sy=0,e.vk=1;return}let n=e.hero||e.focus,s=t.eyeZ-n.z;e.vk=t.portrait?1:Math.max(.8,Math.min(1,t.aspect/(16/9))),e.hx=n.x;let r=t.frame.u*s*t.tanH*t.aspect;e.sx=Math.max(-6,Math.min(6,r-n.x)),e.sy=t.portrait?e.liftP||0:e.lift||0}wpos(e,t){let n=e.vk||1,s=e.hx||0;return new ct(s+(t.x-s)*n+(e.sx||0),t.y*n+(e.sy||0),t.z)}get(e){if(!Op[e])return null;if(!this.sets[e]){let t=new Au(e,Ri[e].pal,this.low);t.nv=!!this.view,Op[e](t),bn&&!this.low&&t.group.traverse(n=>{n.isMesh&&!n.material.isMeshBasicMaterial&&(n.castShadow=!0,n.receiveShadow=!0)}),this.shift(t),t.pose({p:1,a:1});for(let n of t.idle)n(0,0);t.group.visible=!1,this.holder.add(t.group),this.sets[e]=t}return this.sets[e]}go(e,{instant:t=!1}={}){if(e=Math.max(0,Math.min(Ri.length-1,e|0)),this.tr&&this.finish(),e===this.k&&!t)return;let n=this.k,s=this.cur,r=this.get(e);if(this.k=e,t||!s&&!r){s&&s!==r&&s.hide(),this.cur=r,r&&(r.pose({p:1,a:1}),r.exit&&r.exit(0),r.tIn=this.now/1e3-1),this.fx.off(),this.tr=null;return}let o,a=0,l=0,c;s?r?e===n+1&&Ri[n].tr?([o,a,l]=Ri[n].tr,c={T1:1150,T2:1350,T3:1450,T4:1450,T5:1350}[o]):(o="T1",a=e>n?1:-1,l=0,c=800):(o="OUT",c=500):(o="IN",c=1700),r&&(r.tIn=this.now/1e3+c/2e3,r.exit&&r.exit(0)),this.tr={type:o,a1:a,a2:l,dur:c,t0:null,from:s,to:r,quick:c===800}}finish(){let e=this.tr;e&&(e.from&&e.from!==e.to&&e.from.hide(),e.to&&e.to.pose({p:1,a:1}),this.cur=e.to,this.fx.off(),this.tr=null,this.cam.pos.set(0,0,0),this.cam.look.set(0,0,0),this.cam.roll=0)}tick(e){this.now=e;let t=e/1e3,n=this.tr;if(n){n.t0==null&&(n.t0=e);let s=qt((e-n.t0)/n.dur);this.step(n,s),s>=1&&this.finish()}else this.k+1<Ri.length&&!this.sets[this.k+1]&&this.get(this.k+1);for(let s of n?[n.from,n.to]:[this.cur])if(s&&s.group.visible)for(let r of s.idle)r(t,Math.max(0,t-s.tIn))}step(e,t){let{from:n,to:s,type:r}=e,o=this.fx,a=this.cam,l=s?s.pal:Ri[0].pal;a.pos.set(0,0,0),a.look.set(0,0,0),a.roll=0;let c=-.62;if(r==="IN"){let u=qt((t*e.dur-600)/(e.dur-600));s.pose({p:u,a:Rt(u/.45)})}else if(r==="OUT")n.pose({p:1,a:1-Rt(t)});else if(r==="T1"||r==="T3"){let u=e.a1,h=e.a2,f=u?14.6:7.8,d=r==="T1"?Rp(t):Rt(Rt(t)),p=h?.35:0;n.pose({p:1,a:1-p*Rt(t*2),ox:-u*f*d,oy:-h*f*d}),s.pose({p:r==="T3"?.55+.45*Rt((t-.45)/.5):.6+.4*Rt((t-.4)/.5),a:1-p*(1-Rt(t*2-1)),ox:u*f*(1-d),oy:h*f*(1-d)});let x=_n(t);if(r==="T1"){o.speed(t,u,h,l,e.quick?.7:1);let m=e.quick?.5:1;a.pos.set(u*.7*x*m,h*.45*x*m,0),a.look.set(u*1.1*x*m,h*.8*x*m,0),a.roll=u*.07*Math.sin(rt*t)*m}else{o.speed(t,u,h,l,.35),a.pos.set(u*.55*x,h*.4*x,.25*x),a.look.set(u*.55*x,h*.4*x,0),a.roll=u*.03*Math.sin(rt*t);let m=Eo(this.wpos(n,n.focus),-.7),g=Eo(this.wpos(s,s.focusIn||s.focus),-.7);m.x+=-u*f*d,m.y+=-h*f*d,g.x+=u*f*(1-d),g.y+=h*f*(1-d);let y=Math.hypot(g.x-m.x,g.y-m.y),v=Math.atan2(g.y-m.y,g.x-m.x),_=Rt(t/.12)*(1-Rt((t-.86)/.14));o.dash.visible=_>.01,o.dash.material.color.set(l[0]),o.q.setFromAxisAngle(o.v.set(0,0,1),v);for(let E=0;E<o.nDash;E++){let R=(E+.5)/o.nDash;o.v.set(Ci(m.x,g.x,R),Ci(m.y,g.y,R)+Math.sin(R*Me)*(u?.9:0),-.7),o.s.set(y/o.nDash*.55,.09*_,1),o.mt.compose(o.v,o.q,o.s),o.dash.setMatrixAt(E,o.mt)}o.dash.instanceMatrix.needsUpdate=!0;let T=Rt(t);o.rider.visible=_>.01,o.rider.position.set(Ci(m.x,g.x,T),Ci(m.y,g.y,T)+Math.sin(T*Me)*(u?.9:0),-.66),o.rider.scale.setScalar(.3*_*(1+Math.sin(t*30)*.06)),o.riderA.material.color.set(l[2]),o.riderB.material.color.set(l[0])}}else if(r==="T2"){let u=n.focus,h=s.focusIn||s.focus,f=.5;if(t<f){let d=t/f,p=Eo(this.wpos(n,u),c);n.pose({p:1,a:1,s:1+.9*bu(d),fx:u.x,fy:u.y}),s.group.visible=!1,o.disc.visible=!0,o.disc.material.color.set(l[0]),o.disc.position.copy(p),o.disc.scale.setScalar(.001+13*bu(d)),o.iris[0].visible=o.iris[1].visible=!1}else{let d=(t-f)/(1-f),p=Eo(this.wpos(s,h),c);n.group.visible=!1,o.disc.visible=!1,s.pose({p:.35+.65*Rt(d*1.3),a:1,s:1.5-.5*Ao(d),fx:h.x,fy:h.y}),o.iris.forEach((x,m)=>{let g=qt(d*1.25-m*.2);x.visible=g<1,x.material.color.set(l[m?2:0]),x.position.copy(p),x.position.z=c-m*.02,x.scale.setScalar(.001+13*Ao(g))})}a.pos.set(0,0,-.9*_n(t)),a.roll=.03*Math.sin(rt*t)}else if(r==="T4"){let u=Ci(t,Rp(t),.4),h=Ci(-17,17,u),f=e.a1==="dusk"?[l[2],l[1],l[0]]:[l[0],l[2],l[1]],d=[23.6,20,21.8];o.wipe.forEach((m,g)=>{m.visible=!0,m.material.color.set(f[g]),m.scale.set(d[g],16,1),m.rotation.z=-.24,m.position.set(h,2,c-.04+(g===1?.03:g*.005))});let p=t<.5;n.pose({p:1,a:p?1:0}),s.pose({p:p?0:.3+.7*Rt((t-.5)/.4),a:p?0:1}),o.sun.visible=!0,o.sun.material.color.set(e.a1==="dusk"?l[0]:l[1]),o.sun.scale.setScalar(1.1);let x=e.a1==="dusk"?Ci(4.6,.9,Rt(t)):2.4+Math.cos(t*rt)*1.7;o.sun.position.set(h+(e.a1==="dusk"?2.6:-2.6),x,c),a.roll=-.025*_n(t)}else if(r==="T5"){let u=Eo(this.wpos(n,n.focus),c),h=.5,f=t<h;n.pose({p:f?1-.7*bu(t/h):0,a:f?1:0}),s.pose({p:f?0:.2+.8*Rt((t-h)/.4),a:f?0:1}),n.exit&&n.exit(t);let d=n.exit?.34:0,p=qt((t-d)/(h-d)),x=15*Ao(p),m=f?1:1-Rt((t-h)/.45);o.rays.visible=p>0&&m>.01,o.rays.position.copy(u),o.rays.rotation.z=t*1.2,o.rayM[0].color.set(l[0]),o.rayM[1].color.set(l[2]===l[0]?l[1]:l[2]),o.rays.children.forEach(T=>T.scale.set(Math.max(.001,m*x),Math.max(.001,x),1));let g=qt((t-d-.1)/(1-d-.1)),y=o.burst.geometry.attributes.position,v=o.burst.geometry.attributes.color;o.burst.visible=g>0&&g<1,o.burst.material.opacity=1-Rt((g-.6)/.4),o.burst.material.size=.22*(1-g*.5);let _=Ao(g);for(let T=0;T<o.nP;T++){let E=o.pSeed[T];y.setXYZ(T,u.x+E[0]*_*(.4+E[2]),u.y+E[1]*_*(.4+E[2])-g*g*1.5*E[2],c+.01),o.col.set(l[T%3]),v.setXYZ(T,o.col.r,o.col.g,o.col.b)}y.needsUpdate=!0,v.needsUpdate=!0,a.pos.set(0,0,.6*_n(t)),a.roll=.04*Math.sin(rt*t)*(1-t)}}colors(){let e=this.tr?this.tr.to:this.cur;return e&&e.wallHex?{wall:e.wallHex,floor:e.floorHex}:null}palette(e){let t=Ri[Math.max(0,Math.min(Ri.length-1,e|0))].pal;return{a:t[0],b:t[1],c:t[2]}}cameraOffset(e){let t=this.tr;if(!t||t.t0==null)return this.cam.pos.set(0,0,0),this.cam.look.set(0,0,0),this.cam.roll=0,this.cam;if(e!=null&&e!==this.now){let n=qt((e-t.t0)/t.dur),s=_n(n),r=t.a1,o=t.a2,a=t.quick?.5:1,l=this.cam;l.pos.set(0,0,0),l.look.set(0,0,0),l.roll=0,t.type==="T1"?(l.pos.set(r*.7*s*a,o*.45*s*a,0),l.look.set(r*1.1*s*a,o*.8*s*a,0),l.roll=r*.07*Math.sin(rt*n)*a):t.type==="T3"?(l.pos.set(r*.55*s,o*.4*s,.25*s),l.look.set(r*.55*s,o*.4*s,0),l.roll=r*.03*Math.sin(rt*n)):t.type==="T2"?(l.pos.set(0,0,-.9*s),l.roll=.03*Math.sin(rt*n)):t.type==="T4"?l.roll=-.025*s:t.type==="T5"&&(l.pos.set(0,0,.6*s),l.roll=.04*Math.sin(rt*n)*(1-n))}return this.cam}};async function Hp(){let i=document.permissionsPolicy||document.featurePolicy,e=window.top!==window;if(i&&i.allowsFeature&&!i.allowsFeature("xr-spatial-tracking"))return{mode:null,reason:e?"\u3053\u306E\u30DA\u30FC\u30B8\u306E\u67A0\uFF08claude.ai\uFF09\u304C\u7A7A\u9593\u8868\u793A\u3092\u8A31\u53EF\u3057\u3066\u3044\u307E\u305B\u3093":"\u3053\u306E\u30DA\u30FC\u30B8\u3067\u306F\u7A7A\u9593\u8868\u793A\u304C\u8A31\u53EF\u3055\u308C\u3066\u3044\u307E\u305B\u3093"};if(!navigator.xr)return{mode:null,reason:window.isSecureContext?"\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u306FWebXR\u306B\u5BFE\u5FDC\u3057\u3066\u3044\u307E\u305B\u3093":"https \u3067\u958B\u304B\u306A\u3044\u3068\u7A7A\u9593\u8868\u793A\u306F\u4F7F\u3048\u307E\u305B\u3093"};let t=!1;for(let n of["immersive-ar","immersive-vr"])try{if(await navigator.xr.isSessionSupported(n))return{mode:n,reason:""}}catch{t=!0}return{mode:null,reason:t&&e?"\u3053\u306E\u30DA\u30FC\u30B8\u306E\u67A0\uFF08claude.ai\uFF09\u304C\u7A7A\u9593\u8868\u793A\u3092\u6B62\u3081\u3066\u3044\u307E\u3059":"\u3053\u306E\u7AEF\u672B\u3067\u306F\u7A7A\u9593\u8868\u793A\u304C\u4F7F\u3048\u307E\u305B\u3093"}}window.XRKScreen={ScreenView:ql,Sets:Ql,xrSupport:Hp};})();
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

budoux/module/win-browser.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

budoux/module/dom.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

budoux/module/parser.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

budoux/module/html_processor.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

budoux/module/index.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
