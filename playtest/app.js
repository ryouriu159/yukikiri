var l0=Object.defineProperty;var wi=(s,t,e)=>()=>{if(e)throw e[0];try{return s&&(t=s(s=0)),t}catch(i){throw e=[i],i}};var Uu=(s,t)=>{for(var e in t)l0(s,e,{get:t[e],enumerable:!0})};function h0(s){if(Math.abs(s[0][0]+560)>.1)return s;let t=35,e=s[t],i=s[t+1],n=[-523,-2741],r=[-462,-2636],a=[e[0]-(i[0]-e[0])*12,e[1]-(i[1]-e[1])*12],o=[[...n,22]],l=(h,d)=>n[h]*(1-d)**3+3*r[h]*(1-d)**2*d+3*a[h]*(1-d)*d*d+e[h]*d*d*d,c=n,A=0;for(let h=1;h<=256;h++){let d=h/256,u=[l(0,d),l(1,d)],f=Math.hypot(c[0]-u[0],c[1]-u[1]);if(f+A>=8){let I=(8-A)/f;o.push([c[0]+(u[0]-c[0])*I,c[1]+(u[1]-c[1])*I,22+(e[2]-22)*d]),A-=8}A+=f,c=u}return A<3.5&&o.pop(),o.concat(s.slice(t))}function Pu(s,t){return t==="matter"&&(s.runs.glacier=h0(s.runs.glacier)),Object.keys(s.runs).map(e=>new IA(t,e,s))}function Ou(s,t,e){let i=n=>(n=Ce(n,0,1),n*n*(3-2*n));for(let n of s){let r=t-n.x,a=e-n.z;if(Math.abs(r)>18||Math.abs(a)>18)continue;let o=r*n.fx+a*n.fz,l=Math.abs(r*n.fz-a*n.fx);if(o>=-14&&o<5&&l<6.4)return 1.65*Ce((o+14)/14,0,1)**2*(1-i(o/5))*(1-i((l-4)/2.4))}return 0}var Vs,c0,Hi,Cn,xi,Ce,A0,IA,Go,zo,cn=wi(()=>{Vs={zao:{juhyo:["\u6A39\u6C37\u306E\u5927\u56DE\u5ECA",2,212,"\u5915\u6620\u3048\u306E\u96F2\u6D77","\u65E5\u6CA1\u306E\u5C3E\u6839\u304B\u3089\u96F2\u3092\u629C\u3051\u3001\u6E29\u6CC9\u8857\u3078\u3002"],zange:["\u5915\u51EA\u306E\u4E18",1,151,"\u831C\u306E\u6797\u9593","\u3086\u308B\u3044\u8D77\u4F0F\u3067\u9577\u3044\u30AB\u30FC\u30D6\u3092\u523B\u3080\u3002"],ridge:["\u98A8\u306E\u80CC",2,96,"\u897F\u306E\u7A1C\u7DDA","\u5C3E\u6839\u3092\u6E21\u308B\u98A8\u3068\u30B9\u30D4\u30FC\u30C9\u3092\u697D\u3057\u3080\u3002"],woods:["\u9727\u306E\u68EE",3,44,"\u9727\u6C37\u306E\u8C37","\u6025\u306A\u6797\u9593\u3092\u629C\u3051\u308B\u30B7\u30E7\u30FC\u30C8\u30B3\u30FC\u30B9\u3002"]},matter:{glacier:["\u767D\u9280\u306E\u6C37\u6CB3",2,327,"\u671D\u713C\u3051\u306E\u5CA9\u5CF0","\u671D\u306E\u5149\u3092\u8FFD\u3046\u3001\u6700\u9577\u306E\u30C0\u30A6\u30F3\u30D2\u30EB\u3002"],serac:["\u6C37\u306E\u5854",2,75,"\u9752\u3044\u6C37\u58C1","\u6C37\u5854\u306E\u9593\u3092\u7E2B\u3046\u3088\u3046\u306B\u30BF\u30FC\u30F3\u3002"],cliff:["\u5CA9\u58C1\u306E\u7E01",1,75,"\u5CA9\u68DA\u306E\u30C6\u30E9\u30B9","\u7DE9\u3084\u304B\u306A\u96EA\u68DA\u3092\u5927\u304D\u306A\u5F27\u3067\u3064\u306A\u3050\u3002"],moraine:["\u30E2\u30EC\u30FC\u30F3",2,83,"\u6C37\u6CB3\u306E\u51FA\u53E3","\u8C37\u306E\u6D41\u308C\u306B\u4E57\u308A\u3001\u30B4\u30FC\u30EB\u307E\u3067\u52A0\u901F\u3002"]},niseko:{ace:["\u6708\u5149\u306E\u30B2\u30EC\u30F3\u30C7",2,163,"\u6708\u4E0B\u306E\u7F8A\u8E44\u5C71","\u8857\u660E\u304B\u308A\u306B\u98DB\u3073\u8FBC\u3080\u30CA\u30A4\u30BF\u30FC\u3002"],woods:["\u767D\u6A3A\u306E\u5C0F\u5F84",2,102,"\u96EA\u706F\u308A\u306E\u68EE","\u9759\u304B\u306A\u6797\u9593\u306B\u4E8C\u672C\u306E\u7DDA\u3092\u6B8B\u3059\u3002"],steep:["\u661F\u964D\u308B\u6025\u659C\u9762",3,76,"\u661F\u306E\u5C55\u671B\u53F0","\u5207\u308A\u7ACB\u3064\u659C\u9762\u3067\u30A8\u30C3\u30B8\u3092\u52B9\u304B\u305B\u308B\u3002"],park:["\u706F\u308A\u306E\u30D1\u30FC\u30AF",2,48,"\u8857\u706F\u306E\u4E18","\u77ED\u3044\u8D77\u4F0F\u304C\u7D9A\u304F\u591C\u306E\u7DF4\u7FD2\u5834\u3002"]}},c0=["","\u521D\u7D1A","\u4E2D\u7D1A","\u4E0A\u7D1A"],Hi={free:{title:"\u81EA\u7531\u6ED1\u8D70",en:"FREE RIDE",brief:"\u6642\u9593\u3092\u5FD8\u308C\u3066\u6ED1\u308B\u3002\u7D76\u666F\u3092\u898B\u3064\u3051\u3001\u5C71\u306B\u81EA\u5206\u306E\u7DDA\u3092\u6B8B\u305D\u3046\u3002"},race:{title:"\u30BF\u30A4\u30E0\u30EC\u30FC\u30B9",en:"SLALOM",brief:"\u8D64\u3068\u9752\u306E\u65D7\u306E\u9593\u3092\u901A\u904E\u3002\u65D7\u9580\u3092\u9003\u3059\u3068 4 \u79D2\u52A0\u7B97\u3002"},air:{title:"\u30A8\u30A2\u30B9\u30BF\u30A4\u30EB",en:"AIR STYLE",brief:"\u9752\u3044\u8E0F\u5207\u304B\u3089\u30B8\u30E3\u30F3\u30D7\u3002\u7A7A\u4E2D\u3067\u6280\u3092\u51FA\u3057\u3001\u7740\u5730\u524D\u306B\u96E2\u305D\u3046\u3002"}},Cn=(s,t=1)=>{if(!Number.isFinite(s)||s<0)return"\u2014";let e=10**t,i=Math.round(s*e);return Math.floor(i/e/60)+":"+String(Math.floor(i/e)%60).padStart(2,"0")+"."+String(i%e).padStart(t,"0")},xi=["","\u9285","\u9280","\u91D1"],Ce=(s,t,e)=>Math.max(t,Math.min(e,s)),A0={"zao/juhyo":{g:{2076:-8},a:{306:-8,1870:-12,2072:-8}},"zao/zange":{g:{2020:8}},"zao/ridge":{a:{1466:16}},"matter/serac":{g:{1176:-8},a:{558:8},trim:2},"matter/cliff":{a:{104:16,760:-12}},"matter/moraine":{a:{558:12}},"niseko/ace":{c:{960:-8}},"niseko/woods":{g:{176:8}}},IA=class{constructor(t,e,i){this.id=e,this.mountain=t,this.key=t+"/"+e;let[n,r,a,o,l]=Vs[t][e];Object.assign(this,{name:n,level:r,par:a,spot:o,tip:l});let c=A0[this.key]||{},A=this.path=c.trim?i.runs[e].slice(0,-c.trim):i.runs[e],h=this.dist=[0];for(let u=1;u<A.length;u++)h.push(h[u-1]+Math.hypot(A[u][0]-A[u-1][0],A[u][1]-A[u-1][1]));this.length=h.at(-1),this.km=(this.length/1e3).toFixed(2),this.tag=c0[r]+"  /  "+this.km+" km",this.start=this.at(0),this.finish=this.at(this.length),this.scenic=this.at(this.length*(e==="juhyo"?.23:.43)),this.checks=[];for(let u=480;u<this.length-170;u+=480)this.checks.push(this.at(u+(c.c?.[u]||0)));this.gates=[];for(let u=76;u<this.length-60;u+=r===3?92:r===2?100:108){if(this.checks.some(v=>Math.abs(u-v.d)<28))continue;let f=this.gates.length,I=f%2===0?1:-1,p=this.at(u+(c.g?.[u]||0)),g=r===3?5.2:r===2?6.2:7.6,C=I*Math.min(p.width*.58,g*(.89+.13*r+.44*Math.sin(f*2.4+.65)));this.gates.push({...this.at(p.d,C),half:g,move:C,n:f})}this.jumps=[];for(let u=104;u<this.length-95;u+=202)this.checks.some(f=>Math.abs(u-f.d)<34)&&(u+=50),!(e==="woods"&&t==="zao"&&u<200)&&this.jumps.push(this.at(u+(c.a?.[u]||0)));let d={"matter/serac":8050,"matter/moraine":9800,"niseko/woods":10500,"niseko/steep":6550}[this.key];this.limits={race:[Math.round(a*1.55),Math.round(a*1.25),a],air:[1,2,3].map(u=>Math.round(Math.max(2,this.jumps.length)*[0,310,850,1280+Math.min(570,this.jumps.length*35)][u]/50)*50)},d&&(this.limits.air[2]=d)}at(t,e=0){let i=this.path,n=this.dist;t=Ce(t,0,this.length);let r=Ce(Math.floor(t/8),0,i.length-2);for(;r>0&&n[r]>t;)r--;for(;r<i.length-2&&n[r+1]<t;)r++;let a=i[r],o=i[r+1],l=n[r+1]-n[r]||1,c=(t-n[r])/l,A=(o[0]-a[0])/l,h=(o[1]-a[1])/l;return{d:t,i:r,x:a[0]+A*c*l-h*e,z:a[1]+h*c*l+A*e,fx:A,fz:h,width:a[2]+(o[2]-a[2])*c,yaw:Math.atan2(-A,-h)}}nearest(t,e,i){let n=this.path,r=this.dist,a=1/0,o=0,l=i==null?0:Math.max(0,i-12),c=i==null?n.length-1:Math.min(n.length-1,i+18);for(let h=l;h<c;h++){let d=n[h],u=n[h+1],f=u[0]-d[0],I=u[1]-d[1],p=Ce(((t-d[0])*f+(e-d[1])*I)/(f*f+I*I||1),0,1),g=(t-d[0]-f*p)**2+(e-d[1]-I*p)**2;g<a&&(a=g,o=r[h]+p*(r[h+1]-r[h]))}if(a>9025&&i!=null)return this.nearest(t,e);let A=this.at(o);return A.error=Math.sqrt(a),A.side=(e-A.z)*A.fx-(t-A.x)*A.fz,A}medal(t,e){return t==="free"?0:this.limits[t].filter(i=>t==="race"?e<=i:e>=i).length}};Go=(s,t)=>(t.z-s.z)*s.fx-(t.x-s.x)*s.fz,zo=(s,t)=>(t.x-s.x)*s.fx+(t.z-s.z)*s.fz});function d0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function p0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ka(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Af(){let s=ka("canvas");return s.style.display="block",s}function Th(...s){let t="THREE."+s.shift();Pr?Pr("log",t,...s):console.log(t,...s)}function hf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=hf(s);let t="THREE."+s.shift();if(Pr)Pr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function jt(...s){s=hf(s);let t="THREE."+s.shift();if(Pr)Pr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function _n(...s){let t=s.join(" ");t in $u||($u[t]=!0,$t(...s))}function uf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function oa(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vi[s&255]+vi[s>>8&255]+vi[s>>16&255]+vi[s>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[e&63|128]+vi[e>>8&255]+"-"+vi[e>>16&255]+vi[e>>24&255]+vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function g0(s,t){return(s%t+t)%t}function BA(s,t,e){return(1-e)*s+e*t}function Sc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function m0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function I0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Rh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}function x0(){let s={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Me&&(n.r=qn(n.r),n.g=qn(n.g),n.b=qn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Me&&(n.r=Nr(n.r),n.g=Nr(n.g),n.b=Nr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===je?Ur:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Jn]:{primaries:t,whitePoint:i,transfer:Ur,toXYZ:ed,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:Me,toXYZ:ed,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),s}function qn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Nr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function wA(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}function QA(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function GA(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Ws.fromArray(s,r);let o=n.x*Math.abs(Ws.x)+n.y*Math.abs(Ws.y)+n.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),A=i.dot(Ws);if(Math.max(-Math.max(l,c,A),Math.min(l,c,A))>o)return!1}return!0}function F0(s,t,e,i,n,r,a,o){let l;if(t.side===ai?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ws,o),l===null)return null;hl.copy(o),hl.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:s}}function ul(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,sl),s.getVertexAttribute("position",l,rl),s.getVertexAttribute("position",c,al);let A=F0(s,t,e,i,sl,rl,al,gd);if(A){let h=new P;Ha.getBarycoord(gd,sl,rl,al,h),n&&(s.getVertexAttribute("uv",o,ol),s.getVertexAttribute("uv",l,ll),s.getVertexAttribute("uv",c,cl),A.uv=new ht().addScaledVector(ol,h.x).addScaledVector(ll,h.y).addScaledVector(cl,h.z)),r&&(s.getVertexAttribute("uv1",o,ol),s.getVertexAttribute("uv1",l,ll),s.getVertexAttribute("uv1",c,cl),A.uv1=new ht().addScaledVector(ol,h.x).addScaledVector(ll,h.y).addScaledVector(cl,h.z)),a&&(s.getVertexAttribute("normal",o,dd),s.getVertexAttribute("normal",l,fd),s.getVertexAttribute("normal",c,pd),A.normal=new P().addScaledVector(dd,h.x).addScaledVector(fd,h.y).addScaledVector(pd,h.z),A.normal.dot(i.direction)>0&&A.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};Ha.getNormal(sl,rl,al,d.normal),A.face=d,A.barycoord=h}return A}function vd(s,t,e,i,n,r,a){let o=th.distanceSqToPoint(s);if(o<e){let l=new P;th.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Dh(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,A,h){let d=(a-r)/c-(o-r)/(c+A)+(o-a)/A,u=(o-a)/A-(l-a)/(A+h)+(l-o)/h;d*=A,u*=A,n(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}function _d(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function O0(s,t){let e=1-s;return e*e*t}function k0(s,t){return 2*(1-s)*s*t}function G0(s,t){return s*s*t}function Fa(s,t,e,i){return O0(s,t)+k0(s,e)+G0(s,i)}function z0(s,t){let e=1-s;return e*e*e*t}function H0(s,t){let e=1-s;return 3*e*e*s*t}function V0(s,t){return 3*(1-s)*s*s*t}function K0(s,t){return s*s*s*t}function Ua(s,t,e,i,n){return z0(s,t)+H0(s,e)+V0(s,i)+K0(s,n)}function Y0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=pf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Z0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let A=o,h=l;for(let d=e;d<n;d+=e){let u=s[d],f=s[d+1];u<o&&(o=u),f<l&&(l=f),u>A&&(A=u),f>h&&(h=f)}c=Math.max(A-o,h-l),c=c!==0?32767/c:0}return ao(r,a,e,o,l,c,0),a}function pf(s,t,e,i,n){let r;if(n===lm(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Bd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Bd(a/i|0,s[a],s[a+1],r);return r&&Kr(r,r.next)&&(lo(r),r=r.next),r}function js(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Kr(e,e.next)||Ye(e.prev,e,e.next)===0)){if(lo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ao(s,t,e,i,n,r,a){if(!s)return;!a&&r&&im(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?q0(s,i,n,r):W0(s)){t.push(l.i,s.i,c.i),lo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=J0(js(s),t),ao(s,t,e,i,n,r,2)):a===2&&X0(s,t,e,i,n,r):ao(js(s),t,e,i,n,r,1);break}}}function W0(s){let t=s.prev,e=s,i=s.next;if(Ye(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,A=Math.min(n,r,a),h=Math.min(o,l,c),d=Math.max(n,r,a),u=Math.max(o,l,c),f=i.next;for(;f!==t;){if(f.x>=A&&f.x<=d&&f.y>=h&&f.y<=u&&Na(n,o,r,l,a,c,f.x,f.y)&&Ye(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function q0(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Ye(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,A=n.y,h=r.y,d=a.y,u=Math.min(o,l,c),f=Math.min(A,h,d),I=Math.max(o,l,c),p=Math.max(A,h,d),g=eh(u,f,t,e,i),C=eh(I,p,t,e,i),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=g&&x&&x.z<=C;){if(v.x>=u&&v.x<=I&&v.y>=f&&v.y<=p&&v!==n&&v!==a&&Na(o,A,l,h,c,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=u&&x.x<=I&&x.y>=f&&x.y<=p&&x!==n&&x!==a&&Na(o,A,l,h,c,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=g;){if(v.x>=u&&v.x<=I&&v.y>=f&&v.y<=p&&v!==n&&v!==a&&Na(o,A,l,h,c,d,v.x,v.y)&&Ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=C;){if(x.x>=u&&x.x<=I&&x.y>=f&&x.y<=p&&x!==n&&x!==a&&Na(o,A,l,h,c,d,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function J0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Kr(i,n)&&mf(i,e,e.next,n)&&oo(i,n)&&oo(n,i)&&(t.push(i.i,e.i,n.i),lo(e),lo(e.next),e=s=n),e=e.next}while(e!==s);return js(e)}function X0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&rm(a,o)){let l=If(a,o);a=js(a,a.next),l=js(l,l.next),ao(a,t,e,i,n,r,0),ao(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function Z0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=pf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(sm(c))}n.sort(j0);for(let r=0;r<n.length;r++)e=$0(n[r],e);return e}function j0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function $0(s,t){let e=tm(s,t);if(!e)return t;let i=If(e,s);return js(i,i.next),js(e,e.next)}function tm(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Kr(s,e))return e;do{if(Kr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let h=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,A=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&gf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let h=Math.abs(n-e.y)/(i-e.x);oo(e,s)&&(h<A||h===A&&(e.x>a.x||e.x===a.x&&em(a,e)))&&(a=e,A=h)}e=e.next}while(e!==o);return a}function em(s,t){return Ye(s.prev,s,t.prev)<0&&Ye(t.next,s,s.next)<0}function im(s,t,e,i){let n=s;do n.z===0&&(n.z=eh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,nm(n)}function nm(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function eh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function sm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Na(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&gf(s,t,e,i,n,r,a,o)}function rm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!am(s,t)&&(oo(s,t)&&oo(t,s)&&om(s,t)&&(Ye(s.prev,s,t.prev)||Ye(s,t.prev,t))||Kr(s,t)&&Ye(s.prev,s,s.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Kr(s,t){return s.x===t.x&&s.y===t.y}function mf(s,t,e,i){let n=Il(Ye(s,t,e)),r=Il(Ye(s,t,i)),a=Il(Ye(e,i,s)),o=Il(Ye(e,i,t));return!!(n!==r&&a!==o||n===0&&ml(s,e,t)||r===0&&ml(s,i,t)||a===0&&ml(e,s,i)||o===0&&ml(e,t,i))}function ml(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Il(s){return s>0?1:s<0?-1:0}function am(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function oo(s,t){return Ye(s.prev,s,s.next)<0?Ye(s,t,s.next)>=0&&Ye(s,s.prev,t)>=0:Ye(s,t,s.prev)<0||Ye(s,s.next,t)<0}function om(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function If(s,t){let e=ih(s.i,s.x,s.y),i=ih(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Bd(s,t,e,i){let n=ih(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function lo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function ih(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function lm(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}function Sd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Md(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function Am(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function hm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}function ur(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(wd(n))n.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(wd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function _i(s){let t={};for(let e=0;e<s.length;e++){let i=ur(s[e]);for(let n in i)t[n]=i[n]}return t}function wd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function um(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Qh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}function Dr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function xl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Cf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function pm(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function gm(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Cf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=pm(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function bd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Td(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}function Rd(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Fh(s,t,e,i){let n=Bm(i);switch(e){case Bh:return s*t;case Ri:return s*t/n.components*n.byteLength;case cc:return s*t/n.components*n.byteLength;case di:return s*t*2/n.components*n.byteLength;case Ac:return s*t*2/n.components*n.byteLength;case ar:return s*t*3/n.components*n.byteLength;case Pe:return s*t*4/n.components*n.byteLength;case hc:return s*t*4/n.components*n.byteLength;case Rs:case rs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:case as:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:case or:return Math.max(s,16)*Math.max(t,8)/4;case jr:case Ds:return Math.max(s,8)*Math.max(t,8)/2;case $r:case lr:case ta:case ea:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cr:case Ar:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case os:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Qs:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ls:case Bc:case na:return Math.ceil(s/4)*Math.ceil(t/4)*16;case sa:case ra:return Math.ceil(s/4)*Math.ceil(t/4)*8;case hr:case aa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bm(s){switch(s){case Kt:case yh:return{byteLength:1,components:1};case ss:case _h:case Ke:return{byteLength:2,components:1};case oc:case lc:return{byteLength:2,components:4};case mn:case ac:case oi:return{byteLength:4,components:1};case Xr:case Zr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Ld,lh,Nd,po,Fd,Wr,ws,ai,be,ir,qr,go,ch,Ah,nr,sr,Ud,Pd,Od,rc,kd,bs,Gd,mo,hh,uh,zd,Hd,Vd,Kd,Yd,Wd,qd,Jd,Xd,Bl,Sl,Ml,Fr,wl,bl,Tl,Rl,dh,Zd,jd,bn,fh,ph,gh,mh,Ih,xh,Ch,vh,Tn,Ts,Io,xo,nn,bi,Dl,we,Jr,Eh,Re,$d,si,Kt,yh,_h,ss,ac,mn,oi,Ke,oc,lc,rr,Xr,Zr,Bh,ar,Pe,Sn,Rn,Ri,cc,di,Ac,hc,Rs,rs,Co,as,jr,uc,Ds,or,$r,lr,cr,ta,ea,Ar,ia,os,dc,fc,pc,Qs,gc,mc,Ic,xc,Cc,vc,Ec,yc,_c,Ls,Bc,na,sa,ra,hr,aa,Pa,Ql,yl,XA,ZA,jA,$A,tf,Sh,ef,je,hi,Jn,Ur,Me,_l,nf,sf,rf,af,Mh,of,lf,wh,bh,cf,Pi,le,en,Oa,f0,$u,Pr,df,Mn,vi,_A,Ll,ht,Xe,P,SA,td,se,MA,ed,id,Ie,vr,Nl,C0,Or,v0,bA,ui,Wt,Fl,Ti,Ga,kr,ge,Er,hn,E0,y0,Is,Wo,Ki,nd,sd,Wi,za,_0,rd,yr,zn,qo,ba,B0,S0,ad,od,ld,cd,M0,_r,TA,RA,DA,gn,Ue,w0,Gr,ff,un,Ks,qt,Ei,Xn,dn,Hn,LA,Vn,Br,Sr,Ad,NA,FA,UA,PA,OA,kA,Ha,wn,Kn,fn,Jo,Mr,wr,br,xs,Cs,Ys,Ta,Xo,Zo,Ws,b0,ii,jo,T0,Vt,Va,Ka,ee,R0,Ra,zA,Zn,D0,tn,HA,Tr,Yi,Da,En,$o,tl,Ee,VA,Q0,L0,pn,N0,Es,Yn,KA,el,il,Ya,qi,hd,qs,nl,ud,sl,rl,al,dd,fd,pd,ol,ll,cl,YA,Al,gd,hl,kt,sn,De,Rr,md,dl,Id,U0,Qa,La,jn,Js,P0,fl,$n,xd,Ul,Pl,Cd,th,pl,gl,Wa,ys,qa,zr,Ja,ts,es,Xa,Xs,is,Za,ja,$a,Ol,Ji,Hr,kl,Ed,yd,WA,qA,JA,Vr,to,Gl,eo,zl,io,no,so,Hl,Vl,ro,Zs,nh,Bn,co,cm,Ao,ns,ho,_s,uo,xf,dm,fm,Xt,Kl,Yl,Wl,Bs,ql,Jl,Xl,Zl,Xi,Ss,jl,$l,tc,fo,Ms,ec,sh,ic,vf,$s,Wn,rh,tr,Cl,vl,yn,er,vs,Dd,Qd,yi,nc,ni,Qr,Lr,Yr,sc,Lh,mm,Nh,Im,xm,Cm,vm,Em,ym,_m,El,ah,Ge,Sy,oh,Uh=wi(()=>{Ld=0,lh=1,Nd=2,po=1,Fd=2,Wr=3,ws=0,ai=1,be=2,ir=0,qr=1,go=2,ch=3,Ah=4,nr=5,sr=100,Ud=101,Pd=102,Od=103,rc=104,kd=200,bs=201,Gd=202,mo=203,hh=204,uh=205,zd=206,Hd=207,Vd=208,Kd=209,Yd=210,Wd=211,qd=212,Jd=213,Xd=214,Bl=0,Sl=1,Ml=2,Fr=3,wl=4,bl=5,Tl=6,Rl=7,dh=0,Zd=1,jd=2,bn=0,fh=1,ph=2,gh=3,mh=4,Ih=5,xh=6,Ch=7,vh=300,Tn=301,Ts=302,Io=303,xo=304,nn=1e3,bi=1001,Dl=1002,we=1003,Jr=1004,Eh=1005,Re=1006,$d=1007,si=1008,Kt=1009,yh=1010,_h=1011,ss=1012,ac=1013,mn=1014,oi=1015,Ke=1016,oc=1017,lc=1018,rr=1020,Xr=35902,Zr=35899,Bh=1021,ar=1022,Pe=1023,Sn=1026,Rn=1027,Ri=1028,cc=1029,di=1030,Ac=1031,hc=1033,Rs=33776,rs=33777,Co=33778,as=33779,jr=35840,uc=35841,Ds=35842,or=35843,$r=36196,lr=37492,cr=37496,ta=37488,ea=37489,Ar=37490,ia=37491,os=37808,dc=37809,fc=37810,pc=37811,Qs=37812,gc=37813,mc=37814,Ic=37815,xc=37816,Cc=37817,vc=37818,Ec=37819,yc=37820,_c=37821,Ls=36492,Bc=36494,na=36495,sa=36283,ra=36284,hr=36285,aa=36286,Pa=2300,Ql=2301,yl=2302,XA=2303,ZA=2400,jA=2401,$A=2402,tf=3200,Sh=0,ef=1,je="",hi="srgb",Jn="srgb-linear",Ur="linear",Me="srgb",_l=7680,nf=519,sf=512,rf=513,af=514,Mh=515,of=516,lf=517,wh=518,bh=519,cf=35044,Pi=35048,le="300 es",en=2e3,Oa=2001;f0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(f0.Float16Array=Float16Array);$u={},Pr=null;df={[Bl]:Bl,[Ml]:Tl,[wl]:wl,[Fr]:bl,[Sl]:Sl,[Tl]:Ml,[Rl]:Rl,[bl]:Fr},Mn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_A=Math.PI/180,Ll=180/Math.PI;ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],A=i[n+2],h=i[n+3],d=r[a+0],u=r[a+1],f=r[a+2],I=r[a+3];if(h!==I||l!==d||c!==u||A!==f){let p=l*d+c*u+A*f+h*I;p<0&&(d=-d,u=-u,f=-f,I=-I,p=-p);let g=1-o;if(p<.9995){let C=Math.acos(p),v=Math.sin(C);g=Math.sin(g*C)/v,o=Math.sin(o*C)/v,l=l*g+d*o,c=c*g+u*o,A=A*g+f*o,h=h*g+I*o}else{l=l*g+d*o,c=c*g+u*o,A=A*g+f*o,h=h*g+I*o;let C=1/Math.sqrt(l*l+c*c+A*A+h*h);l*=C,c*=C,A*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=A,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],A=i[n+3],h=r[a],d=r[a+1],u=r[a+2],f=r[a+3];return t[e]=o*f+A*h+l*u-c*d,t[e+1]=l*f+A*d+c*h-o*u,t[e+2]=c*f+A*u+o*d-l*h,t[e+3]=A*f-o*h-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),A=o(n/2),h=o(r/2),d=l(i/2),u=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*A*h+c*u*f,this._y=c*u*h-d*A*f,this._z=c*A*f+d*u*h,this._w=c*A*h-d*u*f;break;case"YXZ":this._x=d*A*h+c*u*f,this._y=c*u*h-d*A*f,this._z=c*A*f-d*u*h,this._w=c*A*h+d*u*f;break;case"ZXY":this._x=d*A*h-c*u*f,this._y=c*u*h+d*A*f,this._z=c*A*f+d*u*h,this._w=c*A*h-d*u*f;break;case"ZYX":this._x=d*A*h-c*u*f,this._y=c*u*h+d*A*f,this._z=c*A*f-d*u*h,this._w=c*A*h+d*u*f;break;case"YZX":this._x=d*A*h+c*u*f,this._y=c*u*h+d*A*f,this._z=c*A*f-d*u*h,this._w=c*A*h-d*u*f;break;case"XZY":this._x=d*A*h-c*u*f,this._y=c*u*h-d*A*f,this._z=c*A*f+d*u*h,this._w=c*A*h+d*u*f;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],A=e[6],h=e[10],d=i+o+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(A-l)*u,this._y=(r-c)*u,this._z=(a-n)*u}else if(i>o&&i>h){let u=2*Math.sqrt(1+i-o-h);this._w=(A-l)/u,this._x=.25*u,this._y=(n+a)/u,this._z=(r+c)/u}else if(o>h){let u=2*Math.sqrt(1+o-i-h);this._w=(r-c)/u,this._x=(n+a)/u,this._y=.25*u,this._z=(l+A)/u}else{let u=2*Math.sqrt(1+h-i-o);this._w=(a-n)/u,this._x=(r+c)/u,this._y=(l+A)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,A=e._w;return this._x=i*A+a*o+n*c-r*l,this._y=n*A+a*l+r*o-i*c,this._z=r*A+a*c+i*l-n*o,this._w=a*A-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),A=Math.sin(c);l=Math.sin(l*c)/A,e=Math.sin(e*c)/A,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(td.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),A=2*(o*e-r*n),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*A,this.y=i+l*A+o*c-r*h,this.z=n+l*h+r*A-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return SA.copy(this).projectOnVector(t),this.sub(SA)}reflect(t){return this.sub(SA.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},SA=new P,td=new Xe,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let A=this.elements;return A[0]=t,A[1]=n,A[2]=o,A[3]=e,A[4]=r,A[5]=l,A[6]=i,A[7]=a,A[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],A=i[4],h=i[7],d=i[2],u=i[5],f=i[8],I=n[0],p=n[3],g=n[6],C=n[1],v=n[4],x=n[7],_=n[2],y=n[5],m=n[8];return r[0]=a*I+o*C+l*_,r[3]=a*p+o*v+l*y,r[6]=a*g+o*x+l*m,r[1]=c*I+A*C+h*_,r[4]=c*p+A*v+h*y,r[7]=c*g+A*x+h*m,r[2]=d*I+u*C+f*_,r[5]=d*p+u*v+f*y,r[8]=d*g+u*x+f*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8];return e*a*A-e*o*c-i*r*A+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8],h=A*a-o*c,d=o*l-A*r,u=c*r-a*l,f=e*h+i*d+n*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let I=1/f;return t[0]=h*I,t[1]=(n*c-A*i)*I,t[2]=(o*i-n*a)*I,t[3]=d*I,t[4]=(A*e-n*l)*I,t[5]=(n*r-o*e)*I,t[6]=u*I,t[7]=(i*l-c*e)*I,t[8]=(a*e-i*r)*I,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return _n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(MA.makeScale(t,e)),this}rotate(t){return _n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(MA.makeRotation(-t)),this}translate(t,e){return _n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(MA.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},MA=new se,ed=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ie=x0();Nl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=ka("canvas")),vr.width=t.width,vr.height=t.height;let n=vr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ka("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=qn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(qn(e[i]/255)*255):e[i]=qn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},C0=0,Or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=oa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(wA(n[a].image)):r.push(wA(n[a]))}else r=wA(n);i.url=r}return e||(t.images[this.uuid]=i),i}};v0=0,bA=new P,ui=class s extends Mn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=bi,n=bi,r=Re,a=si,o=Pe,l=Kt,c=s.DEFAULT_ANISOTROPY,A=je){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=oa(),this.name="",this.source=new Or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=A,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bA).x}get height(){return this.source.getSize(bA).y}get depth(){return this.source.getSize(bA).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case bi:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case bi:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=vh;ui.DEFAULT_ANISOTROPY=1;Wt=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],A=l[4],h=l[8],d=l[1],u=l[5],f=l[9],I=l[2],p=l[6],g=l[10];if(Math.abs(A-d)<.01&&Math.abs(h-I)<.01&&Math.abs(f-p)<.01){if(Math.abs(A+d)<.1&&Math.abs(h+I)<.1&&Math.abs(f+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(u+1)/2,_=(g+1)/2,y=(A+d)/4,m=(h+I)/4,E=(f+p)/4;return v>x&&v>_?v<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(v),n=y/i,r=m/i):x>_?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=y/n,r=E/n):_<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(_),i=m/r,n=E/r),this.set(i,n,r,e),this}let C=Math.sqrt((p-f)*(p-f)+(h-I)*(h-I)+(d-A)*(d-A));return Math.abs(C)<.001&&(C=1),this.x=(p-f)/C,this.y=(h-I)/C,this.z=(d-A)/C,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fl=class extends Mn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Wt(0,0,t,e),this.scissorTest=!1,this.viewport=new Wt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ui({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Or(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends Fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ga=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=we,this.minFilter=we,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},kr=class extends ui{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=we,this.minFilter=we,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ge=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,A,h,d,u,f,I,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,A,h,d,u,f,I,p)}set(t,e,i,n,r,a,o,l,c,A,h,d,u,f,I,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=A,g[10]=h,g[14]=d,g[3]=u,g[7]=f,g[11]=I,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),A=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=a*A,u=a*h,f=o*A,I=o*h;e[0]=l*A,e[4]=-l*h,e[8]=c,e[1]=u+f*c,e[5]=d-I*c,e[9]=-o*l,e[2]=I-d*c,e[6]=f+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*A,u=l*h,f=c*A,I=c*h;e[0]=d+I*o,e[4]=f*o-u,e[8]=a*c,e[1]=a*h,e[5]=a*A,e[9]=-o,e[2]=u*o-f,e[6]=I+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*A,u=l*h,f=c*A,I=c*h;e[0]=d-I*o,e[4]=-a*h,e[8]=f+u*o,e[1]=u+f*o,e[5]=a*A,e[9]=I-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*A,u=a*h,f=o*A,I=o*h;e[0]=l*A,e[4]=f*c-u,e[8]=d*c+I,e[1]=l*h,e[5]=I*c+d,e[9]=u*c-f,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,f=o*l,I=o*c;e[0]=l*A,e[4]=I-d*h,e[8]=f*h+u,e[1]=h,e[5]=a*A,e[9]=-o*A,e[2]=-c*A,e[6]=u*h+f,e[10]=d-I*h}else if(t.order==="XZY"){let d=a*l,u=a*c,f=o*l,I=o*c;e[0]=l*A,e[4]=-h,e[8]=c*A,e[1]=d*h+I,e[5]=a*A,e[9]=u*h-f,e[2]=f*h-u,e[6]=o*A,e[10]=I*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,y0)}lookAt(t,e,i){let n=this.elements;return Ki.subVectors(t,e),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Is.crossVectors(i,Ki),Is.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Is.crossVectors(i,Ki)),Is.normalize(),Wo.crossVectors(Ki,Is),n[0]=Is.x,n[4]=Wo.x,n[8]=Ki.x,n[1]=Is.y,n[5]=Wo.y,n[9]=Ki.y,n[2]=Is.z,n[6]=Wo.z,n[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],A=i[1],h=i[5],d=i[9],u=i[13],f=i[2],I=i[6],p=i[10],g=i[14],C=i[3],v=i[7],x=i[11],_=i[15],y=n[0],m=n[4],E=n[8],B=n[12],S=n[1],b=n[5],Q=n[9],T=n[13],R=n[2],L=n[6],F=n[10],N=n[14],H=n[3],z=n[7],V=n[11],Z=n[15];return r[0]=a*y+o*S+l*R+c*H,r[4]=a*m+o*b+l*L+c*z,r[8]=a*E+o*Q+l*F+c*V,r[12]=a*B+o*T+l*N+c*Z,r[1]=A*y+h*S+d*R+u*H,r[5]=A*m+h*b+d*L+u*z,r[9]=A*E+h*Q+d*F+u*V,r[13]=A*B+h*T+d*N+u*Z,r[2]=f*y+I*S+p*R+g*H,r[6]=f*m+I*b+p*L+g*z,r[10]=f*E+I*Q+p*F+g*V,r[14]=f*B+I*T+p*N+g*Z,r[3]=C*y+v*S+x*R+_*H,r[7]=C*m+v*b+x*L+_*z,r[11]=C*E+v*Q+x*F+_*V,r[15]=C*B+v*T+x*N+_*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],A=t[2],h=t[6],d=t[10],u=t[14],f=t[3],I=t[7],p=t[11],g=t[15],C=l*u-c*d,v=o*u-c*h,x=o*d-l*h,_=a*u-c*A,y=a*d-l*A,m=a*h-o*A;return e*(I*C-p*v+g*x)-i*(f*C-p*_+g*y)+n*(f*v-I*_+g*m)-r*(f*x-I*y+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],A=t[10];return e*(a*A-o*c)-i*(r*A-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],A=t[8],h=t[9],d=t[10],u=t[11],f=t[12],I=t[13],p=t[14],g=t[15],C=e*o-i*a,v=e*l-n*a,x=e*c-r*a,_=i*l-n*o,y=i*c-r*o,m=n*c-r*l,E=A*I-h*f,B=A*p-d*f,S=A*g-u*f,b=h*p-d*I,Q=h*g-u*I,T=d*g-u*p,R=C*T-v*Q+x*b+_*S-y*B+m*E;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=(o*T-l*Q+c*b)*L,t[1]=(n*Q-i*T-r*b)*L,t[2]=(I*m-p*y+g*_)*L,t[3]=(d*y-h*m-u*_)*L,t[4]=(l*S-a*T-c*B)*L,t[5]=(e*T-n*S+r*B)*L,t[6]=(p*x-f*m-g*v)*L,t[7]=(A*m-d*x+u*v)*L,t[8]=(a*Q-o*S+c*E)*L,t[9]=(i*S-e*Q-r*E)*L,t[10]=(f*y-I*x+g*C)*L,t[11]=(h*x-A*y-u*C)*L,t[12]=(o*B-a*b-l*E)*L,t[13]=(e*b-i*B+n*E)*L,t[14]=(I*v-f*_-p*C)*L,t[15]=(A*_-h*v+d*C)*L,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,A=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,A*o+i,A*l-n*a,0,c*l-n*o,A*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,A=a+a,h=o+o,d=r*c,u=r*A,f=r*h,I=a*A,p=a*h,g=o*h,C=l*c,v=l*A,x=l*h,_=i.x,y=i.y,m=i.z;return n[0]=(1-(I+g))*_,n[1]=(u+x)*_,n[2]=(f-v)*_,n[3]=0,n[4]=(u-x)*y,n[5]=(1-(d+g))*y,n[6]=(p+C)*y,n[7]=0,n[8]=(f+v)*m,n[9]=(p-C)*m,n[10]=(1-(d+I))*m,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Er.set(n[0],n[1],n[2]).length(),o=Er.set(n[4],n[5],n[6]).length(),l=Er.set(n[8],n[9],n[10]).length();r<0&&(a=-a),hn.copy(this);let c=1/a,A=1/o,h=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=A,hn.elements[5]*=A,hn.elements[6]*=A,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,e.setFromRotationMatrix(hn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=en,l=!1){let c=this.elements,A=2*r/(e-t),h=2*r/(i-n),d=(e+t)/(e-t),u=(i+n)/(i-n),f,I;if(l)f=r/(a-r),I=a*r/(a-r);else if(o===en)f=-(a+r)/(a-r),I=-2*a*r/(a-r);else if(o===Oa)f=-a/(a-r),I=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=I,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=en,l=!1){let c=this.elements,A=2/(e-t),h=2/(i-n),d=-(e+t)/(e-t),u=-(i+n)/(i-n),f,I;if(l)f=1/(a-r),I=a/(a-r);else if(o===en)f=-2/(a-r),I=-(a+r)/(a-r);else if(o===Oa)f=-1/(a-r),I=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=A,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=I,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Er=new P,hn=new ge,E0=new P(0,0,0),y0=new P(1,1,1),Is=new P,Wo=new P,Ki=new P,nd=new ge,sd=new Xe,Wi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],A=n[9],h=n[2],d=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-A,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(A,-1,1)),Math.abs(A)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-A,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-A,u),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return nd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(nd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sd.setFromEuler(this),this.setFromQuaternion(sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";za=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_0=0,rd=new P,yr=new Xe,zn=new ge,qo=new P,ba=new P,B0=new P,S0=new Xe,ad=new P(1,0,0),od=new P(0,1,0),ld=new P(0,0,1),cd={type:"added"},M0={type:"removed"},_r={type:"childadded",child:null},TA={type:"childremoved",child:null},RA=!0,DA=!0,gn=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new Wi,i=new Xe,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new se}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=RA,this.matrixWorldAutoUpdate=DA,this.matrixWorldNeedsUpdate=!1,this.layers=new za,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(ad,t)}rotateY(t){return this.rotateOnAxis(od,t)}rotateZ(t){return this.rotateOnAxis(ld,t)}translateOnAxis(t,e){return rd.copy(t).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ad,t)}translateY(t){return this.translateOnAxis(od,t)}translateZ(t){return this.translateOnAxis(ld,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?qo.copy(t):qo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(ba,qo,this.up):zn.lookAt(qo,ba,this.up),this.quaternion.setFromRotationMatrix(zn),n&&(zn.extractRotation(n.matrixWorld),yr.setFromRotationMatrix(zn),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cd),_r.child=t,this.dispatchEvent(_r),_r.child=null):jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M0),TA.child=t,this.dispatchEvent(TA),TA.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cd),_r.child=t,this.dispatchEvent(_r),_r.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,t,B0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ba,S0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,A=l.length;c<A;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),A=a(t.images),h=a(t.shapes),d=a(t.skeletons),u=a(t.animations),f=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),A.length>0&&(i.images=A),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let c in o){let A=o[c];delete A.metadata,l.push(A)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),RA}static set DEFAULT_MATRIX_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),RA=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),DA}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){_n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),DA=t}};gn.DEFAULT_UP=new P(0,1,0);Ue=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},Gr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let I of t.hand.values()){let p=e.getJointPose(I,i),g=this._getHandJoint(c,I);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let A=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=A.position.distanceTo(h.position),u=.02,f=.005;c.inputState.pinching&&d>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Ks={h:0,s:0,l:0};qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Ie.workingColorSpace){if(t=g0(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=QA(a,r,t+1/3),this.g=QA(a,r,t),this.b=QA(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,n),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Ie.workingToColorSpace(Ei.copy(this),t),Math.round(xe(Ei.r*255,0,255))*65536+Math.round(xe(Ei.g*255,0,255))*256+Math.round(xe(Ei.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(Ei.copy(this),e);let i=Ei.r,n=Ei.g,r=Ei.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,A=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=A<=.5?h/(a+o):h/(2-a-o),a){case i:l=(n-r)/h+(n<r?6:0);break;case n:l=(r-i)/h+2;break;case r:l=(i-n)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=A,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(Ei.copy(this),e),t.r=Ei.r,t.g=Ei.g,t.b=Ei.b,t}getStyle(t=hi){Ie.workingToColorSpace(Ei.copy(this),t);let e=Ei.r,i=Ei.g,n=Ei.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Ks),un.s===0&&(un.h=Ks.h),Ks.s===0&&(Ks.h=un.h);let i=BA(un.h,Ks.h,e),n=BA(un.s,Ks.s,e),r=BA(un.l,Ks.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ei=new qt;qt.NAMES=ff;Xn=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},dn=new P,Hn=new P,LA=new P,Vn=new P,Br=new P,Sr=new P,Ad=new P,NA=new P,FA=new P,UA=new P,PA=new Wt,OA=new Wt,kA=new Wt,Ha=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),dn.subVectors(t,e),n.cross(dn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){dn.subVectors(n,e),Hn.subVectors(i,e),LA.subVectors(t,e);let a=dn.dot(dn),o=dn.dot(Hn),l=dn.dot(LA),c=Hn.dot(Hn),A=Hn.dot(LA),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,u=(c*l-o*A)*d,f=(a*A-o*l)*d;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return PA.setScalar(0),OA.setScalar(0),kA.setScalar(0),PA.fromBufferAttribute(t,e),OA.fromBufferAttribute(t,i),kA.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(PA,r.x),a.addScaledVector(OA,r.y),a.addScaledVector(kA,r.z),a}static isFrontFacing(t,e,i,n){return dn.subVectors(i,e),Hn.subVectors(t,e),dn.cross(Hn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return dn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),dn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Br.subVectors(n,i),Sr.subVectors(r,i),NA.subVectors(t,i);let l=Br.dot(NA),c=Sr.dot(NA);if(l<=0&&c<=0)return e.copy(i);FA.subVectors(t,n);let A=Br.dot(FA),h=Sr.dot(FA);if(A>=0&&h<=A)return e.copy(n);let d=l*h-A*c;if(d<=0&&l>=0&&A<=0&&l-A>0)return a=l/(l-A),e.copy(i).addScaledVector(Br,a);UA.subVectors(t,r);let u=Br.dot(UA),f=Sr.dot(UA);if(f>=0&&u<=f)return e.copy(r);let I=u*c-l*f;if(I<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(i).addScaledVector(Sr,o);let p=A*f-u*h;if(p<=0&&h-A>=0&&u-f>=0)return Ad.subVectors(r,n),o=(h-A)/(h-A+(u-f)),e.copy(n).addScaledVector(Ad,o);let g=1/(p+I+d);return a=I*g,o=d*g,e.copy(i).addScaledVector(Br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ta),Xo.subVectors(this.max,Ta),Mr.subVectors(t.a,Ta),wr.subVectors(t.b,Ta),br.subVectors(t.c,Ta),!GA(b0,Mr,wr,br,Xo)))return!1;xs.subVectors(wr,Mr),Cs.subVectors(br,wr),Ys.subVectors(Mr,br);let e=[0,-xs.z,xs.y,0,-Cs.z,Cs.y,0,-Ys.z,Ys.y,xs.z,0,-xs.x,Cs.z,0,-Cs.x,Ys.z,0,-Ys.x,-xs.y,xs.x,0,-Cs.y,Cs.x,0,-Ys.y,Ys.x,0];return GA(e,Mr,wr,br,Xo)?(Zo.crossVectors(xs,Cs),e=[Zo.x,Zo.y,Zo.z],GA(e,Mr,wr,br,Xo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Kn=[new P,new P,new P,new P,new P,new P,new P,new P],fn=new P,Jo=new wn,Mr=new P,wr=new P,br=new P,xs=new P,Cs=new P,Ys=new P,Ta=new P,Xo=new P,Zo=new P,Ws=new P,b0=[1,0,0,0,1,0,0,0,1];ii=new P,jo=new ht,T0=0,Vt=class extends Mn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=cf,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Rh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix3(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):m0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):I0(t,this.array)}},Va=class extends Vt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Ka=class extends Vt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},ee=class extends Vt{constructor(t,e,i){super(new Float32Array(t),e,i)}},R0=new wn,Ra=new P,zA=new P,Zn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):R0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ra,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zA.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(zA)),this.expandByPoint(Ra.copy(t.center).sub(zA))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},D0=0,tn=new ge,HA=new gn,Tr=new P,Yi=new wn,Da=new wn,En=new P,$o=new P,tl=new P,Ee=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d0(t)?Ka:Va)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return HA.lookAt(t),HA.updateMatrix(),this.applyMatrix4(HA.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Yi.setFromBufferAttribute(r),this.morphTargetsRelative?($o.addVectors(this.boundingBox.min,Yi.min),tl.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint($o),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Da.setFromBufferAttribute(o),this.morphTargetsRelative?($o.addVectors(Yi.min,Da.min),tl.addVectors(Yi.max,Da.max),Yi.expandByPoint($o),Yi.expandByPoint(tl)):(Yi.expandByPoint(Da.min),Yi.expandByPoint(Da.max))}Yi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,A=o.count;c<A;c++)En.fromBufferAttribute(o,c),l&&(Tr.fromBufferAttribute(t,c),En.add(Tr)),n=Math.max(n,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new P,l[B]=new P;let A=new P,h=new P,d=new P,u=new ht,f=new ht,I=new ht,p=new P,g=new P;function C(B,S,b){c[B]=c[S]=c[b]=1,A.fromBufferAttribute(i,B),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,b),u.fromBufferAttribute(r,B),f.fromBufferAttribute(r,S),I.fromBufferAttribute(r,b),h.sub(A),d.sub(A),f.sub(u),I.sub(u);let Q=1/(f.x*I.y-I.x*f.y);isFinite(Q)&&(p.copy(h).multiplyScalar(I.y).addScaledVector(d,-f.y).multiplyScalar(Q),g.copy(d).multiplyScalar(f.x).addScaledVector(h,-I.x).multiplyScalar(Q),o[B].add(p),o[S].add(p),o[b].add(p),l[B].add(g),l[S].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let B=0,S=v.length;B<S;++B){let b=v[B],Q=b.start,T=b.count;for(let R=Q,L=Math.min(t.count,Q+T);R<L;R+=3)C(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let x=new P,_=new P,y=new P,m=new P;function E(B){y.fromBufferAttribute(n,B),m.copy(y);let S=o[B];x.copy(S),x.sub(y.multiplyScalar(y.dot(S))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),_.crossVectors(m,S);let Q=_.dot(l[B])<0?-1:1;a.setXYZW(B,x.x,x.y,x.z,Q)}for(let B=0,S=i.count;B<S;++B)c[B]&&E(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Vt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,a=new P,o=new P,l=new P,c=new P,A=new P,h=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){let f=t.getX(d+0),I=t.getX(d+1),p=t.getX(d+2);n.fromBufferAttribute(e,f),r.fromBufferAttribute(e,I),a.fromBufferAttribute(e,p),A.subVectors(a,r),h.subVectors(n,r),A.cross(h),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,I),c.fromBufferAttribute(i,p),o.add(A),l.add(A),c.add(A),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(I,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),A.subVectors(a,r),h.subVectors(n,r),A.cross(h),i.setXYZ(d+0,A.x,A.y,A.z),i.setXYZ(d+1,A.x,A.y,A.z),i.setXYZ(d+2,A.x,A.y,A.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){let c=o.array,A=o.itemSize,h=o.normalized,d=new c.constructor(l.length*A),u=0,f=0;for(let I=0,p=l.length;I<p;I++){o.isInterleavedBufferAttribute?u=l[I]*o.data.stride+o.offset:u=l[I]*A;for(let g=0;g<A;g++)d[f++]=c[u++]}return new Vt(d,A,h)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let A=0,h=c.length;A<h;A++){let d=c[A],u=t(d,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],A=[];for(let h=0,d=c.length;h<d;h++){let u=c[h];A.push(u.toJSON(t.data))}A.length>0&&(n[l]=A,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let A=n[c];this.setAttribute(c,A.clone(e))}let r=t.morphAttributes;for(let c in r){let A=[],h=r[c];for(let d=0,u=h.length;d<u;d++)A.push(h[d].clone(e));this.morphAttributes[c]=A}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,A=a.length;c<A;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},VA=new P,Q0=new P,L0=new se,pn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=VA.subVectors(i,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(VA),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||L0.getNormalMatrix(t),n=this.coplanarPoint(VA).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},N0=0,Es=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=qr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hh,this.blendDst=uh,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new pn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ht().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yn=new P,KA=new P,el=new P,il=new P,Ya=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){KA.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),il.copy(this.origin).sub(KA);let r=t.distanceTo(e)*.5,a=-this.direction.dot(el),o=il.dot(this.direction),l=-il.dot(el),c=il.lengthSq(),A=Math.abs(1-a*a),h,d,u,f;if(A>0)if(h=a*l-o,d=a*o-l,f=r*A,h>=0)if(d>=-f)if(d<=f){let I=1/A;h*=I,d*=I,u=h*(h+a*d+2*o)+d*(a*h+d+2*l)+c}else d=r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;else d<=-f?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c):d<=f?(h=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-l),r),u=-h*h+d*(d+2*l)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),u=-h*h+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(KA).addScaledVector(el,d),u}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),n=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,A=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),A>=0?(r=(t.min.y-d.y)*A,a=(t.max.y-d.y)*A):(r=(t.max.y-d.y)*A,a=(t.min.y-d.y)*A),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,A=o.z,h=t.x-a.x,d=t.y-a.y,u=t.z-a.z,f=e.x-a.x,I=e.y-a.y,p=e.z-a.z,g=i.x-a.x,C=i.y-a.y,v=i.z-a.z,x=Math.abs(l),_=Math.abs(c),y=Math.abs(A),m,E,B,S,b,Q,T,R,L,F,N,H;if(x>=_&&x>=y?(B=l,Q=h,L=f,H=g,l>=0?(m=c,E=A,S=d,b=u,T=I,R=p,F=C,N=v):(m=A,E=c,S=u,b=d,T=p,R=I,F=v,N=C)):_>=y?(B=c,Q=d,L=I,H=C,c>=0?(m=A,E=l,S=u,b=h,T=p,R=f,F=v,N=g):(m=l,E=A,S=h,b=u,T=f,R=p,F=g,N=v)):(B=A,Q=u,L=p,H=v,A>=0?(m=l,E=c,S=h,b=d,T=f,R=I,F=g,N=C):(m=c,E=l,S=d,b=h,T=I,R=f,F=C,N=g)),B===0)return null;let z=m/B,V=E/B,Z=1/B,st=S-z*Q,_t=b-V*Q,J=T-z*L,$=R-V*L,rt=F-z*H,ut=N-V*H,at=rt*$-ut*J,wt=st*ut-_t*rt,ce=J*_t-$*st;if(n){if(at<0||wt<0||ce<0)return null}else if((at<0||wt<0||ce<0)&&(at>0||wt>0||ce>0))return null;let Dt=at+wt+ce;if(Dt===0)return null;let Yt=Z*(at*Q+wt*L+ce*H);return(Dt>0?Yt<0:Yt>0)?null:this.at(Yt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qi=class extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hd=new ge,qs=new Ya,nl=new Zn,ud=new P,sl=new P,rl=new P,al=new P,dd=new P,fd=new P,pd=new P,ol=new ht,ll=new ht,cl=new ht,YA=new Wt,Al=new Wt,gd=new P,hl=new P,kt=class extends gn{constructor(t=new Ee,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Al.setScalar(0);for(let c=0,A=a.length;c<A;c++){let h=l[c];h!==0&&(YA.fromBufferAttribute(a[c],e),o?Al.addScaledVector(YA,h):Al.addScaledVector(YA.sub(i),h))}i.add(Al)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nl.copy(i.boundingSphere),nl.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(nl.containsPoint(qs.origin)===!1&&(qs.intersectSphere(nl,ud)===null||qs.origin.distanceToSquared(ud)>(t.far-t.near)**2))&&(hd.copy(r).invert(),qs.copy(t.ray).applyMatrix4(hd),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,A=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,I=d.length;f<I;f++){let p=d[f],g=a[p.materialIndex],C=Math.max(p.start,u.start),v=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let x=C,_=v;x<_;x+=3){let y=o.getX(x),m=o.getX(x+1),E=o.getX(x+2);n=ul(this,g,t,i,c,A,h,y,m,E),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,u.start),I=Math.min(o.count,u.start+u.count);for(let p=f,g=I;p<g;p+=3){let C=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);n=ul(this,a,t,i,c,A,h,C,v,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,I=d.length;f<I;f++){let p=d[f],g=a[p.materialIndex],C=Math.max(p.start,u.start),v=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let x=C,_=v;x<_;x+=3){let y=x,m=x+1,E=x+2;n=ul(this,g,t,i,c,A,h,y,m,E),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let f=Math.max(0,u.start),I=Math.min(l.count,u.start+u.count);for(let p=f,g=I;p<g;p+=3){let C=p,v=p+1,x=p+2;n=ul(this,a,t,i,c,A,h,C,v,x),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};sn=class extends ui{constructor(t=null,e=1,i=1,n,r,a,o,l,c=we,A=we,h,d){super(null,a,o,l,c,A,n,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},De=class extends Vt{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rr=new ge,md=new ge,dl=[],Id=new wn,U0=new ge,Qa=new kt,La=new Zn,jn=class extends kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new De(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,U0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),Id.copy(t.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Rr),La.copy(t.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(La)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),La.copy(this.boundingSphere),La.applyMatrix4(i),t.ray.intersectsSphere(La)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Rr),md.multiplyMatrices(i,Rr),Qa.matrixWorld=md,Qa.raycast(t,dl);for(let a=0,o=dl.length;a<o;a++){let l=dl[a];l.instanceId=r,l.object=this,e.push(l)}dl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new De(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new sn(new Float32Array(n*this.count),n,this.count,Ri,oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Zn,P0=new ht(.5,.5),fl=new P,$n=class{constructor(t=new pn,e=new pn,i=new pn,n=new pn,r=new pn,a=new pn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=en,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],A=r[4],h=r[5],d=r[6],u=r[7],f=r[8],I=r[9],p=r[10],g=r[11],C=r[12],v=r[13],x=r[14],_=r[15];if(n[0].setComponents(c-a,u-A,g-f,_-C).normalize(),n[1].setComponents(c+a,u+A,g+f,_+C).normalize(),n[2].setComponents(c+o,u+h,g+I,_+v).normalize(),n[3].setComponents(c-o,u-h,g-I,_-v).normalize(),i)n[4].setComponents(l,d,p,x).normalize(),n[5].setComponents(c-l,u-d,g-p,_-x).normalize();else if(n[4].setComponents(c-l,u-d,g-p,_-x).normalize(),e===en)n[5].setComponents(c+l,u+d,g+p,_+x).normalize();else if(e===Oa)n[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=P0.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(fl.x=n.normal.x>0?t.max.x:t.min.x,fl.y=n.normal.y>0?t.max.y:t.min.y,fl.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(fl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xd=new ge,Ul=class s{constructor(){this.coordinateSystem=en,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];xd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new $n),i[n].setFromProjectionMatrix(xd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new $n),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}},Pl=class extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cd=new ge,th=new Ya,pl=new Zn,gl=new P,Wa=class extends gn{constructor(t=new Ee,e=new Pl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(n),pl.radius+=r,t.ray.intersectsSphere(pl)===!1)return;Cd.copy(n).invert(),th.copy(t.ray).applyMatrix4(Cd);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let f=d,I=u;f<I;f++){let p=c.getX(f);gl.fromBufferAttribute(h,p),vd(gl,p,l,n,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let f=d,I=u;f<I;f++)gl.fromBufferAttribute(h,f),vd(gl,f,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ys=class extends ui{constructor(t=[],e,i,n,r,a,o,l,c,A,h,d){super(null,a,o,l,c,A,n,r,h,d),this.isCompressedTexture=!0,this.image={width:e,height:i},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},qa=class extends ys{constructor(t,e,i,n,r,a){super(t,e,i,r,a),this.isCompressedArrayTexture=!0,this.image.depth=n,this.wrapR=bi,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},zr=class extends ys{constructor(t,e,i){super(void 0,t[0].width,t[0].height,e,i,Tn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},Ja=class extends ui{constructor(t=[],e=Tn,i,n,r,a,o,l,c,A){super(t,e,i,n,r,a,o,l,c,A),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends ui{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},es=class extends ui{constructor(t,e,i=mn,n,r,a,o=we,l=we,c,A=Sn,h=1){if(A!==Sn&&A!==Rn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,n,r,a,o,l,A,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xa=class extends es{constructor(t,e=mn,i=Tn,n,r,a=we,o=we,l,c=Sn){let A={width:t,height:t,depth:1},h=[A,A,A,A,A,A];super(t,t,e,i,n,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xs=class extends ui{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},is=class s extends Ee{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],A=[],h=[],d=0,u=0;f("z","y","x",-1,-1,i,e,t,a,r,0),f("z","y","x",1,-1,i,e,-t,a,r,1),f("x","z","y",1,1,t,i,e,n,a,2),f("x","z","y",1,-1,t,i,-e,n,a,3),f("x","y","z",1,-1,t,e,i,n,r,4),f("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(A,3)),this.setAttribute("uv",new ee(h,2));function f(I,p,g,C,v,x,_,y,m,E,B){let S=x/m,b=_/E,Q=x/2,T=_/2,R=y/2,L=m+1,F=E+1,N=0,H=0,z=new P;for(let V=0;V<F;V++){let Z=V*b-T;for(let st=0;st<L;st++){let _t=st*S-Q;z[I]=_t*C,z[p]=Z*v,z[g]=R,c.push(z.x,z.y,z.z),z[I]=0,z[p]=0,z[g]=y>0?1:-1,A.push(z.x,z.y,z.z),h.push(st/m),h.push(1-V/E),N+=1}}for(let V=0;V<E;V++)for(let Z=0;Z<m;Z++){let st=d+Z+L*V,_t=d+Z+L*(V+1),J=d+(Z+1)+L*(V+1),$=d+(Z+1)+L*V;l.push(st,_t,$),l.push(_t,J,$),H+=6}o.addGroup(u,H,B),u+=H,d+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Za=class s extends Ee{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],A=e/2,h=Math.PI/2*t,d=e,u=2*h+d,f=i*2+r,I=n+1,p=new P,g=new P;for(let C=0;C<=f;C++){let v=0,x=0,_=0,y=0;if(C<=i){let B=C/i,S=B*Math.PI/2;x=-A-t*Math.cos(S),_=t*Math.sin(S),y=-t*Math.cos(S),v=B*h}else if(C<=i+r){let B=(C-i)/r;x=-A+B*e,_=t,y=0,v=h+B*d}else{let B=(C-i-r)/i,S=B*Math.PI/2;x=A+t*Math.sin(S),_=t*Math.cos(S),y=t*Math.sin(S),v=h+d+B*h}let m=Math.max(0,Math.min(1,v/u)),E=0;C===0?E=-.5/n:C===f&&(E=.5/n);for(let B=0;B<=n;B++){let S=B/n,b=S*Math.PI*2,Q=Math.sin(b),T=Math.cos(b);g.x=-_*T,g.y=x,g.z=_*Q,o.push(g.x,g.y,g.z),p.set(-_*T,y,_*Q),p.normalize(),l.push(p.x,p.y,p.z),c.push(S+E,m)}if(C>0){let B=(C-1)*I;for(let S=0;S<n;S++){let b=B+S,Q=B+S+1,T=C*I+S,R=C*I+S+1;a.push(b,Q,T),a.push(Q,R,T)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ja=class s extends Ee{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new P,A=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let u=i+h/e*n;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),A.x=(a[d]/t+1)/2,A.y=(a[d+1]/t+1)/2,l.push(A.x,A.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},$a=class s extends Ee{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let A=[],h=[],d=[],u=[],f=0,I=[],p=i/2,g=0;C(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(A),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function C(){let x=new P,_=new P,y=0,m=(e-t)/i;for(let E=0;E<=r;E++){let B=[],S=E/r,b=S*(e-t)+t;for(let Q=0;Q<=n;Q++){let T=Q/n,R=T*l+o,L=Math.sin(R),F=Math.cos(R);_.x=b*L,_.y=-S*i+p,_.z=b*F,h.push(_.x,_.y,_.z),x.set(L,m,F).normalize(),d.push(x.x,x.y,x.z),u.push(T,1-S),B.push(f++)}I.push(B)}for(let E=0;E<n;E++)for(let B=0;B<r;B++){let S=I[B][E],b=I[B+1][E],Q=I[B+1][E+1],T=I[B][E+1];(t>0||B!==0)&&(A.push(S,b,T),y+=3),(e>0||B!==r-1)&&(A.push(b,Q,T),y+=3)}c.addGroup(g,y,0),g+=y}function v(x){let _=f,y=new ht,m=new P,E=0,B=x===!0?t:e,S=x===!0?1:-1;for(let Q=1;Q<=n;Q++)h.push(0,p*S,0),d.push(0,S,0),u.push(.5,.5),f++;let b=f;for(let Q=0;Q<=n;Q++){let R=Q/n*l+o,L=Math.cos(R),F=Math.sin(R);m.x=B*F,m.y=p*S,m.z=B*L,h.push(m.x,m.y,m.z),d.push(0,S,0),y.x=L*.5+.5,y.y=F*.5*S+.5,u.push(y.x,y.y),f++}for(let Q=0;Q<n;Q++){let T=_+Q,R=b+Q;x===!0?A.push(R,R+1,T):A.push(R+1,R,T),E+=3}c.addGroup(g,E,x===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ol=class s extends Ee{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),A(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(C){let v=new P,x=new P,_=new P;for(let y=0;y<e.length;y+=3)u(e[y+0],v),u(e[y+1],x),u(e[y+2],_),l(v,x,_,C)}function l(C,v,x,_){let y=_+1,m=[];for(let E=0;E<=y;E++){m[E]=[];let B=C.clone().lerp(x,E/y),S=v.clone().lerp(x,E/y),b=y-E;for(let Q=0;Q<=b;Q++)Q===0&&E===y?m[E][Q]=B:m[E][Q]=B.clone().lerp(S,Q/b)}for(let E=0;E<y;E++)for(let B=0;B<2*(y-E)-1;B++){let S=Math.floor(B/2);B%2===0?(d(m[E][S+1]),d(m[E+1][S]),d(m[E][S])):(d(m[E][S+1]),d(m[E+1][S+1]),d(m[E+1][S]))}}function c(C){let v=new P;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(C),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function A(){let C=new P;for(let v=0;v<r.length;v+=3){C.x=r[v+0],C.y=r[v+1],C.z=r[v+2];let x=p(C)/2/Math.PI+.5,_=g(C)/Math.PI+.5;a.push(x,1-_)}f(),h()}function h(){for(let C=0;C<a.length;C+=6){let v=a[C+0],x=a[C+2],_=a[C+4],y=Math.max(v,x,_),m=Math.min(v,x,_);y>.9&&m<.1&&(v<.2&&(a[C+0]+=1),x<.2&&(a[C+2]+=1),_<.2&&(a[C+4]+=1))}}function d(C){r.push(C.x,C.y,C.z)}function u(C,v){let x=C*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function f(){let C=new P,v=new P,x=new P,_=new P,y=new ht,m=new ht,E=new ht;for(let B=0,S=0;B<r.length;B+=9,S+=6){C.set(r[B+0],r[B+1],r[B+2]),v.set(r[B+3],r[B+4],r[B+5]),x.set(r[B+6],r[B+7],r[B+8]),y.set(a[S+0],a[S+1]),m.set(a[S+2],a[S+3]),E.set(a[S+4],a[S+5]),_.copy(C).add(v).add(x).divideScalar(3);let b=p(_);I(y,S+0,C,b),I(m,S+2,v,b),I(E,S+4,x,b)}}function I(C,v,x,_){_<0&&C.x===1&&(a[v]=C.x-1),x.x===0&&x.z===0&&(a[v]=_/2/Math.PI+.5)}function p(C){return Math.atan2(C.z,-C.x)}function g(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let A=i[n],d=i[n+1]-A,u=(a-A)/d;return(n+u)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new ht:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,n=[],r=[],a=[],o=new P,l=new ge;for(let u=0;u<=t;u++){let f=u/t;n[u]=this.getTangentAt(f,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,A=Math.abs(n[0].x),h=Math.abs(n[0].y),d=Math.abs(n[0].z);A<=c&&(c=A,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(n[u-1],n[u]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(xe(n[u-1].dot(n[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,f))}a[u].crossVectors(n[u],r[u])}if(e===!0){let u=Math.acos(xe(r[0].dot(r[t]),-1,1));u/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],u*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends Ji{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let A=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*A-u*h+this.aX,c=d*h+u*A+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends Hr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Ed=new P,yd=new P,WA=new Dh,qA=new Dh,JA=new Dh,Vr=class extends Ji{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,A;this.closed||o>0?c=n[(o-1)%r]:(yd.subVectors(n[0],n[1]).add(n[0]),c=yd);let h=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?A=n[(o+2)%r]:(Ed.subVectors(n[r-1],n[r-2]).add(n[r-1]),A=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(h),u),I=Math.pow(h.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(A),u);I<1e-4&&(I=1),f<1e-4&&(f=I),p<1e-4&&(p=I),WA.initNonuniformCatmullRom(c.x,h.x,d.x,A.x,f,I,p),qA.initNonuniformCatmullRom(c.y,h.y,d.y,A.y,f,I,p),JA.initNonuniformCatmullRom(c.z,h.z,d.z,A.z,f,I,p)}else this.curveType==="catmullrom"&&(WA.initCatmullRom(c.x,h.x,d.x,A.x,this.tension),qA.initCatmullRom(c.y,h.y,d.y,A.y,this.tension),JA.initCatmullRom(c.z,h.z,d.z,A.z,this.tension));return i.set(WA.calc(l),qA.calc(l),JA.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};to=class extends Ji{constructor(t=new ht,e=new ht,i=new ht,n=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ht){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ua(t,n.x,r.x,a.x,o.x),Ua(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gl=class extends Ji{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ua(t,n.x,r.x,a.x,o.x),Ua(t,n.y,r.y,a.y,o.y),Ua(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},eo=class extends Ji{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Ji{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends Ji{constructor(t=new ht,e=new ht,i=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ht){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Fa(t,n.x,r.x,a.x),Fa(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends Ji{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Fa(t,n.x,r.x,a.x),Fa(t,n.y,r.y,a.y),Fa(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},so=class extends Ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],A=n[a>n.length-2?n.length-1:a+1],h=n[a>n.length-3?n.length-1:a+2];return i.set(_d(o,l.x,c.x,A.x,h.x),_d(o,l.y,c.y,A.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ht().fromArray(n))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:Vr,CubicBezierCurve:to,CubicBezierCurve3:Gl,EllipseCurve:Hr,LineCurve:eo,LineCurve3:zl,QuadraticBezierCurve:io,QuadraticBezierCurve3:no,SplineCurve:so}),Vl=class extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let A=l[c];i&&i.equals(A)||(e.push(A),i=A)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Hl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ro=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new eo(this.currentPoint.clone(),new ht(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new io(this.currentPoint.clone(),new ht(t,e),new ht(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new to(this.currentPoint.clone(),new ht(t,e),new ht(i,n),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new so(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,A=this.currentPoint.y;return this.absellipse(t+c,e+A,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new Hr(t,e,i,n,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let A=c.getPoint(1);return this.currentPoint.copy(A),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zs=class extends ro{constructor(t){super(t),this.uuid=oa(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new ro().fromJSON(n))}return this}};nh=class{static triangulate(t,e,i=2){return Y0(t,e,i)}},Bn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Sd(t),Md(i,t);let a=t.length;e.forEach(Sd);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Md(i,e[l]);let o=nh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};co=class s extends Ee{constructor(t=new Zs([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(n,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,A=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,I=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:cm,v,x=!1,_,y,m,E;if(g){v=g.getSpacedPoints(A),x=!0,d=!1;let j=g.isCatmullRomCurve3?g.closed:!1;_=g.computeFrenetFrames(A,j),y=new P,m=new P,E=new P}d||(p=0,u=0,f=0,I=0);let B=o.extractPoints(c),S=B.shape,b=B.holes;!Bn.isClockWise(S)&&(S=S.reverse());for(let j=0,ft=b.length;j<ft;j++){let dt=b[j];Bn.isClockWise(dt)&&(b[j]=dt.reverse())}function T(j){let dt=10000000000000001e-36,Rt=j[0];for(let gt=1;gt<=j.length;gt++){let re=gt%j.length,Lt=j[re],oe=Lt.x-Rt.x,pe=Lt.y-Rt.y,ye=oe*oe+pe*pe,G=Math.max(Math.abs(Lt.x),Math.abs(Lt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Ve=dt*G*G;if(ye<=Ve){j.splice(re,1),gt--;continue}Rt=Lt}}T(S),b.forEach(T);let R=b.length,L=S;for(let j=0;j<R;j++){let ft=b[j];S=S.concat(ft)}function F(j,ft,dt){return ft||jt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ft,dt)}let N=S.length;function H(j,ft,dt){let Rt,gt,re,Lt=j.x-ft.x,oe=j.y-ft.y,pe=dt.x-j.x,ye=dt.y-j.y,G=Lt*Lt+oe*oe,Ve=Lt*ye-oe*pe;if(Math.abs(Ve)>Number.EPSILON){let Ae=Math.sqrt(G),Le=Math.sqrt(pe*pe+ye*ye),mt=ft.x-oe/Ae,qe=ft.y+Lt/Ae,Jt=dt.x-ye/Le,ne=dt.y+pe/Le,D=((Jt-mt)*ye-(ne-qe)*pe)/(Lt*ye-oe*pe);Rt=mt+Lt*D-j.x,gt=qe+oe*D-j.y;let M=Rt*Rt+gt*gt;if(M<=2)return new ht(Rt,gt);re=Math.sqrt(M/2)}else{let Ae=!1;Lt>Number.EPSILON?pe>Number.EPSILON&&(Ae=!0):Lt<-Number.EPSILON?pe<-Number.EPSILON&&(Ae=!0):Math.sign(oe)===Math.sign(ye)&&(Ae=!0),Ae?(Rt=-oe,gt=Lt,re=Math.sqrt(G)):(Rt=Lt,gt=oe,re=Math.sqrt(G/2))}return new ht(Rt/re,gt/re)}let z=[];for(let j=0,ft=L.length,dt=ft-1,Rt=j+1;j<ft;j++,dt++,Rt++)dt===ft&&(dt=0),Rt===ft&&(Rt=0),z[j]=H(L[j],L[dt],L[Rt]);let V=[],Z,st=z.concat();for(let j=0,ft=R;j<ft;j++){let dt=b[j];Z=[];for(let Rt=0,gt=dt.length,re=gt-1,Lt=Rt+1;Rt<gt;Rt++,re++,Lt++)re===gt&&(re=0),Lt===gt&&(Lt=0),Z[Rt]=H(dt[Rt],dt[re],dt[Lt]);V.push(Z),st=st.concat(Z)}let _t;if(p===0)_t=Bn.triangulateShape(L,b);else{let j=[],ft=[];for(let dt=0;dt<p;dt++){let Rt=dt/p,gt=u*Math.cos(Rt*Math.PI/2),re=f*Math.sin(Rt*Math.PI/2)+I;for(let Lt=0,oe=L.length;Lt<oe;Lt++){let pe=F(L[Lt],z[Lt],re);wt(pe.x,pe.y,-gt),Rt===0&&j.push(pe)}for(let Lt=0,oe=R;Lt<oe;Lt++){let pe=b[Lt];Z=V[Lt];let ye=[];for(let G=0,Ve=pe.length;G<Ve;G++){let Ae=F(pe[G],Z[G],re);wt(Ae.x,Ae.y,-gt),Rt===0&&ye.push(Ae)}Rt===0&&ft.push(ye)}}_t=Bn.triangulateShape(j,ft)}let J=_t.length,$=f+I;for(let j=0;j<N;j++){let ft=d?F(S[j],st[j],$):S[j];x?(m.copy(_.normals[0]).multiplyScalar(ft.x),y.copy(_.binormals[0]).multiplyScalar(ft.y),E.copy(v[0]).add(m).add(y),wt(E.x,E.y,E.z)):wt(ft.x,ft.y,0)}for(let j=1;j<=A;j++)for(let ft=0;ft<N;ft++){let dt=d?F(S[ft],st[ft],$):S[ft];x?(m.copy(_.normals[j]).multiplyScalar(dt.x),y.copy(_.binormals[j]).multiplyScalar(dt.y),E.copy(v[j]).add(m).add(y),wt(E.x,E.y,E.z)):wt(dt.x,dt.y,h/A*j)}for(let j=p-1;j>=0;j--){let ft=j/p,dt=u*Math.cos(ft*Math.PI/2),Rt=f*Math.sin(ft*Math.PI/2)+I;for(let gt=0,re=L.length;gt<re;gt++){let Lt=F(L[gt],z[gt],Rt);wt(Lt.x,Lt.y,h+dt)}for(let gt=0,re=b.length;gt<re;gt++){let Lt=b[gt];Z=V[gt];for(let oe=0,pe=Lt.length;oe<pe;oe++){let ye=F(Lt[oe],Z[oe],Rt);x?wt(ye.x,ye.y+v[A-1].y,v[A-1].x+dt):wt(ye.x,ye.y,h+dt)}}}rt(),ut();function rt(){let j=n.length/3;if(d){let ft=0,dt=N*ft;for(let Rt=0;Rt<J;Rt++){let gt=_t[Rt];ce(gt[2]+dt,gt[1]+dt,gt[0]+dt)}ft=A+p*2,dt=N*ft;for(let Rt=0;Rt<J;Rt++){let gt=_t[Rt];ce(gt[0]+dt,gt[1]+dt,gt[2]+dt)}}else{for(let ft=0;ft<J;ft++){let dt=_t[ft];ce(dt[2],dt[1],dt[0])}for(let ft=0;ft<J;ft++){let dt=_t[ft];ce(dt[0]+N*A,dt[1]+N*A,dt[2]+N*A)}}i.addGroup(j,n.length/3-j,0)}function ut(){let j=n.length/3,ft=0;at(L,ft),ft+=L.length;for(let dt=0,Rt=b.length;dt<Rt;dt++){let gt=b[dt];at(gt,ft),ft+=gt.length}i.addGroup(j,n.length/3-j,1)}function at(j,ft){let dt=j.length;for(;--dt>=0;){let Rt=dt,gt=dt-1;gt<0&&(gt=j.length-1);for(let re=0,Lt=A+p*2;re<Lt;re++){let oe=N*re,pe=N*(re+1),ye=ft+Rt+oe,G=ft+gt+oe,Ve=ft+gt+pe,Ae=ft+Rt+pe;Dt(ye,G,Ve,Ae)}}}function wt(j,ft,dt){l.push(j),l.push(ft),l.push(dt)}function ce(j,ft,dt){Yt(j),Yt(ft),Yt(dt);let Rt=n.length/3,gt=C.generateTopUV(i,n,Rt-3,Rt-2,Rt-1);Ut(gt[0]),Ut(gt[1]),Ut(gt[2])}function Dt(j,ft,dt,Rt){Yt(j),Yt(ft),Yt(Rt),Yt(ft),Yt(dt),Yt(Rt);let gt=n.length/3,re=C.generateSideWallUV(i,n,gt-6,gt-3,gt-2,gt-1);Ut(re[0]),Ut(re[1]),Ut(re[3]),Ut(re[1]),Ut(re[2]),Ut(re[3])}function Yt(j){n.push(l[j*3+0]),n.push(l[j*3+1]),n.push(l[j*3+2])}function Ut(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Am(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Hl[n.type]().fromJSON(n)),new s(i,t.options)}},cm={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],A=t[n*3+1];return[new ht(r,a),new ht(o,l),new ht(c,A)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],A=t[i*3+1],h=t[i*3+2],d=t[n*3],u=t[n*3+1],f=t[n*3+2],I=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-A)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-h),new ht(d,1-f),new ht(I,1-g)]:[new ht(o,1-l),new ht(A,1-h),new ht(u,1-f),new ht(p,1-g)]}};Ao=class s extends Ol{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ns=class s extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,A=l+1,h=t/o,d=e/l,u=[],f=[],I=[],p=[];for(let g=0;g<A;g++){let C=g*d-a;for(let v=0;v<c;v++){let x=v*h-r;f.push(x,-C,0),I.push(0,0,1),p.push(v/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<o;C++){let v=C+c*g,x=C+c*(g+1),_=C+1+c*(g+1),y=C+1+c*g;u.push(v,x,y),u.push(x,_,y)}this.setIndex(u),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(I,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ho=class s extends Ee{constructor(t=new Zs([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let A=0;A<t.length;A++)c(t[A]),this.addGroup(o,l,A),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ee(n,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(A){let h=n.length/3,d=A.extractPoints(e),u=d.shape,f=d.holes;Bn.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=f.length;p<g;p++){let C=f[p];Bn.isClockWise(C)===!0&&(f[p]=C.reverse())}let I=Bn.triangulateShape(u,f);for(let p=0,g=f.length;p<g;p++){let C=f[p];u=u.concat(C)}for(let p=0,g=u.length;p<g;p++){let C=u[p];n.push(C.x,C.y,0),r.push(0,0,1),a.push(C.x,C.y)}for(let p=0,g=I.length;p<g;p++){let C=I[p],v=C[0]+h,x=C[1]+h,_=C[2]+h;i.push(v,x,_),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return hm(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};_s=class s extends Ee{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,A=[],h=new P,d=new P,u=[],f=[],I=[],p=[];for(let g=0;g<=i;g++){let C=[],v=g/i,x=a+v*o,_=t*Math.cos(x),y=Math.sqrt(t*t-_*_),m=0;g===0&&a===0?m=.5/e:g===i&&l===Math.PI&&(m=-.5/e);for(let E=0;E<=e;E++){let B=E/e,S=n+B*r;h.x=-y*Math.cos(S),h.y=_,h.z=y*Math.sin(S),f.push(h.x,h.y,h.z),d.copy(h).normalize(),I.push(d.x,d.y,d.z),p.push(B+m,1-v),C.push(c++)}A.push(C)}for(let g=0;g<i;g++)for(let C=0;C<e;C++){let v=A[g][C+1],x=A[g][C],_=A[g+1][C],y=A[g+1][C+1];(g!==0||a>0)&&u.push(v,x,y),(g!==i-1||l<Math.PI)&&u.push(x,_,y)}this.setIndex(u),this.setAttribute("position",new ee(f,3)),this.setAttribute("normal",new ee(I,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},uo=class s extends Ee{constructor(t=new no(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ht,A=new P,h=[],d=[],u=[],f=[];I(),this.setIndex(f),this.setAttribute("position",new ee(h,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(u,2));function I(){for(let v=0;v<e;v++)p(v);p(r===!1?e:0),C(),g()}function p(v){A=t.getPointAt(v/e,A);let x=a.normals[v],_=a.binormals[v];for(let y=0;y<=n;y++){let m=y/n*Math.PI*2,E=Math.sin(m),B=-Math.cos(m);l.x=B*x.x+E*_.x,l.y=B*x.y+E*_.y,l.z=B*x.z+E*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=A.x+i*l.x,o.y=A.y+i*l.y,o.z=A.z+i*l.z,h.push(o.x,o.y,o.z)}}function g(){for(let v=1;v<=e;v++)for(let x=1;x<=n;x++){let _=(n+1)*(v-1)+(x-1),y=(n+1)*v+(x-1),m=(n+1)*v+x,E=(n+1)*(v-1)+x;f.push(_,y,E),f.push(y,m,E)}}function C(){for(let v=0;v<=e;v++)for(let x=0;x<=n;x++)c.x=v/e,c.y=x/n,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};xf={clone:ur,merge:_i},dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=um(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new ht().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new se().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kl=class extends Xt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yl=class extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Bs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Bs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ZA,endingEnd:ZA}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case jA:r=t,o=2*e-i;break;case $A:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case jA:a=t,l=2*i-e;break;case $A:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,A=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*A,this._offsetNext=a*A}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(i-e)/(n-e),I=f*f,p=I*f,g=-d*p+2*d*I-d*f,C=(1+d)*p+(-1.5-2*d)*I+(-.5+d)*f+1,v=(-1-u)*p+(1.5+u)*I+.5*f,x=u*p-u*I;for(let _=0;_!==o;++_)r[_]=g*a[A+_]+C*a[c+_]+v*a[l+_]+x*a[h+_];return r}},Jl=class extends Bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=(i-e)/(n-e),h=1-A;for(let d=0;d!==o;++d)r[d]=a[c+d]*h+a[l+d]*A;return r}},Xl=class extends Bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Zl=class extends Bs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,A=this.inTangents,h=this.outTangents;if(!A||!h){let f=(i-e)/(n-e),I=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*I+a[l+p]*f;return r}let d=o*2,u=t-1;for(let f=0;f!==o;++f){let I=a[c+f],p=a[l+f],g=u*d+f*2,C=h[g],v=h[g+1],x=t*d+f*2,_=A[x],y=A[x+1],m=gm(i,e,C,_,n);r[f]=Cf(m,I,v,y,p)}return r}};Xi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),xl(t.settings)&&(i.settings={inTangents:Dr(t.settings.inTangents,Array),outTangents:Dr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case Ql:e=this.InterpolantFactoryMethodLinear;break;case yl:e=this.InterpolantFactoryMethodSmooth;break;case XA:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Ql;case this.InterpolantFactoryMethodSmooth:return yl;case this.InterpolantFactoryMethodBezier:return XA}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;xl(this.settings)&&(bd(this.settings.inTangents,t),bd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;xl(this.settings)&&(Td(this.settings.inTangents,t),Td(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(jt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){jt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){jt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&p0(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){jt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===yl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],A=t[o+1];if(c!==A&&(o!==1||c!==t[0]))if(n)l=!0;else{let h=o*i,d=h-i,u=h+i;for(let f=0;f!==i;++f){let I=e[h+f];if(I!==e[d+f]||I!==e[u+f]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[h+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,xl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};Xi.prototype.ValueTypeName="";Xi.prototype.TimeBufferType=Float32Array;Xi.prototype.ValueBufferType=Float32Array;Xi.prototype.DefaultInterpolation=Ql;Ss=class extends Xi{constructor(t,e,i){super(t,e,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=Pa;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;jl=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}};jl.prototype.ValueTypeName="color";$l=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}};$l.prototype.ValueTypeName="number";tc=class extends Bs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let A=c+o;c!==A;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},fo=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new tc(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;Ms=class extends Xi{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=Pa;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;ec=class extends Xi{constructor(t,e,i,n){super(t,e,i,n)}};ec.prototype.ValueTypeName="vector";sh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(Rd(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!Rd(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};ic=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(A){o++,r===!1&&n.onStart!==void 0&&n.onStart(A,a,o),r=!0},this.itemEnd=function(A){a++,n.onProgress!==void 0&&n.onProgress(A,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(A){n.onError!==void 0&&n.onError(A)},this.resolveURL=function(A){return A=A.normalize("NFC"),l?l(A):A},this.setURLModifier=function(A){return l=A,this},this.addHandler=function(A,h){return c.push(A,h),this},this.removeHandler=function(A){let h=c.indexOf(A);return h!==-1&&c.splice(h,2),this},this.getHandler=function(A){for(let h=0,d=c.length;h<d;h+=2){let u=c[h],f=c[h+1];if(u.global&&(u.lastIndex=0),u.test(A))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vf=new ic,$s=class{constructor(t){this.manager=t!==void 0?t:vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$s.DEFAULT_MATERIAL_NAME="__DEFAULT";Wn={},rh=class extends Error{constructor(t,e){super(t),this.response=e}},tr=class extends $s{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=sh.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Wn[t]!==void 0){Wn[t].push({onLoad:e,onProgress:i,onError:n});return}Wn[t]=[],Wn[t].push({onLoad:e,onProgress:i,onError:n});let a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&$t("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let A=Wn[t],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),u=d?parseInt(d):0,f=u!==0,I=0,p=new ReadableStream({start(g){C();function C(){h.read().then(({done:v,value:x})=>{if(v)g.close();else{I+=x.byteLength;let _=new ProgressEvent("progress",{lengthComputable:f,loaded:I,total:u});for(let y=0,m=A.length;y<m;y++){let E=A[y];E.onProgress&&E.onProgress(_)}g.enqueue(x),C()}},v=>{g.error(v)})}}});return new Response(p)}else throw new rh(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(A=>new DOMParser().parseFromString(A,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return c.arrayBuffer().then(f=>u.decode(f))}}}).then(c=>{sh.add(`file:${t}`,c);let A=Wn[t];delete Wn[t];for(let h=0,d=A.length;h<d;h++){let u=A[h];u.onLoad&&u.onLoad(c)}}).catch(c=>{let A=Wn[t];if(A===void 0)throw this.manager.itemError(t),c;delete Wn[t];for(let h=0,d=A.length;h<d;h++){let u=A[h];u.onError&&u.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Cl=new P,vl=new Xe,yn=new P,er=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=en,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Cl,vl,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,vl,yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Cl,vl,yn),yn.x===1&&yn.y===1&&yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cl,vl,yn.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},vs=new P,Dd=new ht,Qd=new ht,yi=class extends er{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_A*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(_A*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Qd),e.subVectors(Qd,Dd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_A*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},nc=class extends er{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,A=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=A*this.view.offsetY,l=o-A*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ni=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Qr=-90,Lr=1,Yr=class extends gn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new yi(Qr,Lr,t,e);n.layers=this.layers,this.add(n);let r=new yi(Qr,Lr,t,e);r.layers=this.layers,this.add(r);let a=new yi(Qr,Lr,t,e);a.layers=this.layers,this.add(a);let o=new yi(Qr,Lr,t,e);o.layers=this.layers,this.add(o);let l=new yi(Qr,Lr,t,e);l.layers=this.layers,this.add(l);let c=new yi(Qr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===en)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,A]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let I=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=I,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(h,d,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},sc=class extends yi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Lh="\\[\\]\\.:\\/",mm=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",Im="[^"+Lh.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Cm=/(WCOD+)?/.source.replace("WCOD",Im),vm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),ym=new RegExp("^"+xm+Cm+vm+Em+"$"),_m=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],ah=class{constructor(t,e,i){let n=i||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);_m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(i)||El.includes(e.objectIndex)||El.includes(n)||El.includes(r)){jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let A=0;A<t.length;A++)if(t[A].name===c){c=A;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;jt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=ah;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Sy=new Float32Array(1),oh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Hf(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Mm(s){let t=new WeakMap;function e(l,c){let A=l.array,h=l.usage,d=A.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,A,h),l.onUploadCallback();let f;if(A instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&A instanceof Float16Array)f=s.HALF_FLOAT;else if(A instanceof Uint16Array)f=s.UNSIGNED_SHORT;else if(A instanceof Int16Array)f=s.SHORT;else if(A instanceof Uint32Array)f=s.UNSIGNED_INT;else if(A instanceof Int32Array)f=s.INT;else if(A instanceof Int8Array)f=s.BYTE;else if(A instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(A instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+A);return{buffer:u,type:f,bytesPerElement:A.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,A){let h=c.array,d=c.updateRanges;if(s.bindBuffer(A,l),d.length===0)s.bufferSubData(A,0,h);else{d.sort(n);let u=0;for(let f=1;f<d.length;f++){let I=d[u],p=d[f];p.start<=I.start+I.count+1?I.count=Math.max(I.count,p.start+p.count-I.start):(++u,d[u]=p)}d.length=u+1;for(let f=0,I=d.length;f<I;f++){let p=d[f];s.bufferSubData(A,p.start*h.BYTES_PER_ELEMENT,h,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let A=t.get(l);if(A===void 0)t.set(l,e(l,c));else if(A.version<l.version){if(A.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(A.buffer,l,c),A.version=l.version}}return{get:r,remove:a,update:o}}function Tc(s,t,e){return new yo(s,{minFilter:si,generateMipmaps:t,type:Ke,colorSpace:Jn,depthBuffer:e})}function ca(s,t,e){return new Xt({name:s,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:ai,blending:ir,depthTest:!1,depthWrite:!1})}function Ef(s){return ca(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yf(s){return ca(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function cC(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function hC(s,t,e,i,n,r){let a=new qt(0),o=n===!0?0:1,l,c,A=null,h=0,d=null,u=new WeakMap,f=null;function I(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){let m=y.mapping;(m===Tn||m===Ts||m===Io||m===xo)&&_.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=p(_):y=t.get(y)}return y}function p(_){let y=_.background,m=u.get(_);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(_,m));let E=_.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==E){let B=y.image;if(!(B&&(y.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;f===null&&(f=new kh(s)),m.renderTarget=f.fromTexture(y,E,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=E}return m.renderTarget.texture}function g(_){let y=!1,m=I(_);m===null?v(a,o):m&&m.isColor&&(v(m,1),y=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function C(_,y){let m=I(y);m&&m.isCubeTexture?(c===void 0&&(c=new kt(new is(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:ur(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,B,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AC.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vf),c.material.toneMapped=Ie.getTransfer(m.colorSpace)!==Me,(A!==m||h!==m.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,A=m,h=m.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new kt(new ns(2,2),new Xt({name:"BackgroundMaterial",uniforms:ur(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(m.colorSpace)!==Me,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(A!==m||h!==m.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,A=m,h=m.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function v(_,y){_.getRGB(Mc,Qh(s)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,y,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,v(a,o)},render:g,addToRenderList:C,dispose:x}}function uC(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(b,Q,T,R,L){let F=!1,N=h(b,R,T,Q);r!==N&&(r=N,c(r.object)),F=u(b,R,T,L),F&&f(b,R,T,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,x(b,Q,T,R),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function A(b){return s.deleteVertexArray(b)}function h(b,Q,T,R){let L=R.wireframe===!0,F=i[Q.id];F===void 0&&(F={},i[Q.id]=F);let N=b.isInstancedMesh===!0?b.id:0,H=F[N];H===void 0&&(H={},F[N]=H);let z=H[T.id];z===void 0&&(z={},H[T.id]=z);let V=z[L];return V===void 0&&(V=d(l()),z[L]=V),V}function d(b){let Q=[],T=[],R=[];for(let L=0;L<e;L++)Q[L]=0,T[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:T,attributeDivisors:R,object:b,attributes:{},index:null}}function u(b,Q,T,R){let L=r.attributes,F=Q.attributes,N=0,H=T.getAttributes();for(let z in H)if(H[z].location>=0){let Z=L[z],st=F[z];if(st===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(st=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(st=b.instanceColor)),Z===void 0||Z.attribute!==st||st&&Z.data!==st.data)return!0;N++}return r.attributesNum!==N||r.index!==R}function f(b,Q,T,R){let L={},F=Q.attributes,N=0,H=T.getAttributes();for(let z in H)if(H[z].location>=0){let Z=F[z];Z===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor));let st={};st.attribute=Z,Z&&Z.data&&(st.data=Z.data),L[z]=st,N++}r.attributes=L,r.attributesNum=N,r.index=R}function I(){let b=r.newAttributes;for(let Q=0,T=b.length;Q<T;Q++)b[Q]=0}function p(b){g(b,0)}function g(b,Q){let T=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;T[b]=1,R[b]===0&&(s.enableVertexAttribArray(b),R[b]=1),L[b]!==Q&&(s.vertexAttribDivisor(b,Q),L[b]=Q)}function C(){let b=r.newAttributes,Q=r.enabledAttributes;for(let T=0,R=Q.length;T<R;T++)Q[T]!==b[T]&&(s.disableVertexAttribArray(T),Q[T]=0)}function v(b,Q,T,R,L,F,N){N===!0?s.vertexAttribIPointer(b,Q,T,L,F):s.vertexAttribPointer(b,Q,T,R,L,F)}function x(b,Q,T,R){I();let L=R.attributes,F=T.getAttributes(),N=Q.defaultAttributeValues;for(let H in F){let z=F[H];if(z.location>=0){let V=L[H];if(V===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),V!==void 0){let Z=V.normalized,st=V.itemSize,_t=t.get(V);if(_t===void 0)continue;let J=_t.buffer,$=_t.type,rt=_t.bytesPerElement,ut=$===s.INT||$===s.UNSIGNED_INT||V.gpuType===ac;if(V.isInterleavedBufferAttribute){let at=V.data,wt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,ce=V.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let Dt=0;Dt<z.locationSize;Dt++)g(z.location+Dt,at.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Dt=0;Dt<z.locationSize;Dt++)p(z.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,J);for(let Dt=0;Dt<z.locationSize;Dt++)v(z.location+Dt,st/z.locationSize,$,Z,wt*rt,(ce+st/z.locationSize*Dt)*rt,ut)}else{if(V.isInstancedBufferAttribute){for(let at=0;at<z.locationSize;at++)g(z.location+at,V.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let at=0;at<z.locationSize;at++)p(z.location+at);s.bindBuffer(s.ARRAY_BUFFER,J);for(let at=0;at<z.locationSize;at++)v(z.location+at,st/z.locationSize,$,Z,st*rt,st/z.locationSize*at*rt,ut)}}else if(N!==void 0){let Z=N[H];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(z.location,Z);break;case 3:s.vertexAttrib3fv(z.location,Z);break;case 4:s.vertexAttrib4fv(z.location,Z);break;default:s.vertexAttrib1fv(z.location,Z)}}}}C()}function _(){B();for(let b in i){let Q=i[b];for(let T in Q){let R=Q[T];for(let L in R){let F=R[L];for(let N in F)A(F[N].object),delete F[N];delete R[L]}}delete i[b]}}function y(b){if(i[b.id]===void 0)return;let Q=i[b.id];for(let T in Q){let R=Q[T];for(let L in R){let F=R[L];for(let N in F)A(F[N].object),delete F[N];delete R[L]}}delete i[b.id]}function m(b){for(let Q in i){let T=i[Q];for(let R in T){let L=T[R];if(L[b.id]===void 0)continue;let F=L[b.id];for(let N in F)A(F[N].object),delete F[N];delete L[b.id]}}}function E(b){for(let Q in i){let T=i[Q],R=b.isInstancedMesh===!0?b.id:0,L=T[R];if(L!==void 0){for(let F in L){let N=L[F];for(let H in N)A(N[H].object),delete N[H];delete L[F]}delete T[R],Object.keys(T).length===0&&delete i[Q]}}}function B(){S(),a=!0,r!==n&&(r=n,c(r.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:B,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:y,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:I,enableAttribute:p,disableUnusedAttributes:C}}function dC(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,A){A!==0&&(s.drawArraysInstanced(i,l,c,A),e.update(c,i,A))}function o(l,c,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,A);let d=0;for(let u=0;u<A;u++)d+=c[u];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function fC(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(m){return!(m!==Pe&&i.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===Ke&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Kt&&m!==oi&&!E&&i.convert(m)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",A=l(c);A!==c&&($t("WebGLRenderer:",c,"not supported, using",A,"instead."),c=A);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),C=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),_=s.getParameter(s.MAX_SAMPLES),y=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:u,maxVertexTextures:f,maxTextureSize:I,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:C,maxVaryings:v,maxFragmentUniforms:x,maxSamples:_,samples:y}}function pC(s){let t=this,e=null,i=0,n=!1,r=!1,a=new pn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let u=h.length!==0||d||i!==0||n;return n=d,i=h.length,u},this.beginShadows=function(){r=!0,A(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=A(h,d,0)},this.setState=function(h,d,u){let f=h.clippingPlanes,I=h.clipIntersection,p=h.clipShadows,g=s.get(h);if(!n||f===null||f.length===0||r&&!p)r?A(null):c();else{let C=r?0:i,v=C*4,x=g.clippingState||null;l.value=x,x=A(f,d,v,u);for(let _=0;_!==v;++_)x[_]=e[_];g.clippingState=x,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function A(h,d,u,f){let I=h!==null?h.length:0,p=null;if(I!==0){if(p=l.value,f!==!0||p===null){let g=u+I*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,x=u;v!==I;++v,x+=4)a.copy(h[v]).applyMatrix4(C,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=I,t.numIntersection=0,p}}function vC(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function EC(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function yC(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mC}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function _C(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Io||u===xo)if(t.has(d)){let f=t.get(d).texture;return o(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let I=new yo(f.height);return I.fromEquirectangularTexture(s,d),t.set(d,I),d.addEventListener("dispose",c),o(I.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,f=u===Io||u===xo,I=u===Tn||u===Ts;if(f||I){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Rc(s)),p=f?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let C=d.image;return f&&C&&C.height>0||I&&C&&l(C)?(i===null&&(i=new Rc(s)),p=f?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",A),p.texture):null}}}return d}function o(d,u){return u===Io?d.mapping=Tn:u===xo&&(d.mapping=Ts),d}function l(d){let u=0,f=6;for(let I=0;I<f;I++)d[I]!==void 0&&u++;return u===f}function c(d){let u=d.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function A(d){let u=d.target;u.removeEventListener("dispose",A);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function BC(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&_n("WebGLRenderer: "+i+" extension not supported."),n}}}function SC(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(f=>delete n[f]);function o(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete n[f.id],a.unregister(f);let I=r.get(f);I&&(t.remove(I),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,I){return n[I.id]!==void 0||(I.addEventListener("dispose",o),n[I.id]=new WeakRef(I),a.register(I,I.id,I),e.memory.geometries++),I}function A(f){let I=f.attributes;for(let p in I)t.update(I[p],s.ARRAY_BUFFER)}function h(f){let I=f.index,p=f.attributes.position,g=0;if(p===void 0)return;let C=I!==null?I.count:p.count-1,v=p.count>=65535?Ka:Va,x=new v(Math.ceil(C/3)*6,1),_=x.array;if(I!==null){let m=I.array;g=I.version;for(let E=0,B=0;E<C;E+=3){let S=m[E+0],b=m[E+1],Q=m[E+2];_[B++]=S,_[B++]=b,_[B++]=b,_[B++]=Q,_[B++]=Q,_[B++]=S}}else{g=p.version;for(let m=0,E=0;m<C;m+=3){let B=m+0,S=m+1,b=m+2;_[E++]=B,_[E++]=S,_[E++]=S,_[E++]=b,_[E++]=b,_[E++]=B}}x.version=g;let y=r.get(f);y&&t.remove(y),r.set(f,x)}function d(f){let I=r.get(f);if(I){let p=f.index;p!==null&&I.version<p.version&&h(f)}else h(f);return r.get(f)}function u(){for(let f in n){let I=n[f].deref();I!==void 0&&l(I)}}return{get:c,update:A,getWireframeAttribute:d,dispose:u}}function MC(s,t,e){let i;function n(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,d){s.drawElements(i,d,r,h*a),e.update(d,i,1)}function c(h,d,u){u!==0&&(s.drawElementsInstanced(i,d,r,h*a,u),e.update(d,i,u))}function A(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,u);let I=0;for(let p=0;p<u;p++)I+=d[p];e.update(I,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=A}function wC(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:jt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function bC(s,t,e){let i=new WeakMap,n=new Wt;function r(a,o,l){let c=a.morphTargetInfluences,A=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=A!==void 0?A.length:0,d=i.get(o);if(d===void 0||d.count!==h){let B=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,I=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],v=0;u===!0&&(v=1),f===!0&&(v=2),I===!0&&(v=3);let x=o.attributes.position.count*v,_=1;x>t.maxTextureSize&&(_=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*_*4*h),m=new Ga(y,x,_,h);m.type=oi,m.needsUpdate=!0;let E=v*4;for(let S=0;S<h;S++){let b=p[S],Q=g[S],T=C[S],R=x*_*4*S;for(let L=0;L<b.count;L++){let F=L*E;u===!0&&(n.fromBufferAttribute(b,L),y[R+F+0]=n.x,y[R+F+1]=n.y,y[R+F+2]=n.z,y[R+F+3]=0),f===!0&&(n.fromBufferAttribute(Q,L),y[R+F+4]=n.x,y[R+F+5]=n.y,y[R+F+6]=n.z,y[R+F+7]=0),I===!0&&(n.fromBufferAttribute(T,L),y[R+F+8]=n.x,y[R+F+9]=n.y,y[R+F+10]=n.z,y[R+F+11]=T.itemSize===4?n.w:1)}}d={count:h,texture:m,size:new ht(x,_)},i.set(o,d),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let u=0;for(let I=0;I<c.length;I++)u+=c[I];let f=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",f),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function TC(s,t,e,i,n){let r=new WeakMap;function a(c){let A=n.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==A&&(t.update(d),r.set(d,A)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==A&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,A))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==A&&(u.update(),r.set(u,A))}return d}function o(){r=new WeakMap}function l(c){let A=c.target;A.removeEventListener("dispose",l),i.releaseStatesOfObject(A),e.remove(A.instanceMatrix),A.instanceColor!==null&&e.remove(A.instanceColor)}return{update:a,dispose:o}}function DC(s,t,e,i,n,r){let a=new Ti(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,A=new Ee;A.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),A.setAttribute("uv",new ee([0,2,0,0,2,0],2));let h=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new kt(A,h),u=new nc(-1,1,1,-1,0,1),f=null,I=null,p=!1,g,C=null,v=[],x=!1,_=performance.now();this.setSize=function(y,m){a.setSize(y,m),o!==null&&o.setSize(y,m),l!==null&&l.setSize(y,m);for(let E=0;E<v.length;E++){let B=v[E];B.setSize&&B.setSize(y,m)}},this.setEffects=function(y){v=y,x=v.length>0&&v[0].isRenderPass===!0;let m=a.width,E=a.height;v.length>0&&o===null&&(o=new Ti(m,E,{type:Ke,depthBuffer:!1,stencilBuffer:!1}),l=new Ti(m,E,{type:Ke,depthBuffer:!1,stencilBuffer:!1}));let B=n===!0&&v.some(S=>S.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new es(m,E),r===!0&&(c.format=Rn,c.type=rr)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let S=0;S<v.length;S++){let b=v[S];b.setSize&&b.setSize(m,E),B&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(y,m){if(p||y.toneMapping===bn&&v.length===0)return!1;if(C=m,m!==null){let E=m.width,B=m.height;(a.width!==E||a.height!==B)&&this.setSize(E,B)}return x===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=bn,!0},this.hasRenderPass=function(){return x},this.end=function(y){y.toneMapping=g,p=!0;let m=performance.now(),E=(m-_)/1e3;_=m;let B=a,S=o;for(let b=0;b<v.length;b++){let Q=v[b];Q.enabled!==!1&&(Q.render(y,S,B,E),Q.needsSwap!==!1&&(B=S,S=S===o?l:o))}if(f!==y.outputColorSpace||I!==y.toneMapping){f=y.outputColorSpace,I=y.toneMapping,h.defines={},Ie.getTransfer(f)===Me&&(h.defines.SRGB_TRANSFER="");let b=RC[I];b&&(h.defines[b]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,y.setRenderTarget(C),y.render(d,u),C=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),A.dispose(),h.dispose()}}function Aa(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Sf[n];if(r===void 0&&(r=new Float32Array(n),Sf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function li(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ci(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Qc(s,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function QC(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function LC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;s.uniform2fv(this.addr,t),ci(e,t)}}function NC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(li(e,t))return;s.uniform3fv(this.addr,t),ci(e,t)}}function FC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;s.uniform4fv(this.addr,t),ci(e,t)}}function UC(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ci(e,t)}else{if(li(e,i))return;Tf.set(i),s.uniformMatrix2fv(this.addr,!1,Tf),ci(e,i)}}function PC(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ci(e,t)}else{if(li(e,i))return;bf.set(i),s.uniformMatrix3fv(this.addr,!1,bf),ci(e,i)}}function OC(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(li(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ci(e,t)}else{if(li(e,i))return;wf.set(i),s.uniformMatrix4fv(this.addr,!1,wf),ci(e,i)}}function kC(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function GC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;s.uniform2iv(this.addr,t),ci(e,t)}}function zC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;s.uniform3iv(this.addr,t),ci(e,t)}}function HC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;s.uniform4iv(this.addr,t),ci(e,t)}}function VC(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function KC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(li(e,t))return;s.uniform2uiv(this.addr,t),ci(e,t)}}function YC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(li(e,t))return;s.uniform3uiv(this.addr,t),ci(e,t)}}function WC(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(li(e,t))return;s.uniform4uiv(this.addr,t),ci(e,t)}}function Lc(s){return s.version===0&&(s.compareFunction=bh,s.needsUpdate=!0),s}function qC(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Lc(qf):r=Wf,e.setTexture2D(t||r,n)}function JC(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Zf,n)}function XC(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Lc(Jf):r=jf,e.setTextureCube(t||r,n)}function ZC(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Xf,n)}function jC(s){switch(s){case 5126:return QC;case 35664:return LC;case 35665:return NC;case 35666:return FC;case 35674:return UC;case 35675:return PC;case 35676:return OC;case 5124:case 35670:return kC;case 35667:case 35671:return GC;case 35668:case 35672:return zC;case 35669:case 35673:return HC;case 5125:return VC;case 36294:return KC;case 36295:return YC;case 36296:return WC;case 35678:case 36198:case 36298:case 36306:case 35682:return qC;case 35679:case 36299:case 36307:return JC;case 35680:case 36300:case 36308:case 36293:return XC;case 36289:case 36303:case 36311:case 36292:return ZC}}function $C(s,t){s.uniform1fv(this.addr,t)}function tv(s,t){let e=Aa(t,this.size,2);s.uniform2fv(this.addr,e)}function ev(s,t){let e=Aa(t,this.size,3);s.uniform3fv(this.addr,e)}function iv(s,t){let e=Aa(t,this.size,4);s.uniform4fv(this.addr,e)}function nv(s,t){let e=Aa(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function sv(s,t){let e=Aa(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function rv(s,t){let e=Aa(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function av(s,t){s.uniform1iv(this.addr,t)}function ov(s,t){s.uniform2iv(this.addr,t)}function lv(s,t){s.uniform3iv(this.addr,t)}function cv(s,t){s.uniform4iv(this.addr,t)}function Av(s,t){s.uniform1uiv(this.addr,t)}function hv(s,t){s.uniform2uiv(this.addr,t)}function uv(s,t){s.uniform3uiv(this.addr,t)}function dv(s,t){s.uniform4uiv(this.addr,t)}function fv(s,t,e){let i=this.cache,n=t.length,r=Qc(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Lc(qf):a=Wf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function pv(s,t,e){let i=this.cache,n=t.length,r=Qc(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Zf,r[a])}function gv(s,t,e){let i=this.cache,n=t.length,r=Qc(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Lc(Jf):a=jf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function mv(s,t,e){let i=this.cache,n=t.length,r=Qc(e,n);li(i,r)||(s.uniform1iv(this.addr,r),ci(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Xf,r[a])}function Iv(s){switch(s){case 5126:return $C;case 35664:return tv;case 35665:return ev;case 35666:return iv;case 35674:return nv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return Av;case 36294:return hv;case 36295:return uv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return mv}}function Rf(s,t){s.seq.push(t),s.map[t.id]=t}function xv(s,t,e){let i=s.name,n=i.length;for(Ph.lastIndex=0;;){let r=Ph.exec(i),a=Ph.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Rf(e,c===void 0?new Gh(o,s,t):new zh(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Hh(o),Rf(e,h)),e=h}}}function Df(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function Ev(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function yv(s){Ie._getMatrix(Qf,Ie.workingColorSpace,s);let t=`mat3( ${Qf.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(s)){case Ur:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Lf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ev(s.getShaderSource(t),o)}else return r}function _v(s,t){let e=yv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function Sv(s,t){let e=Bv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Mv(){Ie.getLuminanceCoefficients(wc);let s=wc.x.toFixed(4),t=wc.y.toFixed(4),e=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function bv(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Tv(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Eo(s){return s!==""}function Nf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Vh(s){return s.replace(Rv,Dv)}function Dv(s,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Vh(e)}function Uf(s){return s.replace(Qv,Lv)}function Lv(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Fv(s){return Nv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Pv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Uv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function kv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ov[s.combine]||"ENVMAP_BLENDING_NONE"}function Gv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Fv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",A=Pv(e),h=kv(e),d=wv(e),u=bv(r),f=n.createProgram(),I,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(I=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Eo).join(`
`),I.length>0&&(I+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(I=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+A:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+A:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?de.tonemapping_pars_fragment:"",e.toneMapping!==bn?Sv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,_v("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Eo).join(`
`)),a=Vh(a),a=Nf(a,e),a=Ff(a,e),o=Vh(o),o=Nf(o,e),o=Ff(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,I=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,p=["#define varying in",e.glslVersion===le?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===le?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let C=g+I+a,v=g+p+o,x=Df(n,n.VERTEX_SHADER,C),_=Df(n,n.FRAGMENT_SHADER,v);n.attachShader(f,x),n.attachShader(f,_),e.index0AttributeName!==void 0?n.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(f,0,"position"),n.linkProgram(f);function y(S){if(s.debug.checkShaderErrors){let b=n.getProgramInfoLog(f)||"",Q=n.getShaderInfoLog(x)||"",T=n.getShaderInfoLog(_)||"",R=b.trim(),L=Q.trim(),F=T.trim(),N=!0,H=!0;if(n.getProgramParameter(f,n.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,f,x,_);else{let z=Lf(n,x,"vertex"),V=Lf(n,_,"fragment");jt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(f,n.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+R+`
`+z+`
`+V)}else R!==""?$t("WebGLProgram: Program Info Log:",R):(L===""||F==="")&&(H=!1);H&&(S.diagnostics={runnable:N,programLog:R,vertexShader:{log:L,prefix:I},fragmentShader:{log:F,prefix:p}})}n.deleteShader(x),n.deleteShader(_),m=new la(n,f),E=Tv(n,f)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let E;this.getAttributes=function(){return E===void 0&&y(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=n.getProgramParameter(f,Cv)),B},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=x,this.fragmentShader=_,this}function Hv(s){return s===di||s===Ar||s===hr}function Vv(s,t,e,i,n,r){let a=new za,o=new Kh,l=new Set,c=[],A=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,E,B,S,b,Q){let T=S.fog,R=b.geometry,L=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?S.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,N=t.get(m.envMap||L,F),H=d[m.type],z=i.precision;m.precision!==null&&(z=i.getMaxPrecision(m.precision),z!==m.precision&&$t("WebGLProgram.getParameters:",m.precision,"not supported, using",z,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Z=V!==void 0?V.length:0,st=0;R.morphAttributes.position!==void 0&&(st=1),R.morphAttributes.normal!==void 0&&(st=2),R.morphAttributes.color!==void 0&&(st=3);let _t,J,$,rt;if(H){let St=Qn[H];_t=St.vertexShader,J=St.fragmentShader}else{_t=m.vertexShader,J=m.fragmentShader;let St=o.getVertexShaderStage(m),ue=o.getFragmentShaderStage(m);o.update(m,St,ue),$=St.id,rt=ue.id}let ut=s.getRenderTarget(),at=s.state.buffers.depth.getReversed(),wt=b.isInstancedMesh===!0,ce=b.isBatchedMesh===!0,Dt=!!m.map,Yt=!!m.matcap,Ut=!!N,j=Ut&&N.isPMREMTexture===!0,ft=!!m.aoMap,dt=!!m.lightMap,Rt=!!m.bumpMap&&m.wireframe===!1,gt=!!m.normalMap,re=!!m.displacementMap,Lt=!!m.emissiveMap,oe=!!m.metalnessMap,pe=!!m.roughnessMap,ye=m.anisotropy>0,G=m.clearcoat>0,Ve=m.diffuseRoughness>0,Ae=m.dispersion>0,Le=m.retroreflectivity>0,mt=m.iridescence>0,qe=m.sheen>0,Jt=m.transmission>0,ne=ye&&!!m.anisotropyMap,D=G&&!!m.clearcoatMap,M=G&&!!m.clearcoatNormalMap,K=G&&!!m.clearcoatRoughnessMap,ot=Ve&&!!m.diffuseRoughnessMap,nt=mt&&!!m.iridescenceMap,It=mt&&!!m.iridescenceThicknessMap,Ct=qe&&!!m.sheenColorMap,et=qe&&!!m.sheenRoughnessMap,it=!!m.specularMap,xt=!!m.specularColorMap,Qt=!!m.specularIntensityMap,U=Jt&&!!m.transmissionMap,tt=Jt&&!!m.thicknessMap,lt=!!m.gradientMap,pt=!!m.alphaMap,yt=m.alphaTest>0,Bt=!!m.alphaHash,te=!!m.extensions,ct=bn;m.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ct=s.toneMapping);let he=j?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ot={shaderID:H,shaderType:m.type,shaderName:m.name,vertexShader:_t,fragmentShader:J,defines:m.defines,customVertexShaderID:$,customFragmentShaderID:rt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:z,batching:ce,batchingColor:ce&&b._colorsTexture!==null,instancing:wt,instancingColor:wt&&b.instanceColor!==null,instancingMorph:wt&&b.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Dt,matcap:Yt,envMap:Ut,envMapMode:Ut&&N.mapping,envMapPMREM:j,envMapMaxLod:j?he.length-1:null,envMapSize:j?he[0].width:null,aoMap:ft,lightMap:dt,bumpMap:Rt,normalMap:gt,displacementMap:re,emissiveMap:Lt,normalMapObjectSpace:gt&&m.normalMapType===ef,normalMapTangentSpace:gt&&m.normalMapType===Sh,packedNormalMap:gt&&m.normalMapType===Sh&&Hv(m.normalMap.format),metalnessMap:oe,roughnessMap:pe,anisotropy:ye,anisotropyMap:ne,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:K,diffuseRoughness:Ve,diffuseRoughnessMap:ot,dispersion:Ae,retroreflection:Le,iridescence:mt,iridescenceMap:nt,iridescenceThicknessMap:It,sheen:qe,sheenColorMap:Ct,sheenRoughnessMap:et,specularMap:it,specularColorMap:xt,specularIntensityMap:Qt,transmission:Jt,transmissionMap:U,thicknessMap:tt,gradientMap:lt,opaque:m.transparent===!1&&m.blending===qr&&m.alphaToCoverage===!1,alphaMap:pt,alphaTest:yt,alphaHash:Bt,combine:m.combine,mapUv:Dt&&u(m.map.channel),aoMapUv:ft&&u(m.aoMap.channel),lightMapUv:dt&&u(m.lightMap.channel),bumpMapUv:Rt&&u(m.bumpMap.channel),normalMapUv:gt&&u(m.normalMap.channel),displacementMapUv:re&&u(m.displacementMap.channel),emissiveMapUv:Lt&&u(m.emissiveMap.channel),metalnessMapUv:oe&&u(m.metalnessMap.channel),roughnessMapUv:pe&&u(m.roughnessMap.channel),anisotropyMapUv:ne&&u(m.anisotropyMap.channel),clearcoatMapUv:D&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:It&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:et&&u(m.sheenRoughnessMap.channel),specularMapUv:it&&u(m.specularMap.channel),specularColorMapUv:xt&&u(m.specularColorMap.channel),specularIntensityMapUv:Qt&&u(m.specularIntensityMap.channel),transmissionMapUv:U&&u(m.transmissionMap.channel),thicknessMapUv:tt&&u(m.thicknessMap.channel),alphaMapUv:pt&&u(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(gt||ye),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!R.attributes.uv&&(Dt||pt),fog:!!T,useFog:m.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&gt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:at,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:st,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:Q.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Dt&&m.map.isVideoTexture===!0&&Ie.getTransfer(m.map.colorSpace)===Me,decodeVideoTextureEmissive:Lt&&m.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(m.emissiveMap.colorSpace)===Me,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===be,flipSided:m.side===ai,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:te&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&m.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function I(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let B in m.defines)E.push(B),E.push(m.defines[B]);return m.isRawShaderMaterial===!1&&(p(E,m),g(E,m)),E.push(m.customProgramCacheKey),E.join()}function p(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function g(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function C(m){let E=d[m.type],B;if(E){let S=Qn[E];B=xf.clone(S.uniforms)}else B=m.uniforms;return B}function v(m,E){let B=A.get(E);return B!==void 0?++B.usedTimes:(B=new Gv(s,E,m,n),c.push(B),A.set(E,B)),B}function x(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),A.delete(m.cacheKey),m.destroy()}}function _(m){o.remove(m)}function y(){o.dispose()}return{getParameters:f,getProgramCacheKey:I,getUniforms:C,acquireProgram:v,releaseProgram:x,releaseShaderCache:_,programs:c,dispose:y}}function Kv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Yv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Of(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function kf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,f,I,p,g){let C=s[t];return C===void 0?(C={id:d.id,object:d,geometry:u,material:f,materialVariant:a(d),groupOrder:I,renderOrder:d.renderOrder,z:p,group:g},s[t]=C):(C.id=d.id,C.object=d,C.geometry=u,C.material=f,C.materialVariant=a(d),C.groupOrder=I,C.renderOrder=d.renderOrder,C.z=p,C.group=g),t++,C}function l(d,u,f,I,p,g,C){C.reversedDepth===!0&&(p=-p);let v=o(d,u,f,I,p,g);f.transmission>0?i.push(v):f.transparent===!0?n.push(v):e.push(v)}function c(d,u,f,I,p,g){let C=o(d,u,f,I,p,g);f.transmission>0?i.unshift(C):f.transparent===!0?n.unshift(C):e.unshift(C)}function A(d,u){e.length>1&&e.sort(d||Yv),i.length>1&&i.sort(u||Of),n.length>1&&n.sort(u||Of)}function h(){for(let d=t,u=s.length;d<u;d++){let f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:h,sort:A}}function Wv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new kf,s.set(i,[a])):n>=r.length?(a=new kf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function qv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new qt};break;case"SpotLight":e={position:new P,direction:new P,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Jv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function Zv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jv(s){let t=new qv,e=Jv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new P,r=new ge,a=new ge;function o(c){let A=0,h=0,d=0,u=0,f=0,I=0,p=0,g=0,C=0,v=0,x=0,_=0,y=0,m=0,E=0,B=0;c.sort(Zv);for(let b=0,Q=c.length;b<Q;b++){let T=c[b],R=T.color,L=T.intensity,F=T.distance,N=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===di?N=T.shadow.map.texture:N=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)A+=R.r*L,h+=R.g*L,d+=R.b*L;else if(T.isSunLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,V=e.get(T);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[f]=V,i.sunShadowMap[f]=N;let Z=z.getViewportCount();for(let st=0;st<Z;st++)i.sunShadowMatrix[I+st]=z.getMatrix(st),i.sunShadowCascade[I+st]=z._cascadeData[st];I+=Z,f++}i.sun[u]=H,u++}else if(T.isDirectionalLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let z=T.shadow,V=e.get(T);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.directionalShadow[p]=V,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=T.shadow.matrix,_++}i.directional[p]=H,p++}else if(T.isSpotLight){let H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(R).multiplyScalar(L),H.distance=F,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,i.spot[C]=H;let z=T.shadow;if(T.map&&(i.spotLightMap[E]=T.map,E++,z.updateMatrices(T),T.castShadow&&B++),i.spotLightMatrix[C]=z.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,i.spotShadow[C]=V,i.spotShadowMap[C]=N,m++}C++}else if(T.isRectAreaLight){let H=t.get(T);H.color.copy(R).multiplyScalar(L),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),i.rectArea[v]=H,v++}else if(T.isPointLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let z=T.shadow,V=e.get(T);V.shadowIntensity=z.intensity,V.shadowBias=z.bias,V.shadowNormalBias=z.normalBias,V.shadowRadius=z.radius,V.shadowMapSize=z.mapSize,V.shadowCameraNear=z.camera.near,V.shadowCameraFar=z.camera.far,i.pointShadow[g]=V,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=T.shadow.matrix,y++}i.point[g]=H,g++}else if(T.isHemisphereLight){let H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(L),H.groundColor.copy(T.groundColor).multiplyScalar(L),i.hemi[x]=H,x++}}v>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=A,i.ambient[1]=h,i.ambient[2]=d;let S=i.hash;(S.sunLength!==u||S.directionalLength!==p||S.pointLength!==g||S.spotLength!==C||S.rectAreaLength!==v||S.hemiLength!==x||S.numSunShadows!==f||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==m||S.numSpotMaps!==E)&&(i.sun.length=u,i.directional.length=p,i.spot.length=C,i.rectArea.length=v,i.point.length=g,i.hemi.length=x,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=I,i.sunShadowCascade.length=I,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+E-B,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=B,S.sunLength=u,S.directionalLength=p,S.pointLength=g,S.spotLength=C,S.rectAreaLength=v,S.hemiLength=x,S.numSunShadows=f,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=m,S.numSpotMaps=E,i.version=Xv++)}function l(c,A){let h=0,d=0,u=0,f=0,I=0,p=0,g=A.matrixWorldInverse;for(let C=0,v=c.length;C<v;C++){let x=c[C];if(x.isSunLight){let _=i.sun[h];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),h++}else if(x.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(x.isSpotLight){let _=i.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){let _=i.rectArea[I];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),I++}else if(x.isPointLight){let _=i.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let _=i.hemi[p];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:i}}function Gf(s){let t=new jv(s),e=[],i=[],n=[];function r(h){A.camera=h,e.length=0,i.length=0,n.length=0}function a(h){h.isLightProbeGrid?n.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),n.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let A={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:A,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function $v(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Gf(s),t.set(n,[o])):r>=a.length?(o=new Gf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function sE(s,t,e){let i=new $n,n=new ht,r=new ht,a=new Wt,o=new Yl,l=new Wl,c={},A=e.maxTextureSize,h={[ws]:ai,[ai]:ws,[be]:be},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:tE,fragmentShader:eE}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let f=new Ee;f.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let I=new kt(f,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let g=this.type;this.render=function(y,m,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||y.length===0)return;this.type===Fd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let B=s.getRenderTarget(),S=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),Q=s.state;Q.setBlending(ir),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let T=g!==this.type;T&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(L=>L.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,L=y.length;R<L;R++){let F=y[R],N=F.shadow;if(N===void 0){$t("WebGLShadowMap:",F,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;n.copy(N.mapSize);let H=N.getFrameExtents();n.multiply(H),r.copy(N.mapSize),(n.x>A||n.y>A)&&(n.x>A&&(r.x=Math.floor(A/H.x),n.x=r.x*H.x,N.mapSize.x=r.x),n.y>A&&(r.y=Math.floor(A/H.y),n.y=r.y*H.y,N.mapSize.y=r.y));let z=s.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||T===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Wr){if(F.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ti(n.x,n.y,{format:di,type:Ke,minFilter:Re,magFilter:Re,generateMipmaps:!1}),N.map.texture.name=F.name+".shadowMap",N.map.depthTexture=new es(n.x,n.y,oi),N.map.depthTexture.name=F.name+".shadowMapDepth",N.map.depthTexture.format=Sn,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=we,N.map.depthTexture.magFilter=we}else F.isPointLight?(N.map=new yo(n.x),N.map.depthTexture=new Xa(n.x,mn)):(N.map=new Ti(n.x,n.y),N.map.depthTexture=new es(n.x,n.y,mn)),N.map.depthTexture.name=F.name+".shadowMap",N.map.depthTexture.format=Sn,this.type===po?(N.map.depthTexture.compareFunction=z?wh:Mh,N.map.depthTexture.minFilter=Re,N.map.depthTexture.magFilter=Re):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=we,N.map.depthTexture.magFilter=we);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==n.x||N.map.height!==n.y)&&N.map.setSize(n.x,n.y);let V=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();F.isPointLight!==!0&&N.updateMatrices(F,E);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:E.layers;for(let st=0;st<V;st++){let _t=N.getCamera(st);if(F.isPointLight){let J=N.camera,$=N.matrix,rt=F.distance||J.far;rt!==J.far&&(J.far=rt,J.updateProjectionMatrix()),vo.setFromMatrixPosition(F.matrixWorld),J.position.copy(vo),Oh.copy(J.position),Oh.add(iE[st]),J.up.copy(nE[st]),J.lookAt(Oh),J.updateMatrixWorld(),$.makeTranslation(-vo.x,-vo.y,-vo.z),zf.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),N._frustum.setFromProjectionMatrix(zf,J.coordinateSystem,J.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)s.setRenderTarget(N.map,st),s.clear();else{st===0&&(s.setRenderTarget(N.map),s.clear());let J=N.getViewport(st);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),Q.viewport(a)}i=N.getFrustum(st),x(m,E,_t,F,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Wr&&C(N,E),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(B,S,b)};function C(y,m){let E=t.update(I);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ti(n.x,n.y,{format:di,type:Ke}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(m,null,E,d,I,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(m,null,E,u,I,null)}function v(y,m,E,B){let S=null,b=E.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(b!==void 0)S=b;else if(S=E.isPointLight===!0?l:o,s.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let Q=S.uuid,T=m.uuid,R=c[Q];R===void 0&&(R={},c[Q]=R);let L=R[T];L===void 0&&(L=S.clone(),R[T]=L,m.addEventListener("dispose",_)),S=L}if(S.visible=m.visible,S.wireframe=m.wireframe,B===Wr?S.side=m.shadowSide!==null?m.shadowSide:m.side:S.side=m.shadowSide!==null?m.shadowSide:h[m.side],S.alphaMap=m.alphaMap,S.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,S.map=m.map,S.clipShadows=m.clipShadows,S.clippingPlanes=m.clippingPlanes,S.clipIntersection=m.clipIntersection,S.displacementMap=m.displacementMap,S.displacementScale=m.displacementScale,S.displacementBias=m.displacementBias,S.wireframeLinewidth=m.wireframeLinewidth,S.linewidth=m.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Q=s.properties.get(S);Q.light=E}return S}function x(y,m,E,B,S,b){if(y.visible===!1)return;if(y.layers.test(S)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===Wr)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,y.matrixWorld);let R=t.update(y),L=y.material;if(Array.isArray(L)){let F=R.groups;for(let N=0,H=F.length;N<H;N++){let z=F[N],V=L[z.materialIndex];if(V&&V.visible){let Z=v(y,V,B,b);y.onBeforeShadow(s,y,m,E,R,Z,z),s.renderBufferDirect(E,null,R,Z,y,z),y.onAfterShadow(s,y,m,E,R,Z,z)}}}else if(L.visible){let F=v(y,L,B,b);y.onBeforeShadow(s,y,m,E,R,F,null),s.renderBufferDirect(E,null,R,F,y,null),y.onAfterShadow(s,y,m,E,R,F,null)}}let T=y.children;for(let R=0,L=T.length;R<L;R++)x(T[R],m,E,B,S,b)}function _(y){y.target.removeEventListener("dispose",_);for(let E in c){let B=c[E],S=y.target.uuid;S in B&&(B[S].dispose(),delete B[S])}}}function rE(s,t){function e(){let U=!1,tt=new Wt,lt=null,pt=new Wt(0,0,0,0);return{setMask:function(yt){lt!==yt&&!U&&(s.colorMask(yt,yt,yt,yt),lt=yt)},setLocked:function(yt){U=yt},setClear:function(yt,Bt,te,ct,he){he===!0&&(yt*=ct,Bt*=ct,te*=ct),tt.set(yt,Bt,te,ct),pt.equals(tt)===!1&&(s.clearColor(yt,Bt,te,ct),pt.copy(tt))},reset:function(){U=!1,lt=null,pt.set(-1,0,0,0)}}}function i(){let U=!1,tt=!1,lt=null,pt=null,yt=null;return{setReversed:function(Bt){if(tt!==Bt){let te=t.get("EXT_clip_control");Bt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),tt=Bt;let ct=yt;yt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(Bt){Bt?at(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(Bt){lt!==Bt&&!U&&(s.depthMask(Bt),lt=Bt)},setFunc:function(Bt){if(tt&&(Bt=df[Bt]),pt!==Bt){switch(Bt){case Bl:s.depthFunc(s.NEVER);break;case Sl:s.depthFunc(s.ALWAYS);break;case Ml:s.depthFunc(s.LESS);break;case Fr:s.depthFunc(s.LEQUAL);break;case wl:s.depthFunc(s.EQUAL);break;case bl:s.depthFunc(s.GEQUAL);break;case Tl:s.depthFunc(s.GREATER);break;case Rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=Bt}},setLocked:function(Bt){U=Bt},setClear:function(Bt){yt!==Bt&&(yt=Bt,tt&&(Bt=1-Bt),s.clearDepth(Bt))},reset:function(){U=!1,lt=null,pt=null,yt=null,tt=!1}}}function n(){let U=!1,tt=null,lt=null,pt=null,yt=null,Bt=null,te=null,ct=null,he=null;return{setTest:function(Ot){U||(Ot?at(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(Ot){tt!==Ot&&!U&&(s.stencilMask(Ot),tt=Ot)},setFunc:function(Ot,St,ue){(lt!==Ot||pt!==St||yt!==ue)&&(s.stencilFunc(Ot,St,ue),lt=Ot,pt=St,yt=ue)},setOp:function(Ot,St,ue){(Bt!==Ot||te!==St||ct!==ue)&&(s.stencilOp(Ot,St,ue),Bt=Ot,te=St,ct=ue)},setLocked:function(Ot){U=Ot},setClear:function(Ot){he!==Ot&&(s.clearStencil(Ot),he=Ot)},reset:function(){U=!1,tt=null,lt=null,pt=null,yt=null,Bt=null,te=null,ct=null,he=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,A={},h={},d={},u=new WeakMap,f=[],I=null,p=!1,g=null,C=null,v=null,x=null,_=null,y=null,m=null,E=new qt(0,0,0),B=0,S=!1,b=null,Q=null,T=null,R=null,L=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=H>=2);let V=null,Z={},st=s.getParameter(s.SCISSOR_BOX),_t=s.getParameter(s.VIEWPORT),J=new Wt().fromArray(st),$=new Wt().fromArray(_t);function rt(U,tt,lt,pt){let yt=new Uint8Array(4),Bt=s.createTexture();s.bindTexture(U,Bt),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let te=0;te<lt;te++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,yt):s.texImage2D(tt+te,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,yt);return Bt}let ut={};ut[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(Fr),gt(!1),re(lh),at(s.CULL_FACE),dt(ir);function at(U){A[U]!==!0&&(s.enable(U),A[U]=!0)}function wt(U){A[U]!==!1&&(s.disable(U),A[U]=!1)}function ce(U,tt){return U===s.FRAMEBUFFER?d[s.DRAW_FRAMEBUFFER]===tt&&d[s.READ_FRAMEBUFFER]===tt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,tt),d[s.DRAW_FRAMEBUFFER]=tt,d[s.READ_FRAMEBUFFER]=tt,!0):d[U]===tt?!1:(s.bindFramebuffer(U,tt),d[U]=tt,!0)}function Dt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),d[U]||null}function Yt(U,tt){let lt=f,pt=!1;if(U){lt=u.get(tt),lt===void 0&&(lt=[],u.set(tt,lt));let yt=U.textures;if(lt.length!==yt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let Bt=0,te=yt.length;Bt<te;Bt++)lt[Bt]=s.COLOR_ATTACHMENT0+Bt;lt.length=yt.length,pt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,pt=!0);pt&&s.drawBuffers(lt)}function Ut(U){return I!==U?(s.useProgram(U),I=U,!0):!1}let j={[sr]:s.FUNC_ADD,[Ud]:s.FUNC_SUBTRACT,[Pd]:s.FUNC_REVERSE_SUBTRACT};j[Od]=s.MIN,j[rc]=s.MAX;let ft={[kd]:s.ZERO,[bs]:s.ONE,[Gd]:s.SRC_COLOR,[hh]:s.SRC_ALPHA,[Yd]:s.SRC_ALPHA_SATURATE,[Vd]:s.DST_COLOR,[zd]:s.DST_ALPHA,[mo]:s.ONE_MINUS_SRC_COLOR,[uh]:s.ONE_MINUS_SRC_ALPHA,[Kd]:s.ONE_MINUS_DST_COLOR,[Hd]:s.ONE_MINUS_DST_ALPHA,[Wd]:s.CONSTANT_COLOR,[qd]:s.ONE_MINUS_CONSTANT_COLOR,[Jd]:s.CONSTANT_ALPHA,[Xd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(U,tt,lt,pt,yt,Bt,te,ct,he,Ot){if(U===ir){p===!0&&(wt(s.BLEND),p=!1);return}if(p===!1&&(at(s.BLEND),p=!0),U!==nr){if(U!==g||Ot!==S){if((C!==sr||_!==sr)&&(s.blendEquation(s.FUNC_ADD),C=sr,_=sr),Ot)switch(U){case qr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case go:s.blendFunc(s.ONE,s.ONE);break;case ch:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ah:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:jt("WebGLState: Invalid blending: ",U);break}else switch(U){case qr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case go:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ch:jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:jt("WebGLState: Invalid blending: ",U);break}v=null,x=null,y=null,m=null,E.set(0,0,0),B=0,g=U,S=Ot}return}yt=yt||tt,Bt=Bt||lt,te=te||pt,(tt!==C||yt!==_)&&(s.blendEquationSeparate(j[tt],j[yt]),C=tt,_=yt),(lt!==v||pt!==x||Bt!==y||te!==m)&&(s.blendFuncSeparate(ft[lt],ft[pt],ft[Bt],ft[te]),v=lt,x=pt,y=Bt,m=te),(ct.equals(E)===!1||he!==B)&&(s.blendColor(ct.r,ct.g,ct.b,he),E.copy(ct),B=he),g=U,S=!1}function Rt(U,tt){U.side===be?wt(s.CULL_FACE):at(s.CULL_FACE);let lt=U.side===ai;tt&&(lt=!lt),gt(lt),U.blending===qr&&U.transparent===!1?dt(ir):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let pt=U.stencilWrite;o.setTest(pt),pt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),oe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(U){b!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),b=U)}function re(U){U!==Ld?(at(s.CULL_FACE),U!==Q&&(U===lh?s.cullFace(s.BACK):U===Nd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),Q=U}function Lt(U){U!==T&&(N&&s.lineWidth(U),T=U)}function oe(U,tt,lt){U?(at(s.POLYGON_OFFSET_FILL),(R!==tt||L!==lt)&&(R=tt,L=lt,a.getReversed()&&(tt=-tt,lt=-lt),s.polygonOffset(tt,lt))):wt(s.POLYGON_OFFSET_FILL)}function pe(U){U?at(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function ye(U){U===void 0&&(U=s.TEXTURE0+F-1),V!==U&&(s.activeTexture(U),V=U)}function G(U,tt,lt){lt===void 0&&(V===null?lt=s.TEXTURE0+F-1:lt=V);let pt=Z[lt];pt===void 0&&(pt={type:void 0,texture:void 0},Z[lt]=pt),(pt.type!==U||pt.texture!==tt)&&(V!==lt&&(s.activeTexture(lt),V=lt),s.bindTexture(U,tt||ut[U]),pt.type=U,pt.texture=tt)}function Ve(){let U=Z[V];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ae(){try{s.compressedTexImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function Le(){try{s.compressedTexImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function mt(){try{s.texSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function qe(){try{s.texSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function Jt(){try{s.compressedTexSubImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function ne(){try{s.compressedTexSubImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function D(){try{s.texStorage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function M(){try{s.texStorage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function K(){try{s.texImage2D(...arguments)}catch(U){jt("WebGLState:",U)}}function ot(){try{s.texImage3D(...arguments)}catch(U){jt("WebGLState:",U)}}function nt(U){return h[U]!==void 0?h[U]:s.getParameter(U)}function It(U,tt){h[U]!==tt&&(s.pixelStorei(U,tt),h[U]=tt)}function Ct(U){J.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function et(U){$.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function it(U,tt){let lt=c.get(tt);lt===void 0&&(lt=new WeakMap,c.set(tt,lt));let pt=lt.get(U);pt===void 0&&(pt=s.getUniformBlockIndex(tt,U.name),s.uniformBlockBinding(tt,pt,pt),lt.set(U,pt))}function xt(U,tt,lt){let yt=c.get(tt).get(U);l[yt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,yt,lt),l[yt]=lt)}function Qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),A={},h={},V=null,Z={},d={},l={},u=new WeakMap,f=[],I=null,p=!1,g=null,C=null,v=null,x=null,_=null,y=null,m=null,E=new qt(0,0,0),B=0,S=!1,b=null,Q=null,T=null,R=null,L=null,J.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:wt,bindFramebuffer:ce,getBoundFramebuffer:Dt,drawBuffers:Yt,useProgram:Ut,setBlending:dt,setMaterial:Rt,setFlipSided:gt,setCullFace:re,setLineWidth:Lt,setPolygonOffset:oe,setScissorTest:pe,activeTexture:ye,bindTexture:G,unbindTexture:Ve,compressedTexImage2D:Ae,compressedTexImage3D:Le,texImage2D:K,texImage3D:ot,pixelStorei:It,getParameter:nt,updateUBOMapping:it,uniformBlockBinding:xt,texStorage2D:D,texStorage3D:M,texSubImage2D:mt,texSubImage3D:qe,compressedTexSubImage2D:Jt,compressedTexSubImage3D:ne,scissor:Ct,viewport:et,reset:Qt}}function aE(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,A=new WeakMap,h=new Set,d,u=new WeakMap,f=new Set,I=new FinalizationRegistry(D=>f.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,M){return p?new OffscreenCanvas(D,M):ka("canvas")}function C(D,M,K){let ot=1,nt=ne(D);if((nt.width>K||nt.height>K)&&(ot=K/Math.max(nt.width,nt.height)),ot<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let It=Math.floor(ot*nt.width),Ct=Math.floor(ot*nt.height);d===void 0&&(d=g(It,Ct));let et=M?g(It,Ct):d;return et.width=It,et.height=Ct,et.getContext("2d").drawImage(D,0,0,It,Ct),$t("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+It+"x"+Ct+")."),et}else return"data"in D&&$t("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),D;return D}function v(D){return D.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function x(D){s.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(D,M,K,ot,nt,It=!1){if(D!==null){if(s[D]!==void 0)return s[D];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ct;ot&&(Ct=t.get("EXT_texture_norm16"),Ct||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=M;if(M===s.RED&&(K===s.FLOAT&&(et=s.R32F),K===s.HALF_FLOAT&&(et=s.R16F),K===s.UNSIGNED_BYTE&&(et=s.R8),K===s.UNSIGNED_SHORT&&Ct&&(et=Ct.R16_EXT),K===s.SHORT&&Ct&&(et=Ct.R16_SNORM_EXT)),M===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(et=s.R8UI),K===s.UNSIGNED_SHORT&&(et=s.R16UI),K===s.UNSIGNED_INT&&(et=s.R32UI),K===s.BYTE&&(et=s.R8I),K===s.SHORT&&(et=s.R16I),K===s.INT&&(et=s.R32I)),M===s.RG&&(K===s.FLOAT&&(et=s.RG32F),K===s.HALF_FLOAT&&(et=s.RG16F),K===s.UNSIGNED_BYTE&&(et=s.RG8),K===s.UNSIGNED_SHORT&&Ct&&(et=Ct.RG16_EXT),K===s.SHORT&&Ct&&(et=Ct.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(et=s.RG8UI),K===s.UNSIGNED_SHORT&&(et=s.RG16UI),K===s.UNSIGNED_INT&&(et=s.RG32UI),K===s.BYTE&&(et=s.RG8I),K===s.SHORT&&(et=s.RG16I),K===s.INT&&(et=s.RG32I)),M===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(et=s.RGB8UI),K===s.UNSIGNED_SHORT&&(et=s.RGB16UI),K===s.UNSIGNED_INT&&(et=s.RGB32UI),K===s.BYTE&&(et=s.RGB8I),K===s.SHORT&&(et=s.RGB16I),K===s.INT&&(et=s.RGB32I)),M===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),K===s.UNSIGNED_INT&&(et=s.RGBA32UI),K===s.BYTE&&(et=s.RGBA8I),K===s.SHORT&&(et=s.RGBA16I),K===s.INT&&(et=s.RGBA32I)),M===s.RGB&&(K===s.UNSIGNED_SHORT&&Ct&&(et=Ct.RGB16_EXT),K===s.SHORT&&Ct&&(et=Ct.RGB16_SNORM_EXT),K===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),K===s.UNSIGNED_INT_10F_11F_11F_REV&&(et=s.R11F_G11F_B10F)),M===s.RGBA){let it=It?Ur:Ie.getTransfer(nt);K===s.FLOAT&&(et=s.RGBA32F),K===s.HALF_FLOAT&&(et=s.RGBA16F),K===s.UNSIGNED_BYTE&&(et=it===Me?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT&&Ct&&(et=Ct.RGBA16_EXT),K===s.SHORT&&Ct&&(et=Ct.RGBA16_SNORM_EXT),K===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function m(D,M){let K;return D?M===null||M===mn||M===rr?K=s.DEPTH24_STENCIL8:M===oi?K=s.DEPTH32F_STENCIL8:M===ss&&(K=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mn||M===rr?K=s.DEPTH_COMPONENT24:M===oi?K=s.DEPTH_COMPONENT32F:M===ss&&(K=s.DEPTH_COMPONENT16),K}function E(D,M){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==we&&D.minFilter!==Re?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function B(D){let M=new WeakRef(D);i.get(D).__ref=M,f.add(M),I.register(D,M,M)}function S(D){let M=i.get(D).__ref;M!==void 0&&(f.delete(M),I.unregister(M))}function b(D){T(D.target)}function Q(D){R(D.target)}function T(D){D.removeEventListener("dispose",b),S(D),F(D),D.isVideoTexture&&A.delete(D),D.isHTMLTexture&&h.delete(D)}function R(D){D.removeEventListener("dispose",Q),S(D),H(D)}function L(){for(let D of f){let M=D.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):T(M))}f.clear(),h.clear()}function F(D){let M=i.get(D);if(M.__webglInit===void 0)return;let K=D.source,ot=u.get(K);if(ot){let nt=ot[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&N(D),Object.keys(ot).length===0&&u.delete(K)}i.remove(D)}function N(D){let M=i.get(D);s.deleteTexture(M.__webglTexture);let K=D.source,ot=u.get(K);delete ot[M.__cacheKey],a.memory.textures--}function H(D){let M=i.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();let K=D.depthTexture;if(K&&K.renderTarget===D&&T(K),D.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(M.__webglFramebuffer[nt]))for(let It=0;It<M.__webglFramebuffer[nt].length;It++)s.deleteFramebuffer(M.__webglFramebuffer[nt][It]);else s.deleteFramebuffer(M.__webglFramebuffer[nt]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[nt])}else{if(Array.isArray(M.__webglFramebuffer))for(let nt=0;nt<M.__webglFramebuffer.length;nt++)s.deleteFramebuffer(M.__webglFramebuffer[nt]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let nt=0;nt<M.__webglColorRenderbuffer.length;nt++)M.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[nt]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ot=D.textures;for(let nt=0,It=ot.length;nt<It;nt++){let Ct=i.get(ot[nt]);Ct.__webglTexture&&(s.deleteTexture(Ct.__webglTexture),a.memory.textures--),i.remove(ot[nt])}i.remove(D)}let z=0;function V(){z=0}function Z(){return z}function st(D){z=D}function _t(){let D=z;return D>=n.maxTextures&&$t("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),z+=1,D}function J(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function $(D,M){let K=i.get(D);if(D.isVideoTexture&&qe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){let ot=D.image;if(ot===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(K,D,M);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+M)}function rt(D,M){let K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){dt(K,D,M);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+M)}function ut(D,M){let K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){dt(K,D,M);return}e.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+M)}function at(D,M){let K=i.get(D);if(D.version>0&&K.__version!==D.version){Rt(K,D,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+M)}let wt={[nn]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[Dl]:s.MIRRORED_REPEAT},ce={[we]:s.NEAREST,[Jr]:s.NEAREST_MIPMAP_NEAREST,[Eh]:s.NEAREST_MIPMAP_LINEAR,[Re]:s.LINEAR,[$d]:s.LINEAR_MIPMAP_NEAREST,[si]:s.LINEAR_MIPMAP_LINEAR},Dt={[sf]:s.NEVER,[bh]:s.ALWAYS,[rf]:s.LESS,[Mh]:s.LEQUAL,[af]:s.EQUAL,[wh]:s.GEQUAL,[of]:s.GREATER,[lf]:s.NOTEQUAL};function Yt(D,M){let K=M.magFilter,ot=M.minFilter;if(M.type===oi&&M.format!==Sn&&M.format!==Rn&&t.has("OES_texture_float_linear")===!1&&((K!==we||ot!==we&&ot!==Jr)&&_n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=we,ot=ot!==we&&ot!==Re&&M.mipmaps.length>0?Jr:we),s.texParameteri(D,s.TEXTURE_WRAP_S,wt[M.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,wt[M.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,wt[M.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,ce[K]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,ce[ot]),M.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Dt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==Eh&&M.minFilter!==si||M.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ut(D,M){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",b),B(M));let ot=M.source,nt=u.get(ot);nt===void 0&&(nt={},u.set(ot,nt));let It=J(M);if(It!==D.__cacheKey){nt[It]===void 0&&(nt[It]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,K=!0),nt[It].usedTimes++;let Ct=nt[D.__cacheKey];Ct!==void 0&&(nt[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&N(M)),D.__cacheKey=It,D.__webglTexture=nt[It].texture}return K}function j(D,M,K){return Math.floor(Math.floor(D/K)/M)}function ft(D,M,K,ot){let It=D.updateRanges;if(It.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,K,ot,M.data);else{It.sort((Qt,U)=>Qt.start-U.start);let Ct=0;for(let Qt=1;Qt<It.length;Qt++){let U=It[Ct],tt=It[Qt],lt=U.start+U.count,pt=j(tt.start,M.width,4),yt=j(U.start,M.width,4);tt.start<=lt+1&&pt===yt&&j(tt.start+tt.count-1,M.width,4)===pt?U.count=Math.max(U.count,tt.start+tt.count-U.start):(++Ct,It[Ct]=tt)}It.length=Ct+1;let et=e.getParameter(s.UNPACK_ROW_LENGTH),it=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Qt=0,U=It.length;Qt<U;Qt++){let tt=It[Qt],lt=Math.floor(tt.start/4),pt=Math.ceil(tt.count/4),yt=lt%M.width,Bt=Math.floor(lt/M.width),te=pt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(s.TEXTURE_2D,0,yt,Bt,te,ct,K,ot,M.data)}D.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,et),e.pixelStorei(s.UNPACK_SKIP_PIXELS,it),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function dt(D,M,K){let ot=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ot=s.TEXTURE_3D);let nt=Ut(D,M),It=M.source;e.bindTexture(ot,D.__webglTexture,s.TEXTURE0+K);let Ct=i.get(It);if(It.version!==Ct.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+K),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ct=Ie.getPrimaries(Ie.workingColorSpace),he=M.colorSpace===je?null:Ie.getPrimaries(M.colorSpace),Ot=M.colorSpace===je||ct===he?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let it=C(M.image,!1,n.maxTextureSize);it=Jt(M,it);let xt=r.convert(M.format,M.colorSpace),Qt=r.convert(M.type),U=y(M.internalFormat,xt,Qt,M.normalized,M.colorSpace,M.isVideoTexture);Yt(ot,M);let tt,lt=M.mipmaps,pt=M.isVideoTexture!==!0,yt=Ct.__version===void 0||nt===!0,Bt=It.dataReady,te=E(M,it);if(M.isDepthTexture)U=m(M.format===Rn,M.type),yt&&(pt?e.texStorage2D(s.TEXTURE_2D,1,U,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,U,it.width,it.height,0,xt,Qt,null));else if(M.isDataTexture)if(lt.length>0){pt&&yt&&e.texStorage2D(s.TEXTURE_2D,te,U,lt[0].width,lt[0].height);for(let ct=0,he=lt.length;ct<he;ct++)tt=lt[ct],pt?Bt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,tt.width,tt.height,xt,Qt,tt.data):e.texImage2D(s.TEXTURE_2D,ct,U,tt.width,tt.height,0,xt,Qt,tt.data);M.generateMipmaps=!1}else pt?(yt&&e.texStorage2D(s.TEXTURE_2D,te,U,it.width,it.height),Bt&&ft(M,it,xt,Qt)):e.texImage2D(s.TEXTURE_2D,0,U,it.width,it.height,0,xt,Qt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pt&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,U,lt[0].width,lt[0].height,it.depth);for(let ct=0,he=lt.length;ct<he;ct++)if(tt=lt[ct],M.format!==Pe)if(xt!==null)if(pt){if(Bt)if(M.layerUpdates.size>0){let Ot=Fh(tt.width,tt.height,M.format,M.type);for(let St of M.layerUpdates){let ue=tt.data.subarray(St*Ot/tt.data.BYTES_PER_ELEMENT,(St+1)*Ot/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,St,tt.width,tt.height,1,xt,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,it.depth,xt,tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,U,tt.width,tt.height,it.depth,0,tt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Bt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,it.depth,xt,Qt,tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,U,tt.width,tt.height,it.depth,0,xt,Qt,tt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pt&&yt&&e.texStorage2D(s.TEXTURE_2D,te,U,lt[0].width,lt[0].height);for(let ct=0,he=lt.length;ct<he;ct++)tt=lt[ct],M.format!==Pe?xt!==null?pt?Bt&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,tt.width,tt.height,xt,tt.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,U,tt.width,tt.height,0,tt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Bt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,tt.width,tt.height,xt,Qt,tt.data):e.texImage2D(s.TEXTURE_2D,ct,U,tt.width,tt.height,0,xt,Qt,tt.data)}else if(M.isDataArrayTexture)if(pt){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,te,U,it.width,it.height,it.depth),Bt)if(M.layerUpdates.size>0){let ct=Fh(it.width,it.height,M.format,M.type);for(let he of M.layerUpdates){let Ot=it.data.subarray(he*ct/it.data.BYTES_PER_ELEMENT,(he+1)*ct/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,he,it.width,it.height,1,xt,Qt,Ot)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,xt,Qt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,it.width,it.height,it.depth,0,xt,Qt,it.data);else if(M.isData3DTexture)pt?(yt&&e.texStorage3D(s.TEXTURE_3D,te,U,it.width,it.height,it.depth),Bt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,xt,Qt,it.data)):e.texImage3D(s.TEXTURE_3D,0,U,it.width,it.height,it.depth,0,xt,Qt,it.data);else if(M.isFramebufferTexture){if(yt)if(pt)e.texStorage2D(s.TEXTURE_2D,te,U,it.width,it.height);else{let ct=it.width,he=it.height;for(let Ot=0;Ot<te;Ot++)e.texImage2D(s.TEXTURE_2D,Ot,U,ct,he,0,xt,Qt,null),ct>>=1,he>>=1}}else if(M.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==ct){ct.appendChild(it),h.add(M),ct.onpaint=ue=>{let ei=ue.changedElements;for(let on of h)ei.includes(on.image)&&(on.needsUpdate=!0)},ct.requestPaint();return}let he;try{he=ct.getElementImageDefaultSize(it)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;ct.requestPaint();return}let Ot=Math.ceil(he.width),St=Math.ceil(he.height);if(Ot===0||St===0)return;(yt||D.__width!==Ot||D.__height!==St)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ot,St,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Ot,D.__height=St),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,it,{width:Ot,height:St}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(pt&&yt){let ct=ne(lt[0]);e.texStorage2D(s.TEXTURE_2D,te,U,ct.width,ct.height)}for(let ct=0,he=lt.length;ct<he;ct++)tt=lt[ct],pt?Bt&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,xt,Qt,tt):e.texImage2D(s.TEXTURE_2D,ct,U,xt,Qt,tt);M.generateMipmaps=!1}else if(pt){if(yt){let ct=ne(it);e.texStorage2D(s.TEXTURE_2D,te,U,ct.width,ct.height)}Bt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Qt,it)}else e.texImage2D(s.TEXTURE_2D,0,U,xt,Qt,it);v(M)&&M.mipmapsAutoUpdate===!0&&x(ot),Ct.__version=It.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function Rt(D,M,K){if(M.image.length!==6)return;let ot=Ut(D,M),nt=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+K);let It=i.get(nt);if(nt.version!==It.__version||ot===!0){e.activeTexture(s.TEXTURE0+K);let Ct=Ie.getPrimaries(Ie.workingColorSpace),et=M.colorSpace===je?null:Ie.getPrimaries(M.colorSpace),it=M.colorSpace===je||Ct===et?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let xt=M.isCompressedTexture||M.image[0].isCompressedTexture,Qt=M.image[0]&&M.image[0].isDataTexture,U=[];for(let St=0;St<6;St++)!xt&&!Qt?U[St]=C(M.image[St],!0,n.maxCubemapSize):U[St]=Qt?M.image[St].image:M.image[St],U[St]=Jt(M,U[St]);let tt=U[0],lt=r.convert(M.format,M.colorSpace),pt=r.convert(M.type),yt=y(M.internalFormat,lt,pt,M.normalized,M.colorSpace),Bt=M.isVideoTexture!==!0,te=It.__version===void 0||ot===!0,ct=nt.dataReady,he=E(M,tt);Yt(s.TEXTURE_CUBE_MAP,M);let Ot;if(M.isDepthTexture){if(yt=m(M.format===Rn,M.type),te)if(Bt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,tt.width,tt.height,0,lt,pt,null)}else if(xt){Bt&&te&&e.texStorage2D(s.TEXTURE_CUBE_MAP,he,yt,tt.width,tt.height);for(let St=0;St<6;St++){Ot=U[St].mipmaps;for(let ue=0;ue<Ot.length;ue++){let ei=Ot[ue];M.format!==Pe?lt!==null?Bt?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,0,0,ei.width,ei.height,lt,ei.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,yt,ei.width,ei.height,0,ei.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,0,0,ei.width,ei.height,lt,pt,ei.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue,yt,ei.width,ei.height,0,lt,pt,ei.data)}}}else{if(Ot=M.mipmaps,Bt&&te){Ot.length>0&&he++;let St=ne(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,he,yt,St.width,St.height)}for(let St=0;St<6;St++)if(Qt){Bt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,U[St].width,U[St].height,lt,pt,U[St].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,U[St].width,U[St].height,0,lt,pt,U[St].data);for(let ue=0;ue<Ot.length;ue++){let on=Ot[ue].image[St].image;Bt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,0,0,on.width,on.height,lt,pt,on.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,yt,on.width,on.height,0,lt,pt,on.data)}}else{Bt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,lt,pt,U[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,lt,pt,U[St]);for(let ue=0;ue<Ot.length;ue++){let ei=Ot[ue];Bt?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,0,0,lt,pt,ei.image[St]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+St,ue+1,yt,lt,pt,ei.image[St])}}}v(M)&&M.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),It.__version=nt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function gt(D,M,K,ot,nt,It){let Ct=r.convert(K.format,K.colorSpace),et=r.convert(K.type),it=y(K.internalFormat,Ct,et,K.normalized,K.colorSpace),xt=i.get(M),Qt=i.get(K);if(Qt.__renderTarget=M,!xt.__hasExternalTextures){let U=Math.max(1,M.width>>It),tt=Math.max(1,M.height>>It);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,It,it,U,tt,M.depth,0,Ct,et,null):e.texImage2D(nt,It,it,U,tt,0,Ct,et,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,nt,Qt.__webglTexture,0,Le(M)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,nt,Qt.__webglTexture,It),e.bindFramebuffer(s.FRAMEBUFFER,null)}function re(D,M,K){if(s.bindRenderbuffer(s.RENDERBUFFER,D),M.depthBuffer){let ot=M.depthTexture,nt=ot&&ot.isDepthTexture?ot.type:null,It=m(M.stencilBuffer,nt),Ct=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(M),It,M.width,M.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(M),It,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,It,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ct,s.RENDERBUFFER,D)}else{let ot=M.textures;for(let nt=0;nt<ot.length;nt++){let It=ot[nt],Ct=r.convert(It.format,It.colorSpace),et=r.convert(It.type),it=y(It.internalFormat,Ct,et,It.normalized,It.colorSpace);mt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Le(M),it,M.width,M.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,Le(M),it,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,it,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(D,M,K){let ot=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(M.depthTexture);nt.__renderTarget=M;let It=ot?M.depthTexture.image[0]:M.depthTexture.image;(!nt.__webglTexture||It.width!==M.width||It.height!==M.height)&&(It.width=M.width,It.height=M.height,M.depthTexture.needsUpdate=!0),ot?at(M.depthTexture,0):$(M.depthTexture,0);let Ct=nt.__webglTexture,et=Le(M),it=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+K:s.TEXTURE_2D,xt=M.depthTexture.format===Rn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Sn)mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,it,Ct,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,xt,it,Ct,0);else if(M.depthTexture.format===Rn)mt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,it,Ct,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,xt,it,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(D){let M=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let ot=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ot){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ot.removeEventListener("dispose",nt)};ot.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=ot}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(K)for(let ot=0;ot<6;ot++)Lt(M.__webglFramebuffer[ot],D,ot);else D.texture.mipmaps.length>0?Lt(M.__webglFramebuffer[0],D,0):Lt(M.__webglFramebuffer,D,0);else if(K){M.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[ot]),M.__webglDepthbuffer[ot]===void 0)M.__webglDepthbuffer[ot]=s.createRenderbuffer(),re(M.__webglDepthbuffer[ot],D,!1);else{let nt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=M.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,It),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,It)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),re(M.__webglDepthbuffer,D,!1);else{let nt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,It),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,It)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(D,M,K){let ot=i.get(D);M!==void 0&&gt(ot.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&oe(D)}function ye(D){let M=D.texture,K=i.get(D),ot=i.get(M);D.addEventListener("dispose",Q),B(D);let nt=D.textures,It=D.isWebGLCubeRenderTarget===!0,Ct=nt.length>1;if(Ct||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=M.version,a.memory.textures++),It){K.__webglFramebuffer=[];for(let et=0;et<6;et++)if(M.mipmaps.length>0){K.__webglFramebuffer[et]=[];for(let it=0;it<M.mipmaps.length;it++)K.__webglFramebuffer[et][it]=s.createFramebuffer()}else K.__webglFramebuffer[et]=s.createFramebuffer()}else{if(M.mipmaps.length>0){K.__webglFramebuffer=[];for(let et=0;et<M.mipmaps.length;et++)K.__webglFramebuffer[et]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ct)for(let et=0,it=nt.length;et<it;et++){let xt=i.get(nt[et]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),a.memory.textures++)}if(D.samples>0&&mt(D)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let et=0;et<nt.length;et++){let it=nt[et];K.__webglColorRenderbuffer[et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[et]);let xt=r.convert(it.format,it.colorSpace),Qt=r.convert(it.type),U=y(it.internalFormat,xt,Qt,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),tt=Le(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,U,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+et,s.RENDERBUFFER,K.__webglColorRenderbuffer[et])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),re(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(It){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),Yt(s.TEXTURE_CUBE_MAP,M);for(let et=0;et<6;et++)if(M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)gt(K.__webglFramebuffer[et][it],D,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,it);else gt(K.__webglFramebuffer[et],D,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);v(M)?x(s.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let et=0,it=nt.length;et<it;et++){let xt=nt[et],Qt=i.get(xt),U=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,Qt.__webglTexture),Yt(U,xt),gt(K.__webglFramebuffer,D,xt,s.COLOR_ATTACHMENT0+et,U,0),v(xt)&&x(U)}e.unbindTexture()}else{let et=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),Yt(et,M),M.mipmaps.length>0)for(let it=0;it<M.mipmaps.length;it++)gt(K.__webglFramebuffer[it],D,M,s.COLOR_ATTACHMENT0,et,it);else gt(K.__webglFramebuffer,D,M,s.COLOR_ATTACHMENT0,et,0);v(M)?x(et):M.mipmaps.length>0&&s.texParameteri(et,s.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&oe(D)}function G(D){let M=D.textures;for(let K=0,ot=M.length;K<ot;K++){let nt=M[K];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let It=_(D),Ct=i.get(nt).__webglTexture;e.bindTexture(It,Ct),x(It),e.unbindTexture()}}}let Ve=[];function Ae(D){if(D.samples>0){if(mt(D)===!1){let M=D.textures,K=D.width,ot=D.height,nt=s.COLOR_BUFFER_BIT,It=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=i.get(D),et=M.length>1;if(et)for(let xt=0;xt<M.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let xt=0;xt<M.length;xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);let Qt=i.get(M[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Qt,0)}s.blitFramebuffer(0,0,K,ot,0,0,K,ot,nt,s.NEAREST),l===!0&&(Ve.length=0,Ve.push(s.COLOR_ATTACHMENT0+xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ve.push(It),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),et)for(let xt=0;xt<M.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Ct.__webglColorRenderbuffer[xt]);let Qt=i.get(M[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Qt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let M=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Le(D){return Math.min(n.maxSamples,D.samples)}function mt(D){let M=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function qe(D){let M=a.render.frame;A.get(D)!==M&&(A.set(D,M),D.update())}function Jt(D,M){let K=D.colorSpace,ot=D.format,nt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Jn&&K!==je&&(Ie.getTransfer(K)===Me?(ot!==Pe||nt!==Kt)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):jt("WebGLTextures: Unsupported texture color space:",K)),M}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=_t,this.resetTextureUnits=V,this.getTextureUnits=Z,this.setTextureUnits=st,this.setTexture2D=$,this.setTexture2DArray=rt,this.setTexture3D=ut,this.setTextureCube=at,this.rebindTextures=pe,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=mt,this.dispose=L}function oE(s,t){function e(i,n=je){let r,a=Ie.getTransfer(n);if(i===Kt)return s.UNSIGNED_BYTE;if(i===oc)return s.UNSIGNED_SHORT_4_4_4_4;if(i===lc)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Xr)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Zr)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===yh)return s.BYTE;if(i===_h)return s.SHORT;if(i===ss)return s.UNSIGNED_SHORT;if(i===ac)return s.INT;if(i===mn)return s.UNSIGNED_INT;if(i===oi)return s.FLOAT;if(i===Ke)return s.HALF_FLOAT;if(i===Bh)return s.ALPHA;if(i===ar)return s.RGB;if(i===Pe)return s.RGBA;if(i===Sn)return s.DEPTH_COMPONENT;if(i===Rn)return s.DEPTH_STENCIL;if(i===Ri)return s.RED;if(i===cc)return s.RED_INTEGER;if(i===di)return s.RG;if(i===Ac)return s.RG_INTEGER;if(i===hc)return s.RGBA_INTEGER;if(i===Rs||i===rs||i===Co||i===as)if(a===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Rs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===as)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Rs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===as)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jr||i===uc||i===Ds||i===or)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ds)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===or)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$r||i===lr||i===cr||i===ta||i===ea||i===Ar||i===ia)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$r||i===lr)return a===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cr)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ta)return r.COMPRESSED_R11_EAC;if(i===ea)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ar)return r.COMPRESSED_RG11_EAC;if(i===ia)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===os||i===dc||i===fc||i===pc||i===Qs||i===gc||i===mc||i===Ic||i===xc||i===Cc||i===vc||i===Ec||i===yc||i===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===os)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Qs)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Cc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ec)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yc)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return a===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ls||i===Bc||i===na)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ls)return a===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===na)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sa||i===ra||i===hr||i===aa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===aa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function hE(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Qh(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function n(p,g,C,v,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),h(p,g)):g.isMeshPhongMaterial?(r(p,g),A(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),f(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),I(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,C,v):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===ai&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===ai&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let C=t.get(g),v=C.envMap,x=C.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(AE.makeRotationFromEuler(x)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($f),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,C,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*C,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function A(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,C){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=C.texture,p.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,g){g.matcap&&(p.matcap.value=g.matcap)}function I(p,g){let C=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(C.matrixWorld),p.nearDistance.value=C.shadow.camera.near,p.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function uE(s,t,e,i){let n={},r={};function a(C,v){let x=v.program;i.uniformBlockBinding(C,x,n[C.id])}function o(C,v){let x=n[C.id];x===void 0&&(f(C),x=l(C),n[C.id]=x,C.addEventListener("dispose",p));let _=v.program;i.updateUBOMapping(C,_);let y=t.render.frame;r[C.id]!==y&&(c(C),r[C.id]=y)}function l(C){let v=s.createBuffer(),x=C.__size,_=C.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,x,_),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(C){let v=n[C.id],x=C.uniforms,_=C.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let y=0,m=x.length;y<m;y++){let E=x[y];if(Array.isArray(E))for(let B=0,S=E.length;B<S;B++)A(E[B],y,B,_);else A(E,y,0,_)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function A(C,v,x,_){if(d(C,v,x,_)===!0){let y=C.__offset,m=C.value;if(Array.isArray(m)){let E=0;for(let B=0;B<m.length;B++){let S=m[B],b=I(S,!0);h(S,C.__data,E),E+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else h(m,C.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,y,C.__data)}}function h(C,v,x){typeof C=="number"||typeof C=="boolean"?v[x]=C:C.isMatrix3?(v[x]=C.elements[0],v[x+1]=C.elements[1],v[x+2]=C.elements[2],v[x+3]=0,v[x+4]=C.elements[3],v[x+5]=C.elements[4],v[x+6]=C.elements[5],v[x+7]=0,v[x+8]=C.elements[6],v[x+9]=C.elements[7],v[x+10]=C.elements[8],v[x+11]=0):ArrayBuffer.isView(C)?v.set(C.subarray(0,v.length-x),x):C.toArray(v,x)}function d(C,v,x,_){let y=C.value,m=v+"_"+x;if(Array.isArray(y)){_[m]===void 0&&(_[m]=[]);let E=_[m],B=!1;for(let S=0;S<y.length;S++)u(y[S],E,S)===!0&&(B=!0);return B}return u(y,_,m)}function u(C,v,x){if(v[x]===void 0)return typeof C=="number"||typeof C=="boolean"?v[x]=C:ArrayBuffer.isView(C)?v[x]=C.slice():v[x]=C.clone(),!0;{let _=v[x];if(typeof C=="number"||typeof C=="boolean"){if(_!==C)return v[x]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(_.equals(C)===!1)return _.copy(C),!0}}return!1}function f(C){let v=C.uniforms,x=0,_=16;for(let m=0,E=v.length;m<E;m++){let B=Array.isArray(v[m])?v[m]:[v[m]];for(let S=0,b=B.length;S<b;S++){let Q=B[S],T=Array.isArray(Q.value)?Q.value:[Q.value],R=Array.isArray(v[m])||Array.isArray(Q.value),L=x;for(let N=0,H=T.length;N<H;N++){let z=T[N],V=I(z,R),Z=x%_,st=Z%V.boundary,_t=Z+st;x+=st,_t!==0&&_-_t<V.storage&&(x+=_-_t),N===0&&(L=x),x+=V.storage}let F=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new F((x-L)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=L}}let y=x%_;return y>0&&(x+=_-y),C.__size=x,C.__cache={},this}function I(C,v){let x={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(x.boundary=4,x.storage=4):C.isVector2?(x.boundary=8,x.storage=8):C.isVector3||C.isColor?(x.boundary=16,x.storage=12):C.isVector4?(x.boundary=16,x.storage=16):C.isMatrix3?(x.boundary=16,x.storage=48):C.isMatrix4?(x.boundary=16,x.storage=64):C.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(x.boundary=16,x.storage=C.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",C),v===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(C){let v=C.target;v.removeEventListener("dispose",p),s.deleteBuffer(n[v.id]),delete n[v.id],delete r[v.id]}function g(){for(let C in n)s.deleteBuffer(n[C]);n={},r={}}return{bind:a,update:o,dispose:g}}function fE(){return Dn===null&&(Dn=new sn(dE,16,16,di,Ke),Dn.name="DFG_LUT",Dn.minFilter=Re,Dn.magFilter=Re,Dn.wrapS=bi,Dn.wrapT=bi,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}var wm,bm,Tm,Rm,Dm,Qm,Lm,Nm,Fm,Um,Pm,Om,km,Gm,zm,Hm,Vm,Km,Ym,Wm,qm,Jm,Xm,Zm,jm,$m,tI,eI,iI,nI,sI,rI,aI,oI,lI,cI,AI,hI,uI,dI,fI,pI,gI,mI,II,xI,CI,vI,EI,yI,_I,BI,SI,MI,wI,bI,TI,RI,DI,QI,LI,NI,FI,UI,PI,OI,kI,GI,zI,HI,VI,KI,YI,WI,qI,JI,XI,ZI,jI,$I,tx,ex,ix,nx,sx,rx,ax,ox,lx,cx,Ax,hx,ux,dx,fx,px,gx,mx,Ix,xx,Cx,vx,Ex,yx,_x,Bx,Sx,Mx,wx,bx,Tx,Rx,Dx,Qx,Lx,Nx,Fx,Ux,Px,Ox,kx,Gx,zx,Hx,Vx,Kx,Yx,Wx,qx,Jx,Xx,Zx,jx,$x,tC,eC,iC,nC,sC,rC,aC,de,yo,bc,oC,_f,lC,kh,bt,Qn,Mc,AC,Vf,Bf,gC,mC,Kf,Yf,IC,xC,CC,Rc,RC,Wf,qf,Jf,Xf,Zf,jf,Sf,Mf,wf,bf,Tf,Gh,zh,Hh,Ph,la,Cv,vv,Qf,Bv,wc,Rv,Qv,Nv,Uv,Ov,zv,Kh,Yh,Xv,tE,eE,iE,nE,zf,vo,Oh,lE,cE,Wh,qh,AE,$f,dE,Dn,Dc,fi=wi(()=>{Uh();Uh();wm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Zm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tI=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eI=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iI=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nI="gl_FragColor = linearToOutputTexel( gl_FragColor );",sI=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rI=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,aI=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oI=`#ifdef USE_ENVMAP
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
#endif`,lI=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cI=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,AI=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hI=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uI=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dI=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fI=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pI=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gI=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,II=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xI=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,CI=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EI=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yI=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_I=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,BI=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,SI=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,MI=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wI=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bI=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,TI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,RI=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QI=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LI=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NI=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FI=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,UI=`#if defined( USE_POINTS_UV )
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
#endif`,PI=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OI=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kI=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GI=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zI=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HI=`#ifdef USE_MORPHTARGETS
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
#endif`,VI=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KI=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,YI=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,WI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qI=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JI=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,XI=`#ifdef USE_NORMALMAP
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
#endif`,ZI=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jI=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$I=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ax=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,ux=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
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
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ix=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vx=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wx=`uniform sampler2D t2D;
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
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,Lx=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`uniform float scale;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Kx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,Wx=`#define NORMAL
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
}`,qx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Jx=`#define PHONG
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
}`,Xx=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Zx=`#define STANDARD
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
}`,jx=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,$x=`#define TOON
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
}`,tC=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,eC=`uniform float size;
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
}`,iC=`uniform vec3 diffuse;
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
}`,nC=`#include <common>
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
}`,sC=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,rC=`uniform float rotation;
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
}`,aC=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:wm,alphahash_pars_fragment:bm,alphamap_fragment:Tm,alphamap_pars_fragment:Rm,alphatest_fragment:Dm,alphatest_pars_fragment:Qm,aomap_fragment:Lm,aomap_pars_fragment:Nm,batching_pars_vertex:Fm,batching_vertex:Um,begin_vertex:Pm,beginnormal_vertex:Om,bsdfs:km,iridescence_fragment:Gm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:Ym,color_fragment:Wm,color_pars_fragment:qm,color_pars_vertex:Jm,color_vertex:Xm,common:Zm,defaultnormal_vertex:jm,displacementmap_pars_vertex:$m,displacementmap_vertex:tI,emissivemap_fragment:eI,emissivemap_pars_fragment:iI,colorspace_fragment:nI,colorspace_pars_fragment:sI,envmap_fragment:rI,envmap_common_pars_fragment:aI,envmap_pars_fragment:oI,envmap_pars_vertex:lI,envmap_physical_pars_fragment:xI,envmap_vertex:cI,fog_vertex:AI,fog_pars_vertex:hI,fog_fragment:uI,fog_pars_fragment:dI,gradientmap_pars_fragment:fI,lightmap_pars_fragment:pI,lights_lambert_fragment:gI,lights_lambert_pars_fragment:mI,lights_pars_begin:II,lights_toon_fragment:CI,lights_toon_pars_fragment:vI,lights_phong_fragment:EI,lights_phong_pars_fragment:yI,lights_physical_fragment:_I,lights_physical_pars_fragment:BI,lights_fragment_begin:SI,lights_fragment_maps:MI,lights_fragment_end:wI,lightprobes_pars_fragment:bI,logdepthbuf_fragment:TI,logdepthbuf_pars_fragment:RI,logdepthbuf_pars_vertex:DI,logdepthbuf_vertex:QI,map_fragment:LI,map_pars_fragment:NI,map_particle_fragment:FI,map_particle_pars_fragment:UI,metalnessmap_fragment:PI,metalnessmap_pars_fragment:OI,morphinstance_vertex:kI,morphcolor_vertex:GI,morphnormal_vertex:zI,morphtarget_pars_vertex:HI,morphtarget_vertex:VI,normal_fragment_begin:KI,normal_fragment_maps:YI,normal_pars_fragment:WI,normal_pars_vertex:qI,normal_vertex:JI,normalmap_pars_fragment:XI,clearcoat_normal_fragment_begin:ZI,clearcoat_normal_fragment_maps:jI,clearcoat_pars_fragment:$I,iridescence_pars_fragment:tx,opaque_fragment:ex,packing:ix,premultiplied_alpha_fragment:nx,project_vertex:sx,dithering_fragment:rx,dithering_pars_fragment:ax,roughnessmap_fragment:ox,roughnessmap_pars_fragment:lx,shadowmap_pars_fragment:cx,shadowmap_pars_vertex:Ax,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:gx,specularmap_fragment:mx,specularmap_pars_fragment:Ix,tonemapping_fragment:xx,tonemapping_pars_fragment:Cx,transmission_fragment:vx,transmission_pars_fragment:Ex,uv_pars_fragment:yx,uv_pars_vertex:_x,uv_vertex:Bx,worldpos_vertex:Sx,background_vert:Mx,background_frag:wx,backgroundCube_vert:bx,backgroundCube_frag:Tx,cube_vert:Rx,cube_frag:Dx,depth_vert:Qx,depth_frag:Lx,distance_vert:Nx,distance_frag:Fx,equirect_vert:Ux,equirect_frag:Px,linedashed_vert:Ox,linedashed_frag:kx,meshbasic_vert:Gx,meshbasic_frag:zx,meshlambert_vert:Hx,meshlambert_frag:Vx,meshmatcap_vert:Kx,meshmatcap_frag:Yx,meshnormal_vert:Wx,meshnormal_frag:qx,meshphong_vert:Jx,meshphong_frag:Xx,meshphysical_vert:Zx,meshphysical_frag:jx,meshtoon_vert:$x,meshtoon_frag:tC,points_vert:eC,points_frag:iC,shadow_vert:nC,shadow_frag:sC,sprite_vert:rC,sprite_frag:aC},yo=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Ja(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new is(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:ir});r.uniforms.tEquirect.value=e;let a=new kt(n,r),o=e.minFilter;return e.minFilter===si&&(e.minFilter=Re),new Yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},bc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yr(1,10,null),this._boxMesh=new kt(new is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Tn||t.mapping===Ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};oC=256,_f=256,lC=512,kh=class{constructor(t){this._cubeMapGenerator=new bc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Sc(6/r),16),oC),o=Math.min(2*a,_f),l=2/o,c=2/a,A=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Tc(a,!1,!1),i.texture.minFilter=Re);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cC());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(A*A),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*A/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===Tn||t.mapping===Ts?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sc(n),_f),lC);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};bt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Qn={basic:{uniforms:_i([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:_i([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:_i([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:_i([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:_i([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new qt(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:_i([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:_i([bt.points,bt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:_i([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:_i([bt.common,bt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:_i([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:_i([bt.sprite,bt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:_i([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:_i([bt.lights,bt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Qn.physical={uniforms:_i([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};Mc={r:0,b:0,g:0},AC=new ge,Vf=new se;Vf.set(-1,0,0,0,1,0,0,0,1);Bf=256,gC=3,mC=20,Kf=256,Yf=16,IC=3,xC=new P,CC=new qt,Rc=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=xC}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),A=this._getSourceTarget(!0);e>0&&(A.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,I=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,I===null&&(t.background=l.getClearColor(CC));let p=new Yr(i,n,A);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=f,t.background=I,e>0&&(A.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bf,Sc(t))}_fromTexture(t,e){t.mapping===Tn||t.mapping===Ts?this._setSize(t.image.length===0?Bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Tc(t,!1,!1),i=Math.log2(t)-gC;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Tc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=vC(),this._integrationMaterial=EC());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Yf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-IC)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yC());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};RC={[fh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[mh]:"ACES_FILMIC_TONE_MAPPING",[xh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ih]:"CUSTOM_TONE_MAPPING"};Wf=new ui,qf=new es(1,1),Jf=new Xa(1),Xf=new Ga,Zf=new kr,jf=new Ja,Sf=[],Mf=[],wf=new Float32Array(16),bf=new Float32Array(9),Tf=new Float32Array(4);Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jC(e.type)}},zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Iv(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Ph=/(\w+)(\])?(\[|\.)?/g;la=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xv(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};Cv=37297,vv=0;Qf=new se;Bv={[fh]:"Linear",[ph]:"Reinhard",[gh]:"Cineon",[mh]:"ACESFilmic",[xh]:"AgX",[Ch]:"Neutral",[Ih]:"Custom"};wc=new P;Rv=/^[ \t]*#include +<([\w\d./]+)>/gm;Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Nv={[po]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};Uv={[Ts]:"ENVMAP_MODE_REFRACTION"};Ov={[dh]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[jd]:"ENVMAP_BLENDING_ADD"};zv=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Yh(t),e.set(t,i)),i}},Yh=class{constructor(t){this.id=zv++,this.code=t,this.usedTimes=0}};Xv=0;tE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eE=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,iE=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],nE=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],zf=new ge,vo=new P,Oh=new P;lE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cE=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xt({vertexShader:lE,fragmentShader:cE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new ns(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends Mn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,A=null,h=null,d=null,u=null,f=null,I=typeof XRWebGLBinding<"u",p=new Wh,g={},C=e.getContextAttributes(),v=null,x=null,_=[],y=[],m=new ht,E=null,B=null,S=new yi;S.viewport=new Wt;let b=new yi;b.viewport=new Wt;let Q=[S,b],T=new sc,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let $=_[J];return $===void 0&&($=new Gr,_[J]=$),$.getTargetRaySpace()},this.getControllerGrip=function(J){let $=_[J];return $===void 0&&($=new Gr,_[J]=$),$.getGripSpace()},this.getHand=function(J){let $=_[J];return $===void 0&&($=new Gr,_[J]=$),$.getHandSpace()};function F(J){let $=y.indexOf(J.inputSource);if($===-1)return;let rt=_[$];rt!==void 0&&(rt.update(J.inputSource,J.frame,c||a),rt.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",N),n.removeEventListener("inputsourceschange",H);for(let J=0;J<_.length;J++){let $=y[J];$!==null&&(y[J]=null,_[J].disconnect($))}R=null,L=null,p.reset();for(let J in g)delete g[J];if(t.setRenderTarget(v),u=null,d=null,h=null,n=null,x=null,_t.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(m.width,m.height,!1),B!==null){let J=B.camera;J.fov=B.fov,J.zoom=B.zoom,J.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return h===null&&I&&(h=new XRWebGLBinding(n,e)),h},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(v=t.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",N),n.addEventListener("inputsourceschange",H),C.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(m),I&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,ut=null,at=null;C.depth&&(at=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=C.stencil?Rn:Sn,ut=C.stencil?rr:mn);let wt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(wt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ti(d.textureWidth,d.textureHeight,{format:Pe,type:Kt,depthTexture:new es(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ti(u.framebufferWidth,u.framebufferHeight,{format:Pe,type:Kt,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),_t.setContext(n),_t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(J){for(let $=0;$<J.removed.length;$++){let rt=J.removed[$],ut=y.indexOf(rt);ut>=0&&(y[ut]=null,_[ut].disconnect(rt))}for(let $=0;$<J.added.length;$++){let rt=J.added[$],ut=y.indexOf(rt);if(ut===-1){for(let wt=0;wt<_.length;wt++)if(wt>=y.length){y.push(rt),ut=wt;break}else if(y[wt]===null){y[wt]=rt,ut=wt;break}if(ut===-1)break}let at=_[ut];at&&at.connect(rt)}}function z(J,$){$===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices($.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let $=J.near,rt=J.far;p.texture!==null&&(p.depthNear>0&&($=p.depthNear),p.depthFar>0&&(rt=p.depthFar)),T.near=b.near=S.near=$,T.far=b.far=S.far=rt,(R!==T.near||L!==T.far)&&(n.updateRenderState({depthNear:T.near,depthFar:T.far}),R=T.near,L=T.far),T.layers.mask=J.layers.mask|6,S.layers.mask=T.layers.mask&-5,b.layers.mask=T.layers.mask&-3;let ut=J.parent,at=T.cameras;z(T,ut);for(let wt=0;wt<at.length;wt++)z(at[wt],ut);T.projectionMatrix.copy(S.projectionMatrix),T.projectionMatrixInverse.copy(S.projectionMatrixInverse),B===null&&J.isPerspectiveCamera&&(B={camera:J,fov:J.fov,zoom:J.zoom}),V(J,T,ut)};function V(J,$,rt){rt===null?J.matrix.copy($.matrixWorld):(J.matrix.copy(rt.matrixWorld),J.matrix.invert(),J.matrix.multiply($.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy($.projectionMatrix),J.projectionMatrixInverse.copy($.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ll*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(T)},this.getCameraTexture=function(J){return g[J]};let Z=null;function st(J,$){if(A=$.getViewerPose(c||a),f=$,A!==null){let rt=A.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ut=!1;rt.length!==T.cameras.length&&(T.cameras.length=0,ut=!0);for(let Dt=0;Dt<rt.length;Dt++){let Yt=rt[Dt],Ut=null;if(u!==null)Ut=u.getViewport(Yt);else{let ft=h.getViewSubImage(d,Yt);Ut=ft.viewport,Dt===0&&(t.setRenderTargetTextures(x,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(x))}let j=Q[Dt];j===void 0&&(j=new yi,j.layers.enable(Dt),j.viewport=new Wt,Q[Dt]=j),j.matrix.fromArray(Yt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Yt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Dt===0&&(T.matrix.copy(j.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),ut===!0&&T.cameras.push(j)}let at=n.enabledFeatures;if(at&&at.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&I){h=i.getBinding();let Dt=h.getDepthInformation(rt[0]);Dt&&Dt.isValid&&Dt.texture&&p.init(Dt,n.renderState)}if(at&&at.includes("camera-access")&&I){t.state.unbindTexture(),h=i.getBinding();for(let Dt=0;Dt<rt.length;Dt++){let Yt=rt[Dt].camera;if(Yt){let Ut=g[Yt];Ut||(Ut=new Xs,g[Yt]=Ut);let j=h.getCameraImage(Yt);Ut.sourceTexture=j}}}}for(let rt=0;rt<_.length;rt++){let ut=y[rt],at=_[rt];ut!==null&&at!==void 0&&at.update(ut,$,c||a)}Z&&Z(J,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),f=null}let _t=new Hf;_t.setAnimationLoop(st),this.setAnimationLoop=function(J){Z=J},this.dispose=function(){}}},AE=new ge,$f=new se;$f.set(-1,0,0,0,1,0,0,0,1);dE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Dn=null;Dc=class{constructor(t={}){let{canvas:e=Af(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:A="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Kt}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let I=u,p=new Set([hc,Ac,cc]),g=new Set([Kt,mn,ss,rr,oc,lc]),C=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,y=null,m=[],E=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,b=!1,Q=null,T=null,R=null,L=null;this._outputColorSpace=hi;let F=0,N=0,H=null,z=-1,V=null,Z=new Wt,st=new Wt,_t=null,J=new qt(0),$=0,rt=e.width,ut=e.height,at=1,wt=null,ce=null,Dt=new Wt(0,0,rt,ut),Yt=new Wt(0,0,rt,ut),Ut=!1,j=new $n,ft=new Ul,dt=!1,Rt=!1,gt=new ge,re=new P,Lt=new Wt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function ye(){return H===null?at:1}let G=i;function Ve(w,k){return e.getContext(w,k)}let Ae,Le,mt,qe,Jt,ne,D,M,K,ot,nt,It,Ct,et,it,xt,Qt,U,tt,lt,pt,yt,Bt;try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:A,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){let k="webgl2";if(G=Ve(k,w),G===null)throw Ve(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(w){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),jt("WebGLRenderer: "+w.message),w}function te(){Ae=new BC(G),Ae.init(),pt=new oE(G,Ae),Le=new fC(G,Ae,t,pt),mt=new rE(G,Ae),Le.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),T=G.createFramebuffer(),R=G.createFramebuffer(),L=G.createFramebuffer(),qe=new wC(G),Jt=new Kv,ne=new aE(G,Ae,mt,Jt,Le,pt,qe),D=new _C(S),M=new Mm(G),yt=new uC(G,M),K=new SC(G,M,qe,yt),ot=new TC(G,K,M,yt,qe),U=new bC(G,Le,ne),it=new pC(Jt),nt=new Vv(S,D,Ae,Le,yt,it),It=new hE(S,Jt),Ct=new Wv,et=new $v(Ae),Qt=new hC(S,D,mt,ot,f,l),xt=new sE(S,ot,Le),Bt=new uE(G,qe,Le,mt),tt=new dC(G,Ae,qe),lt=new MC(G,Ae,qe),qe.programs=nt.programs,S.capabilities=Le,S.extensions=Ae,S.properties=Jt,S.renderLists=Ct,S.shadowMap=xt,S.state=mt,S.info=qe}I!==Kt&&(B=new DC(I,e.width,e.height,o,n,r));let ct=new qh(S,G);this.xr=ct,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=Ae.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ae.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(w){w===void 0||w===at||(at=w,this.setSize(rt,ut,!1))},this.getSize=function(w){return w.set(rt,ut)},this.setSize=function(w,k,X=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=w,ut=k,e.width=Math.floor(w*at),e.height=Math.floor(k*at),X===!0&&(e.style.width=w+"px",e.style.height=k+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(rt*at,ut*at).floor()},this.setDrawingBufferSize=function(w,k,X){rt=w,ut=k,at=X,e.width=Math.floor(w*X),e.height=Math.floor(k*X),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(I===Kt){jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Z)},this.getViewport=function(w){return w.copy(Dt)},this.setViewport=function(w,k,X,W){w.isVector4?Dt.set(w.x,w.y,w.z,w.w):Dt.set(w,k,X,W),mt.viewport(Z.copy(Dt).multiplyScalar(ye()).round())},this.getScissor=function(w){return w.copy(Yt)},this.setScissor=function(w,k,X,W){w.isVector4?Yt.set(w.x,w.y,w.z,w.w):Yt.set(w,k,X,W),mt.scissor(st.copy(Yt).multiplyScalar(ye()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){mt.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){wt=w},this.setTransparentSort=function(w){ce=w},this.getClearColor=function(w){return w.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor(...arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,X=!0){let W=0;if(w){let q=!1;if(H!==null){let vt=H.texture.format;q=p.has(vt)}if(q){let vt=H.texture.type,Nt=g.has(vt),Et=Qt.getClearColor(),Tt=Qt.getClearAlpha(),Ht=Et.r,ie=Et.g,ve=Et.b;Nt?(C[0]=Ht,C[1]=ie,C[2]=ve,C[3]=Tt,G.clearBufferuiv(G.COLOR,0,C)):(v[0]=Ht,v[1]=ie,v[2]=ve,v[3]=Tt,G.clearBufferiv(G.COLOR,0,v))}else W|=G.COLOR_BUFFER_BIT}k&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Q=w},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",St,!1),B!==null&&B.dispose(),Qt.dispose(),Ct.dispose(),et.dispose(),ne.dispose(),Jt.dispose(),D.dispose(),ot.dispose(),K.dispose(),yt.dispose(),Bt.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Mu),ct.removeEventListener("sessionend",wu),Gs.stop()};function he(w){w.preventDefault(),Th("WebGLRenderer: Context Lost."),b=!0}function Ot(){Th("WebGLRenderer: Context Restored."),b=!1;let w=qe.autoReset,k=xt.enabled,X=xt.autoUpdate,W=xt.needsUpdate,q=xt.type;te(),qe.autoReset=w,xt.enabled=k,xt.autoUpdate=X,xt.needsUpdate=W,xt.type=q}function St(w){jt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ue(w){let k=w.target;k.removeEventListener("dispose",ue),ei(k)}function ei(w){on(w),Jt.remove(w)}function on(w){let k=Jt.get(w).programs;k!==void 0&&(k.forEach(function(X){nt.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&nt.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,X,W,q,vt){k===null&&(k=oe);let Nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,Et=r0(w,k,X,W,q);mt.setMaterial(W,Nt);let Tt=X.index,Ht=1;if(W.wireframe===!0){if(Tt=K.getWireframeAttribute(X),Tt===void 0)return;Ht=2}let ie=X.drawRange,ve=X.attributes.position,Pt=ie.start*Ht,me=(ie.start+ie.count)*Ht;vt!==null&&(Pt=Math.max(Pt,vt.start*Ht),me=Math.min(me,(vt.start+vt.count)*Ht)),Tt!==null?(Pt=Math.max(Pt,0),me=Math.min(me,Tt.count)):ve!=null&&(Pt=Math.max(Pt,0),me=Math.min(me,ve.count));let Je=me-Pt;if(Je<0||Je===1/0)return;yt.setup(q,W,Et,X,Tt);let Fe,Ne=tt;if(Tt!==null&&(Fe=M.get(Tt),Ne=lt,Ne.setIndex(Fe)),q.isMesh)W.wireframe===!0?(mt.setLineWidth(W.wireframeLinewidth*ye()),Ne.setMode(G.LINES)):Ne.setMode(G.TRIANGLES);else if(q.isLine){let mi=W.linewidth;mi===void 0&&(mi=1),mt.setLineWidth(mi*ye()),q.isLineSegments?Ne.setMode(G.LINES):q.isLineLoop?Ne.setMode(G.LINE_LOOP):Ne.setMode(G.LINE_STRIP)}else q.isPoints?Ne.setMode(G.POINTS):q.isSprite&&Ne.setMode(G.TRIANGLES);if(q.isBatchedMesh)if(Ae.get("WEBGL_multi_draw"))Ne.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let mi=q._multiDrawStarts,Ft=q._multiDrawCounts,Mi=q._multiDrawCount,Se=Tt?M.get(Tt).bytesPerElement:1,zs=Jt.get(W).currentProgram.getUniforms();for(let Ii=0;Ii<Mi;Ii++)zs.setValue(G,"_gl_DrawID",Ii),Ne.render(mi[Ii]/Se,Ft[Ii])}else if(q.isInstancedMesh)Ne.renderInstances(Pt,Je,q.count);else if(X.isInstancedBufferGeometry){let mi=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ft=Math.min(X.instanceCount,mi);Ne.renderInstances(Pt,Je,Ft)}else Ne.render(Pt,Je)};function Su(w,k,X,W){Q!==null&&w.isNodeMaterial&&Q.setObject(W,w),dt===!0&&it.setState(w,X,!1),w.transparent===!0&&w.side===be&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,wa(w,k,W),w.side=ws,w.needsUpdate=!0,wa(w,k,W),w.side=be):wa(w,k,W)}this.compile=function(w,k,X=null){X===null&&(X=w),Q!==null&&Q.renderStart(w,k,X),y=et.get(X),y.init(k),E.push(y),X.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),w!==X&&w.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(y.pushLight(q),q.castShadow&&y.pushShadow(q))}),y.setupLights(),Q!==null&&Q.updateLights(y.state.lightsArray),Rt=this.localClippingEnabled,dt=it.init(this.clippingPlanes,Rt),dt===!0&&it.setGlobalState(this.clippingPlanes,k),Q!==null&&xt.render(y.state.shadowsArray,X,k);let W=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Nt=0;Nt<vt.length;Nt++){let Et=vt[Nt];Su(Et,X,k,q),W.add(Et)}else Su(vt,X,k,q),W.add(vt)}),y=E.pop(),Q!==null&&Q.renderEnd(),W},this.compileAsync=function(w,k,X=null){let W=this.compile(w,k,X);return new Promise(q=>{function vt(){if(W.forEach(function(Nt){let Tt=Jt.get(Nt).currentProgram;(Tt===void 0||Tt.isReady())&&W.delete(Nt)}),W.size===0){q(w);return}setTimeout(vt,10)}Ae.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let gA=null;function n0(w){gA&&gA(w)}function Mu(){Gs.stop()}function wu(){Gs.start()}let Gs=new Hf;Gs.setAnimationLoop(n0),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function(w){gA=w,ct.setAnimationLoop(w),w===null?Gs.stop():Gs.start()},ct.addEventListener("sessionstart",Mu),ct.addEventListener("sessionend",wu),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;Q!==null&&Q.renderStart(w,k);let X=ct.enabled===!0&&ct.isPresenting===!0,W=B!==null&&(H===null||X)&&B.begin(S,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(k),k=ct.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,k,H),y=et.get(w,E.length),y.init(k),y.state.textureUnits=ne.getTextureUnits(),E.push(y),gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ft.setFromArrayCamera(k):j.setFromProjectionMatrix(gt,en,k.reversedDepth),Rt=this.localClippingEnabled,dt=it.init(this.clippingPlanes,Rt),_=Ct.get(w,m.length),_.init(),m.push(_),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Nt=S.xr.getDepthSensingMesh();Nt!==null&&mA(Nt,k,-1/0,S.sortObjects)}mA(w,k,0,S.sortObjects),_.finish(),Q!==null&&Q.updateLights(y.state.lightsArray),S.sortObjects===!0&&_.sort(wt,ce),pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pe&&Qt.addToRenderList(_,w),this.info.autoReset===!0&&this.info.reset(),dt===!0&&it.beginShadows();let q=y.state.shadowsArray;if(xt.render(q,w,k),dt===!0&&it.endShadows(),(W&&B.hasRenderPass())===!1){let Nt=_.opaque,Et=_.transmissive;if(y.setupLights(),k.isArrayCamera){let Tt=k.cameras;if(Et.length>0)for(let Ht=0,ie=Tt.length;Ht<ie;Ht++){let ve=Tt[Ht];Tu(Nt,Et,w,ve)}pe&&Qt.render(w);for(let Ht=0,ie=Tt.length;Ht<ie;Ht++){let ve=Tt[Ht];bu(_,w,ve,ve.viewport)}}else Et.length>0&&Tu(Nt,Et,w,k),pe&&Qt.render(w),bu(_,w,k)}H!==null&&N===0&&(ne.updateMultisampleRenderTarget(H),ne.updateRenderTargetMipmap(H)),W&&B.end(S),w.isScene===!0&&w.onAfterRender(S,w,k),yt.resetDefaultState(),z=-1,V=null,E.pop(),E.length>0?(y=E[E.length-1],ne.setTextureUnits(y.state.textureUnits),dt===!0&&it.setGlobalState(S.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?_=m[m.length-1]:_=null,Q!==null&&Q.renderEnd()};function mA(w,k,X,W){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Nt=k.isArrayCamera?ft:j;if(!w.frustumCulled||w.intersectsFrustum(Nt)){W&&Lt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(gt);let Et=ot.update(w),Tt=w.material;Tt.visible&&_.push(w,Et,Tt,X,Lt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=k.isArrayCamera?ft:j;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let Et=ot.update(w),Tt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Lt.copy(w.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Lt.copy(Et.boundingSphere.center)),Lt.applyMatrix4(w.matrixWorld).applyMatrix4(gt)),Array.isArray(Tt)){let Ht=Et.groups;for(let ie=0,ve=Ht.length;ie<ve;ie++){let Pt=Ht[ie],me=Tt[Pt.materialIndex];me&&me.visible&&_.push(w,Et,me,X,Lt.z,Pt,k)}}else Tt.visible&&_.push(w,Et,Tt,X,Lt.z,null,k)}}}let vt=w.children;for(let Nt=0,Et=vt.length;Nt<Et;Nt++)mA(vt[Nt],k,X,W)}function bu(w,k,X,W){let{opaque:q,transmissive:vt,transparent:Nt}=w;y.setupLightsView(X),dt===!0&&it.setGlobalState(S.clippingPlanes,X),W&&mt.viewport(Z.copy(W)),q.length>0&&Oo(q,k,X),vt.length>0&&Oo(vt,k,X),Nt.length>0&&Oo(Nt,k,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Tu(w,k,X,W){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[W.id]===void 0){let Pt=Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[W.id]=new Ti(1,1,{generateMipmaps:!0,type:Pt?Ke:Kt,minFilter:si,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let vt=y.state.transmissionRenderTarget[W.id],Nt=W.viewport||Z;vt.setSize(Nt.z*S.transmissionResolutionScale,Nt.w*S.transmissionResolutionScale);let Et=S.getRenderTarget(),Tt=S.getActiveCubeFace(),Ht=S.getActiveMipmapLevel();S.setRenderTarget(vt),S.getClearColor(J),$=S.getClearAlpha(),$<1&&S.setClearColor(16777215,.5),S.clear(),pe&&Qt.render(X);let ie=S.toneMapping;S.toneMapping=bn;let ve=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),y.setupLightsView(W),dt===!0&&it.setGlobalState(S.clippingPlanes,W),Oo(w,X,W),ne.updateMultisampleRenderTarget(vt),ne.updateRenderTargetMipmap(vt),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let me=0,Je=k.length;me<Je;me++){let Fe=k[me],{object:Ne,geometry:mi,material:Ft,group:Mi}=Fe;if(Ft.side===be&&Ne.layers.test(W.layers)){let Se=Ft.side;Ft.side=ai,Ft.needsUpdate=!0,Ru(Ne,X,W,mi,Ft,Mi),Ft.side=Se,Ft.needsUpdate=!0,Pt=!0}}Pt===!0&&(ne.updateMultisampleRenderTarget(vt),ne.updateRenderTargetMipmap(vt))}S.setRenderTarget(Et,Tt,Ht),S.setClearColor(J,$),ve!==void 0&&(W.viewport=ve),S.toneMapping=ie}function Oo(w,k,X){let W=k.isScene===!0?k.overrideMaterial:null;for(let q=0,vt=w.length;q<vt;q++){let Nt=w[q],{object:Et,geometry:Tt,group:Ht}=Nt,ie=Nt.material;ie.allowOverride===!0&&W!==null&&(ie=W),Et.layers.test(X.layers)&&Ru(Et,k,X,Tt,ie,Ht)}}function Ru(w,k,X,W,q,vt){Q!==null&&q.isNodeMaterial&&Q.setObject(w,q),w.onBeforeRender(S,k,X,W,q,vt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(S,k,X,W,w,vt),q.transparent===!0&&q.side===be&&q.forceSinglePass===!1?(q.side=ai,q.needsUpdate=!0,S.renderBufferDirect(X,k,W,q,w,vt),q.side=ws,q.needsUpdate=!0,S.renderBufferDirect(X,k,W,q,w,vt),q.side=be):S.renderBufferDirect(X,k,W,q,w,vt),w.onAfterRender(S,k,X,W,q,vt)}function Du(w){let k=0;for(let X of w)X.texture!==null&&k++;return k}function wa(w,k,X){k.isScene!==!0&&(k=oe);let W=Jt.get(w),q=y.state.lights,vt=y.state.shadowsArray,Nt=q.state.version,Et=nt.getParameters(w,q.state,vt,k,X,y.state.lightProbeGridArray),Tt=nt.getProgramCacheKey(Et),Ht=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,W.fog=k.fog;let ie=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=D.get(w.envMap||W.environment,ie),W.envMapRotation=W.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ht===void 0&&(w.addEventListener("dispose",ue),Ht=new Map,W.programs=Ht,W.programVariants=new Map);let ve=Ht.get(Tt);if(ve!==void 0){if(W.currentProgram===ve&&W.lightsStateVersion===Nt)return Lu(w,Et),ve}else Et.uniforms=nt.getUniforms(w),Q!==null&&w.isNodeMaterial&&Q.build(w,X,Et),w.onBeforeCompile(Et,S),ve=nt.acquireProgram(Et,Tt),Ht.set(Tt,ve),W.uniforms=Et.uniforms;let Pt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pt.clippingPlanes=it.uniform),Lu(w,Et),W.needsLights=o0(w),W.lightsStateVersion=Nt,W.needsLights&&(Pt.ambientLightColor.value=q.state.ambient,Pt.sunLights.value=q.state.sun,Pt.sunLightShadows.value=q.state.sunShadow,Pt.directionalLights.value=q.state.directional,Pt.directionalLightShadows.value=q.state.directionalShadow,Pt.spotLights.value=q.state.spot,Pt.spotLightShadows.value=q.state.spotShadow,Pt.rectAreaLights.value=q.state.rectArea,Pt.ltc_1.value=q.state.rectAreaLTC1,Pt.ltc_2.value=q.state.rectAreaLTC2,Pt.pointLights.value=q.state.point,Pt.pointLightShadows.value=q.state.pointShadow,Pt.hemisphereLights.value=q.state.hemi,Pt.sunShadowMatrix.value=q.state.sunShadowMatrix,Pt.sunShadowCascade.value=q.state.sunShadowCascade,Pt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Pt.spotLightMatrix.value=q.state.spotLightMatrix,Pt.spotLightMap.value=q.state.spotLightMap,Pt.pointShadowMatrix.value=q.state.pointShadowMatrix),W.numLightProbeGrids=Du(y.state.lightProbeGridArray),W.currentProgram=ve,W.uniformsList=null,ve}function s0(w,k,X,W,q){let vt=Jt.get(w),Nt=vt.currentProgram.id+","+W+","+q,Et=vt.programVariants.get(Nt);return Et===void 0?(Et=wa(w,k,X),vt.programVariants.set(Nt,Et)):(vt.currentProgram=Et,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=q),Et}function Qu(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=la.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Lu(w,k){let X=Jt.get(w);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.batchingColor=k.batchingColor,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function r0(w,k,X,W,q){k.isScene!==!0&&(k=oe),ne.resetTextureUnits();let vt=k.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?k.environment:null,Et=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ie.workingColorSpace,Tt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=D.get(W.envMap||Nt,Tt),ie=W.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ve=!!X.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Pt=!!X.morphAttributes.position,me=!!X.morphAttributes.normal,Je=!!X.morphAttributes.color,Fe=bn;W.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Fe=S.toneMapping);let Ne=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,mi=Ne!==void 0?Ne.length:0,Ft=Jt.get(W),Mi=y.state.lights;if(dt===!0&&(Rt===!0||w!==V)){let ke=w===V&&W.id===z;it.setState(W,w,ke)}let Se=!1,zs=!1;W.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==Mi.state.version||q.isBatchedMesh&&Ft.batching===!1||!q.isBatchedMesh&&Ft.batching===!0||q.isBatchedMesh&&Ft.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ft.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ft.instancing===!1||!q.isInstancedMesh&&Ft.instancing===!0||q.isSkinnedMesh&&Ft.skinning===!1||!q.isSkinnedMesh&&Ft.skinning===!0||q.isInstancedMesh&&Ft.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ft.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ft.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ft.instancingMorph===!1&&q.morphTexture!==null||Ft.envMap!==Ht||W.fog===!0&&Ft.fog!==vt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==it.numPlanes||Ft.numIntersection!==it.numIntersection)||Ft.vertexAlphas!==ie||Ft.vertexTangents!==ve||Ft.morphTargets!==Pt||Ft.morphNormals!==me||Ft.morphColors!==Je||Ft.morphTargetsCount!==mi||Ft.numLightProbeGrids!==Du(y.state.lightProbeGridArray)?Se=!0:(Ft.outputColorSpace!==Et||Ft.toneMapping!==Fe)&&(zs=!0):(Se=!0,Ft.__version=W.version);let Ii=Ft.currentProgram;(Se===!0||zs===!0)&&(Ii=zs===!0?s0(W,k,q,Et,Fe):wa(W,k,q),Q&&W.isNodeMaterial&&Q.onUpdateProgram(W,Ii,Ft));let ko=!1,ms=!1,Hs=!1,_e=Ii.getUniforms(),Ai=Ft.uniforms;if(mt.useProgram(Ii.program)&&(ko=!0,ms=!0,Hs=!0),W.id!==z&&(z=W.id,ms=!0),ko||V!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),_e.setValue(G,"projectionMatrix",w.projectionMatrix),_e.setValue(G,"viewMatrix",w.matrixWorldInverse);let ri=_e.map.cameraPosition;ri!==void 0&&ri.setValue(G,re.setFromMatrixPosition(w.matrixWorld)),Le.logarithmicDepthBuffer&&_e.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,ms=!0,Hs=!0)}if(Ft.needsLights&&(Mi.state.sunShadowMap.length>0&&_e.setValue(G,"sunShadowMap",Mi.state.sunShadowMap,ne),Mi.state.directionalShadowMap.length>0&&_e.setValue(G,"directionalShadowMap",Mi.state.directionalShadowMap,ne),Mi.state.spotShadowMap.length>0&&_e.setValue(G,"spotShadowMap",Mi.state.spotShadowMap,ne),Mi.state.pointShadowMap.length>0&&_e.setValue(G,"pointShadowMap",Mi.state.pointShadowMap,ne)),q.isSkinnedMesh){_e.setOptional(G,q,"bindMatrix"),_e.setOptional(G,q,"bindMatrixInverse");let ke=q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),_e.setValue(G,"boneTexture",ke.boneTexture,ne))}q.isBatchedMesh&&(_e.setOptional(G,q,"batchingTexture"),_e.setValue(G,"batchingTexture",q._matricesTexture,ne),_e.setOptional(G,q,"batchingIdTexture"),_e.setValue(G,"batchingIdTexture",q._indirectTexture,ne),_e.setOptional(G,q,"batchingColorTexture"),q._colorsTexture!==null&&_e.setValue(G,"batchingColorTexture",q._colorsTexture,ne));let ln=X.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&U.update(q,X,Ii),(ms||Ft.receiveShadow!==q.receiveShadow)&&(Ft.receiveShadow=q.receiveShadow,_e.setValue(G,"receiveShadow",q.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&k.environment!==null&&(Ai.envMapIntensity.value=k.environmentIntensity),Ai.dfgLUT!==void 0&&(Ai.dfgLUT.value=fE()),ms){if(_e.setValue(G,"toneMappingExposure",S.toneMappingExposure),Ft.needsLights&&a0(Ai,Hs),vt&&W.fog===!0&&It.refreshFogUniforms(Ai,vt),It.refreshMaterialUniforms(Ai,W,at,ut,y.state.transmissionRenderTarget[w.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let ke=x,ri=0;for(let xn of y.state.lightProbeGridArray)xn.texture!==null&&(ke.textures[ri]=xn.texture,ke.min[ri]=xn.boundingBox.min,ke.max[ri]=xn.boundingBox.max,ke.resolution[ri]=xn.resolution,ke.intensity[ri]=xn.intensity,ri++);for(let xn in ke)ke[xn].length=ri;Ai.probesSH.value=ke.textures,Ai.probesMin.value=ke.min,Ai.probesMax.value=ke.max,Ai.probesResolution.value=ke.resolution,Ai.probesIntensity.value=ke.intensity}la.upload(G,Qu(Ft),Ai,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(la.upload(G,Qu(Ft),Ai,ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(G,"center",q.center),_e.setValue(G,"modelViewMatrix",q.modelViewMatrix),_e.setValue(G,"normalMatrix",q.normalMatrix),_e.setValue(G,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let ke=W.uniformsGroups;for(let ri=0,xn=ke.length;ri<xn;ri++){let Fu=ke[ri];Bt.update(Fu,Ii),Bt.bind(Fu,Ii)}}return Ii}function a0(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function o0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,k,X){let W=Jt.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Jt.get(w.texture).__webglTexture=k,Jt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:X,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let X=Jt.get(w);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,X=0){H=w,F=k,N=X;let W=null,q=!1,vt=!1;if(w){let Et=Jt.get(w);if(Et.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(G.FRAMEBUFFER,Et.__webglFramebuffer),Z.copy(w.viewport),st.copy(w.scissor),_t=w.scissorTest,mt.viewport(Z),mt.scissor(st),mt.setScissorTest(_t),z=-1;return}else if(Et.__webglFramebuffer===void 0)ne.setupRenderTarget(w);else if(Et.__hasExternalTextures)ne.rebindTextures(w,Jt.get(w.texture).__webglTexture,Jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ie=w.depthTexture;if(Et.__boundDepthTexture!==ie){if(ie!==null&&Jt.has(ie)&&(w.width!==ie.image.width||w.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(w)}}let Tt=w.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(vt=!0);let Ht=Jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?W=Ht[k][X]:W=Ht[k],q=!0):w.samples>0&&ne.useMultisampledRTT(w)===!1?W=Jt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[X]:W=Ht,Z.copy(w.viewport),st.copy(w.scissor),_t=w.scissorTest}else Z.copy(Dt).multiplyScalar(at).round(),st.copy(Yt).multiplyScalar(at).round(),_t=Ut;if(X!==0&&(W=T),mt.bindFramebuffer(G.FRAMEBUFFER,W)&&mt.drawBuffers(w,W),mt.viewport(Z),mt.scissor(st),mt.setScissorTest(_t),q){let Et=Jt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,Et.__webglTexture,X)}else if(vt){let Et=k;for(let Tt=0;Tt<w.textures.length;Tt++){let Ht=Jt.get(w.textures[Tt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Tt,Ht.__webglTexture,X,Et)}}else if(w!==null&&X!==0){let Et=Jt.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Et.__webglTexture,X)}z=-1};function Nu(w){let k=Jt.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Le.textureFormatReadable(w.format),k.__typeReadable=Le.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,X,W,q,vt,Nt,Et=0){if(!(w&&w.isWebGLRenderTarget)){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt){let Ht=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,Tt);try{let ie=w.textures[Et],ve=ie.format,Pt=ie.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Et);let me=Nu(ie);if(me.__formatReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-W&&X>=0&&X<=w.height-q&&G.readPixels(k,X,W,q,pt.convert(ve),pt.convert(Pt),vt)}finally{mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,k,X,W,q,vt,Nt,Et=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=Jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt]),Array.isArray(Tt)&&(Tt=Tt[0]),Tt)if(k>=0&&k<=w.width-W&&X>=0&&X<=w.height-q){let Ht=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,Tt);let ie=w.textures[Et],ve=ie.format,Pt=ie.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Et);let me=Nu(ie);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.bufferData(G.PIXEL_PACK_BUFFER,vt.byteLength,G.STREAM_READ),G.readPixels(k,X,W,q,pt.convert(ve),pt.convert(Pt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(G.READ_FRAMEBUFFER,Ht);let Fe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await uf(G,Fe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,vt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Je),G.deleteSync(Fe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,X=0){let W=Math.pow(2,-X),q=Math.floor(w.image.width*W),vt=Math.floor(w.image.height*W),Nt=k!==null?k.x:0,Et=k!==null?k.y:0;ne.setTexture2D(w,0),mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,X,0,0,Nt,Et,q,vt),mt.unbindTexture()},this.copyTextureToTexture=function(w,k,X=null,W=null,q=0,vt=0){let Nt,Et,Tt,Ht,ie,ve,Pt,me,Je,Fe=w.isCompressedTexture?w.mipmaps[vt]:w.image;if(X!==null)Nt=X.max.x-X.min.x,Et=X.max.y-X.min.y,Tt=X.isBox3?X.max.z-X.min.z:1,Ht=X.min.x,ie=X.min.y,ve=X.isBox3?X.min.z:0;else{let _e=Math.pow(2,-q);Nt=Math.floor(w.width*_e),Et=Math.floor(w.height*_e),w.isDataArrayTexture?Tt=Fe.depth:w.isData3DTexture?Tt=Math.floor(Fe.depth*_e):Tt=1,Ht=0,ie=0,ve=0}W!==null?(Pt=W.x,me=W.y,Je=W.z):(Pt=0,me=0,Je=0);let Ne=pt.convert(k.format),mi=pt.convert(k.type),Ft;k.isData3DTexture?(ne.setTexture3D(k,0),Ft=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ne.setTexture2DArray(k,0),Ft=G.TEXTURE_2D_ARRAY):(ne.setTexture2D(k,0),Ft=G.TEXTURE_2D),mt.activeTexture(G.TEXTURE0),mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),mt.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let Mi=mt.getParameter(G.UNPACK_ROW_LENGTH),Se=mt.getParameter(G.UNPACK_IMAGE_HEIGHT),zs=mt.getParameter(G.UNPACK_SKIP_PIXELS),Ii=mt.getParameter(G.UNPACK_SKIP_ROWS),ko=mt.getParameter(G.UNPACK_SKIP_IMAGES);mt.pixelStorei(G.UNPACK_ROW_LENGTH,Fe.width),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe.height),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ht),mt.pixelStorei(G.UNPACK_SKIP_ROWS,ie),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,ve);let ms=w.isDataArrayTexture||w.isData3DTexture,Hs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let _e=Jt.get(w),Ai=Jt.get(k),ln=Jt.get(_e.__renderTarget),ke=Jt.get(Ai.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,ln.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let ri=0;ri<Tt;ri++)ms&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.get(w).__webglTexture,q,ve+ri),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.get(k).__webglTexture,vt,Je+ri)),G.blitFramebuffer(Ht,ie,Ht+Nt,ie+Et,Pt,me,Pt+Nt,me+Et,G.DEPTH_BUFFER_BIT,G.NEAREST);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Jt.has(w)){let _e=Jt.get(w),Ai=Jt.get(k);mt.bindFramebuffer(G.READ_FRAMEBUFFER,R),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,L);for(let ln=0;ln<Tt;ln++)ms?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,_e.__webglTexture,q,ve+ln):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,q),Hs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ai.__webglTexture,vt,Je+ln):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ai.__webglTexture,vt),q!==0?G.blitFramebuffer(Ht,ie,Ht+Nt,ie+Et,Pt,me,Pt+Nt,me+Et,G.COLOR_BUFFER_BIT,G.NEAREST):Hs?G.copyTexSubImage3D(Ft,vt,Pt,me,Je+ln,Ht,ie,Nt,Et):G.copyTexSubImage2D(Ft,vt,Pt,me,Ht,ie,Nt,Et);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Hs?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(Ft,vt,Pt,me,Je,Nt,Et,Tt,Ne,mi,Fe.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Ft,vt,Pt,me,Je,Fe.width,Fe.height,Tt,Ne,Fe.data):G.texSubImage3D(Ft,vt,Pt,me,Je,Nt,Et,Tt,Ne,mi,Fe):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,vt,Pt,me,Nt,Et,Ne,mi,Fe.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,vt,Pt,me,Fe.width,Fe.height,Ne,Fe.data):G.texSubImage2D(G.TEXTURE_2D,vt,Pt,me,Nt,Et,Ne,mi,Fe);mt.pixelStorei(G.UNPACK_ROW_LENGTH,Mi),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Se),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,zs),mt.pixelStorei(G.UNPACK_SKIP_ROWS,Ii),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,ko),vt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Ft),mt.unbindTexture()},this.initRenderTarget=function(w){Jt.get(w).__webglFramebuffer===void 0&&ne.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ne.setTextureCube(w,0):w.isData3DTexture?ne.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ne.setTexture2DArray(w,0):ne.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){F=0,N=0,H=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return en}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}});var zt,ls=wi(()=>{zt=`
precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 uO;            // world position of the render origin (moves with the player so numbers stay small)
uniform vec3 uSun,uSunC;    // direction to the sun, its colour
uniform vec3 uSH[4];uniform float uAmb; // sky light by direction, and how strong
uniform vec4 uHz;uniform float uHd; // haze: density, base height, scale height, sun glow; how much thicker under the clouds
uniform vec3 uHzA,uHzB;     // haze colour away from / towards the sun
uniform vec4 uCl;           // cloud layer: bottom, top, density, edge softness
uniform vec3 uClA,uClB,uLow,uGlow;// cloud colour low / high, light under the clouds, last light on the horizon
uniform vec4 uLamp;          // electric light: colour, strength
vec3 lampC(float E){return mix(vec3(.66,.76,1.),uLamp.rgb,smoothstep(.12,1.5,E));}   // the last weak glow at the edge of a piste reads as cool white, not brown
uniform float uExp,uT;uniform vec4 uGrade; // exposure, time, grade: saturation, contrast, night
float splus(float x){return x>12.?x:log(1.+exp(x));}
float clF(float y){float a=uCl.w;return a*(splus((y-uCl.x)/a)-splus((y-uCl.y)/a));}
float clR(float y){float a=uCl.w;return 1./(1.+exp(-clamp((y-uCl.x)/a,-30.,30.)))-1./(1.+exp(-clamp((y-uCl.y)/a,-30.,30.)));}
/* how much sunlight is left at height y */
float sunAt(float y){return smoothstep(uCl.y-46.,uCl.y+6.,y);}
float above(float y){return smoothstep(uCl.x+10.,uCl.y+4.,y);}
vec3 cloudCol(float y,float g){float k=smoothstep(uCl.x-10.,uCl.y+8.,y);return mix(uClA,uClB*(1.+1.1*g),k*k);}
/* air between the eye and a point: rgb = light added, a = light kept */
vec4 air(vec3 rel,float yp,float yc){
  float d=length(rel)+1e-3;vec3 v=rel/d;float dy=yp-yc,ady=abs(dy);
  float k=ady<1.?1.:(1.-exp(-ady/uHz.z))*uHz.z/ady;float ab=above(yc);float hz=uHz.x*exp(-max(min(yp,yc)-uHz.y,0.)/uHz.z)*k*d*(1.+uHd*(1.-ab));
  float cl=uCl.z*d*(ady<.6?clR(yc):(clF(yp)-clF(yc))/dy);
  float g=pow(max(dot(v,uSun)*.5+.5,0.),6.);
  // colour of the cloud where the eye actually meets it, not at the far end
  float ys=clamp(yc+dy*clamp(1.1/(cl+1e-3),0.,1.),uCl.x-20.,uCl.y+4.);
  vec3 hc=mix(uHzA,uHzB,g*uHz.w)*ab+uLow*.92*(1.-ab);vec3 cc=cloudCol(ys,g*smoothstep(uCl.y-70.,uCl.y,yc));
  float T=exp(-min(hz+cl,40.));return vec4((hc*hz+cc*cl)/(hz+cl+1e-6)*(1.-T),T);
}
vec3 skyL(vec3 n){return max(uSH[0]+uSH[1]*n.x+uSH[2]*n.y+uSH[3]*n.z,vec3(0.))*uAmb;}
/* sky light at a height: real sky above the clouds, flat grey-blue below */
vec3 amb(vec3 n,float y){float g=max(dot(n,normalize(vec3(uSun.x,.42,uSun.z))),0.);return mix(uLow*(.46+.54*n.y)+uGlow*g*g,skyL(n),above(y));}
vec3 film(vec3 c){c*=uExp;c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uGrade.x);c=max(c,0.);
  c=(c*(c*1.30+.030))/(c*(c*1.24+.62)+.16);                        // gentle shoulder: snow keeps its texture right up to white
  return pow(clamp(c,0.,1.),vec3(1./2.2));}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
#define fin(c) vec4(film(c)+(ign(gl_FragCoord.xy)-.5)/255.,1.)
/* the sky photo: a smooth base times the clouds */
#define SKYT(b,t,uv,l) (textureLod(b,uv,0.).rgb*exp2((textureLod(t,uv,l).rgb-.5)*6.))
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
`});function tp(s,t,e,i,n=!0){let r=s.height(e.x,e.z)+1.48,a=0;for(let o of i){let l=o.x-e.x,c=o.z-e.z,A=Math.hypot(l,c);if(A>60||A<1||l*e.fx+c*e.fz<A*.65)continue;let h=o.y+o.h-.12;if(Math.abs(h-r)>A*.98)continue;let d=!0;for(let u=2;u<A-1;u+=1.75){let f=u/A,I=e.x+l*f,p=e.z+c*f,g=r+(h-r)*f;if(s.height(I,p)+.045>g){d=!1;break}if(n){let C=s.hitTree(I,p,g);if(C&&C.d<C.r+.13){d=!1;break}}}if(d&&++a>=2)return 2}return a}function ep(s,t,e,i=!0){let n=[],r=[],a=[],o=t.length,l=(u,f,I,p=2.45)=>{let g=t.at(u),C=Math.max(u-o,0);for(let v of[1,.87,.73,.58,.4,.23]){let x=I*v*f,_=g.x+g.fx*C-g.fz*x,y=g.z+g.fz*C+g.fx*x,m=s.height(_,y),E=s.hitTree(_,y,m);if(E&&E.d<E.r+1.6||n.some(S=>Math.abs(S.d-u)<6&&(S.x-_)**2+(S.z-y)**2<4))continue;let B={...g,x:_,z:y,y:m,h:p,d:u,side:f};return n.push(B),B}};for(let u=29;u<o-10;){let f=t.at(u),I=t.at(u+32),p=s.m.cloud||[0,0],g=s.height(f.x,f.z),C=I.fx*f.fx+I.fz*f.fz<.974||g<p[1]+18&&g>p[0]-18,v=Ce(f.width*.86,8,19);for(let x of[-1,1])l(u,x,v);u+=C?21:32}for(let u of[-1,1]){let f=t.at(o,u*11);n.push({...f,side:u,y:s.height(f.x,f.z),h:5.2,arch:!0});for(let I of[o+22,o+41])l(I,u,13,2.85)}let c=[];if(i){let u=new Set(t.dist);for(let f=0;f<o;f+=8)u.add(f);for(let f of u){let I=t.at(f),p=tp(s,t,I,n);if(p<2)for(let[g,C,v]of[[24,11,2.65],[16,8,2.85],[12,6.8,3.1],[9,6,3.5]]){for(let x of[-1,1])if(l(I.d+g,x,C,v)&&(p=tp(s,t,I,n),p===2))break;if(p===2)break}p<2&&c.push(f)}}let A=o-200,h=n.filter(u=>u.side===1&&Math.abs(u.d-A)<5).sort((u,f)=>Math.abs(u.d-A)-Math.abs(f.d-A))[0]||l(A,1,Ce(t.at(A).width*.85,9,16),3.25);h&&(h.sign=!0,r.push({...h,label:"GOAL   200 m"})),n.sort((u,f)=>u.d-f.d);for(let u of n)u.num=Math.max(0,Math.ceil((o-u.d)/100));let d=(u,f,I)=>{let p=n.filter(g=>!g.sign&&g.side===I&&Math.abs(g.d-u.d)<22).sort((g,C)=>Math.abs(g.d-u.d)-Math.abs(C.d-u.d))[0];!p||p.sign||(p.sign=!0,r.push({...p,label:f}))};for(let u of e)if(u!==t){let f=t.nearest(u.start.x,u.start.z);if(f.error>40||f.d>o-100)continue;let I=t.at(f.d+86),p=u.at(86),g=(p.z-I.z)*f.fx-(p.x-I.x)*f.fz,C=g>=0?1:-1;if(Math.abs(g)<5)continue;let v=Vs[s.id][u.id][0];a.push({...f,side:C,name:v});for(let x of[f.d-68,f.d+12])x<0||d(t.at(x),C===1?v+"  \u2192":"\u2190  "+v,C)}return d(t.at(28),"\u2191  "+t.name,-1),{posts:n,signs:r,failed:c,forks:a}}var ip=wi(()=>{cn()});function Nc(s,t,e,i){let n=t.x-t.fz*e+t.fx*i,r=t.z+t.fx*e+t.fz*i;return{...t,x:n,z:r,y:s.height(n,r)}}function gE(s,t,e,i){let n=i.finish,r=e.m.town&&Math.hypot(n.x-e.m.goal[0],n.z-e.m.goal[1])<60,a=i.mountain==="niseko"?1:-1,o;for(let f of[a,-a])for(let I of[9,17,22]){if(o)break;let p=Nc(e,n,f*22,I),g=n.yaw-f*.63;p.fx=-Math.sin(g),p.fz=-Math.cos(g);let C=1e6,v=-1e6,x=!1;for(let _ of[-6,-3,0,3,6])for(let y of[-4,0,4]){let m=Nc(e,p,_,y),E=e.hitTree(m.x,m.z,m.y);E&&E.d<E.r+2.6&&(x=!0),C=Math.min(C,m.y),v=Math.max(v,m.y)}v-C>5.5||x||(p.y=(C+v)*.5,o=p)}if(!o)return;let l={zao:"\u8535\u738B  \u6E29\u6CC9\u8857",niseko:"\u30CB\u30BB\u30B3  \u30ED\u30C3\u30B8",matter:"GLACIER"}[i.mountain],c=r?6.6:4.4,A=r?4.1:2.2,h=5,d=3.8,u=r?"#ffca89":"#9ecbdc";s.box(o,0,0,-4,h*2,c+4,d*2,dr,.37);for(let f=0;f<6;f++)s.box(o,0,-d-.04,A-2.6+f*.42,h*2,.055,.11,Bi,.32);s.box(o,0,0,A-.15,10.22,.29,7.82,Bi,.24),s.box(o,0,0,c-.14,10.41,.33,8,Bi,.49);for(let f=-4;f<=4;f++)s.box(o,f*1.02,-d-.12,A+.14,.92,1.82,.14,u,f%3?1.83:1.1),s.box(o,f*1.02,-d-.21,A+1.51,.95,.06,.12,Bi,.42),r&&f!==0&&s.box(o,f*1.02,-d-.1,.79,.89,1.72,.15,u,f%3?1.07:1.84);if(r){s.box(o,0,-d-.54,.03,2.4,3.6,1.26,Bi,.38);for(let f of[-1,1])s.box(o,f*.48,-d-1.19,.24,.84,2.07,.11,"#ffaf68",2.2);s.box(o,0,-d-.8,3.28,10.92,.36,2.21,dr,.44),s.box(o,0,-d-.83,3.63,11.05,.4,2.28,cs,.32);for(let f of[-4,-2,2,4])s.box(o,f,-d-1.38,-2,.15,5.35,.18,dr,.55),s.box(o,f+.22,-d-1.38,2.44,.26,.66,.3,"#ff9941",3.14)}for(let f of[-1,1]){s.box(o,f*4.78,0,-1.4,.43,c+1.4,7.86,Bi,.38);for(let g=-2;g<=2;g++)s.box(o,f*5.025,g*1.28,A+.27,.09,1.72,1.1,u,g%2?.82:1.51);let I=(g,C,v)=>s.local(o,f*g,v,c+C),p=(g,C,v,x)=>s.quad(I(0,2.73+g,-5.16),I(5.88,C,-5.16),I(5.88,C,4.81),I(0,2.73+g,4.81),v,x);p(.37,.44,cs,.34),p(-.18,-.21,dr,.43),s.quad(I(5.88,-.21,-5.16),I(5.88,.44,-5.16),I(5.88,.44,4.81),I(5.88,-.21,4.81),cs,.36);for(let g of[-5.16,4.81])s.quad(I(0,3.1,g),I(5.88,.44,g),I(5.88,-.21,g),I(0,2.55,g),cs,.45),s.quad(I(0,2.58,g),I(5.82,-.17,g),I(5.82,-.52,g),I(0,2.23,g),Bi,.4);for(let g of[-d,d])s.quad(I(0,2.58,g),I(5.45,.03,g),I(5.45,-.23,g),I(0,-.23,g),dr,.5);s.box(o,f*4.72,-4.36,-1.5,.27,c+1.94,.23,dr,.47),s.box(o,f*4.72,-4.39,A-.36,.32,2.34,.31,"#ffcd8d",1.82)}s.box(o,0,-d-.16,c-1.12,5.31,1.22,.55,Bi,.59),s.board(o,0,-d-.466,c-1.03,5,1.04,t.sign(r?l:"YUKIKIRI",Bi),1.16),s.box(o,-2.48,1.88,c+.6,.87,3.37,.95,dr,.33),s.box(o,-2.48,1.88,c+3.88,1.21,.44,1.11,cs,.34)}function mE(s,t,e,i){let n=e%5,r=["#e44624","#0f978a","#efb636","#27648d","#e1eced"][n],a=.9+e%4*.041;function o(l,c,A,h=0){let d;for(let[u,f,I,p=0,g=1]of l){let C=s.pos.length/3;for(let v=0;v<7;v++){let x=v*2*Math.PI/7;if(s.v(...s.local(t,u+Math.cos(x)*I,p+Math.sin(x)*I*g,f*a),c,A,h?-7:-1,h?(f-1.21)*.18:-1),d!=null){let _=(v+1)%7;s.ix.push(d+v,d+_,C+v,C+v,d+_,C+_)}}d=C}}for(let l of[-1,1]){o([[l*.16,-.11,.105],[l*.14,.42,.1,-.072],[l*.11,.96,.126]],Bi,.34),o([[l*.16,-.02,.127,-.04,1.5],[l*.16,.16,.118,-.04,1.18]],pE,.48);let c=l===i?e%3!==1:e%4===1,A=l*(c?.43:.3),h=c?1.76:1.1;o([[l*.18,1.31,.105],[l*.34,c?1.5:1.12,.097,-.035],[A,h,.074,c?-.06:-.25]],r,.65,c),o([[A,h-.045,.077,c?-.06:-.25],[A,h+.09,.092,c?-.09:-.32],[A,h+.145,.001,c?-.09:-.32]],Bi,.51,c)}o([[0,.76,.245,0,.69],[0,1.09,.222,0,.68],[0,1.35,.24,0,.66],[0,1.44,.137]],r,.67),o([[0,.8,.25,0,.71],[0,.87,.25,0,.71]],Bi,.44),o([[0,1.35,.17],[0,1.49,.155]],n===4?_o:cs,.76),o([[0,1.45,.116],[0,1.59,.156],[0,1.65,.141]],Bi,.5),o([[0,1.51,.158,-.019],[0,1.6,.161,-.019]],n%2?"#e9983d":"#68b6ca",.81),o([[0,1.6,.163],[0,1.68,.156],[0,1.763,.094],[0,1.78,.01]],n%2?cs:r,.79)}function sp(s,t,e,i,n,r=!1){let a=n!=="free";if(gE(s,t,e,i),!r)for(let o of[-1,1]){let l=null;for(let c=a?16:7;c>=-3;c--){let A=i.length-c*5,h=i.at(A),d=c>0?11.49+c*.41:11.56-c*.98,u=Nc(e,h,o*d,c<0?-5*c:0);if(s.pole(u,0,0,-.24,1.76,.048,_o,.87,5),l){let f=(p,g)=>[p.x,p.y+g,p.z],I=c%4===0;for(let p of[.14,1.23])s.quad(f(l,p),f(u,p),f(u,p+.102),f(l,p+.102),_o,.97);if(I||c===0){let p=t.sign(c%8===0?"Y U K I K I R I":"\u96EA \u5207    /    SKI",c%8===0?Bi:np),g=Math.hypot(u.x-l.x,u.z-l.z),C={x:(u.x+l.x)/2,y:(u.y+l.y)/2,z:(u.z+l.z)/2,fx:(u.z-l.z)/g,fz:(l.x-u.x)/g};o===1&&(C.fx*=-1,C.fz*=-1),s.board(C,0,0,.31,Math.min(g,4.72),.92,p,.73)}else{let p=s.pos.length/3;for(let[g,C,v]of[[l,0,0],[u,1,0],[u,1,1],[l,0,1]])s.v(...f(g,.19+1.08*v),_o,.89,-3-C,v);s.ix.push(p,p+1,p+2,p,p+2,p+3)}if(a&&c>0&&c<6)for(let p=0;p<(c%2?3:2);p++){let g=c*4+p+(o===1?8:2),C=.18+p*.29,v=Nc(e,u,o*(.76+.24*(g%3)),-C*5),x=h.yaw-o*.98+Math.sin(c+p)*.36;v.fx=-Math.sin(x),v.fz=-Math.cos(x),mE(s,v,g,o)}}if(c>=1&&c%4===1){s.pole(u,o*.23,0,-.48,5.85,.063,Bi,.56,6),s.box(u,o*.86,0,1.72,1.23,3.61,.045,c%8===1?_o:np,.85);for(let f=0;f<3;f++)s.box(u,o*.86,0,1.97+f*.32,1.24,.09,.054,cs,.98);s.board(u,o*.86,-.068,3.53,1.17,1.17,t.sign("\u96EA",Bi,cs,!0),.93)}l=u}}}var Bi,cs,_o,np,dr,pE,rp=wi(()=>{Bi="#112a3d",cs="#f4faff",_o="#e43e26",np="#028990",dr="#6e4334",pE="#495461"});function IE(s){return Xh.has(s)||Xh.set(s,new qt(s).toArray()),Xh.get(s)}function xE(s,t,e,i){let n=i.finish,r=e.height(n.x-n.fz*11,n.z+n.fx*11),a=e.height(n.x+n.fz*11,n.z-n.fx*11),o=Math.max(r,a,e.height(n.x,n.z))+5.3,l={...n,y:o};for(let c of[-1,1]){let A=(c>0?r:a)-o;s.box(l,11*c,0,A-.7,.96,-A+2.8,.85,Ln,.12),s.box(l,11*c,0,A-.25,1.18,2.46,1.04,Fc,.64),s.box(l,11*c,-.5,A+2.4,.38,2.46,.09,Si,1.8);for(let h=0;h<3;h++)s.box(l,11*c,-.5,A+.7+h*.42,1.2,.16,.07,Si,1.4);s.box(l,11*c,0,2.8,1.23,.21,1.03,Si,.7)}s.box(l,0,0,0,22,2.62,.85,Ln,.24),s.box(l,0,0,2.61,23.4,.21,1.08,Si,.44),s.board(l,0,-.46,.15,12.4,2.35,t.sign("F I N I S H",Fc),1.1);for(let c=0;c<6;c++)for(let A=0;A<4;A++)for(let h of[-1,1])(c+A)%2===0&&s.box(l,h*(6.75+c*.64),-.45,.02+A*.64,.64,.64,.04,Si,.96)}var Ln,Fc,ap,Si,op,Jh,Xh,ha,Zh,Uc,jh=wi(()=>{fi();ls();ip();rp();Ln="#132736",Fc="#ee452e",ap="#046fba",Si="#eff7ff",op="#ff771b",Jh="#0c8390",Xh=new Map;ha=class{constructor(){this.pos=[],this.colors=[],this.ix=[],this.uv=[]}v(t,e,i,n,r,a=-1,o=-1){this.pos.push(t,e,i),this.colors.push(...IE(n),r),this.uv.push(a,o)}quad(t,e,i,n,r,a=0){let o=this.pos.length/3;for(let l of[t,e,i,n])this.v(...l,r,a);this.ix.push(o,o+1,o+2,o,o+2,o+3)}box(t,e,i,n,r,a,o,l,c=0){let[A,h,d,u]=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([C,v])=>this.local(t,e+r*C*.5,i+o*v*.5,n)),[f,I,p,g]=[A,h,d,u].map(([C,v,x])=>[C,v+a,x]);this.quad(A,h,I,f,l,c),this.quad(h,d,p,I,l,c),this.quad(d,u,g,p,l,c),this.quad(u,A,f,g,l,c),this.quad(f,I,p,g,l,c),this.quad(A,u,d,h,l,c)}local(t,e,i,n){return[t.x-t.fz*e+t.fx*i,t.y+n,t.z+t.fx*e+t.fz*i]}pole(t,e,i,n,r,a,o,l=0,c=6){let A;for(let h=0;h<=c;h++){let d=6.283185*h/c,u=this.local(t,e+Math.sin(d)*a,i+Math.cos(d)*a,n);if(A){let f=[u[0],u[1]+r,u[2]],I=[A[0],A[1]+r,A[2]];this.quad(A,u,f,I,o,l)}A=u}}board(t,e,i,n,r,a,o,l=.65){let c=this.pos.length/3;for(let[A,h]of[[0,0],[1,0],[1,1],[0,1]]){let d=this.local(t,e+r*(A-.5),i,n+h*a);this.v(...d,Si,l,(o.x+1+A*(o.w-2))/2048,1-(o.y+o.h-1-h*(o.h-2))/2048)}this.ix.push(c,c+1,c+2,c,c+2,c+3)}mesh(t,e=null,i=2){let n=new Ee;n.setAttribute("position",new ee(this.pos,3)),n.setAttribute("paint",new ee(this.colors,4)),n.setAttribute("label",new ee(this.uv,2)),n.setIndex(this.ix);let r=new Xt({side:be,glslVersion:le,uniforms:{...t.u,tSigns:{value:e}},defines:e?{SIGNS:1}:{},vertexShader:zt+`
        in vec4 paint;in vec2 label;out vec2 uvSign;out vec4 vColor,vAt;out vec3 r;
        void main(){
          r=position-uO;uvSign=label;vColor=paint;
          #ifdef SIGNS
            if(label.x< -6.0)r.xz+=vec2(1.,.4)*label.y*sin(5.1*uT+floor(position.x+.5)*1.1+floor(position.z)*.7);
          #endif
          vAt=air(r-cameraPosition,position.y,cameraPosition.y+uO.y);
          gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);
        }`,fragmentShader:zt+`
        in vec4 vColor,vAt;in vec2 uvSign;in vec3 r;out vec4 o;uniform sampler2D tSigns;
        void main(){
          vec3 a=vColor.rgb;
          #ifdef SIGNS
            if(uvSign.x< -2.&&uvSign.x> -5.){
              vec2 c=vec2(45.*uvSign.x,10.*uvSign.y);
              vec2 dc=min(fwidth(c),vec2(.42));
              vec2 d=abs(fract(c)-.5);
              float m=max(smoothstep(.45-dc.x,.46+dc.x,d.x),smoothstep(.45-dc.y,.46+dc.y,d.y));
              if(m<.34)discard;
              a=mix(vec3(.35,.026,.008),a,m);
            }
            if(uvSign.x>=0.){
              vec4 label=texture(tSigns,uvSign);
              if(label.a<.4)discard;
              a=label.rgb*label.rgb;
            }
          #endif
          vec3 N=normalize(cross(dFdx(r),dFdy(r)));float y=r.y+uO.y;
          vec3 sun=uSunC*sunAt(y)*max(dot(N,uSun),0.);
          vec3 light=amb(N,y)+sun+vec3(.09,.12,.15)*max(0.,1.-N.y);
          vec3 c=a*(light*(1.-min(.65,vColor.a*.45))+vec3(vColor.a));
          o=fin(c*vAt.a+vAt.rgb);
        }`}),a=new kt(n,r);return a.frustumCulled=!1,a.renderOrder=i,a}},Zh=class{constructor(){let t=document.createElement("canvas");t.width=t.height=2048,this.x=t.getContext("2d"),this.texture=new ts(t),this.texture.anisotropy=4,this.map=new Map,this.row=0,this.col=0,this.line=0}sign(t,e=Ln,i=Si,n=!1){let r=[t,e,i,n].join(".");if(this.map.has(r))return this.map.get(r);let a=n?100:596,o=n?100:126;this.col+a>2048&&(this.row+=this.line+4,this.line=0,this.col=0);let l={x:this.col,y:this.row,w:a,h:o};this.line=Math.max(this.line,o),this.col+=a+5;let c=this.x;return c.save(),c.translate(l.x,l.y),c.fillStyle=e,c.beginPath(),n?c.arc(a/2,o/2,a/2-1,0,Math.PI*2):c.roundRect(1,1,a-2,o-2,7),c.fill(),c.lineWidth=n?5:6,c.strokeStyle=i,c.stroke(),c.fillStyle=i,c.textAlign="center",c.textBaseline="middle",c.font=n?t==="\u96EA"?'700 58px "Zen Kaku Gothic New",sans-serif':'600 68px "Barlow Condensed",sans-serif':'700 64px "Zen Kaku Gothic New",sans-serif',c.fillText(t,a/2,o/2+(n?2:-1),a-26),c.restore(),this.map.set(r,l),l}};Uc=class{constructor(t,e,i,n,r=!0,a=!1){this.quiet=a,r=r&&!a,this.W=t,this.route=e;let o=e.finish;t.terrain.A.material.uniforms.uArrival.value.set(o.x,o.z,o.fx,o.fz),a&&t.terrain.A.material.uniforms.uArrival.value.set(99999,99999,0,0),t.ramps=n==="air"?e.jumps:[];let l=new ha,c=new Zh,A=this.plan=ep(t,e,i);this.atlas=c.texture;let h=u=>({...u,y:t.height(u.x,u.z)});if(r||n!=="free"){let u=0;for(let f of A.posts){if(f.d===e.length&&Math.abs(Math.hypot(f.x-o.x,f.z-o.z)-11)<.01)continue;let I=f.side>0,p=I?op:Jh;l.pole(f,0,0,-.38,f.h+.38,.054,Ln,.08,5),l.pole(f,0,0,f.h-.8,.82,.074,p,.88,5),l.pole(f,0,0,f.h-.89,.145,.079,Si,1.38,5),!f.sign&&f.num>0&&u++%4<2&&l.board(f,0,-.084,f.h-.62,.54,.54,c.sign(""+f.num,p,Si,!0),.94)}for(let f of A.signs)l.box(f,0,0,1.7,4.05,.92,.12,Ln,.24),l.box(f,0,0,2.62,4.18,.09,.22,Si,.45),l.board(f,0,-.075,1.74,3.98,.84,c.sign(f.label,f.label.includes("GOAL")?Fc:Ln));for(let[f,I]of e.checks.entries())for(let p of[-1,1]){let g=h(e.at(I.d,p*10.8));l.pole(g,0,0,-.48,4.52,.088,Ln,.2),l.box(g,p*.49,0,1.12,.96,2.9,.046,Jh,.65);for(let C=0;C<3;C++)l.box(g,p*.49,0,1.33+C*.39,.97,.095,.078,Si,.98);l.board(g,p*.49,-.041,2.73,.88,.88,c.sign(String(f+1),Ln,Si,!0),1)}if(n==="free"){let f=h(e.at(e.scenic.d,-8));l.pole(f,0,0,-.4,2.88,.086,Ln,.18),l.board(f,0,-.095,1.6,4.2,.88,c.sign("\u25C7  "+e.spot,Jh),.78)}}if(n==="race")for(let u of e.gates){let f=u.n%2===0?Fc:ap;for(let I of[-1,1]){let p=h(e.at(u.d,u.move+I*u.half));for(let g of[0,I*1.22])l.pole(p,g,0,-.42,2.85,.055,f,.8),l.pole(p,g,0,2.23,.18,.057,Si,1.1);l.box(p,I*.61,0,1.16,1.24,1.02,.05,f,1.05),l.box(p,I*.61,0,1.26,1.25,.09,.062,Si,1.08),l.board(p,I*.61,-.04,1.42,.65,.65,c.sign(String(u.n+1),f,Si,!0),1.1)}}if(n==="air")for(let u of e.jumps)for(let f of[-1,1]){let I=h(e.at(u.d-1,f*6.8));l.pole(I,0,0,-.5,4.8,.08,ap,.6),l.box(I,f*.51,0,1.7,1.02,2.5,.058,op,.83);for(let p=0;p<3;p++)l.board(I,f*.51,-.05,1.9+p*.72,.67,.67,c.sign("\u2191",Ln,Si,!0),.92)}a||xE(l,c,t,e),this.mesh=l.mesh(t,c.texture),this.mesh.visible=!a,t.scene.add(this.mesh);let d=new ha;sp(d,c,t,e,n,a),this.area=d.mesh(t,c.texture),this.area.visible=!1,t.scene.add(this.area),t.course=this}update(t){let e=this.route.finish;this.area.visible=Math.hypot(t.x-e.x,t.z-e.z)<380}dispose(){this.W.course===this&&(this.W.course=null),this.W.scene.remove(this.area),this.area.geometry.dispose(),this.area.material.dispose(),this.W.scene.remove(this.mesh),this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.atlas.dispose()}}});var qc,xp=wi(()=>{qc=class{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(t){if(!this.workers[t]){let e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){let i=this.workersResolve[t];if(i&&i(e),this.queue.length){let{resolve:n,msg:r,transfer:a}=this.queue.shift();this.workersResolve[t]=n,this.workers[t].postMessage(r,a)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(i=>{let n=this._getIdleWorker();n!==-1?(this._initWorker(n),this.workerStatus|=1<<n,this.workersResolve[n]=i,this.workers[n].postMessage(t,e)):this.queue.push({resolve:i,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}});function Cp(s){return new TextDecoder().decode(s)}function vp(s){let t=new Uint8Array(s.buffer,s.byteOffset,Li.length);if(t[0]!==Li[0]||t[1]!==Li[1]||t[2]!==Li[2]||t[3]!==Li[3]||t[4]!==Li[4]||t[5]!==Li[5]||t[6]!==Li[6]||t[7]!==Li[7]||t[8]!==Li[8]||t[9]!==Li[9]||t[10]!==Li[10]||t[11]!==Li[11])throw new Error("Missing KTX 2.0 identifier.");let e={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},i=17*Uint32Array.BYTES_PER_ELEMENT,n=new mr(s,Li.length,i,!0);e.vkFormat=n._nextUint32(),e.typeSize=n._nextUint32(),e.pixelWidth=n._nextUint32(),e.pixelHeight=n._nextUint32(),e.pixelDepth=n._nextUint32(),e.layerCount=n._nextUint32(),e.faceCount=n._nextUint32(),e.levelCount=n._nextUint32(),e.supercompressionScheme=n._nextUint32();let r=n._nextUint32(),a=n._nextUint32(),o=n._nextUint32(),l=n._nextUint32(),c=n._nextUint64(),A=n._nextUint64(),h=3*Math.max(e.levelCount,1)*8,d=new mr(s,Li.length+i,h,!0);for(let Z=0,st=Math.max(e.levelCount,1);Z<st;Z++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});let u=new mr(s,r,a,!0);u._skip(4);let f=u._nextUint16(),I=u._nextUint16(),p=u._nextUint16(),g=u._nextUint16(),C={vendorId:f,descriptorType:I,versionNumber:p,colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},v=(g/4-6)/4;for(let Z=0;Z<v;Z++){let st={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&st.channelType?(st.sampleLower=u._nextInt32(),st.sampleUpper=u._nextInt32()):(st.sampleLower=u._nextUint32(),st.sampleUpper=u._nextUint32()),C.samples[Z]=st}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(C);let x=new mr(s,o,l,!0);for(;x._offset<l;){let Z=x._nextUint32(),st=x._scan(Z),_t=Cp(st);if(e.keyValue[_t]=x._nextUint8Array(Z-st.byteLength-1),_t.match(/^ktx/i)){let J=Cp(e.keyValue[_t]);e.keyValue[_t]=J.substring(0,J.lastIndexOf("\0"))}x._skip(Z%4?4-Z%4:0)}if(A<=0)return e;let _=new mr(s,c,A,!0),y=_._nextUint16(),m=_._nextUint16(),E=_._nextUint32(),B=_._nextUint32(),S=_._nextUint32(),b=_._nextUint32(),Q=[];for(let Z=0,st=Math.max(e.levelCount,1);Z<st;Z++)Q.push({imageFlags:_._nextUint32(),rgbSliceByteOffset:_._nextUint32(),rgbSliceByteLength:_._nextUint32(),alphaSliceByteOffset:_._nextUint32(),alphaSliceByteLength:_._nextUint32()});let T=c+_._offset,R=T+E,L=R+B,F=L+S,N=new Uint8Array(s.buffer,s.byteOffset+T,E),H=new Uint8Array(s.buffer,s.byteOffset+R,B),z=new Uint8Array(s.buffer,s.byteOffset+L,S),V=new Uint8Array(s.buffer,s.byteOffset+F,b);return e.globalData={endpointCount:y,selectorCount:m,imageDescs:Q,endpointsData:N,selectorsData:H,tablesData:z,extendedData:V},e}var mr,_S,Li,Ep=wi(()=>{mr=class{constructor(t,e,i,n){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,i),this._littleEndian=n,this._offset=0}_nextUint8(){let t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){let t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){let t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){let t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){let t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){let e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e=0){let i=this._offset,n=0;for(;this._dataView.getUint8(this._offset)!==e&&n<t;)n++,this._offset++;return n<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+i,n)}},_S=new Uint8Array([0]),Li=[171,75,84,88,32,50,48,187,13,10,26,10]});var Ro,Oe,pa,Fn,au,_p,yp,Bp=wi(()=>{au={env:{emscripten_notify_memory_growth:s=>{pa=new Uint8Array(Oe.exports.memory.buffer),Fn=new DataView(pa.buffer)}}},_p=class{init(){return Ro||(typeof fetch<"u"?Ro=fetch(`data:application/wasm;base64,${yp}`).then(s=>s.arrayBuffer()).then(s=>WebAssembly.instantiate(s,au)).then(this._init):Ro=WebAssembly.instantiate(Buffer.from(yp,"base64"),au).then(this._init),Ro)}_init(s){Oe=s.instance,au.env.emscripten_notify_memory_growth(0)}decode(s,t=0){if(!Oe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let e=s.byteLength,i=Oe.exports.malloc(e);if(pa.set(s,i),t===0&&(t=Number(Oe.exports.ZSTD_findDecompressedSize(i,e))),t===-1){Oe.exports.free(i);let o=[];for(let h of this.decodeStreaming([s]))o.push(h);if(o.length===1)return o[0];let l=o.reduce((h,d)=>h+d.byteLength,0),c=new Uint8Array(l),A=0;for(let h of o)c.set(h,A),A+=h.byteLength;return c}let n=Oe.exports.malloc(t),r=Oe.exports.ZSTD_decompress(n,t,i,e),a=pa.slice(n,n+r);return Oe.exports.free(i),Oe.exports.free(n),a}*decodeStreaming(s){if(!Oe)throw new Error("ZSTDDecoder: Await .init() before decoding.");let t=Oe.exports.ZSTD_DStreamInSize(),e=Oe.exports.malloc(t),i=Oe.exports.ZSTD_DStreamOutSize(),n=Oe.exports.malloc(i),r=Oe.exports.ZSTD_createDCtx(),a=4,o=4,l=Oe.exports.malloc(12),c=Oe.exports.malloc(12),A=0;for(let h of s){let d=Oe.exports.malloc(h.byteLength);for(pa.set(h,d),Fn.setInt32(l,d,!0),Fn.setInt32(l+a,h.byteLength,!0),Fn.setInt32(l+a+o,0,!0);Fn.getUint32(l+a+o,!0)<Fn.getUint32(l+a,!0);){Fn.setInt32(c,n,!0),Fn.setInt32(c+a,i,!0),Fn.setInt32(c+a+o,0,!0),A=Oe.exports.ZSTD_decompressStream(r,c,l);let u=Fn.getUint32(c+a+o,!0);yield pa.slice(n,n+u)}Oe.exports.free(d)}if(Oe.exports.ZSTD_freeDCtx(r),Oe.exports.free(e),Oe.exports.free(n),Oe.exports.free(l),Oe.exports.free(c),A!==0)throw new Error("Incomplete stream, more data expected.")}},yp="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QQhyIQBBACEDA0AgACADTQ0DIANBQGshAwwACwALQWwhCiAOIA5B/ABqIA5B+ABqIAUgBhAGIgJBiH9LDQEgDigCeCIDIARLDQEgACAOIA4oAnwgByAIIAMgDRAlIAEgADYCACACIQoMAQtBbCEKCyAOQYABaiQAIAoLcAEEfyAAQgA3AgAgAgRAIAFBCmohBiABKAIEIQRBACECQQAhAQNAIAEgBHZFBEAgAiAGIAFBA3RqLQAAIgUgAiAFSxshAiABQQFqIQEgAyAFQRZLaiEDDAELCyAAIAI2AgQgACADQQggBGt0NgIACwuuAQEEfyABIAIoAgQiAyABKAIEaiIENgIEIAAgA0ECdEGwGWooAgAgASgCAEEAIARrdnE2AgACQCAEQSFPBEAgAUGwGjYCCAwBCyABKAIIIgMgASgCEE8EQCABEAwMAQsgAyABKAIMIgVGDQAgASADIAMgBWsgBEEDdiIGIAMgBmsgBUkbIgNrIgU2AgggASAEIANBA3RrNgIEIAEgBSgAADYCAAsgACACQQhqNgIEC40CAgN/AX4gACACaiEEAkACQCACQQhOBEAgACABayICQXlIDQELA0AgACAETw0CIAAgAS0AADoAACAAQQFqIQAgAUEBaiEBDAALAAsCQAJAIAJBb0sNACAAIARBIGsiAksNACABKQAAIQYgACABKQAINwAIIAAgBjcAACACIABrIgVBEU4EQCAAQRBqIQAgASEDA0AgAykAECEGIAAgAykAGDcACCAAIAY3AAAgAykAICEGIAAgAykAKDcAGCAAIAY3ABAgA0EgaiEDIABBIGoiACACSQ0ACwsgASAFaiEBDAELIAAhAgsDQCACIARPDQEgAiABLQAAOgAAIAJBAWohAiABQQFqIQEMAAsACwvfAQEGf0G6fyEKAkAgAigCBCIIIAIoAgAiCWoiDSABIABrSw0AQWwhCiAJIAQgAygCACILa0sNACAAIAlqIgQgAigCCCIMayECIAAgAUEgayIBIAsgCUEAEDMgAyAJIAtqNgIAAkACQCAEIAVrIAxPBEAgAiEFDAELIAwgBCAGa0sNAiAHIAcgAiAFayIDaiICIAhqTwRAIAhFDQIgBCACIAj8CgAADAILQQAgA2siAARAIAQgAiAA/AoAAAsgAyAIaiEIIAQgA2shBAsgBCABIAUgCEEBEDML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"});var Sp,Mp,bS,wp=wi(()=>{fi();Sp="display-p3",Mp="display-p3-linear",bS={...Ie.spaces[hi],outputColorSpaceConfig:{drawingBufferColorSpace:hi,toneMappingMode:"extended"}}});async function GE(s){let{vkFormat:t}=s;if(Au[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+t);Ir[t]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+t);let e;s.supercompressionScheme===2&&(cu||(cu=new Promise((a,o)=>{let l=new _p;l.init().then(()=>a(l),o)})),e=await cu);let i=[];for(let a=0;a<s.levels.length;a++){let o=Math.max(1,s.pixelWidth>>a),l=Math.max(1,s.pixelHeight>>a),c=s.pixelDepth?Math.max(1,s.pixelDepth>>a):0,A=s.levels[a],h;if(s.supercompressionScheme===0)h=A.levelData;else if(s.supercompressionScheme===2)h=e.decode(A.levelData,A.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Ir[t]===oi?d=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Ir[t]===Ke||Ir[t]===ss?d=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ir[t]===Xr||Ir[t]===Zr?d=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):d=h,i.push({data:d,width:o,height:l,depth:c})}let n=s.levelCount===0||i.length>1,r;if(OE.has(Au[t]))r=s.pixelDepth===0?new sn(i[0].data,s.pixelWidth,s.pixelHeight):new kr(i[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth),r.mipmaps=i,r.minFilter=n?Jr:we,r.magFilter=we,r.generateMipmaps=s.levelCount===0,r.normalized=kE.has(t);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(s.faceCount===6){let a=[];for(let o=0;o<6;o++){let l=[];for(let c of i){let A=c.data.length/6;l.push({data:c.data.subarray(o*A,(o+1)*A),width:c.width,height:c.height})}a.push({mipmaps:l,width:s.pixelWidth,height:s.pixelHeight})}r=new zr(a)}else r=new ys(i,s.pixelWidth,s.pixelHeight);r.minFilter=n?si:Re,r.magFilter=Re}return r.type=Ir[t],r.format=Au[t],r.colorSpace=Ig(s),r.needsUpdate=!0,r}function Ig(s){let t=s.dataFormatDescriptor[0];return t.colorPrimaries===1?t.transferFunction===2?hi:Jn:t.colorPrimaries===10?t.transferFunction===2?Sp:Mp:t.colorPrimaries===0?je:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),je)}var UE,PE,ou,lu,cu,hs,OE,kE,Au,Ir,xg=wi(()=>{fi();xp();Ep();Bp();wp();UE=new URL("../libs/basis/basis_transcoder.wasm",import.meta.url).toString(),PE=new URL("../libs/basis/basis_transcoder.js",import.meta.url).toString(),ou=new WeakMap,lu=0,hs=class s extends $s{constructor(t){super(t),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new qc,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await t.init(),this.detectSupport(t)}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-s3tc"),bptcSupported:t.hasFeature("texture-compression-bc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){let t=new tr(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials);let e=new tr(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials),e.setResponseType("arraybuffer");let i,n;this.transcoderPath===""?(i=t.loadAsync(PE),n=e.loadAsync(UE)):(t.setPath(this.transcoderPath),i=t.loadAsync("basis_transcoder.js"),e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([i,n]).then(([r,a])=>{let o=s.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(s.EngineFormat),"let _EngineType = "+JSON.stringify(s.EngineType),"let _TranscoderFormat = "+JSON.stringify(s.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(s.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{let c=new Worker(this.workerSourceURL),A=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:A},[A]),c})}),lu>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),lu++}return this.transcoderPending}load(t,e,i,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");let r=new tr(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(t,a=>{this.parse(a,e,n)},i,n)}parse(t,e,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(ou.has(t))return ou.get(t).promise.then(e).catch(i);this._createTexture(t).then(n=>e?e(n):null).catch(i)}_createTextureFrom(t,e){let{type:i,error:n,data:{faces:r,width:a,height:o,format:l,type:c,dfdFlags:A}}=t;if(i==="error")return Promise.reject(n);let h;if(e.faceCount===6)h=new zr(r,l,c);else{let d=r[0].mipmaps;h=e.layerCount>1?new qa(d,a,o,e.layerCount,l,c):new ys(d,a,o,l,c)}return h.minFilter=r[0].mipmaps.length===1?Re:si,h.magFilter=Re,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=Ig(e),h.premultiplyAlpha=!!(A&1),h}async _createTexture(t,e={}){let i=vp(new Uint8Array(t)),n=i.vkFormat===1000066e3&&i.dataFormatDescriptor[0].colorModel===167;if(!(i.vkFormat===0||n&&!this.workerConfig.astcHDRSupported))return GE(i);let a=e,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:a},[t])).then(l=>this._createTextureFrom(l.data,i));return ou.set(t,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),lu--}};hs.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};hs.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};hs.EngineFormat={RGBAFormat:Pe,RGBA_ASTC_4x4_Format:os,RGB_BPTC_UNSIGNED_Format:na,RGBA_BPTC_Format:Ls,RGBA_ETC2_EAC_Format:cr,RGBA_PVRTC_4BPPV1_Format:Ds,RGBA_S3TC_DXT5_Format:as,RGB_ETC1_Format:$r,RGB_ETC2_Format:lr,RGB_PVRTC_4BPPV1_Format:jr,RGBA_S3TC_DXT1_Format:rs};hs.EngineType={UnsignedByteType:Kt,HalfFloatType:Ke,FloatType:oi};hs.BasisWorker=function(){let s,t,e,i=_EngineFormat,n=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(f){let I=f.data;switch(I.type){case"init":s=I.config,o(I.transcoderBinary);break;case"transcode":t.then(()=>{try{let{faces:p,buffers:g,width:C,height:v,hasAlpha:x,format:_,type:y,dfdFlags:m}=l(I.buffer);self.postMessage({type:"transcode",id:I.id,data:{faces:p,width:C,height:v,hasAlpha:x,format:_,type:y,dfdFlags:m}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:I.id,error:p.message})}});break}});function o(f){t=new Promise(I=>{e={wasmBinary:f,onRuntimeInitialized:I},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(f){let I=new e.KTX2File(new Uint8Array(f));function p(){I.close(),I.delete()}if(!I.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(I.isUASTC())g=a.UASTC;else if(I.isETC1S())g=a.ETC1S;else if(I.isHDR())g=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");let C=I.getWidth(),v=I.getHeight(),x=I.getLayers()||1,_=I.getLevels(),y=I.getFaces(),m=I.getHasAlpha(),E=I.getDFDFlags(),{transcoderFormat:B,engineFormat:S,engineType:b}=h(g,C,v,m);if(!C||!v||!_)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!I.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");let Q=[],T=[];for(let R=0;R<y;R++){let L=[];for(let F=0;F<_;F++){let N=[],H,z;for(let Z=0;Z<x;Z++){let st=I.getImageLevelInfo(F,Z,R);R===0&&F===0&&Z===0&&(st.origWidth%4!==0||st.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),_>1?(H=st.origWidth,z=st.origHeight):(H=st.width,z=st.height);let _t=new Uint8Array(I.getImageTranscodedSizeInBytes(F,Z,0,B)),J=I.transcodeImage(_t,F,Z,R,B,0,-1,-1);if(b===n.HalfFloatType&&(_t=new Uint16Array(_t.buffer,_t.byteOffset,_t.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!J)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");N.push(_t)}let V=u(N);L.push({data:V,width:H,height:z}),T.push(V.buffer)}Q.push({mipmaps:L,width:C,height:v,format:S,type:b})}return p(),{faces:Q,buffers:T,width:C,height:v,hasAlpha:m,dfdFlags:E,format:S,type:b}}let c=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[i.RGBA_ASTC_4x4_Format,i.RGBA_ASTC_4x4_Format],engineType:[n.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[i.RGBA_BPTC_Format,i.RGBA_BPTC_Format],engineType:[n.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[i.RGBA_S3TC_DXT1_Format,i.RGBA_S3TC_DXT5_Format],engineType:[n.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[i.RGB_ETC2_Format,i.RGBA_ETC2_EAC_Format],engineType:[n.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[i.RGB_ETC1_Format],engineType:[n.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[i.RGB_PVRTC_4BPPV1_Format,i.RGBA_PVRTC_4BPPV1_Format],engineType:[n.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[i.RGB_BPTC_UNSIGNED_Format],engineType:[n.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[i.RGBAFormat,i.RGBAFormat],engineType:[n.UnsignedByteType,n.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[i.RGBAFormat],engineType:[n.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],A={[a.ETC1S]:c.filter(f=>f.basisFormat.includes(a.ETC1S)).sort((f,I)=>f.priorityETC1S-I.priorityETC1S),[a.UASTC]:c.filter(f=>f.basisFormat.includes(a.UASTC)).sort((f,I)=>f.priorityUASTC-I.priorityUASTC),[a.UASTC_HDR]:c.filter(f=>f.basisFormat.includes(a.UASTC_HDR)).sort((f,I)=>f.priorityHDR-I.priorityHDR)};function h(f,I,p,g){let C=A[f];for(let v=0;v<C.length;v++){let x=C[v];if(x.if&&!s[x.if]||!x.basisFormat.includes(f)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(d(I)&&d(p)))continue;let _=x.transcoderFormat[g?1:0],y=x.engineFormat[g?1:0],m=x.engineType[0];return{transcoderFormat:_,engineFormat:y,engineType:m}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(f){return f<=2?!0:(f&f-1)===0&&f!==0}function u(f){if(f.length===1)return f[0];let I=0;for(let C=0;C<f.length;C++){let v=f[C];I+=v.byteLength}let p=new Uint8Array(I),g=0;for(let C=0;C<f.length;C++){let v=f[C];p.set(v,g),g+=v.byteLength}return p}};OE=new Set([Pe,ar,di,Ri]),kE=new Set([91]),Au={109:Pe,103:di,100:Ri,97:Pe,83:di,76:Ri,91:Pe,43:Pe,37:Pe,22:di,16:di,15:Ri,9:Ri,123:ar,122:ar,152:cr,148:lr,153:ta,154:ea,155:Ar,156:ia,1000066e3:os,158:os,157:os,1000066004:Qs,166:Qs,165:Qs,134:rs,133:rs,132:Rs,131:Rs,138:as,137:as,140:ra,139:sa,142:aa,141:hr,146:Ls,145:Ls,1000054005:Ds,1000054001:Ds,1000054004:or,1000054e3:or},Ir={109:oi,103:oi,100:oi,97:Ke,83:Ke,76:Ke,91:ss,43:Kt,37:Kt,22:Kt,16:Kt,15:Kt,9:Kt,123:Xr,122:Zr,152:Kt,148:Kt,153:Kt,154:Kt,155:Kt,156:Kt,1000066e3:Ke,158:Kt,157:Kt,1000066004:Ke,166:Kt,165:Kt,134:Kt,133:Kt,132:Kt,131:Kt,138:Kt,137:Kt,140:Kt,139:Kt,142:Kt,141:Kt,146:Kt,145:Kt,1000054005:Kt,1000054001:Kt,1000054004:Kt,1000054e3:Kt}});var yg={};Uu(yg,{blob:()=>Oi,bytes:()=>us,data:()=>Us,f16:()=>du,grid:()=>Jc,heightTex:()=>Xc,image:()=>Fs,initKtx:()=>fu,ktx:()=>ki,prog:()=>Un});async function us(s){return zE&&/\.(bin|ktx2)$/.test(s)?HE(await Cg(s+".txt")):Cg(s)}async function Cg(s){let t=await fetch(s,{signal:typeof AbortSignal.timeout=="function"?AbortSignal.timeout(12e4):void 0});if(!t.ok)throw new Error(s+" "+t.status);if(!t.body)return await t.arrayBuffer();let e=t.body.getReader(),i=[],n=0;for(;;){let{done:o,value:l}=await e.read();if(o)break;i.push(l),n+=l.length,Un.got+=l.length,Un.on?.()}let r=new Uint8Array(n),a=0;for(let o of i)r.set(o,a),a+=o.length;return r.buffer}async function Jc(s){let t=await us(s),e=new DataView(t),i=e.getUint32(4,!0),n=e.getUint32(8,!0),r=e.getFloat32(12,!0),a=e.getFloat32(16,!0),o=e.getUint32(20,!0),l=await vg(t,24,o),c=i*n,A=new Float32Array(c),h=new Int32Array(i),d=new Int32Array(i);for(let u=0,f=0;u<n;u++){let I=0,p=0;for(let C=0;C<i;C++,f++){let v=l[f]|l[c+f]<<8|l[2*c+f]<<16,x=v&1?-(v+1>>1):v>>1,_;u===0?_=x+p:C===0?_=x+h[0]:_=x+p+h[C]-I,I=h[C],p=_,d[C]=_,A[f]=_*r+a}let g=h;h=d,d=g}return{w:i,h:n,H:A}}async function Oi(s){let t=await us(s),e=new DataView(t),i=e.getUint32(4,!0),n=e.getUint32(8,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,12,i))),a=await vg(t,12+i,n),o={};for(let[l,c,A,h]of r)o[l]=new VE[c](a.buffer,a.byteOffset+A,h);return o}async function Fs(s,{format:t=Pe,wrap:e=!1,mips:i=!0,aniso:n=4,nearest:r=!1,flip:a=!1}={}){let o=await createImageBitmap(new Blob([await us(s)]),{premultiplyAlpha:"none",colorSpaceConversion:"none"}),l=new ui(o);return l.format=t,l.flipY=a,l.generateMipmaps=i,l.minFilter=r?we:i?si:Re,l.magFilter=r?we:Re,l.wrapS=l.wrapT=e?nn:bi,l.anisotropy=n,l.colorSpace=je,l.needsUpdate=!0,l}function fu(s,t){Eg=new hs().setTranscoderPath(t).detectSupport(s)}async function ki(s,{wrap:t=!1,aniso:e=4}={}){let i=await us(s),n=await new Promise((r,a)=>Eg.parse(i,r,a));return n.wrapS=n.wrapT=t?nn:bi,n.anisotropy=e,n.colorSpace=je,n.needsUpdate=!0,n}function Xc(s){let t=s.w*s.h,e=new Uint16Array(t*2),i=new Uint16Array(7168),n=new Uint16Array(16385);for(let a=0;a<7168;a++)i[a]=du(a-1e3);for(let a=0;a<=16384;a++)n[a]=du(a/4096);for(let a=0;a<t;a++){let o=s.H[a],l=o<2048?1:o<4096?2:4,c=l*Math.floor(o/l);e[2*a]=i[c+1e3],e[2*a+1]=n[Math.round((o-c)*4096)]}let r=new sn(e,s.w,s.h,di,Ke);return r.minFilter=si,r.magFilter=Re,r.generateMipmaps=!0,r.needsUpdate=!0,r}var vg,Un,zE,HE,VE,Eg,du,Us,ga=wi(()=>{fi();xg();vg=async(s,t,e)=>new Uint8Array(await new Response(new Blob([new Uint8Array(s,t,e)]).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),Un={got:0,want:1,on:null,label:""},zE=typeof document<"u"&&document.querySelector("meta[name=pack]")?.content==="b64",HE=s=>{let t=new Uint8Array(s),e=t.length,i=new Uint8Array(256);"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("").forEach((a,o)=>i[a.charCodeAt(0)]=o);let n=t[e-1]===61?t[e-2]===61?2:1:0,r=new Uint8Array(e/4*3-n);for(let a=0,o=0;a<e;a+=4){let l=i[t[a]]<<18|i[t[a+1]]<<12|i[t[a+2]]<<6|i[t[a+3]];r[o++]=l>>16,o<r.length&&(r[o++]=l>>8&255),o<r.length&&(r[o++]=l&255)}return r.buffer};VE={f4:Float32Array,u1:Uint8Array,i2:Int16Array,u2:Uint16Array,u4:Uint32Array,i1:Int8Array};du=(()=>{let s=new Float32Array(1),t=new Uint32Array(s.buffer);return e=>{s[0]=e;let i=t[0],n=i>>16&32768,r=(i>>23&255)-112,a=i>>13&1023;return r<=0?n:r>30?n|31743:n|r<<10|a}})();Us=(s,t,e,i,n,r={})=>{let a=new sn(s,t,e,i,n);return a.minFilter=r.mips?si:Re,a.magFilter=Re,a.generateMipmaps=!!r.mips,a.wrapS=a.wrapT=r.wrap?nn:bi,a.needsUpdate=!0,a}});function gu(s,t){return t===0?s:t===1?{...s,fx:-s.fz,fz:s.fx}:t===2?{...s,fx:-s.fx,fz:-s.fz}:{...s,fx:s.fz,fz:-s.fx}}function JE(s,t,e,i,n,r,a){let o=Math.min(e*.78,n?11:5.1),l=-i/2,c=n?3.35:2.9;s.box(t,0,l-.32,-1.7,o+.52,c+1.94,1.1,Ia,.2);let A=n?8:4;for(let h=0;h<A;h++){let d=((h+.5)/A-.5)*o;s.box(t,d,l-.91,.26,o/A-.105,c-.61,.07,h===0||h===A-1?a:r,h===0||h===A-1?.64:1.48),s.box(t,d,l-.96,1.61,o/A,.072,.06,Lo,.22)}s.box(t,0,l-1.2,c-.06,o+1.2,.3,2.48,Lo,.38),s.box(t,0,l-1.28,c+.24,o+1.33,.38,2.57,Qo,.28),s.box(t,0,l-2.46,c-.024,o+1.1,.096,.09,r,2.3);for(let h of[-1,1])s.box(t,h*(o/2+.2),l-2.12,-1.32,.24,c+1.32,.24,Lo,.42),s.box(t,h*(o/2-.24),l-2.08,c-.76,.28,.59,.32,r,2.9)}function Ug(s,t,e,i){if(!t.bx||!e.goal)return;let n=new ha,r=!!e.stars,[a,o]=e.goal;for(let c=0;c<t.bx.length;c+=6){let[A,h,d,u,f,I]=t.bx.subarray(c,c+6),p=Math.hypot(A-a,h-o);if(p>288||Math.min(d,u)<4.2)continue;let g={x:A,z:h,y:I,fx:Math.sin(f),fz:-Math.cos(f)},C=d*u>420,v=c/6%5,x=[Fg,"#98725b","#675449","#813f2a","#52372b"][v],_=r?["#ffc37c","#ffda98","#ffc174","#ffb266","#ffd698"][v]:"#ffb361",y=r?["#377797","#217f7d","#bb4435","#476078","#a74a35"][v]:"#e45337",m=(A-a)*g.fx+(h-o)*g.fz,E=(h-o)*g.fx-(A-a)*g.fz,B=Math.abs(m)>Math.abs(E)?m>0?0:2:E>0?1:3,S=i(A,h),b=Math.max(2,Math.round((I-S-.1)/2.9));if(C){let Q=gu(g,B),T=B%2?u:d,R=B%2?d:u,L=Math.min(18,T*.51);n.box(Q,-T*.11,0,.26,L,3.12,R*.55,Ia,.26),n.box(Q,-T*.11,0,3.27,L+1.34,.56,R*.55+1.14,Qo,.28),n.box(Q,-T*.11,-R*.275-.06,1.62,L*.88,.93,.13,_,1.25);for(let F=-3;F<=3;F++)n.box(Q,-T*.11+F*L/8,-R*.275-.17,.86,.14,2.51,.22,x,.48);n.box(Q,T*.3,0,.69,2.3,1.35,3.1,Ia,.35),n.box(Q,T*.3,0,2.03,2.52,.48,3.28,Qo,.22)}else{let Q=u*.25+1.62;if(n.box(g,-d*.29,u*.05,Q-2.22,.67,2.8,.69,Lo,.43),n.box(g,-d*.29,u*.05,Q+.46,.87,.26,.87,Qo,.28),p<145)for(let T of[-1,1]){let R=gu(g,T===1?1:3);n.box(R,0,-d*.5-.08,-.48,.21,u*.25+.14,.19,x,.58),n.box(R,0,-d*.5-.11,u*.11-.22,Math.min(u*.31,2.3),.75,.17,Ia,.53);for(let L of[-1,1])n.box(R,L*Math.min(u*.073,.54),-d*.5-.21,u*.11-.13,Math.min(u*.126,.96),.58,.06,_,1.7)}}for(let Q=0;Q<4;Q++){if(Q!==B&&p>170)continue;let T=gu(g,Q),R=Q%2?u:d,L=Q%2?d:u,F=-L/2;if(n.box(T,0,F-.16,C?-.33:-.85,R+.37,.27,C?.61:.82,x,.34),(C||Q===B)&&n.box(T,0,F-(C?.47:.51),C?-.37:-.88,R*.95,.108,.1,_,1.54),!(Q!==B&&Q===(B+2)%4)){for(let N of[-1,1])n.box(T,(R/2-.16)*N,F-.09,-b*2.9-.41,.28,b*2.9,.26,x,.39);for(let N=1;N<b;N++){let H=-.3-N*2.9;if(n.box(T,0,F-.1,H,R,.205,.29,C?Ia:Lo,.42),(N===1||C&&p<158)&&Q===B){let z=Math.min(24,R*.82);n.box(T,0,F-.53,H,z,.19,1.23,x,.52),n.box(T,0,F-.56,H+.18,z+.08,.124,1.28,Qo,.31),n.box(T,0,F-1.09,H+1,z,.103,.099,Fg,.56);let V=Math.ceil(z/1.5);for(let Z=0;Z<=V;Z++)n.box(T,z*(Z/V-.5),F-1.08,H+.28,.084,.76,.084,Ia,.45)}}if(Q===B&&p<205){let N=n.local(T,0,F-1,0);JE(n,{...T,y:i(N[0],N[2])},R,L,C,_,y)}}}}if(!n.ix.length)return;let l=n.mesh(s);return l.name="Village \u2022 eaves, balconies and inns",l.visible=!1,l}var Qo,Ia,Fg,Lo,Pg=wi(()=>{jh();Qo="#e7f4ff",Ia="#192736",Fg="#b57a4e",Lo="#653a28"});var Og={};Uu(Og,{Town:()=>mu});var mu,kg=wi(()=>{fi();ls();Pg();mu=class{constructor(t,e,i,n,r){this.group=new Ue;let a=t.u;if(e.tp){let v=new Ee;v.setAttribute("position",new Vt(e.tp,3)),v.setAttribute("aN",new Vt(e.tn,3,!0)),v.setAttribute("aU",new Vt(e.tu,2,!0)),v.setAttribute("aK",new Vt(e.tk,1)),v.setIndex(new Vt(e.ti,1)),i.colorSpace=je;let x=new Xt({glslVersion:le,side:be,uniforms:{...a,t:{value:i}},vertexShader:zt+"in vec3 aN;in vec2 aU;in float aK;out vec2 vU;out vec3 vN,vV;out vec4 vA;out float vY,vK;void main(){vec3 r=position-uO,e=r-cameraPosition;vN=aN;vU=aU;vK=aK;vY=position.y;vV=e;vA=air(e,position.y,cameraPosition.y+uO.y);gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+"in vec2 vU;in vec3 vN,vV;in vec4 vA;in float vY,vK;uniform sampler2D t;out vec4 o;void main(){vec3 c;vec3 N=normalize(vN);if(vK<.5){c=texture(t,vU).rgb;c=c*c*2.6;float l=max(c.r,c.g);c=mix(vec3(dot(c,vec3(.4,.4,.2)))*(uLow*3.6+(amb(N,vY)*2.+uSunC*max(dot(N,uSun),0.))*above(vY))*vec3(1.12,1.,.88),c*vec3(1.21,.96,.76),smoothstep(.39,.9,l));c+=vec3(.019,.013,.01)*(.55+.45*max(N.y,0.));}else if(vK<1.5)c=vec3(.93,.95,.98)*(amb(N,vY)+uSunC*sunAt(vY)*max(dot(N,uSun),0.))+uLamp.rgb*uLamp.w*.05*max(-N.y+.5,0.);else c=vec3(.05,.035,.028)*amb(vec3(0.,-.2,0.),vY)+uLamp.rgb*.05;o=fin(c*vA.a+vA.rgb);}"});this.o=new kt(v,x),this.o.frustumCulled=!1,this.o.renderOrder=1,this.group.add(this.o)}let o=e.lk.length,l=new Float32Array(o*4),c=new Float32Array(o);for(let v=0;v<o;v++)l.set([e.lx[4*v],e.lx[4*v+1],e.lx[4*v+2],e.lx[4*v+3]],4*v),c[v]=e.lk[v];let A=new De(l,4),h=new De(c,1),d=new ni,u=[],f=[],I=(v,x,_,y,m,E,B)=>{let S=u.length/4;for(let b of[x,m])for(let[Q,T]of[[v,_],[y,_],[y,E],[v,E]])u.push(Q,b,T,B);for(let b=0;b<4;b++){let Q=S+b,T=S+(b+1)%4;f.push(Q,T,Q+4,T,T+4,Q+4)}f.push(S+4,S+5,S+6,S+4,S+6,S+7,S,S+2,S+1,S,S+3,S+2)};I(-.06,-1,-.06,.06,0,.06,0),I(-.3,0,-.2,.3,.1,.2,0),I(-.24,-.05,-.15,.24,0,.15,1),I(-.33,.1,-.23,.33,.26,.23,2),d.setAttribute("position",new Vt(new Float32Array(u.length/4*3),3)),d.setAttribute("aP",new Vt(new Float32Array(u),4)),d.setIndex(f),d.setAttribute("iP",A),d.setAttribute("iK",h),d.instanceCount=o;let p=new Xt({glslVersion:le,side:be,uniforms:a,vertexShader:zt+"in vec4 aP,iP;in float iK;out vec4 vA;out vec3 vC;void main(){float k=iK>1.5?2.3:1.;vec3 q=aP.xyz*vec3(k,1.,k);float h=iK>1.5?11.5:5.;q.y=aP.w<.5&&aP.y<-.5?-h-.8:q.y*(aP.y>-.01||aP.w>.5?k:1.);vec3 p=iP.xyz+q,r=p-uO,e=r-cameraPosition;vA=air(e,p.y,cameraPosition.y+uO.y);vC=aP.w>1.5?vec3(.92,.94,.97)*amb(vec3(0.,1.,0.),p.y):aP.w>.5?uLamp.rgb*3.2:vec3(.10,.11,.13)*amb(vec3(0.,.4,0.),p.y);gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+"in vec4 vA;in vec3 vC;out vec4 o;void main(){o=fin(vC*vA.a+vA.rgb);}"});this.posts=new kt(d,p),this.posts.frustumCulled=!1,this.posts.renderOrder=1,this.group.add(this.posts);let g=new ni;g.setAttribute("position",new Vt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),g.setIndex([0,1,2,2,1,3]),g.setAttribute("iP",A),g.setAttribute("iK",h),g.instanceCount=o;let C=new Xt({glslVersion:le,transparent:!0,depthWrite:!1,blending:nr,blendSrc:bs,blendDst:mo,uniforms:a,vertexShader:zt+"in vec4 iP;in float iK;out vec2 q;out float g;void main(){vec3 c=iP.xyz-uO,e=c-cameraPosition;float d=length(e);vec3 v=e/d,rt=normalize(cross(v,vec3(0.,1.,0.))),up=cross(rt,v);float s=(iK>1.5?7.5:2.6)*(1.+min(d*.004,1.6));vec3 r=c-v*min(1.2,d*.3)+(rt*position.x+up*position.y)*s;q=position.xy;g=air(e,iP.y,cameraPosition.y+uO.y).a*(iK>1.5?1.:.72)*smoothstep(1.5,9.,d);gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+"in vec2 q;in float g;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float a=(exp(-r*r*26.)*.95+exp(-r*4.2)*.42*(1.-r))*g;o=vec4(pow(uLamp.rgb,vec3(.55))*a,1.);}"});if(this.halo=new kt(g,C),this.halo.frustumCulled=!1,this.halo.renderOrder=35,this.group.add(this.halo),e.bx&&n.goal){let v=[];for(let E=0;E<e.bx.length;E+=6)Math.hypot(e.bx[E]-n.goal[0],e.bx[E+1]-n.goal[1])<700&&E/6*7%4===0&&v.push([e.bx[E],e.bx[E+5],e.bx[E+1]]);let x=Math.min(v.length,26),_=x*9,y=new Float32Array(_*4);for(let E=0;E<_;E++){let B=v[E/9|0];y.set([B[0]+(E%3-1)*1.4,B[1]+.6,B[2],E%9/9+E*37%11/140],4*E)}let m=new ni;m.setAttribute("position",g.attributes.position),m.setIndex([0,1,2,2,1,3]),m.setAttribute("iS",new De(y,4)),m.instanceCount=_,this.steam=new kt(m,new Xt({glslVersion:le,transparent:!0,depthWrite:!1,uniforms:{...a,t:{value:null}},vertexShader:zt+"in vec4 iS;out vec2 q;out vec4 vA;out float a,w;void main(){float f=fract(uT*.055+iS.w);vec3 p=iS.xyz+vec3(-4.5*f*f+sin(f*9.+iS.w*30.)*.5,f*12.,1.8*f*f);vec3 c=p-uO,e=c-cameraPosition,v=normalize(e),rt=normalize(cross(v,vec3(0.,1.,0.))),up=cross(rt,v);float s=1.1+f*4.6,an=iS.w*20.+uT*.12,x=cos(an),y=sin(an);vec2 r=mat2(x,y,-y,x)*position.xy;q=(position.xy*.5+.5+vec2(floor(fract(iS.w*13.)*4.),floor(fract(iS.w*7.)*2.)))/vec2(4.,2.);vA=air(e,p.y,cameraPosition.y+uO.y);a=.42*smoothstep(0.,.12,f)*(1.-f)*(1.-f);w=1.-smoothstep(0.,.35,f);gl_Position=projectionMatrix*viewMatrix*vec4(c+(rt*r.x+up*r.y)*s,1.);}",fragmentShader:zt+"uniform sampler2D t;in vec2 q;in vec4 vA;in float a,w;out vec4 o;void main(){vec4 k=texture(t,q);float al=k.a*a;if(al<.004)discard;vec3 c=amb(vec3(0.,.7,0.),uCl.x-100.)*1.25+uLamp.rgb*uLamp.w*.22*w;o=fin(c*vA.a+vA.rgb);o.a=al;}"})),this.steam.frustumCulled=!1,this.steam.renderOrder=36,this.group.add(this.steam)}if(e.dx){let v=e.dk.length,x=new ni;x.setAttribute("position",g.attributes.position),x.setIndex([0,1,2,2,1,3]),x.setAttribute("iD",new De(e.dx,4)),x.setAttribute("iC",new De(e.dk,1)),x.instanceCount=v;let _=new Xt({glslVersion:le,transparent:!0,depthWrite:!1,blending:nr,blendSrc:bs,blendDst:mo,uniforms:a,vertexShader:zt+"in vec4 iD;in float iC;out vec2 q;out vec3 c;void main(){vec3 p=iD.xyz-uO,e=p-cameraPosition;float d=length(e);vec3 v=e/d,rt=normalize(cross(v,vec3(0.,1.,0.))),up=cross(rt,v);float s=max(d*.00135,2.6);q=position.xy;float tw=.86+.14*sin(uT*(2.+fract(iD.x)*5.)+iD.z);c=(iC<.5?vec3(1.,.66,.32):iC<1.5?vec3(1.,.84,.60):vec3(.82,.92,1.))*(.55+iD.w)*tw*air(e,iD.y,cameraPosition.y+uO.y).a*min(1.,900./d+.42);gl_Position=projectionMatrix*viewMatrix*vec4(p+(rt*position.x+up*position.y)*s,1.);}",fragmentShader:zt+"in vec2 q;in vec3 c;out vec4 o;void main(){float r=dot(q,q);if(r>1.)discard;float a=exp(-r*5.)*(1.-r);o=vec4(min(c*a,vec3(1.)),1.);}"}),y=new kt(x,_);y.frustumCulled=!1,y.renderOrder=34,this.group.add(y)}this.cl=n.noCloud?null:n.cloud,this.goal=n.goal,this.detail=Ug(t,e,n,r),this.detail&&this.group.add(this.detail)}update(t){let e=!this.cl||t.y<this.cl[1]+10;this.group.visible=e,this.detail&&(this.detail.visible=e&&Math.hypot(t.x-this.goal[0],t.z-this.goal[1])<570)}}});cn();cn();var Vi=[{id:"zao",name:"\u8535\u738B\u306E\u6A39\u6C37",en:"ZAO, YAMAGATA",desc:"\u5915\u65E5\u306E\u6A39\u6C37\u539F\u304B\u3089\u96F2\u6D77\u3078\u98DB\u3073\u8FBC\u307F\u3001\u706F\u308A\u306E\u3068\u3082\u308B\u6E29\u6CC9\u8857\u307E\u3067\u4E00\u6C17\u306B\u964D\u308A\u308B",fact:"\u6A19\u9AD8\u5DEE 870 m",fact2:"\u65E5\u6CA1\u307E\u3048",music:"zao",mb:36},{id:"matter",name:"\u30DE\u30C3\u30BF\u30FC\u30DB\u30EB\u30F3",en:"ZERMATT, SWITZERLAND",desc:"\u671D\u65E5\u306B\u5149\u308B 4,478 m \u306E\u5CA9\u5CF0\u3078\u5411\u304B\u3063\u3066\u3001\u6C37\u6CB3\u306E\u5927\u659C\u9762\u3092\u98DB\u3070\u3059",fact:"\u6A19\u9AD8\u5DEE 1,010 m",fact2:"\u5FEB\u6674\u306E\u671D",music:"matter",mb:34},{id:"niseko",name:"\u30CB\u30BB\u30B3\u306E\u591C",en:"NISEKO, HOKKAIDO",desc:"\u6708\u306B\u7167\u3089\u3055\u308C\u305F\u7F8A\u8E44\u5C71\u3068\u8857\u306E\u706F\u3092\u898B\u304A\u308D\u3059\u3001\u7C89\u96EA\u306E\u30CA\u30A4\u30BF\u30FC",fact:"\u6A19\u9AD8\u5DEE 940 m",fact2:"\u6708\u591C",music:"niseko",mb:30}],ku={zao:{id:"zao",bpm:108,beats:4,len:71.11111111111111,pre:.1,stems:[{f:"zao_sky.mp3",at:0,v:1},{f:"zao_glide.mp3",at:.06,w:.14,v:1},{f:"zao_beat.mp3",at:.24,w:.12,v:.95},{f:"zao_song.mp3",at:.46,w:.14,v:1},{f:"zao_shine.mp3",at:.72,w:.14,v:.9}],chords:[[69,72,74,76,79],[67,71,74,76,79],[67,71,74,76,79],[69,72,74,76,79],[69,72,74,76,79],[67,71,74,76,79],[67,72,74,76,79],[67,72,74,76,79],[69,72,74,76,79],[67,71,74,76,79],[67,71,74,76,79],[69,72,74,76,79],[69,72,74,76,79],[67,71,74,76,79],[67,72,74,76,79],[67,72,74,76,79],[69,72,74,77,79],[67,71,74,76,79],[69,72,74,76,79],[67,71,74,76,79],[69,72,74,76,79],[69,72,74,76,79],[67,71,74,76,79],[67,72,74,76,79],[69,72,74,77,79],[67,71,74,76,79],[69,72,74,76,79],[67,71,74,76,79],[69,72,74,76,79],[69,72,74,76,79],[67,72,74,77,79],[67,71,74,76,79]],oct:12,scale:1},matter:{id:"matter",bpm:126,beats:4,len:60.95238095238095,pre:.1,stems:[{f:"matter_sky.mp3",at:0,v:1.75},{f:"matter_glide.mp3",at:.06,w:.14,v:.82},{f:"matter_beat.mp3",at:.24,w:.12,v:.92},{f:"matter_song.mp3",at:.46,w:.14,v:1},{f:"matter_shine.mp3",at:.72,w:.14,v:.9}],chords:[[69,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[67,71,74,76,78],[69,71,74,76,78],[69,71,73,76,78],[67,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[67,71,74,76,78],[67,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[69,71,74,76,78],[69,71,74,76,78],[67,71,74,76,78],[69,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[67,71,74,76,78],[67,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[69,71,73,76,78],[67,71,74,76,78],[69,71,73,76,78],[69,71,74,76,78],[69,71,74,76,78],[69,71,73,76,78],[69,71,73,76,78]],oct:12,scale:1},niseko:{id:"niseko",bpm:98,beats:4,len:78.36734693877551,pre:.1,stems:[{f:"niseko_sky.mp3",at:0,v:1.7},{f:"niseko_glide.mp3",at:.06,w:.14,v:.85},{f:"niseko_beat.mp3",at:.24,w:.12,v:.95},{f:"niseko_song.mp3",at:.46,w:.14,v:1},{f:"niseko_shine.mp3",at:.72,w:.14,v:.85}],chords:[[67,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[66,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[67,69,71,74,76],[66,69,71,75,78],[67,69,71,74,76],[67,69,71,74,76]],oct:12,scale:1}};var Ci=[{title:"\u521D\u96EA\u676F",tag:"01   /   OPEN",rank:1,paint:"\u671D\u971E",color:"#a64166",stripe:"#ffdec4",stages:["niseko/park/air","zao/zange/race","matter/cliff/race"]},{title:"\u75BE\u98A8\u676F",tag:"02   /   SPEED",rank:2,paint:"\u9752\u78C1",color:"#04384a",stripe:"#85ffcf",stages:["matter/moraine/race","niseko/woods/race","zao/ridge/race"]},{title:"\u98DB\u7FD4\u676F",tag:"03   /   AIR",rank:2,paint:"\u6975\u5149",color:"#40137d",stripe:"#50e5ff",stages:["matter/serac/air","niseko/steep/air","zao/woods/air"]},{title:"\u767D\u5CF0\u676F",tag:"04   /   MASTERS",rank:3,paint:"\u9ED2\u91D1",color:"#151f2d",stripe:"#ffcc5e",stages:["zao/juhyo/race","niseko/ace/air","matter/glacier/race"]}];function vn(s,t){let e=Ci[t],i=e.stages.map((a,o)=>{let[l,c,A]=a.split("/"),h=l+"/"+c,d=s.records[h]?.[A],u=d?.medal||0;return{key:a,m:l,id:c,mode:A,course:Vs[l][c][0],mountain:Vi.find(f=>f.id===l).name,title:Hi[A].title,medal:u,label:xi[u]||(d?"\u5B8C\u8D70":"\u672A\u6311\u6226"),value:d?.value,passed:u>=e.rank,index:o}}),n=i.filter(a=>a.passed).length,r=i.find(a=>!a.passed);return{...e,index:t,stages:i,cleared:n,complete:n===3,next:r,goal:xi[e.rank]+"\u30E1\u30C0\u30EB"+(e.rank<3?"\u4EE5\u4E0A":"")}}function Gu(s,t){return Ci.findIndex(e=>e.stages.includes(s.key+"/"+t))}function zu(s){let t=s.paint;return Number.isInteger(t)&&Ci[t]&&vn(s,t).complete?Ci[t]:null}function Hu(s){return s.splits.map((t,e)=>["\u533A\u9593 "+(e+1),Cn(t.section,2)+"\u3000\u7D2F\u8A08 "+Cn(t.t,2)+(t.diff==null?"":"\u3000"+(t.diff>0?"+":"")+t.diff.toFixed(2)+" \u79D2")])}var Be=(s,t,e)=>s<t?t:s>e?e:s,xA=(s,t,e)=>s+(t-s)*e;var CA={glide:.02,powder:.03,drag:.0042,tuck:.0021,grip:1.55,carve:1.15,minV:3.4,maxW:1.75,pivot:1.12,pivotRate:7.5,plow:.62,pop:4.1,ext:.26,k:235,c:25,spin:3.4,flowDrag:.24};function Vu(s,t,e,i=!0){if(s.air||t.brake>=.05||s.plow>=.16)return;s.speed<4.5&&(i||s.time>2)&&(t.push=Math.max(t.push,2.6*(1-s.speed/4.5)));let n=-s.nx*Math.sin(s.yaw)-s.nz*Math.cos(s.yaw);if(s.time<10&&s.speed<13.5){let r=Be(1.97-9.81*n,.06,4.4);t.push=Math.max(t.push,r*Be((13.5-s.speed)/2,0,1))}else s.speed<6&&(t.push=Math.max(t.push,Be(1.28-9.81*n,0,6)*Be((6-s.speed)/2,0,1)));e==="zao"&&s.speed<14&&s.time>10&&s.ny>.985&&(t.push=Math.max(t.push,.62*Be((14-s.speed)/5,0,1)))}var Ho=class{constructor(t,e=CA){this.e=t,this.t={...e},this.ev=[],this.reset(0,0,0)}reset(t,e,i){Object.assign(this,{x:t,z:e,y:this.e.height(t,e),vx:0,vy:0,vz:0,yaw:i,rig:i,piv:0,edge:0,fy:[0,0],fp:[0,0],air:!1,airT:0,airMax:0,takeY:0,spin:0,spun:0,load:1,slip:0,speed:0,nx:0,ny:1,nz:0,gx:0,gz:0,flow:0,combo:0,lastTurn:0,turnT:0,turnAmp:0,crouch:0,pre:0,stun:0,dist:0,top:0,t0:0,time:0,drop:0,y0:0,near:9,inTree:0,snow:0,plow:0,tuck:0,still:0,linked:0,air0:0,maxAir:0,misses:0,crashes:0}),this.y0=this.y,this.rv=this.w=this.trick=this.turnSlip=this.turnSamples=this.lastPeriod=this.lastQuality=0,this.lastMiss=-1,this.ev.length=0,this.normal(),this.vyS=0}normal(){let t=this.e,e=.85,i=this.x,n=this.z,r=(t.height(i+e,n)-t.height(i-e,n))/(2*e),a=(t.height(i,n+e)-t.height(i,n-e))/(2*e),o=1/Math.hypot(r,1,a);this.gx=r,this.gz=a,this.nx=-r*o,this.ny=o,this.nz=-a*o}step(t,e){this.ev.length=0;let i=Math.max(1,Math.ceil(t/.0056)),n=t/i;for(let r=0;r<i;r++)this.sub(n,e);return this.time+=t,this.score(t,e),this.ev}sub(t,e){let i=this.t,n=this.e;this.normal();let r=n.height(this.x,this.z),a=this.y-r,o=e.footL,l=e.footR,c=Be((o.x+l.x)*.5,-1,1)*(e.blades&&e.assist?.38:1),A=Be((o.x-l.x)*.5,-1,1),h=Be(Math.max(A,0)+e.brake*.9,0,1.15),d=Be((o.y+l.y)*.5,-1,1);this.plow+=(h-this.plow)*Math.min(1,t*10);let u=Math.hypot(this.vx,this.vy,this.vz),f=-Math.sign(c)*Math.pow(Math.abs(c),1.6)*i.pivot;for(let Ut=0;Ut<2;Ut++){let j=Ut?l:o,ft=Ut?1:-1,dt=Be(-Math.sign(j.x)*Math.pow(Math.abs(j.x),1.5)*(this.air?.95:.85)+(e.brake>.05?ft*e.brake*.42:0),-1.2,1.2);this.fy[Ut]+=(dt-this.fy[Ut])*Math.min(1,t*11),this.fp[Ut]+=((this.air?j.y*.55:j.y*.1)-this.fp[Ut])*Math.min(1,t*9)}this.crouch+=(e.crouch-this.crouch)*Math.min(1,t*14);let I=this.air&&e.grab||0;if(this.trick+=(I-this.trick)*Math.min(1,t*(I?10:i.release||16)),this.air){this.dist+=u*t,this.vy-=9.81*t;let Ut=i.drag*.6*u;this.vx-=this.vx*Ut*t,this.vz-=this.vz*Ut*t;let j=Math.cos(this.rig),ft=-Math.sin(this.rig);this.vx+=j*e.lean*1.7*t,this.vz+=ft*e.lean*1.7*t;let dt=-c*i.spin;this.spin+=(dt+this.spin0*.6-this.spin)*Math.min(1,t*3.2),this.yaw+=this.spin*t,this.spun+=this.spin*t,this.piv*=1-Math.min(1,t*4),this.edge+=(e.lean*.35-this.edge)*Math.min(1,t*5),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t,this.airT+=t;let Rt=n.height(this.x,this.z);if(this.y<=Rt+.01){let gt=-(this.vx*this.nx+this.vy*this.ny+this.vz*this.nz);this.air=!1,this.y=Rt,this.vx+=this.nx*gt*.96,this.vy+=this.ny*gt*.96,this.vz+=this.nz*gt*.96;let re=Math.hypot(this.vx,this.vz),Lt=re>1?Math.atan2(-this.vx,-this.vz):this.yaw,oe=Math.atan2(Math.sin(this.yaw-Lt),Math.cos(this.yaw-Lt)),pe=Be((gt-2.5)/6,0,1);Math.abs(oe)>2.2&&(this.yaw+=Math.PI*Math.sign(-oe),oe=Math.atan2(Math.sin(this.yaw-Lt),Math.cos(this.yaw-Lt)));let Ve=Be((Math.abs(oe)-.6)/.9+Math.abs(this.trick)*.42,0,1),Ae=1-pe*.1-Ve*.45;this.vx*=Ae,this.vz*=Ae,this.vy*=Ae,Ve>.35&&(this.stun=.5),this.piv=Be(oe,-1,1),this.yaw=Lt,this.maxAir=Math.max(this.maxAir,this.airT),this.airT>.22&&this.ev.push({k:"land",v:gt,air:this.airT,bad:Ve,pose:this.trick,offset:oe,spun:this.spun,h:this.takeY-this.y}),this.load=1+pe*2.4,this.airT=0,this.spun=0}return}let p=this.nx,g=this.ny,C=this.nz,v=n.groomed(this.x,this.z);this.snow=1-v;let x=this.vx*p+this.vy*g+this.vz*C,_=i.k*(9.81/i.k-a*g)-i.c*x;if(_=Be(_,0,9.81*4.2),u<2.3&&(e.pop=0),e.pop>0){let Ut=i.pop*(.45+.55*e.pop)*(1+.25*this.flow);this.vx+=p*Ut*.35,this.vy+=Ut*(.35*g+.65),this.vz+=C*Ut*.35,this.ev.push({k:"pop",v:e.pop}),e.pop=0,this.lift(),this.y=Math.max(this.y,r+.02);return}if(a*g>i.ext){this.lift();return}this.load+=(_/9.81-this.load)*Math.min(1,t*30);let y=Be(_/9.81,0,2.2);this.vx+=p*_*t,this.vy+=(g*_-9.81)*t,this.vz+=C*_*t;let m=-Math.sin(this.yaw+this.piv),E=-Math.cos(this.yaw+this.piv),B=m*p+E*C,S=-B/Math.max(g,.12),b=1/Math.hypot(m,S,E);m*=b,S*=b,E*=b;let Q=S*C-E*g,T=E*p-m*C,R=m*g-S*p,L=this.vx*m+this.vy*S+this.vz*E,F=this.vx*Q+this.vy*T+this.vz*R,N=Be(e.lean,-1,1)*(this.stun>0?.4:1),H=xA(.86,1,v),z=N*i.carve*9.81*Math.min(y,1.5)*H*(1+.12*this.crouch),V=Math.max(Math.abs(L),i.minV),Z=Be(-z/V,-i.maxW,i.maxW);this.piv+=(f*(1-.35*Be(u/38,0,1))-this.piv)*Math.min(1,t*i.pivotRate),this.edge+=(Be(N*1.02+this.piv*-.55,-1.1,1.1)-this.edge)*Math.min(1,t*11);let st=i.grip*9.81*y*H*(.62+.38*Math.min(1,Math.abs(this.edge)*1.6)),_t=Be(-F*14*t,-st*t,st*t);if(this.vx+=Q*_t,this.vy+=T*_t,this.vz+=R*_t,this.slip+=(Math.abs(F)-this.slip)*Math.min(1,t*18),this.yaw+=Z*t,Math.hypot(this.vx,this.vz)>.8){let Ut=Math.atan2(-this.vx,-this.vz),j=Math.atan2(Math.sin(Ut-this.yaw),Math.cos(Ut-this.yaw));Math.abs(j)>1.9&&(j=0),this.yaw+=j*Math.min(1,t*(Math.abs(this.piv)>.12?9:3.2))}let $=Be((this.crouch-.35)/.5,0,1)*(1-Math.min(1,Math.abs(N)*.6));this.tuck=$;let rt=xA(i.powder,i.glide,v)+.01*Math.abs(N)+i.plow*Math.min(1,this.plow)*(.55+.45*Be(u/9,0,1))+(d<-.3?.03*-d:0)+(this.stun>0?.1:0),ut=xA(i.drag,i.tuck,$)*(1-i.flowDrag*this.flow),at=Math.hypot(this.vx,this.vy,this.vz)+1e-6,wt=rt*9.81*y+ut*at*at,ce=Math.max(0,1-wt*t/at);this.vx*=ce,this.vy*=ce,this.vz*=ce;let Dt=e.push||0;if(i.drive&&L>1&&!e.brake&&h<.08&&this.stun<=0){let Ut=Be((L-1)/4,0,1)*Be(1-this.plow*6,0,1),j=Be((32-u)/12,0,1);Dt+=(i.drive+(1-v)*(i.powderDrive||0))*Ut*j*(.75+.32*$)*(1-.6*Math.abs(N))}Dt&&(this.vx+=m*Dt*t,this.vy+=S*Dt*t,this.vz+=E*Dt*t),this.x+=this.vx*t,this.y+=this.vy*t,this.z+=this.vz*t;let Yt=n.height(this.x,this.z);if(this.y<Yt-.3){let Ut=Yt-.3-this.y;this.y+=Ut;let j=this.vx*p+this.vy*g+this.vz*C;j<0&&(this.vx-=p*j,this.vy-=g*j,this.vz-=C*j)}this.speed=at,this.w=Z,this.stun=Math.max(0,this.stun-t),this.dist+=at*t}lift(){this.air=!0,this.airT=0,this.spun=0,this.takeY=this.y,this.spin=this.spin0=(this.w||0)*.5,this.load=0,this.ev.push({k:"lift",v:this.speed})}score(t,e){this.speed=Math.hypot(this.vx,this.vy,this.vz),this.top=Math.max(this.top,this.speed),this.drop=this.y0-this.y;let i=this.speed*3.6,n=Math.hypot(this.vx,this.vz),r=n>1.2?Math.atan2(-this.vx,-this.vz):this.yaw,a=Math.atan2(Math.sin(r-this.rig),Math.cos(r-this.rig));if(this.rv=Be((this.rv||0)+(a*46-(this.rv||0)*12.6)*t,-1.48,1.48),this.rig+=this.rv*t,!this.air&&i>16){let l=Math.abs(this.edge)>.19?Math.sign(this.edge):0;if(this.lastTurn&&(this.turnT+=t),l&&l!==this.lastTurn){let c=this.turnT;if(this.lastTurn&&c>.38&&c<4.8&&this.turnAmp>.235){let A=this.turnSlip/Math.max(1,this.turnSamples),h=Be((this.turnAmp-.16)*1.8,0,1),d=this.lastPeriod?Math.exp(-Math.abs(c-this.lastPeriod)*.85):.82,u=Be(.48*Be(1-A/2.85,0,1)+.33*h+.19*d-.4*this.plow,0,1);this.linked=u>.48?this.linked+1:0,this.lastPeriod=c,this.lastQuality=u;let f=u*.115*Be(i/45,.5,1.25);this.flow+=f,this.ev.push({k:"turn",n:this.linked,g:f,quality:u,side:l})}else this.linked=0,this.lastPeriod=0;this.lastTurn=l,this.turnT=this.turnAmp=this.turnSlip=this.turnSamples=0}l?(this.turnAmp=Math.max(this.turnAmp,Math.abs(this.edge)),this.turnSlip+=this.slip,this.turnSamples++):this.turnT>4.8&&(this.linked=this.lastTurn=0)}else!this.air&&i<11&&(this.linked=this.lastTurn=0);for(let l of this.ev)l.k==="land"&&(l.bad>.35?(this.flow*=.55,this.linked=0):l.air>.35&&(this.flow+=.05+.13*Math.min(l.air,2.4)+Math.min(.16,Math.abs(l.spun)*.035)));this.e.trees&&this.trees(t,i);let o=i<12?.22:this.slip>4.5?.12:.02+.022*(i<35);this.flow=Be(this.flow-o*t+(i>62?.012*t*(i-62)/20:0),0,1)}trees(t,e){let i=this.e.trees(this.x,this.z,this.y);if(this.inTree>0&&(this.inTree-=t),!i)return;let{d:n,r,nx:a,nz:o,soft:l,id:c}=i;if(n<r+.34){if(this.inTree>0)return;let A=-(this.vx*a+this.vz*o);if(A>7.5&&!l)this.crashes++,this.vx*=.49,this.vy*=.49,this.vz*=.49,this.flow*=.35,this.linked=0,this.inTree=1.6,this.ev.push({k:"crash",v:A,x:this.x,z:this.z});else if(A>0){let h=l?.55:1.18;this.vx+=a*A*h,this.vz+=o*A*h;let d=r+.36-n;this.x+=a*d,this.z+=o*d,this.flow*=1-.03*A,this.inTree=.25,this.ev.push({k:"brush",v:A})}}else if(n<r+1.5&&e>30&&c!==this.lastMiss){this.lastMiss=c,this.misses++;let A=.035+.05*(1-(n-r)/1.5)*Be(e/60,.5,1.5);this.flow+=A,this.ev.push({k:"miss",side:a*Math.cos(this.rig)-o*Math.sin(this.rig)>0?-1:1,g:A,d:n-r})}}};cn();var Ku=["\u30AF\u30ED\u30B9","\u30B9\u30C8\u30EC\u30FC\u30C8","\u30C4\u30A4\u30B9\u30C8"];function Yu(s){s.takeoff={d:s.pos.d,side:s.pos.side,manual:s.popAt!=null&&s.t-s.popAt<.1,moves:[],hold:0,held:0,active:0}}function Wu(s,t,e){let i=s.takeoff;i&&(t!==i.active&&(i.active=t,i.hold=0),t&&(i.hold+=e,i.held+=e,i.hold>=.16&&!i.moves.includes(t)&&i.moves.push(t)))}function qu(s,t,e){let i=s.takeoff;return!t.air||!i||t.airT<.11?"":i.active&&t.y+t.vy*.26-.33<e.height(t.x+t.vx*.26,t.z+t.vz*.26)+.11?"\u7740\u5730\u3000\u6280\u3092\u96E2\u3059":i.moves.length===2?"\u30AF\u30ED\u30B9 \uFF0B \u30C4\u30A4\u30B9\u30C8":i.moves.length?Ku[i.moves[0]+1]:i.active?"\u6280\u3092\u30AD\u30FC\u30D7":""}function Ju(s,t,e,i){let{moves:n,held:r,d:a}=t,o=s.route.jumps.findIndex(_=>_.d-a>=-5.5&&_.d-a<9.5&&Math.abs(t.side)<=5.55),l=o>=0&&!s.usedJumps.has(o);if(!l&&a-s.lastFreeAt<45)return;l?(s.usedJumps.add(o),s.lastLip=a):s.lastFreeAt=a,a-s.lastBank>270&&(s.mult=1),s.lastBank=a;let c=n.length>1,A=c?2*n[0]:n[0]||0,h=c?"\u30C0\u30D6\u30EB":Ku[A+1],d=Ce(e.air,.32,2.4),u=Math.round(128*d+Ce(e.h,0,21)*4+(l?170:0)+(t.manual?55:0)),f=e.bad<.24&&Math.abs(e.offset||0)<.55&&Math.abs(e.pose||0)<.46,I=l&&s.lastStyle===A,p=A?175+Math.round(Math.min(1,r)*140)+(c?290:0):0,g=f&&e.bad<.1&&Math.abs(e.offset||0)<.22&&Math.abs(e.pose||0)<.19,C=l?s.mult:Math.min(1.22,s.mult),v=l?I?.55:1:.29,x=Math.round((u+(f?p+(g?75:0):0))*v*(f?C:.22));if(s.score+=x,s.landing={points:x,stable:f,name:h,mult:C,zone:l,precision:g,repeated:I},f){s.landed++,s.bestAir=Math.max(s.bestAir,e.air),s.bestJump=Math.max(s.bestJump,x),s.peakCombo=Math.max(s.peakCombo,C);for(let y of n)s.seenStyles.add(y);n.length&&s.grabs++,c&&s.doubles++,g&&s.precise++,l&&(s.banked++,s.lastStyle=A);let _=I?"\u540C\u3058\u6280":g?"\u3074\u305F\u308A":l?"\u6210\u529F":"";s.say(h+" "+_+"\u3000+"+x+"  \xD7"+C.toFixed(2),1.85),s.mult=Math.min(4,s.mult+(l?I?.05:c?.75:A?.5:.2:0)),l&&(s.feedback=1)}else s.say("\u7740\u5730\u306E\u4E71\u308C  +"+x,1.4),s.mult=1,s.lastStyle=null,s.feedback=-1}cn();var An=[{id:"haku",name:"\u767D\u9280",en:"ALL MOUNTAIN",cost:0,color:"#f4f6fa",stripe:"#ee4928",tip:"\u6271\u3044\u3084\u3059\u304F\u3001\u3069\u306E\u96EA\u3067\u3082\u5B89\u5B9A\u3002",stats:[3,3,3,3],tune:{}},{id:"aoi",name:"\u9752\u5D50",en:"CARVE",cost:180,color:"#116377",stripe:"#8fffe5",tip:"\u65CB\u56DE\u529B +60%\u3002\u65D7\u9580\u306E\u9593\u3092\u92ED\u304F\u5207\u308A\u8FD4\u3059\u3002",stats:[3,5,3,3],tune:{carve:1.84,grip:2.5,pivotRate:11.8,drag:.00372,tuck:.00181,drive:.44,plow:.84}},{id:"kaze",name:"\u98A8\u82B1",en:"FREESTYLE",cost:320,color:"#f89e24",stripe:"#24273c",tip:"\u8E0F\u5207\u306E\u529B +62%\u3002\u7A7A\u4E2D\u306E\u6280\u3092\u901F\u304F\u623B\u305B\u308B\u3002",stats:[3,3,5,2],tune:{pop:6.64,spin:4.45,release:27,powder:.035,carve:1.34,grip:1.76,drive:.58,drag:.00347,tuck:.00173,plow:.79}},{id:"sora",name:"\u6DE1\u96EA",en:"POWDER",cost:440,color:"#675bae",stripe:"#eee3ff",tip:"\u65B0\u96EA\u3067\u5F37\u304F\u52A0\u901F\u3002\u6C88\u307F\u8FBC\u307F\u3092 72% \u8EFD\u6E1B\u3002",stats:[4,3,3,5],tune:{powder:.004,float:.28,drag:.00312,tuck:.00149,carve:1.44,grip:1.95,glide:.018,drive:.5,powderDrive:1.61,plow:.87}},{id:"hi",name:"\u98DB\u71D5",en:"DOWNHILL",cost:650,color:"#172539",stripe:"#ff542e",tip:"\u7A7A\u6C17\u62B5\u6297 \u221257%\u3002\u4F4E\u304F\u69CB\u3048\u3066\u6700\u9AD8\u901F\u3078\u3002",stats:[5,3,2,3],tune:{drag:.0018,tuck:9e-4,glide:.007,carve:1.58,grip:2.14,pop:3.75,drive:1.88,plow:.98}}];function yA(s){return{...CA,...An.find(t=>t.id===s)?.tune}}var vA="yuki.career.v2",ju=()=>({version:2,coins:0,owned:["haku"],ski:"haku",paint:-1,records:{},visits:0}),Xu=s=>An.some(t=>t.id===s),EA=(s,t=1e7)=>Number.isFinite(s)?Ce(s,0,t):0,Vo=s=>Math.floor(EA(s)),u0=new Set(Object.entries(Vs).flatMap(([s,t])=>Object.keys(t).map(e=>s+"/"+e)));function Zu(s){if(!s||s.version!==2||!s.records||typeof s.records!="object"||Array.isArray(s.records)||!Array.isArray(s.owned)||!Number.isInteger(s.coins))throw Error("\u96EA\u5207\u306E\u30BB\u30FC\u30D6\u30C7\u30FC\u30BF\u3092\u9078\u3093\u3067\u304F\u3060\u3055\u3044");let t=ju();t.coins=Vo(s.coins),t.visits=Vo(s.visits),t.owned=[...new Set(["haku",...s.owned.filter(Xu)])],t.ski=t.owned.includes(s.ski)?s.ski:"haku";for(let[e,i]of Object.entries(s.records)){if(!u0.has(e)||!i)continue;let n=t.records[e]={goals:[0,1,2].map(r=>!!i.goals?.[r]),spot:!!i.spot,count:Vo(i.count)};for(let r of["race","air"]){let a=i[r];!a||!Number.isFinite(a.value)||a.value<=0||(n[r]={value:EA(a.value),medal:Ce(Vo(a.medal),0,3),ski:Xu(a.ski)?a.ski:"haku",splits:Array.isArray(a.splits)?a.splits.slice(0,24).map(o=>EA(o)):[]})}n.race&&Array.isArray(i.ghost)&&i.ghost.length<6200&&i.ghost.every((r,a)=>Array.isArray(r)&&r.length===5&&r.every(o=>Number.isFinite(o)&&Math.abs(o)<1e6)&&r[0]>=0&&r[0]<=15e4&&(a===0||r[0]>i.ghost[a-1][0]))&&(n.ghost=i.ghost)}return t.paint=Number.isInteger(s.paint)&&Ci[s.paint]&&vn(t,s.paint).complete?s.paint:-1,t}var Ko=class{constructor(t){this.data=ju();try{this.storage=t||globalThis.localStorage;let e=this.storage.getItem(vA);e&&(this.data=Zu(JSON.parse(e)))}catch{this.warning="\u8A18\u9332\u3092\u8AAD\u3081\u306A\u3044\u305F\u3081\u4E00\u6642\u4FDD\u5B58\u3067\u904A\u3079\u307E\u3059",this.blocked=!0}}get ski(){return An.find(t=>t.id===this.data.ski)||An[0]}get kit(){let t=this.ski,e=zu(this.data);return e?{...t,color:e.color,stripe:e.stripe,pattern:this.data.paint+1}:t}wear(t){return t!==-1&&(!Number.isInteger(t)||!Ci[t]||!vn(this.data,t).complete)?!1:(this.data.paint=t,this.save(),!0)}record(t){return this.data.records[t.key]||{goals:[],count:0}}save(){if(this.blocked)return!1;try{return this.storage.setItem(vA,JSON.stringify(this.data)),this.warning="",!0}catch{return this.warning="\u7AEF\u672B\u306B\u4FDD\u5B58\u3067\u304D\u307E\u305B\u3093\u3002\u8A2D\u5B9A\u304B\u3089\u8A18\u9332\u3092\u66F8\u304D\u51FA\u305B\u307E\u3059",!1}}restore(t){let e=Zu(JSON.parse(t));this.storage.setItem(vA,JSON.stringify(e)),this.data=e,this.warning="",this.blocked=!1}equip(t){let e=An.find(n=>n.id===t);if(!e)return!1;let i=this.data;if(!i.owned.includes(t)){if(i.coins<e.cost)return!1;i.coins-=e.cost,i.owned.push(t)}return i.ski=t,this.save(),!0}summary(){let t=Object.values(this.data.records);return{gold:t.reduce((e,i)=>e+ +(i.air?.medal===3)+ +(i.race?.medal===3),0),missions:t.reduce((e,i)=>e+i.goals.filter(Boolean).length,0),spots:t.filter(e=>e.spot).length}}settle(t){if(t.result)return t.result;let{route:e,mode:i}=t,n=this.data,r=this.record(e),a=Gu(e,i),o=a>=0?vn(n,a):null,l=t.valid&&!t.practice&&!t.demo,c=i==="race"?t.total:t.score,A=l?e.medal(i,c):0,h=r[i],d=l&&i!=="free"&&c>0&&(!h||(i==="race"?c<h.value:c>h.value)),u=[],f=i!=="free"&&l,I=0;if(l){if(n.visits++,r.count++,n.records[e.key]=r,r.spot=r.spot||t.scenic,f){I=50+A*20;for(let[v,x]of Gn(e,t).entries())!r.goals[v]&&x.done&&(I+=x.reward,r.goals[v]=!0,u.push(x));d&&(r[i]={value:c,medal:A,ski:n.ski,splits:t.splits.map(v=>v.t)},i==="race"&&(r.ghost=t.ghost)),n.coins+=I}this.save()}let p=i==="free"?t.scenic?"\u6B21\u306F\u30BF\u30A4\u30E0\u30EC\u30FC\u30B9\u3067\u65D7\u9580\u306B\u6311\u6226":"\u30B3\u30FC\u30B9\u306E\u7D76\u666F\u30DD\u30A4\u30F3\u30C8\u3092\u63A2\u305D\u3046":Gn(e).find((v,x)=>!r.goals[x]&&(!v.mode||i===v.mode))?.label||(A<3?xi[A+1]+"\u3092\u72D9\u304A\u3046\u3000"+Ze(i,e.limits[i][A]):"\u5225\u306E\u677F\u3067\u81EA\u5DF1\u30D9\u30B9\u30C8\u306B\u6311\u6226");l||(p="\u30B3\u30FC\u30B9\u3092\u9806\u756A\u306B\u305F\u3069\u3063\u3066\u5B8C\u8D70\u3057\u3088\u3046");let g=o&&l?vn(n,a):null,C=g?.complete&&!o.complete;return t.result={passport:g,unlocked:C,earned:I,medal:A,improved:d,cleared:u,value:c,valid:l,next:p,old:h?.value}}},Ze=(s,t)=>t==null?"\u2014":s==="race"?Cn(t,2):Math.round(t).toLocaleString("ja-JP")+" pt";function Gn(s,t={}){let e=(_,y,m,E,B=120)=>({label:_,goal:m,mode:E,n:y||0,done:(!E||t.mode===E)&&y>=m,reward:B}),i=Ce(Math.round(s.length/225),3,18),n=Math.ceil(s.gates.length*(.55+.04*s.level)),r=Ce(Math.round(s.jumps.length*.6),2,12),a=e("\u304D\u308C\u3044\u306A\u30BF\u30FC\u30F3\u3092 "+i+" \u56DE",t.clean,i,null,90),o=e("\u30BF\u30FC\u30F3\u3092 "+Math.min(6,i)+" \u56DE\u3064\u306A\u3050",t.links,Math.min(6,i),null,90),l=e("\u300C\u6D41\u308C\u300D\u3092 60% \u307E\u3067\u9AD8\u3081\u308B",Math.floor(100*(t.flowMax||0)),60,null,90),c=(_,y,m)=>e(_,y,m,"race"),A=(_,y,m)=>e(_,y,m,"air"),h=c("\u30EC\u30FC\u30B9\u3067\u65D7\u9580\u3092 "+n+" \u56DE\u901A\u904E",t.passed,n),d=c("\u65D7\u9580\u3092 "+Math.min(7,n)+" \u9023\u7D9A\u3067\u901A\u904E",t.longestGate,Math.min(7,n)),u=c("\u30EC\u30FC\u30B9\u3067 "+Cn(s.limits.race[1])+" \u4EE5\u5185",Number(t.completed&&t.total<=s.limits.race[1]),1),f=c("\u5168\u65D7\u9580\u3092\u30DF\u30B9\u306A\u304F\u901A\u904E",t.passed,s.gates.length),I=A("\u30AF\u30ED\u30B9\u3068\u30C4\u30A4\u30B9\u30C8\u3092\u6C7A\u3081\u308B",t.seenStyles?.size,2),p=A("\u30A8\u30A2\u3067 "+r+" \u56DE\u7740\u5730\u3092\u6C7A\u3081\u308B",t.landed,r),g=A("\u30B8\u30E3\u30F3\u30D7\u53F0\u304B\u3089 "+r+" \u56DE\u7740\u5730",t.banked,r),C=A("\u7A7A\u4E2D\u3067 2 \u6280\u3064\u306A\u304E\u7740\u5730",t.doubles,1),v=A("\u30A8\u30A2\u306E\u500D\u7387 \xD72.50 \u3067\u7740\u5730",Math.round(100*(t.peakCombo||1)),250);return{"zao/juhyo":[a,h,p],"zao/zange":[o,d,I],"zao/ridge":[l,u,g],"zao/woods":[a,f,C],"matter/glacier":[o,h,v],"matter/serac":[l,d,g],"matter/cliff":[a,h,I],"matter/moraine":[o,u,C],"niseko/ace":[l,u,v],"niseko/woods":[o,d,I],"niseko/steep":[a,h,g],"niseko/park":[a,d,p]}[s.key]||[a,h,p]}var Yo=class{constructor(t,e,i={}){Object.assign(this,{route:t,mode:e,previous:{...i,goals:i.goals?.slice()},t:0,jump:0,links:0,clean:0,flowMax:0,score:0,mult:1,landed:0,penalty:0,splits:[],passed:0,gate:0,lastFlash:0,flash:"",feedback:0,scenic:!1,ghost:[],high:0,covered:0,rescues:0,turnMarks:[],discover:[],lastScoreAt:-100,lastEventAt:-100,activeTrick:0,held:0,styles:[],remaining:t.length,turns:0,onRoute:!0,dir:0,ref:t.start,pos:t.start,completed:!1,filled:0,peakCombo:1,landing:null,airPeak:0,grabs:0,doubles:0,precise:0,bestAir:0,bestJump:0,banked:0,usedJumps:new Set,lastStyle:null,lastFreeAt:-99,lastBank:0,streak:0,longestGate:0,recent:[],off:!1,missed:0,seenStyles:new Set,takeoff:null})}get total(){return Math.round((this.t+this.penalty)*100)/100}get valid(){return this.completed&&(this.mode==="free"||this.covered>=this.route.length*.76)}say(t,e=1.5){this.flash=t,this.lastFlash=this.t+e,this.recent.push(t),this.recent.length>3&&this.recent.shift()}get message(){return this.lastFlash>this.t?this.flash:""}rescue(){this.wide=!1,this.mult=1,this.streak=0,this.lastStyle=null,this.rescues++,this.takeoff=null,this.activeTrick=this.held=0,this.mode==="race"?(this.penalty+=6,this.say("\u30B3\u30FC\u30B9\u5FA9\u5E30  +6 \u79D2")):this.mode==="air"&&this.say("\u30B3\u30F3\u30DC\u7D42\u4E86")}event(t,e){t.k==="crash"&&(this.mult=1,this.lastStyle=null,this.takeoff=null,this.mode==="air"&&this.say("\u30B3\u30F3\u30DC\u7D42\u4E86"));let i=this.onRoute&&this.pos.d>=this.high-14;if(t.k==="turn"&&(this.turns++,t.quality>=.62&&i&&this.pos.d>this.lastEventAt+5&&(this.lastEventAt=this.pos.d,this.clean++,this.turnMarks.push([e.x,e.y,e.z,t.quality]),this.links=Math.max(t.n,this.links),this.mode==="air"&&t.n>=2&&t.n%2===0&&(this.mult=Math.min(4,this.mult+.25)))),t.k==="lift"&&Yu(this),t.k==="pop"&&(this.popAt=this.t),t.k!=="land"||t.air<.32)return;this.jump++;let n=this.takeoff;this.takeoff=null,!(this.mode!=="air"||!n||!i||this.pos.d-this.lastScoreAt<13||this.pos.d-n.d<3||e.speed<4)&&(this.lastScoreAt=this.pos.d,Ju(this,n,t,e))}step(t,e,i){if(this.completed)return;this.t+=i;let n=this.route,r=n.nearest(t.x,t.z,this.pos.i);this.pos=r,this.remaining=Math.max(0,n.length-r.d),this.onRoute=r.error<r.width+12;let a=r.error>r.width+30;a&&!this.off&&(this.feedback=-1,this.say("\u30B3\u30FC\u30B9\u5916\u3000\u5FA9\u5E30\u3067\u304D\u307E\u3059",3)),this.off=a;let o=r.d-this.high;if(o>0&&this.onRoute&&(this.covered+=Math.min(o,(t.speed+3)*i*1.7+1.5)),this.high=Math.max(r.d,this.high),this.flowMax=Math.max(this.flowMax,t.flow),this.mode==="free"&&!this.scenic&&Math.hypot(t.x-n.scenic.x,t.z-n.scenic.z)<22&&(this.scenic=!0,this.previous.spot||this.say(n.spot+"\u3000\u767A\u898B",2.1)),t.air&&this.mode==="air"&&Wu(this,e.grab,i),this.mode==="race"){for(this.t>=this.ghost.length*.2&&this.ghost.length<6e3&&this.ghost.push([Math.round(this.t*100),Math.round(t.x*20),Math.round(t.y*20),Math.round(t.z*20),Math.round(t.edge*50)]);this.gate<n.gates.length;){let d=n.gates[this.gate],u=zo(d,this.ref),f=zo(d,t);if(r.d<d.d-10||f<0&&r.d<d.d+9)break;let I=f>u?Ce(-u/(f-u),0,1):1,p=Go(d,this.ref)*(1-I)+Go(d,t)*I;Math.abs(p)<=d.half&&Math.abs(d.d-r.d)<12&&u<=.5&&f>=0?(this.passed++,this.streak++,this.feedback=1,this.longestGate=Math.max(this.longestGate,this.streak),this.streak%5===0&&this.say("\u65D7\u9580\u3000"+this.streak+" \u9023\u7D9A\u901A\u904E",1.2)):(this.streak=0,this.missed++,this.penalty+=4,this.feedback=-1,this.say("\u65D7\u9580\u30DF\u30B9  +4 \u79D2")),this.gate++}for(;n.checks[this.splits.length]?.d<=r.d;){let d=this.splits.length,u=this.total,f=this.previous.race?.splits?.[d],I=f==null?null:u-f;this.splits.push({t:u,diff:I,section:u-(this.splits.at(-1)?.t||0)}),this.say("\u533A\u9593 "+(d+1)+"   "+Cn(u)+(I==null?"":"   "+(I>0?"+":"")+I.toFixed(1)+" s"),2.3)}}this.ref={x:t.x,z:t.z};let l=this.mode==="race"&&n.gates[this.gate],c=l&&l.d-r.d<58?l:n.at(r.d+Ce(t.speed*1.85,21,54)),A=Math.atan2(-(c.x-t.x),-(c.z-t.z))-t.rig;this.dir=-Math.atan2(Math.sin(A),Math.cos(A));let h=n.finish;if(this.remaining<6&&zo(h,t)>=0){let d=Math.abs(Go(h,t));if(this.mode!=="free"&&d>10.9){this.wide=!0,this.say("\u30B4\u30FC\u30EB\u306E\u30A2\u30FC\u30C1\u3092\u901A\u904E\u3057\u3088\u3046",2);return}if(d>24)return;if(this.completed=!0,this.mode==="race"){let u=this.previous.race?.value;this.splits.push({t:this.total,section:this.total-(this.splits.at(-1)?.t||0),diff:u==null?null:this.total-u})}}}};jh();fi();cn();var ua=(...s)=>new P(...s),$h=ua(0,1,0),fr=1451321,tu=16734244,lp=15660541,CE=6152940,Pc=class{constructor(t){this.W=t;let e=new Xt({uniforms:{alpha:{value:.95},sun:t.u.uSun,ghost:{value:0}},glslVersion:le,transparent:!0,vertexShader:`uniform vec3 sun;uniform float ghost;out vec3 shade;
      void main(){
        vec3 n=normalize(mat3(instanceMatrix)*normal);
        float l=clamp(dot(n,sun),0.,1.);
        shade=mix(instanceColor,vec3(.15,.80,1.),ghost*.54)*(.72+.38*l+.11*n.y);
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:"in vec3 shade;uniform float alpha;out vec4 o;void main(){o=vec4(shade,alpha);}"});this.o=new jn(new Za(.5,.64,3,9),e,34),this.o.frustumCulled=!1,this.o.visible=!1,this.o.renderOrder=12,this.o.setColorAt(0,new qt(1,1,1)),t.scene.add(this.o),this.M=new ge,this.q=new Xe,this.s=ua();let i=new Ee,n=[];this.line=new ee(new Float32Array(320*3),3),i.setAttribute("position",this.line);for(let r=0;r<79;r++)for(let a of[0,2]){let o=r*4+a;n.push(o,o+1,o+5,o,o+5,o+4)}i.setIndex(n),this.path=new kt(i,new qi({color:new qt(.22,.46,.62),side:be,transparent:!0,opacity:.28,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),this.path.frustumCulled=!1,this.path.visible=!1,this.path.material.forceSinglePass=!0,t.scene.add(this.path)}segment(t,e,i,n,r=i){let a=e.clone().sub(t),o=a.length();this.q.setFromUnitVectors($h,a.normalize()),this.M.compose(t.clone().lerp(e,.5),this.q,this.s.set(i,o/1.64,r)),this.o.setMatrixAt(this.n,this.M),this.o.setColorAt(this.n++,new qt(n).convertLinearToSRGB())}hide(){this.o.visible=this.path.visible=!1}update(t,e,i){if(this.hide(),!e||e.completed)return;let n=this.W,r=e.route,a=i.ghost&&e.mode==="race"&&e.previous.ghost?.length>2?e.previous.ghost:null;if(!(i.guide&&e.mode==="free"&&(i.guide==="always"||e.previous.count<3))&&!a)return;let l,c,A,h,d,u;if(a){let m=Ce(Math.floor(e.t*5),0,a.length-2);for(;m>0&&a[m][0]>e.t*100;)m--;for(;m<a.length-2&&a[m+1][0]<e.t*100;)m++;let E=a[m],B=a[m+1],S=Ce((e.t*100-E[0])/Math.max(1,B[0]-E[0]),0,1);if(Math.hypot(B[1]-E[1],B[3]-E[3])>240)return;let b=T=>(E[T]*(1-S)+B[T]*S)/20;if(l=ua(b(1),b(2),b(3)),d=b(4)*.4,c=B[1]-E[1],h=B[3]-E[3],A=B[2]-E[2],Math.hypot(l.x-t.x,l.z-t.z)>135||e.t*100>a.at(-1)[0])return;u=T=>{let R=a[Ce(m+T-38,0,a.length-1)];return[R[1]/20,R[3]/20]}}else{let m=e.pos.d+Ce(15+t.speed*.65,15,33);if(m>=r.length-2)return;let E=b=>r.at(b,Math.sin(b*.078)*2.5),B=E(m),S=E(m+1);l=ua(B.x,n.height(B.x,B.z),B.z),c=S.x-B.x,h=S.z-B.z,A=n.height(S.x,S.z)-l.y,d=-.6*Math.sin(m*.078),u=b=>{let Q=E(m+(b-79)*.73);return[Q.x,Q.z]}}let f=Math.hypot(l.x-t.x,l.z-t.z);this.path.visible=i.markers!==!1,this.path.material.color.setRGB(a?.12:.26,a?.7:.45,a?.86:.62);let I;for(let m=0;m<80&&this.path.visible;m++){let E=u(m),B=u(Math.min(79,m+1)),S=B[0]-E[0],b=B[1]-E[1],Q=Math.hypot(S,b)||1;if(I&&Math.hypot(E[0]-I[0],E[1]-I[1])>12){this.path.visible=!1;break}let R=n.height(E[0],E[1])-n.O.y+.028,L=Ce(Math.min(m,79-m)/10,0,1)*.047;for(let F=0;F<4;F++){let N=(F<2?-1:1)*.17+(F%2*2-1)*L;this.line.setXYZ(m*4+F,E[0]-b/Q*N-n.O.x,R,E[1]+S/Q*N-n.O.z)}I=E}if(this.line.needsUpdate=!0,f<3)return;this.o.visible=!0,this.n=0,this.o.material.uniforms.ghost.value=a?1:0,this.o.material.uniforms.alpha.value=(a?.52:1)*Ce((f-3)/4,0,1)*Ce((140-f)/40,0,1),l.sub(n.O);let p=ua(c,0,h).normalize(),g=ua(-p.z,0,p.x),C=Ce(A/(Math.hypot(c,h)||1),-.74,.46),v=(m,E,B)=>l.clone().addScaledVector(g,m).addScaledVector(p,B).addScaledVector($h,E),x=Ce(d,-1,1),_=v(.19*x,.74,-.1),y=v(.28*x,1.23,.13);this.segment(_,y,.405,tu,.365),this.segment(v(.29*x,1.17,.14),v(.32*x,1.48,.17),.257,fr),this.segment(v(.32*x,1.33,.17),v(.32*x,1.53,.16),.27,lp),this.segment(v(.31*x-.12,1.354,.247),v(.31*x+.12,1.354,.247),.1,CE),this.segment(v(.19*x,.85,-.22),v(.26*x,1.17,-.064),.22,fr);for(let m of[-1,1]){let E=m*.19,B=v(E+.16*x,.44,.18),S=v(E,.08,0);this.segment(v(E,C*-.75+.02,-.75),v(E,C+.06,1),.084,fr,.046),this.segment(v(E,.04,-.12),v(E,.27,.035),.155,lp),this.segment(S,B,.154,fr),this.segment(B,_.clone().addScaledVector(g,m*.08),.19,fr);let b=v(.26*x+m*.16,1.19,.11),Q=v(.22*x+m*.32,.92,.06),T=v(m*.39+.19*x,.91-m*x*.095,.34);this.segment(b,Q,.15,tu),this.segment(Q,T,.128,tu),this.segment(T,v(m*.44+.15*x,.13,-.62),.027,fr),this.segment(T,T.clone().addScaledVector($h,.118),.1,fr)}this.o.count=this.n,this.o.instanceMatrix.needsUpdate=this.o.instanceColor.needsUpdate=!0}};cn();function Oc(s,t,e){let i=s.run;if(!i||s.fin)return"";if(s.startWait>0)return s.autoCenter?"\u4E21\u624B\u3092\u697D\u306B\u69CB\u3048\u3066\u6B63\u9762\u306B\u3000"+Math.ceil(s.startWait*2):(s.mode==="race"?"\u30BF\u30A4\u30E0\u30EC\u30FC\u30B9":"\u30A8\u30A2\u30B9\u30BF\u30A4\u30EB")+"\u3000\u3000"+Math.ceil(s.startWait*2);if(i.training)return i.training;if(i.mode==="air"){let n=qu(i,t,e);if(n)return n;if(!t.air){let r=i.route.jumps[i.nextLip||0];r&&r.d<i.pos.d-7&&(i.nextLip=(i.nextLip||0)+1);let a=r?.d-i.pos.d;if(a>0&&a<Math.min(35,Math.max(22,t.speed*1.65)))return a<Math.max(5,t.speed*.29)?"\u8E0F\u5207\u3000\u96E2\u3059":"\u30B8\u30E3\u30F3\u30D7\u3092\u305F\u3081\u308B"}}return i.message?i.message:i.noteUntil>i.t?i.note:i.t<5.5?s.welcome:i.t<10.5&&i.mode==="free"&&!i.previous.count?"\u304D\u308C\u3044\u306A\u30BF\u30FC\u30F3\u3092\u3064\u306A\u3050\u3068\u300C\u6D41\u308C\u300D\u304C\u9AD8\u307E\u308B":i.mode!=="free"&&i.t>11&&i.t<15?i.target:""}function cp(s){let t=Gn(s.route).find((i,n)=>!s.previous.goals?.[n]&&i.mode===s.mode),e=Math.min(3,1+(s.previous[s.mode]?.medal||0));return t?"\u76EE\u6A19\u3000"+t.label:xi[e]+"\u3000"+Ze(s.mode,s.route.limits[s.mode][e-1])}function Ap(s){if(s.practice||s.mode==="free")return!1;if((s.review||0)>s.t&&!s.completed)return;s.review=s.t+.5;let t=Gn(s.route,s),e=!1;for(let i=0;i<t.length;i++){let n=t[i];n.done&&!s.previous.goals?.[i]&&!(s.filled&1<<i)&&(s.filled|=1<<i,s.note="\u9054\u6210\u3000"+n.label,s.noteUntil=Math.max(s.lastFlash,s.t)+2,e=!0)}return e}function hp(s,t,e,i){let n=Math.min(2,Math.floor(s.t/10)),r=e.footL,a=e.footR,o=[r.roll>.21&&a.roll>.21,r.roll<-.21&&a.roll<-.21,r.yaw>.22&&a.yaw<-.22][n];s.skills??=[0,0,0];let l=s.skills[n]>=.42;l||(s.skills[n]=o?s.skills[n]+i:Math.max(0,s.skills[n]-i*1.5));let c=s.skills[n]>=.42;!l&&c&&(s.feedback=1);let A=["\u4E21\u624B\u3092\u53F3\u3078\u3072\u306D\u308B","\u4E21\u624B\u3092\u5DE6\u3078\u3072\u306D\u308B","\u677F\u306E\u5148\u3092\u5185\u5074\u3078\u5411\u3051\u308B"][n],h=c?"\u6210\u529F\u3000\u6B63\u9762\u3078\u623B\u3059":A;return s.training=n+1+" / 3\u3000"+h+"\u3000"+Math.ceil((n+1)*10-s.t)+" \u79D2",e.brake=Math.max(e.brake,Ce((t.speed-6.5)/3.6,0,.88)),e.pop=0,s.t>=30}var kc=class{constructor(t,e){this.r=t,this.q=e,this.base={...e},this.s=1,this.v=1,this.f=e.fov,this.stage=0,this.ok=this.bad=0,this.reset()}reset(){this.n=this.time=this.frames=this.elapsed=this.slow=0,this.slowest=0,this.hz=0,this.maxQuality=this.stage,this.log=[],this.bins=new Uint32Array(250),this.peakCalls=this.peakTri=0,this.width=this.height=0,this.fps=0,this.ok=this.bad=0}quality(t){this.stage=Math.max(0,Math.min(7,t));let e=this.stage,i=this.base,n=this.q;n.sprayMax=i.sprayMax*(e>=1?.55:1),n.spray=i.spray*(e>=1?.69:1),n.far=i.far*(e>=2?.71:1),n.thin=i.thin*(e>=2?.72:1),n.wfar=i.wfar*(e>=2?.74:1),this.f=e>=3?1:i.fov,this.r.xr.isPresenting&&this.r.xr.setFoveation?.(this.f),this.v=1-.075*Math.max(0,e-3)}request(t){if(!t?.length||!this.r.xr.isPresenting)return;let e=this.r.xr.getCamera().cameras[0]?.viewport;if(e&&(this.baseWidth=Math.max(this.baseWidth||0,e.z)),this.requested!==this.v){if(!t[0].requestViewportScale){this.unavailable=!0;return}try{for(let i of t)i.requestViewportScale(this.v);this.requested=this.v}catch{this.unavailable=!0}}}beginXR(){this.baseWidth=0,this.requested=null,this.unavailable=!1,this.quality(0),this.reset()}sample(t,e,i,n,r){if(!isFinite(t)||t<=0||t>2)return;let{r:a,q:o}=this,l=e?a.xr.getSession():null,c=l?.frameRate||o.hz,A=a.xr.isPresenting?a.xr.getCamera().cameras[0]?.viewport:null;if(this.width=A?.z||a.domElement.width,this.height=A?.w||a.domElement.height,i&&(this.frames++,this.elapsed+=t,this.hz=c,this.slowest=Math.max(this.slowest,t),this.maxQuality=Math.max(this.maxQuality,this.stage),t>1.23/c&&this.slow++,this.bins[Math.min(this.bins.length-1,Math.round(t*1e3))]++,this.peakCalls=Math.max(this.peakCalls,a.info.render.calls),this.peakTri=Math.max(this.peakTri,a.info.render.triangles)),this.n++,this.time+=t,this.time>1){if(this.fps=this.n/this.time,this.log.length>120&&this.log.shift(),this.log.push(+this.fps.toFixed(1)),this.n=this.time=0,!r&&e){let h=this.fps/c;h<.95?(this.ok=0,this.quality(this.stage+1)):h>.98&&++this.ok>=7?(this.ok=0,this.quality(this.stage-1)):h<=.98&&(this.ok=0)}!r&&!e&&document.visibilityState==="visible"&&(this.bad=this.fps<(o.name==="phone"?40:48)?this.bad+1:Math.max(0,this.bad-1),this.bad>=3&&this.s>.64&&(this.s=Math.max(.64,this.s*.86),this.bad=0,a.setPixelRatio(Math.min(devicePixelRatio||1,o.name==="phone"?1.5:1.75)*this.s),a.setSize(innerWidth,innerHeight,!1)))}}report(){let t=0,e=0;for(;e<this.bins.length&&(t+=this.bins[e],!(t>=this.frames*.95));e++);let i=this.r.xr.isPresenting;return{frames:this.frames,hz:this.hz,seconds:+this.elapsed.toFixed(2),maxMs:Math.round(this.slowest*1e3),peakQuality:this.maxQuality,avg:+(this.frames/(this.elapsed||1)).toFixed(1),p95:e,missed:+(this.slow*100/(this.frames||1)).toFixed(1),resolution:this.width+" \xD7 "+this.height,view:i&&this.baseWidth?Math.round(100*this.width/this.baseWidth):100,requested:i&&!this.unavailable?this.requested:null,foveation:i?this.r.xr.getFoveation?.()??"\u2014":"\u2014",calls:this.peakCalls,tri:this.peakTri,quality:this.stage,device:this.q.name,xr:i}}};var vE={sens:1,oneStick:!1,control:"body",assist:!0,mixBody:!1,height:0,seated:!1,correctFloor:!1,comfort:.5,quiet:!1,music:.8,sfx:1,hud:!0,fps:!1,haptics:!0,guide:!0,markers:!0,ghost:!0,sharp:1,taught:!1},pr=[["\u64CD\u4F5C",[["control","VR \u64CD\u4F5C",[["body","\u4F53\uFF0B\u4E21\u8DB3"],["steer","\u30CF\u30F3\u30C9\u30EB"],["blades","\u624B\u3092\u677F\u306B"]]],["sens","\u66F2\u304C\u308A\u3084\u3059\u3055",[[.75,"\u3086\u3063\u304F\u308A"],[1,"\u3075\u3064\u3046"],[1.35,"\u654F\u611F"]]],["assist","\u624B\u3092\u677F\u306B\u3000\u88DC\u52A9",[[!0,"\u3042\u308A"],[!1,"\u306A\u3057"]]],["mixBody","\u624B\u3068\u4F53\u306E\u50BE\u304D",[[!1,"\u624B\u3060\u3051"],[!0,"\u4E21\u65B9"]]],["haptics","\u30B3\u30F3\u30C8\u30ED\u30FC\u30E9\u30FC\u632F\u52D5",[[!0,"\u3042\u308A"],[!1,"\u306A\u3057"]]]]],["\u8868\u793A",[["comfort","VR \u9154\u3044\u5BFE\u7B56",[[0,"\u306A\u3057"],[.5,"\u5F31"],[1,"\u5F37"]]],["hud","\u6ED1\u8D70\u60C5\u5831",[[!0,"\u8868\u793A"],[!1,"\u975E\u8868\u793A"]]],["quiet","\u81EA\u7531\u6ED1\u8D70\u306E\u666F\u8272",[[!1,"\u901A\u5E38"],[!0,"\u666F\u8272\u3060\u3051"]]],["markers","\u81EA\u7531\u6ED1\u8D70\u306E\u6A19\u8B58",[[!0,"\u3042\u308A"],[!1,"\u306A\u3057"]]],["guide","\u81EA\u7531\u6ED1\u8D70\u306E\u5148\u5C0E",[[!0,"\u6700\u521D\u306E3\u672C"],["always","\u6BCE\u56DE"],[!1,"\u306A\u3057"]]],["ghost","\u30EC\u30FC\u30B9\u306E\u81EA\u5DF1\u30D9\u30B9\u30C8",[[!0,"\u8868\u793A"],[!1,"\u975E\u8868\u793A"]]]]],["\u97F3\u30FB\u753B\u8CEA",[["music","\u97F3\u697D",[[0,"\u306A\u3057"],[.45,"\u5C0F"],[.8,"\u5927"]]],["sfx","\u96EA\u3068\u98A8\u306E\u97F3",[[0,"\u306A\u3057"],[.45,"\u5C0F"],[1,"\u5927"]]],["sharp","\u6B21\u306E VR \u8D77\u52D5\u6642",[[.9,"\u8EFD\u91CF"],[1,"\u6A19\u6E96"],[1.2,"\u9AD8\u7CBE\u7D30"]]],["fps","\u8A08\u6E2C\u7D50\u679C",[[!1,"\u975E\u8868\u793A"],[!0,"\u8868\u793A"]]]]]];function up(s){let t={...vE};if(s&&typeof s=="object"){for(let[,e]of pr)for(let[i,,n]of e)n.some(([r])=>s[i]===r)&&(t[i]=s[i]);for(let e of["seated","correctFloor","taught","vrSetup","flatSetup"])typeof s[e]=="boolean"&&(t[e]=s[e]);Number.isInteger(s.height)&&s.height>=130&&s.height<=215&&(t.height=s.height),!s.control&&s.oneStick&&(t.control="steer")}return t}function Gc(s,t,e,i){return e?t==="race"?"\u8D64\u3068\u9752\u306E\u65D7\u9580\u3092\u901A\u904E\u3000\u9003\u3059\u3068 +4 \u79D2":t==="air"?"A / X \u3067\u8DF3\u3073\u3001\u7A7A\u4E2D\u3067\u63E1\u308B\u3002\u7740\u5730\u524D\u306B\u96E2\u3059":s.control==="blades"?"\u4E21\u624B\u3092\u3072\u306D\u3063\u3066\u66F2\u304C\u308B\u3000\u5148\u3092\u5185\u5074\u3067\u6E1B\u901F":"\u5DE6\u53F3\u306E\u30BF\u30FC\u30F3\u3067\u300C\u6D41\u308C\u300D\u304C\u3064\u306A\u304C\u308B":t==="air"?i?"\u30B8\u30E3\u30F3\u30D7\u3092\u96E2\u3057\u3066\u8DF3\u3076\u3002\u6280\u3092\u62BC\u3057\u3001\u7740\u5730\u524D\u306B\u96E2\u3059":"\u30B9\u30DA\u30FC\u30B9\u3092\u96E2\u3057\u3066\u8DF3\u3076\u3002\u7A7A\u4E2D\u3067 Z / X \u3092\u62BC\u3057\u3001\u7740\u5730\u524D\u306B\u96E2\u3059":t==="race"?"\u8D64\u3068\u9752\u306E\u65D7\u306E\u9593\u3092\u901A\u904E\u3000\u9003\u3059\u3068 +4 \u79D2":i?"\u5DE6\u53F3\u306B\u30C9\u30E9\u30C3\u30B0\u3067\u65CB\u56DE\u3000\u4E0A\u3067\u3057\u3083\u304C\u3080\u3000\u4E0B\u3067\u6E1B\u901F":"A\u30FBD \u3067\u65CB\u56DE\u3000W \u3067\u3057\u3083\u304C\u3080\u3000S \u3067\u6E1B\u901F\u3000\u30B9\u30DA\u30FC\u30B9\u3092\u96E2\u3057\u3066\u30B8\u30E3\u30F3\u30D7"}function Bo(s,t,e,i,n){if(!t)return;let r=[[],["#ffdfc6","#dc965e","#9b5339"],["#ffffff","#cedee9","#728caa"],["#fff5c8","#ffca56","#c7831f"]],[a,o,l]=r[t],c=(d,...u)=>{s.beginPath();for(let f of u)s.lineTo(...f);s.closePath(),s.fillStyle=d,s.fill()},A=(d,u)=>{s.fillStyle=u,s.beginPath(),s.arc(0,0,d,0,Math.PI*2),s.fill()};s.save(),s.translate(e,i),s.scale(n/100,n/100);for(let d of[-1,1])s.save(),s.scale(d,1),c("#fa6438",[5,-6],[-7,-7],[19,-51],[44,-51],[23,-9]),c("#fff4d6",[6,-9],[1,-9],[25,-51],[30,-51]),s.restore();s.translate(0,10);let h=s.createLinearGradient(-27,-32,28,28);h.addColorStop(0,a),h.addColorStop(.36,o),h.addColorStop(.8,l),h.addColorStop(1,o),A(41,"#0d1c2a"),A(39,h),A(33,l),A(30,h),c("#152942",[-24,10],[-5,-17],[6,-1],[12,-9],[24,10],[10,10],[-5,-5],[-15,10]),c("#152942",[-11,15],[-4,4],[1,11]),s.restore()}var wo=new URL("./",location.href).href,eu=new URL("yukikiri-sw.js",wo).href,EE="yukikiri-assets|"+wo+"|",iu="\u4FDD\u5B58\u3092\u5B8C\u4E86\u3067\u304D\u307E\u305B\u3093\u3002\u63A5\u7D9A\u3068\u7A7A\u304D\u5BB9\u91CF\u3092\u78BA\u8A8D\u3057\u3066\u3001\u3082\u3046\u4E00\u5EA6\u304A\u8A66\u3057\u304F\u3060\u3055\u3044\u3002";var As=!1,zc=0,So;function bo(s,t,e="",i=null){if(!So?.isConnected)return;let n=So.querySelector("button"),r=So.querySelector("progress");So.dataset.state=s,So.querySelector("p").textContent=t,n.hidden=!e,n.disabled=!i,n.textContent=e,n.onclick=i,r.hidden=s!=="saving",r.value=zc}function nu(){bo("saving","\u4FDD\u5B58\u4E2D\u3000"+zc+"%\u3000\u5B8C\u4E86\u307E\u3067\u3053\u306E\u30DA\u30FC\u30B8\u3092\u958B\u3044\u305F\u307E\u307E\u306B\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}function Mo(s=!1){As=!1,bo("ready",s?"\u65B0\u3057\u3044\u7248\u306E\u6E96\u5099\u304C\u3067\u304D\u307E\u3057\u305F\u3002\u96EA\u5207\u306E\u30BF\u30D6\u3092\u3059\u3079\u3066\u9589\u3058\u3001\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002":"\u4FDD\u5B58\u6E08\u307F\u3000\u540C\u3058\u30D6\u30E9\u30A6\u30B6\u3067\u3053\u306E\u30A2\u30C9\u30EC\u30B9\u3092\u958B\u304F\u3068\u3001\u901A\u4FE1\u306A\u3057\u3067\u904A\u3079\u307E\u3059\u3002","\u4FDD\u5B58\u3057\u305F\u30B2\u30FC\u30E0\u3092\u524A\u9664",_E)}function To(s="3\u5C71\u3092\u307E\u3068\u3081\u3066\u4FDD\u5B58\u3057\u307E\u3059\uFF08\u7D04 130 MB\uFF09\u3002\u6B21\u56DE\u304B\u3089\u66F4\u65B0\u5206\u3082\u53D6\u5F97\u3057\u307E\u3059\u3002"){As=!1,bo("available",s,"\u3053\u306E\u7AEF\u672B\u306B\u4FDD\u5B58",yE)}function dp(s){let t=s.installing;if(!t)return s.waiting||s.active?Mo(!!s.waiting):To();As=!0,nu();let e=()=>{t.state==="redundant"&&(s.active?Mo():To(iu)),t.state==="installed"&&s.active&&Mo(!0),t.state==="activated"&&Mo()};t.addEventListener("statechange",e),e()}async function fp(){let s=await navigator.serviceWorker.getRegistration(wo);if(!s||s.scope!==wo)return null;if([s.installing,s.waiting,s.active].some(t=>t&&t.scriptURL!==eu))throw Error("Other application");return s}async function yE(){if(!As){As=!0,zc=0,nu();try{await fp();let s=await navigator.serviceWorker.register(eu,{scope:wo,updateViaCache:"none"});dp(s)}catch{To(iu)}}}async function _E(){if(!(As||!confirm("\u3053\u306E\u7AEF\u672B\u306E\u30AA\u30D5\u30E9\u30A4\u30F3\u7528\u30B2\u30FC\u30E0\u30C7\u30FC\u30BF\u3092\u524A\u9664\u3057\u307E\u3059\u304B\uFF1F\u3000\u8A18\u9332\u30FB\u7528\u5177\u30FB\u8A2D\u5B9A\u306F\u6B8B\u308A\u307E\u3059\u3002"))){As=!0,bo("deleting","\u30AA\u30D5\u30E9\u30A4\u30F3\u7528\u30C7\u30FC\u30BF\u3092\u524A\u9664\u3057\u3066\u3044\u307E\u3059\u3002");try{let s=await fp();if(s?.installing){dp(s);return}await s?.unregister();for(let t of await caches.keys())t.startsWith(EE)&&await caches.delete(t);To("\u524A\u9664\u3057\u307E\u3057\u305F\u3002\u6B21\u306B\u904A\u3076\u3068\u304D\u306F\u63A5\u7D9A\u304C\u5FC5\u8981\u3067\u3059\u3002")}catch{As=!1,bo("retry","\u524A\u9664\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002\u8A2D\u5B9A\u3092\u958B\u304D\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")}}}navigator.serviceWorker?.addEventListener("message",s=>{if(s.source?.scriptURL!==eu||s.data?.source!=="yukikiri-pack")return;let{state:t,bytes:e,total:i}=s.data;t==="saving"&&(As=!0,zc=Math.round(e/i*100),nu()),t==="ready"&&Mo(),t==="failed"&&To(iu)});function Hc(s,t=!1){let e=s.res,i=s.run,n=[],r=(o,l)=>n.push({title:o,rows:l});if(r("\u6ED1\u8D70\u306E\u8A73\u7D30",[["\u6ED1\u8D70\u8DDD\u96E2",Math.round(e.dist)+" m"],["\u6A19\u9AD8\u5DEE",Math.round(e.drop)+" m"],["\u6700\u9577\u6EDE\u7A7A",e.air.toFixed(2)+" \u79D2"],["\u304D\u308C\u3044\u306A\u30BF\u30FC\u30F3",i.clean+" \u56DE"],["\u6700\u5927\u306E\u6D41\u308C",Math.round(e.flow*100)+"%"],["\u6728\u306E\u3059\u308C\u3059\u308C",e.miss+" \u56DE"]]),i.mode==="air"&&r("\u30A8\u30A2\u306E\u5185\u8A33",[["\u30B8\u30E3\u30F3\u30D7\u53F0\u304B\u3089\u306E\u7740\u5730",i.banked+" / "+i.route.jumps.length],["\u30C0\u30D6\u30EB",i.doubles+" \u56DE"],["\u6B63\u78BA\u306A\u7740\u5730",i.precise+" \u56DE"],["\u6700\u9AD8\u5F97\u70B9\u306E\u30B8\u30E3\u30F3\u30D7",Ze("air",i.bestJump)],["\u6700\u5927\u500D\u7387","\xD7 "+i.peakCombo.toFixed(2)],["\u524D\u56DE\u306E\u30D9\u30B9\u30C8",Ze("air",e.old)]]),i.mode==="race"){let o=Hu(i);for(let l=0;l<o.length;l+=6)r("\u533A\u9593\u30BF\u30A4\u30E0\u3068\u81EA\u5DF1\u30D9\u30B9\u30C8\u5DEE",o.slice(l,l+6));r("\u30BF\u30A4\u30E0\u306E\u5185\u8A33",[["\u6ED1\u8D70\u30BF\u30A4\u30E0",Ze("race",i.t)],["\u65D7\u9580\u306E\u9023\u7D9A\u901A\u904E",i.longestGate+" \u56DE"],["\u65D7\u9580\u30DF\u30B9",i.missed+" \u56DE\u3000+"+i.missed*4+" \u79D2"],["\u5FA9\u5E30",i.rescues+" \u56DE\u3000+"+i.rescues*6+" \u79D2"],["\u5408\u8A08",Ze("race",i.total)],["\u524D\u56DE\u306E\u30D9\u30B9\u30C8",Ze("race",e.old)]])}i.mode!=="free"&&e.valid&&r("\u4ECA\u56DE\u306E\u5831\u916C",[["\u5B8C\u8D70","+50 CR"],["\u30E1\u30C0\u30EB","+"+e.medal*20+" CR"],...e.cleared.map(o=>[o.label,"+"+o.reward+" CR"]),["\u5408\u8A08","+"+e.earned+" CR"]]);let a=s.results;return t&&a&&r("\u63CF\u753B\u8A08\u6E2C\u3000"+(a.xr?"VR":"\u753B\u9762"),[["\u5E73\u5747 FPS\u3000/\u3000p95",a.avg+" FPS\u3000/\u3000"+a.p95+" ms"],["\u9577\u3044\u30D5\u30EC\u30FC\u30E0",a.missed+"%\u3000/\u3000\u5168 "+a.frames+" \u679A"],[a.xr?"\u7247\u76EE\u306E\u89E3\u50CF\u5EA6":"\u89E3\u50CF\u5EA6",a.resolution],["\u63CF\u753B\u56DE\u6570\u3000/\u3000\u4E09\u89D2\u5F62\u3000\u6700\u5927",a.calls+"\u3000/\u3000"+Math.round(a.tri/1e3)+" \u5343"],["\u5468\u8FBA\u306E\u7C21\u7565\u5316\u3000/\u3000\u8CA0\u8377\u8ABF\u6574",a.foveation+"\u3000/\u3000"+a.quality+" \u6BB5\u968E"],["\u63CF\u753B\u5E45\u3000\u5B9F\u6E2C\u3000/\u3000\u8981\u6C42",a.view+"%\u3000/\u3000"+(a.requested==null?"\u2014":Math.round(a.requested*100)+"%")]]),n}cn();var Mt=s=>document.querySelector(s),BE={cup:"M6 3H18V9a6 6 0 0 1-12 0ZM6 5H2Q2 12 7 12M18 5H22Q22 12 17 12M12 15V20M7 21H17",shop:"M7 3 4 8v12h16V8l-3-5H7Zm-3 5h16M9 12a3 3 0 0 0 6 0",medal:"M4 3h5l4 6m7-6h-5l-4 6M4 3l4 8m12-8-4 8M6 15a6 6 0 1 0 12 0 6 6 0 1 0-12 0M12 13v4m-2-2h4",gear:"M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11M10 4v4h4V4zM15 10v4h4v-4zM6 16v4h4v-4z",arrow:"M3 12h18m-7-7 7 7-7 7",pause:"M9 5v14m6-14v14",close:"m6 6 12 12M18 6 6 18",more:"m9 6 6 6-6 6",vr:"M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10H16l-4-4-4 4H2zM7 10h1m8 0h1",free:"M2 19 10 5l4 6 2-3 6 11H2m5-8 4 2 3-2",race:"M5 21V3m0 2c5-5 9 5 15 0v9c-6 5-10-5-15 0M10 8v3m5-2v3",air:"M2 16c4-6 9-10 17-9m-5-4 6 4-5 5M4 21c5-2 9-4 13-4h4"},su=s=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(s==="pause"?3:1.85)+'" stroke-linejoin="round" stroke-linecap="round"><path d="'+BE[s]+'"/></svg>',Ns=s=>s.toLocaleString("ja-JP")+" CR";function pp(s,t){let e=document.createElement("a"),i=URL.createObjectURL(new Blob([JSON.stringify(t,null,2)],{type:"application/json"}));e.href=i,e.download=s,e.click(),setTimeout(()=>URL.revokeObjectURL(i),5e3)}function $e(s,t,e){let i=document.createElement("button");return i.innerHTML=s,i.className=t,i.onclick=e,i}function gp(s){let{start:t,finish:e}=s,i=e.x-t.x,n=e.z-t.z,r=Math.hypot(i,n),a=s.path.map(([d,u])=>[((d-t.x)*i+(u-t.z)*n)/r,((u-t.z)*i-(d-t.x)*n)/r]),o=a.map(d=>d[1]),l=Math.min(...o),c=Math.max(...o),A=a.map(([d,u])=>[(7+98*d/r).toFixed(1),(12+26*(u-l)/(c-l||1)+10*d/r).toFixed(1)]),h=(d,u)=>'<circle cx="'+d[0]+'" cy="'+d[1]+'" r="4" fill="'+u+'"/>';return'<path d="M4 14H110M4 30H110M4 46H110M25 5V55M56 5V55M88 5V55" stroke="#aac8e222"/><path fill="none" d="M'+A.join(" L")+'" stroke="#92ebe2" stroke-width="2.6" stroke-linecap="round"/>'+h(A[0],"white")+h(A.at(-1),"#ff6842")}var Vc=class{constructor(t){this.a=t,this.dialog=Mt("#dialog"),this.body=Mt("#body"),this.hudNext=0,document.querySelectorAll(".ic").forEach(i=>i.innerHTML=su(i.dataset.i));for(let i of Vi){let n=$e("<i>0"+(Vi.indexOf(i)+1)+"</i>"+i.name,"mt",()=>{t.G.m.id!==i.id&&(t.S.ui("move"),t.swap(i.id))});n.dataset.id=i.id,Mt("#mts").append(n)}for(let[i,n]of Object.entries(Hi)){let r=$e('<i class="ic">'+su(i)+"</i>"+n.title,"mode",()=>{t.S.ui("move"),t.prepare(t.G.route.id,i)});r.title=n.brief,r.dataset.mode=i,Mt("#modes").append(r)}Mt("#play").onclick=()=>{t.S.ui("ok"),t.opt.flatSetup?t.go():this.height(!0)},Mt("#course").onclick=()=>this.routes(),Mt("#missions").onclick=()=>this.goals(),Mt("#tour").onclick=()=>this.tour(),Mt("#nextCup").onclick=()=>this.tour(t.G.res.passport?.index),Mt("#shop").onclick=Mt("#endShop").onclick=()=>this.shop(),Mt("#manual").onclick=()=>this.help(),Mt("#cont").onclick=Mt("#pbtn").onclick=()=>t.pause(),Mt("#back").onclick=()=>{t.rescue(),t.pause()},Mt("#retry").onclick=Mt("#again").onclick=()=>{t.S.ui("ok"),t.restart()},Mt("#other").onclick=Mt("#top").onclick=()=>t.toSummit(),Mt("#detail").onclick=()=>this.details(),Mt("#reload").onclick=()=>location.reload(),Mt("#close").onclick=()=>this.close(),this.dialog.addEventListener("pointerdown",i=>{i.target===this.dialog&&this.close()}),document.querySelectorAll(".setb").forEach(i=>i.onclick=()=>this.settings());let e=Mt("#vr");navigator.xr?.isSessionSupported&&navigator.xr.isSessionSupported("immersive-vr").then(i=>{i&&(e.hidden=!1,Mt("#novr").hidden=!0,document.body.classList.add("hasvr"),Mt("#play").innerHTML="\u753B\u9762\u3067\u904A\u3076")}).catch(()=>{}),isSecureContext||(Mt("#novr").textContent="VR \u306F HTTPS \u307E\u305F\u306F localhost \u3067\u958B\u3044\u3066\u304F\u3060\u3055\u3044"),e.onclick=()=>t.enterVR().catch(i=>{Mt("#notice").textContent="VR \u3092\u958B\u59CB\u3067\u304D\u307E\u305B\u3093 "+i.message});for(let[i,n]of[["#cross",-1],["#grab",1]]){let r=Mt(i);r.addEventListener("pointerdown",a=>{a.stopPropagation(),r.setPointerCapture(a.pointerId),t.I.touch.grab=n});for(let a of["pointerup","lostpointercapture","pointercancel"])r.addEventListener(a,()=>{t.I.touch.grab===n&&(t.I.touch.grab=0)})}Mt("#import").onchange=async i=>{let n=i.target.files?.[0];if(n){try{if(n.size>4e6)throw Error("\u30D5\u30A1\u30A4\u30EB\u304C\u5927\u304D\u3059\u304E\u307E\u3059");let r=await n.text();confirm("\u73FE\u5728\u306E\u7528\u5177\u30FB\u8A18\u9332\u30FB\u6240\u6301\u91D1\u3092\u9078\u629E\u3057\u305F\u30C7\u30FC\u30BF\u3067\u7F6E\u304D\u63DB\u3048\u307E\u3059\u304B\uFF1F")&&(t.db.restore(r),t.prepare(t.G.route.id),this.close())}catch(r){alert("\u5FA9\u5143\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F\u3002"+r.message)}i.target.value=""}},addEventListener("keydown",i=>{if(!this.dialog.hidden&&(i.code==="Escape"&&(i.preventDefault(),t.I.hit("Escape"),this.close()),i.code==="Tab")){let n=[...this.dialog.querySelectorAll("button:not(:disabled),input,summary,a")].filter(r=>!r.hidden);i.shiftKey&&document.activeElement===n[0]?(n.at(-1).focus(),i.preventDefault()):!i.shiftKey&&document.activeElement===n.at(-1)&&(n[0].focus(),i.preventDefault())}})}navigate(t){let e=this.a.G.state;if(!["title","pause","finish"].includes(e))return;if(t==="cancel"){this.dialog.hidden?e==="pause"?this.a.pause():e==="finish"&&this.a.toSummit():this.close();return}let n=[...(this.dialog.hidden?Mt(e==="finish"?"#res":"#"+e):this.dialog).querySelectorAll("button:not(:disabled),input,summary,a")].filter(u=>u.getClientRects().length),r=document.activeElement,a=n.find(u=>u.classList.contains("main")&&u.id!=="vr")||n[0];if(!a)return;if(!n.includes(r)){a.focus({preventScroll:!0}),a.scrollIntoView({block:"nearest"});return}if(t==="select"){r.click();return}let o=t==="left"||t==="right",l=t==="up"||t==="left"?-1:1;if(o&&r.type==="number"){l===1?r.stepUp():r.stepDown();return}let c=u=>{let f=u.getBoundingClientRect();return[f.left+f.width/2,f.top+f.height/2]},A=c(r),h=null,d=1/0;for(let u of n){let f=c(u),I=f[0]-A[0],p=f[1]-A[1],g=(o?I:p)*l,C=Math.abs(o?p:I);if(g<6||C>Math.max(280,g*3.5))continue;let v=g+C*1.26+C*C*.002;v<d&&(d=v,h=u)}h&&(h.focus({preventScroll:!0}),h.scrollIntoView({block:"nearest",inline:"nearest"}),this.a.S.ui("move"))}error(t){Mt("#load b").textContent="\u96EA\u5C71\u3092\u6E96\u5099\u3067\u304D\u307E\u305B\u3093\u3067\u3057\u305F";let e=Mt("#load p"),i=location.protocol==="file:"?"YUKIKIRI.exe \u304B\u3089\u8D77\u52D5\u3057\u3066\u304F\u3060\u3055\u3044\u3002":t.includes("\u63CF\u753B\u304C\u4E2D\u65AD")?t:"\u30B2\u30FC\u30E0\u30C7\u30FC\u30BF\u3092\u78BA\u8A8D\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u901A\u4FE1\u304C\u9014\u5207\u308C\u305F\u5834\u5408\u306F\u3001\u518D\u8AAD\u307F\u8FBC\u307F\u3067\u3084\u308A\u76F4\u305B\u307E\u3059\u3002";e.textContent=i+(i===t?"":`
`+t.slice(0,145)),e.hidden=Mt("#reload").hidden=!1}refresh(){let{G:t,db:e}=this.a,i=t.route,n=e.record(i);document.querySelectorAll(".mt").forEach(a=>a.ariaPressed=a.dataset.id===t.m.id),document.querySelectorAll(".mode").forEach(a=>a.ariaPressed=a.dataset.mode===t.mode),Mt("#mdesc").textContent=t.quiet?"\u666F\u8272\u3060\u3051\u3000\u6A19\u8B58\u3084\u5148\u5C0E\u306E\u306A\u3044\u96EA\u5C71\u3092\u3001\u81EA\u5206\u306E\u30DA\u30FC\u30B9\u3067\u3002":t.mode==="free"?t.m.desc:Hi[t.mode].brief,Mt("#trailName").textContent=i.name,Mt("#trailInfo").textContent=i.tag,Mt("#profile").innerHTML=gp(i),Mt("#balance").textContent=Ns(e.data.coins),Mt("#equipment b").textContent=e.ski.name,Mt("#best small").textContent=t.mode==="free"?"\u30ED\u30B1\u30FC\u30B7\u30E7\u30F3":"\u81EA\u5DF1\u30D9\u30B9\u30C8";let r=n[t.mode];Mt("#best b").textContent=t.mode==="free"?n.spot?i.spot:t.m.fact2:r?xi[r.medal]+" "+Ze(t.mode,r.value):"\u2014",Mt("#notice").textContent=e.warning||""}open(t,e){if(this.dialog.hidden){this.lastFocus=document.activeElement,this.a.S.ui("move");for(let i of document.querySelectorAll(".scr"))i.inert=!0}return this.dialog.hidden=!1,Mt("#kicker").textContent=t,Mt("#heading").textContent=e,this.body.replaceChildren(),Mt("#dialog>section").scrollTop=0,Mt("#close").focus({preventScroll:!0}),this.body}close(){this.dialog.hidden=!0,this.body.replaceChildren(),this.a.G.state==="title"&&this.refresh();for(let t of document.querySelectorAll(".scr"))t.inert=!1;this.lastFocus?.focus?.({preventScroll:!0}),this.lastFocus=null,this.a.I.release()}routes(){let{G:t,db:e,prepare:i}=this.a,n=this.open(t.m.en,"\u30B3\u30FC\u30B9\u3092\u9078\u3076"),r=document.createElement("div");r.className="choices";for(let a of t.routes){let o=e.record(a),l=o[t.mode],c=t.mode==="free"?o.spot?"\u7D76\u666F \u767A\u898B\u6E08":"":l?xi[l.medal]+" "+Ze(t.mode,l.value):"\u672A\u6311\u6226",A=$e('<svg viewBox="0 0 114 60">'+gp(a)+"</svg><span><b>"+a.name+"</b><small>"+a.tag+"</small><small>"+a.tip+"</small></span><strong>"+c+"</strong>","item",()=>{i(a.id),this.close(),this.a.S.ui("ok")});A.ariaPressed=a===t.route,r.append(A)}n.append(r)}height(t=!1,e=null){let{opt:i,setOpt:n,go:r}=this.a,a=this.open("RIDER FIT",t?"\u8EAB\u9577\u3092\u8A2D\u5B9A":"\u8EAB\u9577\u3068\u59FF\u52E2");a.innerHTML='<p>\u677F\u306E\u9593\u9694\u3001\u819D\u306E\u66F2\u304C\u308A\u65B9\u3001\u76EE\u7DDA\u306E\u9AD8\u3055\u3092\u4F53\u306B\u5408\u308F\u305B\u307E\u3059\u3002VR \u3067\u306F\u30D8\u30C3\u30C9\u30BB\u30C3\u30C8\u3067\u8A08\u6E2C\u3067\u304D\u307E\u3059\u3002</p><div class="number"><button class="sub" id="short">\u2212</button><input type="number" min="130" max="215" value="'+(i.height||170)+'" aria-label="\u8EAB\u9577">cm<button class="sub" id="tall">\uFF0B</button></div>';let o=a.querySelector("input");Mt("#short").onclick=()=>o.stepDown(),Mt("#tall").onclick=()=>o.stepUp(),this.option("comfort","VR \u9154\u3044\u5BFE\u7B56",[[0,"\u306A\u3057"],[.5,"\u5F31"],[1,"\u5F37"]]),t&&a.insertAdjacentHTML("beforeend","<h3>"+Hi[this.a.G.mode].title+"</h3><p>"+Gc(i,this.a.G.mode,!1,this.a.phone)+"</p><p>\u304D\u308C\u3044\u306A\u30BF\u30FC\u30F3\u3092\u3064\u306A\u3050\u3068\u300C\u6D41\u308C\u300D\u304C\u9AD8\u307E\u308A\u3001\u677F\u304C\u3088\u304F\u6ED1\u308A\u307E\u3059\u3002</p>"),a.append($e(t?"\u6ED1\u308A\u51FA\u3059":"\u4FDD\u5B58","main",()=>{i.height=Math.round(Ce(o.valueAsNumber||170,130,215)),i.flatSetup=!0,n(),this.close(),t?r(!1,e):this.settings()}))}option(t,e,i){let{opt:n,setOpt:r,S:a}=this.a,o=document.createElement("div");o.className="setting",o.innerHTML="<span>"+e+'</span><div class="seg"></div>';let l=o.lastChild;for(let[c,A]of i){let h=$e(A,"",()=>{n[t]=c,r(),a.ui("move");for(let d of l.children)d.ariaPressed=h===d});h.ariaPressed=n[t]===c,l.append(h)}this.body.append(o)}settings(t=0){let e=this.open("PREFERENCES","\u8A2D\u5B9A"),i=document.createElement("div");if(i.className="seg tabs",[...pr.map(n=>n[0]),"\u8A18\u9332"].forEach((n,r)=>{let a=$e(n,"",()=>this.settings(r));a.ariaPressed=r===t,i.append(a)}),e.append(i),t<3)for(let n of pr[t][1])this.option(...n);if(t===0){let n=document.createElement("div");n.className="row",n.style.marginTop="14px",n.append($e("\u8EAB\u9577\u3092\u8ABF\u6574","sub",()=>this.height()),$e("\u64CD\u4F5C\u30AC\u30A4\u30C9","sub",()=>this.help())),e.append(n)}if(t===1&&e.insertAdjacentHTML("beforeend","<p>\u300C\u666F\u8272\u3060\u3051\u300D\u3067\u306F\u3001\u81EA\u7531\u6ED1\u8D70\u306E\u6848\u5185\u3001\u6A19\u8B58\u3001\u5148\u5C0E\u3001\u30B4\u30FC\u30EB\u6F14\u51FA\u3092\u307E\u3068\u3081\u3066\u96A0\u3057\u307E\u3059\u3002</p>"),t===2&&e.insertAdjacentHTML("beforeend","<p>\u753B\u8CEA\u306F\u6B21\u306E VR \u8D77\u52D5\u6642\u306B\u9069\u7528\u3057\u307E\u3059\u3002\u8A08\u6E2C\u3092\u8868\u793A\u3059\u308B\u3068\u3001\u5B8C\u8D70\u5F8C\u306E\u300C\u8A73\u7D30\u300D\u306B\u63CF\u753B\u8CA0\u8377\u304C\u52A0\u308F\u308A\u3001\u76F4\u8FD110\u672C\u306E\u8A08\u6E2C\u7D50\u679C\u304C\u7AEF\u672B\u5185\u306B\u6B8B\u308A\u307E\u3059\u3002</p>"),t===3){e.insertAdjacentHTML("beforeend","<p>\u7528\u5177\u3068\u30B3\u30FC\u30B9\u8A18\u9332\u306F\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u3060\u3051\u306B\u4FDD\u5B58\u3055\u308C\u307E\u3059\u3002\u5225\u306E\u7AEF\u672B\u3067\u7D9A\u3051\u308B\u3068\u304D\u306F\u30D5\u30A1\u30A4\u30EB\u3067\u79FB\u305B\u307E\u3059\u3002</p>"),e.append($e("\u8A18\u9332\u3092\u66F8\u304D\u51FA\u3059","sub",()=>pp("YUKIKIRI-save.json",this.a.db.data))),this.a.G.state==="title"&&e.append($e("\u8A18\u9332\u3092\u8AAD\u307F\u8FBC\u3080","sub",()=>Mt("#import").click())),this.a.G.sessions.length&&(e.insertAdjacentHTML("beforeend","<h3>\u63CF\u753B\u8A08\u6E2C</h3><p>\u76F4\u8FD1 "+this.a.G.sessions.length+" \u672C\u306E\u30D5\u30EC\u30FC\u30E0\u9593\u9694\u3001\u63CF\u753B\u56DE\u6570\u3001\u89E3\u50CF\u5EA6\u306A\u3069\u3002\u982D\u3084\u624B\u306E\u4F4D\u7F6E\u306F\u542B\u307F\u307E\u305B\u3093\u3002</p>"),e.append($e("\u8A08\u6E2C\u7D50\u679C\u3092\u66F8\u304D\u51FA\u3059","sub",()=>pp("YUKIKIRI-performance.json",this.a.G.sessions))));let n=this.a.G.best||{};e.insertAdjacentHTML("beforeend","<h3>\u4EE5\u524D\u306E\u5C71\u5225\u30D9\u30B9\u30C8</h3><p>"+Vi.map(r=>r.name+"\u3000"+Cn(Number(n[r.id]?.t)||null)).join("<br>")+"</p>"),e.append(Mt("#legal").content.cloneNode(!0))}e.append($e("\u6C7A\u5B9A","main",()=>this.close()))}help(){let t=this.open("CONTROLS","\u64CD\u4F5C\u30AC\u30A4\u30C9"),e=this.a.phone?[["\u5DE6\u53F3\u306B\u30C9\u30E9\u30C3\u30B0","\u30BF\u30FC\u30F3"],["\u4E0A\uFF0F\u4E0B\u306B\u30C9\u30E9\u30C3\u30B0","\u3057\u3083\u304C\u3080\uFF0F\u30D6\u30EC\u30FC\u30AD"],["\u30B8\u30E3\u30F3\u30D7\u3092\u96E2\u3059","\u8E0F\u307F\u5207\u308B"],["\u7A7A\u4E2D\u3067\u6280\u3092\u9078\u3076","\u7740\u5730\u524D\u306B\u96E2\u3059"]]:[["A\u30FBD / \u5DE6\u53F3\u30AD\u30FC","\u30BF\u30FC\u30F3"],["W / S","\u3057\u3083\u304C\u3080 / \u30D6\u30EC\u30FC\u30AD"],["\u30B9\u30DA\u30FC\u30B9\u3092\u305F\u3081\u3066\u96E2\u3059","\u30B8\u30E3\u30F3\u30D7"],["Q / E","\u677F\u3092\u6A2A\u306B\u305A\u3089\u3059"],["\u7A7A\u4E2D\u3067 Z / X","\u30AF\u30ED\u30B9 / \u30C4\u30A4\u30B9\u30C8"],["R / T / Esc","\u30B3\u30FC\u30B9\u5FA9\u5E30 / \u518D\u6311\u6226 / \u4F11\u61A9"]];t.innerHTML=e.map(([i,n])=>'<div class="entry"><b>'+i+"</b><span>"+n+"</span></div>").join("")+"<h3>Quest</h3><p>\u5DE6\u53F3\u306B\u4F53\u3092\u50BE\u3051\u3066\u66F2\u304C\u308A\u3001\u30C8\u30EA\u30AC\u30FC\u3067\u6E1B\u901F\u3002A / X \u3092\u96E2\u3057\u3066\u30B8\u30E3\u30F3\u30D7\u3002\u7A7A\u4E2D\u3067\u5DE6\u304B\u53F3\u306E\u30B0\u30EA\u30C3\u30D7\u3092\u63E1\u308A\u3001\u7740\u5730\u524D\u306B\u96E2\u3057\u307E\u3059\u3002\u53F3 B \u3067\u5FA9\u5E30\u3001\u5DE6 Y \u3067\u4F11\u61A9\u3002\u624B\u3092\u677F\u306B\u3059\u308B\u5834\u5408\u306F\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u306E\u62BC\u3057\u8FBC\u307F\u3067\u6B63\u9762\u3092\u5408\u308F\u305B\u307E\u3059\u3002</p><h3>\u30B2\u30FC\u30E0\u30D1\u30C3\u30C9</h3><p>\u5DE6\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u304C\u4E21\u8DB3\u3002RT \u3067\u3057\u3083\u304C\u307F\u3001LT \u3067\u6E1B\u901F\u3002A \u3067\u30B8\u30E3\u30F3\u30D7\u3001LB / RB \u3067\u6280\u3001B \u3067\u5FA9\u5E30\u3001\u30E1\u30CB\u30E5\u30FC\u3067\u4F11\u61A9\u3002\u753B\u9762\u306E\u9078\u629E\u306F\u5341\u5B57\u30AD\u30FC\u3001A \u3067\u6C7A\u5B9A\u3001B \u3067\u623B\u308A\u307E\u3059\u3002</p><h3>\u7AF6\u6280\u3068\u5831\u916C</h3><p>\u30EC\u30FC\u30B9\u306F\u65D7\u9580\u3092\u9003\u3059\u3068 4 \u79D2\u3001\u5FA9\u5E30\u306F 6 \u79D2\u52A0\u7B97\u3002\u30A8\u30A2\u306F\u9752\u3044\u8E0F\u5207\u3068\u9577\u3044\u6EDE\u7A7A\u3001\u7A7A\u4E2D\u6280\u3092\u7D44\u307F\u5408\u308F\u305B\u3066\u5F97\u70B9\u3002\u8E0F\u5207\u304B\u3089\u7570\u306A\u308B\u6280\u3092\u3064\u306A\u3050\u3068\u9AD8\u5F97\u70B9\u30021\u56DE\u306E\u6EDE\u7A7A\u4E2D\u306B\u4E21\u65B9\u3092\u6C7A\u3081\u308B\u3068\u30C0\u30D6\u30EB\u3067\u3059\u3002\u540C\u3058\u6280\u306E\u9023\u7D9A\u306F\u6E1B\u70B9\u3002\u304D\u308C\u3044\u306A\u7740\u5730\u3068\u9023\u7D9A\u30BF\u30FC\u30F3\u3067\u500D\u7387\u304C\u4E0A\u304C\u308A\u307E\u3059\u3002\u30B3\u30FC\u30B9\u3092\u5927\u304D\u304F\u5916\u308C\u308B\u3068\u53C2\u8003\u8A18\u9332\u306B\u306A\u308A\u307E\u3059\u3002</p>",t.append($e("\u9589\u3058\u308B","main",()=>this.close()))}tour(t=0){let{db:e,visit:i,pl:n,S:r}=this.a,a=vn(e.data,t),o=e.data.paint===t,l=this.open("YUKIKIRI    /    "+a.tag,"\u4E09\u5C71\u30C4\u30A2\u30FC"),c=document.createElement("div");c.className="seg tabs",Ci.forEach((A,h)=>{let d=$e(A.title,"",()=>this.tour(h));d.ariaPressed=h===t,c.append(d)}),l.append(c),l.insertAdjacentHTML("beforeend",'<div class="tourTitle"><h3>'+a.title+"</h3><b>"+a.cleared+" / 3\u3000"+a.goal+"</b></div>");for(let A of a.stages){let h=$e('<img src="cards/'+A.m+'.webp" alt=""><span><small>'+A.mountain+"</small><b>"+A.course+"</b><small>"+A.title+"</small></span><strong>"+A.label+"<small>"+Ze(A.mode,A.value)+'</small></strong><i class="ic">'+su("arrow")+"</i>","cupStage"+(A.passed?" pass":""),()=>{this.close(),i(A)});l.append(h)}l.insertAdjacentHTML("beforeend",'<div class="trophy"><i style="--base:'+a.color+";--strip:"+a.stripe+'"></i><span>\u9650\u5B9A\u30AB\u30E9\u30FC\u300C'+a.paint+"\u300D<small>"+(a.complete?"\u7372\u5F97\u6E08\u307F\u3002\u3069\u306E\u677F\u306B\u3082\u4F7F\u3048\u307E\u3059\u3002":"3\u6226\u3059\u3079\u3066\u3067\u76EE\u6A19\u306E\u30E1\u30C0\u30EB\u3092\u7372\u5F97\u3057\u3088\u3046\u3002")+"</small></span></div>"),l.append($e(a.complete?o?"\u6A19\u6E96\u30AB\u30E9\u30FC\u306B\u623B\u3059":a.paint+" \u3092\u88C5\u5099":"\u7B2C "+(a.next?.index+1)+" \u6226\u3092\u9078\u3076","main",()=>{if(!a.complete){this.close(),i(a.next);return}e.wear(o?-1:t)&&(n.gear.equip(e.kit),r.ui("ok"),this.tour(t))}))}goals(){let{db:t,G:e}=this.a,i=t.summary(),n=e.route,r=t.record(n),a=this.open("CAREER    /    "+i.missions+" / 36",n.name);a.innerHTML="<p>\u30EC\u30FC\u30B9\u304B\u30A8\u30A2\u3067\u5B8C\u8D70\u3057\u3001\u521D\u3081\u3066\u9054\u6210\u3057\u305F\u30DF\u30C3\u30B7\u30E7\u30F3\u306E\u5831\u916C\u3092\u53D7\u3051\u53D6\u308D\u3046\u3002\u81EA\u7531\u6ED1\u8D70\u3067\u306F\u7D76\u666F\u3092\u63A2\u305B\u307E\u3059\u3002</p>"+Gn(n).map(({label:o,reward:l},c)=>'<div class="entry"><b>'+o+'</b><span class="credit">'+(r.goals[c]?"\u9054\u6210\u6E08":"+ "+Ns(l))+"</span></div>").join("")+"<h3>\u30E1\u30C0\u30EB\u306E\u76EE\u6A19</h3>"+["race","air"].map(o=>'<div class="entry"><span>'+Hi[o].title+"</span><b>"+n.limits[o].map((l,c)=>xi[c+1]+" "+Ze(o,l)).join("\u3000")+"</b></div>").join("")+"<p>\u7D76\u666F "+i.spots+"/12\u3000\u3000\u91D1\u30E1\u30C0\u30EB "+i.gold+"/24\u3000\u3000\u6240\u6301 "+Ns(t.data.coins)+"</p>",a.append($e("\u7528\u5177\u5E97\u3092\u898B\u308B","main",()=>this.shop()))}shop(t=this.a.db.ski.id){let{db:e,G:i}=this.a,n=this.open("SKI WORKSHOP   /   "+Ns(e.data.coins),"\u7528\u5177\u5E97"),r=document.createElement("div");r.className="rack",n.append(r);for(let h of An){let d=Ci[e.data.paint]||h,u=[0,25].map(I=>'<g transform="translate('+I+',1)"><path d="M0 158Q4 82 0 15Q0 0 9 0Q18 0 18 15Q14 82 18 158Q9 162 0 158" fill="'+d.color+'" stroke="#ffffff99"/><path d="M1 18 9 11 17 18V31L9 25 1 31Z M2 118H16V149H2Z" fill="'+d.stripe+'"/><path stroke-width="10" stroke="#0d1725" d="M9 60V76M9 86v17"/><path stroke-width="6" stroke="#8394a8" d="M9 63v7M9 91v8"/></g>').join(""),f=h===e.ski?"\u88C5\u5099\u4E2D":e.data.owned.includes(h.id)?"\u6240\u6301":Ns(h.cost);r.append($e('<svg viewBox="-5 0 57 165"><g transform="translate(7,0) skewX(-4)">'+u+"</g></svg>"+h.name+"<small>"+f+"</small>","pair"+(t===h.id?" selected":""),()=>this.shop(h.id)))}let a=An.find(h=>h.id===t),o=e.data.coins>=a.cost,l=e.data.owned.includes(t);n.insertAdjacentHTML("beforeend","<h3>"+a.name+'\u3000<span class="micro">'+a.en+"</span></h3><p>"+a.tip+'</p><div class="attrs">'+a.stats.map((h,d)=>'<div class="attr"><b>'+["\u901F\u3055","\u65CB\u56DE","\u30B8\u30E3\u30F3\u30D7","\u6D6E\u529B"][d]+"</b>"+'<i class="on"></i>'.repeat(h)+"<i></i>".repeat(5-h)+"</div>").join("")+"</div>"),Ci[e.data.paint]&&n.insertAdjacentHTML("beforeend","<p>\u88C5\u5099\u4E2D\u306E\u30AB\u30E9\u30FC\u3000"+Ci[e.data.paint].paint+"\u3000\uFF0F\u3000\u4E09\u5C71\u30C4\u30A2\u30FC\u3067\u5909\u66F4\u3067\u304D\u307E\u3059</p>");let c=a===e.ski?"\u88C5\u5099\u4E2D":l?"\u88C5\u5099\u3059\u308B":o?Ns(a.cost)+" \u3067\u8CFC\u5165\u3057\u3066\u88C5\u5099":"\u3042\u3068 "+Ns(a.cost-e.data.coins),A=$e(c,"main",()=>{e.equip(t)&&(this.a.pl.gear.equip(e.kit),this.refresh(),this.a.S.ui("ok"),this.shop(t))});A.disabled=!o&&!l||a===e.ski,n.append(A),l||n.append($e(a.name+" \u3092\u8A66\u4E57\u3000\uFF0F\u3000\u8A18\u9332\u30FB\u5831\u916C\u306A\u3057","sub",()=>{this.close(),this.a.opt.flatSetup?this.a.go(!1,a):this.height(!0,a)})),e.warning&&n.insertAdjacentHTML("beforeend","<p>"+e.warning+"</p>")}result(){let{G:t,db:e,opt:i}=this.a,n=t.res;if(Mt("#endCourse").textContent=t.route.name+"    /    "+Hi[t.mode].en,Mt("#res h2").textContent=n.head,Mt("#value").textContent=n.main,Mt("#medal").textContent=n.medal?xi[n.medal]+"\u30E1\u30C0\u30EB":"",n.medal){let a=document.createElement("canvas");a.width=a.height=132,a.ariaHidden="true",Bo(a.getContext("2d"),n.medal,66,66,120),Mt("#medal").prepend(a),Mt("#medal").style.color=["","#fac199","#d5e8f9","#ffdb94"][n.medal]}Mt("#res dl").innerHTML=n.stats.map(([a,o])=>"<div><dt>"+a+"</dt><dd>"+o+"</dd></div>").join(""),Mt("#earned").textContent=n.earned?"\uFF0B "+Ns(n.earned)+"\u3000\u30DF\u30C3\u30B7\u30E7\u30F3\u9054\u6210 "+n.cleared.length+" \u4EF6":t.run.scenic?"\u25C7 "+t.route.spot:"",Mt("#next").textContent=e.warning||n.next,Mt("#nextCup").hidden=!n.passport,n.passport&&(Mt("#nextCup").textContent=n.passport.title+"\u3000"+(n.unlocked?"\u9650\u5B9A\u30AB\u30E9\u30FC\u300C"+n.passport.paint+"\u300D\u3092\u7372\u5F97\uFF01":n.passport.cleared+" / 3\u3000\u30C4\u30A2\u30FC\u3092\u898B\u308B"));let r=t.results;Mt("#perf").textContent=i.fps&&r.frames?r.avg+" FPS\u3000p95 "+r.p95+" ms\u3000"+r.resolution:""}details(){let{G:t,opt:e}=this.a,i=this.open("RUN ANALYSIS","\u6ED1\u8D70\u306E\u8A73\u7D30"),n=Hc(t,e.fps);i.innerHTML="<p>\u6A21\u578B\u306E\u7DDA\u306F\u81EA\u5206\u306E\u6ED1\u8D70\u8DE1\u3002\u7279\u306B\u304D\u308C\u3044\u306A\u30BF\u30FC\u30F3\u306F\u7DD1\u306E\u70B9\u3067\u793A\u3057\u3066\u3044\u307E\u3059\u3002</p>"+n.map(({title:r,rows:a},o)=>(o?"<h3>"+r+"</h3>":"")+a.map(([l,c])=>'<div class="entry">'+l+"<b>"+c+"</b></div>").join("")).join(""),i.append($e("\u9589\u3058\u308B","main",()=>this.close()))}onStart(){let{G:t,opt:e}=this.a;Mt("#tricks").hidden=t.mode!=="air",Mt("#loc").textContent=t.route.name;for(let i of["#stat","#pointers","#gauge"])Mt(i).hidden=!e.hud||t.quiet;this.hudNext=0}hud(t,e){if((this.hudNext-=e)>0)return;this.hudNext=.055;let{G:i,opt:n,phone:r}=this.a,a=i.run;if(i.state!=="ride"||!a)return;for(let l of["#stat","#pointers","#gauge"])Mt(l).hidden=!n.hud||i.quiet;Mt("#spd").textContent=Math.round(t.speed*3.6),Mt("#flow").style.transform="scaleX("+t.flow+")",Mt("#flowLabel").textContent="\u6D41\u308C   "+Math.round(t.flow*100)+"%",Mt("#progress i").style.transform="scaleX("+Ce(a.pos.d/a.route.length,0,1)+")",Mt("#tm").textContent=i.mode==="race"?Cn(a.total):i.mode==="air"?Ze("air",a.score):"",Mt("#alt").textContent=i.mode==="race"?"\u65D7\u9580 "+a.passed+" / "+a.route.gates.length+"   +"+a.penalty+" \u79D2":i.mode==="air"?"\xD7 "+a.mult.toFixed(2)+"   \u7740\u5730 "+a.landed+" \u56DE":"\u6A19\u9AD8 "+Math.round(t.y-this.a.W.altShift(t.x,t.z))+" m",Mt("#compass").style.transform="rotate("+a.dir+"rad)",Mt("#distance").textContent=Math.round(a.remaining)+" m";let o=i.fin?"":a.off||i.stuck>3?r?"\u4E00\u6642\u505C\u6B62\u304B\u3089\u30B3\u30FC\u30B9\u306B\u623B\u308C\u307E\u3059":"R \u3067\u30B3\u30FC\u30B9\u306B\u623B\u308B":a.coach||"";(!n.hud||i.quiet)&&(o=""),Mt("#hint").textContent=o,Mt("#hint").classList.toggle("on",!!o)}};fi();ls();var SE=(s=0,t=0,e=0)=>new P(s,t,e),ME="#0d1524",da="#ff6438",In="#f3f6fb",ti="#9fb0c8",mp='"Zen Kaku Gothic New","Noto Sans JP","Noto Sans CJK JP",sans-serif',wE='"Yuji Syuku","Noto Serif CJK JP",serif',bE='"Barlow Condensed","Zen Kaku Gothic New",sans-serif',Nn={JP:mp,TI:wE,NU:bE},gr=class{constructor(t,e=1080,i=680,n=1.35){this.w=e,this.h=i,this.m=n;let r=this.cv=document.createElement("canvas");r.width=e,r.height=i,this.x=r.getContext("2d");let a=this.t=new ts(r);a.colorSpace=je,a.generateMipmaps=!0,a.minFilter=si,a.anisotropy=8;let o=n*i/e,l=new ns(n,o,24,1),c=l.attributes.position,A=2.4;for(let h=0;h<c.count;h++){let d=c.getX(h)/A;c.setX(h,Math.sin(d)*A),c.setZ(h,A-Math.cos(d)*A)}this.R=A,this.mh=o,this.o=new kt(l,new Xt({glslVersion:le,uniforms:{t:{value:a},a:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform float a;void main(){vec4 c=texture(t,u);o=vec4(c.rgb,c.a*a);}"})),this.o.renderOrder=90,this.o.frustumCulled=!1,this.o.visible=!1,this.b=[],this.hov=-1,this.al=0,this.want=0}show(t){this.hov=-1,this.b=[],this.fn=t,this.want=1,this.o.visible=!0,this.dirty=!0}hide(){this.want=0}step(t){if(this.al+=(this.want-this.al)*Math.min(1,t*9),this.o.material.uniforms.a.value=this.al,this.al<.02&&!this.want&&(this.o.visible=!1),this.dirty&&this.o.visible){this.dirty=!1,this.b=[];let e=this.x;e.clearRect(0,0,this.w,this.h),this.fn?.(this,e),this.t.needsUpdate=!0}}hit(t,e){if(!this.o.visible||!this.want)return null;let i=this.o.matrixWorld.clone().invert(),n=t.clone().applyMatrix4(i),r=e.clone().transformDirection(i),a=this.R,o=r.x*r.x+r.z*r.z,l=n.x*r.x+(n.z-a)*r.z,c=n.x*n.x+(n.z-a)*(n.z-a)-a*a,A=l*l-o*c;if(A<0||o<1e-6)return null;let h=(-l+Math.sqrt(A))/o;if(h<0)return null;let d=n.addScaledVector(r,h);if(d.z>a)return null;let u=Math.atan2(d.x,a-d.z)*a/this.m+.5,f=.5-d.y/this.mh;return u<-.02||u>1.02||f<-.02||f>1.02?null:{x:u*this.w,y:f*this.h,t:h}}point(t){let e=-1;return t&&this.b.forEach((i,n)=>{t.x>=i.x-8&&t.x<=i.x+i.w+8&&t.y>=i.y-8&&t.y<=i.y+i.h+8&&(e=n)}),e!==this.hov?(this.hov=e,this.dirty=!0,e>=0):!1}click(){let t=this.b[this.hov];return t?(t.fn(),this.dirty=!0,!0):!1}rr(t,e,i,n,r=8){let a=this.x;a.beginPath(),a.roundRect(t,e,i,n,r)}back(t=.93){let e=this.x;e.save(),this.rr(1,1,this.w-2,this.h-2,22),e.globalAlpha=t;let i=e.createLinearGradient(0,0,this.w*.84,this.h*.97);if(i.addColorStop(0,"#112a3b"),i.addColorStop(.52,"#0c192b"),i.addColorStop(1,"#0b1524"),e.fillStyle=i,e.fill(),e.clip(),this.h>500){e.translate(this.w*.89,-45),e.rotate(-.43);for(let n=1;n<=23;n++){e.beginPath();for(let r=0;r<=96;r++){let a=r/96*Math.PI*2,o=n*17*(1+.087*Math.sin(a*5+.08*n)+.064*Math.sin(a*3+.32*n)+.019*Math.sin(a*11));e.lineTo(Math.cos(a)*o*1.61,Math.sin(a)*o*.63)}e.closePath(),e.strokeStyle=n%5?"#72d9f00f":"#72d9f01c",e.lineWidth=n%5?1.25:2.3,e.stroke()}}e.restore(),this.rr(2,2,this.w-4,this.h-4,21),e.strokeStyle="#96c5e055",e.lineWidth=2,e.stroke()}text(t,e,i,n,{c:r=In,f:a=mp,w:o=500,al:l="left",sp:c=0}={}){let A=this.x;A.font=`${o} ${n}px ${a}`,A.fillStyle=r,A.textAlign=l,A.textBaseline="alphabetic","letterSpacing"in A&&(A.letterSpacing=c+"px"),A.fillText(t,e,i),"letterSpacing"in A&&(A.letterSpacing="0px")}btn(t,e,i,n,r,a,{main:o=!1,on:l=!1,s:c=30}={}){let A=this.b.length,h=this.hov===A,d=this.x;if(this.b.push({x:e,y:i,w:n,h:r,fn:a}),this.rr(e,i,n,r,12),o){let u=d.createLinearGradient(e,i,e+n,i+r);u.addColorStop(0,h?"#ffa46b":"#ff8150"),u.addColorStop(1,h?"#ff7d57":"#ff5836"),d.fillStyle=u}else d.fillStyle=l?"#e2f6ff":h?"#22536a":"#1a2e45";if(d.fill(),d.lineWidth=h?5:1.7,d.strokeStyle=h?"#8efbef":l?"#f0fbff":"#6786a645",d.stroke(),h&&!o&&!l&&(d.fillStyle="#89f7ed",d.fillRect(e+2,i+r*.21,5,r*.58)),t){let u=Math.min(c,(n-20)/(Math.max(1,t.length)*.98));this.text(t,e+n/2,i+r/2+u*.36,u,{al:"center",w:700,c:o?"#260d05":l?ME:In})}}},Kc=class{constructor(t,e=.92){this.W=t,this.size=e;let[i,n,r,a]=t.m.near,o=t.m.dio||[i+120,n+120,r-240,a-240];this.b=o;let l=this.nx=Math.round(238*o[2]/Math.max(o[2],o[3])),c=this.nz=Math.round(238*o[3]/Math.max(o[2],o[3])),A=this.k=e/Math.max(o[2],o[3]*.92),h=[],d=[],u=[],f=1e9,I=-1e9;for(let m=0;m<=c;m++)for(let E=0;E<=l;E++){let B=o[0]+o[2]*E/l,S=o[1]+o[3]*m/c,b=t.height(B,S);f=Math.min(f,b),I=Math.max(I,b),h.push((B-o[0]-o[2]/2)*A,b,(S-o[1]-o[3]/2)*A)}this.lo=f;let p=this.ex=1.25;for(let m=1;m<h.length;m+=3)h[m]=(h[m]-f)*A*p+.012;this.heights=Float32Array.from({length:(l+1)*(c+1)},(m,E)=>h[E*3+1]);let g=t.maskPix;for(let m=0;m<=c;m++)for(let E=0;E<=l;E++){let B=o[0]+o[2]*E/l,S=o[1]+o[3]*m/c,Q=(.5-(g?g.d[2*(Math.min(g.h-1,(S-n)/g.s|0)*g.w+Math.min(g.w-1,(B-i)/g.s|0))+1]/255:.5))*60,T=t.m.rock?Math.max(0,Math.min(1,(Math.hypot(t.height(B+14,S)-t.height(B-14,S),t.height(B,S+14)-t.height(B,S-14))/28-.78)*3.2)):t.m.bare?0:Math.max(0,Math.min(1,(Q-2)/10)),R=Math.sin(E*127.1+m*311.7)*43758.5453;d.push(T,R-Math.floor(R),0)}let C=l+1;for(let m=0;m<c;m++)for(let E=0;E<l;E++){let B=m*C+E;u.push(B,B+C,B+1,B+1,B+C,B+C+1)}let v=[];for(let m=0;m<=l;m++)v.push(m);for(let m=1;m<=c;m++)v.push(m*C+l);for(let m=l-1;m>=0;m--)v.push(c*C+m);for(let m=c-1;m>0;m--)v.push(m*C);let x=h.length/3;for(let m of v)h.push(h[3*m],h[3*m+1],h[3*m+2]),d.push(0,0,1),h.push(h[3*m],-.018,h[3*m+2]),d.push(0,0,1);for(let m=0;m<v.length;m++){let E=x+2*m,B=x+2*((m+1)%v.length);u.push(E,B,E+1,B,B+1,E+1)}let _=new Ee;_.setAttribute("position",new ee(h,3)),_.setAttribute("aC",new ee(d,3)),_.setIndex(u),_.computeVertexNormals(),this.g=new Ue,this.o=new kt(_,new Xt({glslVersion:le,uniforms:{...t.sh.u,range:{value:Math.max(.025,(I-f)*A*p)},pitch:{value:48*A*p}},side:be,vertexShader:zt+"in vec3 aC;out vec3 n,c,v;out float h;void main(){n=mat3(modelMatrix)*normal;c=aC;h=position.y;vec3 r=(modelMatrix*vec4(position,1.)).xyz;v=cameraPosition-r;gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+`in vec3 n,c,v;
      in float h;uniform float range,pitch;out vec4 o;
      void main(){
        vec3 N=normalize(n),V=normalize(v),L=normalize(vec3(uSun.x,max(uSun.y,.66),uSun.z));
        float lit=max(dot(N,L),0.);
        float altitude=clamp((h-.012)/range,0.,1.);
        vec3 base=mix(vec3(.22,.46,.57),vec3(.90,.96,1.),smoothstep(.07,.90,altitude));
        base=mix(base,vec3(.10,.28,.33)*(.89+c.y*.23),.43*c.x);
        float t=(h-.012)/max(pitch,.0003);
        float dd=max(fwidth(t),.002),q=abs(fract(t+.5)-.5);
        float contour=(1.-smoothstep(dd*.26,dd*.99+.008,q))*(1.-smoothstep(.22,.56,dd));
        vec3 col=base*(.71+.29*lit)*(.93+.07*N.y);
        col*=1.-.22*contour;
        col+=vec3(.11,.088,.06)*pow(lit,5.);
        if(c.z>.5){
          col=mix(vec3(.048,.092,.145),vec3(.19,.33,.43),smoothstep(-.025,.22,h));
          col+=.020*contour;
          if(h<-.010)col=vec3(.045,.072,.105);
          if(h>-.009&&h<-.006)col=vec3(.36,.84,.83);
        }
        o=vec4(col,1.);
      }`})),this.o.frustumCulled=!1,this.o.renderOrder=80,this.g.add(this.o),this.lines=[],this.mark=null;let y=new kt(new is(o[2]*A+.009,.014,o[3]*A+.009),new qi({color:new qt(.045,.083,.125)}));y.position.y=-.022,this.g.add(y),this.lines.push(y)}P(t,e,i,n=.004){let{b:r,k:a,nx:o,nz:l,heights:c}=this,A=Math.max(0,Math.min(o-1e-4,(t-r[0])/r[2]*o)),h=Math.max(0,Math.min(l-1e-4,(i-r[1])/r[3]*l)),d=Math.floor(A),u=Math.floor(h),f=A-d,I=h-u,p=d+u*(o+1),g=f+I<=1?c[p]*(1-f-I)+c[p+1]*f+c[p+o+1]*I:c[p+o+2]*(f+I-1)+c[p+1]*(1-I)+c[p+o+1]*(1-f);return SE((t-r[0]-r[2]/2)*a,Math.max(g,(e-this.lo)*a*this.ex+.012)+n,(i-r[1]-r[3]/2)*a)}line(t,e,i=.0035,n=1){if(t.length<2)return null;let r=new Vr(t),a=Math.max(2,Math.min(860,t.length*2)),o=new uo(r,a,i,6),l=new kt(o,new Xt({glslVersion:le,uniforms:{c:{value:new qt(e).convertLinearToSRGB()},p:{value:1},g:{value:n}},transparent:!0,vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp float;in vec2 u;out vec4 o;uniform vec3 c;uniform float p,g;
      void main(){
        float f=1.-smoothstep(p-.006,p+.001,u.x);
        float lead=(1.-smoothstep(.0,.019,abs(p-u.x)))*step(p,.996);
        vec3 col=mix(vec3(.04,.13,.22),c,f);
        o=vec4(mix(col,vec3(1.,.95,.64),lead),g);
      }`}));return l.frustumCulled=!1,l.renderOrder=81,this.g.add(l),this.lines.push(l),l}flag(t,e){let i=new is(1,1,1),n=new jn(i,new qi({color:16777215}),14),r=new ge,a=new qt,o=0,l=(c,A,h,d,u,f,I)=>{r.makeScale(d,u,f),r.setPosition(c,A,h),n.setMatrixAt(o,r),n.setColorAt(o++,a.set(I).convertLinearToSRGB())};l(0,.023,0,.003,.06,.003,"#102038"),l(0,0,0,.017,.007,.017,"#f3fcff"),l(0,.004,0,.011,.007,.011,e?"#ff6944":"#027278");for(let c=0;c<4;c++)for(let A=0;A<2;A++)l(.0055+.008*c,.039+A*.009,Math.sin(c*1.12)*.003,.0083,.0091,.0035,e?(c+A)%2?"#fafafa":"#102038":"#ff542f");n.count=o,n.position.copy(t),this.g.add(n),this.lines.push(n)}clear(){for(let t of this.lines)this.g.remove(t),t.isInstancedMesh&&t.dispose(),t.geometry.dispose(),t.material.dispose();this.lines=[],this.o.geometry.dispose(),this.o.material.dispose()}},Yc=class{constructor(){this.g=new Ue,this.r=[0,1].map(()=>{let t=new $a(.0012,.0026,1,6,1,!0);t.translate(0,.5,0),t.rotateX(-Math.PI/2);let e=new kt(t,new qi({color:16777215,transparent:!0,opacity:.75,depthTest:!1}));e.renderOrder=95,e.visible=!1;let i=new kt(new ja(.009,20),new qi({color:16737336,depthTest:!1,transparent:!0}));return i.renderOrder=96,i.visible=!1,this.g.add(e,i),{o:e,d:i}})}};cn();var We="#7be7de",fa="#ffce78";function Zi(s,t,e,i,n,r){let a=s.x;a.fillStyle=r,a.fillRect(t,e,i,n)}function Qi(s,t,e,i=""){s.back(.965),Zi(s,52,43,6,68,da),s.text(e,79,61,24,{c:We,w:600,f:Nn.NU,sp:3}),s.text(t,76,114,45,{w:700}),s.text(i,1022,94,32,{c:In,al:"right",w:700})}function Ip(s,t,e,i,n,r){let a=s.x,o=t.start,l=t.finish,c=l.x-o.x,A=l.z-o.z,h=Math.max(.01,Math.hypot(c,A)),d=t.path.map(([p,g])=>[((p-o.x)*c+(g-o.z)*A)/h,((g-o.z)*c-(p-o.x)*A)/h]),u=Math.max(...d.map(p=>p[1])),f=Math.min(...d.map(p=>p[1])),I=d.map(([p,g])=>[e+n*p/h,i+r*(.69*(g-f)/Math.max(.01,u-f)+.31*p/h)]);a.save(),a.strokeStyle="#b7eaff32",a.lineWidth=1,a.beginPath();for(let p=0;p<=4;p++)a.moveTo(e+p*n/4,i-3),a.lineTo(e+p*n/4,i+r+3);for(let p=0;p<=2;p++)a.moveTo(e-2,i+p*r/2),a.lineTo(e+n+2,i+p*r/2);a.stroke(),a.beginPath(),a.lineJoin="round";for(let p of I)a.lineTo(...p);a.strokeStyle=We,a.lineWidth=4.2,a.stroke();for(let[p,g]of[[I[0],In],[I.at(-1),da]])a.beginPath(),a.arc(...p,6.5,0,Math.PI*2),a.fillStyle=g,a.fill();a.restore()}function TE(s,t,e,i,n,r){if(!t?.naturalWidth)return;let a=s.x;a.save(),s.rr(e,i,n,r,9),a.clip(),a.drawImage(t,e,i,n,r),a.restore()}var ru=(s,t,e)=>{let i=s.record(t),n=i[e];return e==="free"?i.spot?"\u25C7 "+t.spot:"\u672A\u767A\u898B\u306E\u7D76\u666F":n?xi[n.medal]+"  "+Ze(e,n.value):"\u8A18\u9332\u306A\u3057"},Wc=class{constructor(t){this.a=t,this.tab=0,this.card={};for(let e of Vi){let i=new Image;i.onload=()=>{this.card[e.id]=i,t.panel&&(t.panel.dirty=!0)},i.src="cards/"+e.id+".webp"}}screen(t,e,i=0){let n=this.a,r=n.panel;this.key=t,r.show(e),n.place(r.o,i?1.96:1.79,.055,i)}step(t){let{G:e,I:i,opt:n,pl:r}=this.a;if(this.key==="height"&&i.measurement&&(this.cm=n.height||i.measurement,this.measured=i.measurement,i.measurement=null,this.a.panel.dirty=!0),e.state!=="ride"||!e.run){this.display&&(this.display.o.visible=!1);return}let a=e.run;(!this.display||this.owner!==r)&&(this.owner=r,this.display=new gr(null,920,118,1.12),r.dolly.add(this.display.o),this.display.o.renderOrder=74,this.stamp="");let o=this.display,l=a.coach||"";if(e.fin?l="":a.off&&!a.training?l="\u30B3\u30FC\u30B9\u5916\u3000\u53F3 B \u3067\u5FA9\u5E30":e.stuck>3&&!a.training&&(l="\u53F3 B \u3067\u30B3\u30FC\u30B9\u306B\u623B\u308B"),(!n.hud||e.quiet)&&!a.training&&!(e.startWait>0&&e.autoCenter)&&(l=""),l){let c=i.yaw0;o.o.position.set(i.neu.x-1.75*Math.sin(c),i.H-.54,i.neu.z-1.75*Math.cos(c)),o.o.rotation.set(-.26,c,0,"YXZ"),(this.stamp!==l||!o.want)&&(this.stamp=l,o.show(A=>{A.back(.79),A.x.font="700 35px "+Nn.JP;let h=35*Math.min(1,866/A.x.measureText(l).width);A.text(l,460,72,h,{al:"center",w:700,c:a.off?fa:In})})),o.o.visible=!0}else o.hide();o.step(t)}home(){let{G:t,opt:e,db:i}=this.a;if(!e.vrSetup){this.height(!0);return}let n=t.route;this.screen("home",r=>{Qi(r,t.m.name,"Y U K I K I R I    /    SUMMIT    /    "+i.data.coins+" CR"),r.btn("\u5C71\u3092\u9078\u3076",765,54,248,68,()=>this.mountains(),{s:29}),Object.entries(Hi).forEach(([o,l],c)=>r.btn(l.title,52+c*329,150,315,75,()=>{t.mode!==o&&this.a.prepare(n.id,o),this.home()},{on:o===t.mode,s:32})),Ip(r,n,72,268,144,61),r.text(n.name,253,294,41,{w:700}),r.text(n.tag+"    "+ru(i,n,t.mode),254,342,26,{c:We}),r.btn("\u30B3\u30FC\u30B9\u9078\u629E",744,264,268,79,()=>this.routes());let a=t.quiet?"\u666F\u8272\u3060\u3051\u3000\u6A19\u8B58\u3068\u5148\u5C0E\u306F\u30AA\u30D5\u3002\u5DE6 Y \u3067\u3044\u3064\u3067\u3082\u4F11\u61A9\u3067\u304D\u307E\u3059\u3002":t.mode==="free"?"\u53F3\u306F\u30AA\u30EC\u30F3\u30B8\u306E\u76EE\u5370\u3002\u5DE6\u53F3\u306E\u30BF\u30FC\u30F3\u3067\u300C\u6D41\u308C\u300D\u304C\u80B2\u3064\u3002":t.mode==="race"?"\u65D7\u9580\u3092\u9003\u3059\u3068 +4 \u79D2\u3002\u53F3 B \u306E\u30B3\u30FC\u30B9\u5FA9\u5E30\u306F +6 \u79D2\u3002":"A / X \u3067\u8DF3\u3076\u3002\u7A7A\u4E2D\u3067\u5DE6\u53F3\u3069\u3061\u3089\u304B\u3092\u63E1\u308A\u3001\u7740\u5730\u524D\u306B\u96E2\u3059\u3002";r.text(a,55,403,28,{c:ti}),r.btn("\u7528\u5177\u5E97\u3000"+i.ski.name,52,444,229,73,()=>this.shop(),{s:26}),r.btn("\u30DF\u30C3\u30B7\u30E7\u30F3",296,444,229,73,()=>this.goals(),{s:26}),r.btn("\u64CD\u4F5C\u30AC\u30A4\u30C9",540,444,229,73,()=>this.help(),{s:26}),r.btn("\u4E09\u5C71\u30C4\u30A2\u30FC",784,444,228,73,()=>this.tour(),{s:26}),r.btn("\u6ED1\u308A\u51FA\u3059",52,548,554,88,()=>this.launch(),{main:!0,s:38}),r.btn("\u8A2D\u5B9A",620,548,184,88,()=>this.settings(),{s:30}),r.btn("\u8EAB\u9577",818,548,194,88,()=>this.height(),{s:30})})}launch(t=null){let{I:e,opt:i,go:n}=this.a;if(i.control==="blades")return this.calibration(t);e.release(),n(!1,t)}height(t=!1){let{opt:e,I:i}=this.a;this.cm=e.height||170,this.measured=null,t&&!e.seated&&i.measure(),this.screen("height",n=>{let r=i.recording>0,a=!e.seated&&this.measured&&Math.abs(this.cm-this.measured)>=8;Qi(n,t?"\u6ED1\u308B\u524D\u306B\u3001\u8EAB\u9577\u3092\u5408\u308F\u305B\u3088\u3046":"\u59FF\u52E2\u3068\u8996\u70B9","FIT   /   01"),n.text(r?"\u59FF\u52E2\u3092\u6574\u3048\u3001\u6B63\u9762\u3092\u5411\u3044\u3066\u304F\u3060\u3055\u3044\u3002\u8A08\u6E2C\u4E2D\u2026":e.seated?"\u5EA7\u3063\u305F\u307E\u307E\u3001\u7ACB\u3063\u305F\u3068\u304D\u306E\u8EAB\u9577\u3092\u5165\u529B\u3057\u3066\u304F\u3060\u3055\u3044\u3002":this.measured?"\u76EE\u306E\u9AD8\u3055\u304B\u3089\u306E\u63A8\u5B9A\u3000"+this.measured+" cm":"\u307E\u3063\u3059\u3050\u7ACB\u3061\u3001\u6B63\u9762\u3092\u898B\u3066\u300C\u8A08\u6E2C\u300D\u3092\u62BC\u3057\u307E\u3059\u3002",55,166,28,{c:We});let o=l=>{this.cm=Ce(this.cm+l,130,215)};for(let[l,c]of[[56,-5],[209,-1],[737,1],[884,5]])n.btn((c>0?"+":"")+c,l,203,137,83,()=>o(c),{s:35});n.text(this.cm+" cm",522,274,76,{al:"center",f:Nn.NU,w:600}),n.btn("\u7ACB\u3063\u3066",55,319,225,65,()=>{e.seated=!1,i.adjustSeat()},{on:!e.seated}),n.btn("\u5EA7\u3063\u3066",296,319,225,65,()=>{e.seated=!0,i.recording=0,i.adjustSeat()},{on:e.seated}),n.btn("\u6B63\u9762\u3068\u9AD8\u3055\u3092\u8A08\u6E2C",539,319,479,65,()=>{this.measured=null,i.measure()},{s:28}),n.text("\u9154\u3044\u5BFE\u7B56",57,455,30),["\u306A\u3057","\u5F31","\u5F37"].forEach((l,c)=>n.btn(l,304+c*242,410,228,66,()=>{e.comfort=c/2},{on:e.comfort===c/2})),n.text(a?"\u5E8A\u306E\u9AD8\u3055\u306B\u305A\u308C\u304C\u3042\u308A\u307E\u3059\u3002\u518D\u8A08\u6E2C\u3059\u308B\u304B\u5165\u529B\u5024\u3067\u88DC\u6B63\u3057\u307E\u3059\u3002":"\u5468\u56F2\u3092\u7A7A\u3051\u3001\u9055\u548C\u611F\u304C\u3042\u308C\u3070\u5DE6 Y \u3067\u4F11\u61A9\u3057\u3066\u304F\u3060\u3055\u3044\u3002",55,526,26,{c:a?fa:ti}),n.btn("\u3053\u306E\u8EAB\u9577\u3067\u6C7A\u5B9A",55,555,964,82,()=>{i.recording>0||(e.height=this.cm,e.vrSetup=!0,e.correctFloor=!!a,i.calibrate(this.measured?i.H:i.head.y),this.a.setOpt(),this.a.pl.pose(0,!1),t?this.help():this.back())},{main:!0,s:34})})}trained(t){let{G:e,opt:i,go:n}=this.a;this.screen("trained",r=>{Qi(r,"\u7DF4\u7FD2\u306E\u7D50\u679C","BLADE CONTROL\u3000/\u300030 SEC"),r.text(t+" / 3",60,263,102,{c:We,f:Nn.NU,w:600}),r.text(t===3?"\u57FA\u672C\u64CD\u4F5C\u3092\u30DE\u30B9\u30BF\u30FC":"\u5DE6\u53F3\u306E\u677F\u306E\u50BE\u304D\u3092\u305D\u308D\u3048\u3088\u3046",340,239,39,{w:700}),r.text("\u3072\u306D\u3063\u305F\u307E\u307E\u5C11\u3057\u4FDD\u3061\u3001\u6210\u529F\u3057\u305F\u3089\u4E21\u624B\u3092\u6B63\u9762\u306B\u623B\u3057\u307E\u3059\u3002",61,359,30),r.text("\u57FA\u6E96\u304C\u305A\u308C\u305F\u3089\u3001\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u62BC\u3057\u8FBC\u3093\u3067\u8ABF\u6574\u3067\u304D\u307E\u3059\u3002",61,430,29,{c:ti}),r.btn("\u5C71\u9802\u3078",55,546,211,86,()=>this.home()),r.btn("\u3082\u3046\u4E00\u5EA6",280,546,302,86,()=>n(!0),{main:t<3}),r.btn("\u672C\u756A\u3078",597,546,415,86,()=>{i.taught=!0,this.a.setOpt(),n()},{main:t===3})})}calibration(t=null){let{opt:e,I:i,go:n}=this.a;this.screen("calibration",r=>{Qi(r,"\u5DE6\u53F3\u306E\u624B\u3092\u30B9\u30AD\u30FC\u677F\u306B","BLADE CONTROL"),r.text("\u4E21\u624B\u3092\u697D\u306B\u69CB\u3048\u3001\u5DE6\u53F3\u306E\u677F\u3092\u307E\u3063\u3059\u3050\u306B\u5408\u308F\u305B\u307E\u3059\u3002",58,182,31),r.text("\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u62BC\u3057\u8FBC\u3080\u3068\u3001\u305D\u306E\u5411\u304D\u304C\u57FA\u6E96\u306B\u306A\u308A\u307E\u3059\u3002",58,232,30,{c:We}),[["\u5DE6\u53F3\u3078\u3072\u306D\u308B","\u30A8\u30C3\u30B8\u3092\u7ACB\u3066\u308B"],["\u5148\u3092\u5185\u5074\u3078\u5411\u3051\u308B","\u30CF\u306E\u5B57\u3067\u30D6\u30EC\u30FC\u30AD"],["\u4E21\u624B\u3092\u7D20\u65E9\u304F\u4E0A\u3052\u308B","\u30B8\u30E3\u30F3\u30D7"]].forEach(([a,o],l)=>{r.text(a,70,310+l*57,30),r.text(o,533,310+l*57,30,{c:ti})}),r.text("\u6ED1\u8D70\u4E2D\u3082\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u62BC\u3057\u3066\u5408\u308F\u305B\u76F4\u305B\u307E\u3059\u3002",58,501,26,{c:fa}),r.btn("\u623B\u308B",54,553,180,80,()=>this.home()),r.btn("30 \u79D2\u7DF4\u7FD2",250,553,354,80,()=>{n(!0)},{main:!e.taught}),r.btn(t?t.name+" \u3092\u8A66\u4E57":"\u672C\u756A\u3078",620,553,398,80,()=>{e.taught=!0,this.a.setOpt(),n(!1,t)},{main:!!e.taught})})}back(){let{G:t}=this.a;t.state==="pause"?this.pause():t.state==="finish"?this.result():this.home()}mountains(){let{G:t}=this.a;this.screen("mountains",e=>{Qi(e,"\u5C71\u3092\u9078\u3076","DESTINATIONS"),Vi.forEach((i,n)=>{let r=150+n*125;e.btn("",54,r,968,107,()=>{i.id===t.m.id?this.home():this.a.swap(i.id)}),TE(e,this.card[i.id],66,r+9,188,89),e.text(i.name,278,r+49,36,{w:700,c:i.id===t.m.id?We:In}),e.text(i.en,278,r+85,24,{c:ti,f:Nn.NU,w:600,sp:2}),e.text(i.fact2+"   /   "+i.fact,984,r+66,28,{al:"right"})}),e.btn("\u623B\u308B",54,553,268,79,()=>this.home())})}routes(){let{G:t,db:e}=this.a;this.a.showDio(!1),this.screen("routes",i=>{Qi(i,"\u30B3\u30FC\u30B9\u3092\u9078\u3076","TRAILS    /    "+t.m.en),t.routes.forEach((n,r)=>{let a=149+r*97;i.btn("",54,a,965,83,()=>{this.a.dioOff(),this.a.prepare(n.id),this.home()}),Ip(i,n,78,a+20,101,41),i.text(n.name,207,a+52,31,{c:n===t.route?We:In,w:700}),i.text(n.tag,484,a+52,25,{c:ti}),i.text(ru(e,n,t.mode),992,a+52,26,{al:"right"})}),i.btn("\u623B\u308B",55,555,245,74,()=>{this.a.dioOff(),this.home()}),i.text("\u30B9\u30C6\u30A3\u30C3\u30AF\u3067\u6A21\u578B\u3092\u56DE\u8EE2",997,602,28,{c:ti,al:"right"})},-.48)}settings(t=0){let{opt:e}=this.a;this.screen("settings",i=>{Qi(i,"\u8A2D\u5B9A","PREFERENCES"),pr.forEach(([n],r)=>i.btn(n,53+r*325,137,308,61,()=>this.settings(r),{on:t===r,s:27})),pr[t][1].forEach(([n,r,a],o)=>{let l=213+o*(t===1?56:64);i.text(r,56,l+39,27),a.forEach(([c,A],h)=>i.btn(A,387+h*214,l,201,t===1?49:53,()=>{e[n]=c,this.a.setOpt(),n==="control"&&this.a.I.centerHands()},{on:e[n]===c,s:25}))}),i.btn("\u6C7A\u5B9A",53,565,311,72,()=>this.back(),{main:!0}),i.btn("\u8EAB\u9577\u30FB\u59FF\u52E2",379,565,305,72,()=>this.height()),i.btn("\u64CD\u4F5C\u30AC\u30A4\u30C9",699,565,313,72,()=>this.help())})}help(){let{opt:t}=this.a;this.screen("help",e=>{Qi(e,"\u64CD\u4F5C\u30AC\u30A4\u30C9","CONTROLS   /   QUEST");let i=e.x;for(let r of[-1,1]){i.save(),i.translate(159+r*56,296),i.rotate(-r*.26),i.beginPath(),i.roundRect(-34,-25,68,190,32),i.fillStyle="#bccde1",i.fill(),i.beginPath(),i.ellipse(0,-26,55,75,0,0,6.283),i.fillStyle="#e7eff9",i.fill(),i.beginPath(),i.ellipse(0,-26,48,64,0,0,6.283),i.fillStyle="#233650",i.fill();for(let[a,o]of(r<0?["Y","X"]:["B","A"]).entries()){let l=-48+a*41;i.beginPath(),i.arc(-r*17,l,18,0,Math.PI*2),i.fillStyle=a?da:"#137f86",i.fill(),e.text(o,-r*17,l+8,23,{al:"center",w:700})}i.beginPath(),i.arc(21*r,-19,18,0,Math.PI*2),i.fillStyle="#8298b2",i.fill(),i.restore()}[[t.control==="blades"?"\u4E21\u624B\u3092\u3072\u306D\u308B":t.control==="steer"||t.seated?"\u30B9\u30C6\u30A3\u30C3\u30AF":"\u4F53\u3092\u50BE\u3051\u308B","\u66F2\u304C\u308B"],["\u30C8\u30EA\u30AC\u30FC","\u30D6\u30EC\u30FC\u30AD\uFF0F\u30E1\u30CB\u30E5\u30FC\u6C7A\u5B9A"],["A \u307E\u305F\u306F X","\u305F\u3081\u3066\u96E2\u3059\u3068\u30B8\u30E3\u30F3\u30D7"],["\u7A7A\u4E2D\u3067\u63E1\u308B","\u5DE6\u306F\u30AF\u30ED\u30B9\u3001\u53F3\u306F\u30C4\u30A4\u30B9\u30C8"],["\u53F3 B \uFF0F \u5DE6 Y","\u30B3\u30FC\u30B9\u306B\u623B\u308B \uFF0F \u4E00\u6642\u505C\u6B62"],[t.control==="blades"?"\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u62BC\u8FBC":"\u3057\u3083\u304C\u3080",t.control==="blades"?"\u624B\u306E\u57FA\u6E96\u3092\u5408\u308F\u305B\u308B":"\u52A0\u901F\u3002\u5EA7\u4F4D\u306F\u30B9\u30C6\u30A3\u30C3\u30AF\u4E0A"]].forEach(([r,a],o)=>{e.text(r,301,179+o*55,26,{c:We,w:700}),e.text(a,620,179+o*55,26)}),e.text("\u30BF\u30FC\u30F3\u3092\u3064\u306A\u3050\u3068\u300C\u6D41\u308C\u300D\u304C\u9AD8\u307E\u308A\u3001\u97F3\u3084\u624B\u306E\u632F\u52D5\u304C\u5909\u308F\u308A\u307E\u3059\u3002",54,520,26,{c:ti}),e.btn("\u308F\u304B\u3063\u305F",54,553,966,78,()=>this.back(),{main:!0})})}tour(t=this.a.G.state==="finish"&&this.a.G.res.passport?.index||0){let{db:e,visit:i,pl:n,G:r}=this.a,a=vn(e.data,t),o=e.data.paint===t;this.screen("tour",l=>{Qi(l,"\u4E09\u5C71\u30C4\u30A2\u30FC",a.tag,a.cleared+" / 3\u3000"+a.goal),Ci.forEach((c,A)=>l.btn(c.title,54+A*245,139,233,65,()=>this.tour(A),{on:A===t,s:29})),a.stages.forEach((c,A)=>{let h=219+86*A;l.btn("",54,h,968,75,()=>i(c)),l.text(String(A+1).padStart(2,"0"),78,h+50,32,{w:600,f:Nn.NU,c:c.passed?We:ti}),l.text(c.course,135,h+49,29,{w:700}),l.text(c.title,395,h+49,25,{c:ti}),l.text(Ze(c.mode,c.value),810,h+49,27,{al:"right"}),l.text(c.label,995,h+49,28,{c:c.passed?fa:ti,al:"right",w:700})}),Zi(l,57,497,109,26,a.color);for(let c=0;c<4;c++)Zi(l,61+26*c,497,8,26,a.stripe);l.text(a.complete?"\u9650\u5B9A\u30AB\u30E9\u30FC\u300C"+a.paint+"\u300D\u3092\u7372\u5F97\u3002\u3059\u3079\u3066\u306E\u677F\u306B\u4F7F\u3048\u307E\u3059\u3002":"\u5404\u30B3\u30FC\u30B9\u3092\u9078\u3093\u3067\u6311\u6226\u3002\u5168\u6226\u3067\u76EE\u6A19\u3092\u9054\u6210\u3059\u308B\u3068\u300C"+a.paint+"\u300D\u3092\u7372\u5F97\u3002",184,521,25,{c:a.complete?We:In}),l.btn("\u623B\u308B",54,553,302,79,()=>this.back()),l.btn(a.complete?o?"\u6A19\u6E96\u30AB\u30E9\u30FC\u306B\u623B\u3059":a.paint+" \u3092\u88C5\u5099":"\u7B2C "+(a.next?.index+1)+" \u6226\u3078",371,553,651,79,()=>{if(!a.complete){i(a.next);return}e.wear(o?-1:t)&&(n.gear.equip(e.kit),this.a.S.ui("ok"),this.tour(t))},{main:!0})},r.state==="finish"?-.49:0)}podium(){let{G:t,db:e}=this.a,i=t.route,n=e.record(i);this.screen("podium",r=>{Qi(r,"\u30E1\u30C0\u30EB\u306E\u76EE\u6A19","MEDAL STANDARDS",i.name),r.text("\u30BF\u30A4\u30E0\u30EC\u30FC\u30B9",408,190,30,{w:700,al:"center"}),r.text("\u30A8\u30A2\u30B9\u30BF\u30A4\u30EB",811,190,30,{w:700,al:"center"}),[3,2,1].forEach((a,o)=>{let l=265+o*74;Bo(r.x,a,82,l-14,54),r.text(xi[a],123,l,34,{w:700,c:["#ffcf6d","#d9e1ec","#f7a577"][o]});for(let[c,A]of["race","air"].entries()){let h=n[A]?.medal>=a;r.text(Ze(A,i.limits[A][a-1])+(A==="race"?" \u4EE5\u5185":" \u4EE5\u4E0A"),408+c*403,l,28,{c:h?We:In,al:"center"})}}),r.text("\u30D9\u30B9\u30C8",61,498,26,{c:ti});for(let[a,o]of["race","air"].entries())r.text(ru(e,i,o),408+a*403,498,29,{c:We,al:"center"});r.btn("\u623B\u308B",54,554,963,78,()=>this.goals(),{main:!0})})}goals(){let{G:t,db:e}=this.a;this.screen("goals",i=>{Qi(i,"\u30DF\u30C3\u30B7\u30E7\u30F3","CAREER   /   "+t.route.name,e.data.coins+" CR");let n=e.record(t.route);Gn(t.route).forEach(({label:a,reward:o},l)=>{let c=190+l*86;i.text(n.goals[l]?"\u9054\u6210":"\u672A\u9054\u6210",58,c,28,{c:n.goals[l]?We:ti}),i.text(a,226,c,31,{w:700}),i.text("+"+o+" CR",1010,c,31,{c:fa,al:"right"})}),i.text("\u30EC\u30FC\u30B9\u304B\u30A8\u30A2\u3067\u5B8C\u8D70\u3057\u3001\u521D\u9054\u6210\u306E\u5831\u916C\u3092\u7372\u5F97\u3002",56,430,27,{c:ti});let r=e.summary();i.text("\u5168\u5C71   "+r.missions+"/36 \u9054\u6210\u3000\u3000\u3000\u91D1 "+r.gold+"/24\u3000\u3000\u3000\u7D76\u666F "+r.spots+"/12",56,503,30,{c:We}),i.btn("\u623B\u308B",54,554,240,78,()=>this.home()),i.btn("\u30E1\u30C0\u30EB\u306E\u76EE\u6A19",308,554,402,78,()=>this.podium()),i.btn("\u7528\u5177\u5E97",724,554,294,78,()=>this.shop(),{main:!0}),Zi(i,52,529,965,5,"#36546d"),Zi(i,52,529,r.missions*965/36,5,We)})}shop(t=this.a.db.ski.id){let{db:e}=this.a,i=An.find(o=>o.id===t),n=e.data.paint===-1?i:e.kit,r=e.data.owned.includes(t),a=r||e.data.coins>=i.cost;this.screen("shop",o=>{Qi(o,"\u7528\u5177\u5E97","SKI WORKSHOP",e.data.coins+" CR"),An.forEach((c,A)=>{let h=152+A*78;o.btn("",56,h,326,65,()=>this.shop(c.id)),Zi(o,66,h+5,12,55,c.color),o.text(c.name,100,h+45,30,{w:700,c:c===i?We:In}),o.text(c===e.ski?"\u88C5\u5099\u4E2D":e.data.owned.includes(c.id)?"\u6240\u6301":c.cost+" CR",356,h+43,24,{al:"right",c:ti})}),o.text(i.en,416,186,37,{f:Nn.NU,w:600,sp:2}),Ci[e.data.paint]&&o.text(Ci[e.data.paint].paint,837,185,25,{al:"right",c:We}),["\u901F\u3055","\u65CB\u56DE","\u30B8\u30E3\u30F3\u30D7","\u6D6E\u529B"].forEach((c,A)=>{o.text(c,416,250+A*55,27);for(let h=0;h<5;h++)Zi(o,568+h*58,232+A*55,49,14,h<i.stats[A]?We:"#415069")});for(let c=0;c<2;c++){let A=895+c*50;o.rr(A,148,35,275,16),o.x.fillStyle=n.color,o.x.fill();for(let h=0;h<3;h++)Zi(o,A,184+11*h,35,6,n.stripe);Zi(o,A+4,356,27,49,n.stripe);for(let h of[0,46])Zi(o,A+5,244+h,25,35,"#101b2c"),Zi(o,A+10,249+h,15,22,"#92a6b9"),Zi(o,A+11,253+h,13,4,"#e5f2ff")}o.text(i.tip.slice(0,21),411,470,26,{c:ti}),o.text(i.tip.slice(21),411,507,26,{c:ti}),o.btn("\u623B\u308B",56,557,r?318:175,76,()=>this.back());let l=i===e.ski?"\u88C5\u5099\u4E2D":r?"\u88C5\u5099\u3059\u308B":a?i.cost+" CR \u3067\u8CFC\u5165\u3057\u3066\u88C5\u5099":"\u3042\u3068 "+(i.cost-e.data.coins)+" CR";o.btn(l,r?393:562,557,r?621:452,76,()=>{a&&e.equip(t)&&(this.a.pl.gear.equip(e.kit),this.shop(t))},{main:a&&i!==e.ski,s:29}),r||(o.text("\u8A66\u4E57\u306F\u8A18\u9332\u30FB\u5831\u916C\u306A\u3057",59,547,21,{c:ti}),o.btn("\u7121\u6599\u3067\u8A66\u4E57",248,557,298,76,()=>this.launch(i),{main:!a,s:29}))})}pause(){let t=this.a;this.screen("pause",e=>{Qi(e,"\u3072\u3068\u4F11\u307F","PAUSED",t.G.route.name);let i=t.perf.report(),n=t.G.run,r=[n?.demo?n.demo.name+" \u8A66\u4E57\u4E2D":t.db.ski.name,"\u30B9\u30BF\u30FC\u30C8\u304B\u3089 "+Math.round(n?.pos.d||0)+" m",t.q.stable?"\u5B89\u5B9A\u63CF\u753B":"\u7CBE\u7D30\u63CF\u753B"];t.opt.fps&&i.frames&&r.push(i.avg+" FPS","p95 "+i.p95+" ms"),e.text(r.join("\u3000/\u3000"),540,642,25,{al:"center",c:We}),[["\u3064\u3065\u3051\u308B",t.pause],["\u30B3\u30FC\u30B9\u306B\u623B\u308B",()=>{t.rescue(),t.pause()}],["\u3082\u3046\u4E00\u5EA6",t.restart],["\u5C71\u9802\u306B\u623B\u308B",()=>t.toSummit()],["\u8A2D\u5B9A",()=>this.settings()],["\u64CD\u4F5C\u30AC\u30A4\u30C9",()=>this.help()]].forEach(([o,l],c)=>e.btn(o,55+c%2*491,162+Math.floor(c/2)*108,476,91,l,{main:c===0,s:32})),e.btn("\u6B63\u9762\u3092\u5408\u308F\u305B\u308B",55,508,477,78,()=>{t.I.calibrate(),t.pl.pose(0,!1),this.pause()},{s:28}),e.btn("VR \u3092\u7D42\u4E86",547,508,473,78,()=>t.r.xr.getSession()?.end(),{s:28})})}details(t=0){let{G:e,opt:i}=this.a,n=Hc(e,i.fps),r=n[t];this.screen("details",a=>{Qi(a,r.title,"RUN ANALYSIS    /    "+e.route.name,t+1+" / "+n.length),r.rows.forEach(([o,l],c)=>{let A=184+61*c;a.text(o,59,A,27,{c:ti}),a.text(l,1018,A,28,{c:We,w:700,al:"right"}),Zi(a,59,A+17,957,1,"#36546d")}),a.btn("\u7D50\u679C\u306B\u623B\u308B",54,553,376,79,()=>this.result()),n.length>1&&(a.btn("\u524D\u3078",446,553,273,79,()=>this.details((t+n.length-1)%n.length)),a.btn("\u6B21\u3078",734,553,284,79,()=>this.details((t+1)%n.length),{main:!0}))},-.49)}result(){let{G:t,db:e,opt:i,restart:n,toSummit:r}=this.a,a=t.res;this.screen("result",o=>{Qi(o,a.head,"RESULTS   /   "+t.route.name,a.main);let l=t.run.demo?"\u8A66\u4E57\u3000\uFF0F\u3000\u8A18\u9332\u30FB\u5831\u916C\u306A\u3057":a.valid?t.mode==="free"?t.run.scenic?"\u25C7 "+t.route.spot:"\u81EA\u7531\u6ED1\u8D70":(xi[a.medal]||"\u5B8C\u8D70")+"\u3000+"+a.earned+" CR\u3000\u6240\u6301 "+e.data.coins+" CR":"\u30B3\u30FC\u30B9\u672A\u5B8C\u8D70\u3000\u5831\u916C\u306A\u3057";a.medal&&Bo(o.x,a.medal,84,168,62),o.text(l,a.medal?135:57,179,31,{c:We,w:700}),a.stats.forEach(([f,I],p)=>{let g=57+p%2*492,C=250+(p>>1)*77;o.text(f,g,C,26,{c:ti}),o.text(I,g+448,C,33,{w:700,al:"right"})});let c=t.results,A=a.unlocked?a.passport.title+"\u3000\u9650\u5B9A\u30AB\u30E9\u30FC\u300C"+a.passport.paint+"\u300D\u3092\u7372\u5F97\uFF01":a.cleared.length?"\u30DF\u30C3\u30B7\u30E7\u30F3\u9054\u6210\u3000"+a.cleared[0].label+(a.cleared.length>1?"\u3000\u307B\u304B "+(a.cleared.length-1)+" \u4EF6":""):"\u6A21\u578B\u306E\u7DD1\u306E\u70B9\u306F\u3001\u7279\u306B\u304D\u308C\u3044\u306A\u30BF\u30FC\u30F3";o.text(e.warning||A,55,399,25,{c:fa}),o.text(a.next,55,454,30),i.fps&&c.frames&&o.text(c.avg+" FPS   p95 "+c.p95+" ms   "+c.resolution+"  \u5468\u8FBA "+c.foveation,55,504,27,{c:We});let h=a.passport,d=h?5:4,u=978/d;o.btn("\u3082\u3046\u4E00\u5EA6",54,552,u-12,80,n,{main:!a.unlocked,s:28}),o.btn("\u8A73\u7D30",54+u,552,u-12,80,()=>this.details(),{s:28}),o.btn("\u7528\u5177\u5E97",54+u*2,552,u-12,80,()=>this.shop(),{s:28}),h&&o.btn("\u30C4\u30A2\u30FC",54+u*3,552,u-12,80,()=>this.tour(h.index),{main:a.unlocked,s:28}),o.btn("\u5C71\u9802\u3078",54+u*(d-1),552,u-12,80,()=>r(),{s:28})},-.49)}};fi();fi();cn();ga();fi();var _g=`
in vec3 vR;in vec2 vW;in vec4 vA;in float vY;in float vD;in vec3 vV;
in vec2 vRamp;out vec4 o;
uniform sampler2D tN,tS,tK,tD;
uniform vec4 uBox,uSBox,uArrival,uBd;
uniform float uSR;
#ifdef LAMP
uniform sampler2D tLm;uniform float uLr;
#endif
#ifdef ROCK
uniform sampler2D tR;uniform vec3 uRock;
#endif
// Cheap, soft contact from the actual skis. Shadow follows feet, never gaze.
uniform vec4 uCa[14],uCb[14];
float contact(vec3 p, vec3 a, vec3 b){
  vec3 d=b-a;
  vec3 v=p-a-d*clamp(dot(p-a,d)/max(.001,dot(d,d)),0.,1.);
  return 1.-smoothstep(.015,.19,dot(v,v)*3.3);
}
void main(){
  vec2 uv=(vW-uBox.xy)*uBox.zw;
  vec3 t=texture(tN,uv).xyz;
  vec3 mk=texture(tK,uv).rgb;
  vec2 g=t.xy*2.-1.;
  vec3 slope=normalize(vec3(g.x,sqrt(max(.06,1.-dot(g,g))),g.y));
  // Two band-limited layers. Their phase, contrast and scale never change
  // with distance. The same filter footprint is used in both eyes.
  vec2 w=mat2(.8,-.6,.6,.8)*vW;
  vec4 grain=texture(tD,w/vec2(13.,8.))-.5;
  vec4 drift=texture(tD,w.yx/vec2(42.,72.)+.23)-.5;
  vec2 bump=(grain.zw*.61+drift.xy*.53)*(1.-.47*mk.g);
  vec3 N=normalize(slope+vec3(bump.x,0.,bump.y));
  bool jumpZone=abs(vRamp.x)<6.4&&vRamp.y> -14.&&vRamp.y<5.;
  vec3 faceN=cross(dFdx(vR),dFdy(vR));
  if(jumpZone) N=normalize(faceN);
  vec2 su=(vW-uSBox.xy)*uSBox.zw;
  float sh=1.;
  if(all(greaterThan(su,vec2(.001)))&&all(lessThan(su,vec2(.999)))){
    float sd=(texture(tS,su).r-.5)*2.*uSR;
    sh=smoothstep(-.52,.48,sd);
  }
  vec3 sky=amb(N,vY)*vec3(.93,1.015,1.17)*t.z;
  vec3 sun=uSunC*sunAt(vY)*sh;
  float diffuse=max(.0,dot(N,uSun)*.93+.07);
  vec3 snow=mix(vec3(.924,.96,1.),vec3(.817,.89,.973),.47*mk.g);
  float d=clamp((drift.y-grain.x)*.62+(drift.w-grain.y)*.33,-.135,.125);
  vec3 c=snow*(sky*1.09+sun*diffuse+vec3(.012,.018,.03)*(1.-sh))*(1.+d);
#ifdef ROCK
  if(mk.b>.018){
    vec4 rock=texture(tR,vec2(vW.x+.35*vW.y,vY-.24*vW.y)/28.);
    float r=smoothstep(.08,.38,mk.b+rock.a*.17-.085);
    vec3 stone=uRock*clamp(.31+rock.b*1.28,.33,1.7);
    c=mix(c,stone*(sky+sun*diffuse),r);
  }
#endif
#ifdef LAMP
  vec3 lm=texture(tLm,uv).rgb;
  float E=lm.r*lm.r*uLr*uLamp.w;
  vec2 l=lm.gb*2.-1.;
  vec3 ld=vec3(l.x,sqrt(max(1.-dot(l,l),.02)),l.y);
  c+=lampC(E)*E*(.89/(1.+.128*E))*(snow*(.075+max(dot(N,ld),0.)*.94))*(1.+d);
#endif
  if(jumpZone){
    float u=abs(vRamp.x),v=vRamp.y;
    float line=min(abs(u-4.),min(abs(v+.55),abs(v+5.+u*.7)));
    float paint=(1.-smoothstep(.10,.26,line))*step(u,4.15)*step(v,0.);
    c*=mix(vec3(1.),vec3(.035,.49,.88),paint*.93);
  }
  vec2 q=vW-uArrival.xy;
  float f=dot(q,uArrival.zw),u=abs(dot(q,vec2(-uArrival.w,uArrival.z)));
  float blur=max(.02,.65*fwidth(f));
  if(abs(f)<88.&&u<26.){
    float lines=1.-smoothstep(.18,.19+blur,abs(f));
    float border=1.-smoothstep(.045,.09+blur,abs(abs(f)-.63));
    c*=mix(vec3(1.),vec3(.92,.075,.035),min(.91,lines+.71*border)*(1.-smoothstep(10.25,11.25,u)));
    vec2 pillar=vec2((u-11.)*.57,f*.83);
    c*=1.-.46*exp(-dot(pillar,pillar))-.14*exp(-f*f*.052)*(1.-smoothstep(10.,13.,u));
  }
  if(vD<5.){
    float foot=max(contact(vR,uCa[12].xyz,uCb[12].xyz),contact(vR,uCa[6].xyz,uCb[6].xyz));
    c*=1.-foot*vec3(.28,.235,.15);
  }
  o=fin(c*vA.a+vA.rgb);
}`,Bg=`
in vec4 aS;out vec3 strip;out float depth;
void main(){
  vec3 p=position-uO;
  depth=length(p-cameraPosition);
  strip=aS.xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,Sg=`
in vec3 strip;in float depth;out vec4 o;
void main(){
  float a=strip.y*(1.-smoothstep(80.,164.,depth));
  if(a<.01)discard;
  float lip=smoothstep(.68,1.32,abs(strip.x));
  o=vec4(mix(vec3(.20,.32,.49),vec3(.89,.95,1.),lip),a*(.31+.28*min(1.,strip.z*8.)));
}`;fi();var KE=`
in vec4 iPath, iStyle;
uniform vec3 windowM;
in vec2 iPhase;
flat out vec2 phase;
out vec2 point;
flat out vec4 path, style;
void main() {
  vec2 a=iPath.xy-windowM.xy, b=iPath.zw-windowM.xy;
  vec2 size=abs(b-a)*.5+vec2(iStyle.x*1.95+.065);
  point=(a+b)*.5+position.xy*size;
  path=vec4(a,b);
  style=iStyle;phase=iPhase;
  gl_Position=vec4(2.*point/windowM.z,0.,1.);
}`,YE=`
precision highp float;
uniform vec3 windowM;
in vec2 point;
flat in vec4 path,style;
flat in vec2 phase;
out vec4 pressure;
void main(){
  vec2 d=path.zw-path.xy, v=point-path.xy;
  float len=max(length(d),.0001);
  vec2 tangent=d/len;
  float along=dot(v,tangent), side=dot(v,vec2(-tangent.y,tangent.x));
  float end=max(max(-along,along-len),0.);
  vec2 w=point+windowM.xy;
  // Chunky borders stay still as the skier and the floating origin move.
  float grain=sin(16.7*w.x+21.1*w.y)*sin(11.2*w.x-8.3*w.y);
  float fleck=sin(73.*w.y-9.*w.x)*sin(58.*w.x+5.*w.y);
  float scrape=abs(style.w);
  float deep=smoothstep(.055,.125,style.y);
  float chunk=sin(w.x*7.2+w.y*2.4)*cos(w.x*2.6-w.y*5.45);
  float lump=smoothstep(.24,.79,grain+.36*fleck+.18*chunk);
  float hard=phase.y;
  float act=mix(.02,.13,deep);
  float hw=style.x*(1.+(.028+.099*deep)*grain+.035*fleck+act*chunk);
  // Side-loaded grooves collapse irregularly. Drag real transverse rake marks
  // outwards from the inside edge of a wedge instead of widening both channels.
  float rim=side*style.z;
  float ax=abs(side)/hw;
  float feather=1.-smoothstep(.0,.038+hw*.65,end);
  float floorCut=(1.-smoothstep(.30+.20*scrape,1.16,ax))*(1.-.13*ax*ax);
  float rail=phase.x+along;
  float direction=sign(style.w);
  float skid=(.5+.5*cos(117.*side+direction*(rail*9.+grain)));
  float rake=.5+.5*cos(37.*(rail+direction*side*1.52)+.8*grain+.35*fleck);
  float mark=mix(skid*skid,rake*rake,hard);
  float depth=style.y*floorCut*(1.-.18*scrape*mark+.045*grain+deep*.12*chunk);
  float bank=(1.-smoothstep(.0,.65,abs(ax-1.06)))*(.32+.090*grain+.057*fleck);
  bank*=clamp(1.-rim/hw,.04,1.91);
  bank+=deep*lump*.38*(1.-smoothstep(.1,.61,abs(ax-1.28)));
  bank+=scrape*mark*.26*smoothstep(.55,1.,ax)*(1.-smoothstep(1.,1.65,ax));
  float chisel=scrape*mark*floorCut;
  pressure=clamp(vec4(min(.25,depth)/.26,bank*style.y/.12,chisel,floorCut)*feather,0.,1.);
}`,ma=3072;function Mg(){return new De(new Float32Array(ma*4),4).setUsage(Pi)}var Zc=class{constructor(t,e){this.W=t;let i=t.terrain.A.material.uniforms;this.levels=[20.48,81.92].map((r,a)=>{let o=e.name==="phone"?512:1024,l=new Ti(o,o,{depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!1}),c=new P(0,0,r);return i["tCut"+a]={value:l.texture},i["uCut"+a]={value:c},{center:c,rt:l,dirty:!0}}),this.geo=new ni,this.geo.setAttribute("position",new ee([-1,-1,0,1,-1,0,-1,1,0,1,1,0],3)),this.geo.setIndex([0,1,2,2,1,3]),this.geo.setAttribute("iPath",this.path=Mg()),this.geo.setAttribute("iStyle",this.style=Mg()),this.geo.setAttribute("iPhase",this.phase=new De(new Float32Array(ma*2),2).setUsage(Pi)),this.mat=new Xt({glslVersion:le,vertexShader:KE,fragmentShader:YE,uniforms:{windowM:{value:new P}},depthTest:!1,depthWrite:!1,transparent:!0,blending:nr,blendEquation:rc,blendSrc:bs,blendDst:bs}),this.scene=new Xn;let n=new kt(this.geo,this.mat);n.frustumCulled=!1,this.scene.add(n),this.cam=new er,this.pool=Array.from({length:ma},()=>new Float32Array(10)),this.clear()}clear(){this.total=this.drawn=0,this.break();for(let t of this.levels)t.dirty=!0}break(){this.prev=[null,null]}push(t,e,i,n,r,a,o,l,c,A){let h=this.pool[this.total++%ma];h[0]=t,h[1]=e,h[2]=i,h[3]=n,h[4]=r,h[5]=a,h[6]=o,h[7]=l,h[8]=c,h[9]=A}stamp(t,e,i,n,r,a,o,l=0){if(!o){this.prev[t]=null;return}let{x:c,z:A}=e.p,h=e.f.x,d=e.f.z,u=.91-.82*Math.abs(a),f=c+u*h,I=A+u*d,p=this.prev[t];if(p&&Math.hypot(f-p.x,I-p.z)<.041&&Math.abs(r-p.e)<.1)return;let g=!p||Math.hypot(f-p.x,I-p.z)>4,C=g?c-.72*h:p.x,v=g?A-.72*d:p.z,x=g?0:p.d;this.push(C,v,f,I,i,n,r,a,x,l),this.prev[t]={x:f,z:I,e:r,d:x+Math.hypot(f-C,I-v)}}render(t,e){let i=this.W.r;if(this.total===this.drawn&&!this.levels[0].dirty&&this.levels.every(c=>Math.max(Math.abs(c.center.x-t),Math.abs(c.center.y-e))<c.center.z/8))return;let n=i.getRenderTarget(),r=i.xr.enabled,a=i.autoClear,o=i.getClearColor(new qt),l=i.getClearAlpha();i.xr.enabled=!1,i.autoClear=!1,i.setClearColor(0,0);try{for(let c of this.levels){let A=c.center,h=A.z,d=c.dirty||Math.max(Math.abs(A.x-t),Math.abs(A.y-e))>=h/8;d&&(A.x=Math.round(t*2)*.5,A.y=Math.round(e*2)*.5,c.dirty=!1);let u=0;for(let f=Math.max(d?0:this.drawn,this.total-ma);f<this.total;f++){let I=this.pool[f%ma];Math.max(Math.abs(A.x-I[0]),Math.abs(A.y-I[1]))>h*.5+4||(this.path.setXYZW(u,I[0],I[1],I[2],I[3]),this.phase.setXY(u,I[8],I[9]),this.style.setXYZW(u++,I[4],I[5],I[6],I[7]))}if(i.setRenderTarget(c.rt),d&&i.clear(!0,!1,!1),!!u){this.geo.instanceCount=u;for(let f of[this.path,this.style,this.phase])f.clearUpdateRanges(),f.addUpdateRange(0,u*f.itemSize),f.needsUpdate=!0;this.mat.uniforms.windowM.value.copy(A),i.render(this.scene,this.cam)}}this.drawn=this.total}finally{i.setRenderTarget(n),i.setClearColor(o,l),i.autoClear=a,i.xr.enabled=r}}dispose(){for(let t of this.levels)t.rt.dispose();this.geo.dispose(),this.mat.dispose()}},pu=`
uniform sampler2D tCut0,tCut1;
uniform vec3 uCut0,uCut1;
vec4 imprint(vec2 w) {
  vec2 uv=(w-uCut0.xy)/uCut0.z;
  float fine=1.-smoothstep(.36,.48,max(abs(uv.x),abs(uv.y)));
  vec4 a=vec4(0.);
  if(fine>.0)a=textureLod(tCut0,uv+.5,0.);
  if(fine>=1.)return a;
  vec2 b=(w-uCut1.xy)/uCut1.z;
  float coarse=1.-smoothstep(.35,.49,max(abs(b.x),abs(b.y)));
  return mix(textureLod(tCut1,b+.5,0.)*coarse,a,fine);
}
float relief(vec4 z){return .12*z.g*(1.-z.a)-.26*z.r;}
`;ls();ga();var WE=`
in vec2 aG;in vec4 iN;
uniform highp sampler2D tH;uniform vec4 uBox;uniform vec2 uDim,uAnchor;uniform float uGN,uR0;uniform vec3 uEye;   // uEye: eye in world space
#ifndef NEAR
uniform vec4 uNb;
#endif
#ifdef NEAR
uniform sampler2D tDH;uniform vec2 uWin;uniform float uDisp;
uniform vec4 uRamps[4];uniform int uRampCount;
out vec2 vRamp;
float ramp(vec2 w){
  vRamp=vec2(80.);
  for(int i=0;i<4;i++){
    if(i>=uRampCount)break;
    vec4 p=uRamps[i];
    vec2 r=w-p.xy;
    if(dot(r,r)<650.){
      float d=dot(p.zw,r),side=dot(vec2(-p.w,p.z),r);
      vRamp=vec2(side,d);
      float t=clamp((d+14.)/14.,0.,1.);
      return 1.65*t*t*(1.-smoothstep(0.,5.,d))*(1.-smoothstep(4.,6.4,abs(side)));
    }
  }
  return 0.;
}
#ifndef FIXED_SNOW
${pu}
#endif
#endif
out vec3 vR;out vec2 vW;out vec4 vA;out float vY;out float vD;out vec3 vV;
float H(vec2 uv,float lod){vec2 r=textureLod(tH,uv,lod).rg;return r.x+r.y;}
float HS(vec2 uv){vec2 p=uv*uDim-.5,i=floor(p),f=p-i,g=1.-f,w0=g*g*g/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w2=(4.-6.*g*g+3.*g*g*g)/6.,w3=f*f*f/6.,g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/uDim,h1=(i+1.5+w3/g1)/uDim;
  return(H(h0,0.)*g0.x+H(vec2(h1.x,h0.y),0.)*g1.x)*g0.y+(H(vec2(h0.x,h1.y),0.)*g0.x+H(h1,0.)*g1.x)*g1.y;}
void main(){
  // Shared vertices must evaluate to identical positions on both sides of
  // a quadtree seam. Reconstruct integer grid indices and apply the parent
  // morph, too, at outer corners. Heights depend on the final point, never
  // the owning tile. Otherwise a 25 cm landing cut can tear the snow open.
  vec2 id=round((iN.xy-uAnchor)/iN.z)*uGN+round(aG*uGN);
  vec2 w=(uAnchor*uGN+id*iN.z)/uGN;
  float R=uR0*exp2(iN.w);
#ifdef FIXED_SNOW
  // A fixed 50 cm mesh for the first 43 m. Split and morph radii must
  // agree with rec() below, including at the edge of the detailed DEM.
  float k=smoothstep(.77,.975,distance(w,uEye.xz)/(R+39.));
#else
  float k=clamp((distance(w,uEye.xz)/R-.70)/.27,0.,1.);
#endif
  id-=mod(id,2.)*k;
  w=(uAnchor*uGN+id*iN.z)/uGN;
  if(k>=1.){
    #ifdef FIXED_SNOW
    float next=smoothstep(.77,.975,distance(w,uEye.xz)/(R*2.+39.));
    #else
    float next=clamp((distance(w,uEye.xz)/(R*2.)-.70)/.27,0.,1.);
    #endif
    id-=mod(id,4.)*next;
    w=(uAnchor*uGN+id*iN.z)/uGN;
  }
  float d=distance(w,uEye.xz),sp=max(.5,4.*d/uR0)/uGN;
#ifdef FIXED_SNOW
  sp=max(8.,4.*(d-39.)/uR0)/uGN;
#endif
  vec2 uv=(w-uBox.xy)*uBox.zw;float cell=1./(uBox.z*uDim.x),lod=max(log2(sp/cell)-.4,0.);
#ifdef NEAR
  #ifdef FIXED_SNOW
  float y=d<88.?HS(uv):mix(HS(uv),H(uv,lod),smoothstep(88.,140.,d));
  y+=ramp(w)*(1.-smoothstep(205.,248.,d));
  #else
  float y=lod<.6?mix(HS(uv),H(uv,0.),smoothstep(.2,.6,lod)):H(uv,lod);
  y+=ramp(w)*(1.-smoothstep(205.,248.,d));
  if(d<60.){
    vec2 q=textureLod(tDH,w/5.6,max(0.,log2(sp*46.)-.5)).rg;
    float win=smoothstep(uWin.x,uWin.y,y);
    float r=mix((q.g-.54)*.048,(q.r-.47)*.12,win)*(1.-smoothstep(22.,60.,d));
    if(d<54.){
      vec4 stamp=imprint(w);
      r=r*(1.-stamp.a*.8)+relief(stamp)*(1.-smoothstep(.051,.17,sp));
    }
    y+=r*uDisp;
  }
  #endif
#else
  float y=H(uv,lod);
  #ifdef ROCK
    // The finite DEM ends inside the panorama. Remove the stretched border
    // texels by letting the outer ridges fall into the valley beyond the runs.
    vec2 rim=abs(uv-.5);
    float cut=smoothstep(.371,.492,max(rim.x,rim.y)+.014*sin(w.y*.0036+w.x*.006));
    y=mix(y,min(y,uCl.x-175.),cut);
  #endif
  if(w.x>uNb.x+1.&&w.y>uNb.y+1.&&w.x<uNb.z-1.&&w.y<uNb.w-1.)y-=1.5+d*.006;
#endif
  vec3 r=vec3(w.x,y,w.y)-uO;vR=r;vW=w;vY=y;vec3 e=r-cameraPosition;vV=e;vD=length(e);vA=air(e,y,cameraPosition.y+uO.y);
  gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);
}`,Do=`
/* bare branches let the light through in patches: breaks up the edge of tree shadows */
float lace(vec2 p){float r=0.,a=.62;for(int i=0;i<3;i++){vec2 q=p*(i==0?.95:i==1?2.3:5.1),c=floor(q),f=q-c;f=f*f*(3.-2.*f);float n=mix(mix(h12(c),h12(c+vec2(1.,0.)),f.x),mix(h12(c+vec2(0.,1.)),h12(c+vec2(1.,1.)),f.x),f.y);r+=(n-.5)*a;a*=.62;}return r;}
uniform sampler2D tSpk;uniform vec4 uCa[14],uCb[14],uBd;
/* your own shadow: arms, legs, jacket and skis as rounded rods between the snow and the sun */
float own(vec3 p){vec3 q=p-uBd.xyz;vec2 s=normalize(uSun.xz);float al=-dot(q.xz,s);if(uBd.w<.5||abs(q.x*s.y-q.z*s.x)>1.6||al<-1.6||al>30.)return 1.;float m=1.;
  for(int i=0;i<14;i++){vec3 a=uCa[i].xyz,b=uCb[i].xyz-a,o=p-a;float bb=dot(b,b),bd=dot(b,uSun),bo=dot(b,o),od=dot(uSun,o),k=clamp((bo-od*bd)/max(bb-bd*bd,1e-5),0.,1.),t=k*bd-od;if(t<0.)continue;float d=length(o+uSun*t-b*k)-uCa[i].w,w=.008+t*.011;m=min(m,smoothstep(-w,w,d));}return m;}
/* tiny crystal faces: each cell of a random texture holds one mirror; it flashes when it lines up with sun and eye */
float glintL(vec2 w,vec3 V,float d,vec3 Ld){
  vec3 h=normalize(Ld+V);
  float align=smoothstep(.32,.94,dot(-V,Ld));
  vec4 r=textureLod(tSpk,w*2.1,0.);
  vec2 cell=fract(w*2.1)-(.27+.46*r.zw);
  vec3 m=normalize(vec3(r.x-.5,.58,r.y-.5));
  float sheen=smoothstep(.960,1.,dot(m,h));
  return align*sheen*(1.-smoothstep(.012,.065+.0025*d,length(cell)))*(.18+.36*r.w)*(1.-smoothstep(10.,38.,d));
}
float glint(vec2 w,vec3 V,float d){return glintL(w,V,d,uSun)*clamp(uSunC.g*.55,.30,1.);}   // moonlight sparkles far less than the sun
/* N: surface, V: to the eye, sh: sun reaching here, ao: sky reaching here */
vec3 snowLit(vec3 alb,vec3 N,vec3 V,float sh,float ao,float y,float spk){
  float nl=dot(N,uSun),nv=max(dot(N,V),.02);float w=max((nl+.10)/1.10,0.);float dif=w*w*(1.55-.55*w)*.32+w*.68;
  float fwd=pow(max(dot(-V,uSun),0.),5.)*pow(1.-nv,2.5);                       // low sun skims through the grains towards you
  vec3 H=normalize(uSun+V);float nh=max(dot(N,H),0.),a2=.11,dn=nh*nh*(a2-1.)+1.,sp=a2/(3.1416*dn*dn)*.055*(.04+.96*pow(1.-max(dot(V,H),0.),5.))*4.;
  vec3 s=uSunC*sh*sunAt(y);vec3 am=amb(N,y)*ao*vec3(.96,1.04,1.17);
  am+=vec3(.015,.030,.052)*ao*(1.-sh)*sunAt(y);am+=(1.-N.y)*.45*(s*.32+am)*.9;
  return alb*(s*dif*(1.+1.1*fwd)+am)+s*(sp*max(nl*3.,0.)/(1.+max(nl*3.,0.))*1.4+spk*smoothstep(-.02,.12,nl)*3.2)+am*spk*.35;}
`,wg=`
in vec3 vR;in vec2 vW;in vec4 vA;in float vY;in float vD;in vec3 vV;out vec4 o;
uniform vec4 uBox;
#ifdef NEAR
in vec2 vRamp;
uniform sampler2D tN,tS,tK,tD,tL;uniform vec4 uSBox,uArrival;
#ifdef LAMP
uniform sampler2D tLm;uniform float uLr;
#endif
uniform float uSR,uSN;uniform vec2 uGroom,uWin;
#ifdef ROCK
uniform sampler2D tR;uniform vec3 uRock;
#endif
${Do}
${pu}
uniform vec3 uEye;
void main(){
  vec2 uv=(vW-uBox.xy)*uBox.zw;vec3 t=texture(tN,uv).xyz;vec2 n=(t.xy-.5)*2.;vec3 V=-vV/vD;vec4 mk=texture(tK,uv);
  float win=smoothstep(uWin.x,uWin.y,vY)*(1.-mk.g),gm=mk.g*uGroom.x;
  // Wind slab, sastrugi and grains use unrelated orientations and footprints.
  float f1=1.-smoothstep(38.,156.,vD),f2=1.-smoothstep(5.,24.,vD);
  vec2 wind=mat2(.835,.55,-.55,.835)*vW;
  vec4 broad=texture(tD,wind/vec2(47.,22.))*2.-1.;
  vec4 secondary=texture(tD,vec2(wind.y,-wind.x)/vec2(14.3,29.1)+.37)*2.-1.;
  float crust=clamp(.47+broad.x*2.1-secondary.w*1.6,.05,.96);
  vec4 a=texture(tD,vW/5.6+.038*secondary.zw)*2.-1.;
  vec2 dn=mix(a.zw,a.xy,win)*(.35+1.17*f1)*(1.-.55*gm);
  dn+=(broad.xy*.90+secondary.zw*.98)*(.53+.47*crust)*(1.-smoothstep(185.,460.,vD))*(1.-.48*gm);
  if(f2>0.){vec4 b=texture(tD,vec2(vW.y,-vW.x)/1.13+.37)*2.-1.;dn+=b.zw*.72*f2;}
  // groomer's corduroy follows the run
  if(gm>.01){float u=texture(tL,uv).r;float px=fwidth(u)*2.;float c=u*6.2832/.052;float am=(1.-smoothstep(.012,.036,px))*gm;if(am>0.){vec2 g=vec2(dFdx(u),dFdy(u)),wx=dFdx(vW),wz=dFdy(vW);float det=wx.x*wz.y-wx.y*wz.x;vec2 dir=vec2(g.x*wz.y-g.y*wx.y,-g.x*wz.x+g.y*wx.x)/(det+1e-9);dn-=normalize(dir+1e-6)*cos(c)*.22*am;}
    dn+=vec2(sin(u*4.19)*.02,0.)*gm;}
  vec4 stamp=vec4(0.);
  vec2 slope=vec2(0.);
  float cavity=0.;
  if(vD<54.){
    stamp=imprint(vW);
    if(stamp.r+stamp.g>.0001){
      float stepM=mix(.024,.078,smoothstep(6.,11.,distance(vW,uCut0.xy)));
      vec2 d=vec2(stepM,0.);
      float l=relief(imprint(vW-d)),r=relief(imprint(vW+d));
      float a0=relief(imprint(vW-d.yx)),b0=relief(imprint(vW+d.yx));
      slope=clamp(vec2(l-r,a0-b0)*(.34/stepM),vec2(-.78),vec2(.78));
      float occlude=relief(imprint(vW+uSun.xz*.083))-relief(stamp)-.083*max(uSun.y,.02);
      cavity=smoothstep(-.016,.055,occlude)*smoothstep(.0,.085,stamp.r);
      dn*=1.-stamp.a*.86;
    }
  }
  n+=dn*.62+slope*(1.-smoothstep(13.,39.,vD));vec3 N=normalize(vec3(n.x,sqrt(max(1.-dot(n,n),.05)),n.y));
  bool jumpZone=abs(vRamp.x)<6.4&&vRamp.y> -14.&&vRamp.y<5.&&vD<220.;
  if(jumpZone)N=normalize(cross(dFdx(vR),dFdy(vR))+vec3(dn.x,0.,dn.y)*.0003);
  float sh=1.;vec2 su=(vW-uSBox.xy)*uSBox.zw;
  if(su.x>.002&&su.y>.002&&su.x<.998&&su.y<.998){float sd=(texture(tS,su).r-.5)*2.*uSR,pw=max(.24,fwidth(vW.x)+fwidth(vW.y));if(uSN>0.&&abs(sd)<uSR*.98){sd+=uSN*lace(vW)*(1.-smoothstep(50.,150.,vD));}sh=smoothstep(-pw,pw,sd+.02);}if(vD<34.&&sh>.01)sh*=own(vR);
  vec3 vc=normalize(uEye-vec3(vW.x,vY,vW.y));
  float sp=vD<40.?glint(vW,vc,vD)*(1.-.45*gm):0.;
  float ao=t.z*(1.-.09*length(dn));
  vec3 alb=vec3(.93,.96,.995)-.016*gm;
  alb*=1.+clamp((broad.y-secondary.z)*.27+(a.x-a.y)*.19*f1,-.11,.11);
  sh*=1.-cavity*.74;
  vec3 c=snowLit(alb,N,V,sh,ao,vY,sp);
  float wrap=pow(max(dot(-vc,uSun),0.),6.)*smoothstep(.09,.5,1.-dot(N,V));
  c+=sunAt(vY)*sh*(vec3(.11,.135,.155)*wrap+vec3(.033,.044,.064)*crust*(1.-f2*.55));
  c+=amb(N,vY)*(.06+.14*(1.-sh))*clamp(1.+dn.y*2.2,.3,1.6);
#ifdef ROCK
  if(mk.b>.02){vec2 g0=(t.xy-.5)*2.;vec3 n0=normalize(vec3(g0.x,sqrt(max(1.-dot(g0,g0),.05)),g0.y)),w=abs(n0);w=pow(w,vec3(3.));w/=w.x+w.y+w.z;vec3 p=vec3(vW.x,vY,vW.y);float f3=1.-smoothstep(60.,420.,vD);
    vec4 r1=texture(tR,p.zy/7.3)*w.x+texture(tR,p.xz/7.3)*w.y+texture(tR,p.xy/7.3)*w.z,r2=texture(tR,p.zy/41.+.3)*w.x+texture(tR,p.xz/41.+.3)*w.y+texture(tR,p.xy/41.+.3)*w.z;
    float hh=r2.a*.55+r1.a*.45*f3+.225*(1.-f3),k=smoothstep(-.14,.14,mk.b*1.25-.18-(.55-hh)*.9-n0.y*n0.y*.32);          // snow stays in cracks and on ledges
    if(k>.004){vec2 q=((r1.rg-.5)*f3*1.3+(r2.rg-.5)*1.5)*2.;vec3 tx=normalize(vec3(n0.y,-n0.x,.0001)),tz=cross(tx,n0),N2=normalize(n0+(tx*q.x+tz*q.y)*.75);float l=mix(r2.b*r2.b,r1.b*r1.b,.55*f3)/.30;vec3 al=uRock*(.45+.75*l)*mix(vec3(1.06,.98,.92),vec3(.90,.99,1.08),r2.a);vec3 H=normalize(uSun+V);
      vec3 cr=al*(uSunC*sh*sunAt(vY)*max(dot(N2,uSun),0.)+amb(N2,vY)*ao*(.35+.65*hh*1.5)+(1.-N2.y)*.35*(uSunC*.22*sh+amb(vec3(0.,1.,0.),vY)*.5))+uSunC*sh*sunAt(vY)*pow(max(dot(N2,H),0.),22.)*.05;c=mix(c,cr,k);}}
#endif
#ifdef LAMP
  vec3 lm=texture(tLm,uv).rgb;float E=lm.r*lm.r*uLr*uLamp.w;E*=smoothstep(0.,.16,E);if(E>.004){vec2 l2=lm.gb*2.-1.;vec3 ld=normalize(vec3(l2.x,sqrt(max(1.-dot(l2,l2),.03)),l2.y));float nl=max(dot(N,ld),0.);float g=vD<60.?glintL(vW,vc,vD,ld)*(1.-smoothstep(30.,60.,vD)):0.;c+=lampC(E)*E*(alb*(nl*.95+.08)+g*1.5*(1.-.4*gm));}
#endif
  if(jumpZone){
    float u=abs(vRamp.x),v=vRamp.y;
    float line=min(abs(u-4.),min(abs(v+.55),abs(v+5.+u*.7)));
    float paint=(1.-smoothstep(.10,.26,line))*step(u,4.15)*step(v,0.);
    c*=mix(vec3(1.),vec3(.035,.49,.88),paint*.93);
  }
  if(distance(uEye.xz,uArrival.xy)<220.){
    vec2 q=vW-uArrival.xy;
    float f=dot(q,uArrival.zw),u=abs(dot(q,vec2(-uArrival.w,uArrival.z)));
    float blur=max(.02,.65*fwidth(f));
    if(abs(f)<88.&&u<26.){
      float lines=1.-smoothstep(.18,.19+blur,abs(f));
      float border=1.-smoothstep(.045,.09+blur,abs(abs(f)-.63));
      c*=mix(vec3(1.),vec3(.92,.075,.035),min(.91,lines+.71*border)*(1.-smoothstep(10.25,11.25,u)));
      vec2 pillar=vec2((u-11.)*.57,f*.83);
      float shade=.46*exp(-dot(pillar,pillar))+.14*exp(-f*f*.052)*(1.-smoothstep(10.,13.,u));
      c*=1.-shade;
    }
  }
  float cut=clamp(stamp.r*1.28+.12*stamp.a,0.,.64);
  c*=1.-cut*vec3(.57,.46,.28)+stamp.g*.21-stamp.b*.32;
  c+=stamp.a*vec3(.012,.018,.026)*smoothstep(.2,.9,crust);
  o=fin(c*vA.a+vA.rgb);
}
#else
uniform sampler2D tM,tD;
#ifdef ROCK
uniform vec3 uRock;uniform sampler2D tR;
#endif
void main(){
  vec2 uv=(vW-uBox.xy)*uBox.zw;vec4 t=texture(tM,uv);float k=t.b;
#ifdef ROCK
  // sunlit amount, sky, rock (0 = snow, .3\u20131 = dark to light rock); fine ribs and ledges come back close by
  {float f1=1.-smoothstep(3400.,10500.,vD),f2=1.-smoothstep(1350.,4200.,vD);vec3 ng=abs(cross(dFdx(vV),dFdy(vV)));vec3 p=vec3(vW.x,vY,vW.y);vec2 q=ng.y>.80*(ng.x+ng.z)?p.xz:ng.x>ng.z?p.zy:p.xy;vec4 r1=texture(tR,q/97.),r2=texture(tR,q.yx/23.+.37),d1=texture(tD,vW/93.)*2.-1.;
    float hh=.5+(r1.a-.5)*f1*.9+(r2.a-.5)*f2*.6,rk=smoothstep(.12,.27,t.b+(.5-hh)*-.30*smoothstep(.01,.10,t.b)),tn=clamp((t.b-.3)/.7,0.,1.),l=1.+(r1.b*r1.b/.30-1.)*f1*.75+(r2.b*r2.b/.30-1.)*f2*.5;
    float g=clamp(1.+mix((d1.z-d1.w)*f1*.35,((r1.r-.5)*1.5+(r1.g-.5)*1.1)*f1+((r2.g-.5)*1.3-(r2.r-.5)*1.)*f2,rk),.25,1.8);
    vec3 ns=normalize(ng+vec3(.0001));
    vec4 ribs=texture(tR,vec2(vW.x*.006+vW.y*.004,vY*.016+vW.x*.0014)+.11*r1.rg);
    float chasm=clamp((.39-ribs.a)*1.9,0.,.52)*f1;
    float shelf=smoothstep(.28,.82,ns.y+(hh-.5)*.53)*smoothstep(.39,.65,ribs.g)*f1;
    vec3 al=mix(vec3(.925,.945,.965),uRock*(.43+1.09*tn)*clamp(l,.4,2.04)*
      mix(vec3(1.14,1.03,.9),vec3(.73,.84,1.06),ribs.a)*(1.-chasm)+vec3(.35,.39,.48)*shelf,rk),V=-vV/vD;float fw=1.+.6*pow(max(dot(-V,uSun),0.),4.)*(1.-rk);vec3 c=al*(uSunC*t.r*g*sunAt(vY)*fw+amb(normalize(vec3(V.x*.5,.8,V.z*.5)),vY)*t.g*mix(1.,.45+hh*1.1,rk)+uSunC*.05*sunAt(vY));o=fin(c*vA.a+vA.rgb);return;}
#endif
  // the 8 m map gets its fine grain back: crowns in the forest, drifts on the open snow
  float f1=1.-smoothstep(700.,3200.,vD),f2=1.-smoothstep(180.,900.,vD);vec4 d1=texture(tD,vW/118.)*2.-1.,d2=texture(tD,vW.yx/31.+.4)*2.-1.;float fo=(d1.x*f1*1.5+d2.z*f2*2.4)*(.45+.55*above(vY));k=clamp(k+fo*1.5*smoothstep(.03,.25,k),0.,1.);t.r*=clamp(1.+(d1.z-d1.w)*f1*.9+(d2.x+d2.y)*f2*.7,.2,1.8);t.g*=1.-abs(d2.w)*.5*f2;vec3 snow=vec3(.92,.94,.96),wood=vec3(.20,.21,.24);
  vec3 alb=mix(snow,wood,k*.86);vec3 V=-vV/vD;float fw=1.+.8*pow(max(dot(-V,uSun),0.),4.)*(1.-k);
  vec3 N=vec3(0.,1.,0.);vec3 c=alb*(uSunC*t.r*sunAt(vY)*fw*mix(1.,.8,k)+amb(normalize(N-V*vec3(-.2,0.,-.2)),vY)*t.g);
  o=fin(c*vA.a+vA.rgb);
}
#endif`,jc=class{constructor(t,e,i,n,r,a,o={}){this.near=e,this.mid=i,this.m=n,this.q=a;let l=this.GN=a.grid,c=this.R0=a.r0,A=new ni,h=[],d=[];for(let B=0;B<=l;B++)for(let S=0;S<=l;S++)h.push(S/l,B/l);for(let B=0;B<l;B++)for(let S=0;S<l;S++){let b=B*(l+1)+S,Q=b+1,T=b+l+1,R=T+1;S+B&1?d.push(b,T,Q,Q,T,R):d.push(b,T,R,b,R,Q)}A.setAttribute("aG",new Vt(new Float32Array(h),2)),A.setAttribute("position",new Vt(new Float32Array(l+1<<0?(l+1)*(l+1)*3:3),3)),A.setIndex(d);let u={...r.lamp?{LAMP:1}:{},...r.rock?{ROCK:1}:{}};this.cs=n.near[4]||1;let f=(B,S,b,Q)=>{let T=A.clone(),R=new De(new Float32Array(1250*4),4);R.setUsage(Pi),T.setAttribute("iN",R),T.instanceCount=0;let L={...t.u,tH:{value:b},uBox:{value:new Wt(B[0],B[1],1/B[2],1/B[3])},uDim:{value:new ht(...S)},uAnchor:{value:new ht(n.near[0]-6144,n.near[1]-6144)},uGN:{value:l},uR0:{value:c},uEye:t.u.uEye},F=new Xt({glslVersion:le,uniforms:L,vertexShader:zt+WE,fragmentShader:zt+(a.stable&&Q?_g:wg),defines:{...Q?{NEAR:1,...u}:r.rock?{ROCK:1}:{},...a.stable?{FIXED_SNOW:1}:{}}}),N=new kt(T,F);return N.frustumCulled=!1,N.renderOrder=Q?2:3,N},[I,p,g,C]=n.near,[v,x,_,y]=n.mid;this.tHN=Xc(e),this.tHM=Xc(i),this.A=f([I,p,g,C],[e.w,e.h],this.tHN,!0),this.B=f([v,x,_*y,_*y],[i.w,i.h],this.tHM,!1),Object.assign(this.A.material.uniforms,{uArrival:{value:new Wt(99999,99999,0,0)},uRampCount:{value:0},uRamps:{value:Array.from({length:4},()=>new Wt)},tN:{value:null},tS:{value:r.sun},tK:{value:r.mask},tD:{value:r.detail},tDH:{value:r.detailh},tL:{value:r.lane},tSpk:{value:r.spark},uDisp:{value:1},uSR:{value:n.sunR},uSN:{value:o.sn||0},uSBox:{value:new Wt(n.sunbox[0],n.sunbox[2],1/(n.sunbox[1]-n.sunbox[0]),1/(n.sunbox[3]-n.sunbox[2]))},uGroom:{value:new ht(1,0)},tLm:{value:r.lamp||null},uLr:{value:n.lampRange||1}});let m={value:new ht(...o.win||[1590,1700])},E={value:new P(...o.rock||[.2,.19,.18])};Object.assign(this.A.material.uniforms,{uWin:m,tR:{value:r.rock||null},uRock:E}),this.B.material.uniforms.uRock=E,this.B.material.uniforms.tR={value:r.rock||null},this.B.material.uniforms.uNb={value:new Wt(I,p,I+g,p+C)},this.B.material.uniforms.tM={value:r.mid},this.B.material.uniforms.tD={value:r.detail},this.group=new Ue,this.group.add(this.A,this.B),this.rng=this.pyramid()}makeNormals(t,e){let i=t.getContext(),{near:n,tHN:r}=this,a=n.w,o=n.h;t.initTexture(r),t.initTexture(e);let l=g=>t.properties.get(g).__webglTexture,c=(g,C)=>{let v=i.createShader(g);if(i.shaderSource(v,C),i.compileShader(v),!i.getShaderParameter(v,i.COMPILE_STATUS))throw new Error(i.getShaderInfoLog(v));return v},A=i.createProgram();i.attachShader(A,c(i.VERTEX_SHADER,`#version 300 es
      out vec2 v;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1);v=q*2.;gl_Position=vec4(q*4.-1.,0.,1.);}`)),i.attachShader(A,c(i.FRAGMENT_SHADER,`#version 300 es
      precision highp float;in vec2 v;out vec4 o;uniform highp sampler2D tH;uniform sampler2D tK;uniform vec2 d;uniform float ic;float H(float x,float y){vec2 r=textureLod(tH,v+vec2(x,y)*d,0.).rg;return r.x+r.y;}
      void main(){float gx=(H(1.,0.)-H(-1.,0.))*.375+(H(1.,1.)-H(-1.,1.)+H(1.,-1.)-H(-1.,-1.))*.0625,gz=(H(0.,1.)-H(0.,-1.))*.375+(H(1.,1.)-H(1.,-1.)+H(-1.,1.)-H(-1.,-1.))*.0625;gx*=ic;gz*=ic;float l=inversesqrt(gx*gx+gz*gz+1.);o=vec4(-gx*l*.5+.5,-gz*l*.5+.5,texture(tK,v).r,1.);}`)),i.linkProgram(A);for(let g of i.getAttachedShaders(A)||[])i.deleteShader(g);if(!i.getProgramParameter(A,i.LINK_STATUS)){let g=i.getProgramInfoLog(A);throw i.deleteProgram(A),Error("\u96EA\u9762\u306E\u6E96\u5099\u306B\u5931\u6557\u3057\u307E\u3057\u305F "+g)}t.resetState();let h=i.createTexture(),d=Math.floor(Math.log2(Math.max(a,o)))+1;i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,h),i.texStorage2D(i.TEXTURE_2D,d,i.RGB10_A2,a,o);let u=i.createFramebuffer();i.bindFramebuffer(i.FRAMEBUFFER,u),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,h,0),i.useProgram(A),i.activeTexture(i.TEXTURE0),i.bindTexture(i.TEXTURE_2D,l(r)),i.activeTexture(i.TEXTURE1),i.bindTexture(i.TEXTURE_2D,l(e)),i.uniform1i(i.getUniformLocation(A,"tH"),0),i.uniform1i(i.getUniformLocation(A,"tK"),1),i.uniform2f(i.getUniformLocation(A,"d"),1/a,1/o),i.uniform1f(i.getUniformLocation(A,"ic"),1/this.cs),i.viewport(0,0,a,o),i.disable(i.DEPTH_TEST),i.disable(i.CULL_FACE),i.disable(i.BLEND);let f=i.createVertexArray();i.bindVertexArray(f),i.drawArrays(i.TRIANGLES,0,3),i.activeTexture(i.TEXTURE2),i.bindTexture(i.TEXTURE_2D,h),i.generateMipmap(i.TEXTURE_2D),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR_MIPMAP_LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE);let I=i.getExtension("EXT_texture_filter_anisotropic");I&&i.texParameterf(i.TEXTURE_2D,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(this.q.aniso,i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT))),i.deleteFramebuffer(u),i.deleteVertexArray(f),i.deleteProgram(A),t.resetState();let p=this.A.material.uniforms.tN.value=new Xs(h);p.addEventListener("dispose",()=>{p.sourceTexture&&(i.deleteTexture(p.sourceTexture),p.sourceTexture=null)})}pyramid(){let{near:t,mid:e}=this,i=(n,r)=>{let a=n.w/r|0,o=n.h/r|0,l=new Float32Array(a*o).fill(1e9),c=new Float32Array(a*o).fill(-1e9);for(let A=0,h=0;A<n.h;A++)for(let d=0;d<n.w;d++,h++){let u=(A/r|0)*a+(d/r|0),f=n.H[h];f<l[u]&&(l[u]=f),f>c[u]&&(c[u]=f)}return{w:a,h:o,a:l,b:c}};return{n:i(t,32),m:i(e,16)}}range(t,e,i,n){let r=n?this.rng.n:this.rng.m,a=n?this.m.near:this.m.mid,o=n?32*this.cs:128,l=Math.max(0,Math.floor((t-a[0])/o)),c=Math.max(0,Math.floor((e-a[1])/o)),A=Math.min(r.w-1,Math.ceil((t+i-a[0])/o)-1),h=Math.min(r.h-1,Math.ceil((e+i-a[1])/o)-1),d=1e9,u=-1e9;A<l&&(A=l),h<c&&(h=c),l=Math.min(l,r.w-1),c=Math.min(c,r.h-1);let f=Math.max(1,A-l>>3);for(let I=c;I<=h;I+=f)for(let p=l;p<=A;p+=f){let g=I*r.w+p;r.a[g]<d&&(d=r.a[g]),r.b[g]>u&&(u=r.b[g])}return[d,u]}update(t,e,i,n){let r=this.A.material.uniforms,a=0;for(let m of n||[])(m.x-t.x)**2+(m.z-t.z)**2<280**2&&a<4&&r.uRamps.value[a++].set(m.x,m.z,m.fx,m.fz);r.uRampCount.value=a;let o=this.A.geometry.attributes.iN,l=this.B.geometry.attributes.iN,c=0,A=0,[h,d,u,f]=this.m.near,I=this.R0,p=t.x,g=t.z,C=this,v=(m,E,B,S,b)=>{for(let Q=0;Q<i.length;Q++){let T=i[Q],R=T.normal,L=(R.x>0?m+B:m)-e.x,F=(R.y>0?b:S)-e.y,N=(R.z>0?E+B:E)-e.z;if(R.x*L+R.y*F+R.z*N+T.constant<0)return!1}return!0},x=(m,E,B,S)=>{let b=m>=h-.5&&E>=d-.5&&m+B<=h+u+.5&&E+B<=d+f+.5,Q=m>=h+u-.5||E>=d+f-.5||m+B<=h+.5||E+B<=d+.5;if(B<=2048){let F=C.range(m,E,B,b);if(!v(m,E,B,F[0]-3,F[1]+3))return}let T=Math.max(m-p,0,p-m-B),R=Math.max(E-g,0,g-E-B),L=Math.hypot(T,R);if(S>0&&!(b||Q)||(C.q.stable?S>1&&L<I*2**(S-1)+39:S>(b?C.q.name==="phone"?-2:-3:0)&&L<I*2**(S-1))){let F=B/2;x(m,E,F,S-1),x(m+F,E,F,S-1),x(m,E+F,F,S-1),x(m+F,E+F,F,S-1);return}b?(c<1250&&o.setXYZW(c++,m,E,B,S),A<1250&&(m<h+.5||E<d+.5||m+B>h+u-.5||E+B>d+f-.5)&&l.setXYZW(A++,m,E,B,S)):A<1250&&(S>=3||!0)&&l.setXYZW(A++,m,E,B,S)},_=12,y=4*2**_;x(h-3*2048,d-3*2048,y,_),this.A.geometry.instanceCount=c,this.B.geometry.instanceCount=A,o.clearUpdateRanges?.(),o.addUpdateRange?.(0,c*4),l.clearUpdateRanges?.(),l.addUpdateRange?.(0,A*4),o.needsUpdate=l.needsUpdate=!0,this.count=[c,A]}};function bg(s,t,e,i,n,r,a){let[o,l,c,A]=i.hero,h=t.x.length,d=new Float32Array(3*h);for(let p=0;p<h;p++)d[3*p]=o+t.x[p]/20,d[3*p+1]=1500+t.y[p]/20,d[3*p+2]=l+t.z[p]/20;let u=new Ee;u.setAttribute("position",new Vt(d,3)),u.setIndex(new Vt(t.i,1));let f={...s.u,tM:{value:e},tD:{value:n},tR:{value:a},uBox:{value:new Wt(o,l,1/c,1/A)},uRock:{value:new P(...r.rock||[.2,.19,.18])}},I=new kt(u,new Xt({glslVersion:le,uniforms:f,defines:{ROCK:1},vertexShader:zt+"out vec3 vR;out vec2 vW;out vec4 vA;out float vY;out float vD;out vec3 vV;void main(){vec3 r=position-uO;vR=r;vW=position.xz;vY=position.y;vec3 e=r-cameraPosition;vV=e;vD=length(e);vA=air(e,vY,cameraPosition.y+uO.y);gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+wg}));return I.frustumCulled=!1,I.renderOrder=3,I}fi();ls();ga();function Tg(s,t,e,i,n){let r=new Ao(1,5),a=new Xt({glslVersion:le,uniforms:{...s.u,tY:{value:t},tYb:{value:n},uDisc:{value:new P(...e.disc)},uR:{value:new Wt(1/e.skyRows,e.skyRange,e.sunSize||1,e.starGain||0)},tPn:{value:i||null},uPn:{value:new Wt(...(e.pano||[0,1,0,1]).slice(0,4))},uPc:{value:new ht(...e.pano?.slice(4)||[0,0])}},side:ai,depthWrite:!1,depthTest:!0,defines:i?{PANO:1}:{},vertexShader:zt+"out vec3 v;void main(){v=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;gl_Position.z=p.w*.999999;}",fragmentShader:zt+`in vec3 v;out vec4 o;uniform sampler2D tY,tYb;uniform vec4 uR;uniform vec3 uDisc;uniform sampler2D tPn;uniform vec4 uPn;uniform vec2 uPc;
    void main(){vec3 d=normalize(v);float az=atan(d.x,-d.z)/6.2831853,el=asin(clamp(d.y,-1.,1.));vec2 uv=vec2(fract(az),(.5-el/3.14159265)*uR.x);
      vec2 dx=dFdx(uv),dy=dFdy(uv);if(abs(dx.x)>.5)dx.x=0.;if(abs(dy.x)>.5)dy.x=0.;vec3 c=textureLod(tYb,uv,0.).rgb*exp2((textureGrad(tY,uv,dx,dy).rgb-.5)*6.);
      float ca=dot(d,uDisc),r=acos(clamp(ca,-1.,1.));float yc=cameraPosition.y+uO.y;
      // the sun: disc, tight glare, wide glow
      vec3 sc=uSunC/max(max(uSunC.r,uSunC.g),.001);c+=sc*(smoothstep(.0072,.0050,r)*26.+.55*exp(-r*34.)+.30*exp(-r*7.))*uR.z;
      // haze at the horizon and the cloud layer when the eye is in or under it
      float dy1=max(d.y,.012),hz=uHz.x*uHz.z*exp(-max(yc-uHz.y,0.)/uHz.z)/dy1*.55;hz=min(hz,3.);if(d.y<0.)hz=3.;float cl=uCl.z*max(clF(uCl.y+60.)-clF(yc),0.)/max(d.y,.03);if(d.y<0.)cl=mix(cl,uCl.z*max(clF(yc)-clF(uCl.x-60.),0.)/max(-d.y,.03),step(.5,above(yc)))+(1.-above(yc))*6.;
      float g=pow(max(ca*.5+.5,0.),6.);vec3 hc=mix(uHzA,uHzB,g*uHz.w)*above(yc)+uLow*.9*(1.-above(yc));vec3 cc=cloudCol(min(yc+30.,uCl.y),g);float t=exp(-min(hz+cl,30.));
      vec3 f=(hc*hz+cc*cl)/(hz+cl+1e-6);float un=1.-above(yc);if(un>0.){vec2 q=d.xz/(abs(d.y)+.22);float n=texture(tY,q*.021+.5).g*.5+texture(tY,q.yx*.057+.2).g*.5;float w=exp(-max(d.y,0.)*5.);vec3 u=uLow*(.80+.34*(1.-w)+(n-.5)*.95*(1.-w))+uClB*vec3(.62,.36,.26)*w*pow(max(dot(normalize(d.xz+1e-4),normalize(uSun.xz)),0.),3.)*.34;f=mix(f,u,un);}
      vec3 q0=c*t+f*(1.-t);
#ifdef PANO
      {vec2 e=cameraPosition.xz+uO.xz-uPc,dh=normalize(d.xz+1e-6);float b=dot(e,dh),s=-b+sqrt(max(b*b-dot(e,e)+uPn.y*uPn.y,0.));vec2 h=e+dh*s;float te=(yc+s*d.y/max(length(d.xz),1e-4)-uPn.x)/uPn.y;vec2 u=vec2(fract(atan(h.x,-h.y)/6.2831853),(uPn.w-te)/(uPn.w-uPn.z));vec2 ux=dFdx(u),uy=dFdy(u);if(abs(ux.x)>.5)ux.x=0.;if(abs(uy.x)>.5)uy.x=0.;
        if(u.y>0.){vec4 m=textureGrad(tPn,vec2(u.x,min(u.y,.985)),ux,uy);q0=mix(q0,m.rgb*m.rgb*4.,m.a*(1.-smoothstep(.96,1.25,u.y)));}}
#endif
      o=fin(q0);}`}),o=new kt(r,a);return o.frustumCulled=!1,o.renderOrder=20,o}function Rg(s,t){let e=t.x.length,i=new Float32Array(e*3),n=new Uint8Array(e*4);for(let l=0;l<e;l++)i[3*l]=t.x[l]*4,i[3*l+1]=t.y[l]/4,i[3*l+2]=t.z[l]*4,n[4*l]=t.l[l],n[4*l+1]=t.a[l],n[4*l+3]=255;let r=new Ee;r.setAttribute("position",new Vt(i,3)),r.setAttribute("aC",new Vt(n,4,!0)),r.setIndex(new Vt(t.i,1));let a=new Xt({glslVersion:le,uniforms:s.u,side:be,vertexShader:zt+`in vec4 aC;out vec4 vA;out vec3 vC;void main(){vec3 r=position-uO;vec3 e=r-cameraPosition;float d=length(e);vA=air(e,position.y,cameraPosition.y+uO.y);vec3 v=e/d;
    vec3 alb=mix(vec3(.16,.17,.21),vec3(.9,.92,.95),aC.y);vC=alb*(uSunC*aC.x*1.15*sunAt(position.y)+amb(normalize(vec3(-v.x*.5,.8,-v.z*.5)),position.y)*.85);vec4 p=projectionMatrix*viewMatrix*vec4(r,1.);gl_Position=p;gl_Position.z=min(p.z,p.w*.99999);}`,fragmentShader:zt+"in vec4 vA;in vec3 vC;out vec4 o;void main(){o=fin(vC*vA.a+vA.rgb);}"}),o=new kt(r,a);return o.frustumCulled=!1,o.renderOrder=15,o}function Dg(s,t,e,i,n){let r=[],o=0,l=26;for(;o<95e3;)r.push(o),o+=l,l=Math.max(26,o*.036);let c=[],A=[];r.forEach((v,x)=>{for(let _=0;_<168;_++){let y=(_+(x&1)*.5)/168*Math.PI*2;c.push(Math.cos(y)*v,0,Math.sin(y)*v)}});for(let v=0;v<r.length-1;v++)for(let x=0;x<168;x++){let _=v*168+x,y=v*168+(x+1)%168,m=_+168,E=y+168;v&1?A.push(_,y,m,y,E,m):A.push(_,E,m,_,y,E)}let h=new Ee;h.setAttribute("position",new Vt(new Float32Array(c),3)),h.setIndex(new Vt(new Uint32Array(A),1));let[d,u,f,I]=i.mid,p=Us(e,256,256,Ri,Kt,{wrap:!0,mips:!0}),g=new Xt({glslVersion:le,uniforms:{...s.u,tC:{value:t},tCh:{value:p},tHM:{value:n},uM:{value:new Wt(d,u,1/(f*I),1/(f*I))},uTile:{value:i.cloudTile},uAmp:{value:i.cloudAmp||150},uCe:s.u.uEye,uCs:{value:i.cs||1}},transparent:!0,depthWrite:!1,side:be,vertexShader:zt+`uniform sampler2D tCh;uniform float uTile,uAmp;uniform vec3 uCe;out vec4 vA;out vec2 vW;out float vY,vD,vK;out vec3 vV;
    void main(){vec2 c=floor(uCe.xz/52.)*52.;vec2 w=position.xz+c;float l=length(position.xz);vec2 dr=vec2(-.93,.36)*uT*2.2;float lod=max(0.,log2(max(l*.036,26.)/35.));
      vec2 st=(w+dr)/uTile;
      float h=textureLod(tCh,st,lod).r;
      if(uAmp>300.){
        float an=textureLod(tCh,mat2(1.67,-2.32,2.32,1.67)*st+.3,lod+1.25).r;
        h=.94*h+.46*an-.2;
      }
      float y=uCl.y+(h-.52)*uAmp-l*l/(2.*7.4e6);
      vec3 r=vec3(w.x,y,w.y)-uO,e=r-cameraPosition;vV=e;vD=length(e);vW=w+dr;vY=y;vec3 q=e;vA=air(e,max(y,uCl.y+40.),max(cameraPosition.y+uO.y,uCl.y+40.));vK=1.;vec4 p=projectionMatrix*viewMatrix*vec4(r,1.);gl_Position=p;gl_Position.z=min(p.z,p.w*.99999);}`,fragmentShader:zt+`uniform sampler2D tC;uniform highp sampler2D tHM;uniform vec4 uM;uniform float uTile,uCs;uniform vec3 uCe;in vec4 vA;in vec2 vW;in float vY,vD,vK;in vec3 vV;out vec4 o;
    void main(){vec4 t=texture(tC,vW/uTile),t2=texture(tC,vW.yx/uTile*3.7+.3);vec3 v=vV/vD;float g=pow(max(dot(v,uSun),0.),5.);
      float s=t.r*(.72+.56*t2.r/.35*.5),k=t.g*(.8+.2*t2.g/.55);s*=mix(1.,.45+1.05*smoothstep(.25,.8,t.b),step(1.01,uCs));k*=mix(1.,.66+.55*t.b,step(1.01,uCs));vec3 c=uSunC*s*uCs*(1.05+1.5*g)+amb(normalize(vec3(-v.x*.3,1.,-v.z*.3)),uCl.y+40.)*k*.98;
      if(uCs>1.01){
        vec2 st=vW/uTile;
        vec3 band=texture(tC,mat2(.81,-1.72,1.72,.81)*st+(t2.bg-.5)*.072).rgb;
        vec3 whorl=texture(tC,mat2(-4.6,5.1,-5.1,-4.6)*st+.18+band.gb*.07).rgb;
        float towers=smoothstep(.13,.86,.52*t.b+.31*band.b+.29*whorl.b);
        float bright=clamp(.19+1.04*band.r+.55*whorl.r,.31,1.56);
        vec3 ice=mix(vec3(.47,.65,.99),vec3(1.41,1.3,1.16),towers);
        vec3 glow=ice*(.58+bright*.72+.31*g)+uSunC*.11*whorl.g;
        c=mix(c,glow,.68)*(1.+(whorl.b-.5)*.34);
        c=mix(c,vec3(.92,1.07,1.28),smoothstep(10500.,28500.,vD)*.68);
      }
      vec2 u=(vW-vec2(-.93,.36)*uT*2.2-uM.xy)*uM.zw;float a=1.;if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec2 h=textureLod(tHM,u,0.).rg;float q=vY-(h.x+h.y);a=smoothstep(-4.,34.,q+(t.b-.5)*26.);}
      float yc=cameraPosition.y+uO.y;a*=smoothstep(14.,120.,vD)*smoothstep(-6.,34.,yc-max(vY,uCl.y-12.));if(a<.004)discard;o=fin(c*vA.a+vA.rgb);o.a=a;}`});g.forceSinglePass=!0;let C=new kt(h,g);return C.frustumCulled=!1,C.renderOrder=30,C}var qE="5.919,7.41,.5,2;5.242,-8.2,.13,0;5.419,6.35,1.64,0;5.533,-.3,2.23,0;5.604,-1.2,1.69,0;5.679,-1.94,1.77,0;5.796,-9.67,2.06,0;5.585,9.93,3.3,0;5.59,-5.91,2.77,0;5.408,-2.4,3.35,0;4.83,6.96,3.19,1;4.853,5.6,3.7,0;4.904,2.44,3.7,0;6.752,-16.72,-1.46,0;6.378,-17.96,1.98,0;6.977,-28.97,1.5,0;7.14,-26.39,1.83,1;7.402,-29.3,2.45,0;6.338,-30.06,3,0;7.655,5.22,.34,1;7.453,8.29,2.9,0;7.755,28.03,1.14,2;7.577,31.89,1.58,0;6.629,16.4,1.93,0;6.732,25.13,3,1;6.383,22.51,2.87,2;6.248,22.51,3.3,2;7.335,21.98,3.5,1;4.599,16.51,.85,2;5.438,28.61,1.65,0;3.791,24.11,2.87,0;5.627,21.14,3,0;4.478,15.87,3.4,0;4.33,15.63,3.65,1;4.477,19.18,3.5,1;4.382,17.54,3.76,1;4.011,12.49,3.4,0;3.819,24.05,3.6,0;3.748,24.11,3.7,0;3.763,24.37,3.87,0;3.772,23.95,4.1,0;3.753,24.47,4.3,0;3.82,24.14,5,0;5.278,46,.08,1;5.992,44.95,1.9,0;5.995,37.21,2.65,0;4.95,33.17,2.69,2;5.033,43.82,3,1;5.109,41.23,3.2,0;3.405,49.86,1.79,1;3.136,40.96,2.1,0;3.902,31.88,2.85,0;3.964,40.01,2.9,0;3.08,53.51,2.9,1;3.715,47.79,3,0;.675,56.54,2.24,2;.153,59.15,2.28,1;.945,60.72,2.15,0;1.43,60.24,2.68,0;1.907,63.67,3.35,0;.14,29.09,2.07,0;1.162,35.62,2.07,2;2.065,42.33,2.1,2;2.12,23.46,2,2;1.911,20.81,2.6,0;.727,-17.99,2.04,1;3.038,4.09,2.54,2;5.131,-5.09,2.8,0;3.967,-13.51,2.97,2;5.545,-17.82,2.58,1;5.471,-20.76,2.84,1;5.661,-34.07,2.65,0;9.46,-8.66,1.98,2;10.139,11.97,1.36,0;11.818,14.57,2.14,0;10.333,19.84,2,2;11.235,20.52,2.56,0;9.764,23.77,3,1;10.122,16.76,3.5,0;10.278,23.42,3.4,1;11.062,61.75,1.79,1;11.031,56.38,2.37,0;11.897,53.69,2.44,0;12.257,57.03,3.3,0;12.9,55.96,1.77,0;13.399,54.93,2.27,0;13.792,49.31,1.86,0;2.53,89.26,1.98,1;14.845,74.16,2.08,2;15.346,71.83,3,0;21.31,62.59,2.5,0;20.69,45.28,1.25,0;.22,15.18,2.8,0;23.079,15.21,2.5,0;23.063,28.08,2.4,2;8.275,9.19,3.5,2";function Qg(s,t){let e=qE.split(";").map(u=>u.split(",").map(Number)),i=Math.PI/180,n=t.lat*i,r=20270115,a=()=>(r=r*16807%2147483647)/2147483647,o=[],l=[],c=(u,f,I,p,g)=>{let C=[[.8,.9,1.18],[1,1,1.02],[1.12,.9,.72]][g],v=Math.min(1,Math.pow(10,-.4*(p-2.6)));o.push(u,f,I),l.push(C[0],C[1],C[2],p)};for(let[u,f,I,p]of e){let g=(t.lst-u)*15*i,C=f*i,v=Math.sin(C)*Math.sin(n)+Math.cos(C)*Math.cos(n)*Math.cos(g),x=Math.asin(v),_=Math.atan2(-Math.cos(C)*Math.sin(g),Math.sin(C)*Math.cos(n)-Math.cos(C)*Math.sin(n)*Math.cos(g));x<.02||c(Math.sin(_)*Math.cos(x),v,-Math.cos(_)*Math.cos(x),I,p)}let A=o.length/3;for(let u=0;u<t.n;u++){let f=.03+.97*a(),I=a()*6.2831853,p=Math.sqrt(1-f*f),g=5.9-2.5*Math.pow(a(),2.6)*1.02,C=a();c(Math.sin(I)*p,f,Math.cos(I)*p,g,C<.45?0:C<.8?1:2)}let h=new Ee;h.setAttribute("position",new ee(o,3)),h.setAttribute("aC",new ee(l,4));let d=new Wa(h,new Xt({glslVersion:le,uniforms:{...s.u,uPx:{value:1}},transparent:!0,depthWrite:!1,blending:go,vertexShader:zt+`in vec4 aC;out vec3 vC;uniform float uPx;void main(){vec3 d=position;float el=d.y,m=aC.w,f=pow(10.,-.4*(m-2.));float tw=1.+(.10+.42*exp(-el*5.))*sin(uT*(5.+3.*fract(m*7.3+d.x*91.))+d.x*400.)*.8;
      float near=1.-.75*exp(-max(1.-dot(d,uSun),0.)*26.);float s=2.5+1.9*pow(min(f,9.),.42);vC=aC.xyz*min(1.3,.24+.70*pow(f,.60))*tw*near*smoothstep(.035,.20,el);gl_PointSize=s*uPx;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(d*100.,1.);gl_Position=p;gl_Position.z=p.w*.99999;}`,fragmentShader:"precision highp float;in vec3 vC;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float a=exp(-r*3.6)*(1.-r);o=vec4(vC*a*1.35,1.);}"}));return d.frustumCulled=!1,d.renderOrder=21,d.onBeforeRender=(u,f,I)=>{let p=I.viewport,g=p&&p.w?p.w:u.domElement.height;d.material.uniforms.uPx.value=Math.max(1,g/900),d.material.uniformsNeedUpdate=!0},d}fi();ls();var $c=`
in vec4 iA,iB;out vec2 vU;out vec3 vN,vV;out vec4 vA;out float vD,vY,vSh,vF;
`,tA=class{constructor(t,e,i,n,r,a,o,l={}){this.q=a,this.n=i.n,this.group=new Ue,this.meshes=[];let c=[10,40,140,380,900],A=zt+$c+`in vec3 aP;in vec2 aU;in vec3 aNr;uniform vec4 uFade;uniform sampler2D tN;uniform vec4 uBox;
      void main(){float s=iA.w,a=iB.w;float c=cos(a),n=sin(a);vec3 p=vec3(aP.x*c-aP.z*n,aP.y,aP.x*n+aP.z*c)*s;
        vec2 gr=(textureLod(tN,(iA.xz-uBox.xy)*uBox.zw,1.).xy-.5)*2.;p.y-=dot(p.xz,gr)/sqrt(max(1.-dot(gr,gr),.1))*(1.-smoothstep(.2,3.6*s,p.y));   // the skirt of snow follows the slope
        vN=vec3(aNr.x*c-aNr.z*n,aNr.y,aNr.x*n+aNr.z*c);vec3 w=iA.xyz-uO+p,e=w-cameraPosition;vV=e;vD=length(e);vY=w.y+uO.y;vU=aU;vSh=smoothstep(-.35,.45,p.y-iB.x);vA=air(e,vY,cameraPosition.y+uO.y);vF=aP.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,h=zt+Do+`uniform sampler2D tB,tD;in vec2 vU;in vec3 vN,vV;in vec4 vA;in float vD,vY,vSh,vF;out vec4 o;uniform vec2 uEnc;uniform vec4 uZen;
      void main(){if(vD<.55&&ign(gl_FragCoord.xy)>smoothstep(.20,.55,vD))discard;vec4 t=texture(tB,vU);vec3 V=-vV/vD,N=normalize(vN);float ab=above(vY);
        // fine relief on top of the baked light, only where you can see it
        float f=1.-smoothstep(4.,20.,vD),r=1.;if(f>0.){vec3 p=vec3(vV+cameraPosition+uO);vec3 b=pow(abs(N),vec3(4.));b/=b.x+b.y+b.z;vec4 a=texture(tD,p.zy/1.9)*b.x+texture(tD,p.xz/1.9)*b.y+texture(tD,p.xy/1.9)*b.z;vec2 q=a.zw*2.-1.;r=1.+(q.x*.6-q.y*.5)*f*.7;}
        float sun=t.a*uEnc.y*vSh*sunAt(vY);vec3 sk=mix(uLow*1.15*(t.g*uEnc.x)/max(uSH[0].g+.55*uSH[2].g,.05),t.rgb*uEnc.x*uAmb,ab);
        vec3 ch=t.rgb*uZen.rgb;ch/=max(max(ch.r,ch.g),max(ch.b,.001));float ic=uZen.a*smoothstep(.03,.20,ch.b-ch.r);vec3 tn=mix(vec3(1.),ch,uZen.a*mix(.35,1.-.34*ic,step(0.,ch.b-ch.r)));
        if(ic>.01){vec3 p=vV+cameraPosition+uO;vec4 a=texture(tD,p.xz/9.+p.y*.013),b=texture(tD,vec2(p.x+p.z,p.y*3.1)/7.);float ly=sin(p.y*7.+(a.x-.5)*9.)*.5+.5,near1=1.-smoothstep(25.,90.,vD);r*=1.+ic*near1*((ly-.5)*.16+(b.x-.5)*.42);tn=mix(tn,vec3(1.),ic*near1*.30*ly);sk=mix(sk,vec3(dot(sk,vec3(.3,.5,.2)))*vec3(.93,1.,1.07),ic*.30);}float rim=pow(1.-max(dot(N,V),0.),3.)*pow(max(dot(-V,uSun),0.),3.)*smoothstep(.10,.32,t.g*uEnc.x);               // light coming through thin edges
        float sp=vD<40.?glint(vec2(vU*62.),V,vD)*(1.-smoothstep(22.,40.,vD)):0.;
        vec3 c=uSunC*tn*(sun*mix(1.,r,.9)+rim*.30*vSh*sunAt(vY)+sp*sun*2.2)+sk*mix(1.,r,.45);
        // drifted snow lies against the foot of ice and rock
        if(uZen.a>.5){vec2 g=texture(tD,(vV+cameraPosition+uO).xz/2.3).xy;float kf=1.-smoothstep(.12,.95,vF+(g.x-.5)*.9);if(kf>0.){float up=.55+.45*N.y;c=mix(c,vec3(.93,.95,.97)*(uSunC*vSh*sunAt(vY)*max(dot(normalize(N+vec3(0.,1.3,0.)),uSun),0.)*smoothstep(.02,.16,t.a)+amb(normalize(N+vec3(0.,1.2,0.)),vY)*(.72+.2*up)),kf);}}o=fin(c*vA.a+vA.rgb);}`;this.mat=new Xt({glslVersion:le,uniforms:{...t.u,tB:{value:n},tD:{value:t.detail},tSpk:{value:t.spark},uEnc:{value:new ht(i.enc[0],i.enc[1])},uFade:{value:new Wt},tN:o.tN,uBox:o.uBox,uZen:{value:new Wt(1/(l.zen?.[0]||1),1/(l.zen?.[1]||1),1/(l.zen?.[2]||1),l.rock?1:0)}},vertexShader:A,fragmentShader:h}),this.L=[];for(let f=0;f<5;f++){let I=[];for(let p=0;p<this.n;p++){let g=i.lod[f][p],C=new ni,v=new Float32Array(g.vc*3),x=new Float32Array(g.vc*3),_=new Float32Array(g.vc*2);for(let B=0;B<g.vc;B++){let S=g.v0+B;for(let b=0;b<3;b++)v[3*B+b]=e.p[3*S+b]/2048,x[3*B+b]=e.n[3*S+b]/127;_[2*B]=e.u[2*S]/65535,_[2*B+1]=e.u[2*S+1]/65535}C.setAttribute("position",new Vt(v,3)),C.setAttribute("aP",C.attributes.position),C.setAttribute("aNr",new Vt(x,3)),C.setAttribute("aU",new Vt(_,2)),C.setIndex(new Vt(e.t.slice(g.t0,g.t0+g.tc),1));let y=new De(new Float32Array(c[f]*4),4),m=new De(new Float32Array(c[f]*4),4);y.setUsage(Pi),m.setUsage(Pi),C.setAttribute("iA",y),C.setAttribute("iB",m),C.instanceCount=0;let E=new kt(C,this.mat);E.frustumCulled=!1,E.renderOrder=1,E.visible=!1,this.group.add(E),I.push({o:E,A:y,B:m,n:0,cap:c[f],tri:g.tc/3})}this.L.push(I)}let d=new ni;d.setAttribute("position",new Vt(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),d.setIndex([0,1,2,2,1,3]);let u=a.imp;this.IA=new De(new Float32Array(u*4),4),this.IB=new De(new Float32Array(u*4),4),d.setAttribute("iA",this.IA),d.setAttribute("iB",this.IB),d.instanceCount=0,this.im=new Xt({glslVersion:le,uniforms:{...t.u,tI:{value:r},uEnc:{value:new ht(i.ienc[0],i.ienc[1])},uNear:{value:new ht(a.d[3]-14,a.d[3])}},alphaToCoverage:!0,side:be,vertexShader:zt+$c+`uniform vec2 uNear;
      void main(){float s=iA.w;vec3 c=iA.xyz-uO,d=cameraPosition-c;float hd=length(d.xz);vec2 f=d.xz/hd,r=vec2(f.y,-f.x);float el=atan(d.y-4.*s,hd);float az=atan(d.x,-d.z)-iB.w,k=floor(fract(az/6.2831853+1.)*16.+.5+(iB.y-.5)*.5);k=mod(k,16.);float row=el>.24?1.:0.;
        vec3 w=c+vec3(r.x,0.,r.y)*position.x*4.3*s;w.y+=(position.y*8.6-.45)*s;vec3 e=w-cameraPosition;vD=length(e);vV=e;vY=w.y+uO.y;vN=vec3(0.);
        float vr=iB.z,cl=mod(k,16.);vec2 cell=vec2(mod(vr,2.)*16.+cl,floor(vr/2.)*2.+row);vU=(cell+vec2(.5+position.x*.496,.5-(position.y-.5)*.992))/vec2(32.,10.);vSh=smoothstep(-.5,.6,position.y*8.6*s-.4-iB.x);vA=air(e,vY,cameraPosition.y+uO.y);vF=smoothstep(uNear.x,uNear.y,vD);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hd<uNear.x-6.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:zt+"uniform sampler2D tI;uniform vec2 uEnc;in vec2 vU;in vec3 vN,vV;in vec4 vA;in float vD,vY,vSh,vF;out vec4 o;void main(){vec4 t=texture(tI,vU);float a=t.b;a=(a-.5)/max(fwidth(a),.001)+.5;if(a<.02)discard;float sun=t.r*uEnc.y*vSh*sunAt(vY);vec3 V=-vV/vD;vec3 am=mix(uLow*1.15,skyL(normalize(vec3(V.x*.7,.35,V.z*.7)))*1.02,above(vY))*t.g*uEnc.x;vec3 c=(uSunC*sun+am)*mix(vec3(.60,.88,1.02),vec3(1.),t.a);o=fin(c*vA.a+vA.rgb);o.a=clamp(a,0.,1.)*vF;}"}),this.imp=new kt(d,this.im),this.imp.frustumCulled=!1,this.imp.renderOrder=4,this.group.add(this.imp),this.last=[1e9,1e9]}bind(t){this.F=t}update(t,e,i){let n=this.F,r=this.q,a=r.d,o=this.L;for(let C of o)for(let v of C)v.n=0;let l=n.cw,c=n.ch,A=t.x-n.x0,h=t.z-n.z0,d=a[3],u=Math.max(0,Math.floor((A-d)/64)),f=Math.min(l-1,Math.floor((A+d)/64)),I=Math.max(0,Math.floor((h-d)/64)),p=Math.min(c-1,Math.floor((h+d)/64));for(let C=I;C<=p;C++)for(let v=u;v<=f;v++)for(let x=n.start[C*l+v],_=n.start[C*l+v+1];x<_;x++){if(n.k[x]>15)continue;let y=n.X[x]-t.x,m=n.Z[x]-t.z,E=Math.hypot(y,m);if(E>d)continue;let B=n.S[x],S=n.X[x]-e.x,b=n.Y[x]+3.8*B-e.y,Q=n.Z[x]-e.z,T=5.4*B,R=!0;for(let V=0;V<i.length;V++){let Z=i[V],st=Z.normal;if(st.x*S+st.y*b+st.z*Q+Z.constant<-T){R=!1;break}}if(!R)continue;let L=E<r.dh?0:E<a[0]?1:E<a[1]?2:E<a[2]?3:4,F=o[L][n.k[x]&15];if(L===0&&F.n>=F.cap&&(F=o[1][n.k[x]&15]),F.n>=F.cap)continue;let N=F.n++*4,H=F.A.array,z=F.B.array;H[N]=n.X[x],H[N+1]=n.Y[x],H[N+2]=n.Z[x],H[N+3]=B,z[N]=n.H[x],z[N+1]=n.R[x],z[N+2]=n.k[x]&15,z[N+3]=n.A[x]}let g=0;for(let C of o)for(let v of C)v.o.visible=v.n>0,v.o.geometry.instanceCount=v.n,g+=v.n*v.tri,v.n&&(v.A.clearUpdateRanges(),v.A.addUpdateRange(0,v.n*4),v.B.clearUpdateRanges(),v.B.addUpdateRange(0,v.n*4),v.A.needsUpdate=v.B.needsUpdate=!0);if(this.tri=g,Math.hypot(t.x-this.last[0],t.z-this.last[1])>40){this.last=[t.x,t.z];let C=this.IA.array,v=this.IB.array,x=r.far,_=0,y=r.imp;for(let m=0;m<n.n&&_<y;m++){if(n.k[m]>15)continue;let E=n.X[m]-t.x,B=n.Z[m]-t.z,S=E*E+B*B;if(S>x*x||S<(a[3]-70)**2||S>r.thin*r.thin&&m%3)continue;let b=_++*4;C[b]=n.X[m],C[b+1]=n.Y[m],C[b+2]=n.Z[m],C[b+3]=n.S[m]*(S>r.thin*r.thin?1.25:1),v[b]=n.H[m],v[b+1]=n.R[m],v[b+2]=n.k[m]&15,v[b+3]=n.A[m]}this.imp.geometry.instanceCount=_,this.IA.needsUpdate=this.IB.needsUpdate=!0,this.nimp=_}}};function Ng(s,t){let e=s.x.length,[i,n,r,a]=t.near,o={n:e,x0:i,z0:n,cw:r/64,ch:a/64,start:s.start,k:s.k,X:new Float32Array(e),Y:new Float32Array(e),Z:new Float32Array(e),S:new Float32Array(e),H:new Float32Array(e),R:new Float32Array(e),A:new Float32Array(e)},[l,c,A]=t.tree||[16,700,50];for(let h=0;h<e;h++)o.X[h]=i+s.x[h]/l,o.Z[h]=n+s.z[h]/l,o.Y[h]=c+s.y[h]/A-.12,o.S[h]=s.s[h]/100,o.H[h]=(s.h[h]-64)/8,o.R[h]=s.r[h]/255,o.A[h]=(o.R[h]-.5)*.42;return o}var Lg=`
vec3 woodLit(vec3 alb,vec3 N,vec3 V,float y,float sh,float lamp,float up){vec3 a=amb(N,y);a+=(1.-N.y)*.22*amb(vec3(0.,1.,0.),y);float nl=max(dot(N,uSun)*.8+.2,0.);float bk=pow(max(dot(-V,uSun),0.),3.)*.35;vec3 l=uLamp.rgb*uLamp.w*lamp*(1.-.75*up);return alb*(a+uSunC*sh*sunAt(y)*(nl+bk)+l);}
`,eA=class{constructor(t,e,i,n,r,a){this.q=a,this.group=new Ue,this.F=null;let o={...t.u,uLamp:t.u.uLamp},l=new Xt({glslVersion:le,uniforms:{...o,t:{value:n}},side:be,alphaToCoverage:!0,vertexShader:zt+$c+"in vec3 aP;in vec2 aU;in vec3 aNr;void main(){float s=iA.w,a=iB.w;float c=cos(a),n=sin(a);vec3 q=aP;float sw=smoothstep(2.,14.,q.y);q.xz+=vec2(sin(uT*1.1+iB.y*30.+q.y*.2),cos(uT*.9+iB.y*20.))*.05*sw;vec3 p=vec3(q.x*c-q.z*n,q.y,q.x*n+q.z*c)*s;vN=vec3(aNr.x*c-aNr.z*n,aNr.y,aNr.x*n+aNr.z*c);vec3 w=iA.xyz-uO+p,e=w-cameraPosition;vV=e;vD=length(e);vY=w.y+uO.y;vU=aU;vSh=smoothstep(-.5,.7,p.y-iB.x);vA=air(e,vY,cameraPosition.y+uO.y);vF=iB.z;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:zt+Lg+"uniform sampler2D t;in vec2 vU;in vec3 vN,vV;in vec4 vA;in float vD,vY,vSh,vF;out vec4 o;void main(){if(vD<.7&&ign(gl_FragCoord.xy)>smoothstep(.25,.7,vD))discard;vec4 c=texture(t,vU,-.6);float a=(c.a-.40)/max(fwidth(c.a),.001)+.5;if(a<.05)discard;vec3 V=-vV/vD,N=normalize(vN);float ao=min(1.,length(vN)*1.01);if(ao<.975)ao*=mix(.50,1.,smoothstep(-.30,.12,dot(N,V)));o=fin(woodLit(pow(c.rgb,vec3(2.2))*ao,N,V,vY,vSh,vF,0.)*vA.a+vA.rgb);o.a=clamp(a,0.,1.);}"}),c=(d,u)=>{let f=new ni,I=new Float32Array(d.vc*3),p=new Float32Array(d.vc*3),g=new Float32Array(d.vc*2);for(let _=0;_<d.vc;_++){let y=d.v0+_;for(let m=0;m<3;m++)I[3*_+m]=e.p[3*y+m]/1024,p[3*_+m]=e.n[3*y+m]/127;g[2*_]=e.u[2*y]/65535,g[2*_+1]=e.u[2*y+1]/65535}f.setAttribute("position",new Vt(I,3)),f.setAttribute("aP",f.attributes.position),f.setAttribute("aNr",new Vt(p,3)),f.setAttribute("aU",new Vt(g,2)),f.setIndex(new Vt(e.t.slice(d.t0,d.t0+d.tc),1));let C=new De(new Float32Array(u*4),4),v=new De(new Float32Array(u*4),4);C.setUsage(Pi),v.setUsage(Pi),f.setAttribute("iA",C),f.setAttribute("iB",v),f.instanceCount=0;let x=new kt(f,l);return x.frustumCulled=!1,x.renderOrder=1,x.visible=!1,this.group.add(x),{o:x,A:C,B:v,n:0,cap:u,tri:d.tc/3}};this.fir=[0,1].map(d=>i.fir[d].map(u=>c(u,d?120:36))),this.bi=[0,1].map(d=>i.birch[d].map(u=>c(u,d?160:40))),this.nf=i.fir[0].length,this.nb=i.birch[0].length;let A=new ni;A.setAttribute("position",new Vt(new Float32Array([-1,0,0,1,0,0,-1,1,0,1,1,0]),3)),A.setIndex([0,1,2,2,1,3]);let h=a.wimp;this.IA=new De(new Float32Array(h*4),4),this.IB=new De(new Float32Array(h*4),4),A.setAttribute("iA",this.IA),A.setAttribute("iB",this.IB),A.instanceCount=0,this.im=new Xt({glslVersion:le,side:be,alphaToCoverage:!0,uniforms:{...o,t:{value:r},uNear:{value:new ht(a.wd[1]-9,a.wd[1])}},vertexShader:zt+$c+`uniform vec2 uNear;out float vLm;void main(){float s=iA.w;vec3 c=iA.xyz-uO,d=cameraPosition-c;float hd=length(d.xz);vec2 f=d.xz/hd,r=vec2(f.y,-f.x);float vr=floor(iB.w),turn=fract(iB.w)*6.2831853,el=atan(d.y-7.*s,hd),row=el>.28?1.:0.;float k=mod(floor(fract((atan(d.x,-d.z)-turn)/6.2831853+1.)*16.+.5),16.);
        vec3 w=c+vec3(r.x,0.,r.y)*position.x*5.4*s;w.y+=(position.y*16.2-.6)*s;vec3 e=w-cameraPosition;vD=length(e);vV=e;vY=w.y+uO.y;vN=vec3(f.x*.6+r.x*position.x*.7,.45,f.y*.6+r.y*position.x*.7);vec2 cell=vec2(mod(vr,2.)*16.+k,floor(vr/2.)*2.+row);vU=(cell+vec2(.5+position.x*.494,.5-(position.y-.5)*.988))/vec2(32.,12.);vSh=smoothstep(-.5,.7,position.y*16.2*s-iB.x);vA=air(e,vY,cameraPosition.y+uO.y);vF=smoothstep(uNear.x,uNear.y,vD);vLm=iB.z*(1.-.6*position.y);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);if(hd<uNear.x-6.)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:zt+Lg+"uniform sampler2D t;in vec2 vU;in vec3 vN,vV;in vec4 vA;in float vD,vY,vSh,vF,vLm;out vec4 o;void main(){vec4 c=texture(t,vU);float a=(c.a-.40)/max(fwidth(c.a),.001)+.5;if(a<.05)discard;o=fin(woodLit(pow(c.rgb,vec3(2.2)),normalize(vN),-vV/vD,vY,vSh,vLm,0.)*vA.a+vA.rgb);o.a=clamp(a,0.,1.)*vF;}"}),this.imp=new kt(A,this.im),this.imp.frustumCulled=!1,this.imp.renderOrder=4,this.group.add(this.imp),this.last=[1e9,1e9]}bind(t){this.F=t}update(t,e,i){let n=this.F,r=this.q,a=r.wd;for(let I of[...this.fir,...this.bi])for(let p of I)p.n=0;let o=t.x-n.x0,l=t.z-n.z0,c=a[1],A=Math.max(0,Math.floor((o-c)/64)),h=Math.min(n.cw-1,Math.floor((o+c)/64)),d=Math.max(0,Math.floor((l-c)/64)),u=Math.min(n.ch-1,Math.floor((l+c)/64)),f=0;for(let I=d;I<=u;I++)for(let p=A;p<=h;p++)for(let g=n.start[I*n.cw+p],C=n.start[I*n.cw+p+1];g<C;g++){let v=n.k[g]>>4;if(!v)continue;let x=n.X[g]-t.x,_=n.Z[g]-t.z,y=Math.hypot(x,_);if(y>c)continue;let m=n.S[g],E=n.X[g]-e.x,B=n.Y[g]+7*m-e.y,S=n.Z[g]-e.z,b=8.6*m,Q=!0;for(let H=0;H<i.length;H++){let z=i[H],V=z.normal;if(V.x*E+V.y*B+V.z*S+z.constant<-b){Q=!1;break}}if(!Q)continue;let T=n.k[g]&15,R=v===1?this.fir[y<a[0]?0:1][T%this.nf]:this.bi[y<a[0]?0:1][T%this.nb];if(R.n>=R.cap)continue;let L=R.n++*4,F=R.A.array,N=R.B.array;F[L]=n.X[g],F[L+1]=n.Y[g],F[L+2]=n.Z[g],F[L+3]=m,N[L]=n.H[g],N[L+1]=n.R[g],N[L+2]=n.L?n.L[g]:0,N[L+3]=n.R[g]*6.2831853}for(let I of[...this.fir,...this.bi])for(let p of I)p.o.visible=p.n>0,p.o.geometry.instanceCount=p.n,f+=p.n*p.tri,p.n&&(p.A.clearUpdateRanges(),p.A.addUpdateRange(0,p.n*4),p.B.clearUpdateRanges(),p.B.addUpdateRange(0,p.n*4),p.A.needsUpdate=p.B.needsUpdate=!0);if(this.tri=f,Math.hypot(t.x-this.last[0],t.z-this.last[1])>18){this.last=[t.x,t.z];let I=this.IA.array,p=this.IB.array,g=r.wimp,C=r.wfar,v=C*C,x=(a[1]-30)**2,_=0,y=Math.max(0,Math.floor((o-C)/64)),m=Math.min(n.cw-1,Math.floor((o+C)/64)),E=Math.max(0,Math.floor((l-C)/64)),B=Math.min(n.ch-1,Math.floor((l+C)/64));for(let S=E;S<=B;S++)for(let b=y;b<=m;b++)for(let Q=n.start[S*n.cw+b],T=n.start[S*n.cw+b+1];Q<T&&_<g;Q++){let R=n.k[Q]>>4;if(!R)continue;let L=n.X[Q]-t.x,F=n.Z[Q]-t.z,N=L*L+F*F;if(N>v||N<x)continue;let H=N>v*.3;if(H&&Q&1)continue;let z=n.k[Q]&15,V=_++*4;I[V]=n.X[Q],I[V+1]=n.Y[Q],I[V+2]=n.Z[Q],I[V+3]=n.S[Q]*(H?1.18:1),p[V]=n.H[Q],p[V+1]=n.R[Q],p[V+2]=n.L?n.L[Q]:0,p[V+3]=(R===1?z%this.nf:this.nf+z%this.nb)+Math.min(.999,n.R[Q])}this.imp.geometry.instanceCount=_,this.IA.needsUpdate=this.IB.needsUpdate=!0,this.nimp=_}}};var XE={zao:{sun:[4.02,3.04,2.15],amb:.98,exp:.57,grade:[1.09,1,0,0],haze:[3e-5,1250,900,.95],hzA:[.4,.46,.66],hzB:[1.45,.86,.5],clA:[.115,.155,.235],clB:[.66,.52,.5],low:[.236,.315,.46],glow:[.15,.092,.098],lamp:[1,.78,.52,1.55],clD:.03,clS:9},matter:{sun:[3.65,3.12,2.65],amb:1.03,exp:.68,grade:[1.1,1,0,0],haze:[165e-7,2300,1500,.7],hzA:[.72,.92,1.08],hzB:[1.5,1.32,1.12],clA:[.24,.29,.4],clB:[1.05,1.06,1.1],low:[.34,.4,.52],glow:[0,0,0],lamp:[1,.7,.4,0],clD:.022,clS:9,hd:3,rock:[.138,.132,.131],cs:1.35,win:[2850,3250]},niseko:{sun:[.43,.56,.77],amb:1.16,exp:1.1,grade:[1.06,1,0,0],haze:[22e-6,250,900,0],hzA:[.024,.033,.053],hzB:[.05,.06,.09],clA:[0,0,0],clB:[0,0,0],low:[.02,.03,.05],glow:[0,0,0],lamp:[1,.94,.87,.96],clD:0,clS:9,hd:0,sn:3.1,win:[1150,1260]}},iA=class{constructor(t,e){this.r=t,this.q=e;let i=this.u={uO:{value:new P},uSun:{value:new P(0,1,0)},uSunC:{value:new P(1,1,1)},uAmb:{value:1},uSH:{value:[0,1,2,3].map(()=>new P)},uHz:{value:new Wt},uHzA:{value:new P},uHzB:{value:new P},uCl:{value:new Wt},uClA:{value:new P},uClB:{value:new P},uLow:{value:new P},uExp:{value:1},uT:{value:0},uGrade:{value:new Wt(1,1,0,0)},uEye:{value:new P},uLamp:{value:new Wt(1,.8,.55,0)},uGlow:{value:new P},uHd:{value:7},uCa:{value:Array.from({length:14},()=>new Wt)},uCb:{value:Array.from({length:14},()=>new Wt)},uBd:{value:new Wt}};this.sh={u:i},this.scene=new Xn,this.O=new P}async load(t,e){this.id=t;let i=e+t+"/",n=e+"shared/",r=this.q,a=async $=>JSON.parse(new TextDecoder().decode(await us($))),o=this.sh,l=this.u;if(!o.detail){let[$,rt]=await Promise.all([Fs(n+"detail.png",{wrap:!0,aniso:r.aniso}),Oi(n+"detailh.bin")]);o.detail=$;let ut=new Uint8Array(256*256*2);ut.set(rt.h),o.detailh=Us(ut,256,256,di,Kt,{wrap:!0,mips:!0});let at=new Uint8Array(256*256*4),wt=12345;for(let ce=0;ce<at.length;ce++)wt=wt*1103515245+12345&2147483647,at[ce]=wt>>16;o.spark=Us(at,256,256,Pe,Kt,{wrap:!0}),o.spark.magFilter=o.spark.minFilter=we}let c=this.m=await a(i+"meta.json"),A=XE[t];c.cs=A.cs;let h=($,rt)=>$?rt():null,d=!c.noProps,u=!c.rock&&!c.noWoods,[f,I,p,g,C,v,x,_,y,m,E,B,S,b,Q]=await Promise.all([Jc(i+"near.bin"),Jc(i+"mid.bin"),Fs(i+"mask.webp",{aniso:r.aniso}),Oi(i+"lane.bin"),Fs(i+"sun.webp",{format:Ri,aniso:r.aniso}),ki(i+"mid.ktx2",{aniso:r.aniso}),Oi(i+"trees.bin"),h(!c.pano&&!c.noFar,()=>Oi(i+"far.bin")),h(!c.noCloud,()=>ki(i+"cloud.ktx2",{wrap:!0,aniso:r.aniso})),h(!c.noCloud,()=>Oi(i+"cloudh.bin")),Promise.all([Fs(i+"sky.webp",{mips:!0}),Oi(i+"skyb.bin")]),h(d,()=>Oi(i+"juhyo.bin")),h(d,()=>a(i+"juhyo.json")),h(d,()=>ki(i+"juhyo.ktx2",{aniso:r.aniso})),h(d,()=>ki(i+"juhyoi.ktx2"))]),[T,R,L,F]=await Promise.all([h(c.hero,()=>Oi(i+"hero.bin")),h(c.hero,()=>ki(i+"hero.ktx2",{aniso:r.aniso})),h(c.pano,()=>ki(i+"pano.ktx2",{aniso:r.aniso})),h(c.rock,async()=>(o.rock||(o.rock=await ki(n+"rock.ktx2",{wrap:!0,aniso:r.aniso})),o.rock))]);L&&(L.wrapS=nn);let[N,H]=E;N.wrapS=nn,this.skyTex=N,this.skyBase=Us(new Uint16Array(H.b),H.s[0],H.s[1],Pe,Ke),this.skyBase.wrapS=nn,this.skyBase.needsUpdate=!0,this.near=f,this.mid=I;let z=c.sun[0]*Math.PI/180,V=c.sun[1]*Math.PI/180;l.uSun.value.set(Math.sin(z)*Math.cos(V),Math.sin(V),-Math.cos(z)*Math.cos(V)),l.uSunC.value.fromArray(A.sun),c.sh.forEach(($,rt)=>l.uSH.value[rt].fromArray($)),l.uHz.value.fromArray(A.haze),l.uHzA.value.fromArray(A.hzA),l.uHzB.value.fromArray(A.hzB),l.uCl.value.set(c.cloud[0],c.cloud[1],A.clD,A.clS),l.uClA.value.fromArray(A.clA),l.uClB.value.fromArray(A.clB),l.uLow.value.fromArray(A.low),l.uGlow.value.fromArray(A.glow||[0,0,0]),l.uLamp.value.fromArray(A.lamp||[1,.8,.5,0]),l.uExp.value=A.exp,l.uAmb.value=A.amb,l.uGrade.value.fromArray(A.grade);let Z=c.town||c.lampRange?await Fs(i+"lamp.webp",{aniso:r.aniso}):null,st=new Uint16Array(g.u.length),{f16:_t}=await Promise.resolve().then(()=>(ga(),yg));for(let $=0;$<st.length;$++)st[$]=_t(g.u[$]/(c.laneK||250));let J=Us(st,f.w/4,f.h/4,Ri,Ke);if(this.terrain=new jc(o,f,I,c,{sun:C,mask:p,detail:o.detail,detailh:o.detailh,lane:J,spark:o.spark,mid:v,lamp:Z,rock:F},r,A),this.terrain.makeNormals(this.r,p),this.F=Ng(x,c),Z){let $=this.lampPix=this.pixels(Z),rt=this.F;this.lamp=Z,rt.L=new Float32Array(rt.n);for(let ut=0;ut<rt.n;ut++){let at=(rt.X[ut]-rt.x0)/c.near[2]*$.w|0,wt=(rt.Z[ut]-rt.z0)/c.near[3]*$.h|0,ce=$.d[4*(wt*$.w+at)]/255;rt.L[ut]=ce*ce*c.lampRange*1.3}}if(c.town){let{Town:$}=await Promise.resolve().then(()=>(kg(),Og));this.town=new $(o,await Oi(i+"town.bin"),await Fs(i+"walls.webp",{aniso:8}),c,(rt,ut)=>this.height(rt,ut)),this.scene.add(this.town.group)}if(d&&(this.juhyo=new tA(o,B,S,b,Q,r,this.terrain.A.material.uniforms,c),this.juhyo.bind(this.F),this.scene.add(this.juhyo.group)),c.hero&&(this.hero=bg(o,T,R,c,o.detail,A,F),this.scene.add(this.hero)),u){if(!o.wood){let[$,rt,ut,at]=await Promise.all([Oi(n+"trees.bin"),a(n+"trees.json"),ki(n+"trees.ktx2",{aniso:r.aniso}),ki(n+"treesi.ktx2",{aniso:r.aniso})]);ut.keep=at.keep=!0,o.wood=[$,rt,ut,at]}this.woods=new eA(o,...o.wood,r),this.woods.bind(this.F),this.scene.add(this.woods.group)}this.sky=Tg(o,this.skyTex,c,L,this.skyBase),c.stars&&(this.stars=Qg(o,c.stars),this.scene.add(this.stars)),_&&(this.far=Rg(o,_),this.scene.add(this.far)),y&&(this.clouds=Dg(o,y,m.h,c,this.terrain.tHM),this.scene.add(this.clouds)),this.scene.add(this.terrain.group,this.sky),l.uHd.value=A.hd??7,this.maskPix=this.readMask(p);try{let $=C.image,rt=$.width>>2,ut=$.height>>2,at=new OffscreenCanvas(rt,ut),wt=at.getContext("2d",{willReadFrequently:!0});wt.drawImage($,0,0,rt,ut);let ce=wt.getImageData(0,0,rt,ut).data,Dt=new Uint8Array(rt*ut);for(let Yt=0;Yt<Dt.length;Yt++)Dt[Yt]=ce[4*Yt];this.sunPix={w:rt,h:ut,d:Dt}}catch{}}altShift(t,e){let i=this.m.liftz;if(i){let a=Math.min(i[2].length-1.001,Math.max(0,(e-i[0])/i[1])),o=a|0;return i[2][o]+(i[2][o+1]-i[2][o])*(a-o)}let n=this.m.lift;if(!n)return 0;let r=Math.min(1,Math.max(0,(t-n[1])/(n[2]-n[1])));return n[0]*r*r*(3-2*r)}sunHere(t,e){let i=this.sunPix,n=this.m.sunbox;if(!i)return 1;let r=(t-n[0])/(n[1]-n[0])*i.w|0,a=(e-n[2])/(n[3]-n[2])*i.h|0;return r<0||a<0||r>=i.w||a>=i.h?1:Math.min(1,Math.max(0,(i.d[a*i.w+r]-104)/48))}lampAt(t,e){let i=this.lampPix,n=this.m.near;if(!i)return null;let r=(t-n[0])/n[2]*i.w|0,a=(e-n[1])/n[3]*i.h|0;if(r<0||a<0||r>=i.w||a>=i.h)return null;let o=4*(a*i.w+r),l=i.d[o]/255,c=i.d[o+1]/127.5-1,A=i.d[o+2]/127.5-1;return{E:l*l*(this.m.lampRange||1),dx:c,dy:Math.sqrt(Math.max(.03,1-c*c-A*A)),dz:A}}dispose(){let t=new Set,e=this.sh,i=new Set([e.detail,e.detailh,e.spark]);this.scene.traverse(n=>{if(n.geometry&&t.add(n.geometry),n.isInstancedMesh&&t.add(n),!!n.material){for(let r of Array.isArray(n.material)?n.material:[n.material])if(!t.has(r)){t.add(r);for(let a of Object.values(r.uniforms||{})){let o=a.value;o?.isTexture&&!o.isRenderTargetTexture&&!o.keep&&!i.has(o)&&t.add(o)}for(let a of[r.map,r.alphaMap])a&&!a.keep&&t.add(a)}}});for(let n of t)n.dispose?.(),n.isTexture&&!n.isExternalTexture&&n.image?.close?.();this.r.renderLists?.dispose(),this.near=this.mid=this.maskPix=this.sunPix=this.lampPix=this.F=null}pixels(t){let e=t.image,i=new OffscreenCanvas(e.width,e.height),n=i.getContext("2d",{willReadFrequently:!0});return n.drawImage(e,0,0),{w:e.width,h:e.height,d:n.getImageData(0,0,e.width,e.height).data}}readMask(t){try{let e=t.image,i=new OffscreenCanvas(e.width,e.height),n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(e,0,0);let r=n.getImageData(0,0,e.width,e.height).data,a=new Uint8Array(e.width*e.height*2);for(let o=0;o<a.length/2;o++)a[2*o]=r[4*o+1],a[2*o+1]=r[4*o+2];return{w:e.width,h:e.height,d:a,s:this.m.near[2]/e.width}}catch{return null}}height(t,e){return this.baseHeight(t,e)+(this.ramps?.length?Ou(this.ramps,t,e):0)}baseHeight(t,e){let i=this.near,n=this.m.near,r=n[4]||1,a=(t-n[0])/r-.5,o=(e-n[1])/r-.5,l=Math.floor(a),c=Math.floor(o);if(l<1||c<1||l>i.w-3||c>i.h-3)return this.midHeight(t,e);let A=a-l,h=o-c,d=i.H,u=i.w,f=1-A,I=1-h,p=f*f*f/6,g=A*A*A/6,C=(4-6*A*A+3*A*A*A)/6,v=1-p-C-g,x=I*I*I/6,_=h*h*h/6,y=(4-6*h*h+3*h*h*h)/6,m=1-x-y-_,E=(c-1)*u+l-1,B=S=>d[S]*p+d[S+1]*C+d[S+2]*v+d[S+3]*g;return B(E)*x+B(E+u)*y+B(E+2*u)*m+B(E+3*u)*_}midHeight(t,e){let i=this.mid,[n,r,a]=this.m.mid,o=Math.min(Math.max((t-n)/a-.5,0),i.w-2),l=Math.min(Math.max((e-r)/a-.5,0),i.h-2),c=o|0,A=l|0,h=o-c,d=l-A,u=i.H,f=A*i.w+c;return(u[f]*(1-h)+u[f+1]*h)*(1-d)+(u[f+i.w]*(1-h)+u[f+i.w+1]*h)*d}groomed(t,e){let i=this.maskPix;if(!i)return 0;let n=(t-this.m.near[0])/i.s|0,r=(e-this.m.near[1])/i.s|0;return n<0||r<0||n>=i.w||r>=i.h?0:i.d[2*(r*i.w+n)]/255}hitTree(t,e,i){let n=this.F,r=(t-n.x0)/64|0,a=(e-n.z0)/64|0,o=null,l=9;for(let c=Math.max(0,a-((e-n.z0)%64<4?1:0)),A=Math.min(n.ch-1,a+((e-n.z0)%64>60?1:0));c<=A;c++)for(let h=Math.max(0,r-((t-n.x0)%64<4?1:0)),d=Math.min(n.cw-1,r+((t-n.x0)%64>60?1:0));h<=d;h++)for(let u=n.start[c*n.cw+h],f=n.start[c*n.cw+h+1];u<f;u++){let I=t-n.X[u],p=e-n.Z[u],g=Math.hypot(I,p),C=n.k[u]>>4,v=this.m.propR,x=(C===0?v?v[n.k[u]&15]*.92:1.42:C===1?.55:.26)*n.S[u];if(g-x<l){if(i-n.Y[u]>(C===0?v?this.m.propH[n.k[u]&15]*.86:7:9)*n.S[u])continue;l=g-x,o={d:g,r:x,nx:I/(g+1e-4),nz:p/(g+1e-4),soft:C===0&&g>x*(v?.8:.72),id:u}}}return l<3?o:null}update(t,e,i){this.u.uT.value=i,this.u.uEye.value.copy(t),this.u.uO.value.copy(this.O),this.terrain.update(t,this.O,e,this.ramps),this.juhyo?.update(t,this.O,e),this.woods?.update(t,this.O,e),this.town?.update(t,this.O),this.course?.update(t)}};ga();fi();var pi=(s,t=-1,e=1)=>Math.min(e,Math.max(t,s)),xa=(s,t)=>Math.sign(s)*Math.max(0,Math.abs(s)-t)/(1-t),nA=Math.PI/180,Iu=(s,t,e)=>pi(xa(pi(s/(e*nA)),t/e)),Gg=()=>({x:0,y:0}),No=()=>new P,sA=()=>new Xe,Gi=(s,t)=>s?.buttons[t]?.value||0,xu=class{constructor(){this.zero=null,this.ray=sA(),this.delta=sA(),this.dir=No(),this.filter=[0,0,0],this.last=[0,0,0],this.lost=0,this.tracked=!1}center(){this.zero=this.tracked?this.ray.clone().invert():null,this.filter.fill(0),this.last.fill(0),this.lost=0}sample(t){if(!this.tracked){this.lost+=t;let a=pi(1.3-this.lost,0,1);for(let o=0;o<3;o++)this.filter[o]=this.last[o]*a;return this.filter}this.zero||this.center(),this.lost=0;let e=this.delta.multiplyQuaternions(this.zero,this.ray).normalize(),i=this.dir.set(0,0,-1).applyQuaternion(e),n=-2*Math.atan2(e.z,e.w),r=[Math.atan2(Math.sin(n),Math.cos(n)),Math.atan2(i.x,-i.z),Math.asin(pi(i.y))];for(let a=0;a<3;a++){let o=pi(r[a],-1.28,1.28),l=this.filter[a],c=7+Math.min(17,Math.abs(o-l)*58);this.filter[a]=this.last[a]=l+(o-l)*(1-Math.exp(-6.283185*c*t))}return this.filter}},rA=class{constructor(t){this.o=t,this.c={lean:0,crouch:0,footL:Gg(),footR:Gg(),brake:0,push:0,pop:0,grab:0,blades:!1},this.keys={},this.press={},this.look=[0,0],this.padHeld={},this.padAction=null,this.padJumpLock=!1,this.H=1.65,this.neu=No(),this.yaw0=0,this.cal=!1,this.head=new P(0,1.65,0),this.headQ=sA(),this.hands=[0,1].map(()=>({p:No(),q:sA(),v:No(),on:!1,trig:0,grip:0,ax:[0,0],btn:[],was:[],hap:null,blade:new xu})),this.hv=0,this.crMax=0,this.popCd=0,this.seat=0,this.jumpHold=0,this.touch={lean:0,crouch:0,brake:0,jump:0,grab:0},this.samples=[],this.recording=0,addEventListener("keydown",e=>{e.repeat||e.target.matches?.("input,textarea,select")||e.code==="Space"&&e.target.matches?.("button")&&document.body.dataset.state!=="ride"||(this.keys[e.code]=1,this.press[e.code]=1,["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.code)&&e.preventDefault())}),addEventListener("keyup",e=>{this.keys[e.code]=0}),addEventListener("blur",()=>this.release())}get stature(){return pi((this.o.height||Math.round(this.H/.00936))/100,1.3,2.15)}get standingEyes(){return this.stature*.936}get mismatch(){return!this.o.seated&&this.o.height&&Math.abs(this.H/.936-this.stature)>=.08}release(){this.keys={},this.press={},this.jumpHold=this.crMax=this.c.pop=this.c.grab=0;for(let t of Object.keys(this.touch))this.touch[t]=0;this.c.lean=this.c.crouch=this.c.brake=0,this.popCd=.4}hit(t){let e=this.press[t];return this.press[t]=0,!!e}measure(){this.samples=[],this.recording=1,this.measurement=null}centerHands(){for(let t of this.hands)t.blade.center();this.popCd=.45,this.c.pop=0}adjustSeat(){this.seat=this.o.seated||this.o.correctFloor?pi(this.standingEyes-this.H,-.65,1.2):0}calibrate(t=this.head.y){this.neu.set(this.head.x,0,this.head.z);let e=No().set(0,0,-1).applyQuaternion(this.headQ);this.yaw0=Math.atan2(-e.x,-e.z),this.H=pi(t,.55,2.4),this.cal=!0,this.adjustSeat(),this.centerHands(),this.hv=this.crMax=0}charge(t,e){t&&!this.air?this.jumpHold=Math.min(1,this.jumpHold+e*2.65):this.jumpHold>0&&(this.air||(this.c.pop=Math.max(this.c.pop,.35+.65*this.jumpHold)),this.jumpHold=0)}xr(t,e,i,n){let r=t.getViewerPose(e);if(this.views=r?.views,!r)return this.release(),!1;let{position:a,orientation:o}=r.transform,l=this.head.y;if(this.head.set(a.x,a.y,a.z),this.headQ.set(o.x,o.y,o.z,o.w),this.hv+=((a.y-l)/Math.max(n,.004)-this.hv)*.5,!this.cal&&a.y>.5&&this.calibrate(),this.recording>0&&(this.recording-=n,this.samples.push(a.y),this.recording<=0)){let x=this.samples.sort((_,y)=>_-y);this.calibrate(x[x.length>>1]),this.measurement=pi(Math.round(this.H/.00936),130,215)}for(let x of this.hands)x.prev=x.on,x.on=x.blade.tracked=!1,x.was=x.btn,x.btn=[],x.trig=x.grip=x.ax[0]=x.ax[1]=0,x.hap=null;for(let x of i.inputSources){let _=x.handedness==="left"?0:x.handedness==="right"?1:-1;if(_<0)continue;let y=this.hands[_],m=x.gripSpace&&t.getPose(x.gripSpace,e),E=x.targetRaySpace&&t.getPose(x.targetRaySpace,e);if(E&&(y.blade.ray.copy(E.transform.orientation),y.blade.tracked=!0),m){let{position:S,orientation:b}=m.transform;if(!y.prev)y.v.set(0,0,0);else for(let Q of["x","y","z"])y.v[Q]+=((S[Q]-y.p[Q])/Math.max(n,.004)-y.v[Q])*.48;y.p.copy(S),y.q.copy(b),y.on=!0}else y.v.set(0,0,0);let B=x.gamepad;B&&(y.trig=Gi(B,0),y.grip=Gi(B,1),y.ax[0]=xa(B.axes[2]||0,.12),y.ax[1]=-xa(B.axes[3]||0,.12),y.btn=[3,4,5].map(S=>!!B.buttons[S]?.pressed),y.hap=B.hapticActuators?.[0]||B.vibrationActuator||null)}let c=this.o,A=this.c,[h,d]=this.hands,u=Math.cos(this.yaw0),f=Math.sin(this.yaw0),I=(a.x-this.neu.x)*u-(a.z-this.neu.z)*f,p=new Wi().setFromQuaternion(this.headQ,"YXZ"),g=-p.z*Math.cos(p.y-this.yaw0),C=xa(I/(.1*this.stature)+g*.85,.075)*c.sens,v=pi(((this.H-a.y)/this.H-.03)/.22,0,1);if(this.crMax=Math.max(v,this.crMax-n*1.6),this.popCd-=n,A.blades=c.control==="blades",A.brake=pi(xa(Math.max(h.trig,d.trig),.08),0,1),A.grab=d.grip>.45?1:h.grip>.45?-1:0,A.blades){let[x,_]=this.hands.map((B,S)=>{let b=S?A.footR:A.footL,[Q,T,R]=B.blade.sample(n);return b.roll=Math.abs(Q)>5*nA?Q:0,b.yaw=Math.abs(T)>6*nA?T:0,b.pitch=Math.abs(R)>6*nA?R:0,b.x=Iu(T,6,35),b.y=Iu(R,6,35),Iu(Q,5,40)}),y=.5+.18*pi(x+_);C=(x*y+_*(1-y))*c.sens+(c.mixBody?C:0);let m=Math.min(A.footL.x,-A.footR.x);A.brake=Math.max(A.brake,pi(m*1.42,0,1)),A.assist=c.assist!==!1;let E=Math.min(h.v.y,d.v.y);h.on&&d.on&&E>1.25&&this.popCd<=0&&!this.air&&(A.pop=pi((E-.7)/1.9,.32,1),this.popCd=.78)}else A.footL.x=h.ax[0],A.footL.y=h.ax[1],A.footR.x=d.ax[0],A.footR.y=d.ax[1],(c.control==="steer"||c.seated)&&(A.footL.x=A.footR.x=0,C+=d.ax[0]+h.ax[0]);return A.lean=pi(C),A.crouch=Math.max(v,this.jumpHold*.85,c.seated||A.blades?Math.max(0,h.ax[1],d.ax[1]):0),this.hv>.75&&this.crMax>.22&&this.popCd<=0&&!this.air&&(A.pop=pi((this.hv-.55)/1.35,.25,1)*pi(this.crMax*1.5,.35,1),this.popCd=.65,this.crMax=0),this.charge(d.btn[1]||h.btn[1],n),this.air&&(A.pop=0),!0}flat(t){let e=this.c,i=this.keys,n=Array.from(navigator.getGamepads?.()||[]).find(Boolean);this.padAction=null,n||(this.padHeld={}),e.blades=!1;let r=(i.KeyD||i.ArrowRight?1:0)-(i.KeyA||i.ArrowLeft?1:0)+this.touch.lean,a=i.KeyW||i.ArrowUp||i.ShiftLeft?1:this.touch.crouch,o=i.KeyS||i.ArrowDown?1:this.touch.brake,l=i.Space||this.touch.jump;if(e.grab=i.KeyZ?-1:i.KeyX?1:this.touch.grab,e.footL.x=e.footL.y=e.footR.x=e.footR.y=0,(i.KeyQ||i.KeyE)&&(e.footL.x=e.footR.x=i.KeyQ?-.8:.8),n){let c=[0,1,2,3].map(u=>xa(n.axes[u]||0,.14));e.footL.x=c[0],e.footL.y=-c[1],e.footR.x=c[2],e.footR.y=-c[3],r+=(c[0]+c[2])*.62;let A=document.body.dataset.state==="ride",h=Gi(n,0)>.4;A||(this.padJumpLock=h),h||(this.padJumpLock=!1),a=Math.max(a,Gi(n,7)),o=Math.max(o,Gi(n,6)),l=l||h&&!this.padJumpLock,(Gi(n,4)>.4||Gi(n,5)>.4)&&(e.grab=Gi(n,4)>.4?-1:1);let d=[["select",h],["cancel",Gi(n,1)>.5],["menu",Gi(n,9)>.5],["up",c[1]<-.63||Gi(n,12)>.5],["down",c[1]>.63||Gi(n,13)>.5],["left",c[0]<-.63||Gi(n,14)>.5],["right",c[0]>.63||Gi(n,15)>.5]];for(let[u,f]of d)f&&!this.padHeld[u]&&(u==="menu"?this.press.KeyP=1:u==="cancel"&&A?this.press.KeyR=1:A||(this.padAction=u)),this.padHeld[u]=f}return r=pi(r*this.o.sens),e.lean+=(r-e.lean)*Math.min(1,t*(r===0?6:4.4)),this.charge(l,t),a=Math.max(a,this.jumpHold*.8),e.crouch+=(a-e.crouch)*Math.min(1,t*7),e.brake=o,this.air&&(e.pop=0),e}buzz(t,e,i){let n=this.hands[t];if(!(!n.hap||e<.01||this.o.haptics===!1))try{(n.hap.pulse?n.hap.pulse(Math.min(1,e),i):n.hap.playEffect?.("dual-rumble",{duration:i,strongMagnitude:e,weakMagnitude:e}))?.catch?.(()=>{})}catch{}}};fi();fi();ls();var Cu=(s,t)=>{let e=new De(new Float32Array(s*t),t);return e.setUsage(Pi),e},zg=[[-1.55,0,0],[-1.12,.62,1],[-.82,.1,1],[-.45,-1,1],[.45,-1,1],[.82,.1,1],[1.12,.62,1],[1.55,0,0]],aA=class{constructor(t,e){this.stable=e.stable,this.W=t,this.far=e.name==="pc"?2304:e.name==="phone"?540:896,this.group=new Ue;let i=t.terrain.A.material.uniforms,n={...t.sh.u,tN:i.tN,tS:i.tS,tK:i.tK,tD:i.tD,tSpk:i.tSpk,uBox:i.uBox,uSBox:i.uSBox,uSR:i.uSR,uSN:i.uSN,tLm:i.tLm,uLr:i.uLr},r=i.tLm.value?{LAMP:1}:{},a=zt+`in vec4 aT;in vec4 aS;out vec3 vR,vV;out vec2 vW;out vec4 vA,vS;out float vY,vD;uniform float uFar;uniform sampler2D tN;uniform vec4 uBox;
      void main(){vec3 r=position-uO;vec3 e=r-cameraPosition;vD=length(e);vV=e;vW=position.xz;vY=position.y;vS=aS;vR=aT.xyz;vA=air(e,vY,cameraPosition.y+uO.y);vec4 p=projectionMatrix*viewMatrix*vec4(r,1.);
        // drawn where it is, but its depth is tested a little nearer, so a groove can sink below the surface
        vec2 g=(textureLod(tN,(vW-uBox.xy)*uBox.zw,0.).xy-.5)*2.;float gr=abs(dot(e/vD,vec3(g.x,sqrt(max(1.-dot(g,g),.05)),g.y)));float b=(uFar>.5?.10+vD*.010:(aS.z+.07)/max(gr,.07))/vD;vec4 q=projectionMatrix*viewMatrix*vec4(cameraPosition+e*(1.-min(b,.4)),1.);p.z=q.z/q.w*p.w;gl_Position=p;}`,o=zt+Do+`uniform sampler2D tN,tS,tK,tD,tLm;uniform float uLr;uniform vec4 uBox,uSBox;uniform float uSR,uFar,uSN;in vec3 vR,vV;in vec2 vW;in vec4 vA,vS;in float vY,vD;out vec4 o;
      float pro(float x){x=abs(x);return x<.45?-1.:x<.82?mix(-1.,.10,(x-.45)/.37):x<1.12?mix(.10,.38,(x-.82)/.30):mix(.38,0.,min((x-1.12)/.43,1.));}
      void main(){vec2 uv=(vW-uBox.xy)*uBox.zw;vec3 t=texture(tN,uv).xyz;vec2 n=(t.xy-.5)*2.;vec3 V=-vV/vD;vec2 side=vR.xz;float a=vS.y,dp=vS.z,x=vS.x;
        vec2 dn=texture(tD,vW/.83).zw*2.-1.;float f2=1.-smoothstep(4.,18.,vD);
        n+=side*vR.y*clamp(dp*7.,.0,.85)+dn*.55*f2*(.6+dp);vec3 N=normalize(vec3(n.x,sqrt(max(1.-dot(n,n),.05)),n.y));
        float sh=1.;vec2 su=(vW-uSBox.xy)*uSBox.zw;if(su.x>.002&&su.y>.002&&su.x<.998&&su.y<.998){float sd=(texture(tS,su).r-.5)*2.*uSR,pw=max(.10,fwidth(vW.x)+fwidth(vW.y));if(uSN>0.&&abs(sd)<uSR*.98)sd+=uSN*lace(vW)*(1.-smoothstep(50.,150.,vD));sh=smoothstep(-pw,pw,sd+.02);}sh*=own(cameraPosition+vV);
        float deep=1.-smoothstep(.35,1.,abs(x)),ao=t.z*(1.-deep*clamp(dp*3.,0.,.34));
        // the pushed-up edge throws its own small shadow into the groove
        if(uFar<.5){vec3 n0=normalize(vec3((t.x-.5)*2.,1.,(t.y-.5)*2.));float sc=dot(uSun.xz,side),sg=sign(sc),hw=vS.w,xs=x*sg,di=(1.12-xs)*hw;float cut=(pro(x)-.38)*dp+di*max(dot(uSun,n0),.02)/max(abs(sc),.02);sh*=mix(1.,smoothstep(-.007,.012,cut),step(xs,1.12)*smoothstep(1.2,.9,abs(x)*step(0.,xs)));}else sh*=1.-deep*clamp(dp*3.4,0.,.55);
        float sp=vD<40.?glint(vW,V,vD)*(1.-smoothstep(20.,40.,vD))*.8:0.;
        vec3 c=snowLit(vec3(.915,.94,.968),N,V,sh,ao,vY,sp);
#ifdef LAMP
        vec3 lm=texture(tLm,uv).rgb;float E=lm.r*lm.r*uLr*uLamp.w;E*=smoothstep(0.,.16,E);if(E>.004){vec2 l2=lm.gb*2.-1.;vec3 ld=normalize(vec3(l2.x,sqrt(max(1.-dot(l2,l2),.03)),l2.y));c+=lampC(E)*E*vec3(.915,.94,.968)*(max(dot(N,ld),0.)*.95+.08)*(1.-deep*clamp(dp*3.4,0.,.55));}
#endif
        o=fin(c*vA.a+vA.rgb);o.a=a*smoothstep(24.,34.,vD)*(1.-smoothstep(125.,270.,vD))*(.74+.20*sin(dot(vW,vec2(4.2,2.1))));}`,l=(c,A)=>{let h=A?4:zg.length,d=new Ee,u=new Vt(new Float32Array(2*c*h*3),3),f=new Vt(new Float32Array(2*c*h*4),4),I=new Vt(new Float32Array(2*c*h*4),4);for(let x of[u,f,I])x.setUsage(Pi);d.setAttribute("position",u),d.setAttribute("aT",f),d.setAttribute("aS",I);let p=new Uint32Array(2*c*(h-1)*6),g=0;for(let x=0;x<2;x++)for(let _=0;_<c;_++){let y=(x*c+_)*h,m=(x*c+(_+1)%c)*h;for(let E=0;E<h-1;E++)p[g++]=y+E,p[g++]=m+E,p[g++]=y+E+1,p[g++]=y+E+1,p[g++]=m+E,p[g++]=m+E+1}d.setIndex(new Vt(p,1));let C=new Xt({glslVersion:le,uniforms:{...n,uFar:{value:A?1:0}},vertexShader:e.stable?zt+Bg:a,fragmentShader:e.stable?zt+Sg:o,polygonOffset:!!e.stable,polygonOffsetFactor:-1,polygonOffsetUnits:-1,defines:r,transparent:!0,depthWrite:!1,side:be}),v=new kt(d,C);return v.frustumCulled=!1,v.renderOrder=A?5:6,this.group.add(v),{n:c,V:h,P:u,A:f,S:I,o:v,i:[0,0],last:[null,null],far:A,fresh:[!0,!0]}};this.Fa=l(this.far,!0),this.Fa.o.material.forceSinglePass=!0,this.line=[]}clear(){for(let t of[this.Fa])t.S.array.fill(0),t.S.needsUpdate=!0,t.last=[null,null],t.fresh=[!0,!0],t.i=[0,0];this.line=[]}put(t,e,i,n,r,a,o,l,c){let A=this.W,h=t.V,d=t.i[e],u=(e*t.n+d)*h,f=t.P.array,I=t.A.array,p=t.S.array,g=-a,C=r;for(let x=0;x<h;x++){let _=t.far?[[-1.5,0,0],[-.6,-.4,1],[.6,-.4,1],[1.5,0,0]][x]:zg[x],y=u+x,m=i+g*_[0]*o,E=n+C*_[0]*o;f[3*y]=m,f[3*y+1]=A.height(m,E)+(this.stable?.012:t.far?.03:_[1]*l*(_[1]>0?.62:1)+.006),f[3*y+2]=E;let B=x<h/2?1:-1;I[4*y]=g,I[4*y+1]=_[1]<=-.9?0:(Math.abs(_[0])>1?-B*.55:B)*1,I[4*y+2]=C,p[4*y]=_[0],p[4*y+1]=c?_[2]*(t.far?.75:1):0,p[4*y+2]=l,p[4*y+3]=o}let v=(e*t.n+(d+1)%t.n)*h;for(let x=0;x<h;x++)p[4*(v+x)+1]=0;if(!t.last[e]){let x=(e*t.n+(d-1+t.n)%t.n)*h;for(let _=0;_<h;_++){for(let y=0;y<3;y++)f[3*(x+_)+y]=f[3*(u+_)+y];p[4*(x+_)+1]=0}t.P.addUpdateRange(x*3,h*3),t.S.addUpdateRange(x*4,h*4)}for(let x=0;x<h;x++)f[3*(v+x)]=f[3*(u+x)],f[3*(v+x)+1]=f[3*(u+x)+1],f[3*(v+x)+2]=f[3*(u+x)+2];for(let[x,_]of[[t.P,3],[t.A,4],[t.S,4]])x.addUpdateRange(u*_,h*_),x.addUpdateRange(v*_,h*_),x.needsUpdate=!0;t.i[e]=(d+1)%t.n}begin(){}add(t,e,i,n,r,a,o,l){for(let[c,A]of[[this.Fa,this.stable?.42:1.1]]){let h=c.last[t];(!h||Math.hypot(e-h[0],i-h[1])>A||h[2]!==l)&&(this.put(c,t,e,i,n,r,a,o,l),c.last[t]=[e,i,l])}if(t===0){let c=this.line[this.line.length-1];(!c||Math.hypot(e-c[0],i-c[2])>4)&&this.line.push([e,this.W.height(e,i),i,l?1:0])}}},oA=class{constructor(t,e,i){this.W=t;let n=this.n=e.puffs||1400;this.i=0;let r=new ni;r.setAttribute("position",new Vt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),this.a=Cu(n,4),this.b=Cu(n,4),this.c=Cu(n,4),this.a.array.fill(-99),r.setAttribute("iP",this.a),r.setAttribute("iV",this.b),r.setAttribute("iC",this.c),r.instanceCount=n;let a=new Xt({glslVersion:le,uniforms:{...t.sh.u,tP:{value:i},uVel:{value:new P},uLa:{value:t.lampHere=new Wt(0,1,0,0)}},transparent:!0,depthWrite:!1,vertexShader:zt+`in vec4 iP,iV,iC;out vec2 vU;out vec4 vA,vL;out vec3 vV;out float vK;uniform vec3 uVel;
      void main(){float t=uT-iP.w,L=iC.x;if(t<0.||t>L){gl_Position=vec4(2.,2.,2.,1.);return;}float k=iC.z,f=t/L;vec3 w=vec3(-1.1,-.45,.45);vec3 p=iP.xyz;float e=(1.-exp(-k*t))/k;
        float hv=step(k,1.2);vec3 vi=mix(w,vec3(0.,-9.8/k,0.),hv);p+=vi*t+(iV.xyz-vi)*e;vec3 r=p-uO,d=r-cameraPosition;float D=length(d);vec3 v=d/D;
        float s=iC.y*mix(1.+f*3.4+.0*t,1.-f*.5,hv);vec3 rt=normalize(cross(v,vec3(0.,1.,0.))),up=cross(rt,v);float a=iV.w*6.28+(iV.w-.5)*t*1.4;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;vec3 o=(rt*q.x+up*q.y)*s;
        vec4 P=projectionMatrix*viewMatrix*vec4(r+o,1.);gl_Position=P;vU=(position.xy*.5+.5+vec2(floor(iV.w*4.),floor(fract(iV.w*4.)*2.)))/vec2(4.,2.);vV=v;float ya=p.y;vA=air(d,ya,cameraPosition.y+uO.y);
        float al=hv>.5?.95*(1.-f*f):iC.w*pow(1.-f,1.5)*smoothstep(0.,.05,t);al*=smoothstep(.12,.75,D);vK=hv;
        // light in the plane of the picture
        float g=pow(max(dot(v,uSun),0.),5.);vL=vec4(dot(rt,uSun),dot(up,uSun),-dot(v,uSun),al);vL.xy=mat2(cos(-a),sin(-a),-sin(-a),cos(-a))*vL.xy;}`,fragmentShader:zt+`uniform sampler2D tP;uniform vec4 uLa;in vec2 vU;in vec4 vA,vL;in vec3 vV;in float vK;out vec4 o;void main(){vec4 t=texture(tP,vU);float a=t.a*vL.a;if(a<.004)discard;vec3 n=vec3(t.xy*2.-1.,.0);n.z=sqrt(max(1.-dot(n.xy,n.xy),0.));float nl=dot(n,vL.xyz);float back=max(dot(vV,uSun),0.);
        float y=cameraPosition.y+uO.y;float lit=mix(smoothstep(-.85,.95,nl+.4*(t.z-.8)),.8,vK);vec3 c=uSunC*sunAt(y)*(.05+lit*.70+(1.-t.a*.8)*(.03+1.7*pow(back,5.)))+amb(vec3(0.,.6,0.),y)*(.58+.40*lit)+mix(lampC(uLamp.w*uLa.w),vec3(.88,.94,1.),.70)*uLamp.w*uLa.w*(.55+.52*t.z*lit);o=fin(c*vA.a+vA.rgb);o.a=a*vA.a+a*(1.-vA.a)*.3;}`});this.m=a,this.o=new kt(r,a),this.o.frustumCulled=!1,this.o.renderOrder=40}begin(){this.cnt=0}spawn(t,e,i,n,r,a,o,l,c,A,h){this.cnt=this.cnt||0;let d=this.i*4,u=this.a.array,f=this.b.array,I=this.c.array;u[d]=t,u[d+1]=e,u[d+2]=i,u[d+3]=h,f[d]=n,f[d+1]=r,f[d+2]=a,f[d+3]=Math.random(),I[d]=o,I[d+1]=l,I[d+2]=c,I[d+3]=A,this.i=(this.i+1)%this.n,this.cnt++}end(){if(!this.cnt)return;let t=Math.min(this.cnt,this.n),e=(this.i-t+this.n)%this.n;for(let i of[this.a,this.b,this.c])e+t<=this.n?i.addUpdateRange(e*4,t*4):(i.addUpdateRange(e*4,(this.n-e)*4),i.addUpdateRange(0,(e+t-this.n)*4)),i.needsUpdate=!0}};function Hg(){let i=new Uint8Array(524288),n=[],r=77,a=()=>(r=r*16807%2147483647)/2147483647,o=[];for(let A=0;A<65536;A++)o.push(a());let l=(A,h,d)=>{let u=Math.floor(A),f=Math.floor(h),I=Math.floor(d),p=A-u,g=h-f,C=d-I;p=p*p*(3-2*p),g=g*g*(3-2*g),C=C*C*(3-2*C);let v=(_,y,m)=>o[((_*73+y*179+m*283)%65536+65536)%65536],x=(_,y,m)=>_+(y-_)*m;return x(x(x(v(u,f,I),v(u+1,f,I),p),x(v(u,f+1,I),v(u+1,f+1,I),p),g),x(x(v(u,f,I+1),v(u+1,f,I+1),p),x(v(u,f+1,I+1),v(u+1,f+1,I+1),p),g),C)};for(let A=0;A<8;A++){let h=A%4*128,d=(A>>2)*128,u=new Float32Array(16384),f=A*17.3;for(let I=0;I<128;I++)for(let p=0;p<128;p++){let g=(p+.5)/128*2-1,C=(I+.5)/128*2-1,v=0,x=0;for(let _=0;_<7;_++){let y=(_/6-.5)*1.5,m=Math.sqrt(g*g+C*C+y*y),E=l(g*2+f,C*2,y*2+f)*.6+l(g*4.6+f,C*4.6+3,y*4.6)*.27+l(g*10,C*10+f,y*10)*.13,B=Math.max(0,.74-m*1.08+(E-.5)*1.5);v+=B*B}u[I*128+p]=1-Math.exp(-v*1.15),u[I*128+p]*=Math.max(0,Math.min(1,(1-Math.hypot(g,C))*4))}for(let I=0;I<128;I++)for(let p=0;p<128;p++){let g=(y,m)=>u[Math.min(127,Math.max(0,m))*128+Math.min(127,Math.max(0,y))],C=(g(p-5,I)-g(p+5,I)+g(p-2,I)-g(p+2,I))*.95,v=(g(p,I-5)-g(p,I+5)+g(p,I-2)-g(p,I+2))*.95,x=((d+I)*512+h+p)*4,_=u[I*128+p];i[x]=Math.max(0,Math.min(255,128+C*160)),i[x+1]=Math.max(0,Math.min(255,128+v*160)),i[x+2]=255*(.55+.45*_),i[x+3]=Math.min(255,_*255*(.8+.34*a()))}}let c=new sn(i,512,256,Pe,Kt);return c.minFilter=si,c.magFilter=Re,c.generateMipmaps=!0,c.needsUpdate=!0,c}var lA=class{constructor(t,e){let i=e.flakes||1500,n=new Float32Array(i*4);for(let a=0;a<i*4;a++)n[a]=Math.random();let r=new ni;r.setAttribute("position",new Vt(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("iR",new De(n,4)),r.instanceCount=i,this.m=new Xt({glslVersion:le,uniforms:{...t.sh.u,uVel:{value:new P},uFall:{value:t.m.fall||0},uC:{value:new P},tLm:{value:t.lamp||null},uLr:{value:t.m.lampRange||1},uBox:t.terrain.A.material.uniforms.uBox},defines:t.lamp?{LAMP:1}:{},transparent:!0,depthWrite:!1,vertexShader:zt+`in vec4 iR;uniform vec3 uVel,uC;uniform float uFall,uLr;uniform sampler2D tLm;uniform vec4 uBox;out vec2 vU;out vec4 vC;
      void main(){vec3 B=vec3(26.,16.,26.);float yc=uC.y;float sn=1.-smoothstep(uCl.x-40.,uCl.y-25.,yc);sn=max(sn,uFall);float sp=mix(.25,1.25+iR.w*.7,sn);vec3 dr=vec3(-.9*uT+sin(uT*.7+iR.w*40.)*.6,-sp*uT,.4*uT+cos(uT*.6+iR.x*40.)*.6);vec3 w=iR.xyz*B+dr;vec3 q=mod(w-uC+B*.5,B)-B*.5;vec3 r=uC+q-uO,e=r-cameraPosition;float D=length(e);vec3 v=e/D;
        vec3 rel=vec3(-.9,-sp,.4)-uVel;vec3 st=rel*.011;vec3 pv=st-v*dot(st,v);float L=length(pv);vec3 ax=L>1e-4?pv/L:vec3(0.,1.,0.),bx=normalize(cross(ax,v));float s=mix(.0030,.0085+.0085*iR.w*iR.w,sn)*(1.+D*.05)*(1.+.5*uFall);
        vec3 p=r+ax*position.y*(s+L*.5)+bx*position.x*s;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);vU=position.xy;
        float tw=pow(.5+.5*sin(uT*(5.+iR.w*9.)+iR.x*90.),14.),g=pow(max(dot(v,uSun),0.),3.);vec3 gl=uSunC*sunAt(yc)*(.35*tw*(.25+2.2*g)+.12*g);vec3 c=mix(gl,amb(vec3(0.,.9,0.),yc)*2.1+uSunC*sunAt(yc)*mix(.25,.8,uFall),sn);
#ifdef LAMP
        {float l=textureLod(tLm,((r+uO).xz-uBox.xy)*uBox.zw,2.5).r;c+=lampC(uLamp.w*l*l*uLr)*uLamp.w*l*l*uLr*2.6;}
#endif
        float a=mix(clamp(tw*1.4+g*.5,0.,1.),.78,sn)*smoothstep(.35,1.4,D)*(1.-smoothstep(9.,13.,D))*s/(s+L*mix(.32,.075,uFall));a*=mix(1.,step(iR.w,.35+.65*sn),1.);vC=vec4(c,a);}`,fragmentShader:zt+"in vec2 vU;in vec4 vC;out vec4 o;void main(){float a=vC.a*(1.-smoothstep(.15,1.,length(vU)));if(a<.004)discard;o=fin(vC.rgb);o.a=a;}"}),this.o=new kt(r,this.m),this.o.frustumCulled=!1,this.o.renderOrder=45}update(t,e){this.m.uniforms.uC.value.copy(t),this.m.uniforms.uVel.value.copy(e)}};var zi=(s,t,e)=>s<t?t:s>e?e:s,rn=(s,t,e)=>new P(s,t,e),ZE=rn(0,1,0),cA=class{constructor(t,e,i,n){this.W=t,this.in=e,this.q=i,this.gear=n,this.sk=new Ho({height:(a,o)=>t.height(a,o),groomed:(a,o)=>t.groomed(a,o),trees:(a,o,l)=>t.hitTree(a,o,l)}),this.cut=i.stable?{total:0,clear(){},break(){},dispose(){},stamp(){},render(){}}:new Zc(t,i),this.tracks=new aA(t,i);let r=Hg();this.puffs=new oA(t,i,r),t.town?.steam&&(t.town.steam.material.uniforms.t.value=r),this.air=new lA(t,i),t.scene.add(this.tracks.group,this.puffs.o,this.air.o,n.group),this.dolly=new Ue,this.ski=[0,1].map(()=>({p:rn(),q:new Xe,f:rn(0,0,-1),on:!0,em:0,rot:0})),this.eye=rn(),this.pole=[0,1].map(()=>({tip:rn(),in:!1,t:0})),this.on=()=>{},this.t=0,this.white=0,this.shake=0,this.stag=0,this.wide=.155}place(t,e,i){this.sk.reset(t,e,i),this.tracks.clear(),this.cut.clear(),this.sk.snow=1-this.W.groomed(t,e),this.stag=0,this.wide=.155,this.puffs.a.array.fill(-99),this.puffs.a.needsUpdate=!0,this.fresh=!0,this.pose(0,!0)}step(t,e,i){let n=this.sk,r=this.in.c;if(this.t+=t,this.in.air=n.air,r.push=0,i&&!r.blades&&!this.in.o.seated&&this.poles(t,e),e&&Vu(n,r,this.W.id,!i||r.blades||this.in.o.seated),this.inXR=i,e)for(let a of n.step(t,r))this.event(a);else r.pop=0;this.in.air=n.air,this.pose(t,e),this.snow(t,e),this.white=Math.max(0,this.white-t*1.6)}poles(t,e){let i=this.sk,n=this.in.c,r=Math.cos(this.in.yaw0),a=Math.sin(this.in.yaw0);for(let o=0;o<2;o++){let l=this.in.hands[o],c=this.pole[o];if(!l.on){c.in=!1;continue}let A=this.gear.poleTip(o);if(!A)continue;let h=this.W.height(A.x,A.z),d=h-A.y,u=c.in;if(c.in=d>-.015,c.deep=d,c.in&&!u&&(this.on({k:"plant",side:o,v:Math.abs(l.v.y)}),this.in.buzz(o,.35,28)),c.in&&e){let f=l.v.x*a+l.v.z*r;f>.35&&i.speed<9&&(n.push+=Math.min(9,(f-.2)*6.2)*(1-i.speed/9),(c.t-=t)<0&&(this.in.buzz(o,.16,40),c.t=.05))}}}event(t){let e=this.in;if(t.k==="land"){let i=zi(t.v/8,0,1);e.buzz(0,.25+.75*i,60+120*i),e.buzz(1,.25+.75*i,60+120*i),this.burst(t.v,t.bad)}else t.k==="turn"?e.buzz(t.side>0?0:1,.12+.3*(t.quality||.5),32):t.k==="miss"?e.buzz(t.side<0?0:1,.5,45):t.k==="brush"?(this.white=Math.max(this.white,Math.min(.8,t.v*.09)),e.buzz(0,.6,70),e.buzz(1,.6,70),this.burst(3+t.v*.6,0,1.1)):t.k==="crash"&&(e.buzz(0,1,260),e.buzz(1,1,260),this.white=1.35,this.burst(11,1,1.4));this.on(t)}burst(t,e,i=0){let n=this.sk,r=this.puffs,a=Math.min(this.q.burst||46,10+t*7),o=this.W.u.uT.value,l=.35+.65*n.snow;for(let c=0;c<a;c++){let A=Math.random()*6.283,h=Math.random(),d=(.6+h*1.1)*(1+t*.34);r.spawn(n.x+Math.cos(A)*.3,n.y+.1+i*Math.random(),n.z+Math.sin(A)*.3,n.vx*.55+Math.cos(A)*d,n.vy*.3+.8+h*t*.36,n.vz*.55+Math.sin(A)*d,.7+Math.random()*.8,.16+.2*Math.random(),2.6,.34*l+.08,o),c%2&&r.spawn(n.x+Math.cos(A)*.3,n.y+.05,n.z+Math.sin(A)*.3,n.vx*.6+Math.cos(A)*d*1.3,1+h*t*.6,n.vz*.6+Math.sin(A)*d*1.3,.5+Math.random()*.5,.012+.02*Math.random(),.6,.9,o)}}pose(t,e){let i=this.sk,n=this.W.O;(this.fresh||Math.abs(i.x-n.x)>40||Math.abs(i.z-n.z)>40||Math.abs(i.y-n.y)>40)&&(n.set(Math.round(i.x/32)*32,Math.round(i.y/32)*32,Math.round(i.z/32)*32),this.fresh=!1);let r=i.edge,a=Math.cos(i.rig),o=Math.sin(i.rig),l=1-Math.exp(-t*9);this.stag+=((i.air?0:-r*.09)-this.stag)*l,this.wide+=((.15+.03*Math.min(1,i.speed/22)+i.plow*.07)*this.in.stature/1.7-this.wide)*l;for(let f=0;f<2;f++){let I=f?1:-1,p=this.ski[f],g=this.in.c,C=f?g.footR:g.footL,v=g.blades&&this.inXR,x=i.air&&i.trick||0,_=i.yaw+(v?-C.yaw:i.fy[f]+i.piv*(1-Math.min(1,Math.abs(i.fy[f])*1.1)))+(x<0?I*.52:x*.46)*Math.abs(x),y=I*this.wide,m=(f?-1:1)*this.stag,E=i.x+Math.cos(i.yaw)*y-Math.sin(i.yaw)*m,B=i.z-Math.sin(i.yaw)*y-Math.cos(i.yaw)*m,S=-Math.sin(_),b=-Math.cos(_),Q=this.W.height(E,B),T=this.W.height(E+S*.75,B+b*.75),R=this.W.height(E-S*.75,B-b*.75),L=this.W.height(E-b*.2,B+S*.2),F=this.W.height(E+b*.2,B-S*.2),N=Math.atan2(T-R,1.5),H=Math.atan2(F-L,.4),z=i.snow*(.064*zi(.6+i.load*1.9,.6,1)+.031*zi(i.load,0,1.6))*(i.t.float??1),V=this.q.stable?Q+.017:Math.max(Q-z,0),Z=rn(S*Math.cos(N),Math.sin(N),b*Math.cos(N));if(i.air){V=Math.max(this.q.stable?Q+.017:Q-z,i.y+.01)+(x<0&&f===0?-.114*x:0);let rt=Math.min(1,i.airT*3),ut=zi(Math.atan2(i.vy,Math.hypot(i.vx,i.vz)),-.6,.5);N=N*(1-rt)+ut*.7*rt+(v?C.pitch:i.fp[f])+Math.abs(x)*.32,H*=1-rt,Z=rn(S*Math.cos(N),Math.sin(N),b*Math.cos(N))}else(v||Math.abs(i.fp[f])>.02)&&(N+=v?C.pitch*.19:i.fp[f]*.35,Z=rn(S*Math.cos(N),Math.sin(N),b*Math.cos(N)));let st=rn().crossVectors(Z,ZE).normalize(),_t=rn().crossVectors(st,Z),J=(v?C.roll+(this.in.o.mixBody?r*.18:0):i.air?r*.5:r*.92)+H+(i.plow>.05?-I*.28*i.plow:0),$=new ge().makeBasis(st,_t,Z.clone().negate());p.q.setFromRotationMatrix($).multiply(new Xe().setFromAxisAngle(rn(0,0,1),-J)),p.p.set(E,V,B),p.f.copy(Z),p.r=st,p.on=!i.air,p.e=J,p.yaw=_}let c=this.in,A=Math.cos(i.rig-c.yaw0),h=Math.sin(i.rig-c.yaw0),d=c.neu.x,u=c.neu.z;this.dolly.rotation.set(0,i.rig-c.yaw0,0),this.dolly.position.set(i.x-n.x-(d*A+u*h),i.y-n.y+this.lift0(),i.z-n.z-(-d*h+u*A)),this.dolly.updateMatrixWorld(!0)}lift0(){return .08+(this.inXR?this.in.seat:0)}snow(t,e){let i=this.sk,n=this.puffs,r=this.tracks,a=this.W.u.uT.value,o=this.q,l=i.speed;if(!e){if(n.end(),n.cnt=0,!o.stable&&!this.cut.total)for(let[u,f]of this.ski.entries())this.cut.stamp(u,f,.078+.045*i.snow,.008+.115*i.snow,0,0,!0);return}let c=i.vx/(l+.01),A=i.vz/(l+.01),h=.3+.7*i.snow,d=i.flow;for(let u=0;u<2;u++){let f=this.ski[u],I=this.W.O,p=Math.sin(f.yaw-Math.atan2(-i.vx,-i.vz)),g=l>1?Math.abs(p):0,C=f.on,v=zi(Math.abs(f.e),0,1),x=f.e>0==(u===0),_=zi(g*1.65+i.plow*.52,0,1),y=zi(i.load-1.2,0,1),m=v*(1-_),E=zi((i.plow-.12)*1.75,0,1),B=(.057+.055*i.snow)*(1-m*.43)+(.233-.117*E)*_+.072*y,S=zi((.01+.113*i.snow+.028*m+.014*_)*(x?1+.42*m:1-.43*m)*zi(.7+.3*i.load,.75,1.55)+y*.055,.008,.244),b=p>0?1:-1;o.stable||this.cut.stamp(u,f,B,S,zi(f.e*1.8+b*_*.48,-1,1),b*_,C,E);let Q=f.p.x-c*.25,T=f.p.z-A*.25;if(r.add(u,Q,T,l>.5?c:f.f.x,l>.5?A:f.f.z,B,S,C),!C||l<1.6||i.load<.12)continue;let R=f.e||0,L=R>0?u===0:u===1,F=zi(i.load,0,2.2)*(L?1.25:.6),N=zi(Math.abs(R)*1.25-.12,0,1)*l*l*.0052*F,H=g*l*.46*F,z=zi((N+H)*.42,0,1),V=(l*.034*h+N*(.7+.8*h)+H*1.5)*(1+.6*d)*(o.spray||1)*78;V=Math.min(V,o.sprayMax||260),f.em+=V*t;let Z=H>.25&&g>.1?Math.sign(p):R>0?-1:1,st=-A*Z,_t=c*Z;for(;f.em>1;){f.em--;let J=Math.random(),$=Math.random(),rt=Math.random()<.44,ut=Math.random()<.42,at=ut?.15+Math.random()*.75:-.1-Math.random()*.75,wt=.25+z*(1.05+J*3.65)*(1+.35*d)+l*(.012+.02*h*J),ce=(.4+$*1.6)*(.25+z*2.7),Dt=ut?.66+.24*J:.42+.36*J,Yt=f.p.x+f.f.x*at,Ut=f.p.z+f.f.z*at,j=this.W.height(Yt,Ut)+.02,ft=i.vx*Dt+st*ce,dt=i.vz*Dt+_t*ce,Rt=i.vy*Dt+wt;rt?n.spawn(Yt,j,Ut,ft,Rt,dt,(ut?.4:.6)+J*(.5+1.2*z),(ut?.07:.09)+.08*$+(ut?.13:.27)*z,2.4,(.26+.62*z)*(.5+.5*h)*(ut?.8:1),a-Math.random()*t):n.spawn(Yt,j,Ut,ft*1.06,Rt*1.2,dt*1.06,.35+J*.55,.006+.014*$*$+.008*z,.7,.95,a-Math.random()*t)}}n.end(),n.cnt=0}frame(t){!this.q.stable&&!this.W.skipImprint&&this.cut.render(this.sk.x,this.sk.z),this.air.update(t,rn(this.sk.vx,this.sk.vy,this.sk.vz))}};fi();ls();var Qe=(s=0,t=0,e=0)=>new P(s,t,e),AA=(s,t,e)=>s<t?t:s>e?e:s,jE=`
in vec2 aU;in vec3 aNr;out vec2 vU;out vec3 vN,vV,vP;out vec4 vA;out float vY;
#if defined(DECK) || defined(BOOT)
out vec3 skiLocal;
#endif
#ifdef TUBE
uniform vec3 uJ[3];uniform vec3 uSd,uFw,uAx;uniform float uKn,uSize;out float vT;
#endif
void main(){
#ifdef TUBE
  float t=position.y;
  // Keep the simulated ankle at its joint while the insulated hem closes
  // over the cuff of the rigid, fixed-size boot.
  if(uKn>0.)t-=clamp((.322-(.08+.0663*uSize))/(.835*uSize),.12,.27)*smoothstep(.51,1.,t);
  vec3 a=uJ[1]-uJ[0],b=uJ[2]-uJ[1];float w=uKn<0.?smoothstep(.36,.64,t):smoothstep(.40,.60,t);vec3 c=mix(uJ[0]+a*t*2.,uJ[1]+b*(t*2.-1.),w),dd=mix(normalize(a),normalize(b),w);if(uKn<0.){float w0=1.-smoothstep(.13,.42,t);c=mix(c,uJ[0]+uAx*t*.58,w0);dd=mix(dd,uAx,w0);}vT=uKn<0.?t:0.;vec3 d=normalize(dd);vec3 s=normalize(uSd-d*dot(uSd,d)),f=cross(s,d);if(dot(f,uFw)<0.)f=-f;float kn=exp(-pow((t-.49)/.10,2.))*max(uKn,0.);
  float ripple=sin(t*71.+position.x*33.)*.032+sin(t*42.-position.z*55.)*.023;
  float radius=uSize*(uKn<0.?.92+ripple*(.45+smoothstep(.18,.48,t)):1.);
  if(uKn>0.)radius*=1.+.025*sin(94.*t+position.x*18.)-.067*smoothstep(.68,.9,t);
  vec3 r=c+(s*position.x-f*position.z)*radius+f*kn;vec3 N=s*aNr.x+d*aNr.y-f*aNr.z;
#else
  #if defined(DECK) || defined(BOOT)
  skiLocal=position;
  #endif
  vec3 r=(modelMatrix*vec4(position,1.)).xyz;vec3 N=mat3(modelMatrix)*aNr;
#endif
  vN=N;vU=aU;vP=r;vec3 e=r-cameraPosition;vV=e;vY=r.y+uO.y;vA=air(e,vY,cameraPosition.y+uO.y);gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}`,$E=`
uniform sampler2D tA,tB,tY,tYb;uniform vec4 uMat,uLa;uniform float uShade,uSkyR;in vec2 vU;in vec3 vN,vV,vP;in vec4 vA;in float vY;out vec4 o;
#if defined(DECK) || defined(BOOT)
in vec3 skiLocal;
uniform float powder;
#endif
#ifdef DECK
uniform vec3 deck,accent;uniform float pattern;
#endif
#ifdef TUBE
in float vT;
#endif
void main(){
  vec4 a=texture(tA,vU);vec3 b=texture(tB,vU).xyz;vec3 alb=pow(a.rgb,vec3(2.2)),N=normalize(vN),V=normalize(-vV);
  #ifdef DECK
  float a0=abs(skiLocal.x);
  float z=-skiLocal.z;
  if(skiLocal.y>.008&&a0<.049){
    float line=1.-smoothstep(.002,.005,abs(a0-.037));
    float ash=abs(z-.67+1.4*a0);
    float chevron=1.-smoothstep(.013,.017,min(ash,abs(ash-.05)));
    vec3 print=mix(deck,accent,max(max(line,chevron),smoothstep(.81,.82,z)));
    if(pattern>.5){
      float d=z+.9;
      float aa=max(.0015,fwidth(z)*.65);
      // Four small runs of screen-printed graphics. Distinctive at boot
      // distance, low-pass filtered when the deck leaves central vision.
      float u=pattern<1.5?d+a0*.45+.016*sin(skiLocal.x*57.):
              pattern<2.5?d-skiLocal.x*2.:
              pattern<3.5?d+.041*cos(skiLocal.x*43.+d*5.):d+a0*2.05;
      float grid=abs(fract(u/.169+.5)-.5)*.169;
      float ribbon=1.-smoothstep(.017-aa,.017+aa,grid);
      float foil=1.-smoothstep(.004-aa,.004+aa,abs(grid-.035));
      float mask=mix(.23,1.,smoothstep(.28,.42,abs(z)));
      vec3 art=mix(deck,accent,max(ribbon*.89,foil)*mask);
      art=mix(art,accent,max(line,smoothstep(.80,.84,z)));
      print=mix(print,art,1.-smoothstep(.015,.07,aa));
    }
    alb=mix(alb,print,.94);
  }
  #endif
  #if defined(DECK) || defined(BOOT)
  if(powder>.03){
    // Snow adheres in the recesses and breaks off again on a harder surface.
    // Object coordinates keep it still as the skier moves through the world.
    vec2 q=vec2(skiLocal.x+skiLocal.y*.73,skiLocal.z+skiLocal.y*.59);
    float f=sin(q.x*192.+q.y*33.)*sin(q.y*134.-q.x*41.);
    float grains=sin(q.x*527.+q.y*223.)*cos(q.y*731.);
    float coat;
    #ifdef DECK
    float rim=smoothstep(.023,.050,abs(skiLocal.x))*.46;
    coat=.23+rim+.16*sin(q.y*27.-q.x*42.)+.095*sin(q.y*60.);
    #else
    coat=.32+.44*(1.-smoothstep(.036,.21,skiLocal.y))+.06*max(0.,N.y);
    #endif
    float snow=smoothstep(.52,.72,coat*powder+.23*f+.13*grains);
    alb=mix(alb,vec3(.80,.88,.98)*(.96+.04*f),.95*snow);
    b.z=mix(b.z,.87,snow);
  }
  #endif
  // relief from the sculpted originals
  vec3 p1=dFdx(vP),p2=dFdy(vP);vec2 u1=dFdx(vU),u2=dFdy(vU);vec3 q2=cross(p2,N),q1=cross(N,p1);vec3 t=q2*u1.x+q1*u2.x,bt=q2*u1.y+q1*u2.y;float iv=inversesqrt(max(max(dot(t,t),dot(bt,bt)),1e-20));vec2 n=b.xy*2.-1.;n.y=-n.y;N=normalize(t*iv*n.x+bt*iv*n.y+N*sqrt(max(1.-dot(n,n),.05)));
  if(!gl_FrontFacing){N=-N;
#ifndef TUBE
    alb*=.12;
#endif
  }
  float r=clamp(a.a,.12,1.),r2=r*r,nl=dot(N,uSun),nv=max(dot(N,V),.03);vec3 H=normalize(uSun+V);float nh=max(dot(N,H),0.),vh=max(dot(V,H),0.),D=r2*r2/(3.1416*pow(nh*nh*(r2*r2-1.)+1.,2.)),F=.04+.96*pow(1.-vh,5.),k=r2*.5,G=.25/((max(nl,0.)*(1.-k)+k)*(nv*(1.-k)+k));
  float sh=uShade*sunAt(vY),ao=b.z;vec3 s=uSunC*sh;vec3 am=amb(N,vY)*ao;am+=(.5-.5*N.y)*(s*.30+amb(vec3(0.,1.,0.),vY)*.62)*ao*.9;          // snow throws a lot of light back up
  float cl=smoothstep(.62,.80,r);                                                                    // cloth: soft edge light instead of shine
  vec3 c=alb*(s*max(nl,0.)+am)+s*max(nl,0.)*D*G*F*(1.-cl)+alb*cl*pow(1.-nv,3.)*(am*1.4+s*max(nl+.4,0.)*.5);
  vec3 R=reflect(-V,N);float fr=(.04+.96*pow(1.-nv,5.)*(1.-r*.75))*(1.-cl*.96);vec3 en=mix(amb(R,vY)*.95,(s*.30+amb(vec3(0.,1.,0.),vY))*.8,smoothstep(.12,-.25,R.y));
  if(above(vY)>.02&&R.y>0.&&r<.5){vec2 su=vec2(fract(atan(R.x,-R.z)/6.2831853),(.5-asin(clamp(R.y,-1.,1.))/3.14159265)*uSkyR);en=mix(en,SKYT(tYb,tY,su,1.+r*9.)*uAmb,above(vY)*(1.-r));}
  {float l=max(dot(N,uLa.xyz),0.);vec3 L=uLamp.rgb*uLamp.w*uLa.w;c+=alb*L*(l*.95+.20+.25*(1.-N.y))*ao+L*l*D*G*F*(1.-cl);}
  c+=en*fr*ao;o=fin(c*vA.a+vA.rgb);}`,hA=class{constructor(t){this.W=t,this.group=new Ue,this.tips=[null,null],this.shade=1}load(t,e,i,n,r,a){let o=this.W,l=g=>{let C=e[g],v=new Ee,x=new Float32Array(C.vc*3),_=new Float32Array(C.vc*3),y=new Float32Array(C.vc*2);for(let m=0;m<C.vc;m++){let E=C.v0+m;for(let B=0;B<3;B++)x[3*m+B]=t.p[3*E+B]/16384,_[3*m+B]=t.n[3*E+B]/127;y[2*m]=t.u[2*E]/65535,y[2*m+1]=t.u[2*E+1]/65535}return v.setAttribute("position",new Vt(x,3)),v.setAttribute("aNr",new Vt(_,3)),v.setAttribute("aU",new Vt(y,2)),v.setIndex(new Vt(t.t.slice(C.t0,C.t0+C.tc),1)),v},c=this.u={...o.sh.u,powder:{value:0},tA:{value:i},tB:{value:n},tY:{value:r},tYb:{value:o.skyBase},uSkyR:{value:1/a},uMat:{value:new Wt},uShade:{value:1},uLa:{value:this.la=new Wt(0,1,0,0)}},A=(g={},C={})=>new Xt({glslVersion:le,uniforms:{...c,...g},defines:C,side:be,vertexShader:zt+jE,fragmentShader:zt+$E}),h=A(),d=(g,C=h)=>{let v=new kt(l(g),C);return v.frustumCulled=!1,v.renderOrder=0,this.group.add(v),v};this.deck=A({pattern:{value:0},deck:{value:new qt},accent:{value:new qt}},{DECK:1});let u=A({},{BOOT:1});this.ski=[0,1].map(()=>{let g=new Ue;for(let C of["ski","boot","binding"]){let v=new kt(l(C),C==="ski"?this.deck:u);v.frustumCulled=!1,v.renderOrder=0,g.add(v)}return g.matrixAutoUpdate=!0,this.group.add(g),g}),this.hand=[0,1].map(g=>{let C=new Ue,v=new kt(l("glove"),h),x=new kt(l("pole"),h);return v.frustumCulled=x.frustumCulled=!1,g===0&&(v.scale.x=-1),C.add(v,x),C.pole=x,this.group.add(C),C});let f=(g,C)=>[0,1].map(()=>{let v=A({uJ:{value:[Qe(),Qe(),Qe()]},uSd:{value:Qe(1,0,0)},uFw:{value:Qe(0,0,-1)},uAx:{value:Qe(0,1,0)},uKn:{value:C},uSize:{value:1}},{TUBE:1}),x=d(g,v);return x.J=v.uniforms.uJ.value,x.S=v.uniforms.uSd.value,x.F=v.uniforms.uFw.value,x.X=v.uniforms.uAx.value,x});this.leg=f("leg",.012),this.arm=f("arm",-1),this.body=f("body",0),this.body[1].visible=!1;let I=new _s(.1,32,18),p=new Xt({glslVersion:le,vertexShader:"out vec3 n;out vec2 tc;void main(){n=normal;tc=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`in vec3 n;in vec2 tc;out vec4 outColor;void main(){
        float seam=.96+.07*cos(tc.x*182.)*smoothstep(.12,.32,abs(n.x)+abs(n.z))+.028*sin(tc.y*270.);
        float light=.95+.16*n.y+.15*n.x;
        outColor=vec4(vec3(.165,.213,.286)*light*seam,1.);
      }`});this.collar=new kt(I,p),this.group.add(this.collar),this.makeWatch(),this.ready=!0}equip(t){this.deck.uniforms.pattern.value=t.pattern||0,this.deck.uniforms.deck.value.set(t.color),this.deck.uniforms.accent.value.set(t.stripe);for(let e of this.ski)e.children[0].scale.x=t.id==="sora"?1.24:1}poleTip(t){return this.tips[t]}makeWatch(){let t=this.wc=document.createElement("canvas");t.width=256,t.height=288,this.wx=t.getContext("2d");let e=this.wt=new ts(t);e.colorSpace=je,e.generateMipmaps=!0,e.minFilter=si,e.anisotropy=4;let i=(I,p,g)=>{let C=new Zs;return C.moveTo(-I+g,-p),C.lineTo(I-g,-p),C.quadraticCurveTo(I,-p,I,-p+g),C.lineTo(I,p-g),C.quadraticCurveTo(I,p,I-g,p),C.lineTo(-I+g,p),C.quadraticCurveTo(-I,p,-I,p-g),C.lineTo(-I,-p+g),C.quadraticCurveTo(-I,-p,-I+g,-p),C},n=new co(i(.0235,.0262,.008),{depth:.0085,bevelEnabled:!0,bevelThickness:.0018,bevelSize:.0018,bevelSegments:3,curveSegments:8}),r=new ho(i(.0208,.0234,.006),8),a=r.attributes.position,o=r.attributes.uv;for(let I=0;I<a.count;I++)o.setXY(I,a.getX(I)/.0416+.5,a.getY(I)/.0468+.5);let l=this.W.sh.u,c=new Xt({glslVersion:le,uniforms:l,vertexShader:zt+"out vec3 n,v;out float y;void main(){n=mat3(modelMatrix)*normal;vec3 r=(modelMatrix*vec4(position,1.)).xyz;v=cameraPosition-r;y=r.y+uO.y;gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+"in vec3 n,v;in float y;out vec4 o;void main(){vec3 N=normalize(n),V=normalize(v),H=normalize(V+uSun);o=fin(vec3(.035,.037,.042)*(uSunC*sunAt(y)*max(dot(N,uSun),0.)+amb(N,y))+uSunC*sunAt(y)*pow(max(dot(N,H),0.),70.)*.6+amb(reflect(-V,N),y)*(.05+.5*pow(1.-max(dot(N,V),0.),4.)));}"}),A=new Xt({glslVersion:le,uniforms:{...l,tW:{value:e}},vertexShader:zt+"out vec2 q;out vec3 n,v;out float y;void main(){q=uv;n=mat3(modelMatrix)*normal;vec3 r=(modelMatrix*vec4(position,1.)).xyz;v=cameraPosition-r;y=r.y+uO.y;gl_Position=projectionMatrix*viewMatrix*vec4(r,1.);}",fragmentShader:zt+"in vec2 q;in vec3 n,v;in float y;uniform sampler2D tW;out vec4 o;void main(){vec3 N=normalize(n),V=normalize(v);vec3 c=texture(tW,q).rgb;vec3 g=amb(reflect(-V,N),y)*(.02+.45*pow(1.-max(dot(N,V),0.),4.));o=vec4(clamp(c+film(g)*.8,0.,1.),1.);}"}),h=this.watch=new Ue,d=new kt(n,c),u=new kt(r,A);u.position.z=.0108;for(let I of[d,u])I.frustumCulled=!1,I.renderOrder=0;h.add(d,u),h.position.set(-.0655,.147,.003);let f=new ge().makeBasis(Qe(0,0,-1),Qe(0,1,0).multiplyScalar(1),Qe(-1,0,0));h.quaternion.setFromRotationMatrix(f),h.rotateX(-.1),this.hand[0].add(h)}drawWatch(t,e){let i=this.wx,n=this.info?.();i.fillStyle="#060f19",i.fillRect(0,0,256,288),i.textAlign="center",i.lineWidth=12,i.lineCap="round";let r=(o,l,c,A="#f8fbff")=>{i.fillStyle=A,i.font="600 "+c+'px "Barlow Condensed","Zen Kaku Gothic New",sans-serif',i.fillText(o,128,l,238)},a=(o,l)=>{i.strokeStyle=l,i.beginPath(),i.arc(128,116,100,Math.PI*.77,Math.PI*(.77+1.46*o)),i.stroke()};if(a(1,"#22344a"),t.flow>.02&&a(t.flow,"#ff7043"),r(Math.round(t.speed*3.6),128,93),r("km/h",162,27,"#a8c9df"),e.fps&&r(e.fps,65,29,"#ffd777"),n){let o=n.dir;i.save(),i.translate(128,192),i.rotate(o),i.beginPath(),i.moveTo(0,-21),i.lineTo(15,13),i.lineTo(0,6),i.lineTo(-15,13),i.closePath(),i.fillStyle=n.off?"#ff7949":"#68f1e6",i.fill(),i.restore(),r(Math.ceil(n.remaining)+" m",248,40);let l=n.mode==="race"?n.total.toFixed(1)+" s   "+n.passed+"/"+n.route.gates.length:n.mode==="air"?n.score+" pt   \xD7"+n.mult.toFixed(2):"\u6D41\u308C  "+Math.round(t.flow*100)+"%";r(l,279,26,"#9ee9ed")}else r(Math.round(e?.alt??t.y)+" m",255,43);this.wt.needsUpdate=!0}update(t,e,i=.014){if(!this.ready)return;let n=this.W.O,r=t.sk,a=t.in,o=a.stature,l=o/1.7;for(let R of[...this.leg,...this.arm,this.body[0]])R.material.uniforms.uSize.value=l;{let R=this.W.lampAt(r.x,r.z),L=Math.min(1,i*8),F=this.la;R?(F.x+=(R.dx-F.x)*L,F.y+=(R.dy-F.y)*L,F.z+=(R.dz-F.z)*L,F.w+=(R.E-F.w)*L):F.w*=1-L,this.W.lampHere?.copy(F)}this.u.uShade.value+=((this.W.sunHere?this.W.sunHere(r.x,r.z):1)-this.u.uShade.value)*Math.min(1,i*9),this.watch.visible=e&&(a.o.hud&&!this.hideWatch?.()||a.o.fps),this.wT=(this.wT||0)-i,this.wT<0&&this.watch.visible&&(this.wT=.12,this.drawWatch(r,{alt:r.y-(this.W.altShift?.(r.x,r.z)||0),fps:this.fps?.()}));let c=this.u.powder,A=r.air?.32:r.snow*AA(.26+r.speed*.047,.25,1);c.value+=(A-c.value)*(1-Math.exp(-i*(A>c.value?2.9:.43))),t.ski.forEach((R,L)=>{let F=this.ski[L];F.position.set(R.p.x-n.x,R.p.y-n.y+.004,R.p.z-n.z),F.quaternion.copy(R.q)});let h=t.dolly,d=new Xe,u=Qe();for(let R=0;R<2;R++){let L=a.hands[R],F=this.hand[R],N=!e||a.c.blades||!L.on;if(F.pole.scale.z=o*.7/1.1,!N)u.copy(L.p),d.copy(L.q);else{let z=R?1:-1,V=Math.sin(t.t*2.1+R*2.4)*.012*(1+r.speed*.03),Z=r.edge,st=r.crouch,_t=t.pole[R],J=r.air?.06:0;u.set((z*(.34-.095*st)+Z*.04)*l,(1.04-.26*st+V+z*Z*-.09+J)*l-(e?a.seat:0),(-.41+.02*st)*l);let $=Qe(z*(.16-.1*st),-.74+.62*st,.62+.25*st).normalize(),rt=Qe(z*.1,-.3,.95),ut=rt.addScaledVector($,-rt.dot($)).normalize(),at=Qe().crossVectors(ut,$);d.setFromRotationMatrix(new ge().makeBasis(at,ut,$));let wt=new Xe().setFromAxisAngle(Qe(0,1,0),a.yaw0);u.applyQuaternion(wt),u.x+=a.neu.x,u.z+=a.neu.z,d.premultiply(wt)}F.visible=!0,F.position.copy(u).applyMatrix4(h.matrixWorld),F.quaternion.copy(h.quaternion).multiply(d),F.updateMatrixWorld(!0);let H=Qe(0,0,o*.7).applyMatrix4(F.matrixWorld);this.tips[R]=H.add(n)}let f=e?a.head.clone():Qe(a.neu.x,o*.936*(1-.25*r.crouch),a.neu.z),I=e?AA((a.H-a.head.y)/a.H/.25,0,1):r.crouch,p=Qe(Math.cos(r.rig),0,-Math.sin(r.rig)),g=Qe(-Math.sin(r.rig),0,-Math.cos(r.rig)),C=Qe(a.neu.x+(f.x-a.neu.x)*.54,0,a.neu.z+(f.z-a.neu.z)*.54).applyMatrix4(h.matrixWorld).addScaledVector(g,-(.035+.112*I)*l);C.y=0;for(let R=0;R<2;R++){let L=this.leg[R],F=R?1:-1,N=t.ski[R],H=Qe(0,.08+o*.039,.01).applyQuaternion(N.q).add(N.p).sub(n),z=C.clone().addScaledVector(p,F*.058*o),V=.245*o,Z=.246*o,st=(V+Z)*.9945-.66*I*o*.936*.25,_t=(H.x-z.x)**2+(H.z-z.z)**2;z.y=H.y+Math.sqrt(Math.max(.028,st*st-_t)),C.y+=z.y*.5;let J=H.clone().sub(z),$=J.length(),rt=g.clone().addScaledVector(p,F*.075+(N.e||0)*.31);rt.addScaledVector(J,-rt.dot(J)/($*$)).normalize();let ut=AA((V*V-Z*Z+$*$)/(2*$),-.98*V,.999*V),at=Math.sqrt(Math.max(0,V*V-ut*ut)),wt=z.clone().addScaledVector(J,ut/$).addScaledVector(rt,at);L.J[0].copy(z),L.J[1].copy(wt),L.J[2].copy(H),L.S.copy(p),L.F.copy(rt),L.visible=!0}let v=this.body[0],x=f.clone().applyMatrix4(h.matrixWorld),_=Qe(0,1,0).applyQuaternion(h.quaternion),y=C.clone(),m=x.clone().addScaledVector(_,-.154*o).addScaledVector(g,-.15*l),E=m.clone().sub(y).normalize();v.J[0].copy(m),v.J[2].copy(y).addScaledVector(E,-.09),v.J[1].copy(m).lerp(v.J[2],.5).addScaledVector(g,-.015),v.S.copy(p),v.F.copy(g),this.collar.position.copy(m).addScaledVector(E,-.012),this.collar.scale.set(1.17*l,.71*l,1.13*l),this.collar.quaternion.setFromUnitVectors(_,E);for(let R=0;R<2;R++){let L=this.arm[R],F=this.hand[R],N=R?1:-1;L.visible=F.visible;let H=Qe(N*.012,.128,.003).applyMatrix4(F.matrixWorld),z=Qe(0,1,0).applyQuaternion(F.quaternion),V=m.clone().addScaledVector(p,N*o*.096).addScaledVector(E,-.043*l),Z=V.clone().sub(H),st=Z.length();L.X.copy(z);let _t=.146*o+.043,J=.186*o,$=H.clone(),rt=V.clone().sub($),ut=Math.max(.12,rt.length()),at=rt.clone().multiplyScalar(1/ut),wt=AA((_t*_t-J*J+ut*ut)/(2*ut),-.1,_t*.995),ce=Math.sqrt(Math.max(_t*_t-wt*wt,4e-4)),Dt=Qe(0,-1,0).addScaledVector(p,N*.55).addScaledVector(g,-.25).addScaledVector(z,.5);Dt.addScaledVector(at,-Dt.dot(at)).normalize();let Yt=$.clone().addScaledVector(at,wt).addScaledVector(Dt,ce).lerp($.clone().addScaledVector(z,_t),.32);L.J[0].copy($),L.J[1].copy(Yt),L.J[2].copy(V),L.S.copy(Qe(1,0,0).applyQuaternion(F.quaternion)),L.F.copy(Qe(0,0,-1).applyQuaternion(F.quaternion))}let B=this.W.u,S=B.uCa.value,b=B.uCb.value,Q=0,T=(R,L,F)=>{S[Q].set(R.x,R.y,R.z,F),b[Q++].set(L.x,L.y,L.z,0)};B.uBd.value.set(C.x,C.y,C.z,r.y>B.uCl.value.y-30?1:0),T(v.J[0],v.J[2],.165),T(x.clone().addScaledVector(_,.03),x.clone().addScaledVector(_,-.07).addScaledVector(g,-.05),.115);for(let R=0;R<2;R++){let L=this.leg[R].J,F=this.arm[R].J,N=t.ski[R],H=this.hand[R];T(L[0],L[1],.095),T(L[1],L[2],.08),T(F[2],F[1],.062),T(F[1],H.position,.055);let z=Qe(N.p.x-n.x,N.p.y-n.y+.02,N.p.z-n.z);T(z.clone().addScaledVector(N.f,.92),z.clone().addScaledVector(N.f,-.8),.035);let V=Qe(0,0,o*.7).applyMatrix4(H.matrixWorld);T(H.position,V,.011)}}};var an=(s,t,e)=>s<t?t:s>e?e:s,uA=class{constructor(){this.on=!1,this.vol={music:.8,sfx:1},this.st={},this.notes=[],this.chord=0}init(){if(this.c){this.c.state==="suspended"&&this.c.resume?.().catch(()=>{});return}if(this.noDevice)return;let t;try{t=this.c=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"})}catch{this.noDevice=!0;return}this.on=!0,this.fx={};for(let v of["snow","crowd"])fetch("data/sfx/"+v+".mp3").then(x=>{if(!x.ok)throw Error(v);return x.arrayBuffer()}).then(x=>t.decodeAudioData(x)).then(x=>{this.fx[v]=x}).catch(()=>{this.fx[v]=!1});let e=this.master=t.createGain(),i=t.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=3.2,i.attack.value=.004,i.release.value=.22,e.connect(i),i.connect(t.destination),e.gain.value=.9;let n=this.sfx=t.createGain();n.connect(e),n.gain.value=this.vol.sfx;let r=this.rev=t.createConvolver(),a=t.sampleRate*2.6|0,o=t.createBuffer(2,a,t.sampleRate);for(let v=0;v<2;v++){let x=o.getChannelData(v),_=0;for(let y=0;y<a;y++){let m=y/t.sampleRate,E=Math.exp(-m*2.6)*(m<.018?m/.018:1),B=Math.random()*2-1;_+=(B-_)*Math.max(.06,.55-m*.22),x[y]=_*E}for(let[y,m]of[[.31,.5],[.52,.33],[.83,.2]])for(let E=0;E<900;E++)x[(y+(v?.017:0))*t.sampleRate+E|0]+=(Math.random()*2-1)*m*.25*(1-E/900)}r.buffer=o;let l=this.rg=t.createGain();l.gain.value=.5,r.connect(l),l.connect(n);let c=v=>{let x=t.sampleRate*5|0,_=t.createBuffer(2,x,t.sampleRate);for(let y=0;y<2;y++){let m=_.getChannelData(y),E=0,B=0,S=0,b=0;for(let T=0;T<x;T++){let R=Math.random()*2-1;v===0?m[T]=R*.5:v===1?(B=.99765*B+R*.099046,S=.963*S+R*.2965164,b=.57*b+R*1.0526913,m[T]=(B+S+b+R*.1848)*.11):(E=(E+.02*R)/1.02,m[T]=E*3.2)}let Q=2e3;for(let T=0;T<Q;T++){let R=T/Q;m[T]=m[T]*R+m[x-Q+T]*(1-R)}}return _};this.wh=c(0),this.pk=c(1),this.br=c(2);let A=(v,x=1,_=0)=>{let y=t.createBufferSource();return y.buffer=v,y.loop=!0,y.loopEnd=v.duration-2e3/t.sampleRate,y.playbackRate.value=x,y.start(0,_),y},h=(v,x,_=.7)=>{let y=t.createBiquadFilter();return y.type=v,y.frequency.value=x,y.Q.value=_,y},d=(v=0)=>{let x=t.createGain();return x.gain.value=v,x},u=(...v)=>{for(let x=0;x<v.length-1;x++)v[x].connect(v[x+1]);return v[v.length-1]},f=t.createChannelMerger(2);this.ear=[0,1].map(v=>{let x=h("bandpass",240,.5),_=h("bandpass",1400,.8),y=d(),m=d(),E=A(this.pk,1+v*.03,v*1.7);E.connect(x),E.connect(_),x.connect(y),_.connect(m);let B=d(1);return y.connect(B),m.connect(B),B.connect(f,0,v),{lo:x,hi:_,g:y,h:m}}),f.connect(n);let I=()=>{let v=t.createStereoPanner?t.createStereoPanner():d(1);return v.connect(n),v};this.pan=I();let p=(v,x,_,y,m)=>{let E=d();return u(A(v,y,m),x,_,E,this.pan),{f1:x,f2:_,g:E}};this.gl=p(this.wh,h("highpass",1700),h("lowpass",7200),.9,.3),this.pw=p(this.pk,h("lowpass",820),h("highpass",90),.8,1.1),this.ca=p(this.wh,h("bandpass",1250,.9),h("lowpass",5200),.7,2.2),this.sd=p(this.br,h("lowpass",1500),h("highpass",120),1.35,.8),this.ru=p(this.br,h("lowpass",130),h("highpass",28),1,2),this.am=t.createGain();let g=A(this.br,.09,0),C=d(2.2);g.connect(C),C.connect(this.sd.g.gain),this.sdm=C,C.gain.value=0,this.mus=d(this.vol.music),this.mf=h("lowpass",19e3,.5),this.mus.connect(this.mf),this.mf.connect(e)}set(t,e,i=.06){t.setTargetAtTime(e,this.c.currentTime,i)}focus(t){if(!this.c)return;let e=this.c.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t?.9:0,e,.042),t&&this.c.state==="suspended"&&this.c.resume().catch(()=>{})}volumes(){this.c&&(this.set(this.sfx.gain,this.vol.sfx),this.set(this.mus.gain,this.vol.music))}async loadMusic(t,e){this.init();let i=this.c;if(!i||!this.vol.music||this.pending?.id===e.id)return;if(this.pending?.controller.abort(),this.cur===e.id){this.pending=null;return}let n=new AbortController,r=this.pending={id:e.id,controller:n},a=async c=>{let A=await fetch(t+c,{signal:n.signal});if(!A.ok)throw Error(c+" "+A.status);return i.decodeAudioData(await A.arrayBuffer())},o;try{o=await Promise.all(e.stems.map(c=>a(c.f)))}catch{r===this.pending&&(this.pending=null,this.stopMusic(.4),this.unavailable=e.id);return}if(r!==this.pending)return;this.pending=null,this.unavailable=null,this.stopMusic(1.5);let l=i.currentTime+.12;this.cur=e.id,this.def=e,this.start=l,this.lay=o.map((c,A)=>{let h=i.createBufferSource(),d=i.createGain();h.buffer=c,h.loop=!0;let u=e.pre||0;return h.loopStart=u,h.loopEnd=e.len?u+e.len:c.duration,d.gain.value=0,h.connect(d),d.connect(this.mus),h.start(l,u),{s:h,g:d,at:e.stems[A].at,v:e.stems[A].v??1,w:e.stems[A].w??.2}})}stopMusic(t=1){for(let e of this.lay||[])this.set(e.g.gain,0,t/3),e.s.stop(this.c.currentTime+t+1);this.lay=null,this.cur=null}silenceMusic(){this.pending?.controller.abort(),this.pending=null,this.lay&&this.stopMusic(.35)}contact(t,e,i,n=1){let r=this.c,a=this.fx?.snow;if(!a||!this.vol.sfx||e<.02)return;let[o,l]=[[.015,.52],[.63,.94],[1.84,.54],[2.55,1.76],[4.42,1.26]][t],c=r.currentTime,A=r.createBufferSource(),h=r.createGain();if(A.buffer=a,A.playbackRate.value=n,A.connect(h),r.createStereoPanner){let d=r.createStereoPanner();d.pan.value=an(i,-.86,.86),h.connect(d),d.connect(this.sfx)}else h.connect(this.sfx);h.gain.setValueAtTime(0,c),h.gain.linearRampToValueAtTime(e,c+.015),h.gain.setValueAtTime(e*.91,c+l*.57/n),h.gain.exponentialRampToValueAtTime(1e-4,c+l*.99/n),A.start(c,o,l)}resort(t,e,i){if(!this.c||(t!==this.attending&&(this.attending=t,this.crowd&&(this.set(this.crowd.g.gain,0,.035),this.crowd.src.stop(this.c.currentTime+.17)),this.crowd=null),!t||t.mode==="free"||t.practice||!this.fx.crowd||!this.vol.sfx))return;let n=t.route.finish,r=n.x-e.x,a=n.z-e.z,o=Math.hypot(r,a);if(!t.applause&&t.remaining<75&&o<an(e.speed*1.68,16,54)){t.applause=!0;let l=this.c,c=l.createBufferSource(),A=l.createGain(),h=l.createStereoPanner?.();c.buffer=this.fx.crowd,A.gain.value=0,c.connect(A),h?(A.connect(h),h.connect(this.sfx)):A.connect(this.sfx),this.crowd={src:c,g:A,pan:h},c.start(),c.onended=()=>{this.crowd?.src===c&&(this.crowd=null)}}if(this.crowd){this.set(this.crowd.g.gain,Math.min(.98,24/Math.max(1,o)));let l=e.rig+i;this.crowd.pan&&this.set(this.crowd.pan.pan,an((Math.cos(l)*r-Math.sin(l)*a)/Math.max(o,15)*.76,-.72,.72))}}update(t,e,i=0,n=!0){if(!this.c)return;let r=n?t.speed:0,a=an(r/33,0,1.3),o=n&&t.air,l=!n||o?0:an(t.load,.2,1.7),c=t.snow,A=Math.abs(t.edge),h=an(t.slip/6,0,1),d=t.flow;this.ear.forEach((f,I)=>{let p=I?1:-1,g=1+.5*p*Math.sin(-i),C=(.05+Math.pow(a,1.55)*1.25)*g*(o?1.18:1);this.set(f.g.gain,C*1.15),this.set(f.lo.frequency,170+a*330+60*Math.sin(t.time*.9+I*2)+(o?90:0)),this.set(f.h.gain,Math.pow(a,2.3)*.4*g),this.set(f.hi.frequency,900+a*1700+180*Math.sin(t.time*1.7+I))});let u=Math.pow(an(r/26,0,1.2),1.2)*l;if(this.set(this.gl.g.gain,u*(.05+.115*(1-c))*(1-.35*A)),this.set(this.gl.f1.frequency,1500+a*1500),this.set(this.pw.g.gain,u*c*(.42+.35*A)),this.set(this.pw.f1.frequency,520+a*700+A*500),this.set(this.ca.g.gain,u*Math.pow(A,1.3)*(.16+.3*(1-c))),this.set(this.ca.f1.frequency,820+a*760+A*520),this.set(this.sd.g.gain,h*l*.52),this.set(this.sdm.gain,h*l*1.5),this.set(this.ru.g.gain,u*(1-c*.6)*.34+0),this.pan.pan&&this.set(this.pan.pan,an(-t.edge*.38,-.6,.6)),this.lay){this.set(this.mf.frequency,o&&t.airT>.18?720:19e3,o?.1:.045);let f=n?d:.12;for(let I of this.lay)this.set(I.g.gain,I.v*(I.at<=0?1:an((f-I.at)/I.w,0,1)),.35)}}hit(t){let e=this.c;if(!e||!(t.mus?this.vol.music:this.vol.sfx))return;let i=e.currentTime+(t.d||0),n=e.createGain(),r=e.createStereoPanner?e.createStereoPanner():e.createGain();r.pan&&(r.pan.value=an(t.pan||0,-1,1));let a;t.f?(a=e.createOscillator(),a.type=t.w||"sine",a.frequency.setValueAtTime(t.f,i),t.f2&&a.frequency.exponentialRampToValueAtTime(t.f2,i+t.l)):(a=e.createBufferSource(),a.buffer=t.b||this.wh,a.playbackRate.value=t.r||1),n.gain.setValueAtTime(0,i),n.gain.linearRampToValueAtTime(t.g,i+(t.a||.003)),n.gain.exponentialRampToValueAtTime(4e-4,i+t.l);let o=a;if(t.lp){let l=e.createBiquadFilter();l.type=t.ft||"lowpass",l.frequency.setValueAtTime(t.lp,i),t.lp2&&l.frequency.exponentialRampToValueAtTime(t.lp2,i+t.l),l.Q.value=t.q||.7,o.connect(l),o=l}if(o.connect(n),n.connect(r),r.connect(t.mus?this.mus:this.sfx),t.rv&&!t.mus){let l=e.createGain();l.gain.value=t.rv,r.connect(l),l.connect(this.rev)}t.f?a.start(i):a.start(i,Math.random()*3),a.stop(i+t.l+.05)}event(t,e){if(!this.c)return;let i=an(e.speed/28,0,1.2);if(t.k==="land"){let n=an(t.v/8,.12,1.3);this.contact(e.snow>.5?4:1,.45+n*.71,-e.edge*.52,.95+i*.24),this.hit({f:105,f2:38,l:.26+.12*n,g:.5*n}),this.hit({b:this.br,lp:520,lp2:120,l:.42,g:1.5*n}),this.hit({b:this.pk,lp:2600,lp2:320,l:.55+.4*n,g:.85*n*(.4+.6*e.snow),rv:.25})}else if(t.k==="pop")this.hit({b:this.pk,lp:900,lp2:2600,l:.2,g:.42});else if(t.k==="plant")this.contact(2,.37,t.side?.71:-.71,.98+Math.random()*.19),this.hit({b:this.wh,ft:"bandpass",lp:3300,lp2:1500,q:1.2,l:.07,g:.26,pan:t.side?.5:-.5}),this.hit({b:this.br,lp:420,l:.08,g:.45,pan:t.side?.5:-.5});else if(t.k==="miss")this.hit({b:this.pk,ft:"bandpass",lp:500,lp2:1900,q:.9,l:.34,a:.1,g:1.25*(.5+i),pan:t.side*.85,rv:.12}),this.hit({b:this.br,lp:300,l:.3,a:.08,g:.9*i,pan:t.side*.7});else if(t.k==="brush")this.hit({b:this.pk,lp:1500,lp2:260,l:.5,g:1.1});else if(t.k==="crash")this.hit({f:80,f2:30,l:.5,g:.9}),this.hit({b:this.br,lp:700,lp2:90,l:.8,g:2.4}),this.hit({b:this.pk,lp:3e3,lp2:260,l:1.3,g:1.3,rv:.5});else if(t.k==="turn"&&t.n>0){let n=t.quality||.5;this.contact(e.snow>.65?3:t.n%2?0:1,.41+.61*n,-t.side*.58,.81+i*.42+Math.random()*.08),this.hit({b:this.wh,ft:"bandpass",lp:1350+1700*n,lp2:5100,q:3,l:.21,g:.09+.18*n,pan:-t.side*.55}),this.def?.scale&&this.cur&&this.c.currentTime>=this.start&&this.note(t.n,.13+.1*e.flow)}}note(t,e){let i=this.def,n=this.c,r=60/i.bpm,a=r/2,o=n.currentTime-this.start,l=Math.ceil(o/a-.12)*a,c=Math.floor(l/(r*(i.beats||4)))%i.chords.length,A=i.chords[c],h=(t-1)%8,d=[0,1,2,3,4,5,4,6][h],u=A[d%A.length]+12*Math.floor(d/A.length)+(i.oct||0),f=440*Math.pow(2,(u-69)/12),I=Math.max(0,l-o);for(let[p,g,C]of[[1,1,1.6],[2.003,.42,.9],[3.01,.18,.5],[5.02,.07,.25]])this.hit({f:f*p,l:C,g:e*g*.62,a:.004,d:I,mus:1,rv:.6,pan:t&1?.28:-.28})}ui(t){this.init();let e={move:[880,.05,.05],ok:[1318,.16,.09],back:[660,.1,.07]}[t]||[880,.05,.05];this.hit({f:e[0],l:e[1]+.12,g:e[2],rv:.3}),t==="ok"&&this.hit({f:e[0]*1.5,l:.3,g:e[2]*.7,d:.06,rv:.3})}};var Os=new URLSearchParams(location.search),Ea=s=>document.querySelector(s),gs=(s=0,t=0,e=0)=>new P(s,t,e),va=(s,t,e)=>s<t?t:s>e?e:s,Wg=!1,_u=/Quest|OculusBrowser/i.test(navigator.userAgent),Ps=!_u&&matchMedia("(pointer:coarse)").matches,Fo={quest:{name:"quest",grid:20,r0:12,aniso:4,imp:12e3,far:1700,thin:650,dh:6.5,d:[9,24,60,150],wd:[22,52],wimp:5200,wfar:420,puffs:1120,sprayMax:220,spray:.61,burst:37,flakes:900,trackNear:240,scale:1,fov:.5,hz:72},phone:{name:"phone",grid:18,r0:11,aniso:4,imp:9e3,far:1500,thin:600,dh:5,d:[8,22,55,130],wd:[20,46],wimp:4200,wfar:380,puffs:700,sprayMax:110,spray:.34,burst:24,flakes:600,trackNear:220,scale:1,fov:0,hz:60},pc:{name:"pc",grid:28,r0:15,aniso:8,imp:26e3,far:3200,thin:1500,dh:15,d:[24,55,115,230],wd:[45,95],wimp:16e3,wfar:900,puffs:3600,sprayMax:760,spray:1,burst:70,flakes:3200,trackNear:420,scale:1.15,fov:0,hz:90}},fA="yuki.playtest.",ya={get(s,t){try{let e=localStorage.getItem(fA+s);return e===null?t:JSON.parse(e)}catch{return t}},set(s,t){try{localStorage.setItem(fA+s,JSON.stringify(t))}catch{}}},dA=ya.get("best",{}),ps=new Ko({getItem:()=>localStorage.getItem(fA+"career.v2"),setItem:(s,t)=>localStorage.setItem(fA+"career.v2",t)}),Te=up(ya.get("opt",{})),Vg=Os.get("q"),Ui={...Object.hasOwn(Fo,Vg)?Fo[Vg]:_u?Fo.quest:Ps?Fo.phone:Fo.pc};Ui.stable=Os.get("snow")==="stable"||Os.get("snow")!=="detail"&&Ui.name==="quest";Ui.stable&&Object.assign(Ui,{grid:16,r0:9,flakes:320,puffs:640,spray:.38,sprayMax:128,burst:24});document.body.dataset.snow=Ui.stable?"stable":"detail";var qg=Ea("#c"),Gt=(()=>{try{return new Dc({antialias:Os.get("aa")!=="0",powerPreference:"high-performance",canvas:qg})}catch(s){throw Ea("#load b").textContent="3D\u3092\u8868\u793A\u3067\u304D\u306A\u304B\u3063\u305F",Ea("#load .track").outerHTML="<p>\u3053\u306E\u30D6\u30E9\u30A6\u30B6\u304B\u7AEF\u672B\u3067\u306F3D\u8868\u793A\uFF08WebGL2\uFF09\u304C\u4F7F\u3048\u306A\u3044\u307F\u305F\u3044\u3002Chrome\u304BEdge\u3001Safari\u306E\u65B0\u3057\u3044\u7248\u3067\u958B\u3044\u3066\u307F\u3066\u3002</p>",s}})();Gt.setPixelRatio(Wg?1:Math.min(devicePixelRatio||1,Ps?1.5:_u?1:1.75));Gt.setSize(innerWidth,innerHeight,!1);Gt.outputColorSpace=Jn;Gt.setClearColor(10134456,1);Gt.info.autoReset=!1;Gt.xr.enabled=!0;Gt.xr.setReferenceSpaceType("local-floor");Gt.xr.setFramebufferScaleFactor(Ui.scale);var ze=new yi(78,innerWidth/innerHeight,.06,9e4);fu(Gt,"lib/");var At=new rA(Te),He=new uA,O={state:"load",t:0,m:null,best:dA&&typeof dA=="object"&&!Array.isArray(dA)?dA:{},auto:!1,white:0,whiteC:0,hint:0};He.vol.music=Te.music;He.vol.sfx=Te.sfx;var ae,Ni,Zt,yu,Fi,Uo,fe=null,kn,_a,ji=new kc(Gt,Ui);O.pf=ji;O.mode=Object.hasOwn(Hi,Os.get("mode"))?Os.get("mode"):"free";var Kg=ya.get("sessions",[]);O.sessions=Array.isArray(Kg)?Kg.slice(-10):[];var Jg={G:O,db:ps,opt:Te,S:He,I:At,r:Gt,q:Ui,perf:ji,phone:Ps,visit:ny,prepare:Sa,go:t0,swap:$g,pause:Cr,restart:e0,rescue:Po,toSummit:Ba,enterVR:Ay,setOpt:Bu,showDio:i0,dioOff:Ma,place:ry,get panel(){return Fi},get W(){return ae},get pl(){return Zt}},xr=new Wc(Jg),$i=new Vc(Jg),Ca="data/",Yg=new $n,vu=new ge,Pn=new yi(118,1,.05,9e4),fs=gs();function ty(){let s=new ns(2,2),t=new Xt({glslVersion:le,uniforms:{w:{value:0},k:{value:0},c:{value:new qt(.93,.95,.98)}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:"out vec3 d;void main(){vec4 p=vec4(position.xy,1.,1.);gl_Position=p;vec4 v=inverse(projectionMatrix)*p;d=v.xyz/v.w;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform float w,k;uniform vec3 c;void main(){float a=degrees(acos(clamp(normalize(d).z*-1.,-1.,1.)));float t=smoothstep(mix(75.,24.,k),mix(80.,42.,k),a)*step(.01,k);vec3 q=mix(vec3(.02,.03,.05),c,w/(w+t+.001));float al=max(w,t);if(al<.004)discard;o=vec4(q,al);}"}),e=new kt(s,t);return e.frustumCulled=!1,e.renderOrder=88,e}var ey=(s,t)=>{let e=Ea("#load");e&&(e.querySelector("b").textContent=s,t!==void 0&&(e.querySelector("i").style.transform=`scaleX(${t})`))},On=null,gi={s:null,p:null,v:0};function iy(s){if(gi.v=0,!Gt.xr.isPresenting)return;gi.s||(gi.s=new Xn,gi.s.add(new kt(new _s(30,32,20),new Xt({glslVersion:le,side:ai,depthWrite:!1,vertexShader:"out vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;void main(){float h=normalize(d).y;vec3 c=mix(vec3(.17,.23,.34),vec3(.045,.075,.135),smoothstep(0.,.65,h));c=mix(vec3(.10,.14,.215),c,smoothstep(-.10,.02,h));float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.99,78.23)))*43758.5);o=vec4(c+(n-.5)/160.,1.);}"}))),gi.p=new gr(null,1e3,260,1.15),gi.s.add(gi.p.o)),gi.s.add(ze);let t=new Wi().setFromQuaternion(At.headQ,"YXZ").y,e=gi.p.o;e.position.set(At.head.x-Math.sin(t)*1.8,At.head.y-.06,At.head.z-Math.cos(t)*1.8),e.rotation.set(0,t,0),gi.p.show(i=>{i.text(s.name,500,120,84,{f:Nn.TI,w:400,al:"center"});let n=i.x;n.fillStyle="rgba(243,246,251,.22)",n.fillRect(200,188,600,6),n.fillStyle=da,n.fillRect(200,188,600*gi.v,6)})}function ks(s){O.state=s,document.body.dataset.state=Gt.xr.isPresenting&&s!=="load"?"vr":s}function Bu(){Te.oneStick=Te.control==="steer",ya.set("opt",Te),He.vol.music=Te.music,He.vol.sfx=Te.sfx,He.volumes(),At.adjustSeat(),He.c&&O.m&&(Te.music?O.loading||pA():He.silenceMusic()),O.quiet=Te.quiet&&O.mode==="free",kn&&O.mode==="free"&&(kn.markers!==Te.markers||kn.quiet!==O.quiet)&&Xg()}var pA=()=>{let s=ku[O.m.music];s&&Te.music&&He.loadMusic(Ca+"music/",s).catch(()=>{})};function Xg(){kn?.dispose(),kn=new Uc(ae,O.route,O.routes,O.mode,Te.markers,O.quiet),kn.markers=Te.markers,O.course=kn}function Sa(s,t=O.mode){if(!ae||!Zt)return;let e=O.routes.find(r=>r.id===s)||O.routes[0],i=O.route!==e||t!==O.mode||!kn;O.route=e,O.mode=Object.hasOwn(Hi,t)?t:"free",O.quiet=Te.quiet&&O.mode==="free",i&&Xg();let n=e.start;Zt.sk.t=yA(ps.ski.id),Zt.inXR=Gt.xr.isPresenting,Zt.place(n.x,n.z,n.yaw),Ni.equip(ps.kit),_a.hide(),O.prev=ps.record(e),O.run=null,O.fin=0,O.stuck=0,O.auto=!1,O.ak=0,O.hint=0,O.whiteC=0,O.ph=0,At.look=[0,0],At.release(),Gt.xr.isPresenting||$i.refresh()}async function ny(s){O.loading||!s||(Ma(),At.release(),s.m!==O.m.id?(O.mode=s.mode,await $g(s.m,s.id)):(Sa(s.id,s.mode),Ba(!1)))}async function Zg(s,t=Os.get("course")){let e=Vi.find(i=>i.id===s)||Vi[0];if(O.loading=!0,ks("load"),O.m=e,Un.got=0,iy(e),Un.on=()=>{gi.v=Math.min(.96,Un.got/(e.mb*1e6)),gi.p&&(gi.p.dirty=!0),ey(e.name,gi.v)},Un.on(),Ma(),ae&&(He.resort(null),kn?.dispose(),Zt?.cut?.dispose(),ae.dispose()),kn=_a=O.route=Zt=Ni=Fi=Uo=null,O.course=O.run=O.prev=null,xr.owner=xr.display=null,ae=new iA(Gt,Ui),On&&Object.assign(ae.sh,On.sh),await ae.load(e.id,Ca),!On){let[i,n,r,a]=await Promise.all([Oi(Ca+"shared/gear.bin"),us(Ca+"shared/gear.json").then(o=>JSON.parse(new TextDecoder().decode(o))),ki(Ca+"shared/gear.ktx2",{aniso:8}),ki(Ca+"shared/gearn.ktx2",{aniso:8})]);r.keep=a.keep=!0,On={sh:{detail:ae.sh.detail,detailh:ae.sh.detailh,spark:ae.sh.spark,wood:ae.sh.wood},gb:i,gj:n,ga:r,gn:a}}return ae.sh.wood&&!On.sh.wood&&(On.sh.wood=ae.sh.wood),Ni=new hA(ae),Ni.hideWatch=()=>O.quiet,Ni.fps=()=>Te.fps&&ji.fps?Math.round(ji.fps)+" FPS":"",Ni.info=()=>O.state==="ride"&&Te.hud?O.run:null,Ni.load(On.gb,On.gj,On.ga,On.gn,ae.skyTex,ae.m.skyRows),Zt=new cA(ae,At,Ui,Ni),Zt.on=i=>{O.state==="ride"&&O.run&&!O.fin&&O.run.event(i,Zt.sk),He.event(i,Zt.sk),i.k==="crash"&&(O.white=.48)},yu=ty(),Fi=new gr(ae,1080,680,1.56),Uo=new Yc,_a=new Pc(ae),ae.scene.add(Zt.dolly,yu,Fi.o,Uo.g),fe=null,O.routes=Pu(ae.m,e.id),await Promise.allSettled(['500 28px "Zen Kaku Gothic New"','700 30px "Zen Kaku Gothic New"','400 64px "Yuji Syuku"','600 36px "Barlow Condensed"'].map(i=>document.fonts.load(i,"\u96EA\u5207 0123"))),Sa(t,O.mode),Ni.update(Zt,Gt.xr.isPresenting,1/72),await Gt.compileAsync(ae.scene,ze),Zt.dolly.add(ze),Gt.xr.isPresenting||(ze.position.set(0,At.standingEyes,0),ze.updateMatrixWorld(!0),ze.getWorldPosition(fs),fs.add(ae.O),ae.update(fs,[],O.t),Zt.frame(fs),Gt.render(ae.scene,ze)),Un.on=null,O.loading=!1,O.error=null,Ba(!1),He.c&&pA(),e}function jg(s){console.error(s),O.error=s.message,O.loading=!1,Un.on=null,ks("load"),$i.error(s.message),Gt.xr.isPresenting&&Gt.xr.getSession()?.end().catch(()=>{})}async function $g(s,t){if(!O.loading){O.white=.82,Fi?.hide(),O.whiteC=.82;try{await Zg(s,t)}catch(e){jg(e)}finally{O.whiteC=0}}}function Ba(s=!0){!ae||!Zt||O.error||(O.readyT=O.t,Ma(),s&&Sa(O.route.id),ks(Gt.xr.isPresenting?"ready":"title"),Gt.xr.isPresenting?xr.home():(Fi.hide(),$i.refresh()))}function t0(s=!1,t=null){!ae||!Zt||O.loading||((O.state==="finish"||O.state==="pause")&&Sa(O.route.id),Ma(),Fi.hide(),At.release(),O.run=new Yo(O.route,O.mode,ps.record(O.route)),O.run.practice=s===!0,O.run.demo=t,O.autoCenter=Gt.xr.isPresenting&&Te.control==="blades",O.startWait=O.autoCenter||!s&&O.mode!=="free"?1.48:0,O.run.target=O.mode==="free"?"":cp(O.run),O.fin=0,O.hint=Te.hud?8:0,O.stuck=0,O.welcome=t?t.name+"\u3000\u8A66\u4E57\u4E2D\u3000\uFF0F\u3000\u8A18\u9332\u30FB\u5831\u916C\u306A\u3057":Gc(Te,O.mode,Gt.xr.isPresenting,Ps),O.run.notice=O.welcome,O.run.coach=Oc(O,Zt.sk,ae),Gt.xr.isPresenting||(At.yaw0=0,At.neu.set(0,0,0),At.seat=0,At.cal=!1,At.H=1.7*.936,Zt.inXR=!1,document.activeElement?.blur?.()),Ni.equip(t||ps.kit),Zt.sk.t=yA((t||ps.ski).id),He.init(),pA(),ji.reset(),ks("ride"),$i.onStart())}function e0(){let s=O.run?.practice,t=O.run?.demo;O.white=.66,Sa(O.route.id),t0(s,t)}function Cr(){O.state==="ride"&&!O.fin?(ks("pause"),At.release(),Gt.xr.isPresenting&&xr.pause()):O.state==="pause"&&(ks("ride"),At.release(),Fi.hide(),$i.onStart(),document.activeElement?.blur?.(),Gt.xr.isPresenting&&Te.control==="blades"&&O.run.say("\u4E21\u624B\u3092\u69CB\u3048\u3001\u53F3\u30B9\u30C6\u30A3\u30C3\u30AF\u3092\u62BC\u3057\u3066\u6B63\u9762\u5408\u308F\u305B",4))}function Po(){if(!O.run||O.fin||O.startWait>0)return;let s=Zt.sk,t=O.route.at(Math.min(O.route.length-(O.run.wide?52:28),Math.max(0,O.run.pos.d-13))),e={flow:s.flow*.35,time:s.time,dist:s.dist,top:s.top,y0:s.y0,maxAir:s.maxAir,misses:s.misses,crashes:s.crashes};O.white=.86,O.run.rescue(),s.reset(t.x,t.z,t.yaw),Object.assign(s,e),Zt.fresh=!0,Zt.cut.break(),Zt.tracks.Fa.last=[null,null],Zt.pose(0,!0),O.run.ref=t,O.run.pos=t,At.release()}function sy(){if(!O.run||O.state==="finish")return;let s=Zt.sk,t=O.run,e=O.route;O.results=ji.report(),Te.fps&&(O.sessions=[...O.sessions.slice(-9),{app:"2.0.0-rc.1",course:e.key,mode:t.mode,control:Te.control,sharp:Te.sharp,snow:Ui.stable?"stable":"detail",ski:(t.demo||ps.ski).id,metrics:O.results}],ya.set("sessions",O.sessions));let i=O.res={...ps.settle(t),t:t.total,top:s.top*3.6,drop:s.y0-ae.altShift(e.start.x,e.start.z)-(s.y-ae.altShift(s.x,s.z)),dist:s.dist,air:s.maxAir,jumps:t.jump,flow:t.flowMax,miss:s.misses,links:t.links};if(t.mode==="race"&&t.valid&&!t.demo&&O.route===O.routes[0]){let n=O.best[O.m.id]||{};O.best[O.m.id]={...n,t:Math.min(Number(n.t)||1/0,i.t),top:Math.max(i.top,Number(n.top)||0)},ya.set("best",O.best)}O.quiet&&(i.next=O.m.name+"\u3000/\u3000"+O.route.name),i.head=t.mode==="free"?"\u6ED1\u8D70\u306E\u8A18\u9332":i.valid?i.improved?"\u81EA\u5DF1\u30D9\u30B9\u30C8":"\u30D5\u30A3\u30CB\u30C3\u30B7\u30E5":"\u53C2\u8003\u8A18\u9332",t.demo&&(i.head=t.demo.name+"\u3000\u8A66\u4E57\u7D50\u679C",i.next="\u7528\u5177\u5E97\u3067\u8CFC\u5165\u3059\u308B\u3068\u8A18\u9332\u3068\u5831\u916C\u304C\u6709\u52B9\u306B\u306A\u308A\u307E\u3059"),i.main=O.mode==="free"?(i.dist/1e3).toFixed(2)+" km":Ze(O.mode,i.value),i.stats=O.mode==="race"?[["\u65D7\u9580\u901A\u904E",t.passed+" / "+e.gates.length],["\u52A0\u7B97","+"+t.penalty+" \u79D2"]]:O.mode==="air"?[["\u7740\u5730\u6210\u529F",t.landed+" \u56DE"],["\u6700\u5927\u500D\u7387","\xD7 "+t.peakCombo.toFixed(2)]]:[["\u6A19\u9AD8\u5DEE",Math.round(i.drop)+" m"],["\u6700\u9577\u6EDE\u7A7A",i.air.toFixed(1)+" \u79D2"]],i.stats.push(["\u6700\u9AD8\u901F\u5EA6",Math.round(i.top)+" km/h"],["\u9023\u7D9A\u30BF\u30FC\u30F3",i.links+" \u56DE"]),ks("finish"),_a.hide(),He.ui("ok"),i0(!0),Gt.xr.isPresenting?xr.result():$i.result()}function ry(s,t=1.75,e=.12,i=0){let n=At.head,r=Zt.dolly.rotation.y,a=gs(-Math.sin(Zt.sk.rig+i),0,-Math.cos(Zt.sk.rig+i)),o=gs(n.x,n.y,n.z).applyMatrix4(Zt.dolly.matrixWorld);s.position.copy(o).addScaledVector(a,t),s.position.y=o.y-e,s.rotation.set(-.06,Zt.sk.rig+i,0,"YXZ"),s.updateMatrixWorld(!0)}function i0(s){if(Ma(),fe=new Kc(ae,s?.98:.9),O.dio=fe,ae.scene.add(fe.g),s){let n=Zt.tracks.line,r=[];for(let l=0;l<n.length;l+=2)r.push(fe.P(n[l][0],n[l][1]+(n[l][3]?0:1.5),n[l][2]));let a=fe.line(r,"#ff5428",.00365);a&&(a.material.uniforms.p.value=0,fe.run=a,fe.flag(r[0],!1),fe.flag(r.at(-1),!0));let o=O.run.turnMarks;if(o.length){let l=new _s(.0061,9,6),c=new jn(l,new qi({color:16777215}),o.length);o.forEach(([A,h,d,u],f)=>{c.setMatrixAt(f,new ge().makeTranslation(...fe.P(A,h,d,.008).toArray())),c.setColorAt(f,new qt(u>.79?4845525:16759377).convertLinearToSRGB())}),c.renderOrder=82,fe.g.add(c),fe.lines.push(c)}}else for(let n of O.routes){let r=n.path.map(([a,o])=>fe.P(a,ae.height(a,o),o,.005));fe.line(r,n===O.route?"#ff683f":"#184665",n===O.route?.004:.0025),n===O.route&&(fe.flag(r[0],!1),fe.flag(r.at(-1),!0))}let t=At.head,e=gs(-Math.sin(Zt.sk.rig),0,-Math.cos(Zt.sk.rig)),i=gs(At.neu.x,0,At.neu.z).applyMatrix4(Zt.dolly.matrixWorld);fe.g.position.copy(i).addScaledVector(e,.92),fe.g.position.y=Zt.sk.y-ae.O.y+(Gt.xr.isPresenting?t.y*.6:.92),fe.g.rotation.y=Zt.sk.rig+(ae.m.dioYaw??-1.2),fe.g.scale.setScalar(Gt.xr.isPresenting?1:ze.aspect<.85?.66:.8),fe.grab=null}function Ma(){fe&&(ae?.scene.remove(fe.g),fe.clear(),fe=null,O.dio=null)}function ay(s,t){if(fe){if(fe.run&&(fe.run.material.uniforms.p.value=Math.min(1,fe.run.material.uniforms.p.value+s*.265)),t){let e=At.hands.findIndex((n,r)=>n.on&&n.grip>.5);if(e>=0){let n=Ni.hand[e],r=n.position;!fe.grab||fe.grab.h!==e?fe.grab={h:e,p:r.clone(),q:fe.g.rotation.y,y:Math.atan2(-gs(0,0,1).applyQuaternion(n.quaternion).x,-gs(0,0,1).applyQuaternion(n.quaternion).z)}:(fe.g.position.add(r).sub(fe.grab.p),fe.grab.p.copy(r))}else fe.grab=null;let i=At.hands[1].ax[0]+At.hands[0].ax[0];fe.g.rotation.y+=i*s*1.8+(fe.grab?0:s*.05)}else fe.g.rotation.y+=s*.14+(At.drag||0);At.drag=0}}function oy(s,t){let e=Zt.sk,i=O.run,n=At.c;if(i){if(O.startWait>0){let r=Math.ceil(O.startWait*2);O.startWait=Math.max(0,O.startWait-s),r!==Math.ceil(O.startWait*2)&&(He.hit({f:O.startWait?550:1100,l:O.startWait?.094:.23,g:.067}),!O.startWait&&O.autoCenter&&At.centerHands()),At.jumpHold=0,n.pop=0,Zt.step(s,!1,t),i.coach=Oc(O,e,ae);return}if(O.hint-=s,i.practice&&hp(i,e,n,s)){let r=i.skills.filter(a=>a>=.42).length;Te.taught=r===3,Bu(),O.white=.78,Ba(),t&&xr.trained(r);return}if(O.fin&&(O.fin+=s,n.lean=0,n.brake=Ce(O.fin*.96,0,1),n.crouch=n.pop=n.footL.x=n.footR.x=0,e.speed<1.6||O.fin>4.6)){sy();return}if(Zt.step(s,!0,t),!O.fin){if(i.step(e,n,s),i.wide){Po(),i.say(i.mode==="race"?"\u30A2\u30FC\u30C1\u3092\u901A\u3063\u3066\u30B4\u30FC\u30EB\u3000\u5FA9\u5E30 +6 \u79D2":"\u30A2\u30FC\u30C1\u3092\u901A\u3063\u3066\u30B4\u30FC\u30EB",2.8);return}if(Ap(i)&&He.ui("ok"),i.coach=Oc(O,e,ae),i.feedback&&!O.quiet){let a=i.feedback>0;At.buzz(0,a?.16:.42,a?24:83),At.buzz(1,a?.16:.42,a?24:83),He.hit({f:a?1200:320,f2:a?1720:160,g:a?.064:.12,l:a?.16:.29}),i.feedback=0}i.completed&&(O.fin=.001,i.coach="");let r=ae.m.near;(e.x<r[0]+26||e.z<r[1]+26||e.x>r[0]+r[2]-26||e.z>r[1]+r[3]-26)&&Po(),O.stuck=e.speed<1.2&&i.t>4&&!O.fin?O.stuck+s:0}}}var Eu=0,ds={o:gs(),d:gs()};function ly(s,t,e){O.frame=t;let i=e||(s-Eu)/1e3,n=e||Math.min(.05,Math.max(.001,(s-Eu)/1e3));if(Eu=s,O.state==="load"&&t&&Gt.xr.isPresenting&&gi.s){At.xr(t,Gt.xr.getReferenceSpace(),Gt.xr.getSession(),n),gi.p.step(n),Gt.info.reset(),Gt.render(gi.s,ze),O.pfc=(O.pfc||0)+1;return}if(!ae||!Zt||!Ni?.ready||O.state==="load"&&!Gt.xr.isPresenting)return;O.t+=n;let r=Gt.xr.isPresenting&&!!t;ae.u.uT.value=O.t;let a=Zt.sk;r?(!At.xr(t,Gt.xr.getReferenceSpace(),Gt.xr.getSession(),n)&&O.state==="ride"&&Cr(),ji.unavailable||ji.request(At.views),xr.step(n)):At.flat(n);let o=O.state==="ride";if(o?oy(n,r):Zt.step(n,!1,r),Ni.update(Zt,r,n),!r){let h=O.state==="finish";for(let d=0;d<2;d++)Ni.hand[d].visible=Ni.arm[d].visible=!h}if(cy(r,n),O.loading||!Zt)return;if(ay(n,r),Fi.step(n),r)Pn.position.copy(At.head),Pn.quaternion.copy(At.headQ),Pn.updateMatrix(),Pn.matrixWorld.multiplyMatrices(Zt.dolly.matrixWorld,Pn.matrix),Pn.matrixWorldInverse.copy(Pn.matrixWorld).invert(),fs.setFromMatrixPosition(Pn.matrixWorld),vu.multiplyMatrices(Pn.projectionMatrix,Pn.matrixWorldInverse);else{let h=At.standingEyes*(1-.25*At.c.crouch),d=O.state==="title";ze.position.set(At.neu.x,h,At.neu.z);let u=O.m.id==="matter"?[O.route.id==="glacier"?.08:-.23,-.04]:O.m.id==="zao"?[.83,.012]:[-.04,-.04],f=d?[u[0]+Math.sin(O.t*.07)*.26,u[1]+Math.sin(O.t*.05)*.02]:O.state==="finish"?ze.aspect<.85?[0,-1.02]:[Math.atan(436/innerWidth*Math.tan(ze.fov*.00873)*ze.aspect)*.74,-.5]:[At.look[0],At.look[1]-.16];ze.rotation.set(f[1],f[0]+At.yaw0,d?0:-a.edge*.085*(1-Math.min(1,Math.abs(At.look[0]))),"YXZ");let I=(O.fov||(d?64:80))+(d?0:Math.min(14,a.speed*.42));Math.abs(I-ze.fov)>.05&&(ze.fov=I,ze.updateProjectionMatrix()),ze.updateMatrixWorld(!0),ze.getWorldPosition(fs),vu.multiplyMatrices(ze.projectionMatrix,ze.matrixWorldInverse)}Yg.setFromProjectionMatrix(vu),fs.add(ae.O),O.blind||(Gt.info.reset(),ae.update(fs,Yg.planes.filter((h,d)=>d!==4),O.t),Zt.frame(fs),O.state==="ride"&&!O.quiet&&!O.fin&&!O.run.practice?_a.update(a,O.run,Te):_a.hide()),O.white=Math.max(O.whiteC,O.white-n*1.7);let l=yu.material.uniforms;l.w.value=va(Math.max(O.white,Zt.white*.9),0,1);let c=Math.abs(a.rv||0);l.k.value+=((r&&o?Te.comfort*va(.25+c*.55+a.speed/45+(a.air?.2:0),0,1):0)-l.k.value)*Math.min(1,n*5);let A=r?new Wi().setFromQuaternion(At.headQ,"YXZ").y-At.yaw0:At.look[0];He.update(a,n,A,o||O.state==="finish"),He.resort(o||O.state==="finish"?O.run:null,a,A),r||$i.hud(a,n),O.blind||(Gt.render(ae.scene,ze),O.lastDraw={calls:Gt.info.render.calls,tri:Gt.info.render.triangles},ji.sample(i,r,o,t,Wg)),O.pfc=(O.pfc||0)+1}function cy(s,t){if(!s){At.padAction&&(document.body.classList.add("pad"),$i.navigate(At.padAction));let l=At.hit("Escape"),c=At.hit("KeyP");l&&!$i.dialog.hidden?$i.close():$i.dialog.hidden&&(l||c)&&Cr(),At.hit("KeyR")&&O.state==="ride"&&Po(),At.hit("KeyT")&&O.state==="ride"&&e0();return}let[e,i]=At.hands,n=(l,c)=>l.btn[c]&&!l.was[c];n(e,2)&&Cr(),n(i,2)&&O.state==="ride"&&Po(),n(i,0)&&Te.control==="blades"&&(At.centerHands(),At.buzz(1,.4,50),At.buzz(0,.4,50),O.state==="ride"&&O.run.say("\u4E21\u624B\u306E\u6B63\u9762\u3092\u5408\u308F\u305B\u307E\u3057\u305F"));let r=Fi.want>0,a=Gt.xr.getSession();Uo.r.forEach((l,c)=>{l.o.visible=l.d.visible=!1});for(let l of At.hands)l.twas=l.tnow,l.tnow=l.trig>.55;if(!r)return;let o=null;for(let l of a.inputSources){let c=l.handedness==="left"?0:1,A=O.frame&&O.frame.getPose(l.targetRaySpace,Gt.xr.getReferenceSpace());if(!A)continue;let h=A.transform.position,d=A.transform.orientation;ds.o.set(h.x,h.y,h.z).applyMatrix4(Zt.dolly.matrixWorld),ds.d.set(0,0,-1).applyQuaternion(new Xe(d.x,d.y,d.z,d.w)).applyQuaternion(Zt.dolly.quaternion);let u=Fi.hit(ds.o,ds.d),f=Uo.r[c];u&&(f.o.visible=f.d.visible=!0,f.o.position.copy(ds.o),f.o.scale.set(1,1,u.t*.96),f.o.lookAt(ds.o.clone().sub(ds.d)),f.d.position.copy(ds.o).addScaledVector(ds.d,u.t*.995),f.d.quaternion.copy(Fi.o.quaternion),(!o||At.hands[c].trig>At.hands[o.i].trig||c===1&&At.hands[o.i].trig<.1)&&(o={h:u,i:c}))}Fi.point(o?.h)&&(At.buzz(o.i,.25,18),He.ui("move")),o&&At.hands[o.i].tnow&&!At.hands[o.i].twas&&Fi.click()&&At.buzz(o.i,.6,40)}async function Ay(){He.init();let s={requiredFeatures:["local-floor"],optionalFeatures:["bounded-floor","layers"]};Gt.xr.setFramebufferScaleFactor(Ui.scale*Te.sharp),ji.beginXR();let t=await navigator.xr.requestSession("immersive-vr",s);At.cal=!1,t.addEventListener("end",()=>{He.focus(!document.hidden),Fi?.hide(),O.blind=!1,At.release(),At.yaw0=0,At.neu.set(0,0,0),At.H=1.7*.936,At.seat=0,At.cal=!1,queueMicrotask(()=>{ji.quality(0),ji.reset(),ae&&!O.loading&&!O.error&&(Zt.dolly.add(ze),Ba())})}),await Gt.xr.setSession(t),ji.f=Ui.fov,Gt.xr.setFoveation?.(Ui.fov),t.addEventListener("visibilitychange",()=>{He.focus(t.visibilityState==="visible"),t.visibilityState!=="visible"&&O.state==="ride"&&Cr()});try{let n=t.supportedFrameRates;if(n&&t.updateTargetFrameRate){let r=Array.from(n).filter(a=>a<=Ui.hz+.5);r.length&&await t.updateTargetFrameRate(Math.max(...r))}}catch{}Gt.xr.getReferenceSpace().addEventListener?.("reset",()=>{At.cal=!1,O.state==="ride"&&Cr()}),O.state="ready",document.body.dataset.state="vr",O.white=1,pA();let e=0,i=()=>{!Gt.xr.isPresenting||Gt.xr.getSession()!==t||(At.cal&&e++>6?(Bu(),Ba()):setTimeout(i,60))};i()}function hy(){addEventListener("pointerdown",()=>document.body.classList.remove("pad"));let s=null;qg.addEventListener("pointerdown",i=>{if(He.init(),Ps&&O.state==="ride"){s={x:i.clientX,y:i.clientY,t:1,id:i.pointerId};return}s={x:i.clientX,y:i.clientY,l:[...At.look]}}),addEventListener("pointermove",i=>{if(s)if(s.t){if(i.pointerId!==s.id)return;At.touch.lean=va((i.clientX-s.x)/(innerWidth*.16),-1,1);let n=(i.clientY-s.y)/(innerHeight*.2);At.touch.crouch=va(-n,0,1),At.touch.brake=va(n,0,1)}else O.state==="finish"&&(At.drag=(At.drag||0)+(i.movementX||0)*.008),At.look[0]=s.l[0]-(i.clientX-s.x)*.0042*(Ps?1.6:1),At.look[1]=va(s.l[1]-(i.clientY-s.y)*.0036,-1.2,1)});let t=i=>{s?.t&&i.pointerId!==s.id||(s=null,At.touch.lean=At.touch.crouch=At.touch.brake=0,(!Ps||O.state==="ride")&&(At.relook=1))};addEventListener("pointerup",t),addEventListener("pointercancel",t);let e=Ea("#jump");e.addEventListener("pointerdown",i=>{At.touch.jump=1,i.stopPropagation()});for(let i of["pointerup","pointercancel","pointerleave"])e.addEventListener(i,()=>{At.touch.jump=0});setInterval(()=>{At.relook&&!s&&(At.look[0]*=.86,At.look[1]*=.86,Math.abs(At.look[0])+Math.abs(At.look[1])<.004&&(At.look=[0,0],At.relook=0))},16),addEventListener("keydown",i=>{(i.code==="Enter"||i.code==="Space")&&O.state==="title"&&$i.dialog.hidden&&document.activeElement===document.body&&Ea("#play").click()}),addEventListener("resize",()=>{Gt.xr.isPresenting||(Gt.setSize(innerWidth,innerHeight,!1),ze.aspect=innerWidth/innerHeight,ze.updateProjectionMatrix())}),document.addEventListener("visibilitychange",()=>{Gt.xr.isPresenting||(He.focus(!document.hidden),document.hidden&&O.state==="ride"&&Cr())}),Ps&&document.body.classList.add("phone")}hy();var GM=Zg(Os.get("m")||Vi[0].id).then(()=>{Gt.setAnimationLoop((s,t)=>ly(s,t))}).catch(jg);Gt.domElement.addEventListener("webglcontextlost",()=>{ks("load"),$i.error("\u63CF\u753B\u304C\u4E2D\u65AD\u3055\u308C\u307E\u3057\u305F\u3002\u30DA\u30FC\u30B8\u3092\u8AAD\u307F\u8FBC\u307F\u76F4\u3057\u3066\u304F\u3060\u3055\u3044\u3002")});export{Fo as Q,Ay as enterVR,ly as tick};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
