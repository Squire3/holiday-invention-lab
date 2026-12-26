var vm=Object.create;var Nu=Object.defineProperty;var bm=Object.getOwnPropertyDescriptor;var xm=Object.getOwnPropertyNames;var Sm=Object.getPrototypeOf,Mm=Object.prototype.hasOwnProperty;var Fu=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Tm=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of xm(e))!Mm.call(t,r)&&r!==n&&Nu(t,r,{get:()=>e[r],enumerable:!(i=bm(e,r))||i.enumerable});return t};var Uu=(t,e,n)=>(n=t!=null?vm(Sm(t)):{},Tm(e||!t||!t.__esModule?Nu(n,"default",{value:t,enumerable:!0}):n,t));var ep=Fu(lc=>{"use strict";var Nb=Symbol.for("react.transitional.element"),Fb=Symbol.for("react.fragment");function Qf(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var r in e)r!=="key"&&(n[r]=e[r])}else n=e;return e=n.ref,{$$typeof:Nb,type:t,key:i,ref:e!==void 0?e:null,props:n}}lc.Fragment=Fb;lc.jsx=Qf;lc.jsxs=Qf});var ou=Fu((kE,tp)=>{"use strict";tp.exports=ep()});var xd=0,mh=1,Sd=2;var ba=1,Md=2,us=3,Ki=0,Sn=1,Ln=2,gr=0,ds=1,yr=2,gh=3,yh=4,Td=5;var _r=100,Ed=101,wd=102,Ad=103,Rd=104,Cd=200,Pd=201,Id=202,Ld=203,_h=204,vh=205,Dd=206,Nd=207,Fd=208,Ud=209,Od=210,kd=211,Bd=212,Gd=213,Hd=214,Po=0,Io=1,Lo=2,Kr=3,Do=4,No=5,Fo=6,Uo=7,bh=0,zd=1,Vd=2,hi=0,xh=1,Sh=2,Mh=3,xa=4,Th=5,Eh=6,wh=7;var Ah=300,Ri=301,$i=302,vr=303,Sa=304,Oo=1e3,si=1001,ko=1002,zt=1003,fl=1004;var Rh=1005;var nn=1006,Wd=1007;var br=1008;var Tn=1009,Ch=1010,Ph=1011,fs=1012,pl=1013,jn=1014,Hn=1015,Qn=1016,ml=1017,gl=1018,xr=1020,Ih=35902,Lh=35899,Dh=1021,Nh=1022,ei=1023,ai=1026,ui=1027,Fh=1028,yl=1029,ji=1030,_l=1031;var vl=1033,Ma=33776,Ta=33777,Ea=33778,wa=33779,bl=35840,xl=35841,Sl=35842,Ml=35843,Tl=36196,El=37492,wl=37496,Al=37488,Rl=37489,Aa=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Fl=37813,Ul=37814,Ol=37815,kl=37816,Bl=37817,Gl=37818,Hl=37819,zl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Ra=36285,Jl=36286;var Ws=2300,Bo=2301,Ao=2302,nh=2303,ih=2400,rh=2401,sh=2402;var Xd=3200;var Kl=0,qd=1,Ci="",tn="srgb",Xs="srgb-linear",qs="linear",Rt="srgb";var Ro=7680;var Yd=519,Zd=512,Jd=513,Kd=514,Uh=515,$d=516,jd=517,Oh=518,kh=519,Bh=35044;var Gh="300 es",On=2e3,$r=2001;function Em(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var wm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wm.Float16Array=Float16Array);function Am(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function jr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Qd(){let t=jr("canvas");return t.style.display="block",t}var Ou={},Qr=null;function Ys(...t){let e="THREE."+t.shift();Qr?Qr("log",e,...t):console.log(e,...t)}function ef(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function nt(...t){t=ef(t);let e="THREE."+t.shift();if(Qr)Qr("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Qe(...t){t=ef(t);let e="THREE."+t.shift();if(Qr)Qr("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function kn(...t){let e=t.join(" ");e in Ou||(Ou[e]=!0,nt(...t))}function tf(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var nf={[Po]:Po,[Lo]:Fo,[Do]:Do,[Kr]:No,[Io]:Io,[Fo]:Lo,[Uo]:Uo,[No]:Kr},oi=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Rc=Math.PI/180,Go=180/Math.PI;function Qi(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[t&255]+cn[t>>8&255]+cn[t>>16&255]+cn[t>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[n&63|128]+cn[n>>8&255]+"-"+cn[n>>16&255]+cn[n>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function ft(t,e,n){return Math.max(e,Math.min(n,t))}function Rm(t,e){return(t%e+e)%e}function Cc(t,e,n){return(1-n)*t+n*e}function $l(t){return Math.pow(2,Math.floor(Math.log2(t)))}function jl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=jl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function sf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=jl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var ue=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[n]=o*p+h*u+l*f-c*d,e[n+1]=l*p+h*d+c*u-o*f,e[n+2]=c*p+h*f+o*d-l*u,e[n+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(ku.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(ku.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pc.copy(this).projectOnVector(e),this.sub(Pc)}reflect(e){return this.sub(Pc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pc=new U,ku=new li,at=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=r[0],g=r[3],m=r[6],x=r[1],E=r[4],S=r[7],A=r[2],M=r[5],y=r[8];return s[0]=a*_+o*x+l*A,s[3]=a*g+o*E+l*M,s[6]=a*m+o*S+l*y,s[1]=c*_+h*x+u*A,s[4]=c*g+h*E+u*M,s[7]=c*m+h*S+u*y,s[2]=d*_+f*x+p*A,s[5]=d*g+f*E+p*M,s[8]=d*m+f*S+p*y,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(r*c-h*i)*_,e[2]=(o*i-r*a)*_,e[3]=d*_,e[4]=(h*n-r*l)*_,e[5]=(r*s-o*n)*_,e[6]=f*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*s)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ic.makeScale(e,n)),this}rotate(e){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ic.makeRotation(-e)),this}translate(e,n){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ic.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ic=new at,Bu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cm(){let t={enabled:!0,workingColorSpace:Xs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Rt&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Rt&&(r.r=Jr(r.r),r.g=Jr(r.g),r.b=Jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ci?qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Xs]:{primaries:e,whitePoint:i,transfer:qs,toXYZ:Bu,fromXYZ:Gu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:Bu,fromXYZ:Gu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),t}var vt=Cm();function Mi(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Jr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ir,Ho=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=jr("canvas")),Ir.width=e.width,Ir.height=e.height;let r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=jr("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Mi(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Mi(n[i]/255)*255):n[i]=Mi(n[i]);return{data:n,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pm=0,es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Lc(r[a].image)):s.push(Lc(r[a]))}else s=Lc(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Lc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Ho.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Im=0,Dc=new U,fn=class t extends oi{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=si,r=si,s=nn,a=br,o=ei,l=Tn,c=t.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Qi(),this.name="",this.source=new es(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dc).x}get height(){return this.source.getSize(Dc).y}get depth(){return this.source.getSize(Dc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){nt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){nt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oo:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oo:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Ah;fn.DEFAULT_ANISOTROPY=1;var Ut=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=ft(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(c+1)/2,S=(f+1)/2,A=(m+1)/2,M=(h+d)/4,y=(u+_)/4,T=(p+g)/4;return E>S&&E>A?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=M/i,s=y/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=M/r,s=T/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=y/s,r=T/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this.w=ft(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this.w=ft(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zo=class extends oi{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new fn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new es(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends zo{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Zs=class extends fn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends fn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,u,d,f,p,_,g)}set(e,n,i,r,s,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/Lr.setFromMatrixColumn(e,0).length(),s=1/Lr.setFromMatrixColumn(e,1).length(),a=1/Lr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=p+f*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;n[0]=d+_*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-p,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;n[0]=d-_*o,n[4]=-a*u,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*h,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;n[0]=l*h,n[4]=_-d*u,n[8]=p*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=o*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lm,e,Dm)}lookAt(e,n,i){let r=this.elements;return wn.subVectors(e,n),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ui.crossVectors(i,wn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ui.crossVectors(i,wn)),Ui.normalize(),Ka.crossVectors(wn,Ui),r[0]=Ui.x,r[4]=Ka.x,r[8]=wn.x,r[1]=Ui.y,r[5]=Ka.y,r[9]=wn.y,r[2]=Ui.z,r[6]=Ka.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],x=i[3],E=i[7],S=i[11],A=i[15],M=r[0],y=r[4],T=r[8],N=r[12],P=r[1],F=r[5],H=r[9],D=r[13],G=r[2],W=r[6],J=r[10],X=r[14],ne=r[3],q=r[7],re=r[11],pe=r[15];return s[0]=a*M+o*P+l*G+c*ne,s[4]=a*y+o*F+l*W+c*q,s[8]=a*T+o*H+l*J+c*re,s[12]=a*N+o*D+l*X+c*pe,s[1]=h*M+u*P+d*G+f*ne,s[5]=h*y+u*F+d*W+f*q,s[9]=h*T+u*H+d*J+f*re,s[13]=h*N+u*D+d*X+f*pe,s[2]=p*M+_*P+g*G+m*ne,s[6]=p*y+_*F+g*W+m*q,s[10]=p*T+_*H+g*J+m*re,s[14]=p*N+_*D+g*X+m*pe,s[3]=x*M+E*P+S*G+A*ne,s[7]=x*y+E*F+S*W+A*q,s[11]=x*T+E*H+S*J+A*re,s[15]=x*N+E*D+S*X+A*pe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],x=l*f-c*d,E=o*f-c*u,S=o*d-l*u,A=a*f-c*h,M=a*d-l*h,y=a*u-o*h;return n*(_*x-g*E+m*S)-i*(p*x-g*A+m*M)+r*(p*E-_*A+m*y)-s*(p*S-_*M+g*y)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],x=n*o-i*a,E=n*l-r*a,S=n*c-s*a,A=i*l-r*o,M=i*c-s*o,y=r*c-s*l,T=h*_-u*p,N=h*g-d*p,P=h*m-f*p,F=u*g-d*_,H=u*m-f*_,D=d*m-f*g,G=x*D-E*H+S*F+A*P-M*N+y*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return e[0]=(o*D-l*H+c*F)*W,e[1]=(r*H-i*D-s*F)*W,e[2]=(_*y-g*M+m*A)*W,e[3]=(d*M-u*y-f*A)*W,e[4]=(l*P-a*D-c*N)*W,e[5]=(n*D-r*P+s*N)*W,e[6]=(g*S-p*y-m*E)*W,e[7]=(h*y-d*S+f*E)*W,e[8]=(a*H-o*P+c*T)*W,e[9]=(i*P-n*H-s*T)*W,e[10]=(p*M-_*S+m*x)*W,e[11]=(u*S-h*M-f*x)*W,e[12]=(o*N-a*F-l*T)*W,e[13]=(n*F-i*N+r*T)*W,e[14]=(_*E-p*A-g*x)*W,e[15]=(h*A-u*E+d*x)*W,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,_=a*h,g=a*u,m=o*u,x=l*c,E=l*h,S=l*u,A=i.x,M=i.y,y=i.z;return r[0]=(1-(_+m))*A,r[1]=(f+S)*A,r[2]=(p-E)*A,r[3]=0,r[4]=(f-S)*M,r[5]=(1-(d+m))*M,r[6]=(g+x)*M,r[7]=0,r[8]=(p+E)*y,r[9]=(g-x)*y,r[10]=(1-(d+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Lr.set(r[0],r[1],r[2]).length(),o=Lr.set(r[4],r[5],r[6]).length(),l=Lr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),qn.copy(this);let c=1/a,h=1/o,u=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=h,qn.elements[5]*=h,qn.elements[6]*=h,qn.elements[8]*=u,qn.elements[9]*=u,qn.elements[10]*=u,n.setFromRotationMatrix(qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=On,l=!1){let c=this.elements,h=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),p,_;if(l)p=s/(a-s),_=a*s/(a-s);else if(o===On)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===$r)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=On,l=!1){let c=this.elements,h=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),p,_;if(l)p=1/(a-s),_=a/(a-s);else if(o===On)p=-2/(a-s),_=-(a+s)/(a-s);else if(o===$r)p=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Lr=new U,qn=new Lt,Lm=new U(0,0,0),Dm=new U(1,1,1),Ui=new U,Ka=new U,wn=new U,Hu=new Lt,zu=new li,Ti=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ti.DEFAULT_ORDER="XYZ";var ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nm=0,Vu=new U,Dr=new li,_i=new Lt,$a=new U,Ns=new U,Fm=new U,Um=new li,Wu=new U(1,0,0),Xu=new U(0,1,0),qu=new U(0,0,1),Yu={type:"added"},Om={type:"removed"},Nr={type:"childadded",child:null},Nc={type:"childremoved",child:null},Fc=!0,Uc=!0,xn=class t extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new U,n=new Ti,i=new li,r=new U(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Lt},normalMatrix:{value:new at}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=Fc,this.matrixWorldAutoUpdate=Uc,this.matrixWorldNeedsUpdate=!1,this.layers=new ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Dr.setFromAxisAngle(e,n),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,n){return Dr.setFromAxisAngle(e,n),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,n){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?$a.copy(e):$a.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Ns,$a,this.up):_i.lookAt($a,Ns,this.up),this.quaternion.setFromRotationMatrix(_i),r&&(_i.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(_i),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yu),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Om),Nc.child=e,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yu),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Fm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Uc=e}};xn.DEFAULT_UP=new U(0,1,0);var dn=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=n.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new dn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function Oc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var st=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=vt.workingColorSpace){return this.r=e,this.g=n,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=vt.workingColorSpace){if(e=Rm(e,1),n=ft(n,0,1),i=ft(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Oc(a,s,e+1/3),this.g=Oc(a,s,e),this.b=Oc(a,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,n=tn){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=tn){let i=af[e.toLowerCase()];return i!==void 0?this.setHex(i,n):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Jr(e.r),this.g=Jr(e.g),this.b=Jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return vt.workingToColorSpace(hn.copy(this),e),Math.round(ft(hn.r*255,0,255))*65536+Math.round(ft(hn.g*255,0,255))*256+Math.round(ft(hn.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=vt.workingColorSpace){vt.workingToColorSpace(hn.copy(this),n);let i=hn.r,r=hn.g,s=hn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=vt.workingColorSpace){return vt.workingToColorSpace(hn.copy(this),n),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=tn){vt.workingToColorSpace(hn.copy(this),e);let n=hn.r,i=hn.g,r=hn.b;return e!==tn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+n,Yn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Yn),e.getHSL(ar),Yn.s===0&&(Yn.h=ar.h),ar.s===0&&(ar.h=Yn.h);let i=Cc(Yn.h,ar.h,n),r=Cc(Yn.s,ar.s,n),s=Cc(Yn.l,ar.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new st;st.NAMES=af;var Js=class t{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new st(e),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ks=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Zn=new U,vi=new U,kc=new U,bi=new U,Fr=new U,Ur=new U,Zu=new U,Bc=new U,Gc=new U,Hc=new U,zc=new Ut,Vc=new Ut,Wc=new Ut,is=class t{constructor(e=new U,n=new U,i=new U){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Zn.subVectors(e,n),r.cross(Zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Zn.subVectors(r,n),vi.subVectors(i,n),kc.subVectors(e,n);let a=Zn.dot(Zn),o=Zn.dot(vi),l=Zn.dot(kc),c=vi.dot(vi),h=vi.dot(kc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,bi.x),l.addScaledVector(a,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return zc.setScalar(0),Vc.setScalar(0),Wc.setScalar(0),zc.fromBufferAttribute(e,n),Vc.fromBufferAttribute(e,i),Wc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zc,s.x),a.addScaledVector(Vc,s.y),a.addScaledVector(Wc,s.z),a}static isFrontFacing(e,n,i,r){return Zn.subVectors(i,n),vi.subVectors(e,n),Zn.cross(vi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),Zn.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;Fr.subVectors(r,i),Ur.subVectors(s,i),Bc.subVectors(e,i);let l=Fr.dot(Bc),c=Ur.dot(Bc);if(l<=0&&c<=0)return n.copy(i);Gc.subVectors(e,r);let h=Fr.dot(Gc),u=Ur.dot(Gc);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Fr,a);Hc.subVectors(e,s);let f=Fr.dot(Hc),p=Ur.dot(Hc);if(p>=0&&f<=p)return n.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Ur,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Zu.subVectors(s,r),o=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(Zu,o);let m=1/(g+_+d);return a=_*m,o=d*m,n.copy(i).addScaledVector(Fr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new U(1/0,1/0,1/0),n=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Jn.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Jn.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Jn.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(s,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ja.copy(i.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fs),Qa.subVectors(this.max,Fs),Or.subVectors(e.a,Fs),kr.subVectors(e.b,Fs),Br.subVectors(e.c,Fs),!Xc(Bm,Or,kr,Br,Qa)))return!1;Oi.subVectors(kr,Or),ki.subVectors(Br,kr),or.subVectors(Or,Br);let n=[0,-Oi.z,Oi.y,0,-ki.z,ki.y,0,-or.z,or.y,Oi.z,0,-Oi.x,ki.z,0,-ki.x,or.z,0,-or.x,-Oi.y,Oi.x,0,-ki.y,ki.x,0,-or.y,or.x,0];return Xc(n,Or,kr,Br,Qa)?(eo.crossVectors(Oi,ki),n=[eo.x,eo.y,eo.z],Xc(n,Or,kr,Br,Qa)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new U,new U,new U,new U,new U,new U,new U,new U],Jn=new U,ja=new Gi,Or=new U,kr=new U,Br=new U,Oi=new U,ki=new U,or=new U,Fs=new U,Qa=new U,eo=new U,lr=new U,Bm=[1,0,0,0,1,0,0,0,1];function Xc(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){lr.fromArray(t,s);let o=r.x*Math.abs(lr.x)+r.y*Math.abs(lr.y)+r.z*Math.abs(lr.z),l=e.dot(lr),c=n.dot(lr),h=i.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new U,to=new ue,Gm=0,Kn=class extends oi{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gm++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Bh,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)to.fromBufferAttribute(this,n),to.applyMatrix3(e),this.setXY(n,to.x,to.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix3(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyMatrix4(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.applyNormalMatrix(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)qt.fromBufferAttribute(this,n),qt.transformDirection(e),this.setXYZ(n,qt.x,qt.y,qt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):rf(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):sf(e,this.array)}};var $s=class extends Kn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var js=class extends Kn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Ft=class extends Kn{constructor(e,n,i){super(new Float32Array(e),n,i)}},Hm=new Gi,Us=new U,qc=new U,rs=class{constructor(e=new U,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Hm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Us.subVectors(e,this.center);let n=Us.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Us,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Us.copy(e.center).add(qc)),this.expandByPoint(Us.copy(e.center).sub(qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},zm=0,Un=new Lt,Yc=new xn,Gr=new U,An=new Gi,Os=new Gi,ii=new U,no=new U,io=new U,Mn=class t extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Em(e)?js:$s)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,n,i){return Un.makeTranslation(e,n,i),this.applyMatrix4(Un),this}scale(e,n,i){return Un.makeScale(e,n,i),this.applyMatrix4(Un),this}lookAt(e){return Yc.lookAt(e),Yc.updateMatrix(),this.applyMatrix4(Yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];An.setFromBufferAttribute(s),this.morphTargetsRelative?(no.addVectors(this.boundingBox.min,An.min),io.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(no),this.boundingBox.expandByPoint(io)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rs);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(no.addVectors(An.min,Os.min),io.addVectors(An.max,Os.max),An.expandByPoint(no),An.expandByPoint(io)):(An.expandByPoint(Os.min),An.expandByPoint(Os.max))}An.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ii.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ii));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ii.fromBufferAttribute(o,c),l&&(Gr.fromBufferAttribute(e,c),ii.add(Gr)),r=Math.max(r,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new U,l[N]=new U;let h=new U,u=new U,d=new U,f=new ue,p=new ue,_=new ue,g=new U,m=new U;function x(N,P,F){c[N]=c[P]=c[F]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,F),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,P),_.fromBufferAttribute(s,F),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(H),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(H),o[N].add(g),o[P].add(g),o[F].add(g),l[N].add(m),l[P].add(m),l[F].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,P=E.length;N<P;++N){let F=E[N],H=F.start,D=F.count;for(let G=H,W=Math.min(e.count,H+D);G<W;G+=3)x(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let S=new U,A=new U,M=new U,y=new U;function T(N){M.fromBufferAttribute(r,N),y.copy(M);let P=o[N];S.copy(P),S.sub(M.multiplyScalar(M.dot(P))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),A.crossVectors(y,P);let H=A.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,H)}for(let N=0,P=i.count;N<P;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Kn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new U,s=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ii.fromBufferAttribute(e,n),ii.normalize(),e.setXYZ(n,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new Kn(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wo=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=Ju(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=Ju(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ju(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Qi()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var bn=new U,Qs=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyMatrix4(e),this.setXYZ(n,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.applyNormalMatrix(e),this.setXYZ(n,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)bn.fromBufferAttribute(this,n),bn.transformDirection(e),this.setXYZ(n,bn.x,bn.y,bn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ys("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new Kn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ys("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):rf(e,this.data.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):sf(e,this.data.array)}},Zc=new U,Vm=new U,Wm=new at,Rn=class{constructor(e=new U(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Zc.subVectors(i,n).cross(Vm.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(Zc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Wm.getNormalMatrix(e),r=this.coplanarPoint(Zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xm=0,Ei=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=ds,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=vh,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=Kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){nt(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){nt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Hi=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hr,ks=new U,zr=new U,Vr=new U,Wr=new ue,Bs=new ue,of=new Lt,ro=new U,Gs=new U,so=new U,Ku=new ue,Jc=new ue,$u=new ue,dr=class extends xn{constructor(e=new Hi){if(super(),this.isSprite=!0,this.type="Sprite",Hr===void 0){Hr=new Mn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Wo(n,5);Hr.setIndex([0,1,2,0,2,3]),Hr.setAttribute("position",new Qs(i,3,0,!1)),Hr.setAttribute("uv",new Qs(i,2,3,!1))}this.geometry=Hr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&Qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Vr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;ao(ro.set(-.5,-.5,0),Vr,a,zr,r,s),ao(Gs.set(.5,-.5,0),Vr,a,zr,r,s),ao(so.set(.5,.5,0),Vr,a,zr,r,s),Ku.set(0,0),Jc.set(1,0),$u.set(1,1);let o=e.ray.intersectTriangle(ro,Gs,so,!1,ks);if(o===null&&(ao(Gs.set(-.5,.5,0),Vr,a,zr,r,s),Jc.set(0,1),o=e.ray.intersectTriangle(ro,so,Gs,!1,ks),o===null))return;let l=e.ray.origin.distanceTo(ks);l<e.near||l>e.far||n.push({distance:l,point:ks.clone(),uv:is.getInterpolation(ks,ro,Gs,so,Ku,Jc,$u,new ue),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let n=super.toJSON(e);return n.object.center=this.center.toArray(),n.object.count=this.count,n}};function ao(t,e,n,i,r,s){Wr.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Bs.x=s*Wr.x-r*Wr.y,Bs.y=r*Wr.x+s*Wr.y):Bs.copy(Wr),t.copy(e),t.x+=Bs.x,t.y+=Bs.y,t.applyMatrix4(of)}var Si=new U,Kc=new U,oo=new U,lo=new U,ea=class{constructor(e=new U,n=new U(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Si.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,n),Si.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Kc.copy(e).add(n).multiplyScalar(.5),oo.copy(n).sub(e).normalize(),lo.copy(this.origin).sub(Kc);let s=e.distanceTo(n)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Kc).addScaledVector(oo,d),f}intersectSphere(e,n){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let i=Si.dot(this.direction),r=Si.dot(Si)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=n.x-a.x,_=n.y-a.y,g=n.z-a.z,m=i.x-a.x,x=i.y-a.y,E=i.z-a.z,S=Math.abs(l),A=Math.abs(c),M=Math.abs(h),y,T,N,P,F,H,D,G,W,J,X,ne;if(S>=A&&S>=M?(N=l,H=u,W=p,ne=m,l>=0?(y=c,T=h,P=d,F=f,D=_,G=g,J=x,X=E):(y=h,T=c,P=f,F=d,D=g,G=_,J=E,X=x)):A>=M?(N=c,H=d,W=_,ne=x,c>=0?(y=h,T=l,P=f,F=u,D=g,G=p,J=E,X=m):(y=l,T=h,P=u,F=f,D=p,G=g,J=m,X=E)):(N=h,H=f,W=g,ne=E,h>=0?(y=l,T=c,P=u,F=d,D=p,G=_,J=m,X=x):(y=c,T=l,P=d,F=u,D=_,G=p,J=x,X=m)),N===0)return null;let q=y/N,re=T/N,pe=1/N,we=P-q*H,qe=F-re*H,$=D-q*W,Se=G-re*W,De=J-q*ne,ze=X-re*ne,Te=De*Se-ze*$,Ve=we*ze-qe*De,Pt=$*qe-Se*we;if(r){if(Te<0||Ve<0||Pt<0)return null}else if((Te<0||Ve<0||Pt<0)&&(Te>0||Ve>0||Pt>0))return null;let Ye=Te+Ve+Pt;if(Ye===0)return null;let lt=pe*(Te*H+Ve*W+Pt*ne);return(Ye>0?lt<0:lt>0)?null:this.at(lt/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bn=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ju=new Lt,cr=new ea,co=new rs,Qu=new U,ho=new U,uo=new U,fo=new U,ed=new U,td=new U,nd=new U,po=new ue,mo=new ue,go=new ue,$c=new Ut,yo=new Ut,id=new U,_o=new U,Ke=class extends xn{constructor(e=new Mn,n=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let l=this.morphTargetInfluences;if(a&&l){yo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&($c.fromBufferAttribute(a[c],n),o?yo.addScaledVector($c,u):yo.addScaledVector($c.sub(i),u))}i.add(yo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(s),cr.copy(e.ray).recast(e.near),!(co.containsPoint(cr.origin)===!1&&(cr.intersectSphere(co,Qu)===null||cr.origin.distanceToSquared(Qu)>(e.far-e.near)**2))&&(ju.copy(s).invert(),cr.copy(e.ray).applyMatrix4(ju),!(i.boundingBox!==null&&cr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,cr)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=x,A=E;S<A;S+=3){let M=o.getX(S),y=o.getX(S+1),T=o.getX(S+2);r=vo(this,m,e,i,c,h,u,M,y,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=o.getX(g),E=o.getX(g+1),S=o.getX(g+2);r=vo(this,a,e,i,c,h,u,x,E,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=x,A=E;S<A;S+=3){let M=S,y=S+1,T=S+2;r=vo(this,m,e,i,c,h,u,M,y,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=g,E=g+1,S=g+2;r=vo(this,a,e,i,c,h,u,x,E,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function qm(t,e,n,i,r,s,a,o){let l;if(e.side===Sn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ki,o),l===null)return null;_o.copy(o),_o.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(_o);return c<n.near||c>n.far?null:{distance:c,point:_o.clone(),object:t}}function vo(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,ho),t.getVertexAttribute("position",l,uo),t.getVertexAttribute("position",c,fo);let h=qm(t,e,n,i,ho,uo,fo,id);if(h){let u=new U;is.getBarycoord(id,ho,uo,fo,u),r&&(t.getVertexAttribute("uv",o,po),t.getVertexAttribute("uv",l,mo),t.getVertexAttribute("uv",c,go),h.uv=new ue().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z)),s&&(t.getVertexAttribute("uv1",o,po),t.getVertexAttribute("uv1",l,mo),t.getVertexAttribute("uv1",c,go),h.uv1=new ue().addScaledVector(po,u.x).addScaledVector(mo,u.y).addScaledVector(go,u.z)),a&&(t.getVertexAttribute("normal",o,ed),t.getVertexAttribute("normal",l,td),t.getVertexAttribute("normal",c,nd),h.normal=new U().addScaledVector(ed,u.x).addScaledVector(td,u.y).addScaledVector(nd,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};is.getNormal(ho,uo,fo,d.normal),h.face=d,h.barycoord=u}return h}var Xo=class extends fn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=zt,h=zt,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hr=new rs,Ym=new ue(.5,.5),bo=new U,zi=class{constructor(e=new Rn,n=new Rn,i=new Rn,r=new Rn,s=new Rn,a=new Rn){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=On,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],g=s[10],m=s[11],x=s[12],E=s[13],S=s[14],A=s[15];if(r[0].setComponents(c-a,f-h,m-p,A-x).normalize(),r[1].setComponents(c+a,f+h,m+p,A+x).normalize(),r[2].setComponents(c+o,f+u,m+_,A+E).normalize(),r[3].setComponents(c-o,f-u,m-_,A-E).normalize(),i)r[4].setComponents(l,d,g,S).normalize(),r[5].setComponents(c-l,f-d,m-g,A-S).normalize();else if(r[4].setComponents(c-l,f-d,m-g,A-S).normalize(),n===On)r[5].setComponents(c+l,f+d,m+g,A+S).normalize();else if(n===$r)r[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(e){hr.center.set(0,0,0);let n=Ym.distanceTo(e.center);return hr.radius=.7071067811865476+n,hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(bo.x=r.normal.x>0?e.max.x:e.min.x,bo.y=r.normal.y>0?e.max.y:e.min.y,bo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bo)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new Lt,qo=class t{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];rd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new zi),i[r].setFromProjectionMatrix(rd,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new zi),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var ta=class extends fn{constructor(e=[],n=Ri,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vi=class extends fn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends fn{constructor(e,n,i=jn,r,s,a,o=zt,l=zt,c,h=ai,u=1){if(h!==ai&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},na=class extends wi{constructor(e,n=jn,i=Ri,r,s,a=zt,o=zt,l,c=ai){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ia=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sn=class t extends Mn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,e,a,s,0),p("z","y","x",1,-1,i,n,-e,a,s,1),p("x","z","y",1,1,e,i,n,r,a,2),p("x","z","y",1,-1,e,i,-n,r,a,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function p(_,g,m,x,E,S,A,M,y,T,N){let P=S/y,F=A/T,H=S/2,D=A/2,G=M/2,W=y+1,J=T+1,X=0,ne=0,q=new U;for(let re=0;re<J;re++){let pe=re*F-D;for(let we=0;we<W;we++){let qe=we*P-H;q[_]=qe*x,q[g]=pe*E,q[m]=G,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(we/y),u.push(1-re/T),X+=1}}for(let re=0;re<T;re++)for(let pe=0;pe<y;pe++){let we=d+pe+W*re,qe=d+pe+W*(re+1),$=d+(pe+1)+W*(re+1),Se=d+(pe+1)+W*re;l.push(we,qe,Se),l.push(qe,$,Se),ne+=6}o.addGroup(f,ne,N),f+=ne,d+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pn=class t extends Mn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;x(),a===!1&&(e>0&&E(!0),n>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(f,2));function x(){let S=new U,A=new U,M=0,y=(n-e)/i;for(let T=0;T<=s;T++){let N=[],P=T/s,F=P*(n-e)+e;for(let H=0;H<=r;H++){let D=H/r,G=D*l+o,W=Math.sin(G),J=Math.cos(G);A.x=F*W,A.y=-P*i+g,A.z=F*J,u.push(A.x,A.y,A.z),S.set(W,y,J).normalize(),d.push(S.x,S.y,S.z),f.push(D,1-P),N.push(p++)}_.push(N)}for(let T=0;T<r;T++)for(let N=0;N<s;N++){let P=_[N][T],F=_[N+1][T],H=_[N+1][T+1],D=_[N][T+1];(e>0||N!==0)&&(h.push(P,F,D),M+=3),(n>0||N!==s-1)&&(h.push(F,H,D),M+=3)}c.addGroup(m,M,0),m+=M}function E(S){let A=p,M=new ue,y=new U,T=0,N=S===!0?e:n,P=S===!0?1:-1;for(let H=1;H<=r;H++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let F=p;for(let H=0;H<=r;H++){let G=H/r*l+o,W=Math.cos(G),J=Math.sin(G);y.x=N*J,y.y=g*P,y.z=N*W,u.push(y.x,y.y,y.z),d.push(0,P,0),M.x=W*.5+.5,M.y=J*.5*P+.5,f.push(M.x,M.y),p++}for(let H=0;H<r;H++){let D=A+H,G=F+H;S===!0?h.push(G,G+1,D):h.push(G+1,G,D),T+=3}c.addGroup(m,T,S===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new ue:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new U,r=[],s=[],a=[],o=new U,l=new Lt;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new U)}s[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(ft(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ss=class extends Pn{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ue){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yo=class extends ss{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hh(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var sd=new U,ad=new U,jc=new Hh,Qc=new Hh,eh=new Hh,Zo=class extends Pn{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new U){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(ad.subVectors(r[0],r[1]).add(r[0]),c=ad);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(sd.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=sd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),jc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),Qc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),eh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(jc.calc(l),Qc.calc(l),eh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new U().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function Zm(t,e){let n=1-t;return n*n*e}function Jm(t,e){return 2*(1-t)*t*e}function Km(t,e){return t*t*e}function zs(t,e,n,i){return Zm(t,e)+Jm(t,n)+Km(t,i)}function $m(t,e){let n=1-t;return n*n*n*e}function jm(t,e){let n=1-t;return 3*n*n*t*e}function Qm(t,e){return 3*(1-t)*t*t*e}function e0(t,e){return t*t*t*e}function Vs(t,e,n,i,r){return $m(t,e)+jm(t,n)+Qm(t,i)+e0(t,r)}var ra=class extends Pn{constructor(e=new ue,n=new ue,i=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ue){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,r.x,s.x,a.x,o.x),Vs(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends Pn{constructor(e=new U,n=new U,i=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new U){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,r.x,s.x,a.x,o.x),Vs(e,r.y,s.y,a.y,o.y),Vs(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sa=class extends Pn{constructor(e=new ue,n=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ue){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ue){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Pn{constructor(e=new U,n=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new U){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new U){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Pn{constructor(e=new ue,n=new ue,i=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ue){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(zs(e,r.x,s.x,a.x),zs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends Pn{constructor(e=new U,n=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new U){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(zs(e,r.x,s.x,a.x),zs(e,r.y,s.y,a.y),zs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oa=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ue){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(od(o,l.x,c.x,h.x,u.x),od(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new ue().fromArray(r))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Zo,CubicBezierCurve:ra,CubicBezierCurve3:Jo,EllipseCurve:ss,LineCurve:sa,LineCurve3:Ko,QuadraticBezierCurve:aa,QuadraticBezierCurve3:$o,SplineCurve:oa}),jo=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new ah[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Wi=class extends jo{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new sa(this.currentPoint.clone(),new ue(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new aa(this.currentPoint.clone(),new ue(e,n),new ue(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new ra(this.currentPoint.clone(),new ue(e,n),new ue(i,r),new ue(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new oa(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new ss(e,n,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xi=class extends Wi{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Wi().fromJSON(r))}return this}};function t0(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=lf(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=a0(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let h=o,u=l;for(let d=n;d<r;d+=n){let f=t[d],p=t[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return la(s,a,n,o,l,c,0),a}function lf(t,e,n,i,r){let s;if(r===y0(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=ld(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=ld(a/i|0,t[a],t[a+1],s);return s&&as(s,s.next)&&(ha(s),s=s.next),s}function fr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(as(n,n.next)||Ht(n.prev,n,n.next)===0)){if(ha(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function la(t,e,n,i,r,s,a){if(!t)return;!a&&s&&u0(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?i0(t,i,r,s):n0(t)){e.push(l.i,t.i,c.i),ha(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=r0(fr(t),e),la(t,e,n,i,r,s,2)):a===2&&s0(t,e,n,i,r,s):la(fr(t),e,n,i,r,s,1);break}}}function n0(t){let e=t.prev,n=t,i=t.next;if(Ht(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Hs(r,o,s,l,a,c,p.x,p.y)&&Ht(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function i0(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Ht(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=oh(f,p,e,n,i),x=oh(_,g,e,n,i),E=t.prevZ,S=t.nextZ;for(;E&&E.z>=m&&S&&S.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&Hs(o,h,l,u,c,d,E.x,E.y)&&Ht(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&Hs(o,h,l,u,c,d,S.x,S.y)&&Ht(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&Hs(o,h,l,u,c,d,E.x,E.y)&&Ht(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&Hs(o,h,l,u,c,d,S.x,S.y)&&Ht(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function r0(t,e){let n=t;do{let i=n.prev,r=n.next.next;!as(i,r)&&hf(i,n,n.next,r)&&ca(i,r)&&ca(r,i)&&(e.push(i.i,n.i,r.i),ha(n),ha(n.next),n=t=r),n=n.next}while(n!==t);return fr(n)}function s0(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&p0(a,o)){let l=uf(a,o);a=fr(a,a.next),l=fr(l,l.next),la(a,e,n,i,r,s,0),la(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function a0(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=lf(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(f0(c))}r.sort(o0);for(let s=0;s<r.length;s++)n=l0(r[s],n);return n}function o0(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function l0(t,e){let n=c0(t,e);if(!n)return e;let i=uf(n,t);return fr(i,i.next),fr(n,n.next)}function c0(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(as(t,n))return n;do{if(as(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&cf(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);ca(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&h0(a,n)))&&(a=n,h=u)}n=n.next}while(n!==o);return a}function h0(t,e){return Ht(t.prev,t,e.prev)<0&&Ht(e.next,t,t.next)<0}function u0(t,e,n,i){let r=t;do r.z===0&&(r.z=oh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,d0(r)}function d0(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function oh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function f0(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function cf(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Hs(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&cf(t,e,n,i,r,s,a,o)}function p0(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!m0(t,e)&&(ca(t,e)&&ca(e,t)&&g0(t,e)&&(Ht(t.prev,t,e.prev)||Ht(t,e.prev,e))||as(t,e)&&Ht(t.prev,t,t.next)>0&&Ht(e.prev,e,e.next)>0)}function Ht(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function as(t,e){return t.x===e.x&&t.y===e.y}function hf(t,e,n,i){let r=So(Ht(t,e,n)),s=So(Ht(t,e,i)),a=So(Ht(n,i,t)),o=So(Ht(n,i,e));return!!(r!==s&&a!==o||r===0&&xo(t,n,e)||s===0&&xo(t,i,e)||a===0&&xo(n,t,i)||o===0&&xo(n,e,i))}function xo(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function So(t){return t>0?1:t<0?-1:0}function m0(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&hf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function ca(t,e){return Ht(t.prev,t,t.next)<0?Ht(t,e,t.next)>=0&&Ht(t,t.prev,e)>=0:Ht(t,e,t.prev)<0||Ht(t,t.next,e)<0}function g0(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function uf(t,e){let n=lh(t.i,t.x,t.y),i=lh(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function ld(t,e,n,i){let r=lh(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ha(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function lh(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function y0(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var ch=class{static triangulate(e,n,i=2){return t0(e,n,i)}},ur=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];cd(e),hd(i,e);let a=e.length;n.forEach(cd);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,hd(i,n[l]);let o=ch.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function cd(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function hd(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var pr=class t extends Mn{constructor(e=new Xi([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ft(r,3)),this.setAttribute("uv",new Ft(s,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:_0,E,S=!1,A,M,y,T;if(m){E=m.getSpacedPoints(h),S=!0,d=!1;let te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,te),M=new U,y=new U,T=new U}d||(g=0,f=0,p=0,_=0);let N=o.extractPoints(c),P=N.shape,F=N.holes;!ur.isClockWise(P)&&(P=P.reverse());for(let te=0,me=F.length;te<me;te++){let de=F[te];ur.isClockWise(de)&&(F[te]=de.reverse())}function D(te){let de=10000000000000001e-36,Ie=te[0];for(let be=1;be<=te.length;be++){let et=be%te.length,k=te[et],oe=k.x-Ie.x,Ee=k.y-Ie.y,Be=oe*oe+Ee*Ee,I=Math.max(Math.abs(k.x),Math.abs(k.y),Math.abs(Ie.x),Math.abs(Ie.y)),xt=de*I*I;if(Be<=xt){te.splice(et,1),be--;continue}Ie=k}}D(P),F.forEach(D);let G=F.length,W=P;for(let te=0;te<G;te++){let me=F[te];P=P.concat(me)}function J(te,me,de){return me||Qe("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,de)}let X=P.length;function ne(te,me,de){let Ie,be,et,k=te.x-me.x,oe=te.y-me.y,Ee=de.x-te.x,Be=de.y-te.y,I=k*k+oe*oe,xt=k*Be-oe*Ee;if(Math.abs(xt)>Number.EPSILON){let tt=Math.sqrt(I),yt=Math.sqrt(Ee*Ee+Be*Be),ce=me.x-oe/tt,ht=me.y+k/tt,Ge=de.x-Be/yt,$e=de.y+Ee/yt,w=((Ge-ce)*Be-($e-ht)*Ee)/(k*Be-oe*Ee);Ie=ce+k*w-te.x,be=ht+oe*w-te.y;let b=Ie*Ie+be*be;if(b<=2)return new ue(Ie,be);et=Math.sqrt(b/2)}else{let tt=!1;k>Number.EPSILON?Ee>Number.EPSILON&&(tt=!0):k<-Number.EPSILON?Ee<-Number.EPSILON&&(tt=!0):Math.sign(oe)===Math.sign(Be)&&(tt=!0),tt?(Ie=-oe,be=k,et=Math.sqrt(I)):(Ie=k,be=oe,et=Math.sqrt(I/2))}return new ue(Ie/et,be/et)}let q=[];for(let te=0,me=W.length,de=me-1,Ie=te+1;te<me;te++,de++,Ie++)de===me&&(de=0),Ie===me&&(Ie=0),q[te]=ne(W[te],W[de],W[Ie]);let re=[],pe,we=q.concat();for(let te=0,me=G;te<me;te++){let de=F[te];pe=[];for(let Ie=0,be=de.length,et=be-1,k=Ie+1;Ie<be;Ie++,et++,k++)et===be&&(et=0),k===be&&(k=0),pe[Ie]=ne(de[Ie],de[et],de[k]);re.push(pe),we=we.concat(pe)}let qe;if(g===0)qe=ur.triangulateShape(W,F);else{let te=[],me=[];for(let de=0;de<g;de++){let Ie=de/g,be=f*Math.cos(Ie*Math.PI/2),et=p*Math.sin(Ie*Math.PI/2)+_;for(let k=0,oe=W.length;k<oe;k++){let Ee=J(W[k],q[k],et);Ve(Ee.x,Ee.y,-be),Ie===0&&te.push(Ee)}for(let k=0,oe=G;k<oe;k++){let Ee=F[k];pe=re[k];let Be=[];for(let I=0,xt=Ee.length;I<xt;I++){let tt=J(Ee[I],pe[I],et);Ve(tt.x,tt.y,-be),Ie===0&&Be.push(tt)}Ie===0&&me.push(Be)}}qe=ur.triangulateShape(te,me)}let $=qe.length,Se=p+_;for(let te=0;te<X;te++){let me=d?J(P[te],we[te],Se):P[te];S?(y.copy(A.normals[0]).multiplyScalar(me.x),M.copy(A.binormals[0]).multiplyScalar(me.y),T.copy(E[0]).add(y).add(M),Ve(T.x,T.y,T.z)):Ve(me.x,me.y,0)}for(let te=1;te<=h;te++)for(let me=0;me<X;me++){let de=d?J(P[me],we[me],Se):P[me];S?(y.copy(A.normals[te]).multiplyScalar(de.x),M.copy(A.binormals[te]).multiplyScalar(de.y),T.copy(E[te]).add(y).add(M),Ve(T.x,T.y,T.z)):Ve(de.x,de.y,u/h*te)}for(let te=g-1;te>=0;te--){let me=te/g,de=f*Math.cos(me*Math.PI/2),Ie=p*Math.sin(me*Math.PI/2)+_;for(let be=0,et=W.length;be<et;be++){let k=J(W[be],q[be],Ie);Ve(k.x,k.y,u+de)}for(let be=0,et=F.length;be<et;be++){let k=F[be];pe=re[be];for(let oe=0,Ee=k.length;oe<Ee;oe++){let Be=J(k[oe],pe[oe],Ie);S?Ve(Be.x,Be.y+E[h-1].y,E[h-1].x+de):Ve(Be.x,Be.y,u+de)}}}De(),ze();function De(){let te=r.length/3;if(d){let me=0,de=X*me;for(let Ie=0;Ie<$;Ie++){let be=qe[Ie];Pt(be[2]+de,be[1]+de,be[0]+de)}me=h+g*2,de=X*me;for(let Ie=0;Ie<$;Ie++){let be=qe[Ie];Pt(be[0]+de,be[1]+de,be[2]+de)}}else{for(let me=0;me<$;me++){let de=qe[me];Pt(de[2],de[1],de[0])}for(let me=0;me<$;me++){let de=qe[me];Pt(de[0]+X*h,de[1]+X*h,de[2]+X*h)}}i.addGroup(te,r.length/3-te,0)}function ze(){let te=r.length/3,me=0;Te(W,me),me+=W.length;for(let de=0,Ie=F.length;de<Ie;de++){let be=F[de];Te(be,me),me+=be.length}i.addGroup(te,r.length/3-te,1)}function Te(te,me){let de=te.length;for(;--de>=0;){let Ie=de,be=de-1;be<0&&(be=te.length-1);for(let et=0,k=h+g*2;et<k;et++){let oe=X*et,Ee=X*(et+1),Be=me+Ie+oe,I=me+be+oe,xt=me+be+Ee,tt=me+Ie+Ee;Ye(Be,I,xt,tt)}}}function Ve(te,me,de){l.push(te),l.push(me),l.push(de)}function Pt(te,me,de){lt(te),lt(me),lt(de);let Ie=r.length/3,be=x.generateTopUV(i,r,Ie-3,Ie-2,Ie-1);ct(be[0]),ct(be[1]),ct(be[2])}function Ye(te,me,de,Ie){lt(te),lt(me),lt(Ie),lt(me),lt(de),lt(Ie);let be=r.length/3,et=x.generateSideWallUV(i,r,be-6,be-3,be-2,be-1);ct(et[0]),ct(et[1]),ct(et[3]),ct(et[1]),ct(et[2]),ct(et[3])}function lt(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function ct(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return v0(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ah[r.type]().fromJSON(r)),new t(i,e.options)}},_0={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new ue(s,a),new ue(o,l),new ue(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],p=e[r*3+2],_=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ue(a,1-l),new ue(c,1-u),new ue(d,1-p),new ue(_,1-m)]:[new ue(o,1-l),new ue(h,1-u),new ue(f,1-p),new ue(g,1-m)]}};function v0(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var ua=class t extends Mn{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ft(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/n,u=new U,d=new ue,f=new U,p=new U,_=new U,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=n;x++){let E=i+x*h*r,S=Math.sin(E),A=Math.cos(E);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*S,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=x/n,d.y=M/(e.length-1),o.push(d.x,d.y);let y=l[3*M+0]*S,T=l[3*M+1],N=l[3*M+0]*A;c.push(y,T,N)}}for(let x=0;x<n;x++)for(let E=0;E<e.length-1;E++){let S=E+x*e.length,A=S,M=S+e.length,y=S+e.length+1,T=S+1;s.push(A,M,T),s.push(y,T,M)}this.setIndex(s),this.setAttribute("position",new Ft(a,3)),this.setAttribute("uv",new Ft(o,2)),this.setAttribute("normal",new Ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var Gn=class t extends Mn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=n/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let E=0;E<c;E++){let S=E*u-s;p.push(S,-x,0),_.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let E=x+c*m,S=x+c*(m+1),A=x+1+c*(m+1),M=x+1+c*m;f.push(E,S,M),f.push(S,A,M)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ai=class t extends Mn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let x=[],E=m/i,S=a+E*o,A=e*Math.cos(S),M=Math.sqrt(e*e-A*A),y=0;m===0&&a===0?y=.5/n:m===i&&l===Math.PI&&(y=-.5/n);for(let T=0;T<=n;T++){let N=T/n,P=r+N*s;u.x=-M*Math.cos(P),u.y=A,u.z=M*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(N+y,1-E),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<n;x++){let E=h[m][x+1],S=h[m][x],A=h[m+1][x],M=h[m+1][x+1];(m!==0||a>0)&&f.push(E,S,M),(m!==i-1||l<Math.PI)&&f.push(S,A,M)}this.setIndex(f),this.setAttribute("position",new Ft(p,3)),this.setAttribute("normal",new Ft(_,3)),this.setAttribute("uv",new Ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qi=class t extends Mn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let m=0;m<=r;m++){let x=m/r*s;f.x=(e+n*Math.cos(g))*Math.cos(x),f.y=(e+n*Math.cos(g))*Math.sin(x),f.z=n*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/r),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,x=(r+1)*(_-1)+g-1,E=(r+1)*(_-1)+g,S=(r+1)*_+g;l.push(m,x,S),l.push(x,E,S)}this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Sr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(ud(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(ud(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function mn(t){let e={};for(let n=0;n<t.length;n++){let i=Sr(t[n]);for(let r in i)e[r]=i[r]}return e}function ud(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function b0(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function zh(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var df={clone:Sr,merge:mn},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=S0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=b0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new st().setHex(r.value);break;case"v2":this.uniforms[i].value=new ue().fromArray(r.value);break;case"v3":this.uniforms[i].value=new U().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new at().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Lt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Qo=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bt=class extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},os=class extends Bt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new st(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new st(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new st(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){kn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var el=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tl=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xr(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Mo(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Yi=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nl=class extends Yi{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rh:s=e,o=2*n-i;break;case sh:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rh:a=e,l=2*i-n;break;case sh:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let A=0;A!==o;++A)s[A]=m*a[h+A]+x*a[c+A]+E*a[l+A]+S*a[u+A];return s}},il=class extends Yi{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},rl=class extends Yi{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},sl=class extends Yi{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-n)/(r-n),_=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*_+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,x=u[m],E=u[m+1],S=e*d+p*2,A=h[S],M=h[S+1],y=T0(i,n,x,A,r);s[p]=ff(y,_,E,M,g)}return s}};function ff(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function M0(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function T0(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=ff(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=M0(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var In=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(n,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Mo(e.settings)&&(i.settings={inTangents:Xr(e.settings.inTangents,Array),outTangents:Xr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new sl(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Ws:n=this.InterpolantFactoryMethodDiscrete;break;case Bo:n=this.InterpolantFactoryMethodLinear;break;case Ao:n=this.InterpolantFactoryMethodSmooth;break;case nh:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Ao;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;Mo(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;Mo(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Qe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Am(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ao,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=n[u+p];if(_!==n[d+p]||_!==n[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,Mo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function dd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function fd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Bo;var Zi=class extends In{constructor(e,n,i){super(e,n,i)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ws;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends In{constructor(e,n,i,r){super(e,n,i,r)}};al.prototype.ValueTypeName="color";var ol=class extends In{constructor(e,n,i,r){super(e,n,i,r)}};ol.prototype.ValueTypeName="number";var ll=class extends Yi{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let h=c+o;c!==h;c+=4)li.slerpFlat(s,0,a,c-o,a,c,l);return s}},da=class extends In{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new ll(this.times,this.values,this.getValueSize(),e)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends In{constructor(e,n,i){super(e,n,i)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ws;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var cl=class extends In{constructor(e,n,i,r){super(e,n,i,r)}};cl.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(pd(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!pd(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function pd(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hl=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new hl,ls=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var qr=new WeakMap,ul=class extends ls{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Co.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let u=qr.get(a);u===void 0&&(u=[],qr.set(a,u)),u.push({onLoad:n,onError:r})}return a}let o=jr("img");function l(){h(),n&&n(this);let u=qr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qr.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Co.remove(`image:${e}`);let d=qr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}qr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Co.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var fa=class extends ls{constructor(e){super(e)}load(e,n,i,r){let s=new fn,a=new ul(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}},mr=class extends xn{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},pa=class extends mr{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){let n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}},th=new Lt,md=new U,gd=new U,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;md.setFromMatrixPosition(e.matrixWorld),n.position.copy(md),gd.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(gd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===$r||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(th)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},To=new U,Eo=new li,ri=new U,ga=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(To,Eo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,ri.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(To,Eo,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(To,Eo,ri.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Bi=new U,yd=new ue,_d=new ue,un=class extends ga{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,n){return this.getViewBounds(e,yd,_d),n.subVectors(_d,yd)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Rc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var hh=class extends ma{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0}},$n=class extends mr{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},ya=class extends ga{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},uh=class extends ma{constructor(){super(new ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cs=class extends mr{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},_a=class extends mr{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Yr=-90,Zr=1,hs=class extends xn{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new un(Yr,Zr,e,n);r.layers=this.layers,this.add(r);let s=new un(Yr,Zr,e,n);s.layers=this.layers,this.add(s);let a=new un(Yr,Zr,e,n);a.layers=this.layers,this.add(a);let o=new un(Yr,Zr,e,n);o.layers=this.layers,this.add(o);let l=new un(Yr,Zr,e,n);l.layers=this.layers,this.add(l);let c=new un(Yr,Zr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Vh="\\[\\]\\.:\\/",E0=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",w0="[^"+Vh.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",Wh),R0=/(WCOD+)?/.source.replace("WCOD",w0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),I0=new RegExp("^"+A0+R0+C0+P0+"$"),L0=["material","materials","bones","map"],wo=["__proto__","constructor","prototype"],dh=class{constructor(e,n,i){let r=i||kt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},kt=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(e){let n=I0.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);L0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(wo.includes(i)||wo.includes(n.objectIndex)||wo.includes(r)||wo.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=dh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iM=new Float32Array(1);var vd=new Lt,va=class{constructor(e,n,i=0,r=1/0){this.ray=new ea(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Qe("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return vd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vd),this}intersectObject(e,n=!0,i=[]){return fh(e,this,i,n),i.sort(bd),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fh(e[r],this,i,n);return i.sort(bd),i}};function bd(t,e){return t.distance-e.distance}function fh(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){let s=t.children;for(let a=0,o=s.length;a<o;a++)fh(s[a],e,n,!0)}}var ph=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};function Xh(t,e,n,i){let r=D0(i);switch(n){case Dh:return t*e;case Fh:return t*e/r.components*r.byteLength;case yl:return t*e/r.components*r.byteLength;case ji:return t*e*2/r.components*r.byteLength;case _l:return t*e*2/r.components*r.byteLength;case Nh:return t*e*3/r.components*r.byteLength;case ei:return t*e*4/r.components*r.byteLength;case vl:return t*e*4/r.components*r.byteLength;case Ma:case Ta:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ea:case wa:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xl:case Ml:return Math.max(t,16)*Math.max(e,8)/4;case bl:case Sl:return Math.max(t,8)*Math.max(e,8)/2;case Tl:case El:case Al:case Rl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wl:case Aa:case Cl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Ra:case Jl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function D0(t){switch(t){case Tn:case Ch:return{byteLength:1,components:1};case fs:case Ph:case Qn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case jn:case pl:case Hn:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function F0(t){let e=new WeakMap;function n(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=t.HALF_FLOAT;else if(h instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];t.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O0=`#ifdef USE_ALPHAHASH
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
#endif`,k0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,B0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W0=`#ifdef USE_BATCHING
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
#endif`,X0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Z0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ag=`#ifdef USE_ANISOTROPY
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lg=`PhysicalMaterial material;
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
#endif`,Dg=`uniform sampler2D dfgLUT;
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
}`,Ng=`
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xg=`#if defined( USE_POINTS_UV )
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
#endif`,qg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ey=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ry=`#ifdef USE_NORMALMAP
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
#endif`,sy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ay=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ly=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,my=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sy=`#ifdef USE_SKINNING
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
#endif`,My=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ey=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ay=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ry=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uy=`uniform sampler2D t2D;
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
}`,Oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ky=`uniform float backgroundBlurriness;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`#include <common>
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
}`,zy=`#if DEPTH_PACKING == 3200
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
}`,Vy=`#define DISTANCE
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
}`,Wy=`#define DISTANCE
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
}`,Xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,Jy=`#include <common>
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
}`,Ky=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,jy=`#define LAMBERT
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
}`,Qy=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,n_=`#define NORMAL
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
}`,i_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,a_=`#define STANDARD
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
}`,o_=`#define TOON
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
}`,l_=`#define TOON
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
}`,c_=`uniform float size;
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
}`,h_=`uniform vec3 diffuse;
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
}`,u_=`#include <common>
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
}`,d_=`uniform vec3 color;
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
}`,f_=`uniform float rotation;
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
}`,p_=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:U0,alphahash_pars_fragment:O0,alphamap_fragment:k0,alphamap_pars_fragment:B0,alphatest_fragment:G0,alphatest_pars_fragment:H0,aomap_fragment:z0,aomap_pars_fragment:V0,batching_pars_vertex:W0,batching_vertex:X0,begin_vertex:q0,beginnormal_vertex:Y0,bsdfs:Z0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:$0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:Q0,clipping_planes_vertex:eg,color_fragment:tg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:rg,common:sg,defaultnormal_vertex:ag,displacementmap_pars_vertex:og,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:ug,colorspace_pars_fragment:dg,envmap_fragment:fg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:vg,fog_fragment:bg,fog_pars_fragment:xg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Eg,lights_pars_begin:wg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Lg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Ng,lights_fragment_maps:Fg,lights_fragment_end:Ug,lightprobes_pars_fragment:Og,logdepthbuf_fragment:kg,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:zg,map_pars_fragment:Vg,map_particle_fragment:Wg,map_particle_pars_fragment:Xg,metalnessmap_fragment:qg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:Zg,morphcolor_vertex:Jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:$g,morphtarget_vertex:jg,normal_fragment_begin:Qg,normal_fragment_maps:ey,normal_pars_fragment:ty,normal_pars_vertex:ny,normal_vertex:iy,normalmap_pars_fragment:ry,clearcoat_normal_fragment_begin:sy,clearcoat_normal_fragment_maps:ay,clearcoat_pars_fragment:oy,iridescence_pars_fragment:ly,opaque_fragment:cy,packing:hy,premultiplied_alpha_fragment:uy,project_vertex:dy,dithering_fragment:fy,dithering_pars_fragment:py,roughnessmap_fragment:my,roughnessmap_pars_fragment:gy,shadowmap_pars_fragment:yy,shadowmap_pars_vertex:_y,shadowmap_vertex:vy,shadowmask_pars_fragment:by,skinbase_vertex:xy,skinning_pars_vertex:Sy,skinning_vertex:My,skinnormal_vertex:Ty,specularmap_fragment:Ey,specularmap_pars_fragment:wy,tonemapping_fragment:Ay,tonemapping_pars_fragment:Ry,transmission_fragment:Cy,transmission_pars_fragment:Py,uv_pars_fragment:Iy,uv_pars_vertex:Ly,uv_vertex:Dy,worldpos_vertex:Ny,background_vert:Fy,background_frag:Uy,backgroundCube_vert:Oy,backgroundCube_frag:ky,cube_vert:By,cube_frag:Gy,depth_vert:Hy,depth_frag:zy,distance_vert:Vy,distance_frag:Wy,equirect_vert:Xy,equirect_frag:qy,linedashed_vert:Yy,linedashed_frag:Zy,meshbasic_vert:Jy,meshbasic_frag:Ky,meshlambert_vert:$y,meshlambert_frag:jy,meshmatcap_vert:Qy,meshmatcap_frag:e_,meshnormal_vert:t_,meshnormal_frag:n_,meshphong_vert:i_,meshphong_frag:r_,meshphysical_vert:s_,meshphysical_frag:a_,meshtoon_vert:o_,meshtoon_frag:l_,points_vert:c_,points_frag:h_,shadow_vert:u_,shadow_frag:d_,sprite_vert:f_,sprite_frag:p_},Ia=class extends Cn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ta(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sn(5,5,5),s=new ci({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:gr});s.uniforms.tEquirect.value=n;let a=new Ke(r,s),o=n.minFilter;return n.minFilter===br&&(n.minFilter=nn),new hs(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},tc=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new hs(1,10,null),this._boxMesh=new Ke(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Ri||e.mapping===$i?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(t,e,n){return new Ia(t,{minFilter:br,generateMipmaps:e,type:Qn,colorSpace:Xs,depthBuffer:n})}function gs(t,e,n){return new ci({name:t,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:n,side:Sn,blending:gr,depthTest:!1,depthWrite:!1})}function mf(t){return gs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(t){return gs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m_=256,yf=256,g_=512,Zh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max($l(6/s),16),m_),o=Math.min(2*a,yf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nc(a,!1,!1),i.texture.minFilter=nn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=y_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===Ri||e.mapping===$i?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max($l(r),yf),g_);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function y_(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},fi={basic:{uniforms:mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:mn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:mn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:mn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new st(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:mn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:mn([Ae.points,Ae.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:mn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:mn([Ae.common,Ae.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:mn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:mn([Ae.sprite,Ae.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:mn([Ae.common,Ae.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:mn([Ae.lights,Ae.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};fi.physical={uniforms:mn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Ql={r:0,b:0,g:0},__=new Lt,Of=new at;Of.set(-1,0,0,0,1,0,0,0,1);function v_(t,e,n,i,r,s){let a=new st(0),o=r===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Ri||y===$i||y===vr||y===Sa)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,y=f.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(A,y));let T=A.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==T){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Zh(t)),y.renderTarget=p.fromTexture(M,T,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function m(A){let M=!1,y=_(A);y===null?E(a,o):y&&y.isColor&&(E(y,1),M=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(A,M){let y=_(M);y&&y.isCubeTexture?(c===void 0&&(c=new Ke(new sn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Sr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(__.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=vt.getTransfer(y.colorSpace)!==Rt,(h!==y||u!==y.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ke(new Gn(2,2),new ci({name:"BackgroundMaterial",uniforms:Sr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(y.colorSpace)!==Rt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(Ql,zh(t)),n.buffers.color.setClear(Ql.r,Ql.g,Ql.b,M,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:m,addToRenderList:x,dispose:S}}function b_(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(F,H,D,G,W){let J=!1,X=u(F,G,D,H);s!==X&&(s=X,c(s.object)),J=f(F,G,D,W),J&&p(F,G,D,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(F,H,D,G),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(F){return t.bindVertexArray(F)}function h(F){return t.deleteVertexArray(F)}function u(F,H,D,G){let W=G.wireframe===!0,J=i[H.id];J===void 0&&(J={},i[H.id]=J);let X=F.isInstancedMesh===!0?F.id:0,ne=J[X];ne===void 0&&(ne={},J[X]=ne);let q=ne[D.id];q===void 0&&(q={},ne[D.id]=q);let re=q[W];return re===void 0&&(re=d(l()),q[W]=re),re}function d(F){let H=[],D=[],G=[];for(let W=0;W<n;W++)H[W]=0,D[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:D,attributeDivisors:G,object:F,attributes:{},index:null}}function f(F,H,D,G){let W=s.attributes,J=H.attributes,X=0,ne=D.getAttributes();for(let q in ne)if(ne[q].location>=0){let pe=W[q],we=J[q];if(we===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(we=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(we=F.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;X++}return s.attributesNum!==X||s.index!==G}function p(F,H,D,G){let W={},J=H.attributes,X=0,ne=D.getAttributes();for(let q in ne)if(ne[q].location>=0){let pe=J[q];pe===void 0&&(q==="instanceMatrix"&&F.instanceMatrix&&(pe=F.instanceMatrix),q==="instanceColor"&&F.instanceColor&&(pe=F.instanceColor));let we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),W[q]=we,X++}s.attributes=W,s.attributesNum=X,s.index=G}function _(){let F=s.newAttributes;for(let H=0,D=F.length;H<D;H++)F[H]=0}function g(F){m(F,0)}function m(F,H){let D=s.newAttributes,G=s.enabledAttributes,W=s.attributeDivisors;D[F]=1,G[F]===0&&(t.enableVertexAttribArray(F),G[F]=1),W[F]!==H&&(t.vertexAttribDivisor(F,H),W[F]=H)}function x(){let F=s.newAttributes,H=s.enabledAttributes;for(let D=0,G=H.length;D<G;D++)H[D]!==F[D]&&(t.disableVertexAttribArray(D),H[D]=0)}function E(F,H,D,G,W,J,X){X===!0?t.vertexAttribIPointer(F,H,D,W,J):t.vertexAttribPointer(F,H,D,G,W,J)}function S(F,H,D,G){_();let W=G.attributes,J=D.getAttributes(),X=H.defaultAttributeValues;for(let ne in J){let q=J[ne];if(q.location>=0){let re=W[ne];if(re===void 0&&(ne==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),ne==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){let pe=re.normalized,we=re.itemSize,qe=e.get(re);if(qe===void 0)continue;let $=qe.buffer,Se=qe.type,De=qe.bytesPerElement,ze=Se===t.INT||Se===t.UNSIGNED_INT||re.gpuType===pl;if(re.isInterleavedBufferAttribute){let Te=re.data,Ve=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Pt=re.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ye=0;Ye<q.locationSize;Ye++)m(q.location+Ye,Te.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ye=0;Ye<q.locationSize;Ye++)g(q.location+Ye);t.bindBuffer(t.ARRAY_BUFFER,$);for(let Ye=0;Ye<q.locationSize;Ye++)E(q.location+Ye,we/q.locationSize,Se,pe,Ve*De,(Pt+we/q.locationSize*Ye)*De,ze)}else{if(re.isInstancedBufferAttribute){for(let Te=0;Te<q.locationSize;Te++)m(q.location+Te,re.meshPerAttribute);F.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Te=0;Te<q.locationSize;Te++)g(q.location+Te);t.bindBuffer(t.ARRAY_BUFFER,$);for(let Te=0;Te<q.locationSize;Te++)E(q.location+Te,we/q.locationSize,Se,pe,we*De,we/q.locationSize*Te*De,ze)}}else if(X!==void 0){let pe=X[ne];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(q.location,pe);break;case 3:t.vertexAttrib3fv(q.location,pe);break;case 4:t.vertexAttrib4fv(q.location,pe);break;default:t.vertexAttrib1fv(q.location,pe)}}}}x()}function A(){N();for(let F in i){let H=i[F];for(let D in H){let G=H[D];for(let W in G){let J=G[W];for(let X in J)h(J[X].object),delete J[X];delete G[W]}}delete i[F]}}function M(F){if(i[F.id]===void 0)return;let H=i[F.id];for(let D in H){let G=H[D];for(let W in G){let J=G[W];for(let X in J)h(J[X].object),delete J[X];delete G[W]}}delete i[F.id]}function y(F){for(let H in i){let D=i[H];for(let G in D){let W=D[G];if(W[F.id]===void 0)continue;let J=W[F.id];for(let X in J)h(J[X].object),delete J[X];delete W[F.id]}}}function T(F){for(let H in i){let D=i[H],G=F.isInstancedMesh===!0?F.id:0,W=D[G];if(W!==void 0){for(let J in W){let X=W[J];for(let ne in X)h(X[ne].object),delete X[ne];delete W[J]}delete D[G],Object.keys(D).length===0&&delete i[H]}}}function N(){P(),a=!0,s!==r&&(s=r,c(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function x_(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function S_(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==ei&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Tn&&y!==Hn&&!T&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:M}}function M_(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Rn,o=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=t.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let x=s?0:i,E=x*4,S=m.clippingState||null;l.value=S,S=h(p,d,E,f);for(let A=0;A!==E;++A)S[A]=n[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=f;E!==_;++E,S+=4)a.copy(u[E]).applyMatrix4(x,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var _f=256,T_=3,E_=20,kf=256,Bf=16,w_=3,A_=new U,R_=new st,ms=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=A_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(R_));let g=new hs(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(_f,$l(e))}_fromTexture(e,n){e.mapping===Ri||e.mapping===$i?this._setSize(e.image.length===0?_f:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=nc(e,!1,!1),i=Math.log2(e)-T_;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C_(),this._integrationMaterial=P_());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Bf);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-w_)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=I_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function C_(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function P_(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function I_(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E_}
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
	`)}function L_(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===vr||f===Sa)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ia(p.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===vr||f===Sa,_=f===Ri||f===$i;if(p||_){let g=n.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ms(t)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new ms(t)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===vr?d.mapping=Ri:f===Sa&&(d.mapping=$i),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function D_(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&kn("WebGLRenderer: "+i+" extension not supported."),r}}}function N_(t,e,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],t.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,E=g.count>=65535?js:$s,S=new E(Math.ceil(x/3)*6,1),A=S.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,N=0;T<x;T+=3){let P=y[T+0],F=y[T+1],H=y[T+2];A[N++]=P,A[N++]=F,A[N++]=F,A[N++]=H,A[N++]=H,A[N++]=P}}else{m=g.version;for(let y=0,T=0;y<x;y+=3){let N=y+0,P=y+1,F=y+2;A[T++]=N,A[T++]=P,A[T++]=P,A[T++]=F,A[T++]=F,A[T++]=N}}S.version=m;let M=s.get(p);M&&e.remove(M),s.set(p,S)}function d(p){let _=s.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let _=r[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function F_(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,s,u*a),n.update(d,i,1)}function c(u,d,f){f!==0&&(t.drawElementsInstanced(i,d,s,u*a,f),n.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];n.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function U_(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Qe("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function O_(t,e,n){let i=new WeakMap,r=new Ut;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*A*4*u),y=new Zs(M,S,A,u);y.type=Hn,y.needsUpdate=!0;let T=E*4;for(let P=0;P<u;P++){let F=g[P],H=m[P],D=x[P],G=S*A*4*P;for(let W=0;W<F.count;W++){let J=W*T;f===!0&&(r.fromBufferAttribute(F,W),M[G+J+0]=r.x,M[G+J+1]=r.y,M[G+J+2]=r.z,M[G+J+3]=0),p===!0&&(r.fromBufferAttribute(H,W),M[G+J+4]=r.x,M[G+J+5]=r.y,M[G+J+6]=r.z,M[G+J+7]=0),_===!0&&(r.fromBufferAttribute(D,W),M[G+J+8]=r.x,M[G+J+9]=r.y,M[G+J+10]=r.z,M[G+J+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:y,size:new ue(S,A)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function k_(t,e,n,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var B_={[xh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[Mh]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function G_(t,e,n,i,r,s){let a=new Cn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Mn;h.setAttribute("position",new Ft([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ft([0,2,0,0,2,0],2));let u=new Qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ke(h,u),f=new ya(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,x=null,E=[],S=!1,A=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let T=0;T<E.length;T++){let N=E[T];N.setSize&&N.setSize(M,y)}},this.setEffects=function(M){E=M,S=E.length>0&&E[0].isRenderPass===!0;let y=a.width,T=a.height;E.length>0&&o===null&&(o=new Cn(y,T,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(y,T,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&E.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new wi(y,T),s===!0&&(c.format=ui,c.type=xr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<E.length;P++){let F=E[P];F.setSize&&F.setSize(y,T),N&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(M,y){if(g||M.toneMapping===hi&&E.length===0)return!1;if(x=y,y!==null){let T=y.width,N=y.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=hi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let y=performance.now(),T=(y-A)/1e3;A=y;let N=a,P=o;for(let F=0;F<E.length;F++){let H=E[F];H.enabled!==!1&&(H.render(M,P,N,T),H.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},vt.getTransfer(p)===Rt&&(u.defines.SRGB_TRANSFER="");let F=B_[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Gf=new fn,Hf=new wi(1,1),zf=new na(1),Vf=new Zs,Wf=new Vo,Xf=new ta,vf=[],bf=[],xf=new Float32Array(16),Sf=new Float32Array(9),Mf=new Float32Array(4);function ys(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=vf[r];if(s===void 0&&(s=new Float32Array(r),vf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Kt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function rc(t,e){let n=bf[e];n===void 0&&(n=new Int32Array(e),bf[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function H_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function z_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2fv(this.addr,e),Kt(n,e)}}function V_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jt(n,e))return;t.uniform3fv(this.addr,e),Kt(n,e)}}function W_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4fv(this.addr,e),Kt(n,e)}}function X_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Kt(n,e)}else{if(Jt(n,i))return;Mf.set(i),t.uniformMatrix2fv(this.addr,!1,Mf),Kt(n,i)}}function q_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Kt(n,e)}else{if(Jt(n,i))return;Sf.set(i),t.uniformMatrix3fv(this.addr,!1,Sf),Kt(n,i)}}function Y_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Kt(n,e)}else{if(Jt(n,i))return;xf.set(i),t.uniformMatrix4fv(this.addr,!1,xf),Kt(n,i)}}function Z_(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function J_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2iv(this.addr,e),Kt(n,e)}}function K_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3iv(this.addr,e),Kt(n,e)}}function $_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4iv(this.addr,e),Kt(n,e)}}function j_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Q_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jt(n,e))return;t.uniform2uiv(this.addr,e),Kt(n,e)}}function ev(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jt(n,e))return;t.uniform3uiv(this.addr,e),Kt(n,e)}}function tv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jt(n,e))return;t.uniform4uiv(this.addr,e),Kt(n,e)}}function sc(t){return t.version===0&&(t.compareFunction=kh,t.needsUpdate=!0),t}function nv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=sc(Hf):s=Gf,n.setTexture2D(e||s,r)}function iv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Wf,r)}function rv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=sc(zf):s=Xf,n.setTextureCube(e||s,r)}function sv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Vf,r)}function av(t){switch(t){case 5126:return H_;case 35664:return z_;case 35665:return V_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return $_;case 5125:return j_;case 36294:return Q_;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return sv}}function ov(t,e){t.uniform1fv(this.addr,e)}function lv(t,e){let n=ys(e,this.size,2);t.uniform2fv(this.addr,n)}function cv(t,e){let n=ys(e,this.size,3);t.uniform3fv(this.addr,n)}function hv(t,e){let n=ys(e,this.size,4);t.uniform4fv(this.addr,n)}function uv(t,e){let n=ys(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function dv(t,e){let n=ys(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function fv(t,e){let n=ys(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function pv(t,e){t.uniform1iv(this.addr,e)}function mv(t,e){t.uniform2iv(this.addr,e)}function gv(t,e){t.uniform3iv(this.addr,e)}function yv(t,e){t.uniform4iv(this.addr,e)}function _v(t,e){t.uniform1uiv(this.addr,e)}function vv(t,e){t.uniform2uiv(this.addr,e)}function bv(t,e){t.uniform3uiv(this.addr,e)}function xv(t,e){t.uniform4uiv(this.addr,e)}function Sv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=sc(Hf):a=Gf;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Mv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Wf,s[a])}function Tv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=sc(zf):a=Xf;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function Ev(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);Jt(i,s)||(t.uniform1iv(this.addr,s),Kt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Vf,s[a])}function wv(t){switch(t){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return fv;case 5124:case 35670:return pv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return vv;case 36295:return bv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Ev}}var Jh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=av(n.type)}},Kh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=wv(n.type)}},$h=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Tf(t,e){t.seq.push(e),t.map[e.id]=e}function Av(t,e,n){let i=t.name,r=i.length;for(qh.lastIndex=0;;){let s=qh.exec(i),a=qh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Tf(n,c===void 0?new Jh(o,t,e):new Kh(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new $h(o),Tf(n,u)),n=u}}}var ps=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Av(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function Ef(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Rv=37297,Cv=0;function Pv(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var wf=new at;function Iv(t){vt._getMatrix(wf,vt.workingColorSpace,t);let e=`mat3( ${wf.elements.map(n=>n.toFixed(4))} )`;switch(vt.getTransfer(t)){case qs:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Af(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Pv(t.getShaderSource(e),o)}else return s}function Lv(t,e){let n=Iv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dv={[xh]:"Linear",[Sh]:"Reinhard",[Mh]:"Cineon",[xa]:"ACESFilmic",[Eh]:"AgX",[wh]:"Neutral",[Th]:"Custom"};function Nv(t,e){let n=Dv[e];return n===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ec=new U;function Fv(){vt.getLuminanceCoefficients(ec);let t=ec.x.toFixed(4),e=ec.y.toFixed(4),n=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function Ov(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function kv(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Pa(t){return t!==""}function Rf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(t){return t.replace(Bv,Gv)}function Gv(t,e){let n=pt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jh(n)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(t){return t.replace(Hv,zv)}function zv(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function If(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Vv={[ba]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function Wv(t){return Vv[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xv={[$i]:"ENVMAP_MODE_REFRACTION"};function qv(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Xv[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yv={[bh]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function Zv(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Yv[t.combine]||"ENVMAP_BLENDING_NONE"}function Jv(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Wv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qv(n),u=Zv(n),d=Uv(n),f=Ov(s),p=r.createProgram(),_,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Pa).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Pa).join(`
`),g.length>0&&(g+=`
`)):(_=[If(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),g=[If(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hi?"#define TONE_MAPPING":"",n.toneMapping!==hi?pt.tonemapping_pars_fragment:"",n.toneMapping!==hi?Nv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Lv("linearToOutputTexel",n.outputColorSpace),Fv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Pa).join(`
`)),a=jh(a),a=Rf(a,n),a=Cf(a,n),o=jh(o),o=Rf(o,n),o=Cf(o,n),a=Pf(a),o=Pf(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+a,E=m+g+o,S=Ef(r,r.VERTEX_SHADER,x),A=Ef(r,r.FRAGMENT_SHADER,E);r.attachShader(p,S),r.attachShader(p,A),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(P){if(t.debug.checkShaderErrors){let F=r.getProgramInfoLog(p)||"",H=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(A)||"",G=F.trim(),W=H.trim(),J=D.trim(),X=!0,ne=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(X=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,S,A);else{let q=Af(r,S,"vertex"),re=Af(r,A,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+q+`
`+re)}else G!==""?nt("WebGLProgram: Program Info Log:",G):(W===""||J==="")&&(ne=!1);ne&&(P.diagnostics={runnable:X,programLog:G,vertexShader:{log:W,prefix:_},fragmentShader:{log:J,prefix:g}})}r.deleteShader(S),r.deleteShader(A),y=new ps(r,p),T=kv(r,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(p,Rv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}var Kv=0,Qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new eu(e),n.set(e,i)),i}},eu=class{constructor(e){this.id=Kv++,this.code=e,this.usedTimes=0}};function $v(t){return t===ji||t===Aa||t===Ra}function jv(t,e,n,i,r,s){let a=new ts,o=new Qh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,N,P,F,H){let D=P.fog,G=F.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||W,J),ne=d[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let re=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,pe=re!==void 0?re.length:0,we=0;G.morphAttributes.position!==void 0&&(we=1),G.morphAttributes.normal!==void 0&&(we=2),G.morphAttributes.color!==void 0&&(we=3);let qe,$,Se,De;if(ne){let le=fi[ne];qe=le.vertexShader,$=le.fragmentShader}else{qe=y.vertexShader,$=y.fragmentShader;let le=o.getVertexShaderStage(y),dt=o.getFragmentShaderStage(y);o.update(y,le,dt),Se=le.id,De=dt.id}let ze=t.getRenderTarget(),Te=t.state.buffers.depth.getReversed(),Ve=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,Ye=!!y.map,lt=!!y.matcap,ct=!!X,te=ct&&X.isPMREMTexture===!0,me=!!y.aoMap,de=!!y.lightMap,Ie=!!y.bumpMap&&y.wireframe===!1,be=!!y.normalMap,et=!!y.displacementMap,k=!!y.emissiveMap,oe=!!y.metalnessMap,Ee=!!y.roughnessMap,Be=y.anisotropy>0,I=y.clearcoat>0,xt=y.diffuseRoughness>0,tt=y.dispersion>0,yt=y.retroreflectivity>0,ce=y.iridescence>0,ht=y.sheen>0,Ge=y.transmission>0,$e=Be&&!!y.anisotropyMap,w=I&&!!y.clearcoatMap,b=I&&!!y.clearcoatNormalMap,B=I&&!!y.clearcoatRoughnessMap,ie=xt&&!!y.diffuseRoughnessMap,ee=ce&&!!y.iridescenceMap,fe=ce&&!!y.iridescenceThicknessMap,_e=ht&&!!y.sheenColorMap,Y=ht&&!!y.sheenRoughnessMap,Z=!!y.specularMap,ve=!!y.specularColorMap,Pe=!!y.specularIntensityMap,R=Ge&&!!y.transmissionMap,L=Ge&&!!y.thicknessMap,K=!!y.gradientMap,se=!!y.alphaMap,ge=y.alphaTest>0,ye=!!y.alphaHash,Ne=!!y.extensions,ae=hi;y.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(ae=t.toneMapping);let rt=te?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Fe={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:qe,fragmentShader:$,defines:y.defines,customVertexShaderID:Se,customFragmentShaderID:De,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&F.instanceColor!==null,instancingMorph:Ve&&F.morphTexture!==null,outputColorSpace:ze===null?t.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ye,matcap:lt,envMap:ct,envMapMode:ct&&X.mapping,envMapPMREM:te,envMapMaxLod:te?rt.length-1:null,envMapSize:te?rt[0].width:null,aoMap:me,lightMap:de,bumpMap:Ie,normalMap:be,displacementMap:et,emissiveMap:k,normalMapObjectSpace:be&&y.normalMapType===qd,normalMapTangentSpace:be&&y.normalMapType===Kl,packedNormalMap:be&&y.normalMapType===Kl&&$v(y.normalMap.format),metalnessMap:oe,roughnessMap:Ee,anisotropy:Be,anisotropyMap:$e,clearcoat:I,clearcoatMap:w,clearcoatNormalMap:b,clearcoatRoughnessMap:B,diffuseRoughness:xt,diffuseRoughnessMap:ie,dispersion:tt,retroreflection:yt,iridescence:ce,iridescenceMap:ee,iridescenceThicknessMap:fe,sheen:ht,sheenColorMap:_e,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ve,specularIntensityMap:Pe,transmission:Ge,transmissionMap:R,thicknessMap:L,gradientMap:K,opaque:y.transparent===!1&&y.blending===ds&&y.alphaToCoverage===!1,alphaMap:se,alphaTest:ge,alphaHash:ye,combine:y.combine,mapUv:Ye&&f(y.map.channel),aoMapUv:me&&f(y.aoMap.channel),lightMapUv:de&&f(y.lightMap.channel),bumpMapUv:Ie&&f(y.bumpMap.channel),normalMapUv:be&&f(y.normalMap.channel),displacementMapUv:et&&f(y.displacementMap.channel),emissiveMapUv:k&&f(y.emissiveMap.channel),metalnessMapUv:oe&&f(y.metalnessMap.channel),roughnessMapUv:Ee&&f(y.roughnessMap.channel),anisotropyMapUv:$e&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(y.sheenRoughnessMap.channel),specularMapUv:Z&&f(y.specularMap.channel),specularColorMapUv:ve&&f(y.specularColorMap.channel),specularIntensityMapUv:Pe&&f(y.specularIntensityMap.channel),transmissionMapUv:R&&f(y.transmissionMap.channel),thicknessMapUv:L&&f(y.thicknessMap.channel),alphaMapUv:se&&f(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(be||Be),vertexNormals:!!G.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!G.attributes.uv&&(Ye||se),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||G.attributes.normal===void 0&&be===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:we,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(le=>le.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ye&&y.map.isVideoTexture===!0&&vt.getTransfer(y.map.colorSpace)===Rt,decodeVideoTextureEmissive:k&&y.emissiveMap.isVideoTexture===!0&&vt.getTransfer(y.emissiveMap.colorSpace)===Rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ln,flipSided:y.side===Sn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ne&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&y.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)T.push(N),T.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let T=d[y.type],N;if(T){let P=fi[T];N=df.clone(P.uniforms)}else N=y.uniforms;return N}function E(y,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new Jv(t,T,y,r),c.push(N),h.set(T,N)),N}function S(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:M}}function Qv(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function eb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Lf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Df(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let x=t[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},t[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,f,p,_,g,m,x){x.reversedDepth===!0&&(g=-g);let E=o(d,f,p,_,g,m);p.transmission>0?i.push(E):p.transparent===!0?r.push(E):n.push(E)}function c(d,f,p,_,g,m){let x=o(d,f,p,_,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?r.unshift(x):n.unshift(x)}function h(d,f){n.length>1&&n.sort(d||eb),i.length>1&&i.sort(f||Lf),r.length>1&&r.sort(f||Lf)}function u(){for(let d=e,f=t.length;d<f;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function tb(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Df,t.set(i,[a])):r>=s.length?(a=new Df,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function nb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new U,color:new st};break;case"SpotLight":n={position:new U,direction:new U,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new U,color:new st,distance:0,decay:0};break;case"HemisphereLight":n={direction:new U,skyColor:new st,groundColor:new st};break;case"RectAreaLight":n={color:new st,position:new U,halfWidth:new U,halfHeight:new U};break}return t[e.id]=n,n}}}function ib(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var rb=0;function sb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function ab(t){let e=new nb,n=ib(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new U,s=new Lt,a=new Lt;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,x=0,E=0,S=0,A=0,M=0,y=0,T=0,N=0;c.sort(sb);for(let F=0,H=c.length;F<H;F++){let D=c[F],G=D.color,W=D.intensity,J=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ji?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=X;let pe=q.getViewportCount();for(let we=0;we<pe;we++)i.sunShadowMatrix[_+we]=q.getMatrix(we),i.sunShadowCascade[_+we]=q._cascadeData[we];_+=pe,p++}i.sun[f]=ne,f++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=ne,g++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(G).multiplyScalar(W),ne.distance=J,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,i.spot[x]=ne;let q=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[x]=q.matrix,D.castShadow){let re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,i.spotShadow[x]=re,i.spotShadowMap[x]=X,y++}x++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(G).multiplyScalar(W),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=ne,E++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let q=D.shadow,re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,re.shadowCameraNear=q.camera.near,re.shadowCameraFar=q.camera.far,i.pointShadow[m]=re,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=ne,m++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(W),ne.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[S]=ne,S++}}E>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==E||P.hemiLength!==S||P.numSunShadows!==p||P.numDirectionalShadows!==A||P.numPointShadows!==M||P.numSpotShadows!==y||P.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=x,P.rectAreaLength=E,P.hemiLength=S,P.numSunShadows=p,P.numDirectionalShadows=A,P.numPointShadows=M,P.numSpotShadows=y,P.numSpotMaps=T,i.version=rb++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(S.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Nf(t){let e=new ab(t),n=[],i=[],r=[];function s(u){h.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ob(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Nf(t),e.set(r,[o])):s>=a.length?(o=new Nf(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cb=`uniform sampler2D shadow_pass;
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
}`,hb=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],ub=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ff=new Lt,Ca=new U,Yh=new U;function db(t,e,n){let i=new zi,r=new ue,s=new ue,a=new Ut,o=new el,l=new tl,c={},h=n.maxTextureSize,u={[Ki]:Sn,[Sn]:Ki,[Ln]:Ln},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:lb,fragmentShader:cb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Mn;p.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let m=this.type;this.render=function(M,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Md&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let N=t.getRenderTarget(),P=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),H=t.state;H.setBlending(gr),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let D=m!==this.type;D&&y.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=M.length;G<W;G++){let J=M[G],X=J.shadow;if(X===void 0){nt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ne=X.getFrameExtents();r.multiply(ne),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ne.x),r.x=s.x*ne.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ne.y),r.y=s.y*ne.y,X.mapSize.y=s.y));let q=t.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===us){if(J.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Cn(r.x,r.y,{format:ji,type:Qn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new wi(r.x,r.y,Hn),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=ai,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=zt,X.map.depthTexture.magFilter=zt}else J.isPointLight?(X.map=new Ia(r.x),X.map.depthTexture=new na(r.x,jn)):(X.map=new Cn(r.x,r.y),X.map.depthTexture=new wi(r.x,r.y,jn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=ai,this.type===ba?(X.map.depthTexture.compareFunction=q?Oh:Uh,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=zt,X.map.depthTexture.magFilter=zt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let re=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,T);let pe=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let we=0;we<re;we++){let qe=X.getCamera(we);if(J.isPointLight){let $=X.camera,Se=X.matrix,De=J.distance||$.far;De!==$.far&&($.far=De,$.updateProjectionMatrix()),Ca.setFromMatrixPosition(J.matrixWorld),$.position.copy(Ca),Yh.copy($.position),Yh.add(hb[we]),$.up.copy(ub[we]),$.lookAt(Yh),$.updateMatrixWorld(),Se.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Ff.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ff,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)t.setRenderTarget(X.map,we),t.clear();else{we===0&&(t.setRenderTarget(X.map),t.clear());let $=X.getViewport(we);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),H.viewport(a)}i=X.getFrustum(we),S(y,T,qe,J,pe,this.type)}X.isPointLightShadow!==!0&&this.type===us&&x(X,T),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(N,P,F)};function x(M,y){let T=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Cn(r.x,r.y,{format:ji,type:Qn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(y,null,T,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(y,null,T,f,_,null)}function E(M,y,T,N){let P=null,F=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(F!==void 0)P=F;else if(P=T.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let H=P.uuid,D=y.uuid,G=c[H];G===void 0&&(G={},c[H]=G);let W=G[D];W===void 0&&(W=P.clone(),G[D]=W,y.addEventListener("dispose",A)),P=W}if(P.visible=y.visible,P.wireframe=y.wireframe,N===us?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:u[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let H=t.properties.get(P);H.light=T}return P}function S(M,y,T,N,P,F){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&F===us)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let G=e.update(M),W=M.material;if(Array.isArray(W)){let J=G.groups;for(let X=0,ne=J.length;X<ne;X++){let q=J[X],re=W[q.materialIndex];if(re&&re.visible){let pe=E(M,re,N,F);M.onBeforeShadow(t,M,y,T,G,pe,q),t.renderBufferDirect(T,null,G,pe,M,q),M.onAfterShadow(t,M,y,T,G,pe,q)}}}else if(W.visible){let J=E(M,W,N,F);M.onBeforeShadow(t,M,y,T,G,J,null),t.renderBufferDirect(T,null,G,J,M,null),M.onAfterShadow(t,M,y,T,G,J,null)}}let D=M.children;for(let G=0,W=D.length;G<W;G++)S(D[G],y,T,N,P,F)}function A(M){M.target.removeEventListener("dispose",A);for(let T in c){let N=c[T],P=M.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function fb(t,e){function n(){let R=!1,L=new Ut,K=null,se=new Ut(0,0,0,0);return{setMask:function(ge){K!==ge&&!R&&(t.colorMask(ge,ge,ge,ge),K=ge)},setLocked:function(ge){R=ge},setClear:function(ge,ye,Ne,ae,rt){rt===!0&&(ge*=ae,ye*=ae,Ne*=ae),L.set(ge,ye,Ne,ae),se.equals(L)===!1&&(t.clearColor(ge,ye,Ne,ae),se.copy(L))},reset:function(){R=!1,K=null,se.set(-1,0,0,0)}}}function i(){let R=!1,L=!1,K=null,se=null,ge=null;return{setReversed:function(ye){if(L!==ye){let Ne=e.get("EXT_clip_control");ye?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),L=ye;let ae=ge;ge=null,this.setClear(ae)}},getReversed:function(){return L},setTest:function(ye){ye?Te(t.DEPTH_TEST):Ve(t.DEPTH_TEST)},setMask:function(ye){K!==ye&&!R&&(t.depthMask(ye),K=ye)},setFunc:function(ye){if(L&&(ye=nf[ye]),se!==ye){switch(ye){case Po:t.depthFunc(t.NEVER);break;case Io:t.depthFunc(t.ALWAYS);break;case Lo:t.depthFunc(t.LESS);break;case Kr:t.depthFunc(t.LEQUAL);break;case Do:t.depthFunc(t.EQUAL);break;case No:t.depthFunc(t.GEQUAL);break;case Fo:t.depthFunc(t.GREATER);break;case Uo:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}se=ye}},setLocked:function(ye){R=ye},setClear:function(ye){ge!==ye&&(ge=ye,L&&(ye=1-ye),t.clearDepth(ye))},reset:function(){R=!1,K=null,se=null,ge=null,L=!1}}}function r(){let R=!1,L=null,K=null,se=null,ge=null,ye=null,Ne=null,ae=null,rt=null;return{setTest:function(Fe){R||(Fe?Te(t.STENCIL_TEST):Ve(t.STENCIL_TEST))},setMask:function(Fe){L!==Fe&&!R&&(t.stencilMask(Fe),L=Fe)},setFunc:function(Fe,le,dt){(K!==Fe||se!==le||ge!==dt)&&(t.stencilFunc(Fe,le,dt),K=Fe,se=le,ge=dt)},setOp:function(Fe,le,dt){(ye!==Fe||Ne!==le||ae!==dt)&&(t.stencilOp(Fe,le,dt),ye=Fe,Ne=le,ae=dt)},setLocked:function(Fe){R=Fe},setClear:function(Fe){rt!==Fe&&(t.clearStencil(Fe),rt=Fe)},reset:function(){R=!1,L=null,K=null,se=null,ge=null,ye=null,Ne=null,ae=null,rt=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,E=null,S=null,A=null,M=null,y=null,T=new st(0,0,0),N=0,P=!1,F=null,H=null,D=null,G=null,W=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ne>=2);let re=null,pe={},we=t.getParameter(t.SCISSOR_BOX),qe=t.getParameter(t.VIEWPORT),$=new Ut().fromArray(we),Se=new Ut().fromArray(qe);function De(R,L,K,se){let ge=new Uint8Array(4),ye=t.createTexture();t.bindTexture(R,ye),t.texParameteri(R,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(R,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ne=0;Ne<K;Ne++)R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY?t.texImage3D(L,0,t.RGBA,1,1,se,0,t.RGBA,t.UNSIGNED_BYTE,ge):t.texImage2D(L+Ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ge);return ye}let ze={};ze[t.TEXTURE_2D]=De(t.TEXTURE_2D,t.TEXTURE_2D,1),ze[t.TEXTURE_CUBE_MAP]=De(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[t.TEXTURE_2D_ARRAY]=De(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ze[t.TEXTURE_3D]=De(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(t.DEPTH_TEST),a.setFunc(Kr),be(!1),et(mh),Te(t.CULL_FACE),de(gr);function Te(R){h[R]!==!0&&(t.enable(R),h[R]=!0)}function Ve(R){h[R]!==!1&&(t.disable(R),h[R]=!1)}function Pt(R,L){return R===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===L&&d[t.READ_FRAMEBUFFER]===L?!1:(t.bindFramebuffer(t.FRAMEBUFFER,L),d[t.DRAW_FRAMEBUFFER]=L,d[t.READ_FRAMEBUFFER]=L,!0):d[R]===L?!1:(t.bindFramebuffer(R,L),d[R]=L,!0)}function Ye(R){return R===t.FRAMEBUFFER&&(R=t.DRAW_FRAMEBUFFER),d[R]||null}function lt(R,L){let K=p,se=!1;if(R){K=f.get(L),K===void 0&&(K=[],f.set(L,K));let ge=R.textures;if(K.length!==ge.length||K[0]!==t.COLOR_ATTACHMENT0){for(let ye=0,Ne=ge.length;ye<Ne;ye++)K[ye]=t.COLOR_ATTACHMENT0+ye;K.length=ge.length,se=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,se=!0);se&&t.drawBuffers(K)}function ct(R){return _!==R?(t.useProgram(R),_=R,!0):!1}let te={[_r]:t.FUNC_ADD,[Ed]:t.FUNC_SUBTRACT,[wd]:t.FUNC_REVERSE_SUBTRACT};te[Ad]=t.MIN,te[Rd]=t.MAX;let me={[Cd]:t.ZERO,[Pd]:t.ONE,[Id]:t.SRC_COLOR,[_h]:t.SRC_ALPHA,[Od]:t.SRC_ALPHA_SATURATE,[Fd]:t.DST_COLOR,[Dd]:t.DST_ALPHA,[Ld]:t.ONE_MINUS_SRC_COLOR,[vh]:t.ONE_MINUS_SRC_ALPHA,[Ud]:t.ONE_MINUS_DST_COLOR,[Nd]:t.ONE_MINUS_DST_ALPHA,[kd]:t.CONSTANT_COLOR,[Bd]:t.ONE_MINUS_CONSTANT_COLOR,[Gd]:t.CONSTANT_ALPHA,[Hd]:t.ONE_MINUS_CONSTANT_ALPHA};function de(R,L,K,se,ge,ye,Ne,ae,rt,Fe){if(R===gr){g===!0&&(Ve(t.BLEND),g=!1);return}if(g===!1&&(Te(t.BLEND),g=!0),R!==Td){if(R!==m||Fe!==P){if((x!==_r||A!==_r)&&(t.blendEquation(t.FUNC_ADD),x=_r,A=_r),Fe)switch(R){case ds:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yr:t.blendFunc(t.ONE,t.ONE);break;case gh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case yh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Qe("WebGLState: Invalid blending: ",R);break}else switch(R){case ds:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case gh:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",R);break}E=null,S=null,M=null,y=null,T.set(0,0,0),N=0,m=R,P=Fe}return}ge=ge||L,ye=ye||K,Ne=Ne||se,(L!==x||ge!==A)&&(t.blendEquationSeparate(te[L],te[ge]),x=L,A=ge),(K!==E||se!==S||ye!==M||Ne!==y)&&(t.blendFuncSeparate(me[K],me[se],me[ye],me[Ne]),E=K,S=se,M=ye,y=Ne),(ae.equals(T)===!1||rt!==N)&&(t.blendColor(ae.r,ae.g,ae.b,rt),T.copy(ae),N=rt),m=R,P=!1}function Ie(R,L){R.side===Ln?Ve(t.CULL_FACE):Te(t.CULL_FACE);let K=R.side===Sn;L&&(K=!K),be(K),R.blending===ds&&R.transparent===!1?de(gr):de(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),s.setMask(R.colorWrite);let se=R.stencilWrite;o.setTest(se),se&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),oe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Te(t.SAMPLE_ALPHA_TO_COVERAGE):Ve(t.SAMPLE_ALPHA_TO_COVERAGE)}function be(R){F!==R&&(R?t.frontFace(t.CW):t.frontFace(t.CCW),F=R)}function et(R){R!==xd?(Te(t.CULL_FACE),R!==H&&(R===mh?t.cullFace(t.BACK):R===Sd?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ve(t.CULL_FACE),H=R}function k(R){R!==D&&(X&&t.lineWidth(R),D=R)}function oe(R,L,K){R?(Te(t.POLYGON_OFFSET_FILL),(G!==L||W!==K)&&(G=L,W=K,a.getReversed()&&(L=-L,K=-K),t.polygonOffset(L,K))):Ve(t.POLYGON_OFFSET_FILL)}function Ee(R){R?Te(t.SCISSOR_TEST):Ve(t.SCISSOR_TEST)}function Be(R){R===void 0&&(R=t.TEXTURE0+J-1),re!==R&&(t.activeTexture(R),re=R)}function I(R,L,K){K===void 0&&(re===null?K=t.TEXTURE0+J-1:K=re);let se=pe[K];se===void 0&&(se={type:void 0,texture:void 0},pe[K]=se),(se.type!==R||se.texture!==L)&&(re!==K&&(t.activeTexture(K),re=K),t.bindTexture(R,L||ze[R]),se.type=R,se.texture=L)}function xt(){let R=pe[re];R!==void 0&&R.type!==void 0&&(t.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function tt(){try{t.compressedTexImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function yt(){try{t.compressedTexImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ce(){try{t.texSubImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ht(){try{t.texSubImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function Ge(){try{t.compressedTexSubImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function $e(){try{t.compressedTexSubImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function w(){try{t.texStorage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function b(){try{t.texStorage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function B(){try{t.texImage2D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ie(){try{t.texImage3D(...arguments)}catch(R){Qe("WebGLState:",R)}}function ee(R){return u[R]!==void 0?u[R]:t.getParameter(R)}function fe(R,L){u[R]!==L&&(t.pixelStorei(R,L),u[R]=L)}function _e(R){$.equals(R)===!1&&(t.scissor(R.x,R.y,R.z,R.w),$.copy(R))}function Y(R){Se.equals(R)===!1&&(t.viewport(R.x,R.y,R.z,R.w),Se.copy(R))}function Z(R,L){let K=c.get(L);K===void 0&&(K=new WeakMap,c.set(L,K));let se=K.get(R);se===void 0&&(se=t.getUniformBlockIndex(L,R.name),t.uniformBlockBinding(L,se,se),K.set(R,se))}function ve(R,L,K){let ge=c.get(L).get(R);l[ge]!==K&&(t.bindBufferBase(t.UNIFORM_BUFFER,ge,K),l[ge]=K)}function Pe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,pe={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,E=null,S=null,A=null,M=null,y=null,T=new st(0,0,0),N=0,P=!1,F=null,H=null,D=null,G=null,W=null,$.set(0,0,t.canvas.width,t.canvas.height),Se.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Te,disable:Ve,bindFramebuffer:Pt,getBoundFramebuffer:Ye,drawBuffers:lt,useProgram:ct,setBlending:de,setMaterial:Ie,setFlipSided:be,setCullFace:et,setLineWidth:k,setPolygonOffset:oe,setScissorTest:Ee,activeTexture:Be,bindTexture:I,unbindTexture:xt,compressedTexImage2D:tt,compressedTexImage3D:yt,texImage2D:B,texImage3D:ie,pixelStorei:fe,getParameter:ee,updateUBOMapping:Z,uniformBlockBinding:ve,texStorage2D:w,texStorage3D:b,texSubImage2D:ce,texSubImage3D:ht,compressedTexSubImage2D:Ge,compressedTexSubImage3D:$e,scissor:_e,viewport:Y,reset:Pe}}function pb(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,b){return g?new OffscreenCanvas(w,b):jr("canvas")}function x(w,b,B){let ie=1,ee=$e(w);if((ee.width>B||ee.height>B)&&(ie=B/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(ie*ee.width),_e=Math.floor(ie*ee.height);d===void 0&&(d=m(fe,_e));let Y=b?m(fe,_e):d;return Y.width=fe,Y.height=_e,Y.getContext("2d").drawImage(w,0,0,fe,_e),nt("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+fe+"x"+_e+")."),Y}else return"data"in w&&nt("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),w;return w}function E(w){return w.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){t.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(w,b,B,ie,ee,fe=!1){if(w!==null){if(t[w]!==void 0)return t[w];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let _e;ie&&(_e=e.get("EXT_texture_norm16"),_e||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===t.RED&&(B===t.FLOAT&&(Y=t.R32F),B===t.HALF_FLOAT&&(Y=t.R16F),B===t.UNSIGNED_BYTE&&(Y=t.R8),B===t.UNSIGNED_SHORT&&_e&&(Y=_e.R16_EXT),B===t.SHORT&&_e&&(Y=_e.R16_SNORM_EXT)),b===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.R8UI),B===t.UNSIGNED_SHORT&&(Y=t.R16UI),B===t.UNSIGNED_INT&&(Y=t.R32UI),B===t.BYTE&&(Y=t.R8I),B===t.SHORT&&(Y=t.R16I),B===t.INT&&(Y=t.R32I)),b===t.RG&&(B===t.FLOAT&&(Y=t.RG32F),B===t.HALF_FLOAT&&(Y=t.RG16F),B===t.UNSIGNED_BYTE&&(Y=t.RG8),B===t.UNSIGNED_SHORT&&_e&&(Y=_e.RG16_EXT),B===t.SHORT&&_e&&(Y=_e.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.RG8UI),B===t.UNSIGNED_SHORT&&(Y=t.RG16UI),B===t.UNSIGNED_INT&&(Y=t.RG32UI),B===t.BYTE&&(Y=t.RG8I),B===t.SHORT&&(Y=t.RG16I),B===t.INT&&(Y=t.RG32I)),b===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),B===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),B===t.UNSIGNED_INT&&(Y=t.RGB32UI),B===t.BYTE&&(Y=t.RGB8I),B===t.SHORT&&(Y=t.RGB16I),B===t.INT&&(Y=t.RGB32I)),b===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),B===t.UNSIGNED_INT&&(Y=t.RGBA32UI),B===t.BYTE&&(Y=t.RGBA8I),B===t.SHORT&&(Y=t.RGBA16I),B===t.INT&&(Y=t.RGBA32I)),b===t.RGB&&(B===t.UNSIGNED_SHORT&&_e&&(Y=_e.RGB16_EXT),B===t.SHORT&&_e&&(Y=_e.RGB16_SNORM_EXT),B===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),b===t.RGBA){let Z=fe?qs:vt.getTransfer(ee);B===t.FLOAT&&(Y=t.RGBA32F),B===t.HALF_FLOAT&&(Y=t.RGBA16F),B===t.UNSIGNED_BYTE&&(Y=Z===Rt?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT&&_e&&(Y=_e.RGBA16_EXT),B===t.SHORT&&_e&&(Y=_e.RGBA16_SNORM_EXT),B===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(w,b){let B;return w?b===null||b===jn||b===xr?B=t.DEPTH24_STENCIL8:b===Hn?B=t.DEPTH32F_STENCIL8:b===fs&&(B=t.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===jn||b===xr?B=t.DEPTH_COMPONENT24:b===Hn?B=t.DEPTH_COMPONENT32F:b===fs&&(B=t.DEPTH_COMPONENT16),B}function T(w,b){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==zt&&w.minFilter!==nn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function N(w){let b=new WeakRef(w);i.get(w).__ref=b,p.add(b),_.register(w,b,b)}function P(w){let b=i.get(w).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function F(w){D(w.target)}function H(w){G(w.target)}function D(w){w.removeEventListener("dispose",F),P(w),J(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function G(w){w.removeEventListener("dispose",H),P(w),ne(w)}function W(){for(let w of p){let b=w.deref();b!==void 0&&(b.isRenderTarget===!0?G(b):D(b))}p.clear(),u.clear()}function J(w){let b=i.get(w);if(b.__webglInit===void 0)return;let B=w.source,ie=f.get(B);if(ie){let ee=ie[b.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(w),Object.keys(ie).length===0&&f.delete(B)}i.remove(w)}function X(w){let b=i.get(w);t.deleteTexture(b.__webglTexture);let B=w.source,ie=f.get(B);delete ie[b.__cacheKey],a.memory.textures--}function ne(w){let b=i.get(w);b.__depthDisposeCallback&&b.__depthDisposeCallback();let B=w.depthTexture;if(B&&B.renderTarget===w&&D(B),w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(b.__webglFramebuffer[ee]))for(let fe=0;fe<b.__webglFramebuffer[ee].length;fe++)t.deleteFramebuffer(b.__webglFramebuffer[ee][fe]);else t.deleteFramebuffer(b.__webglFramebuffer[ee]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ee])}else{if(Array.isArray(b.__webglFramebuffer))for(let ee=0;ee<b.__webglFramebuffer.length;ee++)t.deleteFramebuffer(b.__webglFramebuffer[ee]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ee=0;ee<b.__webglColorRenderbuffer.length;ee++)b.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ee]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ie=w.textures;for(let ee=0,fe=ie.length;ee<fe;ee++){let _e=i.get(ie[ee]);_e.__webglTexture&&(t.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(w)}let q=0;function re(){q=0}function pe(){return q}function we(w){q=w}function qe(){let w=q;return w>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,w}function $(w){let b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.mipmapsAutoUpdate),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function Se(w,b){let B=i.get(w);if(w.isVideoTexture&&ht(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&B.__version!==w.version){let ie=w.image;if(ie===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{de(B,w,b);return}}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+b)}function De(w,b){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){de(B,w,b);return}else w.isExternalTexture&&(B.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+b)}function ze(w,b){let B=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&B.__version!==w.version){de(B,w,b);return}n.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+b)}function Te(w,b){let B=i.get(w);if(w.version>0&&B.__version!==w.version){Ie(B,w,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+b)}let Ve={[Oo]:t.REPEAT,[si]:t.CLAMP_TO_EDGE,[ko]:t.MIRRORED_REPEAT},Pt={[zt]:t.NEAREST,[fl]:t.NEAREST_MIPMAP_NEAREST,[Rh]:t.NEAREST_MIPMAP_LINEAR,[nn]:t.LINEAR,[Wd]:t.LINEAR_MIPMAP_NEAREST,[br]:t.LINEAR_MIPMAP_LINEAR},Ye={[Zd]:t.NEVER,[kh]:t.ALWAYS,[Jd]:t.LESS,[Uh]:t.LEQUAL,[Kd]:t.EQUAL,[Oh]:t.GEQUAL,[$d]:t.GREATER,[jd]:t.NOTEQUAL};function lt(w,b){let B=b.magFilter,ie=b.minFilter;if(b.type===Hn&&b.format!==ai&&b.format!==ui&&e.has("OES_texture_float_linear")===!1&&((B!==zt||ie!==zt&&ie!==fl)&&kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=zt,ie=ie!==zt&&ie!==nn&&b.mipmaps.length>0?fl:zt),t.texParameteri(w,t.TEXTURE_WRAP_S,Ve[b.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Ve[b.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,Ve[b.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,Pt[B]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,Pt[ie]),b.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,Ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zt||b.minFilter!==Rh&&b.minFilter!==br||b.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ct(w,b){let B=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",F),N(b));let ie=b.source,ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));let fe=$(b);if(fe!==w.__cacheKey){ee[fe]===void 0&&(ee[fe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,B=!0),ee[fe].usedTimes++;let _e=ee[w.__cacheKey];_e!==void 0&&(ee[w.__cacheKey].usedTimes--,_e.usedTimes===0&&X(b)),w.__cacheKey=fe,w.__webglTexture=ee[fe].texture}return B}function te(w,b,B){return Math.floor(Math.floor(w/B)/b)}function me(w,b,B,ie){let fe=w.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,B,ie,b.data);else{fe.sort((Pe,R)=>Pe.start-R.start);let _e=0;for(let Pe=1;Pe<fe.length;Pe++){let R=fe[_e],L=fe[Pe],K=R.start+R.count,se=te(L.start,b.width,4),ge=te(R.start,b.width,4);L.start<=K+1&&se===ge&&te(L.start+L.count-1,b.width,4)===se?R.count=Math.max(R.count,L.start+L.count-R.start):(++_e,fe[_e]=L)}fe.length=_e+1;let Y=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),ve=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let Pe=0,R=fe.length;Pe<R;Pe++){let L=fe[Pe],K=Math.floor(L.start/4),se=Math.ceil(L.count/4),ge=K%b.width,ye=Math.floor(K/b.width),Ne=se,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ge),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye),n.texSubImage2D(t.TEXTURE_2D,0,ge,ye,Ne,ae,B,ie,b.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve)}}function de(w,b,B){let ie=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ie=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ie=t.TEXTURE_3D);let ee=ct(w,b),fe=b.source;n.bindTexture(ie,w.__webglTexture,t.TEXTURE0+B);let _e=i.get(fe);if(fe.version!==_e.__version||ee===!0){if(n.activeTexture(t.TEXTURE0+B),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ae=vt.getPrimaries(vt.workingColorSpace),rt=b.colorSpace===Ci?null:vt.getPrimaries(b.colorSpace),Fe=b.colorSpace===Ci||ae===rt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let Z=x(b.image,!1,r.maxTextureSize);Z=Ge(b,Z);let ve=s.convert(b.format,b.colorSpace),Pe=s.convert(b.type),R=M(b.internalFormat,ve,Pe,b.normalized,b.colorSpace,b.isVideoTexture);lt(ie,b);let L,K=b.mipmaps,se=b.isVideoTexture!==!0,ge=_e.__version===void 0||ee===!0,ye=fe.dataReady,Ne=T(b,Z);if(b.isDepthTexture)R=y(b.format===ui,b.type),ge&&(se?n.texStorage2D(t.TEXTURE_2D,1,R,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,R,Z.width,Z.height,0,ve,Pe,null));else if(b.isDataTexture)if(K.length>0){se&&ge&&n.texStorage2D(t.TEXTURE_2D,Ne,R,K[0].width,K[0].height);for(let ae=0,rt=K.length;ae<rt;ae++)L=K[ae],se?ye&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,L.width,L.height,ve,Pe,L.data):n.texImage2D(t.TEXTURE_2D,ae,R,L.width,L.height,0,ve,Pe,L.data);b.generateMipmaps=!1}else se?(ge&&n.texStorage2D(t.TEXTURE_2D,Ne,R,Z.width,Z.height),ye&&me(b,Z,ve,Pe)):n.texImage2D(t.TEXTURE_2D,0,R,Z.width,Z.height,0,ve,Pe,Z.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){se&&ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ne,R,K[0].width,K[0].height,Z.depth);for(let ae=0,rt=K.length;ae<rt;ae++)if(L=K[ae],b.format!==ei)if(ve!==null)if(se){if(ye)if(b.layerUpdates.size>0){let Fe=Xh(L.width,L.height,b.format,b.type);for(let le of b.layerUpdates){let dt=L.data.subarray(le*Fe/L.data.BYTES_PER_ELEMENT,(le+1)*Fe/L.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,le,L.width,L.height,1,ve,dt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,L.width,L.height,Z.depth,ve,L.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,R,L.width,L.height,Z.depth,0,L.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ye&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,L.width,L.height,Z.depth,ve,Pe,L.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,R,L.width,L.height,Z.depth,0,ve,Pe,L.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{se&&ge&&n.texStorage2D(t.TEXTURE_2D,Ne,R,K[0].width,K[0].height);for(let ae=0,rt=K.length;ae<rt;ae++)L=K[ae],b.format!==ei?ve!==null?se?ye&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,L.width,L.height,ve,L.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,R,L.width,L.height,0,L.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ye&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,L.width,L.height,ve,Pe,L.data):n.texImage2D(t.TEXTURE_2D,ae,R,L.width,L.height,0,ve,Pe,L.data)}else if(b.isDataArrayTexture)if(se){if(ge&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ne,R,Z.width,Z.height,Z.depth),ye)if(b.layerUpdates.size>0){let ae=Xh(Z.width,Z.height,b.format,b.type);for(let rt of b.layerUpdates){let Fe=Z.data.subarray(rt*ae/Z.data.BYTES_PER_ELEMENT,(rt+1)*ae/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,rt,Z.width,Z.height,1,ve,Pe,Fe)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ve,Pe,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,R,Z.width,Z.height,Z.depth,0,ve,Pe,Z.data);else if(b.isData3DTexture)se?(ge&&n.texStorage3D(t.TEXTURE_3D,Ne,R,Z.width,Z.height,Z.depth),ye&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ve,Pe,Z.data)):n.texImage3D(t.TEXTURE_3D,0,R,Z.width,Z.height,Z.depth,0,ve,Pe,Z.data);else if(b.isFramebufferTexture){if(ge)if(se)n.texStorage2D(t.TEXTURE_2D,Ne,R,Z.width,Z.height);else{let ae=Z.width,rt=Z.height;for(let Fe=0;Fe<Ne;Fe++)n.texImage2D(t.TEXTURE_2D,Fe,R,ae,rt,0,ve,Pe,null),ae>>=1,rt>>=1}}else if(b.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ae=t.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ae){ae.appendChild(Z),u.add(b),ae.onpaint=dt=>{let Gt=dt.changedElements;for(let En of u)Gt.includes(En.image)&&(En.needsUpdate=!0)},ae.requestPaint();return}let rt;try{rt=ae.getElementImageDefaultSize(Z)}catch(dt){if(dt.name!=="InvalidStateError")throw dt;ae.requestPaint();return}let Fe=Math.ceil(rt.width),le=Math.ceil(rt.height);if(Fe===0||le===0)return;(ge||w.__width!==Fe||w.__height!==le)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Fe,le,0,t.RGBA,t.UNSIGNED_BYTE,null),w.__width=Fe,w.__height=le),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Z,{width:Fe,height:le}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(K.length>0){if(se&&ge){let ae=$e(K[0]);n.texStorage2D(t.TEXTURE_2D,Ne,R,ae.width,ae.height)}for(let ae=0,rt=K.length;ae<rt;ae++)L=K[ae],se?ye&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,ve,Pe,L):n.texImage2D(t.TEXTURE_2D,ae,R,ve,Pe,L);b.generateMipmaps=!1}else if(se){if(ge){let ae=$e(Z);n.texStorage2D(t.TEXTURE_2D,Ne,R,ae.width,ae.height)}ye&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Pe,Z)}else n.texImage2D(t.TEXTURE_2D,0,R,ve,Pe,Z);E(b)&&b.mipmapsAutoUpdate===!0&&S(ie),_e.__version=fe.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function Ie(w,b,B){if(b.image.length!==6)return;let ie=ct(w,b),ee=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+B);let fe=i.get(ee);if(ee.version!==fe.__version||ie===!0){n.activeTexture(t.TEXTURE0+B);let _e=vt.getPrimaries(vt.workingColorSpace),Y=b.colorSpace===Ci?null:vt.getPrimaries(b.colorSpace),Z=b.colorSpace===Ci||_e===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Pe=b.image[0]&&b.image[0].isDataTexture,R=[];for(let le=0;le<6;le++)!ve&&!Pe?R[le]=x(b.image[le],!0,r.maxCubemapSize):R[le]=Pe?b.image[le].image:b.image[le],R[le]=Ge(b,R[le]);let L=R[0],K=s.convert(b.format,b.colorSpace),se=s.convert(b.type),ge=M(b.internalFormat,K,se,b.normalized,b.colorSpace),ye=b.isVideoTexture!==!0,Ne=fe.__version===void 0||ie===!0,ae=ee.dataReady,rt=T(b,L);lt(t.TEXTURE_CUBE_MAP,b);let Fe;if(b.isDepthTexture){if(ge=y(b.format===ui,b.type),Ne)if(ye)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ge,L.width,L.height);else for(let le=0;le<6;le++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ge,L.width,L.height,0,K,se,null)}else if(ve){ye&&Ne&&n.texStorage2D(t.TEXTURE_CUBE_MAP,rt,ge,L.width,L.height);for(let le=0;le<6;le++){Fe=R[le].mipmaps;for(let dt=0;dt<Fe.length;dt++){let Gt=Fe[dt];b.format!==ei?K!==null?ye?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt,0,0,Gt.width,Gt.height,K,Gt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt,ge,Gt.width,Gt.height,0,Gt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt,0,0,Gt.width,Gt.height,K,se,Gt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt,ge,Gt.width,Gt.height,0,K,se,Gt.data)}}}else{if(Fe=b.mipmaps,ye&&Ne){Fe.length>0&&rt++;let le=$e(R[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,rt,ge,le.width,le.height)}for(let le=0;le<6;le++)if(Pe){ye?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,R[le].width,R[le].height,K,se,R[le].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ge,R[le].width,R[le].height,0,K,se,R[le].data);for(let dt=0;dt<Fe.length;dt++){let En=Fe[dt].image[le].image;ye?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt+1,0,0,En.width,En.height,K,se,En.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt+1,ge,En.width,En.height,0,K,se,En.data)}}else{ye?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,K,se,R[le]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ge,K,se,R[le]);for(let dt=0;dt<Fe.length;dt++){let Gt=Fe[dt];ye?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt+1,0,0,K,se,Gt.image[le]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+le,dt+1,ge,K,se,Gt.image[le])}}}E(b)&&b.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),fe.__version=ee.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function be(w,b,B,ie,ee,fe){let _e=s.convert(B.format,B.colorSpace),Y=s.convert(B.type),Z=M(B.internalFormat,_e,Y,B.normalized,B.colorSpace),ve=i.get(b),Pe=i.get(B);if(Pe.__renderTarget=b,!ve.__hasExternalTextures){let R=Math.max(1,b.width>>fe),L=Math.max(1,b.height>>fe);ee===t.TEXTURE_3D||ee===t.TEXTURE_2D_ARRAY?n.texImage3D(ee,fe,Z,R,L,b.depth,0,_e,Y,null):n.texImage2D(ee,fe,Z,R,L,0,_e,Y,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),ce(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ie,ee,Pe.__webglTexture,0,yt(b)):(ee===t.TEXTURE_2D||ee>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ie,ee,Pe.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function et(w,b,B){if(t.bindRenderbuffer(t.RENDERBUFFER,w),b.depthBuffer){let ie=b.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,fe=y(b.stencilBuffer,ee),_e=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ce(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(b),fe,b.width,b.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(b),fe,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,fe,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,_e,t.RENDERBUFFER,w)}else{let ie=b.textures;for(let ee=0;ee<ie.length;ee++){let fe=ie[ee],_e=s.convert(fe.format,fe.colorSpace),Y=s.convert(fe.type),Z=M(fe.internalFormat,_e,Y,fe.normalized,fe.colorSpace);ce(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,yt(b),Z,b.width,b.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,yt(b),Z,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,Z,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function k(w,b,B){let ie=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(b.depthTexture);ee.__renderTarget=b;let fe=ie?b.depthTexture.image[0]:b.depthTexture.image;(!ee.__webglTexture||fe.width!==b.width||fe.height!==b.height)&&(fe.width=b.width,fe.height=b.height,b.depthTexture.needsUpdate=!0),ie?Te(b.depthTexture,0):Se(b.depthTexture,0);let _e=ee.__webglTexture,Y=yt(b),Z=ie?t.TEXTURE_CUBE_MAP_POSITIVE_X+B:t.TEXTURE_2D,ve=b.depthTexture.format===ui?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===ai)ce(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,Z,_e,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,ve,Z,_e,0);else if(b.depthTexture.format===ui)ce(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,Z,_e,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,ve,Z,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(w){let b=i.get(w),B=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){let ie=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ie){let ee=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),b.__depthDisposeCallback=ee}b.__boundDepthTexture=ie}if(w.depthTexture&&!b.__autoAllocateDepthBuffer)if(B)for(let ie=0;ie<6;ie++)k(b.__webglFramebuffer[ie],w,ie);else w.texture.mipmaps.length>0?k(b.__webglFramebuffer[0],w,0):k(b.__webglFramebuffer,w,0);else if(B){b.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[ie]),b.__webglDepthbuffer[ie]===void 0)b.__webglDepthbuffer[ie]=t.createRenderbuffer(),et(b.__webglDepthbuffer[ie],w,!1);else{let ee=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer[ie];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),et(b.__webglDepthbuffer,w,!1);else{let ee=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,ee,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ee(w,b,B){let ie=i.get(w);b!==void 0&&be(ie.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&oe(w)}function Be(w){let b=w.texture,B=i.get(w),ie=i.get(b);w.addEventListener("dispose",H),N(w);let ee=w.textures,fe=w.isWebGLCubeRenderTarget===!0,_e=ee.length>1;if(_e||(ie.__webglTexture===void 0&&(ie.__webglTexture=t.createTexture()),ie.__version=b.version,a.memory.textures++),fe){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let Z=0;Z<b.mipmaps.length;Z++)B.__webglFramebuffer[Y][Z]=t.createFramebuffer()}else B.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(b.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)B.__webglFramebuffer[Y]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(_e)for(let Y=0,Z=ee.length;Y<Z;Y++){let ve=i.get(ee[Y]);ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&ce(w)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<ee.length;Y++){let Z=ee[Y];B.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let ve=s.convert(Z.format,Z.colorSpace),Pe=s.convert(Z.type),R=M(Z.internalFormat,ve,Pe,Z.normalized,Z.colorSpace,w.isXRRenderTarget===!0),L=yt(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,L,R,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),et(B.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,ie.__webglTexture),lt(t.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)be(B.__webglFramebuffer[Y][Z],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else be(B.__webglFramebuffer[Y],w,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(b)?S(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(_e){for(let Y=0,Z=ee.length;Y<Z;Y++){let ve=ee[Y],Pe=i.get(ve),R=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(R=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(R,Pe.__webglTexture),lt(R,ve),be(B.__webglFramebuffer,w,ve,t.COLOR_ATTACHMENT0+Y,R,0),E(ve)&&S(R)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Y,ie.__webglTexture),lt(Y,b),b.mipmaps.length>0)for(let Z=0;Z<b.mipmaps.length;Z++)be(B.__webglFramebuffer[Z],w,b,t.COLOR_ATTACHMENT0,Y,Z);else be(B.__webglFramebuffer,w,b,t.COLOR_ATTACHMENT0,Y,0);E(b)?S(Y):b.mipmaps.length>0&&t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&oe(w)}function I(w){let b=w.textures;for(let B=0,ie=b.length;B<ie;B++){let ee=b[B];if(E(ee)&&ee.mipmapsAutoUpdate===!0){let fe=A(w),_e=i.get(ee).__webglTexture;n.bindTexture(fe,_e),S(fe),n.unbindTexture()}}}let xt=[];function tt(w){if(w.samples>0){if(ce(w)===!1){let b=w.textures,B=w.width,ie=w.height,ee=t.COLOR_BUFFER_BIT,fe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=i.get(w),Y=b.length>1;if(Y)for(let ve=0;ve<b.length;ve++)n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ee|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ee|=t.STENCIL_BUFFER_BIT)),Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Pe=i.get(b[ve]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Pe,0)}t.blitFramebuffer(0,0,B,ie,0,0,B,ie,ee,t.NEAREST),l===!0&&(xt.length=0,xt.push(t.COLOR_ATTACHMENT0+ve),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&xt.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,xt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let ve=0;ve<b.length;ve++){n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Pe=i.get(b[ve]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,_e.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ve,t.TEXTURE_2D,Pe,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let b=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function yt(w){return Math.min(r.maxSamples,w.samples)}function ce(w){let b=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(w){let b=a.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function Ge(w,b){let B=w.colorSpace,ie=w.format,ee=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||B!==Xs&&B!==Ci&&(vt.getTransfer(B)===Rt?(ie!==ei||ee!==Tn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",B)),b}function $e(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=re,this.getTextureUnits=pe,this.setTextureUnits=we,this.setTexture2D=Se,this.setTexture2DArray=De,this.setTexture3D=ze,this.setTextureCube=Te,this.rebindTextures=Ee,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ce,this.dispose=W}function mb(t,e){function n(i,r=Ci){let s,a=vt.getTransfer(r);if(i===Tn)return t.UNSIGNED_BYTE;if(i===ml)return t.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Ih)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return t.BYTE;if(i===Ph)return t.SHORT;if(i===fs)return t.UNSIGNED_SHORT;if(i===pl)return t.INT;if(i===jn)return t.UNSIGNED_INT;if(i===Hn)return t.FLOAT;if(i===Qn)return t.HALF_FLOAT;if(i===Dh)return t.ALPHA;if(i===Nh)return t.RGB;if(i===ei)return t.RGBA;if(i===ai)return t.DEPTH_COMPONENT;if(i===ui)return t.DEPTH_STENCIL;if(i===Fh)return t.RED;if(i===yl)return t.RED_INTEGER;if(i===ji)return t.RG;if(i===_l)return t.RG_INTEGER;if(i===vl)return t.RGBA_INTEGER;if(i===Ma||i===Ta||i===Ea||i===wa)if(a===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ma)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ma)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bl||i===xl||i===Sl||i===Ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===El||i===wl||i===Al||i===Rl||i===Aa||i===Cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tl||i===El)return a===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return s.COMPRESSED_R11_EAC;if(i===Rl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Aa)return s.COMPRESSED_RG11_EAC;if(i===Cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ol||i===kl||i===Bl||i===Gl||i===Hl||i===zl||i===Vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wl)return a===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Zl||i===Ra||i===Jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ra)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var gb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yb=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new ia(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new ci({vertexShader:gb,fragmentShader:yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ke(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nu=class extends oi{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new tu,m={},x=n.getContextAttributes(),E=null,S=null,A=[],M=[],y=new ue,T=null,N=null,P=new un;P.viewport=new Ut;let F=new un;F.viewport=new Ut;let H=[P,F],D=new dl,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Se=A[$];return Se===void 0&&(Se=new ns,A[$]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function($){let Se=A[$];return Se===void 0&&(Se=new ns,A[$]=Se),Se.getGripSpace()},this.getHand=function($){let Se=A[$];return Se===void 0&&(Se=new ns,A[$]=Se),Se.getHandSpace()};function J($){let Se=M.indexOf($.inputSource);if(Se===-1)return;let De=A[Se];De!==void 0&&(De.update($.inputSource,$.frame,c||a),De.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ne);for(let $=0;$<A.length;$++){let Se=M[$];Se!==null&&(M[$]=null,A[$].disconnect(Se))}G=null,W=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(E),f=null,d=null,u=null,r=null,S=null,qe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ne),x.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,ze=null,Te=null;x.depth&&(Te=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,De=x.stencil?ui:ai,ze=x.stencil?xr:jn);let Ve={colorFormat:n.RGBA8,depthFormat:Te,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ve),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Cn(d.textureWidth,d.textureHeight,{format:ei,type:Tn,depthTexture:new wi(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let De={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,De),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Cn(f.framebufferWidth,f.framebufferHeight,{format:ei,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),qe.setContext(r),qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne($){for(let Se=0;Se<$.removed.length;Se++){let De=$.removed[Se],ze=M.indexOf(De);ze>=0&&(M[ze]=null,A[ze].disconnect(De))}for(let Se=0;Se<$.added.length;Se++){let De=$.added[Se],ze=M.indexOf(De);if(ze===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=M.length){M.push(De),ze=Ve;break}else if(M[Ve]===null){M[Ve]=De,ze=Ve;break}if(ze===-1)break}let Te=A[ze];Te&&Te.connect(De)}}function q($,Se){Se===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Se.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let Se=$.near,De=$.far;g.texture!==null&&(g.depthNear>0&&(Se=g.depthNear),g.depthFar>0&&(De=g.depthFar)),D.near=F.near=P.near=Se,D.far=F.far=P.far=De,(G!==D.near||W!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,W=D.far),D.layers.mask=$.layers.mask|6,P.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let ze=$.parent,Te=D.cameras;q(D,ze);for(let Ve=0;Ve<Te.length;Ve++)q(Te[Ve],ze);D.projectionMatrix.copy(P.projectionMatrix),D.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),re($,D,ze)};function re($,Se,De){De===null?$.matrix.copy(Se.matrixWorld):($.matrix.copy(De.matrixWorld),$.matrix.invert(),$.matrix.multiply(Se.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Se.projectionMatrix),$.projectionMatrixInverse.copy(Se.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Go*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let pe=null;function we($,Se){if(h=Se.getViewerPose(c||a),p=Se,h!==null){let De=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ze=!1;De.length!==D.cameras.length&&(D.cameras.length=0,ze=!0);for(let Ye=0;Ye<De.length;Ye++){let lt=De[Ye],ct=null;if(f!==null)ct=f.getViewport(lt);else{let me=u.getViewSubImage(d,lt);ct=me.viewport,Ye===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let te=H[Ye];te===void 0&&(te=new un,te.layers.enable(Ye),te.viewport=new Ut,H[Ye]=te),te.matrix.fromArray(lt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(lt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ct.x,ct.y,ct.width,ct.height),Ye===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ze===!0&&D.cameras.push(te)}let Te=r.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ye=u.getDepthInformation(De[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,r.renderState)}if(Te&&Te.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<De.length;Ye++){let lt=De[Ye].camera;if(lt){let ct=m[lt];ct||(ct=new ia,m[lt]=ct);let te=u.getCameraImage(lt);ct.sourceTexture=te}}}}for(let De=0;De<A.length;De++){let ze=M[De],Te=A[De];ze!==null&&Te!==void 0&&Te.update(ze,Se,c||a)}pe&&pe($,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),p=null}let qe=new Uf;qe.setAnimationLoop(we),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}},_b=new Lt,qf=new at;qf.set(-1,0,0,0,1,0,0,0,1);function vb(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,zh(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,x,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),E=x.envMap,S=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=E*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function bb(t,e,n,i){let r={},s={};function a(x,E){let S=E.program;i.uniformBlockBinding(x,S,r[x.id])}function o(x,E){let S=r[x.id];S===void 0&&(p(x),S=l(x),r[x.id]=S,x.addEventListener("dispose",g));let A=E.program;i.updateUBOMapping(x,A);let M=e.render.frame;s[x.id]!==M&&(c(x),s[x.id]=M)}function l(x){let E=t.createBuffer(),S=x.__size,A=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),E}function c(x){let E=r[x.id],S=x.uniforms,A=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let M=0,y=S.length;M<y;M++){let T=S[M];if(Array.isArray(T))for(let N=0,P=T.length;N<P;N++)h(T[N],M,N,A);else h(T,M,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(x,E,S,A){if(d(x,E,S,A)===!0){let M=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let N=0;N<y.length;N++){let P=y[N],F=_(P,!0);u(P,x.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,x.__data)}}function u(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function d(x,E,S,A){let M=x.value,y=E+"_"+S;if(Array.isArray(M)){A[y]===void 0&&(A[y]=[]);let T=A[y],N=!1;for(let P=0;P<M.length;P++)f(M[P],T,P)===!0&&(N=!0);return N}return f(M,A,y)}function f(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let A=E[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function p(x){let E=x.uniforms,S=0,A=16;for(let y=0,T=E.length;y<T;y++){let N=Array.isArray(E[y])?E[y]:[E[y]];for(let P=0,F=N.length;P<F;P++){let H=N[P],D=Array.isArray(H.value)?H.value:[H.value],G=Array.isArray(E[y])||Array.isArray(H.value),W=S;for(let X=0,ne=D.length;X<ne;X++){let q=D[X],re=_(q,G),pe=S%A,we=pe%re.boundary,qe=pe+we;S+=we,qe!==0&&A-qe<re.storage&&(S+=A-qe),X===0&&(W=S),S+=re.storage}let J=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new J((S-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}let M=S%A;return M>0&&(S+=A-M),x.__size=S,x.__cache={},this}function _(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(x){let E=x.target;E.removeEventListener("dispose",g),t.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function m(){for(let x in r)t.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:m}}var xb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Sb(){return di===null&&(di=new Xo(xb,16,16,ji,Qn),di.name="DFG_LUT",di.minFilter=nn,di.magFilter=nn,di.wrapS=si,di.wrapT=si,di.generateMipmaps=!1,di.needsUpdate=!0),di}var ic=class{constructor(e={}){let{canvas:n=Qd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Tn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,g=new Set([vl,_l,yl]),m=new Set([Tn,jn,fs,xr,ml,gl]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,y=[],T=[],N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,H=null,D=null,G=null,W=null;this._outputColorSpace=tn;let J=0,X=0,ne=null,q=-1,re=null,pe=new Ut,we=new Ut,qe=null,$=new st(0),Se=0,De=n.width,ze=n.height,Te=1,Ve=null,Pt=null,Ye=new Ut(0,0,De,ze),lt=new Ut(0,0,De,ze),ct=!1,te=new zi,me=new qo,de=!1,Ie=!1,be=new Lt,et=new U,k=new Ut,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Be(){return ne===null?Te:1}let I=i;function xt(v,C){return n.getContext(v,C)}let tt,yt,ce,ht,Ge,$e,w,b,B,ie,ee,fe,_e,Y,Z,ve,Pe,R,L,K,se,ge,ye;try{let v={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",rt,!1),n.addEventListener("webglcontextrestored",Fe,!1),n.addEventListener("webglcontextcreationerror",le,!1),I===null){let C="webgl2";if(I=xt(C,v),I===null)throw xt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(v){throw n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",le,!1),Qe("WebGLRenderer: "+v.message),v}function Ne(){tt=new D_(I),tt.init(),se=new mb(I,tt),yt=new S_(I,tt,e,se),ce=new fb(I,tt),yt.reversedDepthBuffer&&d&&ce.buffers.depth.setReversed(!0),D=I.createFramebuffer(),G=I.createFramebuffer(),W=I.createFramebuffer(),ht=new U_(I),Ge=new Qv,$e=new pb(I,tt,ce,Ge,yt,se,ht),w=new L_(P),b=new F0(I),ge=new b_(I,b),B=new N_(I,b,ht,ge),ie=new k_(I,B,b,ge,ht),R=new O_(I,yt,$e),Z=new M_(Ge),ee=new jv(P,w,tt,yt,ge,Z),fe=new vb(P,Ge),_e=new tb,Y=new ob(tt),Pe=new v_(P,w,ce,ie,p,l),ve=new db(P,ie,yt),ye=new bb(I,ht,yt,ce),L=new x_(I,tt,ht),K=new F_(I,tt,ht),ht.programs=ee.programs,P.capabilities=yt,P.extensions=tt,P.properties=Ge,P.renderLists=_e,P.shadowMap=ve,P.state=ce,P.info=ht}_!==Tn&&(N=new G_(_,n.width,n.height,o,r,s));let ae=new nu(P,I);this.xr=ae,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let v=tt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=tt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(v){v===void 0||v===Te||(Te=v,this.setSize(De,ze,!1))},this.getSize=function(v){return v.set(De,ze)},this.setSize=function(v,C,z=!0){if(ae.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}De=v,ze=C,n.width=Math.floor(v*Te),n.height=Math.floor(C*Te),z===!0&&(n.style.width=v+"px",n.style.height=C+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(De*Te,ze*Te).floor()},this.setDrawingBufferSize=function(v,C,z){De=v,ze=C,Te=z,n.width=Math.floor(v*z),n.height=Math.floor(C*z),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,v,C)},this.setEffects=function(v){if(_===Tn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let C=0;C<v.length;C++)if(v[C].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(pe)},this.getViewport=function(v){return v.copy(Ye)},this.setViewport=function(v,C,z,O){v.isVector4?Ye.set(v.x,v.y,v.z,v.w):Ye.set(v,C,z,O),ce.viewport(pe.copy(Ye).multiplyScalar(Be()).round())},this.getScissor=function(v){return v.copy(lt)},this.setScissor=function(v,C,z,O){v.isVector4?lt.set(v.x,v.y,v.z,v.w):lt.set(v,C,z,O),ce.scissor(we.copy(lt).multiplyScalar(Be()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(v){ce.setScissorTest(ct=v)},this.setOpaqueSort=function(v){Ve=v},this.setTransparentSort=function(v){Pt=v},this.getClearColor=function(v){return v.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,z=!0){let O=0;if(v){let V=!1;if(ne!==null){let xe=ne.texture.format;V=g.has(xe)}if(V){let xe=ne.texture.type,Ue=m.has(xe),Me=Pe.getClearColor(),Re=Pe.getClearAlpha(),Je=Me.r,it=Me.g,_t=Me.b;Ue?(x[0]=Je,x[1]=it,x[2]=_t,x[3]=Re,I.clearBufferuiv(I.COLOR,0,x)):(E[0]=Je,E[1]=it,E[2]=_t,E[3]=Re,I.clearBufferiv(I.COLOR,0,E))}else O|=I.COLOR_BUFFER_BIT}C&&(O|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),z&&(O|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&I.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),H=v},this.dispose=function(){n.removeEventListener("webglcontextlost",rt,!1),n.removeEventListener("webglcontextrestored",Fe,!1),n.removeEventListener("webglcontextcreationerror",le,!1),N!==null&&N.dispose(),Pe.dispose(),_e.dispose(),Y.dispose(),$e.dispose(),Ge.dispose(),w.dispose(),ie.dispose(),B.dispose(),ge.dispose(),ye.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Ds),ae.removeEventListener("sessionend",Ya),Ni.stop()};function rt(v){v.preventDefault(),Ys("WebGLRenderer: Context Lost."),F=!0}function Fe(){Ys("WebGLRenderer: Context Restored."),F=!1;let v=ht.autoReset,C=ve.enabled,z=ve.autoUpdate,O=ve.needsUpdate,V=ve.type;Ne(),ht.autoReset=v,ve.enabled=C,ve.autoUpdate=z,ve.needsUpdate=O,ve.type=V}function le(v){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function dt(v){let C=v.target;C.removeEventListener("dispose",dt),Gt(C)}function Gt(v){En(v),Ge.remove(v)}function En(v){let C=Ge.get(v).programs;C!==void 0&&(C.forEach(function(z){ee.releaseProgram(z)}),(v.isShaderMaterial||v.isNodeMaterial)&&ee.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,z,O,V,xe){C===null&&(C=oe);let Ue=V.isMesh&&V.matrixWorld.determinantAffine()<0,Me=Qt(v,C,z,O,V);ce.setMaterial(O,Ue);let Re=z.index,Je=1;if(O.wireframe===!0){if(Re=B.getWireframeAttribute(z),Re===void 0)return;Je=2}let it=z.drawRange,_t=z.attributes.position,He=it.start*Je,gt=(it.start+it.count)*Je;xe!==null&&(He=Math.max(He,xe.start*Je),gt=Math.min(gt,(xe.start+xe.count)*Je)),Re!==null?(He=Math.max(He,0),gt=Math.min(gt,Re.count)):_t!=null&&(He=Math.max(He,0),gt=Math.min(gt,_t.count));let Vt=gt-He;if(Vt<0||Vt===1/0)return;ge.setup(V,O,Me,z,Re);let Nt,It=L;if(Re!==null&&(Nt=b.get(Re),It=K,It.setIndex(Nt)),V.isMesh)O.wireframe===!0?(ce.setLineWidth(O.wireframeLinewidth*Be()),It.setMode(I.LINES)):It.setMode(I.TRIANGLES);else if(V.isLine){let on=O.linewidth;on===void 0&&(on=1),ce.setLineWidth(on*Be()),V.isLineSegments?It.setMode(I.LINES):V.isLineLoop?It.setMode(I.LINE_LOOP):It.setMode(I.LINE_STRIP)}else V.isPoints?It.setMode(I.POINTS):V.isSprite&&It.setMode(I.TRIANGLES);if(V.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))It.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let on=V._multiDrawStarts,Oe=V._multiDrawCounts,vn=V._multiDrawCount,wt=Re?b.get(Re).bytesPerElement:1,rr=Ge.get(O).currentProgram.getUniforms();for(let ln=0;ln<vn;ln++)rr.setValue(I,"_gl_DrawID",ln),It.render(on[ln]/wt,Oe[ln])}else if(V.isInstancedMesh)It.renderInstances(He,Vt,V.count);else if(z.isInstancedBufferGeometry){let on=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,Oe=Math.min(z.instanceCount,on);It.renderInstances(He,Vt,Oe)}else It.render(He,Vt)};function Ls(v,C,z,O){H!==null&&v.isNodeMaterial&&H.setObject(O,v),de===!0&&Z.setState(v,z,!1),v.transparent===!0&&v.side===Ln&&v.forceSinglePass===!1?(v.side=Sn,v.needsUpdate=!0,ut(v,C,O),v.side=Ki,v.needsUpdate=!0,ut(v,C,O),v.side=Ln):ut(v,C,O)}this.compile=function(v,C,z=null){z===null&&(z=v),H!==null&&H.renderStart(v,C,z),M=Y.get(z),M.init(C),T.push(M),z.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),v!==z&&v.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),Ie=this.localClippingEnabled,de=Z.init(this.clippingPlanes,Ie),de===!0&&Z.setGlobalState(this.clippingPlanes,C),H!==null&&ve.render(M.state.shadowsArray,z,C);let O=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let xe=V.material;if(xe)if(Array.isArray(xe))for(let Ue=0;Ue<xe.length;Ue++){let Me=xe[Ue];Ls(Me,z,C,V),O.add(Me)}else Ls(xe,z,C,V),O.add(xe)}),M=T.pop(),H!==null&&H.renderEnd(),O},this.compileAsync=function(v,C,z=null){let O=this.compile(v,C,z);return new Promise(V=>{function xe(){if(O.forEach(function(Ue){let Re=Ge.get(Ue).currentProgram;(Re===void 0||Re.isReady())&&O.delete(Ue)}),O.size===0){V(v);return}setTimeout(xe,10)}tt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Di=null;function Ac(v){Di&&Di(v)}function Ds(){Ni.stop()}function Ya(){Ni.start()}let Ni=new Uf;Ni.setAnimationLoop(Ac),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(v){Di=v,ae.setAnimationLoop(v),v===null?Ni.stop():Ni.start()},ae.addEventListener("sessionstart",Ds),ae.addEventListener("sessionend",Ya),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;H!==null&&H.renderStart(v,C);let z=ae.enabled===!0&&ae.isPresenting===!0,O=N!==null&&(ne===null||z)&&N.begin(P,ne);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(C),C=ae.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,C,ne),M=Y.get(v,T.length),M.init(C),M.state.textureUnits=$e.getTextureUnits(),T.push(M),be.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?me.setFromArrayCamera(C):te.setFromProjectionMatrix(be,On,C.reversedDepth),Ie=this.localClippingEnabled,de=Z.init(this.clippingPlanes,Ie),A=_e.get(v,y.length),A.init(),y.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ue=P.xr.getDepthSensingMesh();Ue!==null&&Za(Ue,C,-1/0,P.sortObjects)}Za(v,C,0,P.sortObjects),A.finish(),H!==null&&H.updateLights(M.state.lightsArray),P.sortObjects===!0&&A.sort(Ve,Pt),Ee=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ee&&Pe.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),de===!0&&Z.beginShadows();let V=M.state.shadowsArray;if(ve.render(V,v,C),de===!0&&Z.endShadows(),(O&&N.hasRenderPass())===!1){let Ue=A.opaque,Me=A.transmissive;if(M.setupLights(),C.isArrayCamera){let Re=C.cameras;if(Me.length>0)for(let Je=0,it=Re.length;Je<it;Je++){let _t=Re[Je];he(Ue,Me,v,_t)}Ee&&Pe.render(v);for(let Je=0,it=Re.length;Je<it;Je++){let _t=Re[Je];j(A,v,_t,_t.viewport)}}else Me.length>0&&he(Ue,Me,v,C),Ee&&Pe.render(v),j(A,v,C)}ne!==null&&X===0&&($e.updateMultisampleRenderTarget(ne),$e.updateRenderTargetMipmap(ne)),O&&N.end(P),v.isScene===!0&&v.onAfterRender(P,v,C),ge.resetDefaultState(),q=-1,re=null,T.pop(),T.length>0?(M=T[T.length-1],$e.setTextureUnits(M.state.textureUnits),de===!0&&Z.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,H!==null&&H.renderEnd()};function Za(v,C,z,O){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)z=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLight)M.pushLight(v),v.castShadow&&M.pushShadow(v);else if(v.isSprite){let Ue=C.isArrayCamera?me:te;if(!v.frustumCulled||v.intersectsFrustum(Ue)){O&&k.setFromMatrixPosition(v.matrixWorld).applyMatrix4(be);let Me=ie.update(v),Re=v.material;Re.visible&&A.push(v,Me,Re,z,k.z,null,C)}}else if(v.isMesh||v.isLine||v.isPoints){let Ue=C.isArrayCamera?me:te;if(!v.frustumCulled||v.intersectsFrustum(Ue)){let Me=ie.update(v),Re=v.material;if(O&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),k.copy(v.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),k.copy(Me.boundingSphere.center)),k.applyMatrix4(v.matrixWorld).applyMatrix4(be)),Array.isArray(Re)){let Je=Me.groups;for(let it=0,_t=Je.length;it<_t;it++){let He=Je[it],gt=Re[He.materialIndex];gt&&gt.visible&&A.push(v,Me,gt,z,k.z,He,C)}}else Re.visible&&A.push(v,Me,Re,z,k.z,null,C)}}}let xe=v.children;for(let Ue=0,Me=xe.length;Ue<Me;Ue++)Za(xe[Ue],C,z,O)}function j(v,C,z,O){let{opaque:V,transmissive:xe,transparent:Ue}=v;M.setupLightsView(z),de===!0&&Z.setGlobalState(P.clippingPlanes,z),O&&ce.viewport(pe.copy(O)),V.length>0&&We(V,C,z),xe.length>0&&We(xe,C,z),Ue.length>0&&We(Ue,C,z),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function he(v,C,z,O){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[O.id]===void 0){let He=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[O.id]=new Cn(1,1,{generateMipmaps:!0,type:He?Qn:Tn,minFilter:br,samples:Math.max(4,yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let xe=M.state.transmissionRenderTarget[O.id],Ue=O.viewport||pe;xe.setSize(Ue.z*P.transmissionResolutionScale,Ue.w*P.transmissionResolutionScale);let Me=P.getRenderTarget(),Re=P.getActiveCubeFace(),Je=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor($),Se=P.getClearAlpha(),Se<1&&P.setClearColor(16777215,.5),P.clear(),Ee&&Pe.render(z);let it=P.toneMapping;P.toneMapping=hi;let _t=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),M.setupLightsView(O),de===!0&&Z.setGlobalState(P.clippingPlanes,O),We(v,z,O),$e.updateMultisampleRenderTarget(xe),$e.updateRenderTargetMipmap(xe),tt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let gt=0,Vt=C.length;gt<Vt;gt++){let Nt=C[gt],{object:It,geometry:on,material:Oe,group:vn}=Nt;if(Oe.side===Ln&&It.layers.test(O.layers)){let wt=Oe.side;Oe.side=Sn,Oe.needsUpdate=!0,Le(It,z,O,on,Oe,vn),Oe.side=wt,Oe.needsUpdate=!0,He=!0}}He===!0&&($e.updateMultisampleRenderTarget(xe),$e.updateRenderTargetMipmap(xe))}P.setRenderTarget(Me,Re,Je),P.setClearColor($,Se),_t!==void 0&&(O.viewport=_t),P.toneMapping=it}function We(v,C,z){let O=C.isScene===!0?C.overrideMaterial:null;for(let V=0,xe=v.length;V<xe;V++){let Ue=v[V],{object:Me,geometry:Re,group:Je}=Ue,it=Ue.material;it.allowOverride===!0&&O!==null&&(it=O),Me.layers.test(z.layers)&&Le(Me,C,z,Re,it,Je)}}function Le(v,C,z,O,V,xe){H!==null&&V.isNodeMaterial&&H.setObject(v,V),v.onBeforeRender(P,C,z,O,V,xe),v.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(P,C,z,O,v,xe),V.transparent===!0&&V.side===Ln&&V.forceSinglePass===!1?(V.side=Sn,V.needsUpdate=!0,P.renderBufferDirect(z,C,O,V,v,xe),V.side=Ki,V.needsUpdate=!0,P.renderBufferDirect(z,C,O,V,v,xe),V.side=Ln):P.renderBufferDirect(z,C,O,V,v,xe),v.onAfterRender(P,C,z,O,V,xe)}function mt(v){let C=0;for(let z of v)z.texture!==null&&C++;return C}function ut(v,C,z){C.isScene!==!0&&(C=oe);let O=Ge.get(v),V=M.state.lights,xe=M.state.shadowsArray,Ue=V.state.version,Me=ee.getParameters(v,V.state,xe,C,z,M.state.lightProbeGridArray),Re=ee.getProgramCacheKey(Me),Je=O.programs;O.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,O.fog=C.fog;let it=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;O.envMap=w.get(v.envMap||O.environment,it),O.envMapRotation=O.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,Je===void 0&&(v.addEventListener("dispose",dt),Je=new Map,O.programs=Je,O.programVariants=new Map);let _t=Je.get(Re);if(_t!==void 0){if(O.currentProgram===_t&&O.lightsStateVersion===Ue)return Mt(v,Me),_t}else Me.uniforms=ee.getUniforms(v),H!==null&&v.isNodeMaterial&&H.build(v,z,Me),v.onBeforeCompile(Me,P),_t=ee.acquireProgram(Me,Re),Je.set(Re,_t),O.uniforms=Me.uniforms;let He=O.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(He.clippingPlanes=Z.uniform),Mt(v,Me),O.needsLights=Wn(v),O.lightsStateVersion=Ue,O.needsLights&&(He.ambientLightColor.value=V.state.ambient,He.sunLights.value=V.state.sun,He.sunLightShadows.value=V.state.sunShadow,He.directionalLights.value=V.state.directional,He.directionalLightShadows.value=V.state.directionalShadow,He.spotLights.value=V.state.spot,He.spotLightShadows.value=V.state.spotShadow,He.rectAreaLights.value=V.state.rectArea,He.ltc_1.value=V.state.rectAreaLTC1,He.ltc_2.value=V.state.rectAreaLTC2,He.pointLights.value=V.state.point,He.pointLightShadows.value=V.state.pointShadow,He.hemisphereLights.value=V.state.hemi,He.sunShadowMatrix.value=V.state.sunShadowMatrix,He.sunShadowCascade.value=V.state.sunShadowCascade,He.directionalShadowMatrix.value=V.state.directionalShadowMatrix,He.spotLightMatrix.value=V.state.spotLightMatrix,He.spotLightMap.value=V.state.spotLightMap,He.pointShadowMatrix.value=V.state.pointShadowMatrix),O.numLightProbeGrids=mt(M.state.lightProbeGridArray),O.currentProgram=_t,O.uniformsList=null,_t}function Tt(v,C,z,O,V){let xe=Ge.get(v),Ue=xe.currentProgram.id+","+O+","+V,Me=xe.programVariants.get(Ue);return Me===void 0?(Me=ut(v,C,z),xe.programVariants.set(Ue,Me)):(xe.currentProgram=Me,xe.uniformsList=null,xe.outputColorSpace=O,xe.toneMapping=V),Me}function Et(v){if(v.uniformsList===null){let C=v.currentProgram.getUniforms();v.uniformsList=ps.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function Mt(v,C){let z=Ge.get(v);z.outputColorSpace=C.outputColorSpace,z.batching=C.batching,z.batchingColor=C.batchingColor,z.instancing=C.instancing,z.instancingColor=C.instancingColor,z.instancingMorph=C.instancingMorph,z.skinning=C.skinning,z.morphTargets=C.morphTargets,z.morphNormals=C.morphNormals,z.morphColors=C.morphColors,z.morphTargetsCount=C.morphTargetsCount,z.numClippingPlanes=C.numClippingPlanes,z.numIntersection=C.numClipIntersection,z.vertexAlphas=C.vertexAlphas,z.vertexTangents=C.vertexTangents,z.toneMapping=C.toneMapping}function Qt(v,C,z,O,V){C.isScene!==!0&&(C=oe),$e.resetTextureUnits();let xe=C.fog,Ue=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?C.environment:null,Me=ne===null?P.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:vt.workingColorSpace,Re=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Je=w.get(O.envMap||Ue,Re),it=O.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,_t=!!z.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),He=!!z.morphAttributes.position,gt=!!z.morphAttributes.normal,Vt=!!z.morphAttributes.color,Nt=hi;O.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Nt=P.toneMapping);let It=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,on=It!==void 0?It.length:0,Oe=Ge.get(O),vn=M.state.lights;if(de===!0&&(Ie===!0||v!==re)){let Ot=v===re&&O.id===q;Z.setState(O,v,Ot)}let wt=!1,rr=!1;O.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==vn.state.version||V.isBatchedMesh&&Oe.batching===!1||!V.isBatchedMesh&&Oe.batching===!0||V.isBatchedMesh&&Oe.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Oe.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Oe.instancing===!1||!V.isInstancedMesh&&Oe.instancing===!0||V.isSkinnedMesh&&Oe.skinning===!1||!V.isSkinnedMesh&&Oe.skinning===!0||V.isInstancedMesh&&Oe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Oe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Oe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Oe.instancingMorph===!1&&V.morphTexture!==null||Oe.envMap!==Je||O.fog===!0&&Oe.fog!==xe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Z.numPlanes||Oe.numIntersection!==Z.numIntersection)||Oe.vertexAlphas!==it||Oe.vertexTangents!==_t||Oe.morphTargets!==He||Oe.morphNormals!==gt||Oe.morphColors!==Vt||Oe.morphTargetsCount!==on||Oe.numLightProbeGrids!==mt(M.state.lightProbeGridArray)?wt=!0:(Oe.outputColorSpace!==Me||Oe.toneMapping!==Nt)&&(rr=!0):(wt=!0,Oe.__version=O.version);let ln=Oe.currentProgram;(wt===!0||rr===!0)&&(ln=rr===!0?Tt(O,C,V,Me,Nt):ut(O,C,V),H&&O.isNodeMaterial&&H.onUpdateProgram(O,ln,Oe));let Ja=!1,Fi=!1,sr=!1,St=ln.getUniforms(),en=Oe.uniforms;if(ce.useProgram(ln.program)&&(Ja=!0,Fi=!0,sr=!0),O.id!==q&&(q=O.id,Fi=!0),Ja||re!==v){ce.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),St.setValue(I,"projectionMatrix",v.projectionMatrix),St.setValue(I,"viewMatrix",v.matrixWorldInverse);let Zt=St.map.cameraPosition;Zt!==void 0&&Zt.setValue(I,et.setFromMatrixPosition(v.matrixWorld)),yt.logarithmicDepthBuffer&&St.setValue(I,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&St.setValue(I,"isOrthographic",v.isOrthographicCamera===!0),re!==v&&(re=v,Fi=!0,sr=!0)}if(Oe.needsLights&&(vn.state.sunShadowMap.length>0&&St.setValue(I,"sunShadowMap",vn.state.sunShadowMap,$e),vn.state.directionalShadowMap.length>0&&St.setValue(I,"directionalShadowMap",vn.state.directionalShadowMap,$e),vn.state.spotShadowMap.length>0&&St.setValue(I,"spotShadowMap",vn.state.spotShadowMap,$e),vn.state.pointShadowMap.length>0&&St.setValue(I,"pointShadowMap",vn.state.pointShadowMap,$e)),V.isSkinnedMesh){St.setOptional(I,V,"bindMatrix"),St.setOptional(I,V,"bindMatrixInverse");let Ot=V.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),St.setValue(I,"boneTexture",Ot.boneTexture,$e))}V.isBatchedMesh&&(St.setOptional(I,V,"batchingTexture"),St.setValue(I,"batchingTexture",V._matricesTexture,$e),St.setOptional(I,V,"batchingIdTexture"),St.setValue(I,"batchingIdTexture",V._indirectTexture,$e),St.setOptional(I,V,"batchingColorTexture"),V._colorsTexture!==null&&St.setValue(I,"batchingColorTexture",V._colorsTexture,$e));let Xn=z.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&R.update(V,z,ln),(Fi||Oe.receiveShadow!==V.receiveShadow)&&(Oe.receiveShadow=V.receiveShadow,St.setValue(I,"receiveShadow",V.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&C.environment!==null&&(en.envMapIntensity.value=C.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Sb()),Fi){if(St.setValue(I,"toneMappingExposure",P.toneMappingExposure),Oe.needsLights&&Yt(en,sr),xe&&O.fog===!0&&fe.refreshFogUniforms(en,xe),fe.refreshMaterialUniforms(en,O,Te,ze,M.state.transmissionRenderTarget[v.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Ot=S,Zt=0;for(let ni of M.state.lightProbeGridArray)ni.texture!==null&&(Ot.textures[Zt]=ni.texture,Ot.min[Zt]=ni.boundingBox.min,Ot.max[Zt]=ni.boundingBox.max,Ot.resolution[Zt]=ni.resolution,Ot.intensity[Zt]=ni.intensity,Zt++);for(let ni in Ot)Ot[ni].length=Zt;en.probesSH.value=Ot.textures,en.probesMin.value=Ot.min,en.probesMax.value=Ot.max,en.probesResolution.value=Ot.resolution,en.probesIntensity.value=Ot.intensity}ps.upload(I,Et(Oe),en,$e)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(ps.upload(I,Et(Oe),en,$e),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&St.setValue(I,"center",V.center),St.setValue(I,"modelViewMatrix",V.modelViewMatrix),St.setValue(I,"normalMatrix",V.normalMatrix),St.setValue(I,"modelMatrix",V.matrixWorld),O.uniformsGroups!==void 0){let Ot=O.uniformsGroups;for(let Zt=0,ni=Ot.length;Zt<ni;Zt++){let Du=Ot[Zt];ye.update(Du,ln),ye.bind(Du,ln)}}return ln}function Yt(v,C){v.ambientLightColor.needsUpdate=C,v.sunLights.needsUpdate=C,v.sunLightShadows.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function Wn(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(v,C,z){let O=Ge.get(v);O.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ge.get(v.texture).__webglTexture=C,Ge.get(v.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:z,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){let z=Ge.get(v);z.__webglFramebuffer=C,z.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(v,C=0,z=0){ne=v,J=C,X=z;let O=null,V=!1,xe=!1;if(v){let Me=Ge.get(v);if(Me.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(I.FRAMEBUFFER,Me.__webglFramebuffer),pe.copy(v.viewport),we.copy(v.scissor),qe=v.scissorTest,ce.viewport(pe),ce.scissor(we),ce.setScissorTest(qe),q=-1;return}else if(Me.__webglFramebuffer===void 0)$e.setupRenderTarget(v);else if(Me.__hasExternalTextures)$e.rebindTextures(v,Ge.get(v.texture).__webglTexture,Ge.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let it=v.depthTexture;if(Me.__boundDepthTexture!==it){if(it!==null&&Ge.has(it)&&(v.width!==it.image.width||v.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(v)}}let Re=v.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(xe=!0);let Je=Ge.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Je[C])?O=Je[C][z]:O=Je[C],V=!0):v.samples>0&&$e.useMultisampledRTT(v)===!1?O=Ge.get(v).__webglMultisampledFramebuffer:Array.isArray(Je)?O=Je[z]:O=Je,pe.copy(v.viewport),we.copy(v.scissor),qe=v.scissorTest}else pe.copy(Ye).multiplyScalar(Te).round(),we.copy(lt).multiplyScalar(Te).round(),qe=ct;if(z!==0&&(O=D),ce.bindFramebuffer(I.FRAMEBUFFER,O)&&ce.drawBuffers(v,O),ce.viewport(pe),ce.scissor(we),ce.setScissorTest(qe),V){let Me=Ge.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+C,Me.__webglTexture,z)}else if(xe){let Me=C;for(let Re=0;Re<v.textures.length;Re++){let Je=Ge.get(v.textures[Re]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Re,Je.__webglTexture,z,Me)}}else if(v!==null&&z!==0){let Me=Ge.get(v.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Me.__webglTexture,z)}q=-1};function Fn(v){let C=Ge.get(v);return(C.__readFormat!==v.format||C.__readType!==v.type)&&(C.__readFormat=v.format,C.__readType=v.type,C.__formatReadable=yt.textureFormatReadable(v.format),C.__typeReadable=yt.textureTypeReadable(v.type)),C}this.readRenderTargetPixels=function(v,C,z,O,V,xe,Ue,Me=0){if(!(v&&v.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re){let Je=ce.getBoundFramebuffer(I.READ_FRAMEBUFFER);ce.bindFramebuffer(I.READ_FRAMEBUFFER,Re);try{let it=v.textures[Me],_t=it.format,He=it.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me);let gt=Fn(it);if(gt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(gt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-O&&z>=0&&z<=v.height-V&&I.readPixels(C,z,O,V,se.convert(_t),se.convert(He),xe)}finally{ce.bindFramebuffer(I.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(v,C,z,O,V,xe,Ue,Me=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ge.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Ue!==void 0&&(Re=Re[Ue]),Array.isArray(Re)&&(Re=Re[0]),Re)if(C>=0&&C<=v.width-O&&z>=0&&z<=v.height-V){let Je=ce.getBoundFramebuffer(I.READ_FRAMEBUFFER);ce.bindFramebuffer(I.READ_FRAMEBUFFER,Re);let it=v.textures[Me],_t=it.format,He=it.type;v.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Me);let gt=Fn(it);if(gt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(gt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Vt),I.bufferData(I.PIXEL_PACK_BUFFER,xe.byteLength,I.STREAM_READ),I.readPixels(C,z,O,V,se.convert(_t),se.convert(He),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(I.READ_FRAMEBUFFER,Je);let Nt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tf(I,Nt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Vt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,xe),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(Vt),I.deleteSync(Nt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,z=0){let O=Math.pow(2,-z),V=Math.floor(v.image.width*O),xe=Math.floor(v.image.height*O),Ue=C!==null?C.x:0,Me=C!==null?C.y:0;$e.setTexture2D(v,0),ce.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,Ue,Me,V,xe),ce.unbindTexture()},this.copyTextureToTexture=function(v,C,z=null,O=null,V=0,xe=0){let Ue,Me,Re,Je,it,_t,He,gt,Vt,Nt=v.isCompressedTexture?v.mipmaps[xe]:v.image;if(z!==null)Ue=z.max.x-z.min.x,Me=z.max.y-z.min.y,Re=z.isBox3?z.max.z-z.min.z:1,Je=z.min.x,it=z.min.y,_t=z.isBox3?z.min.z:0;else{let St=Math.pow(2,-V);Ue=Math.floor(v.width*St),Me=Math.floor(v.height*St),v.isDataArrayTexture?Re=Nt.depth:v.isData3DTexture?Re=Math.floor(Nt.depth*St):Re=1,Je=0,it=0,_t=0}O!==null?(He=O.x,gt=O.y,Vt=O.z):(He=0,gt=0,Vt=0);let It=se.convert(C.format),on=se.convert(C.type),Oe;C.isData3DTexture?($e.setTexture3D(C,0),Oe=I.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?($e.setTexture2DArray(C,0),Oe=I.TEXTURE_2D_ARRAY):($e.setTexture2D(C,0),Oe=I.TEXTURE_2D),ce.activeTexture(I.TEXTURE0),ce.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,C.flipY),ce.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ce.pixelStorei(I.UNPACK_ALIGNMENT,C.unpackAlignment);let vn=ce.getParameter(I.UNPACK_ROW_LENGTH),wt=ce.getParameter(I.UNPACK_IMAGE_HEIGHT),rr=ce.getParameter(I.UNPACK_SKIP_PIXELS),ln=ce.getParameter(I.UNPACK_SKIP_ROWS),Ja=ce.getParameter(I.UNPACK_SKIP_IMAGES);ce.pixelStorei(I.UNPACK_ROW_LENGTH,Nt.width),ce.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Nt.height),ce.pixelStorei(I.UNPACK_SKIP_PIXELS,Je),ce.pixelStorei(I.UNPACK_SKIP_ROWS,it),ce.pixelStorei(I.UNPACK_SKIP_IMAGES,_t);let Fi=v.isDataArrayTexture||v.isData3DTexture,sr=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){let St=Ge.get(v),en=Ge.get(C),Xn=Ge.get(St.__renderTarget),Ot=Ge.get(en.__renderTarget);ce.bindFramebuffer(I.READ_FRAMEBUFFER,Xn.__webglFramebuffer),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Zt=0;Zt<Re;Zt++)Fi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.get(v).__webglTexture,V,_t+Zt),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ge.get(C).__webglTexture,xe,Vt+Zt)),I.blitFramebuffer(Je,it,Je+Ue,it+Me,He,gt,He+Ue,gt+Me,I.DEPTH_BUFFER_BIT,I.NEAREST);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Ge.has(v)){let St=Ge.get(v),en=Ge.get(C);ce.bindFramebuffer(I.READ_FRAMEBUFFER,G),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,W);for(let Xn=0;Xn<Re;Xn++)Fi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,St.__webglTexture,V,_t+Xn):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,St.__webglTexture,V),sr?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,xe,Vt+Xn):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,xe),V!==0?I.blitFramebuffer(Je,it,Je+Ue,it+Me,He,gt,He+Ue,gt+Me,I.COLOR_BUFFER_BIT,I.NEAREST):sr?I.copyTexSubImage3D(Oe,xe,He,gt,Vt+Xn,Je,it,Ue,Me):I.copyTexSubImage2D(Oe,xe,He,gt,Je,it,Ue,Me);ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else sr?v.isDataTexture||v.isData3DTexture?I.texSubImage3D(Oe,xe,He,gt,Vt,Ue,Me,Re,It,on,Nt.data):C.isCompressedArrayTexture?I.compressedTexSubImage3D(Oe,xe,He,gt,Vt,Nt.width,Nt.height,Re,It,Nt.data):I.texSubImage3D(Oe,xe,He,gt,Vt,Ue,Me,Re,It,on,Nt):v.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,xe,He,gt,Ue,Me,It,on,Nt.data):v.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,xe,He,gt,Nt.width,Nt.height,It,Nt.data):I.texSubImage2D(I.TEXTURE_2D,xe,He,gt,Ue,Me,It,on,Nt);ce.pixelStorei(I.UNPACK_ROW_LENGTH,vn),ce.pixelStorei(I.UNPACK_IMAGE_HEIGHT,wt),ce.pixelStorei(I.UNPACK_SKIP_PIXELS,rr),ce.pixelStorei(I.UNPACK_SKIP_ROWS,ln),ce.pixelStorei(I.UNPACK_SKIP_IMAGES,Ja),xe===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&I.generateMipmap(Oe),ce.unbindTexture()},this.initRenderTarget=function(v){Ge.get(v).__webglFramebuffer===void 0&&$e.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?$e.setTextureCube(v,0):v.isData3DTexture?$e.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?$e.setTexture2DArray(v,0):$e.setTexture2D(v,0),ce.unbindTexture()},this.resetState=function(){J=0,X=0,ne=null,ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),n.unpackColorSpace=vt._getUnpackColorSpace()}};var yn=350,gn=756,_s=8.5,iu=310,Tb=330,Eb=96,Mr={x:40,y:712,r:16},ac=2.1,ru=16,su=48,Yf=[{x:160,y:290,r:56},{x:160,y:200,r:34},{x:74,y:290,r:30},{x:244,y:290,r:28},{x:160,y:378,r:32},{x:110.9,y:165.6,r:26},{x:207.5,y:166.7,r:24},{x:41.5,y:322.5,r:16},{x:280.8,y:326.8,r:24},{x:124,y:420.9,r:24},{x:197.3,y:422.4,r:26},{x:65.7,y:149.2,r:22},{x:250.7,y:151,r:22}],Xt=t=>t-yn/2,Wt=t=>t-gn/2;function wb(t){let e=Math.min(1,t/ac),n=e*e*(3-2*e)*.35+e*.65;return{x:-24+(yn+36+24)*n,y:265+Math.sin(t*9)*14}}function Ab(t){let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#241c2e"),i.addColorStop(.35,"#0f0c18"),i.addColorStop(.55,"#1c1410"),i.addColorStop(1,"#07060a"),n.fillStyle=i,n.fillRect(0,0,512,256);let r=(l,c,h,u,d,f=14)=>{n.save(),n.shadowColor=d,n.shadowBlur=f,n.fillStyle=d,n.fillRect(l,c,h,u),n.restore()};r(40,22,160,18,"#fff4dc",22),r(290,26,170,16,"#e6f0ff",22),r(130,58,250,14,"#ffd79a",18),r(16,98,95,22,"#9a5cff",24),r(395,96,100,22,"#ffb338",24),r(190,110,130,12,"#7fe8ff",16);let s=new Vi(e);s.mapping=vr,s.colorSpace=tn;let a=new ms(t);a.compileEquirectangularShader();let o=a.fromEquirectangular(s);return s.dispose(),a.dispose(),o.texture}function vs(t){let e=document.createElement("canvas");e.width=64,e.height=64;let n=e.getContext("2d"),i=n.createRadialGradient(32,32,2,32,32,31);for(let[r,s]of t)i.addColorStop(r,s);return n.fillStyle=i,n.fillRect(0,0,64,64),new Vi(e)}function Rb(t,e,n){let i=new Xi,r=t*.86,s=e*4;for(let o=0;o<s;o++){let l=o/s*Math.PI*2,c=o%4,h=c===1||c===2?t:r,u=Math.cos(l)*h,d=Math.sin(l)*h;o===0?i.moveTo(u,d):i.lineTo(u,d)}if(i.closePath(),t>=26){let o=t>=50?6:5;for(let l=0;l<o;l++){let c=l/o*Math.PI*2+.16,h=(l+1)/o*Math.PI*2-.16,u=t*.3,d=t*.68,f=new Wi;f.moveTo(Math.cos(c)*u,Math.sin(c)*u),f.lineTo(Math.cos(c)*d,Math.sin(c)*d),f.absarc(0,0,d,c,h,!1),f.lineTo(Math.cos(h)*u,Math.sin(h)*u),f.absarc(0,0,u,h,c,!0),f.closePath(),i.holes.push(f)}}else{let o=new Wi;o.absarc(0,0,t*.32,0,Math.PI*2,!0),i.holes.push(o)}let a=new pr(i,{depth:n,bevelEnabled:!0,bevelThickness:.8,bevelSize:.7,bevelSegments:1,curveSegments:10});return a.rotateX(-Math.PI/2),a}function Zf(t,e=8.5,n=5,i=13){let r=new Xi,s=Math.asin(Math.max(-.99,Math.min(.99,(e-n)/t)));r.absarc(0,0,e,Math.PI/2-s,Math.PI*3/2+s,!1),r.absarc(t,0,n,-Math.PI/2+s,Math.PI/2-s,!1),r.closePath();let a=new pr(r,{depth:i,bevelEnabled:!0,bevelThickness:1.2,bevelSize:.9,bevelSegments:2,curveSegments:14});return a.rotateX(-Math.PI/2),a}function Cb(){let t=[];t.push(new ue(.01,20));for(let i=1;i<=10;i++){let r=i/10*Math.PI*.5;t.push(new ue(Math.sin(r)*12,8+Math.cos(r)*12))}t.push(new ue(12.4,0)),t.push(new ue(13.2,-8)),t.push(new ue(12.6,-12));let e=new ua(t,22),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getY(i);if(r<-9){let s=Math.atan2(n.getZ(i),n.getX(i));n.setY(i,r+Math.sin(s*6)*2.6)}}return n.needsUpdate=!0,e.computeVertexNormals(),e}function Jf(t,e){let n=new ic({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),n.toneMapping=xa,n.toneMappingExposure=.98,n.shadowMap.enabled=!1,n.outputColorSpace=tn;let i=new Ks;i.background=new st(394506),i.fog=new Js(394506,25e-5);let r=Ab(n);i.environment=r;let s=new un(40,.55,40,3600),a=new dn;i.add(a);let o=new _a(3813448,.42);i.add(o);let l=new pa(16769208,1182746,.42);i.add(l);let c=new cs(16770756,1.55);c.position.set(-140,640,-160),i.add(c);let h=new cs(10467583,.8);h.position.set(240,380,260),i.add(h);let u=new $n(16765066,40,420,1.3);u.position.set(-10,130,270),a.add(u);let d=new $n(9431295,0,260,1.4);d.position.set(Xt(160),70,Wt(290)),a.add(d);let f=new $n(10514687,0,520,1.2);f.position.set(Xt(60),120,Wt(120)),a.add(f);let p=new Bt({color:15265526,metalness:.97,roughness:.1,envMapIntensity:1.5}),_=new Bt({color:12765392,metalness:.9,roughness:.22,envMapIntensity:1.2}),g=new Bt({color:3809298,metalness:.1,roughness:.5}),m=new Bt({color:1839114,metalness:.1,roughness:.55}),x=new Bt({color:14264644,metalness:.9,roughness:.26,envMapIntensity:1.3}),E=new Bt({color:9069602,metalness:.85,roughness:.38,envMapIntensity:1}),S=new Bt({color:2763828,metalness:.78,roughness:.34}),A=new Gn(yn,gn);A.rotateX(-Math.PI/2);let M=new os({color:16777215,roughness:.38,metalness:.05,clearcoat:.3,clearcoatRoughness:.35,envMapIntensity:.12}),y=new fa().load(e,()=>{y.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy())});y.colorSpace=tn,M.map=y;let T=new Ke(A,M);a.add(T);let N=vs([[0,"rgba(0,0,0,0.62)"],[.5,"rgba(0,0,0,0.34)"],[1,"rgba(0,0,0,0)"]]),P=new Bn({map:N,transparent:!0,depthWrite:!1,opacity:.85}),F=new Gn(1,1);F.rotateX(-Math.PI/2);let H=(j,he,We,Le,mt=0,ut=.85,Tt=.12)=>{let Et=new Ke(F,ut===.85?P:new Bn({map:N,transparent:!0,depthWrite:!1,opacity:ut}));return Et.position.set(Xt(j)+2.5,Tt,Wt(he)+3.5),Et.scale.set(We,1,Le),Et.rotation.y=mt,Et.renderOrder=1,a.add(Et),Et},D=new Ke(new sn(yn+44,22,gn+56),m);D.position.set(0,-11.5,4),a.add(D);let G=50,W=16;for(let j of[-1,1]){let he=new Ke(new sn(W,G,gn+36),g);he.position.set(j*(yn/2+W/2-1),G/2-4,2),he.castShadow=!0,a.add(he);let We=new Ke(new sn(W+4,6,gn+38),x);We.position.set(j*(yn/2+W/2-1),G+1,2),a.add(We);let Le=new Ke(new sn(W-4,2.2,gn+38),_);Le.position.set(j*(yn/2+W/2-1),G+5,2),a.add(Le)}let J=new Ke(new sn(yn+W*2,G+6,18),g);J.position.set(0,(G+6)/2-4,-gn/2-8),a.add(J);let X=new Ke(new sn(yn+W*2+4,6,20),x);X.position.set(0,G+1,-gn/2-8),a.add(X);let ne=new Ke(new sn(yn+W*2+6,22,30),m);ne.position.set(0,G-10,gn/2+14),a.add(ne);let q=new Ke(new sn(yn+W*2+8,5,32),x);q.position.set(0,G+2,gn/2+14),a.add(q);let re=new Ke(new sn(yn-2,6,26),S);re.position.set(0,3,gn/2-12),a.add(re);let pe=[[16,16,16,520],[16,520,84,666],[iu,Eb,iu,520],[iu,520,242,666],[344,60,344,740],[16,16,262,16]],we=(j,he,We,Le,mt=13,ut=4)=>{let Tt=Math.hypot(We-j,Le-he),Et=new Ke(new sn(Tt+ut,mt,ut),x);Et.position.set(Xt((j+We)/2),mt/2,Wt((he+Le)/2)),Et.rotation.y=-Math.atan2(Le-he,We-j),Et.castShadow=!0,a.add(Et)};for(let[j,he,We,Le]of pe)we(j,he,We,Le);for(let he=0;he<18;he++){let We=-Math.PI*.5+he/18*(Math.PI*.5-.02),Le=-Math.PI*.5+(he+1)/18*(Math.PI*.5-.02);we(262+Math.cos(We)*84,118+Math.sin(We)*84,262+Math.cos(Le)*84,118+Math.sin(Le)*84)}let qe=[],$=[];Yf.forEach((j,he)=>{let We=new dn;We.position.set(Xt(j.x),.4,Wt(j.y));let Le=Math.round(j.r/2.8),mt=he===0?6.5:5,ut=(he===0||he%2===0?x:E).clone();he===0&&(ut.color.setHex(15120462),ut.roughness=.22);let Tt=new Ke(Rb(j.r,Le,mt),ut);We.add(Tt),H(j.x,j.y,j.r*2.35,j.r*2.35,0,.7,.1);let Et=new Ke(new pn(Math.max(4,j.r*.2),Math.max(4.5,j.r*.23),mt+4,18),E);Et.position.y=(mt+4)/2-.5,Et.castShadow=!0,We.add(Et);let Mt=new Ke(new pn(2.2,2.2,mt+7,10),p);if(Mt.position.y=(mt+7)/2-.5,We.add(Mt),he===0){let Qt=new Ke(new qi(j.r*.78,1.3,8,48),x);Qt.rotation.x=Math.PI/2,Qt.position.y=mt+.8,We.add(Qt)}a.add(We),qe.push(We),$.push(ut)});let Se=[{g:0,off:.4},{g:0,off:3.5},{g:1,off:1.2},{g:2,off:2.2},{g:3,off:.3},{g:4,off:4.1},{g:5,off:2.6},{g:6,off:5},{g:8,off:1.7},{g:9,off:.9},{g:10,off:3.3},{g:12,off:4.4}],De=[];Se.forEach((j,he)=>{let Le=Yf[j.g].r-11,mt=new Bt({color:2830656,metalness:.7,roughness:.3,emissive:1929128,emissiveIntensity:.5}),ut=new Ke(new pn(6.2,6.6,1.6,18),mt);ut.position.set(Math.cos(j.off)*Le,(j.g===0?6.5:5)+.9,Math.sin(j.off)*Le),qe[j.g].add(ut);let Tt=new Ke(new qi(6.6,.8,6,20),x);Tt.rotation.x=Math.PI/2,Tt.position.copy(ut.position),Tt.position.y+=.6,qe[j.g].add(Tt),De.push({mesh:ut,mat:mt,idx:he})});let ze=[];[{x:58,y:92,r:15},{x:112,y:56,r:24},{x:270,y:72,r:15}].forEach(j=>{let he=new dn;he.position.set(Xt(j.x),0,Wt(j.y));let We=new Ke(new pn(j.r+4,j.r+6,4,28),x);We.position.y=2,We.receiveShadow=!0,he.add(We);let Le=new Bt({color:15921386,metalness:.1,roughness:.35,emissive:6962431,emissiveIntensity:.5,transparent:!0,opacity:.92}),mt=new Ke(new pn(j.r*.92,j.r,12,28,1,!0),Le);mt.position.y=10,he.add(mt);let ut=new Bt({color:12159540,metalness:.85,roughness:.25,emissive:3809800,emissiveIntensity:.4}),Tt=new Ke(new pn(j.r*.98,j.r*1.02,4,28),ut);Tt.position.y=18,Tt.castShadow=!0,he.add(Tt);let Et=new Ke(new Ai(j.r*.28,14,10),p);Et.position.y=21,he.add(Et);let Mt=new $n(10514687,10,120,1.5);Mt.position.y=14,he.add(Mt),a.add(he),ze.push({cap:Tt,capMat:ut,skirtMat:Le,light:Mt,base:he})});let Ve=[];[{ax:24,ay:556,bx:64,by:624,side:-1},{ax:302,ay:556,bx:262,by:624,side:1}].forEach(j=>{let he=j.side*16,We=new Xi,Le=[[j.ax+he,j.ay],[j.bx+he,j.by],[j.bx,j.by],[j.ax,j.ay]];We.moveTo(Xt(Le[0][0]),-Wt(Le[0][1]));for(let Fn=1;Fn<Le.length;Fn++)We.lineTo(Xt(Le[Fn][0]),-Wt(Le[Fn][1]));We.closePath();let mt=new pr(We,{depth:9,bevelEnabled:!0,bevelThickness:1,bevelSize:.8,bevelSegments:1});mt.rotateX(-Math.PI/2);let ut=new Bt({color:7217712,metalness:.3,roughness:.32,emissive:3803696,emissiveIntensity:.4}),Tt=new Ke(mt,ut);Tt.position.y=.5,Tt.castShadow=!0,a.add(Tt);let Et=Math.hypot(j.bx-j.ax,j.by-j.ay),Mt=new Bt({color:12071466,roughness:.5,metalness:.05,emissive:4196360,emissiveIntensity:.4}),Qt=new Ke(new pn(4.6,4.6,Et,12),Mt);Qt.position.set(Xt((j.ax+j.bx)/2),11,Wt((j.ay+j.by)/2));let Yt=new U(j.bx-j.ax,0,j.by-j.ay).normalize();Qt.quaternion.setFromUnitVectors(new U(0,1,0),Yt),Qt.castShadow=!0,a.add(Qt);for(let[Fn,v]of[[j.ax,j.ay],[j.bx,j.by]]){let C=new Ke(new pn(3.6,4,18,12),p);C.position.set(Xt(Fn),9,Wt(v)),a.add(C)}let Wn=new $n(16742986,0,120,1.5);Wn.position.set(Xt((j.ax+j.bx)/2+he/2),24,Wt((j.ay+j.by)/2)),a.add(Wn),Ve.push({mat:ut,rubberMat:Mt,light:Wn})});let Ye=[],lt=[];for(let j=0;j<2;j++){let he=new dn,We=new Bt({color:15909198,metalness:.25,roughness:.32,emissive:3810308,emissiveIntensity:.35}),Le=new Ke(Zf(56),We);Le.position.y=1,Le.castShadow=!0,he.add(Le);let mt=new Ke(Zf(56,9.4,5.9,4),new Bt({color:16052194,roughness:.55}));mt.position.y=4.5,mt.scale.set(1,1,1),he.add(mt);let ut=new Ke(new pn(3.2,3.2,16,12),p);ut.position.y=8,he.add(ut),a.add(he),Ye.push(he),lt.push(We)}let ct=new dn,te=new Ke(new pn(3.2,3.2,22,12),_);te.rotation.x=Math.PI/2,te.position.y=6,ct.add(te);let me=new Ke(new pn(6,6,6,14),new Bt({color:13120044,roughness:.4}));me.rotation.x=Math.PI/2,me.position.set(0,6,12),ct.add(me),ct.position.set(Xt(Tb),0,Wt(730)),a.add(ct);let de=[],Ie=vs([[0,"rgba(0,0,0,0.7)"],[.55,"rgba(0,0,0,0.3)"],[1,"rgba(0,0,0,0)"]]),be=[],et=[],k=new Ai(_s,28,20),oe=new Gn(_s*3.2,_s*3.2);oe.rotateX(-Math.PI/2);let Ee=new qi(_s+3.5,1.1,6,24);Ee.rotateX(Math.PI/2);for(let j=0;j<ru;j++){let he=new Ke(k,p);he.castShadow=!0,he.visible=!1,a.add(he),de.push(he);let We=new Ke(oe,new Bn({map:Ie,transparent:!0,depthWrite:!1,opacity:.8}));We.visible=!1,a.add(We),be.push(We);let Le=new Ke(Ee,new Bn({color:7920895,transparent:!0,opacity:.9,depthWrite:!1}));Le.visible=!1,a.add(Le),et.push(Le)}let Be=vs([[0,"rgba(190,250,255,0.9)"],[.4,"rgba(120,220,255,0.35)"],[1,"rgba(80,180,255,0)"]]),I=vs([[0,"rgba(236,217,255,0.9)"],[.4,"rgba(170,120,255,0.35)"],[1,"rgba(120,80,255,0)"]]),xt=Cb(),tt=j=>{let he=new dn,We=new Bt({color:j?14468351:13170431,emissive:j?8015103:3983615,emissiveIntensity:.9,transparent:!0,opacity:.72,roughness:.3,metalness:0,depthWrite:!1,side:Ln}),Le=new Ke(xt,We);he.add(Le);let mt=new Bt({color:1054760,emissive:j?14201087:10483455,emissiveIntensity:2.2});for(let Et of[-4.4,4.4]){let Mt=new Ke(new Ai(2.3,10,8),mt);Mt.position.set(Et,11,10.4),Mt.scale.set(1,1.35,.6),he.add(Mt)}let ut=new dr(new Hi({map:j?I:Be,transparent:!0,depthWrite:!1,blending:yr,opacity:.75}));ut.scale.set(58,64,1),ut.position.y=4,he.add(ut);let Tt=new $n(j?11567359:7397631,30,150,1.4);return Tt.position.y=16,he.add(Tt),he.visible=!1,a.add(he),{grp:he,mat:We}},yt=tt(!1),ce=tt(!0),ht=new dn,Ge=new Bt({color:16769258,emissive:16752576,emissiveIntensity:.7,transparent:!0,opacity:.85,depthWrite:!1,side:Ln});ht.add(new Ke(xt,Ge));let $e=new Bt({color:2101272,emissive:16777215,emissiveIntensity:.6});for(let j of[-4.4,4.4]){let he=new Ke(new Ai(2.4,10,8),$e);he.position.set(j,11,10.4),he.scale.set(1,1.3,.6),ht.add(he)}let w=new Bn({color:16740250,transparent:!0,opacity:.7});for(let j of[-7.5,7.5]){let he=new Ke(new Ai(2.2,8,6),w);he.position.set(j,6.5,9.6),he.scale.set(1,.7,.4),ht.add(he)}ht.visible=!1,a.add(ht);let b=vs([[0,"rgba(200,255,120,0.95)"],[.45,"rgba(139,232,60,0.55)"],[1,"rgba(94,196,40,0)"]]),B=[];for(let j=0;j<su;j++){let he=new dr(new Hi({map:b,transparent:!0,depthWrite:!1,opacity:.9,toneMapped:!1}));he.visible=!1,a.add(he),B.push(he)}let ie=new dn;ie.position.set(Xt(Mr.x),0,Wt(Mr.y));let ee=new Bt({color:328456,roughness:.8,metalness:.1}),fe=new Ke(new pn(Mr.r,Mr.r,1.2,32),ee);fe.position.y=.4,ie.add(fe);let _e=new Ke(new qi(Mr.r+1.5,2.2,8,36),x);_e.rotation.x=Math.PI/2,_e.position.y=1.6,ie.add(_e);let Y=(()=>{let j=document.createElement("canvas");j.width=128,j.height=128;let he=j.getContext("2d");he.clearRect(0,0,128,128);for(let Le=0;Le<3;Le++){he.beginPath();for(let mt=0;mt<=40;mt++){let ut=mt/40,Tt=Le*(Math.PI*2/3)+ut*4.2,Et=6+ut*52,Mt=64+Math.cos(Tt)*Et,Qt=64+Math.sin(Tt)*Et;mt===0?he.moveTo(Mt,Qt):he.lineTo(Mt,Qt)}he.strokeStyle=Le===1?"rgba(190,140,255,0.9)":"rgba(125,255,170,0.9)",he.lineWidth=6,he.shadowColor="#8dffb0",he.shadowBlur=8,he.stroke()}return new Vi(j)})(),Z=new Ke(new Gn(Mr.r*2,Mr.r*2),new Bn({map:Y,transparent:!0,depthWrite:!1,blending:yr,opacity:.85}));Z.rotation.x=-Math.PI/2,Z.position.y=1.3,ie.add(Z);let ve=vs([[0,"rgba(160,255,190,0.8)"],[.5,"rgba(150,100,255,0.3)"],[1,"rgba(80,40,160,0)"]]),Pe=new dr(new Hi({map:ve,transparent:!0,depthWrite:!1,blending:yr,opacity:.6}));Pe.scale.set(70,70,1),Pe.position.y=8,ie.add(Pe);let R=new $n(8257450,18,130,1.5);R.position.y=18,ie.add(R),a.add(ie);let L=null,K=null,se=j=>{if(L)return;L=new Vi(j),L.colorSpace=tn,L.generateMipmaps=!1,L.minFilter=nn,L.magFilter=nn;let he=new Gn(yn,gn);he.rotateX(-Math.PI/2);let We=new Bn({map:L,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});K=new Ke(he,We),K.position.y=0,K.renderOrder=999,a.add(K)},ge=new Gn(yn+6,gn+10);ge.rotateX(-Math.PI/2);let ye=new Ke(ge,new os({color:14477567,transparent:!0,opacity:.02,roughness:.06,metalness:.1,envMapIntensity:.4,depthWrite:!1}));ye.position.y=52,a.add(ye);let Ne=390,ae=700,rt=new U(0,-6,34),Fe=(j,he)=>{Ne=Math.max(1,j),ae=Math.max(1,he);let We=Ne/ae;n.setSize(Ne,ae,!1),s.aspect=We;let Le=27*(Math.PI/180),mt=s.fov*Math.PI/180,ut=Math.tan(mt/2),Tt=ut*We,Mt=(gn/2+26)*Math.cos(Le)/ut+30,Qt=(yn/2+24)/Tt+gn/2*Math.sin(Le),Yt=Math.max(Mt,Qt)*.93;s.position.set(0,Math.cos(Le)*Yt,rt.z+Math.sin(Le)*Yt),s.lookAt(rt),s.updateProjectionMatrix(),s.updateMatrixWorld()},le=new U,dt=(j,he,We=12)=>(le.set(Xt(j),We,Wt(he)),a.localToWorld(le),le.project(s),{sx:(le.x*.5+.5)*Ne,sy:(-le.y*.5+.5)*ae}),Gt=new va,En=new Rn(new U(0,1,0),0),Ls=new ue,Di=new U,Ac=(j,he)=>(Ls.set(j/Ne*2-1,-(he/ae)*2+1),Gt.setFromCamera(Ls,s),Gt.ray.intersectPlane(En,Di)?(a.worldToLocal(Di),{x:Di.x+yn/2,y:Di.z+gn/2}):null),Ds=new st,Ya=new st(9406168);return{resize:Fe,render:(j,he,We)=>{let Le=Math.max(0,Math.min(1,j.nightBlend||0)),mt=j.ghost?1:0;j.shakeT>0?a.position.set(j.shakeX||0,0,j.shakeY||0):a.position.set(0,0,0);let ut=.5+.5*Math.sin(he*3.1);o.color.setHex(Le>.01?2759242:3813448),o.intensity=.42-Le*.2,l.intensity=.42-Le*.2,c.intensity=1.55-Le*1.05,c.color.setHex(Le>.5?10128639:16770756),h.color.setHex(Le>.5?8015103:10467583),h.intensity=.8+Le*.6,f.intensity=Le*(70+ut*30),d.intensity=mt*(60+ut*40)+Le*20,u.intensity=40-Le*18,n.toneMappingExposure=.98-Le*.22,i.background.setRGB(.024+Le*.02,.02,.04+Le*.05),M.color.setRGB(1-Le*.35,1-Le*.4,1-Le*.1+mt*0),Ds.setHex(14264644).lerp(Ya,Le*.6),x.color.copy(Ds);for(let v=0;v<qe.length;v++){let C=j.angles[v]||0;v===j.jamGear&&(C+=Math.sin(he*38)*.035),qe[v].rotation.y=-C}for(let v of De){let C=j.balls.some(z=>z.stuck===v.idx);v.mat.emissiveIntensity=C?2.2:.45+.25*Math.sin(he*4+v.idx)}let Tt=j.goldenT>0;ze.forEach((v,C)=>{let z=j.bumpers[C],O=z?Math.min(1,z.flash*7):0,V=.5+.25*Math.sin(he*4+C*2);v.skirtMat.emissive.setHex(O>.15?16765562:Tt?16760864:Le>.5?9063679:6962431),v.skirtMat.emissiveIntensity=.45+V*.35+O*3.4,v.capMat.emissiveIntensity=.35+O*2.4,v.cap.position.y=18-O*3,v.light.intensity=8+V*8+O*160,v.light.color.setHex(O>.15?16769162:Le>.5?10120447:11570431)}),Ve.forEach((v,C)=>{let z=j.slings[C],O=z?Math.min(1,z.flash*6):0;v.rubberMat.emissiveIntensity=.4+O*3,v.mat.emissiveIntensity=.4+O*2,v.light.intensity=O*90});let Et=[j.left,j.right];for(let v=0;v<2;v++){let C=Et[v],z=Ye[v];z.position.set(Xt(C.px),0,Wt(C.py)),z.rotation.y=-C.a;let O=v===0?j.keys.left||j.ptr.left:j.keys.right||j.ptr.right;lt[v].emissiveIntensity=O?.9:.35}ct.position.z=Wt(730+j.plunger*8);let Mt=0;for(let v of j.balls){if(v.cannon)continue;if(Mt>=ru)break;let C=de[Mt];C.visible=!0,C.position.set(Xt(v.x),_s+.6,Wt(v.y));let z=be[Mt];z.visible=!0,z.position.set(Xt(v.x)+2,.35,Wt(v.y)+3);let O=et[Mt];O.visible=v.stuck>=0||!!v.carried,O.position.set(Xt(v.x),_s+.6,Wt(v.y)),O.material.color.setHex(v.carried?12517375:7920895),Mt++}for(;Mt<ru;Mt++)de[Mt].visible=!1,be[Mt].visible=!1,et[Mt].visible=!1;let Qt=(v,C)=>{if(!C){v.grp.visible=!1;return}v.grp.visible=!0;let z=C.phase==="fade"?Math.max(0,1-C.t/.6):Math.min(1,C.age/.25);v.mat.opacity=.72*z;let O=Math.sin(he*5+C.age)*2.2;v.grp.position.set(Xt(C.x),20+O+(C.held?6:0),Wt(C.y));let V=C.x-C.px;v.grp.rotation.y=V<-.2?-.5:V>.2?.5:0,v.grp.rotation.z=Math.sin(he*3+C.age)*.08,v.grp.rotation.x=.62,v.grp.scale.setScalar(C.held?1.5:1.35)};Qt(yt,j.ghost),Qt(ce,j.ghost2);let Yt=j.fartGhost,Wn=0;if(Yt){let v=Yt.t>3.8?Math.max(0,1-(Yt.t-3.8)/1):1;if(Yt.travel<=ac+.25){let C=wb(Yt.travel),z=Math.min(1,Yt.t/.12),O=Yt.travel>ac?Math.max(0,1-(Yt.travel-ac)/.25):1;ht.visible=z*O>.02,ht.position.set(Xt(C.x),26+Math.sin(he*9)*1.5,Wt(C.y)),ht.rotation.z=Yt.freeze>0?.1:-.25,ht.rotation.x=.62,ht.scale.setScalar(Yt.freeze>0?1.6:1.4),Ge.opacity=.88*z*O}else ht.visible=!1;for(let C of Yt.puffs){if(Wn>=su)break;let z=Math.min(1,(C.life-C.age)/.5)*Math.min(1,C.age/.08+.3),O=B[Wn++];O.visible=!0;let V=Math.sin(Yt.t*5+C.wob)*2;O.position.set(Xt(C.x+V),16+C.r*.3,Wt(C.y));let xe=1+C.age*.6;O.scale.set(C.r*3.2*xe,C.r*3.2*xe,1),O.material.opacity=.75*z*v}}else ht.visible=!1;for(;Wn<su;Wn++)B[Wn].visible=!1;Z.rotation.z=-he*2.4;let Fn=j.holeFlash||0;Pe.material.opacity=.45+Fn*.5+.1*Math.sin(he*3),R.intensity=16+Fn*80+(j.holeDrag?30:0)+Le*14,We&&(se(We),L&&(L.needsUpdate=!0)),n.render(i,s)},unproject:Ac,projectPoint:dt,dispose:()=>{n.dispose(),r.dispose()}}}var h2=globalThis.Audio,u2=globalThis.Avatar,d2=globalThis.AvatarStack,f2=globalThis.Await,p2=globalThis.BackToTop,m2=globalThis.Bars,Pb=globalThis.BulletList,g2=globalThis.Button,y2=globalThis.CalendarHeatmap,Ib=globalThis.Callout,_2=globalThis.CardCarousel,v2=globalThis.CardGrid,b2=globalThis.Checkbox,x2=globalThis.Checklist,S2=globalThis.CodeBlock,M2=globalThis.ColumnSeries,T2=globalThis.Columns,E2=globalThis.Confirm,w2=globalThis.ConfirmButton,A2=globalThis.DayView,R2=globalThis.Diagram,C2=globalThis.Divider,P2=globalThis.Equation,I2=globalThis.Floating,L2=globalThis.Footnote,D2=globalThis.Frac,N2=globalThis.Fragment,F2=globalThis.Gallery,U2=globalThis.Grid,O2=globalThis.Heatmap,k2=globalThis.Image,B2=globalThis.Input,G2=globalThis.Legend,H2=globalThis.LineChart,z2=globalThis.LinkButton,V2=globalThis.LinkCards,W2=globalThis.MapView,X2=globalThis.Matrix2x2,q2=globalThis.Metrics,Y2=globalThis.MonthView,Z2=globalThis.NumberedList,Kf=globalThis.Page,J2=globalThis.PageHero,K2=globalThis.PageMeta,$2=globalThis.Paren,j2=globalThis.PhotoStrip,Q2=globalThis.Pie,eE=globalThis.Pow,tE=globalThis.ProductCard,nE=globalThis.ProductRows,iE=globalThis.Properties,rE=globalThis.ProsCons,sE=globalThis.Quote,aE=globalThis.RatingSummary,oE=globalThis.ReplyButton,$f=globalThis.Rows,lE=globalThis.Scatter,jf=globalThis.Section,cE=globalThis.Segmented,hE=globalThis.Select,uE=globalThis.Sequence,dE=globalThis.SourceStamp,fE=globalThis.Sqrt,pE=globalThis.StackedBars,mE=globalThis.Stamp,gE=globalThis.Status,yE=globalThis.Stepper,Lb=globalThis.Steps,_E=globalThis.Suggestions,vE=globalThis.Sum,bE=globalThis.SvgArrow,xE=globalThis.Table,SE=globalThis.TableOfContents,Db=globalThis.Text,ME=globalThis.TextLink,au=globalThis.Toggle,TE=globalThis.Venn,EE=globalThis.Video,wE=globalThis.WatchCard,AE=globalThis.WeekView,RE=globalThis.YearInReview,CE=globalThis.computeDAGLayout,PE=globalThis.definePage,IE=globalThis.refreshSources,LE=globalThis.useCallback,La=globalThis.useEffect,oc=globalThis.useGrokTheme,DE=globalThis.useMemo,NE=globalThis.useReducer,ti=globalThis.useRef,FE=globalThis.useSource,_n=globalThis.useState;var Q=Uu(ou()),Xe={ctx:null,master:null,noise:null,enabled:!0,unlocked:!1,log:[],last:{}};function Dp(){if(Xe.ctx)return Xe.ctx;let t=globalThis,e=t.AudioContext||t.webkitAudioContext;if(!e)return null;try{let n=new e,i=n.createGain();i.gain.value=Xe.enabled?.55:0;let r=n.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=6,i.connect(r),r.connect(n.destination);let s=Math.floor(n.sampleRate*1),a=n.createBuffer(1,s,n.sampleRate),o=a.getChannelData(0);for(let l=0;l<s;l++)o[l]=Math.random()*2-1;Xe.ctx=n,Xe.master=i,Xe.noise=a}catch{return null}return Xe.ctx}function Da(){let t=Dp();if(t){if(t.state!=="running")try{let e=t.resume();e&&typeof e.then=="function"&&e.then(()=>{Xe.unlocked=t.state==="running"}).catch(()=>{})}catch{}try{let e=t.createBuffer(1,1,22050),n=t.createBufferSource();n.buffer=e,n.connect(t.destination),n.start(0)}catch{}Xe.unlocked=t.state==="running"}}var Mu=.12,Mc=t=>440*Math.pow(2,(t-69)/12),Ze={bus:null,calliopeBus:null,organBus:null,timer:null,running:!1,nextTime:0,step:0,mode:"calliope",starts:0,stops:0,notes:0},Ub=[48,45,41,43,48,45,41,43],Ob=[!1,!0,!1,!1,!1,!0,!1,!1],kb=[[76,0,79,76,72,0,74,76],[72,0,76,81,79,76,0,0],[77,0,81,77,72,74,76,77],[74,0,79,83,81,79,74,71],[76,79,84,79,76,0,79,81],[81,79,76,72,76,0,74,72],[77,76,74,72,74,0,77,81],[79,0,74,0,71,74,79,0]],Bb=[45,41,48,40,45,41,38,40],Gb=[!0,!1,!1,!1,!0,!1,!0,!1],np=[[76,72],[77,76],[76,79],[71,68],[76,81],[77,72],[74,77],[76,68]];function Hb(){let t=Xe.ctx;return!t||!Xe.master?null:(Ze.bus||(Ze.bus=t.createGain(),Ze.bus.gain.value=Mu,Ze.bus.connect(Xe.master),Ze.calliopeBus=t.createGain(),Ze.calliopeBus.gain.value=1,Ze.calliopeBus.connect(Ze.bus),Ze.organBus=t.createGain(),Ze.organBus.gain.value=0,Ze.organBus.connect(Ze.bus)),Ze.bus)}function Wa(t,e,n,i,r,s,a){let o=t.createGain();return o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(a,n+i),o.gain.setValueAtTime(a,n+i+r),o.gain.exponentialRampToValueAtTime(1e-4,n+i+r+s),o.connect(e),o}function zb(t,e,n,i,r){let s=Ze.calliopeBus,a=Mc(e),o=Wa(t,s,n,.02,i*.6,i*.4+.05,r),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3200,l.Q.value=.8,l.connect(o);let c=t.createOscillator();c.type="sine",c.frequency.value=5.4;let h=t.createGain();h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(a*.008,n+.12),c.connect(h);for(let p of[-7,7]){let _=t.createOscillator();_.type="triangle",_.frequency.value=a,_.detune.value=p,h.connect(_.detune),_.connect(l),_.start(n),_.stop(n+i+.12)}let u=t.createOscillator();u.type="square",u.frequency.value=a*2;let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=2200;let f=t.createGain();f.gain.value=.12,u.connect(d),d.connect(f),f.connect(o),u.start(n),u.stop(n+i+.12),c.start(n),c.stop(n+i+.12),Ze.notes++}function bs(t,e,n,i){let r=Mc(e),s=Wa(t,Ze.calliopeBus,n,.005,.02,.22,i),a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,n),a.frequency.exponentialRampToValueAtTime(220,n+.24),a.connect(s);for(let[o,l]of[["triangle",.8],["sine",.6]]){let c=t.createOscillator();c.type=o,c.frequency.value=o==="sine"?r/2:r;let h=t.createGain();h.gain.value=l,c.connect(h),h.connect(a),c.start(n),c.stop(n+.3)}Ze.notes++}function Vb(t,e,n,i){if(!Xe.noise)return;let r=t.createBufferSource();r.buffer=Xe.noise;let s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=n?2400:1500,s.Q.value=9;let a=Wa(t,Ze.calliopeBus,e,.001,.004,.045,i);r.connect(s),s.connect(a),r.start(e),r.stop(e+.07),Ze.notes++}function Na(t,e,n,i,r,s=!1){let a=Ze.organBus,o=Wa(t,a,n,s?.08:.05,i*.8,.25,r),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=s?600:2600,l.connect(o);for(let c of e){let h=Mc(c);for(let[u,d,f]of[[1,"sine",.7],[2,"triangle",.28],[3,"sine",.1],[4,"sine",.08]]){if(s&&u>2)continue;let p=t.createOscillator();p.type=d,p.frequency.value=h*u;let _=t.createGain();_.gain.value=f/e.length,p.connect(_),_.connect(l),p.start(n),p.stop(n+i+.35)}}Ze.notes++}function ip(t,e,n){let i=Mc(e),r=Wa(t,Ze.organBus,n,.01,.05,1.6,.16);for(let[s,a]of[[1,1],[2.76,.3],[5.4,.12]]){let o=t.createOscillator();o.type="sine",o.frequency.value=i*s;let l=t.createGain();l.gain.value=a,o.connect(l),l.connect(r),o.start(n),o.stop(n+1.8)}Ze.notes++}function Wb(t,e,n,i){let r=Xe.ctx,s=Math.floor(e/16),a=e%16;if(Ze.mode==="calliope"){let o=Ub[s],l=Ob[s];if(a%2===0){let h=kb[s][a/2];h&&zb(r,h,n,i*1.7,.5)}a%4===0&&Vb(r,n,a/4%2===0,a===0?.55:.4);let c=o+7;a===0?bs(r,o,n,.7):a===4?bs(r,c,n,.55):a===6?bs(r,c+(l?3:4),n,.3):a===8?bs(r,o+12,n,.6):a===12?bs(r,c,n,.55):a===14&&bs(r,o+(s%2===1?11:12),n,.32)}else{let o=Bb[s],l=Gb[s],c=o+(l?3:4);if(a===0&&(Na(r,[o+12,c+12,o+19],n,i*15,.55),Na(r,[o-12,o-12+12],n,i*15,.6,!0)),a===8){let h=np[s][1];Na(r,[h],n,i*7,.5)}a===0&&Na(r,[np[s][0]],n,i*7,.5),a===8&&Na(r,[o-12],n,i*6,.35,!0),(s===3||s===7)&&a===12&&ip(r,s===3?88:87,n),s===5&&a===4&&ip(r,84,n)}}function rp(t){let e=Xe.ctx,n=t();if(!e||!n||!Ze.running)return;let i=n.midnightT>0?"organ":"calliope";if(i!==Ze.mode){Ze.mode=i;let o=e.currentTime,l=Ze.calliopeBus,c=Ze.organBus;l.gain.cancelScheduledValues(o),c.gain.cancelScheduledValues(o),l.gain.setTargetAtTime(i==="calliope"?1:0,o,.25),c.gain.setTargetAtTime(i==="organ"?1:0,o,.25)}let r=Math.max(1,Math.min(2.2,n.speed||1)),a=60/Math.min(150,116*(1+(r-1)*.45))/4;for(Ze.nextTime<e.currentTime-.2&&(Ze.nextTime=e.currentTime+.05);Ze.nextTime<e.currentTime+.15;)Wb(n,Ze.step,Ze.nextTime,a),Ze.nextTime+=a,Ze.step=(Ze.step+1)%128}function Xb(t){if(Ze.running)return;let e=Xe.ctx;if(!e||e.state!=="running"||!Xe.enabled)return;let n=Hb();!n||!e||(n.gain.cancelScheduledValues(e.currentTime),n.gain.setValueAtTime(Mu,e.currentTime),Ze.running=!0,Ze.starts++,Ze.nextTime=e.currentTime+.06,Ze.timer=setInterval(()=>rp(t),30),rp(t))}function Tu(){Ze.timer!==null&&(clearInterval(Ze.timer),Ze.timer=null),Ze.running&&Ze.stops++,Ze.running=!1;let t=Xe.ctx;if(t&&Ze.bus){let e=t.currentTime;Ze.bus.gain.cancelScheduledValues(e),Ze.bus.gain.setTargetAtTime(0,e,.05);let n=Ze.bus;setTimeout(()=>{Ze.running||(n.gain.cancelScheduledValues(t.currentTime),n.gain.setValueAtTime(Mu,t.currentTime))},400)}}function qb(t,e){Xe.enabled&&t.timerStarted&&t.phase!=="over"?Xb(e):Ze.running&&Tu()}globalThis.__pinMusic=Ze;function Yb(t){Xe.enabled=t,Xe.master&&Xe.ctx&&Xe.master.gain.setTargetAtTime(t?.55:0,Xe.ctx.currentTime,.02),t||Tu()}function je(t,e,n,i,r,s,a,o){if(!Xe.master)return;let l=t.createOscillator();l.type=e,o?.detune&&(l.detune.value=o.detune),l.frequency.setValueAtTime(Math.max(20,n),r),i!==n&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),r+s);let c=t.createGain(),h=o?.attack??.003;c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(a,r+h),c.gain.exponentialRampToValueAtTime(1e-4,r+s),l.connect(c),c.connect(Xe.master),l.start(r),l.stop(r+s+.02)}function Dt(t,e,n,i,r,s,a,o=1){if(!Xe.master||!Xe.noise)return;let l=t.createBufferSource();l.buffer=Xe.noise;let c=t.createBiquadFilter();c.type=r,c.Q.value=o,c.frequency.setValueAtTime(Math.max(20,s),e),a!==s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let h=t.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(i,e+.002),h.gain.exponentialRampToValueAtTime(1e-4,e+n),l.connect(c),c.connect(h),h.connect(Xe.master),l.start(e),l.stop(e+n+.02)}function mi(t,e,n,i,r){je(t,"sine",n,n,e,i,r),je(t,"sine",n*2.76,n*2.76,e,i*.55,r*.35),je(t,"sine",n*5.4,n*5.4,e,i*.3,r*.15)}function ot(t){if(Xe.log.push(t),Xe.log.length>300&&Xe.log.splice(0,Xe.log.length-300),!Xe.enabled)return;let e=Xe.ctx;if(!e||e.state!=="running")return;let n=e.currentTime,r={bumper:.04,bumperGhost:.04,thunk:.05,knock:.05,scoop:.05,sling:.05,pendulum:.06}[t]??0;if(r&&Xe.last[t]!==void 0&&n-Xe.last[t]<r)return;Xe.last[t]=n;let s=n+.005;switch(t){case"flipper":Dt(e,s,.016,.85,"bandpass",2500,1900,1.1),je(e,"sine",140,65,s,.055,.75),je(e,"triangle",150,70,s,.05,.3),je(e,"sine",620,600,s,.02,.09);break;case"flipperReturn":Dt(e,s,.01,.3,"bandpass",2200,1700,1.2),je(e,"sine",118,96,s,.035,.26);break;case"launch":Dt(e,s,.08,.35,"bandpass",900,400,1),je(e,"sine",140,70,s,.1,.3);break;case"bumper":Dt(e,s,.03,.35,"highpass",2500,2500),mi(e,s,1180,.22,.28),je(e,"triangle",420,180,s,.08,.25);break;case"bumperGhost":Dt(e,s,.03,.28,"highpass",1800,1800),mi(e,s,740,.32,.28),mi(e,s+.01,784,.3,.12),je(e,"triangle",260,120,s,.1,.22);break;case"sling":Dt(e,s,.05,.3,"bandpass",1400,700,1.5),je(e,"square",300,150,s,.06,.08);break;case"thunk":Dt(e,s,.035,.45,"bandpass",1100,600,3),je(e,"sine",330,150,s,.09,.35),je(e,"sine",1320,1200,s,.05,.08);break;case"knock":Dt(e,s,.03,.5,"highpass",3200,3200),je(e,"sine",2600,2300,s,.07,.18),je(e,"sine",3900,3600,s,.05,.1),je(e,"triangle",520,300,s,.05,.15);break;case"gearStop":for(let a=0;a<4;a++)Dt(e,s+a*.055,.025,.3-a*.04,"bandpass",2200-a*250,1500,4);je(e,"triangle",160,70,s+.2,.12,.25);break;case"gearResume":je(e,"triangle",90,150,s,.12,.25);for(let a=0;a<3;a++)Dt(e,s+.05+a*.05,.022,.22,"bandpass",1600+a*250,1800,4);break;case"ghost":{Dt(e,s,.9,.35,"bandpass",400,2800,6),Dt(e,s+.25,.8,.25,"bandpass",2600,500,6),je(e,"sine",520,1040,s,.5,.08),je(e,"sine",530,1060,s,.5,.06);break}case"scoop":je(e,"sine",1760,1760,s,.12,.12),je(e,"sine",2349,2349,s+.04,.12,.1),je(e,"sine",2794,2794,s+.08,.14,.08);break;case"knocker":Dt(e,s,.05,.95,"bandpass",1500,500,.8),je(e,"triangle",220,70,s,.09,.7),je(e,"sine",95,55,s,.14,.55),Dt(e,s+.07,.03,.35,"bandpass",2200,900,1);break;case"nudge":je(e,"sine",120,45,s,.18,.7),Dt(e,s,.07,.4,"lowpass",600,200);break;case"danger":je(e,"square",150,150,s,.12,.12),je(e,"square",150,150,s+.17,.12,.12);break;case"tilt":je(e,"sawtooth",110,100,s,.55,.16),je(e,"square",165,150,s,.55,.1),Dt(e,s,.3,.3,"lowpass",500,150);break;case"tiltClear":je(e,"sine",440,440,s,.1,.14),je(e,"sine",660,660,s+.1,.14,.14);break;case"midnight":mi(e,s,392,1.2,.22),mi(e,s+.35,311,1.4,.22),je(e,"sine",98,98,s,1.2,.12);break;case"pendulum":Dt(e,s,.02,.4,"highpass",3e3,3e3),je(e,"sine",1800,1500,s,.05,.12);break;case"jam":Dt(e,s,.05,.5,"bandpass",2600,1400,5),je(e,"square",620,540,s,.07,.07);for(let a=0;a<5;a++)Dt(e,s+.1+a*.06,.025,.22-a*.03,"bandpass",3e3-a*200,2200,6);break;case"wrench":Dt(e,s,.03,.6,"highpass",2800,2800),je(e,"sine",2100,1700,s,.12,.22),je(e,"sine",3150,2900,s,.08,.12),je(e,"triangle",380,200,s,.08,.2);break;case"skill":je(e,"sine",1319,1319,s,.14,.16),je(e,"sine",1661,1661,s+.07,.14,.16),je(e,"sine",2093,2093,s+.14,.3,.16),mi(e,s+.14,2637,.4,.08);break;case"trapOpen":Dt(e,s,.35,.25,"bandpass",700,1800,3),je(e,"triangle",180,320,s,.3,.14);break;case"cannonCharge":Dt(e,s,.6,.35,"bandpass",300,2400,4),je(e,"sawtooth",90,300,s,.65,.08);break;case"cannonShot":Dt(e,s,.25,.8,"lowpass",1800,200),je(e,"sine",160,45,s,.3,.6),je(e,"triangle",600,200,s,.1,.2);break;case"fart":{let o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(135,s),o.frequency.exponentialRampToValueAtTime(52,s+.7);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(28,s),l.frequency.linearRampToValueAtTime(19,s+.7);let c=e.createGain();c.gain.setValueAtTime(26,s),c.gain.linearRampToValueAtTime(9,s+.7),l.connect(c),c.connect(o.frequency);let h=e.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.5,s+.015),h.gain.setValueAtTime(.5,s+.4),h.gain.exponentialRampToValueAtTime(1e-4,s+.7);let u=e.createGain();u.gain.setValueAtTime(.2,s),l.connect(u),u.connect(h.gain);let d=e.createBiquadFilter();if(d.type="lowpass",d.frequency.setValueAtTime(1400,s),d.frequency.exponentialRampToValueAtTime(420,s+.7),d.Q.value=2.5,o.connect(d),d.connect(h),h.connect(Xe.master),o.start(s),o.stop(s+.7+.05),l.start(s),l.stop(s+.7+.05),Xe.noise){let E=e.createBufferSource();E.buffer=Xe.noise;let S=e.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(350,s),S.frequency.exponentialRampToValueAtTime(240,s+.7),S.Q.value=2.2;let A=e.createGain();A.gain.setValueAtTime(1e-4,s);for(let M=0;M<14;M++){let y=s+M*.045;A.gain.linearRampToValueAtTime(M%2===0?.55:.12,y+.012),A.gain.linearRampToValueAtTime(M%2===0?.18:.4,y+.034)}A.gain.exponentialRampToValueAtTime(1e-4,s+.7),E.connect(S),S.connect(A),A.connect(Xe.master),E.start(s),E.stop(s+.7+.05)}let f=s+.72,p=e.createOscillator();p.type="sawtooth",p.frequency.setValueAtTime(210,f),p.frequency.exponentialRampToValueAtTime(120,f+.2);let _=e.createOscillator();_.type="sine",_.frequency.setValueAtTime(34,f);let g=e.createGain();g.gain.setValueAtTime(30,f),_.connect(g),g.connect(p.frequency);let m=e.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.linearRampToValueAtTime(.38,f+.015),m.gain.exponentialRampToValueAtTime(1e-4,f+.22);let x=e.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(1600,f),x.Q.value=3,p.connect(x),x.connect(m),m.connect(Xe.master),p.start(f),p.stop(f+.25),_.start(f),_.stop(f+.25),Dt(e,f,.12,.3,"bandpass",420,300,2.2);break}case"ghostCatch":{let o=e.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.42,s+.05),o.gain.setValueAtTime(.42,s+.26),o.gain.exponentialRampToValueAtTime(1e-4,s+.48),o.connect(Xe.master);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(7,s),l.frequency.linearRampToValueAtTime(6.2,s+.48);let c=e.createGain();c.gain.setValueAtTime(22,s),c.gain.linearRampToValueAtTime(38,s+.48),l.connect(c);for(let[h,u,d]of[["sine",.75,0],["triangle",.3,7]]){let f=e.createOscillator();f.type=h,f.detune.value=d,f.frequency.setValueAtTime(520,s),f.frequency.exponentialRampToValueAtTime(740,s+.17),f.frequency.exponentialRampToValueAtTime(360,s+.48),c.connect(f.frequency);let p=e.createGain();p.gain.value=u,f.connect(p),p.connect(o),f.start(s),f.stop(s+.48+.05)}if(l.start(s),l.stop(s+.48+.05),Xe.noise){let h=e.createBufferSource();h.buffer=Xe.noise;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.setValueAtTime(1400,s),u.frequency.exponentialRampToValueAtTime(2600,s+.17),u.frequency.exponentialRampToValueAtTime(900,s+.48);let d=e.createGain();d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(.16,s+.08),d.gain.exponentialRampToValueAtTime(1e-4,s+.48),h.connect(u),u.connect(d),d.connect(Xe.master),h.start(s),h.stop(s+.48+.05)}break}case"megaFart":{je(e,"sine",90,32,s,.45,.7),Dt(e,s,.2,.5,"lowpass",300,60);let o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(82,s),o.frequency.exponentialRampToValueAtTime(30,s+1.3);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(19,s),l.frequency.linearRampToValueAtTime(11,s+1.3);let c=e.createGain();c.gain.setValueAtTime(20,s),c.gain.linearRampToValueAtTime(6,s+1.3),l.connect(c),c.connect(o.frequency);let h=e.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.62,s+.02),h.gain.setValueAtTime(.62,s+.85),h.gain.exponentialRampToValueAtTime(1e-4,s+1.3);let u=e.createGain();u.gain.setValueAtTime(.26,s),l.connect(u),u.connect(h.gain);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(700,s),d.frequency.exponentialRampToValueAtTime(180,s+1.3),d.Q.value=3,o.connect(d),d.connect(h),h.connect(Xe.master),o.start(s),o.stop(s+1.3+.05),l.start(s),l.stop(s+1.3+.05);let f=e.createOscillator();f.type="square",f.frequency.setValueAtTime(41,s),f.frequency.exponentialRampToValueAtTime(22,s+1.3);let p=e.createGain();p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(.22,s+.03),p.gain.setValueAtTime(.22,s+.8),p.gain.exponentialRampToValueAtTime(1e-4,s+1.3);let _=e.createBiquadFilter();if(_.type="lowpass",_.frequency.value=140,f.connect(_),_.connect(p),p.connect(Xe.master),f.start(s),f.stop(s+1.3+.05),Xe.noise){let m=e.createBufferSource();m.buffer=Xe.noise;let x=e.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(220,s),x.frequency.exponentialRampToValueAtTime(120,s+1.3),x.Q.value=1.8;let E=e.createGain();E.gain.setValueAtTime(1e-4,s);for(let S=0;S<20;S++){let A=s+S*.06;E.gain.linearRampToValueAtTime(S%2===0?.6:.15,A+.015),E.gain.linearRampToValueAtTime(S%2===0?.2:.42,A+.045)}E.gain.exponentialRampToValueAtTime(1e-4,s+1.3),m.connect(x),x.connect(E),E.connect(Xe.master),m.start(s),m.stop(s+1.3+.05)}let g=s+1.28;je(e,"sawtooth",70,34,g,.3,.3),Dt(e,g,.25,.3,"lowpass",260,80);break}case"gremlinYeet":je(e,"square",900,2400,s,.12,.16),je(e,"square",2300,700,s+.12,.16,.14),Dt(e,s,.32,.3,"bandpass",600,4500,1.5),je(e,"sine",300,1400,s+.05,.25,.12);break;case"goldenBumpers":[523,659,784,1047].forEach((a,o)=>{mi(e,s+o*.09,a,.5,.22),je(e,"triangle",a,a,s+o*.09,.18,.1)}),[1047,1319,1568,2093].forEach((a,o)=>mi(e,s+.4+o*.07,a,.7,.16)),[523,659,784,1047].forEach(a=>je(e,"sine",a,a,s+.4,.9,.07));break;case"frenzy":[523,659,784,1047,1319].forEach((a,o)=>je(e,"square",a,a,s+o*.06,.12,.07));break}}var Ce=350,ke=756,jt=310,zn=330,vc=96,At=8.5,Zb=430,Np=752,bc=.5,sp=-.5,Jb=17,Kb=[{x:160,y:290,r:56},{x:160,y:200,r:34},{x:74,y:290,r:30},{x:244,y:290,r:28},{x:160,y:378,r:32},{x:110.9,y:165.6,r:26},{x:207.5,y:166.7,r:24},{x:41.5,y:322.5,r:16},{x:280.8,y:326.8,r:24},{x:124,y:420.9,r:24},{x:197.3,y:422.4,r:26},{x:65.7,y:149.2,r:22},{x:250.7,y:151,r:22}],Ct=Kb.map(t=>({...t,teeth:Math.round(t.r/2.8)})),$b=[[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[2,7],[3,8],[4,9],[4,10],[5,11],[6,12]],Fp=Ct.map(()=>-1);$b.forEach(([t,e])=>{Fp[e]=t});var tr=[{g:0,off:.4},{g:0,off:3.5},{g:1,off:1.2},{g:2,off:2.2},{g:3,off:.3},{g:4,off:4.1},{g:5,off:2.6},{g:6,off:5},{g:8,off:1.7},{g:9,off:.9},{g:10,off:3.3},{g:12,off:4.4}],jb=[{x:58,y:92},{x:112,y:56},{x:270,y:72}],Qb=[{ax:24,ay:556,bx:64,by:624},{ax:302,ay:556,bx:262,by:624}],xc=13,Eu=300,ex=.02,Up=1.4;function Op(t){let e=Math.max(0,Math.ceil(t-1e-6)),n=Math.floor(e/60),i=e%60;return n+":"+(i<10?"0":"")+i}var tx=.25,kp=2,wu=.6,Ps=3,nx=1.25,ka=706;function ix(){return jb.map((t,e)=>({x:t.x,y:t.y,r:e===1?24:15,flash:0}))}function rx(){return Qb.map((t,e)=>{let n=t.bx-t.ax,i=t.by-t.ay,r=Math.hypot(n,i)||1,s=-i/r,a=n/r,o=(t.ax+t.bx)/2;return(e===0&&s<0||e===1&&s>0)&&(s=-s,a=-a),{...t,nx:s,ny:a,flash:0}})}function Cr(){return{x:zn,y:ka,vx:0,vy:0,lane:!0,stuck:-1,cool:0,stuckT:0}}function Bp(){try{let t=globalThis.Capacitor;return t&&t.Plugins?t.Plugins:null}catch{return null}}function Vn(t){try{let e=Bp()?.Haptics;if(e){let i=r=>{r&&typeof r.catch=="function"&&r.catch(()=>{})};if(t==="knocker"||t==="jackpot"){i(e.notification?.({type:"SUCCESS"}));return}if(t==="tilt"){i(e.notification?.({type:"WARNING"}));return}i(e.impact?.({style:t==="bumper"?"MEDIUM":"LIGHT"}));return}let n=globalThis.navigator;if(n&&typeof n.vibrate=="function"){let i=t==="flipper"?8:t==="bumper"?14:t==="tilt"?[24,40,24]:t==="jackpot"?[14,30,28]:30;n.vibrate(i)}}catch{}}var ap={1:"clockwork_floor1_workshop",2:"clockwork_floor2_belltower",3:"clockwork_floor3_vault"};function sx(t,e){try{let n=Bp()?.GameCenter;if(!n||!(t>0))return;let i=["clockwork_pinball_overall",ap[e]||ap[1]];for(let r of i){let s=n.submitScore?n.submitScore({leaderboardID:r,score:Math.round(t)}):n.submit?n.submit({leaderboard:r,score:Math.round(t)}):void 0;s&&typeof s.catch=="function"&&s.catch(()=>{})}}catch{}}var ax={1:"THE WORKSHOP",2:"THE BELL TOWER",3:"THE HAUNTED VAULT"},ox=8e3,lx=18e3,cx=25e3,Gp="clockwork_gauntlet_unlocked_v1",hx={1:1,2:1.12,3:1.22};function ux(t){return hx[t]||1}var dx=.6;function fx(t){return dx*Math.min(Up,t.speed||1)*ux(t.floor)}function Au(t){return t.floor===3?bu*.45:bu}var Tr=44,Er=452,$t=13;var Hp=3,zp=!1;function gc(){try{if(window.localStorage.getItem(Gp)==="1")return!0}catch{}return zp}function px(){if(gc())return!1;zp=!0;try{window.localStorage.setItem(Gp,"1")}catch{}return!0}function yu(t,e,n){n&&(t.floorManual=!0),t.floor!==e&&(t.floor=e,e===3&&(t.reached3=!0),t.floorBanner=2.2,t.floorBannerText="FLOOR "+e+": "+ax[e],e===2&&(t.bellAge=0),bt(t,163,300,24,e===3?["#7dffcf","#b8ffe6","#c9a2ff","#ffffff"]:["#ffd166","#fff1b8","#ffb347"],220),ot(e===2?"pendulum":"gearResume"))}function lu(){let t=Dp();if(!t||!Xe.enabled||!Xe.master)return;let e=t.currentTime;mi(t,e,660,1.1,.5),mi(t,e+.02,1320,.7,.2)}function mx(t,e){if(t.floorBanner=Math.max(0,t.floorBanner-e),t.bellFlash=Math.max(0,t.bellFlash-e),t.bellCd=Math.max(0,t.bellCd-e),t.bossFlash=Math.max(0,t.bossFlash-e),t.bossCd=Math.max(0,t.bossCd-e),t.gearSparkCd=Math.max(0,t.gearSparkCd-e),t.flipSparkCd=Math.max(0,t.flipSparkCd-e),!t.floorManual&&t.timerStarted&&t.phase!=="over"&&(t.floor===1&&t.score>=ox?yu(t,2,!1):t.floor===2&&t.score>=lx&&yu(t,3,!1)),t.floor===3&&(t.reached3=!0),t.floor===3&&t.score>=cx&&px()&&(t.pops.push({x:163,y:560,text:"THE GAUNTLET UNLOCKED!",life:2.6}),Vn("jackpot")),t.floor===2&&t.midnightT<=0){t.bellAge+=e;let n=t.pendA;t.pendA=-Ga*Math.cos(t.bellAge*Rs),t.pendW=e>0?(t.pendA-n)/e:0;let i=Math.sign(Math.sin((t.bellAge-e)*Rs)),r=Math.sign(Math.sin(t.bellAge*Rs));if(i!==r&&t.bellAge>e&&t.timerStarted&&ot("pendulum"),t.phase!=="over"){let s=Pu(t);for(let a of t.balls){if(a.lane||a.carried||a.cannon)continue;a.pendCd=Math.max(0,(a.pendCd??0)-e);let o=Math.hypot(a.x-s.x,a.y-s.y);if(a.stuck>=0){o<Pi+At+12&&a.pendCd<=0&&!t.ghost&&(Pr(t,a,120),a.vy-=60,a.pendCd=.6,yi(t,"pendulum"),an(t,200),t.knockoffs+=1,t.pops.push({x:a.x,y:a.y-14,text:"PENDULUM +"+200*Rr(t)+er(t),life:1}),Ar(t,a.x,a.y,10,220),lu());continue}let l=Pi+At;if(o<l&&o>1e-4){let c=(a.x-s.x)/o,h=(a.y-s.y)/o;a.x=s.x+c*l,a.y=s.y+h*l;let u=(a.vx-s.vx)*c+(a.vy-s.vy)*h;u<0&&(a.vx-=1.7*u*c,a.vy-=1.7*u*h);let d=Math.hypot(s.vx,s.vy);d>1&&(a.vx+=s.vx/d*Math.min(260,d*.6),a.vy+=s.vy/d*Math.min(260,d*.6)),a.vx+=c*80,a.vy+=h*80,Li(a,1150),a.pendCd<=0&&(a.pendCd=.35,yi(t,"pendulum"),an(t,150),t.pops.push({x:a.x,y:a.y-14,text:"+"+150*Rr(t)+er(t),life:.8}),Ar(t,a.x,a.y,8,190),lu())}}}}if(t.phase!=="over"&&t.floor===2)for(let n of t.balls){if(n.lane||n.carried||n.cannon||n.stuck>=0)continue;let i=n.x-Tr,r=n.y-Er,s=Math.hypot(i,r),a=$t+At;if(s<a&&s>1e-4){let o=i/s,l=r/s;n.x=Tr+o*a,n.y=Er+l*a;let c=n.vx*o+n.vy*l;c<0&&(n.vx-=1.6*c*o,n.vy-=1.6*c*l),t.bellCd<=0&&(t.bellCd=1.2,t.bellFlash=.6,t.bellHits+=1,yi(t,"bell"),an(t,1e3),t.pops.push({x:Tr+40,y:Er-18,text:"BELL JACKPOT +"+(1e3*Rr(t)).toLocaleString()+er(t),life:1.4}),Ar(t,Tr,Er,18,260),lu(),Vn("jackpot"))}}}function gx(t,e,n){if(e.lane||e.carried||e.stuck>=0)return;let i=r=>Math.abs(r.w)>6;if(t.flipSparkCd<=0&&e.vy<-420&&(i(t.left)||i(t.right))&&e.y>560&&(t.flipSparkCd=.12,Ar(t,e.x,e.y+6,8,210)),t.gearSparkCd<=0&&Math.hypot(e.vx,e.vy)>380)for(let s of Ct){let a=Math.hypot(e.x-s.x,e.y-s.y);if(a<s.r+2&&a>s.r*.55){t.gearSparkCd=.09,Ar(t,e.x,e.y,3,120);break}}}var gi=[];function Ar(t,e,n,i,r){for(let s=0;s<i;s++){let a=Math.random()*Math.PI*2,o=r*(.4+Math.random()*.6),l=.28+Math.random()*.32;gi.push({x:e,y:n,vx:Math.cos(a)*o,vy:Math.sin(a)*o-30,life:l,max:l,c:s%3===0?"#fff4c2":s%3===1?"#ffc14d":"#ff9a2e"})}gi.length>260&&gi.splice(0,gi.length-260)}function yx(t){for(let e of gi)e.life-=t,e.vy+=420*t,e.vx*=1-1.2*t,e.x+=e.vx*t,e.y+=e.vy*t;for(let e=gi.length-1;e>=0;e--)gi[e].life<=0&&gi.splice(e,1)}function _x(t){if(gi.length){t.save(),t.globalCompositeOperation="lighter",t.lineCap="round";for(let e of gi){let n=Math.max(0,e.life/e.max),i=e.x-e.vx*.035,r=e.y-e.vy*.035;t.globalAlpha=n*.55,t.strokeStyle="#ff9a2e",t.lineWidth=3.2,t.beginPath(),t.moveTo(i,r),t.lineTo(e.x,e.y),t.stroke(),t.globalAlpha=n,t.strokeStyle=e.c,t.lineWidth=1.4,t.beginPath(),t.moveTo(i,r),t.lineTo(e.x,e.y),t.stroke()}t.restore()}}var cc=2,cu={};function vx(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function hc(t,e){if(cu[t])return cu[t];if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=Ce*cc,n.height=ke*cc;let i=n.getContext("2d");return i?(i.scale(cc,cc),e(i,vx(t.length*7919+t.charCodeAt(0)*131)),cu[t]=n,n):null}function hu(t,e,n,i,r,s){for(let a=0;a<r;a++){let o=e()*Ce,l=2+e()*7,c=.006+e()*.012,h=e()*6.28;t.beginPath(),t.moveTo(o,0);for(let u=0;u<=ke;u+=8)t.lineTo(o+Math.sin(u*c+h)*l+Math.sin(u*.05+h)*.8,u);t.strokeStyle=e()<.7?n:i,t.globalAlpha=s*(.4+e()*.6),t.lineWidth=.5+e()*1.6,t.stroke()}t.globalAlpha=1}function uu(t,e){t.strokeStyle=e,t.lineWidth=1.2;for(let n=70;n<Ce;n+=70)t.beginPath(),t.moveTo(n,0),t.lineTo(n,ke),t.stroke()}function uc(t,e){let n=t.createRadialGradient(Ce/2,ke/2,ke*.25,Ce/2,ke/2,ke*.62);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,"+e+")"),t.fillStyle=n,t.fillRect(0,0,Ce,ke)}function du(t,e){return e?hc("night",(n,i)=>{let r=n.createLinearGradient(0,0,Ce,ke);r.addColorStop(0,"#1d2350"),r.addColorStop(.5,"#161b40"),r.addColorStop(1,"#0f1230"),n.fillStyle=r,n.fillRect(0,0,Ce,ke),hu(n,i,"rgba(8, 10, 30, 1)","rgba(90, 110, 170, 1)",150,.35),uu(n,"rgba(5, 6, 20, 0.45)"),uc(n,.45)}):t===2?hc("f2",(n,i)=>{let r=n.createLinearGradient(0,0,Ce,ke);r.addColorStop(0,"#6e2f1c"),r.addColorStop(.5,"#5a2415"),r.addColorStop(1,"#431a0f"),n.fillStyle=r,n.fillRect(0,0,Ce,ke),hu(n,i,"rgba(30, 8, 4, 1)","rgba(170, 90, 50, 1)",170,.32),uu(n,"rgba(20, 6, 2, 0.5)");for(let a=0;a<900;a++){let o=i()*ke,l=i()*Ce,c=10+i()*50;n.strokeStyle=i()<.5?"rgba(255, 214, 130, 0.07)":"rgba(40, 20, 5, 0.08)",n.lineWidth=.6,n.beginPath(),n.moveTo(l,o),n.lineTo(l+c,o+(i()-.5)*1.5),n.stroke()}let s=n.createLinearGradient(0,0,Ce,ke);s.addColorStop(0,"rgba(255, 200, 110, 0.10)"),s.addColorStop(.45,"rgba(255, 220, 150, 0.02)"),s.addColorStop(1,"rgba(120, 70, 20, 0.10)"),n.fillStyle=s,n.fillRect(0,0,Ce,ke),uc(n,.4)}):t===3?hc("f3",(n,i)=>{let r=n.createLinearGradient(0,0,Ce,ke);r.addColorStop(0,"#2a2c30"),r.addColorStop(.5,"#222428"),r.addColorStop(1,"#17181c"),n.fillStyle=r,n.fillRect(0,0,Ce,ke);let s=46,a=88;for(let o=0,l=0;l<ke;o++,l+=s){let c=o%2===0?0:a/2;for(let h=-a;h<Ce+a;h+=a){let u=i();n.fillStyle="rgba("+Math.round(60+u*30)+","+Math.round(62+u*30)+","+Math.round(66+u*30)+",0.22)",n.fillRect(h+c+1.5,l+1.5,a-3,s-3)}n.strokeStyle="rgba(4, 5, 8, 0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(0,l),n.lineTo(Ce,l),n.stroke();for(let h=-a;h<Ce+a;h+=a)n.beginPath(),n.moveTo(h+c,l),n.lineTo(h+c,l+s),n.stroke()}for(let o=0;o<2600;o++)n.fillStyle=i()<.5?"rgba(0,0,0,0.18)":"rgba(200,210,220,0.06)",n.fillRect(i()*Ce,i()*ke,1+i()*1.5,1+i()*1.5);for(let o=0;o<26;o++){let l=i()*Ce,c=i()*ke,h=14+i()*40,u=n.createRadialGradient(l,c,1,l,c,h);u.addColorStop(0,i()<.5?"rgba(70, 170, 140, 0.16)":"rgba(170, 100, 50, 0.16)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(l,c,h,0,Math.PI*2),n.fill()}uc(n,.55)}):hc("f1",(n,i)=>{let r=n.createLinearGradient(0,0,Ce,ke);r.addColorStop(0,"#7a4a26"),r.addColorStop(.5,"#6a3d1e"),r.addColorStop(1,"#553017"),n.fillStyle=r,n.fillRect(0,0,Ce,ke),uu(n,"rgba(30, 14, 4, 0.55)"),hu(n,i,"rgba(40, 18, 6, 1)","rgba(190, 130, 70, 1)",240,.34);for(let a=0;a<9;a++){let o=i()*Ce,l=i()*ke;n.strokeStyle="rgba(36, 16, 4, 0.16)";for(let c=1;c<7;c++)n.lineWidth=1+i(),n.beginPath(),n.ellipse(o,l,c*5,c*22,0,0,Math.PI*2),n.stroke()}let s=n.createRadialGradient(Ce/2,ke*.35,20,Ce/2,ke*.35,ke*.6);s.addColorStop(0,"rgba(255, 190, 110, 0.10)"),s.addColorStop(1,"rgba(255, 190, 110, 0)"),n.fillStyle=s,n.fillRect(0,0,Ce,ke),uc(n,.38)})}function bx(t,e,n){let i=e.nightBlend,r=e.floor===3?1:0,s=.92+.05*Math.sin(n*9.3)+.03*Math.sin(n*17.1+2);t.save();let a=Math.max(r*.42,i*.25);a>.01&&(t.fillStyle=r>0&&i<.5?"rgba(6, 10, 18, "+a.toFixed(3)+")":"rgba(10, 6, 24, "+a.toFixed(3)+")",t.fillRect(0,0,Ce,ke)),t.globalCompositeOperation="lighter";let o=(l,c,h,u,d,f)=>{let p=t.createRadialGradient(l,c,4,l,c,h);p.addColorStop(0,u.replace("A)",(f*s).toFixed(3)+")")),p.addColorStop(.45,d.replace("A)",(f*.45*s).toFixed(3)+")")),p.addColorStop(1,d.replace("A)","0)")),t.fillStyle=p,t.fillRect(0,0,Ce,ke)};if(i>.01||r>0){let l=Math.max(i,r*.9);o(34,40,230,"rgba(255, 176, 80, A)","rgba(255, 140, 50, A)",.34*l),o(300,470,250,"rgba(255, 160, 70, A)","rgba(190, 90, 40, A)",.26*l),o(170,300,260,"rgba(170, 110, 255, A)","rgba(120, 70, 220, A)",.16*l)}if(i<.99){let l=1-i;r>0?o(Ce/2,60,240,"rgba(255, 196, 110, A)","rgba(255, 150, 60, A)",.22*l):e.floor===2?(o(Ce/2,40,280,"rgba(255, 214, 130, A)","rgba(255, 180, 80, A)",.26*l),o(60,520,200,"rgba(255, 200, 120, A)","rgba(255, 170, 70, A)",.12*l)):(o(Ce/2,40,280,"rgba(255, 206, 120, A)","rgba(255, 170, 70, A)",.24*l),o(70,560,210,"rgba(255, 196, 110, A)","rgba(255, 160, 60, A)",.1*l))}t.restore();for(let l of[30,296]){t.save();let c=t.createRadialGradient(l,44,2,l,44,22),h=i>.3||r>0;c.addColorStop(0,"rgba(255, 226, 150, "+(.85*s).toFixed(3)+")"),c.addColorStop(1,"rgba(255, 150, 50, 0)"),t.fillStyle=c,t.beginPath(),t.arc(l,44,22,0,Math.PI*2),t.fill(),t.strokeStyle=h?"#8a6a3a":"#5a3a16",t.lineWidth=1.5,t.beginPath(),t.moveTo(l,30),t.lineTo(l,36),t.stroke(),t.fillStyle="#3a2410",t.fillRect(l-5,36,10,3),t.fillStyle="rgba(255, 190, 80, "+(.75*s).toFixed(3)+")",t.beginPath(),t.moveTo(l-4.5,39),t.lineTo(l+4.5,39),t.lineTo(l+3.5,50),t.lineTo(l-3.5,50),t.closePath(),t.fill(),t.strokeStyle="#c9a24a",t.lineWidth=1,t.stroke(),t.fillStyle="#3a2410",t.fillRect(l-5,50,10,2.5),t.restore()}}function xx(t,e,n){if(e.floor!==2)return;let i=e.bellFlash>0?e.bellFlash/.6:0;if(t.save(),t.translate(Tr,Er),t.rotate(Math.sin(n*(i>0?30:2.2))*(.05+i*.25)),i>0){let s=t.createRadialGradient(0,0,4,0,0,40);s.addColorStop(0,"rgba(255, 220, 120, "+(.8*i).toFixed(3)+")"),s.addColorStop(1,"rgba(255, 200, 80, 0)"),t.fillStyle=s,t.beginPath(),t.arc(0,0,40,0,Math.PI*2),t.fill()}t.fillStyle="#3a2410",t.fillRect(-1.5,-$t-7,3,6);let r=t.createLinearGradient(-$t,0,$t,0);r.addColorStop(0,"#7a4e16"),r.addColorStop(.4,"#ffe2a0"),r.addColorStop(.7,"#d29a3a"),r.addColorStop(1,"#6e4412"),t.beginPath(),t.moveTo(-$t,$t*.6),t.quadraticCurveTo(-$t*.9,-$t*.9,0,-$t),t.quadraticCurveTo($t*.9,-$t*.9,$t,$t*.6),t.quadraticCurveTo(0,$t*.95,-$t,$t*.6),t.closePath(),t.fillStyle=r,t.fill(),t.lineWidth=1.4,t.strokeStyle="#4a2c0a",t.stroke(),t.beginPath(),t.arc(0,$t*.75,3,0,Math.PI*2),t.fillStyle="#5a360e",t.fill(),t.restore(),t.save(),t.font="bold 8px sans-serif",t.textAlign="center",t.fillStyle="rgba(30, 12, 4, 0.75)",t.fillRect(Tr-22,Er-$t-19,44,11),t.fillStyle="#ffe2a0",t.fillText("BELL JACKPOT",Tr,Er-$t-10.5),t.restore()}function Sx(){let t=[],e=["#ff5a5a","#ffd166","#5ad67a","#5ac8ff","#ff8ad1"];for(let n=0;n<9;n++)t.push({x:28+n*24,y:24,p:n*.7,c:e[n%e.length]});return{balls:[Cr()],reserve:xc-1,drained:0,phase:"ready",score:0,best:0,angles:Ct.map((n,i)=>i*.37),omegas:Ct.map(()=>0),captures:0,knockoffs:0,bumpers:ix(),slings:rx(),sparks:[],pops:[],left:{px:84,py:666,len:56,side:1,a:bc,w:0},right:{px:242,py:666,len:56,side:-1,a:Math.PI-bc,w:0},plunger:0,lights:t,keys:{left:!1,right:!1},ptr:{left:!1,right:!1},launchQueued:!1,launchCd:0,releaseQueued:!1,prevMagnets:!0,spin:1,nextSpin:1,spinPause:0,sideHits:0,centerHits:0,releases:0,bumperCd:[0,0,0],speed:1,timeLeft:Eu,timerStarted:!1,autoLaunch:!0,autoT:0,autoLaunches:0,ghost:null,ghost2:null,ghostCount:0,midnightT:0,midnightAge:0,nightBlend:0,midnightCount:0,midnightCd:0,pendA:0,pendW:0,ghostMultiballs:0,nudgeQueued:!1,shakeT:0,shakeX:0,shakeY:0,tiltHeat:0,tiltGrace:0,tiltT:0,dangerT:0,dangerShown:!1,knockerMark:0,prevFlipL:!1,prevFlipR:!1,settings:{rpm:10,reverse:!1,magnets:!0},hudTick:0,combo:0,comboT:0,comboCd:0,comboKnocks:0,breakerShown:!1,callouts:[],flyers:[],jamNext:bu,jamGear:-1,lastJamGear:-1,jamT:0,jamAge:0,jams:0,gearBusters:0,skillT:0,skillAge:0,skillHits:0,skillCd:0,skillFlash:0,trapNext:Ha,trapT:0,trapAge:0,trapCd:0,trapOpens:0,cannonBall:null,cannonT:0,cannonAge:0,cannonShots:0,muzzleT:0,twoMinWarned:!1,fartGhost:null,holeDrag:null,holeDrops:[],holeFlash:0,holePops:[],holeDumps:0,holePress:null,megaWave:null,gremlinPress:null,goldenHold:0,goldenT:0,goldenCd:0,goldenAge:0,floor:1,floorManual:!1,floorBanner:0,floorBannerText:"",reached3:!1,bellAge:0,bellFlash:0,bellCd:0,bellHits:0,bossHp:Hp,bossFlash:0,bossCd:0,bossCracked:!1,bossResetT:0,gearSparkCd:0,flipSparkCd:0}}function Mx(t){return t.ghost?t.balls.filter(e=>e.carried).length:0}function Ru(t){let e=t.balls.filter(r=>r.stuck>=0&&!r.carried).length,n=t.balls.filter(r=>!r.lane&&r.stuck<0&&!r.carried).length+Mx(t),i=t.balls.some(r=>r.lane)?1:0;return{reserve:t.reserve+i,inPlay:n,stuck:e,drained:t.drained}}function bt(t,e,n,i,r,s){for(let a=0;a<i;a++){let o=Math.random()*Math.PI*2,l=s*(.35+Math.random()*.65),c=.35+Math.random()*.3;t.sparks.push({x:e,y:n,vx:Math.cos(o)*l,vy:Math.sin(o)*l,life:c,max:c,c:r[a%Tx(r)]})}t.sparks.length>200&&t.sparks.splice(0,t.sparks.length-200)}function Tx(t){return Math.max(1,t.length)}function an(t,e){let n=e*Rr(t);return t.score+=n,n}function er(t){return Va(t)}function Li(t,e){let n=Math.hypot(t.vx,t.vy);n>e&&(t.vx=t.vx/n*e,t.vy=t.vy/n*e)}function Ex(t,e,n,i,r,s){let a=t.x-e,o=t.y-n,l=Math.hypot(a,o),c=i+At;if(l>=c||l===0)return!1;let h=a/l,u=o/l;t.x=e+h*c,t.y=n+u*c;let d=t.vx*h+t.vy*u;return d<0&&(t.vx-=(1+r)*d*h,t.vy-=(1+r)*d*u),s>0&&(t.vx+=h*s,t.vy+=u*s),!0}function dc(t,e,n){n===1&&t.x<e+At&&(t.x=e+At,t.vx<0&&(t.vx=-t.vx*.55)),n===-1&&t.x>e-At&&(t.x=e-At,t.vx>0&&(t.vx=-t.vx*.55))}function yc(t,e,n,i,r,s,a,o,l){let c=i-e,h=r-n,u=c*c+h*h||1,d=((t.x-e)*c+(t.y-n)*h)/u;d=Math.max(0,Math.min(1,d));let f=e+c*d,p=n+h*d,_=t.x-f,g=t.y-p,m=Math.hypot(_,g),x=s+At;if(m>=x)return null;m<1e-4?(_=0,g=-1):(_/=m,g/=m),t.x=f+_*x,t.y=p+g*x;let E=t.vx-o,S=t.vy-l,A=E*_+S*g;return A<0&&(t.vx-=(1+a)*A*_,t.vy-=(1+a)*A*g),{nx:_,ny:g,impact:-A}}function op(t,e){let n=t.px+Math.cos(t.a)*t.len,i=t.py+Math.sin(t.a)*t.len,r=n-t.px,s=i-t.py,a=r*r+s*s||1,o=((e.x-t.px)*r+(e.y-t.py)*s)/a;o=Math.max(0,Math.min(1,o));let l=t.px+r*o,c=t.py+s*o,h=-(e.y-t.py)*t.w,u=(e.x-t.px)*t.w;if(yc(e,t.px,t.py,n,i,7,.35,h,u)&&Math.abs(t.w)>2&&t.w*(l-t.px)<0){let p=Math.min(620,Math.abs(t.w)*(10+o*t.len)*.9);e.vy-=p,e.vx+=t.side*p*.18}}function lp(t,e,n){let i=t.side===1?e?sp:bc:e?Math.PI-sp:Math.PI-bc,r=t.a,s=i-t.a,a=Jb*n;t.a+=Math.max(-a,Math.min(a,s)),t.w=n>0?(t.a-r)/n:0}function wx(t,e){let n=t.spinPause>0?0:t.settings.rpm*Math.PI*2/60*t.spin;t.omegas[0]=n;for(let i=1;i<Ct.length;i++){let r=Fp[i];t.omegas[i]=-t.omegas[r]*(Ct[r].teeth/Ct[i].teeth)}for(let i=0;i<Ct.length;i++)t.angles[i]+=t.omegas[i]*e}function Tc(t,e){let n=Ct[e.g],i=t.angles[e.g]+e.off,r=n.r-11;return{x:n.x+Math.cos(i)*r,y:n.y+Math.sin(i)*r}}function Vp(t,e){let n=tr[e],i=Ct[n.g],r=Tc(t,n),s=t.omegas[n.g];return{vx:-s*(r.y-i.y),vy:s*(r.x-i.x)}}function Pr(t,e,n){if(e.stuck<0)return;let i=tr[e.stuck],r=Ct[i.g],s=Vp(t,e.stuck),a=Math.hypot(s.vx,s.vy),o=Math.max(a*1.4,110)+n;a>.001?(e.vx=s.vx/a*o,e.vy=s.vy/a*o):(e.vx=(Math.random()-.5)*160,e.vy=120);let l=e.x-r.x,c=e.y-r.y,h=Math.hypot(l,c)||1;e.vx+=l/h*50,e.vy+=c/h*50,e.stuck=-1,e.stuckT=0,e.cool=wu,bt(t,e.x,e.y,8,["#c9a24a","#fff1b8","#f4f6f8"],140)}function cp(t){for(let e of t.balls)e.stuck>=0&&Pr(t,e,0)}function Xa(t){return!t.balls.some(e=>!e.lane&&e.stuck<0&&e.x>jt-4&&e.y>600)}function Ax(t,e,n){if(e.carried)return;if(e.cannon){let r=Ct[0];e.x=r.x,e.y=r.y,e.vx=0,e.vy=0;return}if(e.cool=Math.max(0,e.cool-n),e.stuck>=0){let r=Tc(t,tr[e.stuck]);e.x=r.x,e.y=r.y;let s=Vp(t,e.stuck);e.vx=s.vx,e.vy=s.vy,e.stuckT+=n;return}if(e.lane){e.x=zn,e.y=ka,e.vx=0,e.vy=0;return}e.vy+=Zb*n,e.vx*=1-.12*n,e.vy*=1-.12*n;for(let r=0;r<Ct.length;r++){let s=Ct[r],a=e.x-s.x,o=e.y-s.y;if(a*a+o*o<s.r*s.r){let l=t.omegas[r],c=-l*o,h=l*a,u=2/7*(-l*e.vy),d=2/7*(l*e.vx);u+=(c-e.vx)*.65,d+=(h-e.vy)*.65;let f=260,p=Math.hypot(u,d);if(p>f){let _=f/p;u*=_,d*=_}e.vx+=u*n,e.vy+=d*n;break}}e.x+=e.vx*n,e.y+=e.vy*n;let i=e.x>jt+2;if(dc(e,16,1),i?(dc(e,344,-1),e.y>vc&&dc(e,jt,1)):e.y>vc&&dc(e,jt,-1),e.y<16+At&&(e.y=16+At,e.vy<0&&(e.vy=-e.vy*.5),e.x>jt-10&&(e.vx-=260*n*6)),e.x>236){let o=e.x-262,l=e.y-118,c=Math.hypot(o,l);if(e.y<128&&c>84-At&&c>.001){let h=o/c,u=l/c;e.x=262+h*(84-At),e.y=118+u*(84-At);let d=e.vx*h+e.vy*u;if(d>0&&(e.vx-=1.4*d*h,e.vy-=1.4*d*u),e.vx-=90*n*4,e.rampSpin!==void 0&&h<-.15&&u>-.2){let f=e.rampSpin;e.rampSpin=void 0,e.vx+=f*95-20,e.vy+=f*45}}else e.rampSpin!==void 0&&e.y>158&&e.vy>0&&(e.rampSpin=void 0)}for(let r=0;r<t.bumpers.length;r++){let s=t.bumpers[r];Ex(e,s.x,s.y,s.r,.5,330)&&(s.flash=.18,an(t,t.goldenT>0?500:100),ot(r===1&&t.releases%2===1?"bumperGhost":"bumper"),Vn("bumper"),bt(t,e.x,e.y,12,["#ffd166","#ff8a3d","#fff6d6"],190),Ar(t,e.x,e.y,9,230),Px(t,r))}for(let r of t.slings){let s=yc(e,r.ax,r.ay,r.bx,r.by,4,.5,0,0);s&&s.impact>20&&(e.vx+=r.nx*240,e.vy+=r.ny*240,r.flash=.16,an(t,50),ot("sling"),bt(t,e.x,e.y,8,["#ffe08a","#ff6b6b"],150),Ar(t,e.x,e.y,7,200))}yc(e,16,520,84,666,3,.3,0,0),yc(e,jt,520,242,666,3,.3,0,0),op(t.left,e),op(t.right,e),gx(t,e,n),Li(e,1150)}function Rx(t){let e=t.balls;for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++){let r=e[n],s=e[i];if(r.lane||s.lane||r.carried||s.carried||r.cannon||s.cannon)continue;let a=s.x-r.x,o=s.y-r.y,l=Math.hypot(a,o),c=At*2;if(l>=c)continue;let h=1,u=0;l>1e-4?(h=a/l,u=o/l):l=1e-4;let d=r.stuck>=0,f=s.stuck>=0;if(d&&f)continue;if(!d&&!f){let A=c-l;r.x-=h*A*.5,r.y-=u*A*.5,s.x+=h*A*.5,s.y+=u*A*.5;let M=(s.vx-r.vx)*h+(s.vy-r.vy)*u;if(M<0){let y=-1.92*M*.5;r.vx-=y*h,r.vy-=y*u,s.vx+=y*h,s.vy+=y*u,-M>60&&bt(t,(r.x+s.x)/2,(r.y+s.y)/2,4,["#ffffff","#d5dbe1"],90)}continue}let p=d?r:s,_=d?s:r,g=d?-h:h,m=d?-u:u;Pr(t,p,40);let x=c-l;_.x+=g*x,_.y+=m*x;let E=(_.vx-p.vx)*g+(_.vy-p.vy)*m;if(E<0){let A=-1.9*E*.5;p.vx-=A*g,p.vy-=A*m,_.vx+=A*g,_.vy+=A*m}let S=-(p.vx*g+p.vy*m);S<140&&(p.vx-=g*(140-Math.max(0,S)),p.vy-=m*(140-Math.max(0,S))),p.cool=wu,Li(p,1150),Li(_,1150),yi(t,"knock"),an(t,250),ot("knock"),t.knockoffs+=1,t.pops.push({x:p.x,y:p.y-14,text:"MAGNET KNOCK-OFF! +"+250*Rr(t)+er(t),life:1.1}),bt(t,(r.x+s.x)/2,(r.y+s.y)/2,16,["#78dcff","#fff1b8","#ffffff","#c9a24a"],220)}}function Cx(t){if(!t.settings.magnets||t.phase==="over")return;let e=new Set;for(let n of t.balls)n.stuck>=0&&e.add(n.stuck);for(let n of t.balls)if(!(n.lane||n.stuck>=0||n.cool>0||n.carried||n.cannon)&&!(n.x>jt))for(let i=0;i<tr.length;i++){if(e.has(i))continue;let r=Tc(t,tr[i]);if(Math.hypot(n.x-r.x,n.y-r.y)<11){n.stuck=i,n.stuckT=0,e.add(i),t.captures+=1,an(t,50),ot("thunk"),n.x=r.x,n.y=r.y,bt(t,n.x,n.y,6,["#78dcff","#d0d6dc"],90);break}}}function Fa(t){return!t.timerStarted&&t.phase!=="over"}var Wp=950,Xp=230;function hp(t){if(t.phase==="over"||t.launchCd>0||!Xa(t))return;let e=t.balls.find(n=>n.lane);if(!e){if(t.reserve<=0)return;t.reserve-=1,e=Cr(),t.balls.push(e)}e.lane=!1,e.x=zn,e.y=700,e.vx=0,e.vy=-(Wp+Math.random()*Xp),e.rampSpin=Math.random()*2-1,e.launched=!0,e.launchAge=0,e.cool=0,t.launchCd=tx,t.phase="play",t.timerStarted=!0,t.plunger=1,ot("launch"),wS(t),bt(t,zn,716,8,["#fff1b8","#c9a24a"],120)}function Px(t,e){if(!((t.bumperCd[e]??0)>0))if(t.bumperCd[e]=.3,yi(t,"bumper"),t.speed=Math.min(Up,Math.round((t.speed+ex)*100)/100),e===0||e===2){t.sideHits+=1;let n=t.bumpers[e],i=e===0?n.x+12:n.x-12;if(t.sideHits>=Ps){t.sideHits=0;let r=t.spinPause>0?t.nextSpin:t.spin;t.nextSpin=r===1?-1:1,t.spinPause=nx,ot("gearStop"),t.pops.push({x:i,y:n.y+38,text:"GEARS STOP",life:1.1})}else t.pops.push({x:i,y:n.y+38,text:t.sideHits+"/"+Ps,life:.75})}else e===1&&dm(t,1)}function Ix(t){let e=t.bumpers[1];for(let n of t.balls){if(n.stuck<0)continue;let i=tr[n.stuck],r=Ct[i.g];Pr(t,n,160);let s=n.x-r.x,a=n.y-r.y,o=Math.hypot(s,a)||1;n.vx+=s/o*180,n.vy+=a/o*180,Li(n,1150),bt(t,n.x,n.y,14,["#78dcff","#fff1b8","#ffffff","#ff8ad1"],240)}bt(t,e.x,e.y,26,["#ffd166","#ff5a5a","#5ad67a","#5ac8ff","#ffffff"],280),t.pops=t.pops.filter(n=>n.text!=="MAGNETS RELEASED!"),t.pops.push({x:170,y:150,text:"MAGNETS RELEASED!",life:1.8}),an(t,500)}var Ba=["#78f0ff","#d8fbff","#ffffff","#8ad8ff"],up=["#c9a2ff","#ecd9ff","#ffffff","#9f7bff"],fu={x:zn,y:ka-24},dp=.2,_u=.6;function wr(t){return!t.lane&&!t.carried&&!t.cannon}function Lx(t){let e=t.bumpers[1],n=t.balls.filter(wr).length;t.ghostCount+=1;let i=t.floor===3||t.midnightT>0||t.ghostCount%2===0&&t.midnightCd<=0;t.ghost={phase:"collect",x:i?34:e.x,y:i?120:e.y,px:i?34:e.x,py:i?120:e.y,t:0,age:0,speed:Math.max(260,Math.min(900,n*150/2.2)),fireT:0,shots:0,trailT:0,twin:i,idx:0},t.ghost2=i?{phase:"collect",x:292,y:120,px:292,py:120,t:0,age:0,speed:Math.max(260,Math.min(900,n*150/2.2)),fireT:0,shots:0,trailT:0,twin:!0,idx:1}:null,t.autoT=0,t.pops=t.pops.filter(r=>r.text!=="GHOST MULTIBALL!"&&r.text!=="MAGNETS RELEASED!"&&r.text!=="TWIN GHOSTS!"),t.pops.push({x:170,y:150,text:i?"TWIN GHOSTS!":"GHOST MULTIBALL!",life:2}),an(t,1e3),ot("ghost"),ot("knocker"),Vn("knocker"),bt(t,e.x,e.y,30,Ba,260),t.ghostCount%2===0&&tm(t,"ghost")}function _c(t,e,n=0){(n===1?t.ghost2:t.ghost)&&(e.carried=!0,e.carrier=n,e.stuck=-1,e.stuckT=0,e.vx=0,e.vy=0,an(t,50),ot("scoop"),t.pops.push({x:e.x,y:e.y-14,text:"+"+(t.midnightT>0?100:50)+er(t),life:.7}),bt(t,e.x,e.y,10,Ba,150))}function qp(t,e){let n=e.idx===1?1:0,i=t.balls.filter(s=>s.carried&&(s.carrier===1?1:0)===n),r=i.length;i.forEach((s,a)=>{let o=16+Math.min(14,r*1.2),l=e.age*5+a/Math.max(1,r)*Math.PI*2,c=Math.sin(e.age*7+a)*3;s.x=Math.max(At+4,Math.min(Ce-At-4,e.x+Math.cos(l)*o)),s.y=Math.max(At+4,Math.min(ke-At-4,e.y+20+Math.sin(l)*o*.7+c)),s.vx=0,s.vy=0})}function Dx(t){let e=t.ghost;if(e){for(let n of t.balls)n.carried&&(n.carried=!1,bt(t,n.x,n.y,4,Ba,90),!n.lane&&(t.balls=t.balls.filter(i=>i!==n),t.reserve+=1));!t.balls.some(n=>n.lane)&&t.reserve>0&&Xa(t)&&(t.reserve-=1,t.balls.push(Cr())),bt(t,e.x,e.y,24,Ba,220)}}function Nx(t){if(!Xa(t))return!1;let e=t.balls.find(n=>n.lane);if(!e){if(t.reserve<=0)return!1;t.reserve-=1,e=Cr(),t.balls.push(e)}return e.lane=!1,e.carried=!1,e.stuck=-1,e.x=zn,e.y=700,e.vx=0,e.vy=-(Wp+Math.random()*Xp),e.rampSpin=Math.random()*2-1,e.launched=!0,e.launchAge=0,e.cool=0,t.plunger=1,bt(t,zn,716,6,["#fff1b8","#78f0ff","#c9a24a"],120),!0}function Fx(t){for(let e of t.balls)e.carried&&(e.carried=!1,e.stuck=-1,e.vx=(Math.random()-.5)*120,e.vy=60);t.ghost=null,t.ghost2=null;for(let e of t.balls)e.carrier=0}function fp(t,e,n,i){let r=e.idx===1?1:0;if(e.t+=n,e.age+=n,e.px=e.x,e.py=e.y,e.held&&t.holeDrag&&t.holeDrag.who===r&&(e.phase==="collect"||e.phase==="carry")){eS(t,e,r,n);return}if(e.phase==="collect"){let s=t.balls.filter(wr);if(s.length===0)e.phase="carry",e.t=0;else{let a=s[0],o=1/0;for(let h of s){let u=Math.hypot(h.x-e.x,h.y-e.y);e.twin&&((r===0?h.x<165:h.x>=165)||(u+=90)),u<o&&(o=u,a=h)}let l=Math.hypot(a.x-e.x,a.y-e.y)||1e-4,c=e.speed*mp*n;l<=c+14?(e.x=a.x,e.y=a.y):(e.x+=(a.x-e.x)/l*c,e.y+=(a.y-e.y)/l*c);for(let h of t.balls)wr(h)&&(h===a?Math.hypot(h.x-e.x,h.y-e.y)<16:Math.hypot(h.x-e.x,h.y-e.y)<24)&&_c(t,h,r);if(e.t>8)for(let h of t.balls)wr(h)&&_c(t,h,r)}}if(e.phase==="carry"){for(let u of t.balls)wr(u)&&Math.hypot(u.x-e.x,u.y-e.y)<24&&_c(t,u,r);let s=r===1?{x:fu.x-2,y:fu.y-46}:fu,a=s.x-e.x,o=s.y-e.y,l=Math.hypot(a,o),c=520*mp*n;l<=c+2?(e.x=s.x,e.y=s.y,e.fireT=-1):(e.x+=a/l*c,e.y+=o/l*c);let h=r===1&&!!t.ghost&&!!t.ghost.dumped;e.fireT===-1&&(r===0||h)&&(!t.balls.some(d=>!d.lane&&!d.carried&&d.x>jt-4&&d.y>600)&&i()||e.t>3.5)&&(Dx(t),e.phase="fire",e.t=0,e.fireT=dp,t.ghost2&&r===0&&(t.ghost2.phase="fire",t.ghost2.t=0))}if(e.phase==="fire"){let s=r===1&&!!t.ghost&&!!t.ghost.dumped;r===1&&!s?(e.x=zn-24+Math.sin(e.age*6+1.5)*3,e.y=ka-78+Math.sin(e.age*9+1)*3):(e.x=zn-6+Math.sin(e.age*6)*3,e.y=ka-34+Math.sin(e.age*9)*3,t.balls.some(o=>o.lane)||t.reserve>0?(e.fireT+=n,e.fireT>=dp&&Nx(t)&&(e.fireT=0,e.shots+=1,ot("launch"))):(e.phase="fade",e.t=0,t.ghost2&&(t.ghost2.phase="fade",t.ghost2.t=0),s&&t.ghost&&(t.ghost.phase="fade")))}if(e.phase==="fade"&&(e.y-=40*n),e.trailT+=n,e.trailT>.04&&e.phase!=="fade"){e.trailT=0;let s=r===1?Math.random()<.5?"#c9a2ff":"#ecd9ff":Math.random()<.5?"#78f0ff":"#d8fbff";t.sparks.push({x:e.x+(Math.random()-.5)*14,y:e.y+18+Math.random()*8,vx:(Math.random()-.5)*30,vy:20+Math.random()*30,life:.5,max:.5,c:s})}qp(t,e)}function Ux(t,e){let n=t.ghost;if(!n)return;if(t.phase==="over"){t.holeDrag=null,Fx(t);return}t.autoT=0;let i=t.ghost2,r=()=>!t.ghost2||t.ghost2.phase==="carry"&&t.ghost2.fireT===-1;if(i&&fp(t,i,e,r),fp(t,n,e,r),t.ghost2&&t.ghost2.dumped&&t.ghost2.phase==="fade"&&t.ghost2.t>=_u&&(bt(t,t.ghost2.x,t.ghost2.y,14,up,120),t.ghost2=null),n.phase==="fade"&&n.t>=_u){if(bt(t,n.x,n.y,14,Ba,120),n.dumped&&t.ghost2&&!t.ghost2.dumped&&t.ghost2.phase!=="fade"){let s=t.ghost2;for(let a of t.balls)a.carried&&a.carrier===1&&(a.carrier=0);s.idx=0,t.holeDrag&&t.holeDrag.who===1&&(t.holeDrag.who=0),t.ghost=s,t.ghost2=null;return}t.ghost2&&bt(t,t.ghost2.x,t.ghost2.y,14,up,120),t.ghost=null,t.ghost2=null,t.holeDrag=null,t.autoT=0}}function Ox(t,e){e.ghost2&&pp(t,e.ghost2),e.ghost&&pp(t,e.ghost)}function pp(t,e){let n=e.phase==="fade"?Math.max(0,1-e.t/_u):Math.min(1,e.age/.25),i=e.x<e.px-.01?-1:1,r=!!e.held,s=Math.sin(e.age*3.1)*3.4+Math.sin(e.age*1.7+1.1)*1.2,a=Math.sin(e.age*2.3)*.06;t.save();{let m=e.px-e.x,x=e.py-e.y,E=Math.hypot(m,x),S=E>.01?m/E:0,A=E>.01?x/E:1,M=e.idx===1?"200, 160, 255":"140, 240, 255";for(let y=1;y<=5;y++){let T=y*7+Math.sin(e.age*4+y)*1.5,N=S*T+Math.sin(e.age*3+y*1.7)*3,P=A*T+14+y*3.2+Math.cos(e.age*2.6+y)*2,F=5.5-y*.8,H=n*(.34-y*.055),D=t.createRadialGradient(e.x+N,e.y+P,.5,e.x+N,e.y+P,F*1.8);D.addColorStop(0,"rgba("+M+", "+Math.max(0,H).toFixed(3)+")"),D.addColorStop(1,"rgba("+M+", 0)"),t.fillStyle=D,t.beginPath(),t.arc(e.x+N,e.y+P,F*1.8,0,Math.PI*2),t.fill()}}t.save(),t.globalAlpha=n,t.translate(e.x,e.y+s),t.rotate(a),r&&(t.rotate(Math.sin(e.age*26)*.12),t.scale(1.08,1.08),t.beginPath(),t.arc(0,0,30,0,Math.PI*2),t.lineWidth=2.5,t.strokeStyle="rgba(150, 250, 255, "+(.55+.35*Math.sin(e.age*14)).toFixed(3)+")",t.stroke());let o=e.idx===1;for(let m=3;m>=1;m--){let x=(r?30:24)+m*9+Math.sin(e.age*2.4+m)*2,E=t.createRadialGradient(0,2,2,0,2,x);E.addColorStop(0,o?"rgba(220, 190, 255, 0.16)":"rgba(200, 250, 255, 0.16)"),E.addColorStop(.7,o?"rgba(170, 120, 255, 0.08)":"rgba(110, 230, 255, 0.08)"),E.addColorStop(1,"rgba(120, 240, 255, 0)"),t.fillStyle=E,t.beginPath(),t.arc(0,2,x,0,Math.PI*2),t.fill()}let l=r?54:40,c=t.createRadialGradient(0,0,4,0,0,l);c.addColorStop(0,r?"rgba(225, 255, 255, 0.9)":o?"rgba(236, 217, 255, 0.55)":"rgba(190, 250, 255, 0.55)"),c.addColorStop(.5,o?"rgba(190, 150, 255, 0.24)":"rgba(120, 240, 255, 0.22)"),c.addColorStop(1,o?"rgba(190, 150, 255, 0)":"rgba(120, 240, 255, 0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,l,0,Math.PI*2),t.fill();let h=17,u=-20,d=18;t.beginPath(),t.moveTo(-h,d),t.lineTo(-h,u+14),t.arc(0,u+14,h,Math.PI,0,!1),t.lineTo(h,d);let f=4;for(let m=0;m<f;m++){let x=h-m*(2*h)/f,E=h-(m+1)*(2*h)/f,S=Math.sin(e.age*10+m*1.3)*2.5;t.quadraticCurveTo((x+E)/2,d+7+S,E,d+(m%2===0?0:1))}t.closePath();let p=t.createLinearGradient(0,u,0,d+6);p.addColorStop(0,"rgba(255, 255, 255, 0.92)"),p.addColorStop(.6,o?"rgba(236, 222, 255, 0.78)":"rgba(214, 250, 255, 0.78)"),p.addColorStop(1,o?"rgba(196, 160, 255, 0.55)":"rgba(140, 235, 255, 0.55)"),t.fillStyle=p,t.fill(),t.lineWidth=1.4,t.strokeStyle=o?"rgba(196, 160, 255, 0.9)":"rgba(120, 240, 255, 0.9)",t.stroke(),t.lineWidth=5,t.lineCap="round",t.strokeStyle="rgba(225, 252, 255, 0.8)";let _=e.phase==="fire"?-10:2;t.beginPath(),t.moveTo(-h+2,0),t.quadraticCurveTo(-h-7,-2+_*.4,-h-9,_),t.moveTo(h-2,0),t.quadraticCurveTo(h+7,-2+_*.4,h+9,_),t.stroke();let g=i*1.2;for(let m of[-6,6])t.beginPath(),t.ellipse(m+g,-6,3.2,4.2,0,0,Math.PI*2),t.fillStyle="#0e2a3a",t.fill(),t.beginPath(),t.arc(m+g+1,-7.5,1.2,0,Math.PI*2),t.fillStyle="#ffffff",t.fill();t.beginPath(),t.arc(g,1,3.2,.15*Math.PI,.85*Math.PI),t.lineWidth=1.4,t.strokeStyle="#0e2a3a",t.stroke(),t.restore(),t.globalAlpha=1}var nr={x:40,y:712,r:16},Yp=72,kx=40,mp=.72,Zp=36,Jp=.42;function ir(t,e){return e===1?t.ghost2:t.ghost}function Kp(t,e){return ir(t,e)?t.balls.filter(n=>n.carried&&(n.carrier===1?1:0)===e).length:0}function $p(t,e,n){return!(!e||e.dumped||t.phase==="over"||e.phase!=="collect"&&e.phase!=="carry")}function Bx(t,e,n){let i=ir(t,e);i.held=!0,t.holeDrag={who:e,id:n,tx:i.x,ty:i.y},t.holePress=null,ot("ghostCatch")}function Cu(t,e,n,i){if(t.holeDrag)return!1;let r=-1,s=Yp;for(let a of[0,1]){let o=ir(t,a);if(!$p(t,o,a)||!o)continue;let l=Math.min(Math.hypot(e-o.x,n-o.y),Math.hypot(e-o.x,n-(o.y+20)));l<s&&(s=l,r=a)}return r===-1?!1:(Bx(t,r,i),!0)}function Gx(t,e,n,i){return Cu(t,e,n,i)?!0:(t.holeDrag||(t.holePress={id:i,x:e,y:n}),!1)}function Hx(t,e,n,i){let r=t.holeDrag;if(r){if(r.id!==i)return;r.tx=Math.max(22,Math.min(Ce-22,e)),r.ty=Math.max(26,Math.min(ke-30,n));return}let s=t.holePress;!s||s.id!==i||(s.x=e,s.y=n,Cu(t,e,n,i))}function gp(t,e,n=!1){t.holePress&&t.holePress.id===e&&(t.holePress=null);let i=t.holeDrag;if(!i||i.id!==e)return;let r=ir(t,i.who);t.holeDrag=null,r&&(r.held=!1,!n&&Math.hypot(r.x-nr.x,r.y-nr.y)<Zp&&Kp(t,i.who)>=1&&jp(t,i.who))}function jp(t,e){let n=ir(t,e);if(!n)return;let i=t.balls.filter(a=>a.carried&&(a.carrier===1?1:0)===e),r=i.length;if(r===0)return;i.forEach((a,o)=>{t.holeDrops.push({x0:a.x,y0:a.y,t:0,delay:o*.035}),a.carried=!1,a.carrier=0}),t.balls=t.balls.filter(a=>!i.includes(a)),t.reserve+=r,!t.balls.some(a=>a.lane)&&t.reserve>0&&Xa(t)&&(t.reserve-=1,t.balls.push(Cr()));let s=an(t,1e3*r);t.holePops.push({text:"+"+s.toLocaleString()+"!",sub:"1000 x "+r+(s!==1e3*r?er(t):""),t:0}),t.holeFlash=1,t.holeDumps+=1,ot("knocker"),Vn("knocker"),ot("scoop"),bt(t,nr.x,nr.y,26,["#ffd166","#fff1b8","#7dff9a","#ffffff"],200),t.holeDrag&&t.holeDrag.who===e&&(t.holeDrag=null),n.held=!1,n.dumped=!0,e===1||t.ghost2&&!t.ghost2.dumped&&t.ghost2.phase,n.phase="fade",n.t=0}function zx(t,e){t.holeFlash=Math.max(0,t.holeFlash-e*1.4);for(let r of t.holeDrops)r.t+=e;t.holeDrops=t.holeDrops.filter(r=>r.t<r.delay+Jp);for(let r of t.holePops)r.t+=e;t.holePops=t.holePops.filter(r=>r.t<1.8);let n=t.holePress;n&&!t.holeDrag&&(t.phase==="over"?t.holePress=null:Cu(t,n.x,n.y,n.id));let i=t.holeDrag;if(i){let r=ir(t,i.who);(!r||t.phase==="over"||r.phase==="fade"||r.phase==="fire")&&(r&&(r.held=!1),t.holeDrag=null)}}function Qp(t){let e=t.fartGhost;return!!e&&!e.tapped&&t.phase!=="over"&&e.travel<=Cs+.2}function Vx(t,e,n){if(!Qp(t))return!1;let i=t.fartGhost,r=Ec(i.travel);if(Math.hypot(e-r.x,n-r.y)>im)return!1;i.tapped=!0,i.freeze=_p,i.blush=_p+.35,t.megaWave={x:r.x,y:r.y+10,t:0},ot("megaFart");for(let a of t.balls)a.lane||a.carried||a.cannon||a.stuck>=0||(a.vy=-Math.max(640,Math.abs(a.vy)*.4+640),a.vx+=(Math.random()-.5)*160,Li(a,1150),a.x=Math.max(At+3,Math.min(jt-At-3,a.x)),a.y=Math.max(At+3,Math.min(Np-At,a.y)),bt(t,a.x,a.y+6,8,["#b8f25a","#8be83c","#e6ffb0","#ffffff"],160));let s=an(t,2500);return Ii(t,"MEGA TOOT! +"+s.toLocaleString(),"\u{1F4A8}","#b8f25a"),bt(t,r.x,r.y+12,40,["#8be83c","#b8f25a","#5ec428","#e6ffb0"],320),!0}var Wx=64,Xx=20;function em(t,e,n){if(t.jamGear<0||t.phase==="over")return!1;let i=qa(t);return Math.hypot(e-i.x,n-(i.y-4))<=Wx}function qx(t,e,n){if(t.jamGear<0)return;let i=qa(t),r=Math.hypot(e,n)||1,s=e/r,a=n/r;r<1&&(s=i.x>160?1:-1,a=-.6);let o=760;t.flyers.push({kind:"gremlin",x:i.x,y:i.y,vx:s*o,vy:a*o-60,rot:0,vr:(s>=0?1:-1)*28,life:1.1,max:1.1}),bt(t,i.x,i.y,30,["#ffd166","#fff1b8","#ff8a3d","#ffffff","#ff4a2a"],340),hm(t,!0)}var Yx=3,Zx=5,Jx=25;function Kx(t,e){t.goldenCd=Math.max(0,t.goldenCd-e),t.goldenAge+=e,t.goldenT>0&&(t.goldenT=Math.max(0,t.goldenT-e),t.phase==="over"&&(t.goldenT=0));let n=(t.keys.left||t.ptr.left)&&(t.keys.right||t.ptr.right);if(t.phase==="play"&&n){if(t.goldenHold+=e,t.goldenHold>=Yx&&t.goldenT<=0&&t.goldenCd<=0){t.goldenT=Zx,t.goldenCd=Jx,t.goldenAge=0,t.goldenHold=0,Ii(t,"5X GOLDEN BUMPERS!","5 SECONDS","#ffd23f"),ot("goldenBumpers");for(let i of t.bumpers)bt(t,i.x,i.y,18,["#ffd23f","#fff1b8","#ffb300","#ffffff"],200)}}else t.goldenHold=0}function $x(t,e,n,i){t.holeDrag||Vx(t,e,n)||em(t,e,n)&&(t.gremlinPress={id:i,x0:e,y0:n,x:e,y:n})}function jx(t,e,n,i){let r=t.gremlinPress;if(!(!r||r.id!==i)){if(t.holeDrag){t.gremlinPress=null;return}if(r.x=e,r.y=n,t.jamGear<0){t.gremlinPress=null;return}Math.hypot(e-r.x0,n-r.y0)>=Xx&&(t.gremlinPress=null,qx(t,e-r.x0,n-r.y0))}}function yp(t,e){t.gremlinPress&&t.gremlinPress.id===e&&(t.gremlinPress=null)}function Qx(t,e){if(e.goldenT<=0)return;let n=Math.min(1,e.goldenT/.5),i=e.goldenAge;e.bumpers.forEach(r=>{let s=.5+.5*Math.sin(i*9);t.save();let a=t.createRadialGradient(r.x,r.y,r.r*.4,r.x,r.y,r.r+20);a.addColorStop(0,"rgba(255, 226, 110, "+(.75*n).toFixed(3)+")"),a.addColorStop(1,"rgba(255, 190, 30, 0)"),t.fillStyle=a,t.beginPath(),t.arc(r.x,r.y,r.r+20,0,Math.PI*2),t.fill(),t.globalAlpha=.92*n;let o=t.createRadialGradient(r.x-r.r*.3,r.y-r.r*.3,2,r.x,r.y,r.r);o.addColorStop(0,"#fffbe0"),o.addColorStop(.45,"#ffd23f"),o.addColorStop(1,"#c98a00"),t.fillStyle=o,t.beginPath(),t.arc(r.x,r.y,r.r-1,0,Math.PI*2),t.fill(),t.globalAlpha=n,t.lineWidth=2.5+s*1.5,t.strokeStyle="#fff4b0",t.beginPath(),t.arc(r.x,r.y,r.r+4,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(255, 255, 255, "+(.5+.5*s).toFixed(3)+")",t.lineWidth=2,t.beginPath(),t.arc(r.x,r.y,r.r+8,i*5,i*5+1.1),t.stroke(),t.beginPath(),t.arc(r.x,r.y,r.r+8,i*5+Math.PI,i*5+Math.PI+1.1),t.stroke(),t.fillStyle="#7a4a00",t.font="900 11px 'Arial Black', Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("5X",r.x,r.y+1),t.restore()}),t.globalAlpha=1}function eS(t,e,n,i){let r=t.holeDrag;e.t+=i,e.age+=i,e.px=e.x,e.py=e.y;let s=1-Math.exp(-i*22);e.x+=(r.tx-e.x)*s,e.y+=(r.ty-e.y)*s;for(let a of t.balls)wr(a)&&Math.hypot(a.x-e.x,a.y-e.y)<kx&&_c(t,a,n);e.phase==="collect"&&!t.balls.some(wr)&&(e.phase="carry",e.t=0),qp(t,e),Math.hypot(e.x-nr.x,e.y-nr.y)<Zp&&Kp(t,n)>=1&&jp(t,n)}function tS(t,e,n){let i=nr,r=e.nightBlend,s=0;if(e.holeDrag){let u=ir(e,e.holeDrag.who);u&&(s=Math.max(0,1-Math.hypot(u.x-i.x,u.y-i.y)/110))}let a=Math.max(s,e.holeFlash);if(t.save(),a>.02){let u=t.createRadialGradient(i.x,i.y,i.r*.6,i.x,i.y,i.r+22);u.addColorStop(0,"rgba(255, 226, 120, "+(.75*a).toFixed(3)+")"),u.addColorStop(.6,"rgba(125, 255, 154, "+(.4*a).toFixed(3)+")"),u.addColorStop(1,"rgba(125, 255, 154, 0)"),t.fillStyle=u,t.beginPath(),t.arc(i.x,i.y,i.r+22,0,Math.PI*2),t.fill()}t.beginPath(),t.ellipse(i.x+1.5,i.y+2.5,i.r+5,i.r+4,0,0,Math.PI*2),t.fillStyle="rgba(20, 10, 2, 0.35)",t.fill();let o=t.createLinearGradient(i.x-i.r,i.y-i.r,i.x+i.r,i.y+i.r);o.addColorStop(0,a>.02?"#fff3b0":"#f3d98a"),o.addColorStop(.5,"#c9a24a"),o.addColorStop(1,"#7a5818"),t.beginPath(),t.arc(i.x,i.y,i.r+3.5,0,Math.PI*2),t.fillStyle=o,t.fill(),t.lineWidth=1.2,t.strokeStyle="#4a3208",t.stroke(),a>.02&&(t.beginPath(),t.arc(i.x,i.y,i.r+3.5,0,Math.PI*2),t.lineWidth=2.5,t.strokeStyle="rgba(255, 236, 140, "+a.toFixed(3)+")",t.stroke());let l=t.createRadialGradient(i.x+3,i.y+4,1,i.x,i.y,i.r);l.addColorStop(0,"#050302"),l.addColorStop(.7,"#120b06"),l.addColorStop(1,"#3a2612"),t.beginPath(),t.arc(i.x,i.y,i.r,0,Math.PI*2),t.fillStyle=l,t.fill(),t.beginPath(),t.arc(i.x,i.y,i.r-.5,Math.PI*1.05,Math.PI*1.95),t.lineWidth=2.2,t.strokeStyle="rgba(0, 0, 0, 0.7)",t.stroke(),t.beginPath(),t.arc(i.x,i.y,i.r-1,Math.PI*.1,Math.PI*.9),t.lineWidth=1.4,t.strokeStyle="rgba(255, 220, 150, 0.28)",t.stroke();for(let u of e.holeDrops){let d=Math.max(0,Math.min(1,(u.t-u.delay)/Jp));if(u.t<u.delay)continue;let f=d*d,p=u.x0+(i.x-u.x0)*f,_=u.y0+(i.y-u.y0)*f,g=At*(1-.85*d);t.save(),t.beginPath(),t.arc(i.x,i.y,i.r,0,Math.PI*2),t.clip();let m=t.createRadialGradient(p-2,_-2,1,p,_,Math.max(.5,g));m.addColorStop(0,"#ffffff"),m.addColorStop(.5,"#d5dbe1"),m.addColorStop(1,"#6d7680"),t.globalAlpha=1-d*.3,t.beginPath(),t.arc(p,_,g,0,Math.PI*2),t.fillStyle=m,t.fill(),t.restore()}t.restore();let c=44,h=681;t.save(),t.fillStyle=r>.5?"rgba(10, 12, 34, 0.88)":"rgba(36, 20, 6, 0.86)",t.strokeStyle="#e2bf62",t.lineWidth=1.6,t.beginPath(),typeof t.roundRect=="function"?t.roundRect(c-27,h-14,54,29,5):t.rect(c-27,h-14,54,29),t.fill(),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="bold 16px sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0, 0, 0, 0.85)",t.strokeText("1000",c,h-5),t.fillStyle="#ffe27a",t.fillText("1000",c,h-5),t.font="bold 9px sans-serif",t.lineWidth=2.4,t.strokeText("POINTS",c,h+8),t.fillStyle="#fff6dc",t.fillText("POINTS",c,h+8),t.textBaseline="alphabetic",t.restore()}function nS(t,e){for(let n of e.holePops){let i=Math.max(0,Math.min(1,(1.8-n.t)/.5)),r=640-n.t*26,s=n.t<.18?1+(.18-n.t)*2.2:1;t.save(),t.globalAlpha=i,t.translate(78,r),t.scale(s,s),t.textAlign="center",t.lineJoin="round",t.font="bold 22px sans-serif",t.lineWidth=5,t.strokeStyle="rgba(30, 14, 2, 0.9)",t.strokeText(n.text,0,0),t.fillStyle="#ffe066",t.fillText(n.text,0,0),t.font="bold 11px sans-serif",t.lineWidth=3.5,t.strokeText(n.sub,0,15),t.fillStyle="#ffffff",t.fillText(n.sub,0,15),t.restore()}t.globalAlpha=1}var iS=30,rS=10,sS=8,Ts=165,Es=26,ws=125,Pi=14,Ga=.78,Rs=2.6,vu=["#bfe9ff","#e8f6ff","#ffffff","#8fd3ff","#c9a2ff"];function tm(t,e){t.phase!=="over"&&(t.midnightT>0||t.midnightCd>0&&e==="stuck"||(t.midnightT=iS,t.midnightAge=0,t.midnightCount+=1,t.pendA=-Ga,t.pendW=0,t.score+=1500,ot("knocker"),Vn("knocker"),ot("midnight"),t.pops=t.pops.filter(n=>n.text!=="MIDNIGHT MODE!"),t.pops.push({x:163,y:250,text:"MIDNIGHT MODE!",life:2.4}),bt(t,163,200,40,vu,280)))}function Pu(t){let e=t.pendA;return{x:Ts+Math.sin(e)*ws,y:Es+Math.cos(e)*ws,vx:Math.cos(e)*ws*t.pendW,vy:-Math.sin(e)*ws*t.pendW}}function aS(t,e){t.midnightCd=Math.max(0,t.midnightCd-e);let n=t.midnightT>0?1:0;if(t.nightBlend+=(n-t.nightBlend)*Math.min(1,e*2.2),Math.abs(n-t.nightBlend)<.005&&(t.nightBlend=n),t.midnightT<=0){t.timerStarted&&t.phase!=="over"&&t.balls.filter(l=>l.stuck>=0&&!l.carried).length>=sS&&tm(t,"stuck");return}if(t.phase==="over"){t.midnightT=0;return}t.midnightAge+=e,t.midnightT=Math.max(0,t.midnightT-e);let i=t.pendA;t.pendA=-Ga*Math.cos(t.midnightAge*Rs),t.pendW=e>0?(t.pendA-i)/e:0;let r=Math.sign(Math.sin((t.midnightAge-e)*Rs)),s=Math.sign(Math.sin(t.midnightAge*Rs));if(r!==s&&t.midnightAge>e&&ot("pendulum"),t.midnightT===0){t.midnightCd=rS,t.pops.push({x:163,y:230,text:"MIDNIGHT OVER",life:1.6});return}let a=Pu(t);for(let o of t.balls){if(o.lane||o.carried)continue;o.pendCd=Math.max(0,(o.pendCd??0)-e);let l=Math.hypot(o.x-a.x,o.y-a.y);if(o.stuck>=0){l<Pi+At+12&&o.pendCd<=0&&!t.ghost&&(Pr(t,o,120),o.vy-=60,o.pendCd=.6,yi(t,"pendulum"),an(t,200),t.knockoffs+=1,t.pops.push({x:o.x,y:o.y-14,text:"PENDULUM +"+200*Rr(t)+er(t),life:1}),bt(t,o.x,o.y,16,vu,220),ot("knock"));continue}let c=Pi+At;if(l<c&&l>1e-4){let h=(o.x-a.x)/l,u=(o.y-a.y)/l;o.x=a.x+h*c,o.y=a.y+u*c;let d=o.vx-a.vx,f=o.vy-a.vy,p=d*h+f*u;p<0&&(o.vx-=1.7*p*h,o.vy-=1.7*p*u);let _=Math.hypot(a.vx,a.vy);_>1&&(o.vx+=a.vx/_*Math.min(260,_*.6),o.vy+=a.vy/_*Math.min(260,_*.6)),o.vx+=h*80,o.vy+=u*80,Li(o,1150),o.pendCd<=0&&(o.pendCd=.35,yi(t,"pendulum"),an(t,150),t.pops.push({x:o.x,y:o.y-14,text:"+"+150*Rr(t)+er(t),life:.8}),bt(t,o.x,o.y,10,vu,180),ot("knock"))}}}var oS=4,nm=.12,Iu=0,Dn={hintStart:-1,flips:0,flashSide:0,flashAt:-1};function lS(t){let e=performance.now();Dn.hintStart<0&&(Dn.hintStart=e);let n=(e-Dn.hintStart)/1e3,i=0;if(Dn.flips<2&&n<3.1&&(i=n<2.5?1:Math.max(0,1-(n-2.5)/.6)),t.save(),i>0){t.globalAlpha=.34*i,t.strokeStyle="#ffe6a8",t.fillStyle="#fff1cc",t.lineWidth=1.5,t.setLineDash([5,4]);let r=ke*.35;t.strokeRect(6,6,Ce/2-10,r-12),t.strokeRect(Ce/2+4,6,Ce/2-10,r-12),t.strokeRect(6,r+4,Ce/2-10,ke-r-12),t.strokeRect(Ce/2+4,r+4,Ce/2-10,ke-r-12),t.setLineDash([]),t.font="bold 12px Georgia, serif",t.textBaseline="middle",t.textAlign="left",t.fillText("NUDGE \u25C0",14,22),t.textAlign="right",t.fillText("\u25B6 NUDGE",Ce-14,22),t.font="bold 13px Georgia, serif",t.textAlign="left",t.fillText("\u25C0 LEFT FLIP",14,ke-22),t.textAlign="right",t.fillText("RIGHT FLIP \u25B6",Ce-14,ke-22)}if(Dn.flashSide!==0&&Dn.flashAt>=0){let r=(e-Dn.flashAt)/1e3;if(r<.28){let s=1-r/.28,a=Dn.flashSide<0?0:Ce/2,o=t.createRadialGradient(Dn.flashSide<0?0:Ce,0,4,Dn.flashSide<0?0:Ce,0,Ce*.55);o.addColorStop(0,"rgba(255, 226, 150, "+(.42*s).toFixed(3)+")"),o.addColorStop(1,"rgba(255, 200, 90, 0)"),t.fillStyle=o,t.fillRect(a,0,Ce/2,ke*.35)}}t.restore()}function cS(t){if(t.phase==="over"||t.tiltT>0)return;t.timerStarted=!0,t.shakeT=nm,ot("nudge");for(let n of t.balls)n.lane||n.carried||n.stuck>=0||(n.vx+=(Math.random()*2-1)*75+Iu*55,n.vy-=95,Li(n,1150));let e=t.balls.filter(n=>n.stuck>=0&&!n.carried&&n.stuckT>1);if(e.length>0&&!t.ghost){let n=t.tiltHeat>=1;if(n||Math.random()<.45){let i=Math.min(e.length,n||Math.random()<.4?2:1);for(let r=0;r<i;r++){let s=Math.floor(Math.random()*e.length),a=e.splice(s,1)[0];Pr(t,a,60),bt(t,a.x,a.y,10,["#fff1b8","#c9a24a","#ffffff"],160)}ot("thunk")}}t.tiltHeat+=1,t.tiltGrace=.9,t.tiltHeat>=3?(t.tiltT=oS,t.tiltHeat=0,t.dangerT=0,t.dangerShown=!1,t.keys.left=!1,t.keys.right=!1,t.ptr.left=!1,t.ptr.right=!1,ot("tilt"),Vn("tilt"),t.pops=t.pops.filter(n=>n.text!=="DANGER!")):t.tiltHeat>=2&&(t.dangerT=1.2,t.dangerShown=!0,ot("danger"))}function hS(t,e){if(t.nudgeQueued&&(t.nudgeQueued=!1,cS(t),Iu=0),t.shakeT=Math.max(0,t.shakeT-e),t.shakeT>0){let n=t.shakeT/nm;t.shakeX=(Math.random()*2-1)*7*n,t.shakeY=(Math.random()*2-1)*9*n}else t.shakeX=0,t.shakeY=0;if(t.tiltT>0)t.tiltT=Math.max(0,t.tiltT-e),t.tiltT===0&&(ot("tiltClear"),t.pops.push({x:163,y:440,text:"TILT CLEARED",life:1.2}));else{let n=Math.min(e,t.tiltGrace);t.tiltGrace=Math.max(0,t.tiltGrace-e),t.tiltHeat=Math.max(0,t.tiltHeat-(e-n)*.75),t.tiltHeat<1.5&&(t.dangerShown=!1)}t.dangerT=Math.max(0,t.dangerT-e)}function uS(t){let e=Math.floor(t.score/5e3);e>t.knockerMark&&(t.knockerMark=e,ot("knocker"),Vn("knocker"),t.pops.push({x:163,y:300,text:(e*5e3).toLocaleString()+"!",life:1.4}))}var dS=4.8,Cs=2.1,im=72,_p=.45,rm=.7,fc=["#8be83c","#b8f25a","#5ec428"];function Ec(t){let e=Math.min(1,t/Cs),n=e*e*(3-2*e)*.35+e*.65;return{x:-24+(Ce+36+24)*n,y:265+Math.sin(t*9)*14}}function fS(t,e){t.phase!=="over"&&t.timerStarted&&!t.twoMinWarned&&t.timeLeft<=120&&(t.twoMinWarned=!0,t.fartGhost={t:0,puffs:[],spawn:0,seed:Math.random()*10,travel:0,freeze:0,tapped:!1,blush:0},ot("fart"));let n=t.fartGhost;if(!n)return;if(n.t+=e,n.freeze>0?n.freeze=Math.max(0,n.freeze-e):n.travel+=e,n.blush=Math.max(0,n.blush-e),t.megaWave&&(t.megaWave.t+=e,t.megaWave.t>=rm&&(t.megaWave=null)),n.travel<=Cs+.05){n.spawn+=e;let r=Ec(n.travel);for(;n.spawn>=.035;){n.spawn-=.035;let s=r.x-20,a=r.y+14;for(let o=0;o<2;o++)n.puffs.push({x:s-Math.random()*8,y:a+(Math.random()-.5)*10,r:7+Math.random()*6,vx:-35-Math.random()*30,vy:6+Math.random()*14,age:0,life:4.2,c:Math.floor(Math.random()*3),wob:Math.random()*Math.PI*2})}}let i=n.t>1.2?Math.min(1,(n.t-1.2)/.9):0;for(let r of n.puffs){if(r.age+=e,r.x+=r.vx*e,r.y+=r.vy*e,r.vx*=Math.max(0,1-1.6*e),r.vy*=Math.max(0,1-1.2*e),r.r+=(r.r<22?9:1)*e,i>0){let s=Math.min(1,i*2.4*e);r.x+=(165-r.x)*s,r.y+=(262-r.y)*s}n.t>3.8&&(r.y-=34*e)}n.puffs=n.puffs.filter(r=>r.age<r.life),n.t>=dS&&(t.fartGhost=null)}function pc(t,e,n,i,r,s){let a=t.createRadialGradient(e-i*.3,n-i*.3,i*.1,e,n,i);a.addColorStop(0,r),a.addColorStop(.7,r),a.addColorStop(1,"rgba(120, 200, 40, 0)"),t.globalAlpha=s,t.fillStyle=a,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fill(),t.globalAlpha=s*.45,t.strokeStyle="#e6ffb0",t.lineWidth=1.2,t.beginPath(),t.arc(e,n,i*.82,0,Math.PI*2),t.stroke()}function vp(t,e,n,i,r,s){t.font="900 "+r+"px 'Arial Black', Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.globalAlpha=s*.85,t.fillStyle="#0d2206",t.fillText(e,n+3,i+4),t.globalAlpha=s,t.lineWidth=9,t.strokeStyle="#2f7a12",t.strokeText(e,n,i),t.lineWidth=4,t.strokeStyle="#5ec428",t.strokeText(e,n,i);let a=t.createLinearGradient(0,i-r/2,0,i+r/2);a.addColorStop(0,"#f2ffb8"),a.addColorStop(.5,"#c8f86a"),a.addColorStop(1,"#8be83c"),t.fillStyle=a,t.fillText(e,n,i)}function pS(t,e){let n=e.fartGhost;if(!n)return;let i=n.t,r=i>3.8?Math.max(0,1-(i-3.8)/1):1,s=i>3.8?(i-3.8)*34:0,a=i<1.2?0:Math.min(1,(i-1.2)/1.4),o=1-a*.92;t.save();for(let c of n.puffs){if(rn)break;let h=Math.min(1,(c.life-c.age)/.5)*Math.min(1,c.age/.08+.3),u=Math.sin(i*5+c.wob)*2;pc(t,c.x+u,c.y,c.r,fc[c.c],.62*h*o*r)}if(a>0){let c=a*r;for(let h=0;h<7;h++){let u=h*.9+n.seed;pc(t,165+Math.cos(u)*70,262-s+Math.sin(u*1.7)*30,34+h%3*6,fc[h%3],.22*c*(1-a*.5))}}if(a>0){let c=Math.min(1,a*1.25)*r,h=.55+.45*(1-Math.pow(1-a,3))+Math.sin(i*7)*.015*a;t.save(),t.translate(165,262-s),t.scale(h,h),vp(t,"TWO MINUTE",0,-24,40,c),vp(t,"WARNING!",0,24,46,c),t.restore();let u=Math.min(1,a*1.5)*r;for(let d=0;d<5;d++){let f=(i*.6+d*.21)%1,p=70+d*48+Math.sin(i*3+d)*5,_=262-s-58-f*46;pc(t,p,_,7+f*9,fc[(d+1)%3],.4*u*(1-f))}t.globalAlpha=.75*u,t.strokeStyle="#7fd62f",t.lineWidth=2.2,t.lineCap="round";for(let d=0;d<4;d++){let f=95+d*52,p=262-s-62;t.beginPath();for(let _=0;_<=12;_++){let g=p-_*2.4,m=f+Math.sin(_*.7+i*6+d)*4;_===0?t.moveTo(m,g):t.lineTo(m,g)}t.stroke()}}let l=e.megaWave;if(l){let c=Math.min(1,l.t/rm),h=1-Math.pow(1-c,2);t.save();for(let u=0;u<10;u++){let d=u*.628+.3,f=18+h*120;pc(t,l.x+Math.cos(d)*f*.8,l.y+Math.sin(d)*f*.6,14+h*26,fc[u%3],.5*(1-c))}t.globalAlpha=.9*(1-c),t.strokeStyle="#b8f25a",t.lineWidth=7*(1-c)+1.5,t.beginPath(),t.arc(l.x,l.y,14+h*150,0,Math.PI*2),t.stroke(),t.globalAlpha=.7*(1-c),t.strokeStyle="#e6ffb0",t.lineWidth=3,t.beginPath(),t.arc(l.x,l.y,8+h*100,0,Math.PI*2),t.stroke(),t.restore()}if(!rn&&n.travel<=Cs+.25){let c=Ec(n.travel),h=n.blush>0?Math.min(1,n.blush/.12):0,u=n.freeze>0,d=Math.min(1,i/.12),f=i>Cs?Math.max(0,1-(i-Cs)/.25):1;t.save(),t.globalAlpha=d*f,t.translate(c.x,c.y+(u?Math.sin(n.blush*40)*1.5:0)),t.rotate(u?.1:.28+Math.sin(i*9)*.06),t.scale(u?1.38:1.2,u?1.38:1.2);let p=t.createRadialGradient(0,0,4,0,0,38);p.addColorStop(0,"rgba(200, 252, 255, 0.55)"),p.addColorStop(1,"rgba(120, 240, 255, 0)"),t.fillStyle=p,t.beginPath(),t.arc(0,0,38,0,Math.PI*2),t.fill();let _=16,g=-19,m=16;t.beginPath(),t.moveTo(-_,m),t.lineTo(-_,g+13),t.arc(0,g+13,_,Math.PI,0,!1),t.lineTo(_,m);for(let E=0;E<4;E++){let S=_-E*(2*_)/4,A=_-(E+1)*(2*_)/4,M=Math.sin(i*22+E*1.3)*3;t.quadraticCurveTo((S+A)/2,m+7+M,A,m+(E%2===0?0:1))}t.closePath();let x=t.createLinearGradient(0,g,0,m+6);h>0?(x.addColorStop(0,"rgba(255, 214, 226, 0.98)"),x.addColorStop(.6,"rgba(255, 176, 200, 0.92)"),x.addColorStop(1,"rgba(255, 140, 175, 0.8)")):(x.addColorStop(0,"rgba(255, 255, 255, 0.97)"),x.addColorStop(.6,"rgba(220, 252, 255, 0.88)"),x.addColorStop(1,"rgba(150, 238, 255, 0.7)")),t.fillStyle=x,t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(90, 225, 250, 0.95)",t.stroke(),t.lineWidth=4.5,t.lineCap="round",t.strokeStyle="rgba(225, 252, 255, 0.9)",t.beginPath(),t.moveTo(-_+2,2),t.quadraticCurveTo(-_-8,4+Math.sin(i*18)*3,-_-12,10),t.moveTo(_-2,0),t.quadraticCurveTo(_+6,-6,_+9,-12),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.ellipse(-6,-8,5.5,6.5,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(6.5,-8.5,5,6,0,0,Math.PI*2),t.fill(),t.fillStyle="#14324a",t.beginPath(),t.arc(-8,-7.5,2.8,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(4.8,-8,2.6,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(-8.8,-8.5,1,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(4,-9,.9,0,Math.PI*2),t.fill(),t.fillStyle="#1d3b55",t.beginPath(),t.moveTo(-9,2),t.quadraticCurveTo(1,12,10,1),t.quadraticCurveTo(1,5,-9,2),t.closePath(),t.fill(),t.fillStyle="#ff7a9a",t.beginPath(),t.ellipse(2,6.2,3.2,2.2,.2,0,Math.PI*2),t.fill(),t.fillStyle=h>0?"rgba(255, 70, 120, 0.85)":"rgba(255, 140, 170, 0.45)",t.beginPath(),t.ellipse(-11,0,h>0?4.4:3,h>0?3:2,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(12,-1,h>0?4.4:3,h>0?3:2,0,0,Math.PI*2),t.fill(),t.restore()}t.globalAlpha=1,t.restore()}function mS(t){t.score=0,t.ghost=null,t.ghost2=null,t.ghostCount=0,t.midnightT=0,t.midnightAge=0,t.nightBlend=0,t.midnightCount=0,t.midnightCd=0,t.pendA=0,t.pendW=0,t.tiltHeat=0,t.tiltGrace=0,t.tiltT=0,t.dangerT=0,t.dangerShown=!1,t.shakeT=0,t.nudgeQueued=!1,t.knockerMark=0;for(let e of t.balls)e.carried=!1,e.carrier=0;for(let e of t.balls)e.cannon=!1;t.combo=0,t.comboT=0,t.comboCd=0,t.comboKnocks=0,t.breakerShown=!1,t.callouts=[],t.flyers=[],t.jamNext=Au(t),t.jamGear=-1,t.lastJamGear=-1,t.jamT=0,t.jamAge=0,t.jams=0,t.gearBusters=0,t.skillT=0,t.skillAge=0,t.skillHits=0,t.trapNext=Ha,t.trapT=0,t.trapAge=0,t.trapCd=0,t.trapOpens=0,t.cannonBall=null,t.cannonT=0,t.cannonAge=0,t.cannonShots=0,t.muzzleT=0,t.twoMinWarned=!1,t.fartGhost=null,t.holeDrag=null,t.holePress=null,t.holeDrops=[],t.holeFlash=0,t.holePops=[],t.holeDumps=0,t.megaWave=null,t.gremlinPress=null,t.goldenHold=0,t.goldenT=0,t.goldenCd=0,t.goldenAge=0,t.floorManual=!1,t.reached3=t.floor===3,t.floorBanner=0,t.bellAge=0,t.bellFlash=0,t.bellCd=0,t.bellHits=0,t.bossHp=Hp,t.bossFlash=0,t.bossCd=0,t.bossCracked=!1,t.bossResetT=0,t.centerHits=0,t.releases=0,t.bumperCd=[0,0,0],t.spin=t.settings.reverse?-1:1,t.nextSpin=t.spin,t.spinPause=0,t.sideHits=0,t.reserve=xc-1,t.speed=1,t.timeLeft=Eu,t.timerStarted=!1,t.autoT=0,t.drained=0,t.captures=0,t.knockoffs=0,t.balls=[Cr()],t.pops=[],t.phase="ready",t.launchCd=0,globalThis.__pinLab=t}function bp(t,e){t.timerStarted&&t.phase!=="over"&&(t.timeLeft=Math.max(0,t.timeLeft-e)),hS(t,e),aS(t,e),mx(t,e),IS(t,e),fS(t,e),zx(t,e),Kx(t,e);let n=(t.keys.left||t.ptr.left)&&t.tiltT<=0,i=(t.keys.right||t.ptr.right)&&t.tiltT<=0;(n&&!t.prevFlipL||i&&!t.prevFlipR)&&(ot("flipper"),Vn("flipper")),(!n&&t.prevFlipL&&t.tiltT<=0||!i&&t.prevFlipR&&t.tiltT<=0)&&ot("flipperReturn"),t.prevFlipL=n,t.prevFlipR=i,t.spinPause>0&&(t.spinPause=Math.max(0,t.spinPause-e),t.spinPause===0&&(t.spin=t.nextSpin,ot("gearResume"),t.pops.push({x:86,y:458,text:t.spin===1?"SPIN RIGHT \u21BB":"SPIN LEFT \u21BA",life:1.1}))),wx(t,e*fx(t));for(let r=0;r<t.bumperCd.length;r++)t.bumperCd[r]=Math.max(0,t.bumperCd[r]-e);t.plunger=Math.max(0,t.plunger-e*4),t.launchCd=Math.max(0,t.launchCd-e);for(let r of t.bumpers)r.flash=Math.max(0,r.flash-e);for(let r of t.slings)r.flash=Math.max(0,r.flash-e);for(let r of t.sparks)r.life-=e,r.vy+=260*e,r.x+=r.vx*e,r.y+=r.vy*e;t.sparks=t.sparks.filter(r=>r.life>0),t.sparks.length>220&&t.sparks.splice(0,t.sparks.length-220),yx(e);for(let r of t.pops)r.life-=e,r.y-=22*e;if(t.pops=t.pops.filter(r=>r.life>0),t.prevMagnets&&!t.settings.magnets&&cp(t),t.prevMagnets=t.settings.magnets,t.releaseQueued&&(t.releaseQueued=!1,cp(t)),t.ghost&&Ux(t,e),t.autoLaunch&&t.timerStarted&&t.phase!=="over"&&!t.ghost)if(t.balls.some(s=>s.lane)||t.reserve>0){if(t.autoT+=e,t.autoT>=kp){let s=t.balls.filter(o=>!o.lane).length;hp(t),t.balls.filter(o=>!o.lane).length>s&&(t.autoLaunches+=1,t.autoT=0)}}else t.autoT=0;if(t.launchQueued&&(t.launchQueued=!1,Fa(t)&&hp(t)),t.phase!=="over"){let s=e/4,a=e/4;for(let l=0;l<4;l++){let c=t.tiltT<=0;lp(t.left,c&&(t.keys.left||t.ptr.left),a),lp(t.right,c&&(t.keys.right||t.ptr.right),a);for(let h of t.balls)Ax(t,h,s);Rx(t),Cx(t)}let o=[];for(let l of t.balls)!l.lane&&!l.carried&&!l.cannon&&l.stuck<0&&l.y>Np?(t.drained+=1,t.reserve+=1,bt(t,Math.max(30,Math.min(300,l.x)),730,14,["#ff5a5a","#ffd166"],160)):o.push(l);if(t.balls=o,!t.balls.some(l=>l.lane)&&t.reserve>0&&Xa(t)&&(t.reserve-=1,t.balls.push(Cr())),t.timerStarted&&t.timeLeft<=0)t.timeLeft=0,t.phase="over",t.best=Math.max(t.best,t.score);else{let l=Ru(t);t.phase=l.inPlay+l.stuck>0?"play":"ready"}}t.best=Math.max(t.best,t.score),uS(t)}var sm=4.5,gS=.15,bu=40,am=12,Ha=30,yS=12,_S=25,pi=16,om=.75,xu=165,Su=42,xp=780,lm=20,Nn=kp,vS=.6,cm=.45,bS=1,xS=230,SS=[0,1,2,3,4,5,6,8,9,10,12];function za(t){let e=t.combo;return e>=15?5:e>=10?4:e>=6?3:e>=3?2:1}function Rr(t){return za(t)*(t.midnightT>0?2:1)}function Va(t){let e=[],n=za(t);return n>1&&e.push(n+"X"),t.midnightT>0&&e.push("2X"),e.length?" "+e.join("\xB7"):""}function Ii(t,e,n,i){t.callouts=t.callouts.filter(r=>r.text!==e),t.callouts.push({text:e,sub:n,life:1.9,max:1.9,c:i}),t.callouts.length>2&&t.callouts.splice(0,t.callouts.length-2)}function yi(t,e){if(t.comboT=sm,e==="knock"&&(t.comboKnocks+=1),t.comboCd>0)return!1;t.comboCd=gS;let n=za(t);t.combo+=1;let i=za(t);return i===5&&n<5&&(Ii(t,"CLOCKWORK FRENZY!","5X COMBO","#ffd166"),ot("frenzy")),e==="knock"&&t.comboKnocks>=3&&!t.breakerShown&&(t.breakerShown=!0,Ii(t,"MAGNET BREAKER!",t.comboKnocks+" KNOCK-OFFS","#78dcff"),ot("skill")),i>=3&&n<3&&RS(t),!0}function MS(t,e){t.comboCd=Math.max(0,t.comboCd-e);for(let n of t.callouts)n.life-=e;t.callouts=t.callouts.filter(n=>n.life>0);for(let n of t.flyers)n.life-=e,n.vy+=320*e,n.x+=n.vx*e,n.y+=n.vy*e,n.rot+=n.vr*e;t.flyers=t.flyers.filter(n=>n.life>0),(t.combo>0||t.comboT>0)&&(t.comboT-=e,(t.comboT<=0||t.phase==="over")&&(t.combo=0,t.comboT=0,t.comboKnocks=0,t.breakerShown=!1))}function TS(t,e){let n=e;if(n===void 0){let r=SS.filter(s=>s!==t.lastJamGear);n=r[Math.floor(Math.random()*r.length)]}t.jamGear=n,t.lastJamGear=n,t.jamT=am,t.jamAge=0,t.jams+=1,ot("jam");let i=Ct[n];t.pops.push({x:i.x,y:i.y-i.r-14,text:"GEAR JAMMED!",life:1.4})}function hm(t,e=!1){let n=t.jamGear;if(n<0)return;let i=Ct[n];yi(t,"buster");let r=an(t,1e3);t.gearBusters+=1,e?(Ii(t,"FLICKED!","+"+r.toLocaleString()+Va(t),"#ffd166"),ot("gremlinYeet"),ot("knocker"),Vn("knocker")):(Ii(t,"GEAR BUSTER!","+"+r.toLocaleString()+Va(t),"#ff8a3d"),ot("wrench"),ot("knocker"),Vn("knocker")),bt(t,i.x,i.y,40,["#ff4a2a","#ff8a3d","#ffd166","#fff1b8","#ffffff"],300);let s=qa(t);t.flyers.push({kind:"wrench",x:s.x,y:s.y,vx:160+Math.random()*80,vy:-420,rot:0,vr:16,life:1.3,max:1.3}),e||t.flyers.push({kind:"gremlin",x:s.x,y:s.y,vx:-180-Math.random()*60,vy:-360,rot:0,vr:-9,life:1.3,max:1.3});let a=0;for(let o of t.balls){if(o.stuck<0||o.carried||tr[o.stuck].g!==n)continue;Pr(t,o,80);let l=o.x-i.x,c=o.y-i.y,h=Math.hypot(l,c)||1;o.vx+=l/h*260,o.vy+=c/h*260-40,o.cool=Math.max(o.cool,wu+.3),Li(o,1150),bt(t,o.x,o.y,12,["#ff8a3d","#ffd166","#78dcff","#ffffff"],220),a+=1}a>=2&&(t.comboKnocks+=a,Ii(t,"MAGNET BREAKER!",a+" BALLS FREED","#78dcff"),t.breakerShown=!0),t.jamGear=-1,t.jamT=0,t.jamNext=Au(t)}function qa(t){let e=t.jamGear>=0?t.jamGear:Math.max(0,t.lastJamGear),n=Ct[e],i=n.x>200?-1:1;return{x:Math.max(30,Math.min(jt-18,n.x+i*n.r*.72)),y:Math.max(34,n.y-n.r*.78)}}function ES(t,e){if(t.jamGear<0){t.phase==="play"&&t.timerStarted&&(t.jamNext-=e,t.jamNext<=0&&TS(t));return}t.jamAge+=e,t.jamT-=e;let n=Ct[t.jamGear];for(let i of t.balls)if(!(i.lane||i.carried||i.cannon||i.stuck>=0)&&Math.hypot(i.x-n.x,i.y-n.y)<n.r+At*.5){hm(t);return}if(t.jamT<=0){let i=qa(t);t.flyers.push({kind:"gremlin",x:i.x,y:i.y,vx:i.x>160?120:-120,vy:-220,rot:0,vr:4,life:1,max:1}),t.jamGear=-1,t.jamT=0,t.jamNext=Au(t)}}function wS(t){t.ghost||(t.skillT=Nn)}function um(t){let e=(t.skillAge%Nn+Nn)%Nn/Nn,n=.5-.5*Math.cos(e*Math.PI*2);return{x:80+n*160,y:104+Math.sin(n*Math.PI)*-12}}function dm(t,e){for(let n=0;n<e;n++)t.centerHits+=1,t.centerHits>=10&&(t.centerHits=0,t.releases+=1,t.releases%2===0&&!t.ghost?Lx(t):Ix(t))}function AS(t,e){let n=1;if(t.skillT>0&&!t.ghost){t.skillT=Math.max(0,t.skillT-e);let r=(t.skillAge%Nn+Nn)%Nn,a=Nn-t.skillT-r;a>Nn/2&&(a-=Nn),a<-Nn/2&&(a+=Nn),n=1+Math.max(-.8,Math.min(1.2,a*6))}else t.ghost&&(t.skillT=0);t.skillAge+=e*n,t.skillCd=Math.max(0,t.skillCd-e),t.skillFlash=Math.max(0,t.skillFlash-e);for(let r of t.balls)r.launchAge!==void 0&&(r.launchAge+=e),r.launched&&(r.y>xS||r.stuck>=0)&&(r.launched=!1);for(let r of t.balls)r.launchAge!==void 0&&r.launchAge>30&&(r.launchAge=void 0);if(t.phase!=="play"||!t.timerStarted||t.skillCd>0)return;let i=um(t);for(let r of t.balls)if(!(r.lane||r.carried||r.cannon||r.stuck>=0)&&!(r.x>jt)&&!(r.launched||r.launchAge!==void 0&&r.launchAge<bS)&&Math.hypot(r.x-i.x,r.y-i.y)<lm+At*.5){t.skillCd=vS,t.skillFlash=cm,t.skillHits+=1,yi(t,"skill");let s=an(t,750);Ii(t,"BULLSEYE!","+"+s.toLocaleString()+Va(t)+"  \xB7  +2 CENTER","#ffe066"),ot("skill"),bt(t,i.x,i.y,30,["#ffe066","#fff1b8","#ffb347","#ff4a3a","#ffffff"],240),dm(t,2);return}}function fm(t,e){if(t.trapT>0)return;t.trapT=yS,t.trapAge=0,t.trapOpens+=1,e==="combo"&&(t.trapCd=_S),ot("trapOpen");let n=Ct[0];t.pops.push({x:n.x,y:n.y-26,text:e==="combo"?"TRAPDOOR OPEN! (3X)":"TRAPDOOR OPEN!",life:1.5}),bt(t,n.x,n.y,16,["#78f0ff","#ffe066","#ffffff"],160)}function RS(t){t.trapT>0||t.cannonBall||t.trapCd>0||t.phase!=="play"||fm(t,"combo")}function pm(t){let e=t.cannonBall;e&&(e.cannon=!1,e.x=Ct[0].x,e.y=Ct[0].y+20,e.vx=(Math.random()-.5)*120,e.vy=120,e.cool=.3,t.cannonBall=null,t.cannonT=0)}function CS(t){let e=t.cannonBall;if(!e)return;e.cannon=!1,t.cannonBall=null,t.cannonT=0,e.x=xu,e.y=Su+26;let n=(Math.random()-.5)*.5;e.vx=Math.sin(n)*xp,e.vy=Math.cos(n)*xp,e.cool=.25,yi(t,"cannon");let i=an(t,1200);t.cannonShots+=1,Ii(t,"CANNON SHOT!","+"+i.toLocaleString()+Va(t),"#78f0ff"),ot("cannonShot"),ot("knocker"),Vn("knocker"),t.muzzleT=.35,bt(t,xu,Su+24,34,["#ffd166","#ff8a3d","#78f0ff","#ffffff","#fff1b8"],300),t.trapT=0,t.trapNext=Ha}function PS(t,e){if(t.trapCd=Math.max(0,t.trapCd-e),t.muzzleT=Math.max(0,t.muzzleT-e),t.cannonBall){if(t.phase==="over"){pm(t);return}t.cannonT-=e,t.cannonAge+=e,t.cannonT<=0&&CS(t);return}let n=Ct[0];if(t.trapT>0){t.trapAge+=e,t.trapT-=e;for(let i of t.balls)if(!(i.lane||i.carried||i.cannon||i.stuck>=0)&&Math.hypot(i.x-n.x,i.y-n.y)<pi+1){i.cannon=!0,i.vx=0,i.vy=0,i.stuck=-1,t.cannonBall=i,t.cannonT=om,t.cannonAge=0,t.trapT=0,t.trapNext=Ha,ot("cannonCharge"),bt(t,n.x,n.y,14,["#78f0ff","#ffe066","#ffffff"],140);return}t.trapT<=0&&(t.trapT=0,t.trapNext=Ha);return}t.phase==="play"&&t.timerStarted&&(t.trapNext-=e,t.trapNext<=0&&fm(t,"timer"))}function IS(t,e){if(MS(t,e),t.phase==="over"){t.cannonBall&&pm(t),t.skillT=0,t.skillCd=0,t.jamGear=-1,t.trapT=0;return}ES(t,e),AS(t,e),PS(t,e)}function xs(t,e,n){let i=Math.max(4,e*.13),r=e-i*.45,s=e+i*.55,a=Math.PI*2/n;t.beginPath();for(let o=0;o<n;o++){let l=o*a,c=[[l,r],[l+a*.18,r],[l+a*.3,s],[l+a*.62,s],[l+a*.74,r],[l+a,r]];for(let[h,u]of c){let d=Math.cos(h)*u,f=Math.sin(h)*u;o===0&&h===l?t.moveTo(d,f):t.lineTo(d,f)}}t.closePath()}var Ua=0,As=1;function Oa(t,e,n){let i=[parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)],r=[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)];return"rgb("+i.map((s,a)=>Math.round(s+(r[a]-s)*n)).join(",")+")"}function Sp(t,e,n,i,r){t.save(),t.translate(e.x,e.y),t.save(),t.translate(5,7.5),t.rotate(n),xs(t,e.r+1,e.teeth),t.fillStyle="rgba(8, 4, 1, 0.20)",t.fill(),t.translate(-1.5,-2),xs(t,e.r+1,e.teeth),t.fillStyle="rgba(8, 4, 1, 0.22)",t.fill(),t.restore();let s=As===3?["#15181b","#23272b","#343a3f"]:["#2e1b07","#4a2e0e","#6a4518"];for(let p=5;p>=1;p--)t.save(),t.translate(p*.25,p),t.rotate(n),xs(t,e.r,e.teeth),t.fillStyle=p>=4?s[0]:p>=2?s[1]:s[2],t.fill(),t.restore();t.restore(),t.save(),t.translate(e.x,e.y),t.rotate(n),xs(t,e.r,e.teeth);let a=t.createRadialGradient(-e.r*.3,-e.r*.3,e.r*.1,0,0,e.r*1.1),o=Ua,l=As,c;l===2?c=i%2===0?["#fff0b8","#e0b04a","#9a6a1c","#5e3e0c"]:["#ffd2a0","#d98a4a","#8e4a1e","#5a2c0e"]:l===3?c=i%2===0?["#8e9aa0","#4d565c","#23282c","#0c0e10"]:["#d89a66","#9a5a34","#4e2c1a","#24120a"]:c=i%2===0?["#d9a866","#b07a3c","#7a4e20","#4a2c0e"]:["#cfa060","#a06c32","#6c441a","#42280c"],a.addColorStop(0,Oa(c[0],"#cfe6f2",o*.55)),a.addColorStop(.6,Oa(c[1],"#8f8a5e",o*.7)),a.addColorStop(1,Oa(c[2],"#4f4a3a",o*.8)),t.fillStyle=a,t.fill(),t.lineWidth=1.2+o*.8,t.strokeStyle=o>.01?Oa(c[3],"#9fe3ff",o*.8):c[3],t.stroke(),o>.01&&(xs(t,e.r,e.teeth),t.lineWidth=2.2,t.strokeStyle="rgba(190, 240, 255, "+(.35*o).toFixed(3)+")",t.stroke()),l===3&&o<.5&&(xs(t,e.r,e.teeth),t.lineWidth=1.6,t.strokeStyle="rgba(120, 255, 205, "+(.35*(1-o)).toFixed(3)+")",t.stroke());let h=Math.max(4,e.r*.13),u=e.r-h*.45-1;if(t.beginPath(),t.arc(0,0,u,0,Math.PI*2),t.lineWidth=Math.max(1.5,e.r*.07),t.strokeStyle="rgba(50, 28, 8, 0.48)",t.stroke(),t.beginPath(),t.arc(-.6,-.6,u-Math.max(1.5,e.r*.06),0,Math.PI*2),t.lineWidth=1,t.strokeStyle=l===3?"rgba(220, 240, 235, 0.28)":"rgba(255, 236, 180, 0.45)",t.stroke(),l===1){t.strokeStyle="rgba(70, 38, 12, 0.28)",t.lineWidth=1;for(let p=1;p<=3;p++)t.beginPath(),t.arc(0,0,e.r*p/4.2,.3*p,Math.PI*1.4+.2*p),t.stroke()}else if(l===2){t.strokeStyle="rgba(255, 246, 210, 0.22)",t.lineWidth=.8;for(let p=1;p<=4;p++)t.beginPath(),t.arc(0,0,u*(.35+p*.14),-2.4,-.8),t.stroke()}let d=Math.max(5,e.r*.2);if(e.r>=22){let p=e.r>=40?6:5;for(let g=0;g<p;g++){let m=g/p*Math.PI*2,x=Math.cos(m)*d,E=Math.sin(m)*d,S=Math.cos(m)*(u-1),A=Math.sin(m)*(u-1);t.beginPath(),t.moveTo(x,E),t.lineTo(S,A),t.lineWidth=Math.max(2.4,e.r*.09),t.strokeStyle=l===3?"rgba(12, 14, 16, 0.55)":"rgba(70, 40, 12, 0.5)",t.stroke(),t.beginPath(),t.moveTo(x,E),t.lineTo(S,A),t.lineWidth=Math.max(1,e.r*.035),t.strokeStyle=l===1?"rgba(226, 176, 110, 0.55)":l===2?"rgba(255, 236, 180, 0.7)":"rgba(200, 150, 100, 0.5)",t.stroke()}let _=e.r>=40?8:6;for(let g=0;g<_;g++){let m=g/_*Math.PI*2+.3,x=u-Math.max(3,e.r*.1);t.beginPath(),t.arc(Math.cos(m)*x,Math.sin(m)*x,Math.max(1.3,e.r*.045),0,Math.PI*2),t.fillStyle="rgba(20, 10, 2, 0.5)",t.beginPath(),t.arc(Math.cos(m)*x+.6,Math.sin(m)*x+1.1,Math.max(1.3,e.r*.045),0,Math.PI*2),t.fill(),t.beginPath(),t.arc(Math.cos(m)*x,Math.sin(m)*x,Math.max(1.3,e.r*.045),0,Math.PI*2),t.fillStyle=l===3?"#b8c4c8":"#f2d58a",t.fill(),t.lineWidth=.6,t.strokeStyle="rgba(40, 22, 6, 0.7)",t.stroke()}}else t.beginPath(),t.moveTo(e.r*.25,0),t.lineTo(e.r*.72,0),t.strokeStyle="rgba(80, 48, 12, 0.55)",t.lineWidth=2,t.stroke();t.beginPath(),t.arc(1.2,2.6,d+1.6,0,Math.PI*2),t.fillStyle="rgba(20, 10, 2, 0.45)",t.fill(),t.beginPath(),t.arc(.4,2.2,d+.6,0,Math.PI*2),t.fillStyle=l===3?"#1a1d20":"#5a3a10",t.fill();let f=t.createRadialGradient(-d*.4,-d*.4,.5,0,0,d);f.addColorStop(0,"#fff1c0"),f.addColorStop(.55,"#d4a64a"),f.addColorStop(1,r?"#6a4814":"#8a5e1c"),t.beginPath(),t.arc(0,0,d,0,Math.PI*2),t.fillStyle=f,t.fill(),t.lineWidth=1,t.strokeStyle="#4a2e0c",t.stroke(),t.beginPath(),t.arc(0,0,Math.max(2,e.r*.07),0,Math.PI*2),t.fillStyle="#2e2010",t.fill(),t.beginPath(),t.arc(-.6,-.6,Math.max(1,e.r*.03),0,Math.PI*2),t.fillStyle="#f4ecd8",t.fill(),t.restore()}function Mp(t,e,n){let i=e.px+Math.cos(e.a)*e.len,r=e.py+Math.sin(e.a)*e.len,s=(h,u,d,f)=>{t.beginPath(),t.moveTo(e.px+u,e.py+h),t.lineTo(i+u,r+h),t.lineWidth=d,t.strokeStyle=f,t.stroke()};t.save(),t.lineCap="round",s(8,4,20,"rgba(12, 6, 2, 0.16)"),s(6.5,3,18,"rgba(12, 6, 2, 0.26)"),s(5,1,18,"#1e1106"),s(3.6,.7,18,"#2c1a0a"),s(2.2,.4,18,"#3a2410"),s(0,0,18.5,"#2a1a0c"),s(0,0,16.5,"#4a3018"),s(0,0,13.5,n?"#ffefb0":"#f4f0e6");let a=-Math.sin(e.a),o=Math.cos(e.a),l=o<0?1:-1;t.beginPath(),t.moveTo(e.px-a*l*4.6+Math.cos(e.a)*2,e.py-o*l*4.6+Math.sin(e.a)*2),t.lineTo(i-a*l*4.6-Math.cos(e.a)*2,r-o*l*4.6-Math.sin(e.a)*2),t.lineWidth=2.4,t.strokeStyle=n?"rgba(190, 140, 50, 0.45)":"rgba(120, 110, 90, 0.42)",t.stroke(),t.beginPath(),t.moveTo(e.px+a*l*3.2+Math.cos(e.a)*4,e.py+o*l*3.2+Math.sin(e.a)*4),t.lineTo(i+a*l*3.2-Math.cos(e.a)*4,r+o*l*3.2-Math.sin(e.a)*4),t.lineWidth=2.2,t.strokeStyle="rgba(255, 255, 255, 0.85)",t.stroke(),t.beginPath(),t.arc(e.px+1.5,e.py+6,7,0,Math.PI*2),t.fillStyle="rgba(12, 6, 2, 0.3)",t.fill(),t.beginPath(),t.arc(e.px,e.py+3,6.4,0,Math.PI*2),t.fillStyle="#6a4e18",t.fill();let c=t.createRadialGradient(e.px-2,e.py-2.2,.6,e.px,e.py,6.4);c.addColorStop(0,"#fff4c4"),c.addColorStop(.5,"#d8b050"),c.addColorStop(1,"#7a5a1c"),t.beginPath(),t.arc(e.px,e.py,6.2,0,Math.PI*2),t.fillStyle=c,t.fill(),t.lineWidth=.8,t.strokeStyle="#4a3210",t.stroke(),t.restore()}function LS(t,e,n,i){t.save(),t.beginPath(),t.ellipse(e+i*.42,n+i*.62,i*1.25,i*.78,.25,0,Math.PI*2),t.fillStyle="rgba(8, 4, 1, 0.22)",t.fill(),t.beginPath(),t.ellipse(e+i*.28,n+i*.45,i*1.02,i*.66,.25,0,Math.PI*2),t.fillStyle="rgba(8, 4, 1, 0.38)",t.fill();let r=t.createRadialGradient(e-i*.35,n-i*.4,i*.08,e,n,i*1.02);r.addColorStop(0,"#ffffff"),r.addColorStop(.22,"#e6ecf2"),r.addColorStop(.5,"#9aa5b1"),r.addColorStop(.74,"#4a535d"),r.addColorStop(.9,"#2a3038"),r.addColorStop(1,"#6c7682"),t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fillStyle=r,t.fill(),t.save(),t.beginPath(),t.arc(e,n,i-.3,0,Math.PI*2),t.clip();let s=t.createRadialGradient(e+i*.15,n+i*.95,i*.1,e+i*.15,n+i*.95,i*.85);s.addColorStop(0,"rgba(214, 170, 110, 0.55)"),s.addColorStop(1,"rgba(214, 170, 110, 0)"),t.fillStyle=s,t.fillRect(e-i,n-i,i*2,i*2),t.beginPath(),t.arc(e,n,i*.86,-Math.PI*.42,Math.PI*.08),t.lineWidth=i*.13,t.strokeStyle="rgba(235, 244, 255, 0.55)",t.stroke(),t.restore(),t.beginPath(),t.ellipse(e-i*.36,n-i*.42,i*.34,i*.2,-.7,0,Math.PI*2),t.fillStyle="rgba(255, 255, 255, 0.95)",t.fill(),t.beginPath(),t.ellipse(e-i*.2,n-i*.62,i*.12,i*.07,-.5,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.lineWidth=.7,t.strokeStyle="rgba(20, 24, 30, 0.55)",t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.stroke(),t.restore()}var rn=!1,DS=new URL("./playfield.jpg?v=27",import.meta.url).href,NS=new URL("./backglass.jpg?v=27",import.meta.url).href,Ss=null;function FS(t,e,n,i,r,s){t.save(),(r===0||r===2)&&(e.sideHits>0&&(t.beginPath(),t.arc(i.x,i.y,i.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(e.sideHits/Ps)),t.strokeStyle="#ffe066",t.lineWidth=3,t.stroke()),e.spinPause>0?(t.beginPath(),t.arc(i.x,i.y,i.r+6,0,Math.PI*2),t.strokeStyle="rgba(255, 168, 70, 0.92)",t.lineWidth=2.5,t.stroke()):(r===0&&e.spin===-1||r===2&&e.spin===1)&&(t.beginPath(),t.arc(i.x,i.y,i.r+6,0,Math.PI*2),t.strokeStyle="rgba(120, 220, 255, 0.85)",t.lineWidth=2,t.stroke()),t.fillStyle=s?"#3a2208":"#2a1606",t.font="bold 11px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e.sideHits+"/"+Ps,i.x,i.y+.5),t.textBaseline="alphabetic"),r===1&&(t.beginPath(),t.arc(i.x,i.y,i.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(e.centerHits/10)),t.strokeStyle=e.releases%2===1?"#78f0ff":"#ffe066",t.lineWidth=3,t.stroke(),e.releases%2===1&&(t.beginPath(),t.arc(i.x,i.y,i.r+9,0,Math.PI*2),t.strokeStyle="rgba(120, 240, 255, "+(.35+.3*Math.sin(n*6)).toFixed(3)+")",t.lineWidth=1.5,t.stroke(),t.font="bold 9px sans-serif",t.textAlign="center",t.fillStyle="#bff8ff",t.fillText("\u{1F47B} 2/2",i.x,i.y+i.r+21)),t.fillStyle=s?"#3a2208":"#2a1606",t.font="bold 17px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e.centerHits+"/10",i.x,i.y+.5),t.textBaseline="alphabetic"),t.restore()}function Tp(t,e,n){let i=e.nightBlend;if(Ua=i,As=e.floor,rn&&(t.save(),t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,t.canvas.width,t.canvas.height),t.restore()),t.save(),e.shakeT>0&&!rn&&t.translate(e.shakeX,e.shakeY),!rn){let s=i>.5,a=du(e.floor,s);if(a){if(t.drawImage(a,0,0,Ce,ke),!s&&i>.01){let l=du(e.floor,!0);l&&(t.save(),t.globalAlpha=i,t.drawImage(l,0,0,Ce,ke),t.restore())}else if(s&&i<.99){let l=du(e.floor,!1);l&&(t.save(),t.globalAlpha=1-i,t.drawImage(l,0,0,Ce,ke),t.restore())}}else t.fillStyle="#6a3d1e",t.fillRect(0,0,Ce,ke);let o=t.createRadialGradient(Ce/2,40,10,Ce/2,40,260);if(o.addColorStop(0,i>.01?"rgba(190, 225, 255, "+(.28+.12*i).toFixed(2)+")":"rgba(255, 214, 120, 0.28)"),o.addColorStop(1,"rgba(180, 220, 255, 0)"),t.fillStyle=o,t.fillRect(0,0,Ce,ke),i>.01){t.save(),t.globalAlpha=i*.9;let l=t.createRadialGradient(40,60,4,40,60,40);l.addColorStop(0,"rgba(235, 248, 255, 0.9)"),l.addColorStop(.35,"rgba(200, 230, 255, 0.45)"),l.addColorStop(1,"rgba(160, 210, 255, 0)"),t.fillStyle=l,t.beginPath(),t.arc(40,60,40,0,Math.PI*2),t.fill(),t.fillStyle="#eaf6ff",t.beginPath(),t.arc(40,60,12,0,Math.PI*2),t.fill(),t.restore()}if(t.lineWidth=8,t.strokeStyle=Oa("#5a3416","#1a1d3d",i),t.strokeRect(8,8,Ce-16,ke-16),i>.01){let l=.55+.25*Math.sin(n*11)+.12*Math.sin(n*23+1.3)+.08*Math.sin(n*37);t.save(),t.lineWidth=5,t.strokeStyle="rgba(255, 196, 110, "+(i*l*.8).toFixed(3)+")",t.strokeRect(8,8,Ce-16,ke-16),t.lineWidth=2,t.strokeStyle="rgba(170, 225, 255, "+(i*(.75-l*.3)).toFixed(3)+")",t.strokeRect(13,13,Ce-26,ke-26),t.restore()}{let l=t.createRadialGradient(Ce*.28,ke*.12,20,Ce*.35,ke*.3,ke*.95);l.addColorStop(0,"rgba(255, 240, 200, 0.10)"),l.addColorStop(.55,"rgba(255, 230, 180, 0.02)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.fillRect(0,0,Ce,ke);let c=t.createRadialGradient(Ce/2,ke*.48,ke*.3,Ce/2,ke*.5,ke*.72);c.addColorStop(0,"rgba(0, 0, 0, 0)"),c.addColorStop(.8,"rgba(10, 5, 2, 0.16)"),c.addColorStop(1,"rgba(6, 3, 1, 0.42)"),t.fillStyle=c,t.fillRect(0,0,Ce,ke),t.save(),t.lineWidth=5,t.strokeStyle="rgba(8, 4, 1, 0.38)",t.strokeRect(14.5,14.5,Ce-29,ke-29),t.lineWidth=1.2,t.strokeStyle="rgba(255, 226, 170, 0.22)",t.beginPath(),t.moveTo(12,ke-12),t.lineTo(12,12),t.lineTo(Ce-12,12),t.stroke(),t.restore()}}if(!rn){t.save(),t.lineCap="round";let s=[[16,16,16,520],[16,520,84,666],[jt,vc,jt,520],[jt,520,242,666],[344,60,344,740],[16,16,262,16]],a=(o,l)=>{t.beginPath();for(let[c,h,u,d]of s)t.moveTo(c+o,h+l),t.lineTo(u+o,d+l);t.moveTo(262+o,34+l),t.arc(262+o,118+l,84,-Math.PI*.5,-Math.PI*.02)};a(3,4.5),t.lineWidth=5,t.strokeStyle="rgba(10, 5, 1, 0.32)",t.stroke();for(let o=4;o>=1.5;o-=1.25)a(o*.2,o),t.lineWidth=4.2,t.strokeStyle="#3a220c",t.stroke();a(0,1.2),t.lineWidth=4.2,t.strokeStyle="#5a3614",t.stroke(),a(0,0),t.lineWidth=3.4,t.strokeStyle="#9a6a2c",t.stroke(),a(-.6,-.8),t.lineWidth=1.1,t.strokeStyle="rgba(255, 232, 170, 0.75)",t.stroke(),t.restore(),t.lineWidth=3,t.strokeStyle="#7a4d22",t.globalAlpha=0,t.beginPath(),t.moveTo(16,16),t.lineTo(16,520),t.lineTo(84,666),t.stroke(),t.beginPath(),t.moveTo(jt,vc),t.lineTo(jt,520),t.lineTo(242,666),t.stroke(),t.beginPath(),t.moveTo(344,60),t.lineTo(344,740),t.stroke(),t.beginPath(),t.arc(262,118,84,-Math.PI*.5,-Math.PI*.02),t.stroke(),t.beginPath(),t.moveTo(16,16),t.lineTo(262,16),t.stroke(),t.globalAlpha=1}if(t.save(),t.translate(zn,420),t.rotate(-Math.PI/2),t.fillStyle="rgba(80, 48, 12, 0.55)",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("SHOOTER LANE",0,3),t.restore(),rn||Ct.forEach((s,a)=>{let o=e.angles[a];if(a===e.jamGear){o+=Math.sin(n*38)*.035+Math.sin(n*61)*.015,t.save(),t.translate(Math.sin(n*47)*.8,Math.cos(n*53)*.6),Sp(t,s,o,a,a===0),t.restore();return}Sp(t,s,o,a,a===0)}),US(t,e,n),OS(t,e,n),BS(t,e,n),rn||tr.forEach((s,a)=>{let o=Tc(e,s),l=e.balls.some(c=>c.stuck===a);if(t.beginPath(),t.arc(o.x,o.y,7,0,Math.PI*2),t.fillStyle=e.settings.magnets?"#2b2f36":"#6b5436",t.fill(),t.lineWidth=1.5,t.strokeStyle=e.settings.magnets?"#9fb3c8":"#8a6a3c",t.stroke(),e.settings.magnets){let c=.5+.5*Math.sin(n*4+a);t.beginPath(),t.arc(o.x,o.y,10+c*2,0,Math.PI*2),t.strokeStyle=l?"rgba(120, 220, 255, 0.95)":"rgba(90, 180, 255, "+(.25+c*.3).toFixed(2)+")",t.lineWidth=l?3:1.5,t.stroke(),t.fillStyle="#d0d6dc",t.beginPath(),t.arc(o.x-2,o.y-2,1.8,0,Math.PI*2),t.fill()}}),Ct.forEach((s,a)=>{let o=e.omegas[a];if(Math.abs(o)<.001)return;let l=o>0?1:-1,c=Math.max(9,s.r*.55),h=-Math.PI*.85,u=Math.PI*1.25,d=h+l*u;t.beginPath(),t.arc(s.x,s.y,c,h,d,l<0),t.strokeStyle="rgba(40, 90, 150, 0.85)",t.lineWidth=Math.max(2,s.r*.07),t.stroke();let f=-Math.sin(d)*l,p=Math.cos(d)*l,_=s.x+Math.cos(d)*c,g=s.y+Math.sin(d)*c,m=Math.max(5,s.r*.2),x=Math.cos(d),E=Math.sin(d);t.beginPath(),t.moveTo(_+f*m,g+p*m),t.lineTo(_-f*m*.4+x*m*.7,g-p*m*.4+E*m*.7),t.lineTo(_-f*m*.4-x*m*.7,g-p*m*.4-E*m*.7),t.closePath(),t.fillStyle="rgba(30, 80, 140, 0.95)",t.fill()}),t.fillStyle="rgba(60, 36, 10, 0.7)",t.font="bold 9px sans-serif",t.textAlign="center",t.fillText("JGY-370",Ct[0].x,Ct[0].y+22),!rn)for(let s of e.slings){t.save(),t.lineCap="round";let a=(h,u,d,f)=>{t.beginPath(),t.moveTo(s.ax+h,s.ay+u),t.lineTo(s.bx+h,s.by+u),t.lineWidth=d,t.strokeStyle=f,t.stroke()},o=(s.ax+s.bx)/2<Ce/2,l=o?-16:16;t.beginPath(),t.moveTo(s.ax+l+3,s.ay+5),t.lineTo(s.bx+l+3,s.by+5),t.lineTo(s.bx+3,s.by+5),t.lineTo(s.ax+3,s.ay+5),t.closePath(),t.fillStyle="rgba(10, 5, 1, 0.28)",t.fill(),t.beginPath(),t.moveTo(s.ax+l,s.ay+4),t.lineTo(s.bx+l,s.by+4),t.lineTo(s.bx,s.by+4),t.lineTo(s.ax,s.ay+4),t.closePath(),t.fillStyle="#4a140e",t.fill(),t.beginPath(),t.moveTo(s.ax+l,s.ay),t.lineTo(s.bx+l,s.by),t.lineTo(s.bx,s.by),t.lineTo(s.ax,s.ay),t.closePath();let c=t.createLinearGradient(s.ax+l,0,s.ax,0);o?(c.addColorStop(0,"#8e2a20"),c.addColorStop(1,"#c4463a")):(c.addColorStop(0,"#c4463a"),c.addColorStop(1,"#8e2a20")),t.fillStyle=s.flash>0?"#f2c27a":c,t.fill(),t.lineWidth=1,t.strokeStyle="rgba(255, 220, 160, 0.35)",t.stroke(),a(3,6,11,"rgba(10, 5, 1, 0.30)"),a(.6,4,10.5,"#4a100c"),a(.3,2.2,10.5,"#6a1a14"),a(0,0,10,s.flash>0?"#fff3c4":"#b8322a"),a(-.5,-1.2,2.6,"#f4d27a"),a(-1,-2.2,1,"rgba(255, 250, 220, 0.8)"),t.restore()}if(e.bumpers.forEach((s,a)=>{let o=s.flash>0;if(rn){FS(t,e,n,s,a,o);return}t.beginPath(),t.ellipse(s.x+4,s.y+8,s.r+8,s.r+5,0,0,Math.PI*2),t.fillStyle="rgba(10, 5, 1, 0.20)",t.fill(),t.beginPath(),t.ellipse(s.x+2.5,s.y+6,s.r+5,s.r+3,0,0,Math.PI*2),t.fillStyle="rgba(10, 5, 1, 0.28)",t.fill();let l=6,c=t.createLinearGradient(s.x-s.r,0,s.x+s.r,0);c.addColorStop(0,"#6e6658"),c.addColorStop(.35,"#d8d0be"),c.addColorStop(.7,"#8a8274"),c.addColorStop(1,"#3e3830"),t.fillStyle=c,t.beginPath(),t.moveTo(s.x-s.r-2,s.y),t.lineTo(s.x-s.r-2,s.y+l),t.arc(s.x,s.y+l,s.r+2,Math.PI,0,!0),t.lineTo(s.x+s.r+2,s.y),t.arc(s.x,s.y,s.r+2,0,Math.PI,!1),t.closePath(),t.fill(),t.fillStyle=o?"rgba(255, 236, 150, 0.95)":As===3&&Ua<.5?"rgba(60, 230, 180, 0.55)":"rgba(230, 70, 50, 0.55)",t.fillRect(s.x-s.r-1,s.y+l-2.6,(s.r+1)*2,1.6),t.beginPath(),t.arc(s.x,s.y+3,s.r+3,0,Math.PI*2),t.fillStyle="rgba(40, 20, 6, 0.25)",t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r+2,0,Math.PI*2);let h=t.createLinearGradient(s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r);if(h.addColorStop(0,"#fffaf0"),h.addColorStop(.6,"#e8dcc0"),h.addColorStop(1,"#9a8c70"),t.fillStyle=h,t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r-2,0,Math.PI*2),t.fillStyle=o?"#fff4bf":As===3&&Ua<.5?"#1fbf8f":"#c8322c",As===3&&Ua<.5){let u=t.createRadialGradient(s.x,s.y,2,s.x,s.y,s.r+12);u.addColorStop(0,"rgba(140, 255, 215, "+(o?.75:.38).toFixed(2)+")"),u.addColorStop(1,"rgba(80, 255, 190, 0)"),t.fillStyle=u,t.beginPath(),t.arc(s.x,s.y,s.r+12,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r-2,0,Math.PI*2),t.fillStyle=o?"#eafff6":"#1fbf8f",t.fill()}t.fill(),t.beginPath(),t.arc(s.x,s.y,a===1?s.r-5:s.r-8,0,Math.PI*2),t.fillStyle=o?"#ffffff":"#f4f0e6",t.fill();{let u=t.createRadialGradient(s.x-s.r*.35,s.y-s.r*.4,.5,s.x-s.r*.3,s.y-s.r*.35,s.r*.55);u.addColorStop(0,"rgba(255, 255, 255, 0.55)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=u,t.beginPath(),t.arc(s.x,s.y,s.r-2,0,Math.PI*2),t.fill()}if(o){let u=t.createRadialGradient(s.x,s.y,s.r*.6,s.x,s.y,s.r+22);u.addColorStop(0,"rgba(255, 244, 190, 0.55)"),u.addColorStop(.5,"rgba(255, 220, 120, 0.22)"),u.addColorStop(1,"rgba(255, 210, 100, 0)"),t.fillStyle=u,t.beginPath(),t.arc(s.x,s.y,s.r+22,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r+8,0,Math.PI*2),t.strokeStyle="rgba(255, 230, 140, 0.8)",t.lineWidth=3,t.stroke()}(a===0||a===2)&&(e.sideHits>0&&(t.beginPath(),t.arc(s.x,s.y,s.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(e.sideHits/Ps)),t.strokeStyle="#ffe066",t.lineWidth=3,t.stroke()),e.spinPause>0?(t.beginPath(),t.arc(s.x,s.y,s.r+6,0,Math.PI*2),t.strokeStyle="rgba(255, 168, 70, 0.92)",t.lineWidth=2.5,t.stroke()):(a===0&&e.spin===-1||a===2&&e.spin===1)&&(t.beginPath(),t.arc(s.x,s.y,s.r+6,0,Math.PI*2),t.strokeStyle="rgba(120, 220, 255, 0.85)",t.lineWidth=2,t.stroke()),t.fillStyle=o?"#3a2208":"#2a1606",t.font="bold 11px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e.sideHits+"/"+Ps,s.x,s.y+.5),t.textBaseline="alphabetic"),a===1&&(t.beginPath(),t.arc(s.x,s.y,s.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(e.centerHits/10)),t.strokeStyle=e.releases%2===1?"#78f0ff":"#ffe066",t.lineWidth=3,t.stroke(),e.releases%2===1&&(t.beginPath(),t.arc(s.x,s.y,s.r+9,0,Math.PI*2),t.strokeStyle="rgba(120, 240, 255, "+(.35+.3*Math.sin(n*6)).toFixed(3)+")",t.lineWidth=1.5,t.stroke(),t.font="bold 9px sans-serif",t.textAlign="center",t.fillStyle="#bff8ff",t.fillText("\u{1F47B} 2/2",s.x,s.y+s.r+21)),t.fillStyle=o?"#3a2208":"#2a1606",t.font="bold 17px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e.centerHits+"/10",s.x,s.y+.5),t.textBaseline="alphabetic")}),t.textAlign="center",t.font="bold 11px sans-serif",t.fillStyle="rgba(40, 22, 8, 0.8)",t.fillRect(20,470,92,20),t.fillStyle=e.spinPause>0?"#ffb35c":"#ffe9b0",t.fillText(e.spinPause>0?"GEARS: STOPPED":e.spin===1?"GEARS: RIGHT \u21BB":"GEARS: LEFT \u21BA",66,484),!rn)tS(t,e,n);else{let s=nr,a=44,o=681;t.save(),t.fillStyle=e.nightBlend>.5?"rgba(10, 12, 34, 0.88)":"rgba(36, 20, 6, 0.86)",t.strokeStyle="#e2bf62",t.lineWidth=1.6,t.beginPath(),typeof t.roundRect=="function"?t.roundRect(a-27,o-14,54,29,5):t.rect(a-27,o-14,54,29),t.fill(),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="bold 16px sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0, 0, 0, 0.85)",t.strokeText("1000",a,o-5),t.fillStyle="#ffe27a",t.fillText("1000",a,o-5),t.font="bold 9px sans-serif",t.lineWidth=2.4,t.strokeText("POINTS",a,o+8),t.fillStyle="#fff6dc",t.fillText("POINTS",a,o+8),t.restore()}Qx(t,e),rn||Mp(t,e.left,e.keys.left||e.ptr.left),rn||Mp(t,e.right,e.keys.right||e.ptr.right),t.fillStyle="rgba(30, 16, 6, 0.55)",t.fillRect(150,742,26,8),rn||(t.fillStyle="#8a8f96",t.fillRect(zn-6,722+e.plunger*8,12,22),t.fillStyle="#c8322c",t.fillRect(zn-8,740+e.plunger*8,16,8));for(let s of e.balls){if(rn)break;s.cannon||(LS(t,s.x,s.y,At),s.carried?(t.beginPath(),t.arc(s.x,s.y,At+4,0,Math.PI*2),t.strokeStyle="rgba(190, 250, 255, 0.85)",t.lineWidth=2,t.stroke()):s.stuck>=0&&(t.beginPath(),t.arc(s.x,s.y,At+3,0,Math.PI*2),t.strokeStyle="rgba(120, 220, 255, 0.9)",t.lineWidth=2,t.stroke()))}rn||Ox(t,e),bx(t,e,n),e.balls.some(s=>s.lane)&&(t.fillStyle="rgba(40, 22, 8, 0.7)",t.fillRect(jt-36,606,32,16),t.fillStyle="#ffe9b0",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText(String(e.reserve+1),jt-20,618));for(let s of e.sparks)t.globalAlpha=Math.max(0,s.life/s.max),t.fillStyle=s.c,t.beginPath(),t.arc(s.x,s.y,2.2,0,Math.PI*2),t.fill();t.globalAlpha=1,_x(t);for(let s of e.lights){let a=.55+.45*Math.sin(n*3+s.p);t.beginPath(),t.arc(s.x,s.y,7,0,Math.PI*2),t.fillStyle=s.c,t.globalAlpha=.18*a,t.fill(),t.globalAlpha=1,t.beginPath(),t.arc(s.x,s.y,3.2,0,Math.PI*2),t.fillStyle=s.c,t.globalAlpha=.6+.4*a,t.fill(),t.globalAlpha=1}e.midnightT>0||i>.05?Ep(t,e,i):e.floor===2&&Ep(t,e,1,!0),xx(t,e,n),GS(t,e,n),kS(t,e,n),zS(t,e,n),VS(t,e,n),HS(t,e),t.textAlign="center";for(let s of e.pops)t.globalAlpha=Math.max(0,Math.min(1,s.life/.5)),t.font="bold 11px sans-serif",t.lineWidth=3,t.strokeStyle="rgba(40, 22, 8, 0.85)",t.strokeText(s.text,Math.max(70,Math.min(Ce-70,s.x)),s.y),t.fillStyle="#bff0ff",t.fillText(s.text,Math.max(70,Math.min(Ce-70,s.x)),s.y);t.globalAlpha=1,pS(t,e),nS(t,e),t.textAlign="center";let r=Ru(e);e.phase==="ready"?(t.fillStyle="rgba(40, 22, 8, 0.78)",t.fillRect(52,486,222,40),t.fillStyle="#ffe9b0",t.font="bold 15px sans-serif",t.fillText("Tap Start Game to begin",163,511)):e.phase==="over"&&(t.fillStyle="rgba(40, 22, 8, 0.84)",t.fillRect(60,470,206,70),t.fillStyle="#ffe9b0",t.font="bold 22px sans-serif",t.fillText("TIME'S UP",163,496),t.font="bold 13px sans-serif",t.fillText("Score "+e.score.toLocaleString()+"  \xB7  Best "+e.best.toLocaleString(),163,516),t.fillText("Play Again or New Game to replay",163,532)),t.restore(),lS(t)}function mm(t,e,n,i,r){t.save(),t.translate(e,n),t.rotate(i),t.scale(r,r),t.lineCap="round",t.lineWidth=3.2,t.strokeStyle="#2e2418",t.beginPath(),t.moveTo(0,5),t.lineTo(0,-4),t.stroke(),t.lineWidth=2.2,t.strokeStyle="#c8ccd2",t.beginPath(),t.moveTo(0,5),t.lineTo(0,-4),t.stroke(),t.lineWidth=2.2,t.strokeStyle="#dfe3e8",t.beginPath(),t.arc(0,-6,3.2,Math.PI*.75,Math.PI*.25),t.stroke(),t.beginPath(),t.arc(0,6.5,2.4,0,Math.PI*2),t.stroke(),t.restore()}function gm(t,e,n,i,r,s,a){t.save(),t.globalAlpha=s,t.translate(e,n+(a?Math.abs(Math.sin(i*9))*-3:0)),t.rotate(r+(a?Math.sin(i*9)*.08:0));let o=t.createRadialGradient(-3,-4,1,0,0,13);o.addColorStop(0,"#f6dc96"),o.addColorStop(.6,"#c9973f"),o.addColorStop(1,"#7a5418"),t.fillStyle="#b8862f",t.beginPath(),t.moveTo(-7,-7),t.lineTo(-14,-15),t.lineTo(-3,-10),t.closePath(),t.fill(),t.beginPath(),t.moveTo(7,-7),t.lineTo(14,-15),t.lineTo(3,-10),t.closePath(),t.fill(),t.beginPath(),t.ellipse(0,0,10,11,0,0,Math.PI*2),t.fillStyle=o,t.fill(),t.lineWidth=1.2,t.strokeStyle="#5a3c10",t.stroke(),t.fillStyle="#7a5418",t.beginPath(),t.ellipse(-5,11,4,2,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(5,11,4,2,0,0,Math.PI*2),t.fill();for(let l of[-4,4])t.beginPath(),t.ellipse(l,-3,2.8,3.2,0,0,Math.PI*2),t.fillStyle="#fff7d6",t.fill(),t.beginPath(),t.arc(l+.8,-2.4,1.5,0,Math.PI*2),t.fillStyle="#c8201a",t.fill();t.beginPath(),t.arc(0,2,4.5,.1*Math.PI,.9*Math.PI),t.lineWidth=1.3,t.strokeStyle="#3a2408",t.stroke(),t.restore(),t.globalAlpha=1}function US(t,e,n){if(e.jamGear<0)return;let i=Ct[e.jamGear],r=.5+.5*Math.sin(n*10),s=e.jamT<3?.5+.5*Math.sin(n*22):1;t.save();let a=t.createRadialGradient(i.x,i.y,i.r*.6,i.x,i.y,i.r+22);a.addColorStop(0,"rgba(255, 60, 20, 0)"),a.addColorStop(.7,"rgba(255, 70, 25, "+(.28+.22*r).toFixed(3)+")"),a.addColorStop(1,"rgba(255, 40, 10, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i.x,i.y,i.r+22,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(i.x,i.y,i.r+6+r*2,0,Math.PI*2),t.lineWidth=3.5,t.strokeStyle="rgba(255, "+Math.round(60+80*r)+", 30, "+(.75*s+.2).toFixed(3)+")",t.stroke(),t.beginPath(),t.arc(i.x,i.y,i.r+11,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,e.jamT/am)),t.lineWidth=2,t.strokeStyle="rgba(255, 220, 120, 0.9)",t.stroke(),t.restore();let o=qa(e),l=Math.min(1,e.jamAge/.35);gm(t,o.x,o.y-(1-l)*30,n,0,l,!0),mm(t,o.x+11,o.y+4,.7+Math.sin(n*12)*.25,1),t.save(),t.font="bold 11px sans-serif",t.textAlign="center",t.textBaseline="middle";let c=Math.max(40,Math.min(jt-40,i.x)),h=Math.min(ke-30,i.y+i.r+18);t.lineWidth=3,t.strokeStyle="rgba(50, 10, 0, 0.85)",t.strokeText("JAMMED!",c,h),t.fillStyle=r>.5?"#ff4a2a":"#ffd166",t.fillText("JAMMED!",c,h),t.restore()}function OS(t,e,n){let i=Ct[0];if(e.trapT>0){let r=Math.min(1,e.trapAge/.4),s=.5+.5*Math.sin(n*7);t.save();let a=t.createRadialGradient(i.x,i.y,2,i.x,i.y,pi+16);a.addColorStop(0,"rgba(120, 240, 255, "+(.55*r).toFixed(3)+")"),a.addColorStop(.5,"rgba(255, 220, 120, "+(.3*r).toFixed(3)+")"),a.addColorStop(1,"rgba(120, 240, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i.x,i.y,pi+16,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(i.x,i.y,pi*r,0,Math.PI*2),t.fillStyle="#120c06",t.fill(),t.lineWidth=2.5,t.strokeStyle="rgba(255, 214, 120, 0.95)",t.stroke(),t.translate(i.x,i.y),t.rotate(n*2.4);for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.beginPath(),t.arc(0,0,pi+4,l,l+.62),t.lineWidth=3,t.strokeStyle=o%2?"#e8c36a":"#9fdff0",t.stroke(),t.beginPath(),t.moveTo(Math.cos(l)*(pi+1),Math.sin(l)*(pi+1)),t.lineTo(Math.cos(l+.5)*(pi*.45*r+2),Math.sin(l+.5)*(pi*.45*r+2)),t.lineWidth=1.2,t.strokeStyle="rgba(232, 195, 106, 0.8)",t.stroke()}t.restore(),t.save(),t.font="bold 8px sans-serif",t.textAlign="center",t.fillStyle="rgba(200, 250, 255, "+(.7+.3*s).toFixed(2)+")",t.fillText("OPEN",i.x,i.y+3),t.restore()}else e.cannonBall||(t.save(),t.beginPath(),t.arc(i.x,i.y,pi-4,0,Math.PI*2),t.lineWidth=1.2,t.strokeStyle="rgba(90, 58, 18, 0.55)",t.stroke(),t.restore())}function kS(t,e,n){let i=!!e.cannonBall;if(!i&&e.muzzleT<=0)return;let r=i?Math.min(1,e.cannonAge/om):0;t.save(),t.translate(xu,Su),t.fillStyle="#5a3c18",t.beginPath(),t.arc(0,-4,9,0,Math.PI*2),t.fill(),t.strokeStyle="#e0b85a",t.lineWidth=1.5,t.stroke(),t.rotate(i?Math.sin(n*30)*.04*r:0);let s=t.createLinearGradient(-9,0,9,0);if(s.addColorStop(0,"#7a5418"),s.addColorStop(.4,"#f0d38a"),s.addColorStop(1,"#8a5e1c"),t.fillStyle=s,t.beginPath(),t.moveTo(-7,-6),t.lineTo(7,-6),t.lineTo(9,22),t.lineTo(-9,22),t.closePath(),t.fill(),t.lineWidth=1.2,t.strokeStyle="#4a3010",t.stroke(),t.fillStyle="#3a2408",t.fillRect(-10,19,20,4),t.fillStyle="#c9a24a",t.fillRect(-8,2,16,2.5),t.fillRect(-8.6,11,17.2,2.5),i)t.beginPath(),t.arc(0,21,5+5*r,0,Math.PI*2),t.fillStyle="rgba(120, 240, 255, "+(.35+.5*r).toFixed(2)+")",t.fill(),t.beginPath(),t.arc(0,21,4.5,0,Math.PI*2),t.fillStyle="#d5dbe1",t.fill();else{let a=e.muzzleT/.35;t.beginPath(),t.moveTo(-8,23),t.lineTo(0,23+26*a),t.lineTo(8,23),t.closePath(),t.fillStyle="rgba(255, 220, 120, "+(.85*a).toFixed(2)+")",t.fill()}t.restore()}function BS(t,e,n){let i=um(e),r=e.midnightT>0,s=Math.max(0,e.skillFlash/cm),a=.5+.5*Math.sin(n*3),o=lm*(1+.18*s);t.save(),t.translate(i.x,i.y);let l=t.createRadialGradient(0,0,o*.4,0,0,o+12);l.addColorStop(0,"rgba(255, 220, 110, "+(.18+.12*a+.6*s).toFixed(2)+")"),l.addColorStop(1,"rgba(255, 200, 60, 0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,o+12,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(0,0,o+2,0,Math.PI*2),t.fillStyle=r?"#e8c26a":"#b8862f",t.fill(),t.lineWidth=1.5,t.strokeStyle=r?"#fff0b8":"#5a3a12",t.stroke();let c=(h,u)=>{t.beginPath(),t.arc(0,0,h,0,Math.PI*2),t.fillStyle=u,t.fill()};c(o,r?"#fff4d6":"#fbf1d8"),c(o*.74,r?"#ff4d4d":"#c62828"),c(o*.48,r?"#fff4d6":"#fbf1d8"),c(o*.24,r?"#ff4d4d":"#c62828"),t.lineWidth=1,t.strokeStyle=r?"rgba(40, 10, 10, 0.7)":"rgba(70, 30, 10, 0.55)";for(let h of[o,o*.74,o*.48,o*.24])t.beginPath(),t.arc(0,0,h,0,Math.PI*2),t.stroke();c(o*.08,"#ffd766"),s>0&&(t.globalAlpha=s,t.beginPath(),t.arc(0,0,o+4+(1-s)*16,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="#fffbe0",t.stroke(),t.globalAlpha=s*.55,c(o,"#ffffff")),t.restore(),t.globalAlpha=1}function GS(t,e,n){for(let i of e.flyers){let r=Math.max(0,Math.min(1,i.life/(i.max*.5)));i.kind==="wrench"?(t.save(),t.globalAlpha=r,mm(t,i.x,i.y,i.rot,1.6),t.restore()):gm(t,i.x,i.y,n,i.rot,r,!1)}t.globalAlpha=1}function HS(t,e){let n=za(e);if(n<2||e.comboT<=0)return;let i=70,r=118,s=446;t.save(),t.fillStyle="rgba(40, 22, 8, 0.82)",t.fillRect(r,s,i,18),t.lineWidth=1.2,t.strokeStyle=n>=5?"#ff8a3d":n>=4?"#ffd166":"#ffe9b0",t.strokeRect(r,s,i,18),t.font="bold 10px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle=n>=5?"#ffb347":"#ffe9b0",t.fillText(n+"X COMBO",r+i/2,s+7),t.fillStyle="rgba(255, 255, 255, 0.18)",t.fillRect(r+5,s+13,i-10,3),t.fillStyle="#ffd166",t.fillRect(r+5,s+13,(i-10)*Math.max(0,Math.min(1,e.comboT/sm)),3),t.restore(),t.textBaseline="alphabetic"}function Ep(t,e,n,i=!1){let r=Pu(e),s=e.midnightT>0||i?r.x:Ts,a=e.midnightT>0||i?r.y:Es+ws;t.save(),t.globalAlpha=Math.max(0,Math.min(1,n*1.2)),t.beginPath(),t.arc(Ts,Es,ws,Math.PI/2-Ga,Math.PI/2+Ga),t.strokeStyle="rgba(170, 225, 255, 0.18)",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.moveTo(Ts,Es),t.lineTo(s,a),t.lineWidth=5,t.strokeStyle="#3a2a12",t.stroke(),t.lineWidth=2.6,t.strokeStyle="#d8b25a",t.stroke(),t.beginPath(),t.moveTo(Ts,Es),t.lineTo(s,a),t.lineWidth=.9,t.strokeStyle="rgba(200, 240, 255, 0.8)",t.stroke(),t.beginPath(),t.arc(Ts,Es,6,0,Math.PI*2),t.fillStyle="#c9a24a",t.fill(),t.lineWidth=1.5,t.strokeStyle="#bfe9ff",t.stroke();let o=t.createRadialGradient(s,a,4,s,a,Pi*2.4);o.addColorStop(0,"rgba(170, 230, 255, 0.55)"),o.addColorStop(1,"rgba(170, 230, 255, 0)"),t.fillStyle=o,t.beginPath(),t.arc(s,a,Pi*2.4,0,Math.PI*2),t.fill();let l=t.createRadialGradient(s-4,a-5,2,s,a,Pi);l.addColorStop(0,"#fff1c2"),l.addColorStop(.5,"#d2a650"),l.addColorStop(1,"#7a571e"),t.beginPath(),t.arc(s,a,Pi,0,Math.PI*2),t.fillStyle=l,t.fill(),t.lineWidth=2.2,t.strokeStyle="#a8e6ff",t.stroke(),t.beginPath(),t.arc(s,a,Pi*.42,0,Math.PI*2),t.fillStyle="#8fe0ff",t.fill(),t.lineWidth=1,t.strokeStyle="#3a2a12",t.stroke(),t.restore()}function zS(t,e,n){if(e.midnightT<=0)return;let i="MIDNIGHT "+Math.ceil(e.midnightT)+"s";t.save(),t.font="bold 12px sans-serif",t.textAlign="center",t.textBaseline="middle";let r=104,s=163-r/2,a=36;if(t.beginPath(),t.moveTo(s+10,a),t.lineTo(s+r-10,a),t.arc(s+r-10,a+10,10,-Math.PI/2,Math.PI/2),t.lineTo(s+10,a+20),t.arc(s+10,a+10,10,Math.PI/2,-Math.PI/2),t.closePath(),t.fillStyle="rgba(10, 12, 36, 0.82)",t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(160, 225, 255, 0.9)",t.stroke(),t.fillStyle="#d8f3ff",t.fillText(i,163,a+10.5),t.font="bold 10px sans-serif",t.fillStyle="#ffe08a",t.fillText("2X SCORE",163,a+31),e.midnightAge<2.4){let o=e.midnightAge<.3?e.midnightAge/.3:1;t.globalAlpha=e.midnightAge>1.9?Math.max(0,(2.4-e.midnightAge)/.5):1,t.fillStyle="rgba(8, 10, 32, 0.78)",t.fillRect(38,262,250,52),t.lineWidth=2,t.strokeStyle="rgba(170, 225, 255, 0.9)",t.strokeRect(38,262,250,52),t.font="bold "+Math.round(22*(.8+.2*o))+"px sans-serif",t.fillStyle="#e6f7ff",t.fillText("MIDNIGHT MODE!",163,283),t.font="bold 12px sans-serif",t.fillStyle="#ffe08a",t.fillText("+1,500  \xB7  2X SCORE  \xB7  30s",163,303)}t.restore(),t.globalAlpha=1}function VS(t,e,n){if(t.save(),t.textAlign="center",t.textBaseline="middle",e.tiltT>0){let i=Math.sin(n*14)>-.3;t.fillStyle="rgba(120, 0, 0, "+(i?.28:.12).toFixed(2)+")",t.fillRect(0,0,Ce,ke),t.fillStyle=i?"rgba(200, 20, 20, 0.92)":"rgba(120, 10, 10, 0.85)",t.fillRect(70,380,186,64),t.lineWidth=3,t.strokeStyle="#ffd0d0",t.strokeRect(70,380,186,64),t.font="bold 40px sans-serif",t.fillStyle="#ffffff",t.fillText("TILT",163,408),t.font="bold 11px sans-serif",t.fillText("flippers locked \xB7 "+Math.ceil(e.tiltT)+"s",163,434)}else if(e.dangerT>0||e.dangerShown&&e.tiltHeat>=1.5){let i=Math.sin(n*18)>0;t.font="bold 26px sans-serif",t.lineWidth=4,t.strokeStyle="rgba(40, 10, 0, 0.85)",t.strokeText("DANGER!",163,404),t.fillStyle=i?"#ff4a2a":"#ffd166",t.fillText("DANGER!",163,404)}if(e.tiltT<=0&&e.tiltHeat>.15){t.fillStyle="rgba(40, 22, 8, 0.8)",t.fillRect(214,474,92,14);for(let s=0;s<3;s++){let a=Math.max(0,Math.min(1,e.tiltHeat-s));t.fillStyle="rgba(255, 255, 255, 0.15)",t.fillRect(218+s*29,478,26,6),t.fillStyle=s>=2?"#ff3b30":s===1?"#ff9f0a":"#ffe066",t.fillRect(218+s*29,478,26*a,6)}}t.restore(),t.textBaseline="alphabetic"}function wp(t,e,n,i=2){let r=Math.min(i,window.devicePixelRatio||1);t.width=Math.round(e*r),t.height=Math.round(n*r);let s=t.getContext("2d");return s&&s.setTransform(r,0,0,r,0,0),s}function WS({label:t,value:e,min:n,max:i,step:r,unit:s,onChange:a}){let o=oc();return(0,Q.jsxs)("label",{style:{display:"flex",flexDirection:"column",gap:6,color:o.text.primary,fontSize:14},children:[(0,Q.jsxs)("span",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"},children:[(0,Q.jsx)("span",{style:{color:o.text.secondary},children:t}),(0,Q.jsxs)("span",{style:{fontVariantNumeric:"tabular-nums"},children:[e,s]})]}),(0,Q.jsx)("input",{type:"range",min:n,max:i,step:r??1,value:e,onChange:l=>a(Number(l.target.value)),style:{width:"100%",accentColor:o.fill.accent,margin:0}})]})}function pu({label:t,onTap:e,primary:n}){let i=oc(),[r,s]=_n(!1),a={flex:n?"1.25 1 0":"1 1 0",minHeight:56,padding:"0 4px",borderRadius:12,border:"1px solid "+(n?i.fill.primary:i.border.default),background:n?i.fill.primary:r?i.fill.pressed:i.fill.secondary,color:n?i.text.onPrimary:i.text.primary,fontSize:n?18:15,fontWeight:700,cursor:"pointer",touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none",WebkitTapHighlightColor:"transparent",minWidth:0};return(0,Q.jsx)("button",{type:"button",style:a,onPointerDown:o=>{o.preventDefault(),s(!0),e()},onPointerUp:()=>s(!1),onPointerLeave:()=>s(!1),onPointerCancel:()=>s(!1),onClick:o=>{o.detail===0&&e()},onContextMenu:o=>o.preventDefault(),children:t})}var ym="clockwork_pinball_high_scores_v1",_m="clockwork_pinball_last_initials_v1",Sc=10;function wc(t){return t.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)}function Lu(t){return t.slice().sort((e,n)=>n.score-e.score).slice(0,Sc)}function mu(){try{let t=window.localStorage.getItem(ym);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?Lu(e.filter(n=>n&&typeof n.score=="number"&&isFinite(n.score)&&n.score>0).map(n=>({initials:wc(String(n.initials||""))||"AAA",score:Math.round(n.score),date:typeof n.date=="string"?n.date:""}))):[]}catch{return[]}}function XS(t){try{window.localStorage.setItem(ym,JSON.stringify(Lu(t)))}catch{}}function qS(){try{return wc(window.localStorage.getItem(_m)||"")}catch{return""}}function YS(t,e){return e<=0?!1:t.length<Sc||e>t[Sc-1].score}var Is='Georgia, "Times New Roman", serif';function Ap({scores:t,highlight:e}){let n=[];for(let i=0;i<Sc;i++){let r=t[i],s=!!r&&!!e&&r===e;n.push((0,Q.jsxs)("div",{className:"cw-hs-row"+(s?" cw-hs-hot":""),style:{display:"grid",gridTemplateColumns:"14px 1fr auto",alignItems:"center",gap:3,padding:"3px 4px",borderRadius:4,borderTop:i===0?"none":"1px solid rgba(201, 160, 90, 0.18)",background:s?"linear-gradient(90deg, #f6d27a, #d9a441)":"transparent",color:s?"#2a1606":r?"#f3e2b8":"#8a6f45",fontWeight:s?800:600,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap",boxShadow:s?"0 0 8px rgba(246, 210, 122, 0.8)":"none"},children:[(0,Q.jsx)("span",{style:{textAlign:"right",color:s?"#2a1606":"#c9a05a",fontSize:"0.9em"},children:i+1}),(0,Q.jsx)("span",{style:{letterSpacing:1,textAlign:"center"},children:r?r.initials:"---"}),(0,Q.jsx)("span",{style:{textAlign:"right"},children:r?r.score.toLocaleString("en-US"):"---"})]},i))}return(0,Q.jsxs)("aside",{className:"cw-highscores","aria-label":"High Scores",style:{flex:"0 0 auto",alignSelf:"flex-start",boxSizing:"border-box",padding:4,borderRadius:10,border:"3px solid #b8863b",outline:"1px solid #5a3a12",background:"linear-gradient(160deg, #3b2010 0%, #241208 55%, #1a0c05 100%)",boxShadow:"inset 0 0 0 1px #e2b96a, inset 0 0 14px rgba(0,0,0,0.7), 0 2px 6px rgba(0,0,0,0.45)",fontFamily:Is,color:"#f3e2b8"},children:[(0,Q.jsxs)("div",{className:"cw-hs-title",style:{textAlign:"center",fontWeight:800,letterSpacing:1,color:"#f6d27a",textShadow:"0 1px 0 #3a2008, 0 0 6px rgba(246, 210, 122, 0.45)",borderBottom:"2px solid #b8863b",padding:"3px 0 4px",marginBottom:3,lineHeight:1.1},children:["HIGH",(0,Q.jsx)("br",{className:"cw-hs-br"})," SCORES"]}),n]})}function ZS({score:t,value:e,onChange:n,onSave:i,onSkip:r}){return(0,Q.jsxs)("div",{className:"cw-hs-entry",style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"center",gap:6,padding:"6px 8px",borderRadius:10,border:"2px solid #b8863b",background:"linear-gradient(160deg, #3b2010, #1a0c05)",color:"#f6d27a",fontFamily:Is,boxShadow:"inset 0 0 0 1px #e2b96a"},children:[(0,Q.jsxs)("div",{style:{fontWeight:800,letterSpacing:.5,fontSize:14,whiteSpace:"nowrap"},children:["NEW HIGH SCORE! ",(0,Q.jsx)("span",{style:{color:"#f3e2b8",fontVariantNumeric:"tabular-nums"},children:t.toLocaleString("en-US")})]}),(0,Q.jsx)("input",{className:"cw-hs-input",type:"text",inputMode:"text",autoCapitalize:"characters",autoCorrect:"off",autoComplete:"off",spellCheck:!1,maxLength:3,placeholder:"AAA","aria-label":"Your initials",value:e,onChange:s=>n(wc(s.target.value)),onKeyDown:s=>{s.key==="Enter"&&(s.preventDefault(),i())},style:{width:74,fontSize:16,fontWeight:800,letterSpacing:4,textAlign:"center",textTransform:"uppercase",padding:"6px 4px",borderRadius:6,border:"2px solid #c9a05a",background:"#fff8e6",color:"#2a1606",fontFamily:Is,userSelect:"text",WebkitUserSelect:"text",touchAction:"manipulation",boxSizing:"border-box"}}),(0,Q.jsx)("button",{type:"button",className:"cw-hs-save",onClick:i,style:{minHeight:36,padding:"4px 14px",borderRadius:8,border:"1px solid #f6d27a",background:"linear-gradient(#f6d27a, #c9942f)",color:"#2a1606",fontWeight:800,fontSize:15,cursor:"pointer"},children:"Save"}),(0,Q.jsx)("button",{type:"button",className:"cw-hs-skip",onClick:r,style:{minHeight:36,padding:"4px 8px",borderRadius:8,border:"1px solid #8a6f45",background:"transparent",color:"#c9a05a",fontWeight:600,fontSize:13,cursor:"pointer"},children:"Skip"})]})}var Rp=!1;function Cp(){if(!Rp){Rp=!0;try{let t=globalThis.DeviceMotionEvent;t&&typeof t.requestPermission=="function"&&t.requestPermission().catch(()=>{})}catch{}}}globalThis.__pinSfx=Xe;function JS({text:t}){return(0,Q.jsx)("span",{className:"cw-nixie","aria-label":"Score "+t,style:{display:"inline-flex",alignItems:"center",gap:1,padding:"0 5px",borderRadius:5,background:"linear-gradient(180deg, #1a0e08 0%, #0b0604 100%)",border:"1px solid #6b4520",boxShadow:"inset 0 0 6px rgba(255, 120, 30, 0.35), 0 0 4px rgba(255, 140, 40, 0.25)",fontFamily:'"Courier New", ui-monospace, monospace',fontWeight:700,lineHeight:1.15},children:t.split("").map((e,n)=>(0,Q.jsxs)("span",{style:{position:"relative",display:"inline-block",minWidth:e===","?3:9,textAlign:"center",color:"#ffb347",textShadow:"0 0 2px #fff1c0, 0 0 6px #ff8a1e, 0 0 12px #ff5a00, 0 0 18px rgba(255, 80, 0, 0.7)"},children:[e!==","?(0,Q.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",inset:0,color:"rgba(255, 120, 40, 0.16)",textShadow:"none"},children:"8"}):null,(0,Q.jsx)("span",{style:{position:"relative"},children:e})]},n))})}function Pp({floor:t,unlocked:e,onPick:n}){let i=[{f:1,n:"1",name:"Workshop"},{f:2,n:"2",name:"Bell Tower"},{f:3,n:"3",name:"Haunted Vault"}],r={display:"block",width:"100%",boxSizing:"border-box",textAlign:"left",cursor:"pointer",borderRadius:6,padding:"4px 5px",marginTop:3,fontFamily:Is,lineHeight:1.1,touchAction:"manipulation"};return(0,Q.jsxs)("nav",{className:"cw-floors","aria-label":"Clocktower floors",style:{width:"100%",boxSizing:"border-box",marginTop:6,padding:4,borderRadius:10,border:"2px solid #b8863b",background:"linear-gradient(160deg, #3b2010 0%, #241208 55%, #1a0c05 100%)",boxShadow:"inset 0 0 0 1px #e2b96a, 0 2px 6px rgba(0,0,0,0.45)",color:"#f3e2b8"},children:[(0,Q.jsx)("div",{className:"cw-floors-title",style:{textAlign:"center",fontWeight:800,letterSpacing:1,color:"#f6d27a",fontSize:10,fontFamily:Is,paddingBottom:2},children:"FLOORS"}),i.map(s=>{let a=s.f===t;return(0,Q.jsxs)("button",{type:"button",className:"cw-floor-btn","aria-pressed":a,onClick:()=>n(s.f),style:{...r,border:a?"1px solid #ffe2a0":"1px solid rgba(201, 160, 90, 0.35)",background:a?"linear-gradient(90deg, #f6d27a, #d9a441)":"rgba(0,0,0,0.25)",color:a?"#2a1606":"#f3e2b8",fontWeight:a?800:600},children:[(0,Q.jsxs)("span",{style:{fontSize:10,opacity:.85},children:[s.n," "]}),(0,Q.jsx)("span",{className:"cw-floor-name",style:{fontSize:10},children:s.name})]},s.f)}),(0,Q.jsxs)("a",{className:"cw-floor-btn cw-gauntlet",href:typeof location<"u"&&location.pathname.includes("/clockwork")?"../gauntlet/":"./gauntlet/",style:{...r,textDecoration:"none",border:"1px solid "+(e?"#9ff5d8":"rgba(201, 160, 90, 0.35)"),background:e?"linear-gradient(90deg, #2fbf95, #1d8a6a)":"rgba(0,0,0,0.25)",color:e?"#04140e":"#c9b48a",fontWeight:700},children:[(0,Q.jsx)("span",{style:{fontSize:10},children:e?"\u2605 ":"\u{1F512} "}),(0,Q.jsx)("span",{className:"cw-floor-name",style:{fontSize:10},children:"Gauntlet"}),(0,Q.jsx)("span",{className:"cw-gauntlet-sub",style:{display:"block",fontSize:8.5,opacity:.85},children:e?"Bonus unlocked":"Bonus \xB7 Play"})]})]})}function Ip(t,e,n){let i=Math.max(1,n.width),r=Math.max(1,n.height),s=t-n.left,a=e-n.top,o=680,l=22*Math.PI/180,c=1.06,h=.5*i,u=.72*r,d=.5*i,f=.5*r,p=Math.cos(l),_=Math.sin(l),g=u-f,m=o*(a-f-g)/(c*(o*p+(a-f)*_)),x=c*m*_,E=o/(o-x),S=d+(s-d)/E,A=h+(S-h)/c,M=u+m;return{relX:A/i,relY:M/r}}var KS='"Courier New", Courier, "Lucida Console", monospace',$S='"Courier New", Courier, monospace';function Lp({side:t}){return(0,Q.jsxs)("div",{"aria-hidden":"true",className:"arc-speaker arc-speaker-"+t.toLowerCase(),style:{position:"relative",width:"100%",height:"100%",borderRadius:6,overflow:"hidden",background:"radial-gradient(circle at 50% 45%, #1b1c20 0%, #0c0d10 70%, #050506 100%)",boxShadow:"inset 0 0 0 2px #2c2e34, inset 0 0 0 3px #07080a, inset 0 3px 8px rgba(0,0,0,0.9)",display:"flex",alignItems:"center",justifyContent:"center"},children:[(0,Q.jsx)("div",{style:{width:"82%",aspectRatio:"1 / 1",borderRadius:"50%",background:"radial-gradient(circle, #3a3d44 0 9%, #0a0a0c 10% 16%, transparent 17%), repeating-radial-gradient(circle, rgba(120,126,136,0.55) 0 1.2px, rgba(8,8,10,0.95) 1.6px 4.2px)",boxShadow:"inset 0 0 0 2px #3b3e45, inset 0 0 10px rgba(0,0,0,0.9), 0 0 0 1px #000"}}),(0,Q.jsx)("div",{style:{position:"absolute",inset:0,background:"repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 3px)"}})]})}function Ms({label:t,onTap:e,href:n,active:i,primary:r,aria:s}){let a={flex:"1 1 0",minWidth:0,height:24,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"0 3px",borderRadius:4,textDecoration:"none",whiteSpace:"nowrap",overflow:"hidden",font:"800 10.5px/1 "+KS,letterSpacing:.3,cursor:"pointer",color:r?"#1d0e02":i?"#ffe2a0":"#d9dde3",background:r?"linear-gradient(180deg, #ffd27a 0%, #f0a83a 55%, #b86e14 100%)":i?"linear-gradient(180deg, #5a4630 0%, #3a2a1a 100%)":"linear-gradient(180deg, #4a4e57 0%, #2b2e35 45%, #1a1c21 100%)",border:"1px solid "+(r?"#8a5410":i?"#c9a05a":"#0a0b0d"),boxShadow:"inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.7)",touchAction:"manipulation",WebkitTapHighlightColor:"transparent"};return n?(0,Q.jsx)("a",{className:"arc-btn",href:n,"aria-label":s??t,style:a,children:t}):(0,Q.jsx)("button",{type:"button",className:"arc-btn","aria-label":s??t,"aria-pressed":i,onClick:e,style:a,children:t})}var mc=t=>({position:"absolute",width:6,height:6,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%, #e8ebee, #8b919a 55%, #2c2f34 100%)",boxShadow:"0 0.5px 1px rgba(0,0,0,0.8)",...t});function jS({children:t,buttons:e,title:n}){return(0,Q.jsxs)("div",{className:"arc-backbox",role:"group","aria-label":n+" backbox",style:{position:"relative",flex:"0 0 auto",width:"94%",margin:"0 auto",height:164,boxSizing:"border-box",borderRadius:"8px 8px 5px 5px",padding:"4px 7px 7px",background:"linear-gradient(180deg, #3a2a1c 0%, #241a12 8%, #15161a 14%, #1d1f25 60%, #111216 100%)",border:"2px solid #3d4048",boxShadow:"inset 0 0 0 2px #0a0a0c, inset 0 0 0 3px #5a4630, inset 0 2px 0 rgba(255,255,255,0.08), 0 10px 22px rgba(0,0,0,0.75), 0 0 26px rgba(255,140,40,0.10)",display:"flex",flexDirection:"column",gap:4,zIndex:3},children:[(0,Q.jsx)("div",{"aria-hidden":"true",className:"cw-backglass",style:{position:"relative",flex:"0 0 46px",borderRadius:4,overflow:"hidden",margin:"1px 6px 0",backgroundImage:'url("'+NS+'")',backgroundSize:"cover",backgroundPosition:"center 30%",border:"1px solid #8a6432",boxShadow:"inset 0 0 12px rgba(160,110,255,0.35), 0 1px 4px rgba(0,0,0,0.8)"}}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({left:5,top:5})}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({right:5,top:5})}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({left:5,bottom:4})}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({right:5,bottom:4})}),(0,Q.jsx)("div",{"aria-hidden":"true",style:{position:"absolute",left:14,right:14,top:3,height:2,borderRadius:2,background:"linear-gradient(90deg, rgba(255,120,20,0) 0%, #ff9e2c 20%, #ffd28a 50%, #ff9e2c 80%, rgba(255,120,20,0) 100%)",boxShadow:"0 0 8px rgba(255,150,40,0.8)"}}),(0,Q.jsx)("div",{className:"arc-util",style:{display:"flex",gap:4,padding:"3px 8px 0",flex:"0 0 auto"},children:e}),(0,Q.jsxs)("div",{style:{flex:"1 1 auto",minHeight:0,display:"grid",gridTemplateColumns:"58px minmax(0, 1fr) 58px",gap:6,padding:"0 6px"},children:[(0,Q.jsx)(Lp,{side:"L"}),(0,Q.jsxs)("div",{className:"arc-dmd",style:{position:"relative",borderRadius:4,overflow:"hidden",padding:"2px 6px",background:"#050302",border:"2px solid #07080a",boxShadow:"inset 0 0 0 1px #2a2c31, inset 0 0 14px rgba(255,120,20,0.18), inset 0 3px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.08)",fontFamily:$S,color:"#ff9e2c",display:"flex",flexDirection:"column",justifyContent:"center"},children:[t,(0,Q.jsx)("div",{"aria-hidden":"true",style:{pointerEvents:"none",position:"absolute",inset:0,backgroundImage:"radial-gradient(circle, rgba(0,0,0,0.55) 0.7px, transparent 1px)",backgroundSize:"3px 3px",mixBlendMode:"multiply"}}),(0,Q.jsx)("div",{"aria-hidden":"true",style:{pointerEvents:"none",position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0) 40%)"}})]}),(0,Q.jsx)(Lp,{side:"R"})]}),(0,Q.jsx)("div",{"aria-hidden":"true",style:{position:"absolute",left:"6%",right:"6%",bottom:-7,height:7,background:"linear-gradient(180deg, #0a0a0c, #1c1d22)",borderRadius:"0 0 3px 3px",boxShadow:"0 3px 6px rgba(0,0,0,0.7)"}})]})}var gu="0 0 2px rgba(255,170,60,0.95), 0 0 7px rgba(255,106,0,0.75), 0 0 14px rgba(255,90,0,0.35)";function QS(t){let e=!t.started&&t.phase!=="over",n=typeof location<"u"&&location.pathname.includes("/clockwork")?"../":"./",i=t.tilted?"TILT!":t.callout?t.callout:t.midnight?"MIDNIGHT MODE":t.multiball?"GHOST MULTIBALL":t.phase==="over"?"GAME OVER":e?"CLOCKWORK PINBALL":"SHOOT AGAIN",r=t.tilted||!!t.callout||t.midnight||t.multiball,s={fontSize:10.5,fontWeight:700,letterSpacing:.6,textShadow:gu,whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"};return(0,Q.jsxs)(jS,{title:"Clockwork Pinball",buttons:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Ms,{label:"\u2190 Garage",href:n,aria:"Back to Pinball Garage"}),e?(0,Q.jsx)(Ms,{label:"Start",onTap:t.onStart,primary:!0}):(0,Q.jsx)(Ms,{label:t.phase==="over"?"Play Again":t.confirmReset?"Tap Again":"New",onTap:t.onNew,primary:t.phase==="over"||t.confirmReset}),(0,Q.jsx)(Ms,{label:t.soundOn?"Sound":"Muted",onTap:t.onSound,active:!t.soundOn,aria:t.soundOn?"Sound on":"Sound off"}),(0,Q.jsx)(Ms,{label:"Floors",onTap:t.onFloors,active:t.drawer==="floors"}),(0,Q.jsx)(Ms,{label:"Scores",onTap:t.onScores,active:t.drawer==="scores"})]}),children:[(0,Q.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"center",gap:8,lineHeight:1},children:[(0,Q.jsx)("span",{style:{fontSize:10,fontWeight:700,letterSpacing:2,color:"#ffb454",textShadow:gu},children:"SCORE"}),(0,Q.jsx)("span",{className:"arc-dmd-score",style:{fontSize:24,fontWeight:900,letterSpacing:2,color:"#ff9e2c",textShadow:gu,fontVariantNumeric:"tabular-nums"},children:t.score.toLocaleString("en-US")})]}),(0,Q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginTop:2,lineHeight:1.05,color:"#ff9e2c"},children:[(0,Q.jsxs)("span",{style:s,children:["TIME ",Op(t.timeLeft)]}),(0,Q.jsxs)("span",{style:s,children:["SPD ",t.speed.toFixed(2),"x"]})]}),(0,Q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:1,lineHeight:1.05,gap:4},children:[(0,Q.jsxs)("span",{style:{...s,color:"#ff9e2c"},children:["FLOOR ",t.floor]}),(0,Q.jsx)("span",{className:"arc-dmd-msg",style:{...s,flex:"1 1 auto",textAlign:"center",overflow:"hidden",textOverflow:"ellipsis",color:t.tilted?"#ff5a2a":r?"#ffc266":"#e07a12",animation:r?"arcBlink 0.7s steps(2, end) infinite":void 0},children:i}),(0,Q.jsxs)("span",{style:{...s,color:"#ff9e2c"},children:["STUCK ",t.stuck]})]})]})}function eM(){let t=oc(),e=ti(null),n=ti(null),i=ti(null),r=ti(null);r.current===null&&(r.current=Sx());let[s,a]=_n(10),[o,l]=_n(!1),c=ti(!1),[h,u]=_n(!0),[d,f]=_n(!0),[p,_]=_n({score:0,best:0,phase:"ready",reserve:xc,inPlay:0,stuck:0,drained:0,captures:0,knockoffs:0,speed:1,timeLeft:Eu,started:!1,auto:!0}),[g,m]=_n(()=>mu()),[x,E]=_n(null),[S,A]=_n(""),[M,y]=_n(null),[T,N]=_n(1),[P,F]=_n(null),[H,D]=_n(()=>gc()),G=k=>{let oe=r.current;oe&&(Da(),yu(oe,k,!0),ne(k))},W=ti("ready"),J=ti(1),X=ti(gc()),ne=N;La(()=>{let k=W.current;if(W.current=p.phase,p.phase==="over"&&k!=="over"){sx(p.score,r.current?r.current.floor:1);let oe=mu();m(oe),YS(oe,p.score)&&(F("scores"),E(p.score),A(qS()),y(null))}else p.phase!=="over"&&k==="over"&&(E(null),y(null))},[p.phase,p.score]);let q=()=>{if(x===null)return;let k=wc(S)||"AAA",oe={initials:k,score:x,date:new Date().toISOString()},Ee=Lu([...mu(),oe]);XS(Ee);try{window.localStorage.setItem(_m,k)}catch{}m(Ee),y(Ee.includes(oe)?oe:null),E(null)};La(()=>{let k=r.current;k&&(k.settings={rpm:s,reverse:o,magnets:h},c.current!==o&&(c.current=o,k.spin=o?-1:1,k.nextSpin=k.spin,k.spinPause=0))},[s,o,h]),La(()=>{let k=e.current;if(!k)return;let oe=n.current,Ee=null,Be=null,I=null;if(oe)try{Ee=Jf(k,DS),Be=oe,I=wp(oe,Ce,ke,1),globalThis.__clockworkWebGL=!0}catch(R){console.warn("Three.js WebGL unavailable, falling back to 2D canvas:",R),Ee=null}if(Ee||(I=wp(k,Ce,ke),globalThis.__clockworkWebGL=!1),Ss=Ee,!I)return;let xt=I,tt=1,yt=1,ce=()=>{if(!Ee)return;let R=k.getBoundingClientRect();tt=Math.max(1,Math.round(R.width)),yt=Math.max(1,Math.round(R.height)),Ee.resize(tt,yt)};ce();let ht=typeof ResizeObserver<"u"?new ResizeObserver(()=>ce()):null;ht&&ht.observe(k);let Ge=0,$e=performance.now(),w=0,b=R=>{let L=r.current,K=Math.max(0,(R-$e)/1e3);$e=R;let se=Math.min(.033,K);if(w+=K<=.033?se:Math.min(.1,K),L){if(K<=.033)bp(L,se);else{let ye=Math.min(.1,K);for(;ye>1e-6;){let Ne=Math.min(.016666666666666666,ye);bp(L,Ne),ye-=Ne}}qb(L,()=>r.current),globalThis.__pinLab=L,Ee?(rn=!0,Tp(xt,L,w),rn=!1,(Math.round(k.getBoundingClientRect().width)!==tt||Math.round(k.getBoundingClientRect().height)!==yt)&&ce(),Ee.render(L,w,Be)):Tp(xt,L,w),L.floor!==J.current&&(J.current=L.floor,ne(L.floor));let ge=gc();if(ge!==X.current&&(X.current=ge,D(ge)),L.hudTick+=se,L.hudTick>.08){L.hudTick=0;let ye=Ru(L),Ne=L.callouts.length?L.callouts[L.callouts.length-1].text:"",ae=L.midnightT>0,rt=!!L.ghost,Fe=L.tiltT>0;_(le=>le.score===L.score&&le.best===L.best&&le.phase===L.phase&&le.captures===L.captures&&le.knockoffs===L.knockoffs&&le.reserve===ye.reserve&&le.inPlay===ye.inPlay&&le.stuck===ye.stuck&&le.drained===ye.drained&&le.speed===L.speed&&Math.ceil(le.timeLeft)===Math.ceil(L.timeLeft)&&le.started===L.timerStarted&&le.auto===L.autoLaunch&&le.floor===L.floor&&le.midnight===ae&&le.multiball===rt&&le.tilted===Fe&&le.call===Ne?le:{score:L.score,best:L.best,phase:L.phase,captures:L.captures,knockoffs:L.knockoffs,speed:L.speed,timeLeft:L.timeLeft,started:L.timerStarted,auto:L.autoLaunch,floor:L.floor,midnight:ae,multiball:rt,tilted:Fe,call:Ne,...ye})}}Ge=requestAnimationFrame(b)};Ge=requestAnimationFrame(b);let B=()=>Da(),ie={capture:!0,passive:!0};window.addEventListener("pointerdown",B,ie),window.addEventListener("touchend",B,ie),window.addEventListener("mousedown",B,ie),window.addEventListener("keydown",B,ie);let ee=0,fe=null,_e=R=>{let L=r.current,K=R.accelerationIncludingGravity||R.acceleration;if(!L||!K||K.x==null||K.y==null||K.z==null)return;let se={x:K.x,y:K.y,z:K.z},ge=Math.hypot(se.x,se.y,se.z),ye=fe?Math.hypot(se.x-fe.x,se.y-fe.y,se.z-fe.z):0;fe=se;let Ne=performance.now();(ye>17||ge>27)&&Ne-ee>450&&(ee=Ne,L.nudgeQueued=!0)};window.addEventListener("devicemotion",_e);let Y=R=>{let L=R.target;if(!L)return!1;let K=L.tagName;return K==="INPUT"||K==="TEXTAREA"||K==="SELECT"},Z=R=>L=>{let K=r.current;if(!K)return;let se=L.key;if(se==="ArrowLeft"||se==="a"||se==="A"||se==="z"||se==="Z")K.keys.left=R,Y(L)||L.preventDefault();else if(se==="ArrowRight"||se==="d"||se==="D"||se==="/")K.keys.right=R,Y(L)||L.preventDefault();else if(se===" "||se==="Spacebar"||se==="Enter"){if(Y(L))return;let ge=L.target;if(ge&&ge.tagName==="BUTTON")return;L.preventDefault(),R&&!L.repeat&&Fa(K)&&(K.launchQueued=!0)}else if(L.code==="KeyN"||se==="ArrowUp"||L.code==="KeyW"||se==="Shift"){if(Y(L))return;L.preventDefault(),R&&!L.repeat&&(K.nudgeQueued=!0)}},ve=Z(!0),Pe=Z(!1);return window.addEventListener("keydown",ve),window.addEventListener("keyup",Pe),()=>{Tu(),cancelAnimationFrame(Ge),ht&&ht.disconnect(),Ee&&Ee.dispose(),Ss===Ee&&(Ss=null),window.removeEventListener("keydown",ve),window.removeEventListener("keyup",Pe),window.removeEventListener("pointerdown",B,ie),window.removeEventListener("touchend",B,ie),window.removeEventListener("mousedown",B,ie),window.removeEventListener("keydown",B,ie),window.removeEventListener("devicemotion",_e)}},[]);let re=k=>{let oe=e.current,Ee=i.current;if(Ss&&oe){let xt=oe.getBoundingClientRect(),tt=Ss.unproject(k.clientX-xt.left,k.clientY-xt.top);if(tt)return tt}let Be=Ee?Ee.getBoundingClientRect():(oe??k.currentTarget).getBoundingClientRect(),I=Ee?Ip(k.clientX,k.clientY,Be):{relX:(k.clientX-Be.left)/Math.max(1,Be.width),relY:(k.clientY-Be.top)/Math.max(1,Be.height)};return{x:I.relX*Ce,y:I.relY*ke}},pe=ti(new Map),we=()=>{let k=r.current;if(!k)return;let oe=[...pe.current.values()];k.ptr.left=oe.includes("L"),k.ptr.right=oe.includes("R")},qe=k=>{pe.current.delete(k)&&we()};La(()=>{let k=()=>{pe.current.clear();let I=r.current;I&&(I.ptr.left=!1,I.ptr.right=!1),we()},oe=I=>{if(I.pointerType==="mouse"&&I.type==="lostpointercapture"){qe(I.pointerId);return}qe(I.pointerId)},Ee=I=>{if(I.touches.length===0){k();return}I.touches.length<pe.current.size&&k()},Be=()=>{document.visibilityState!=="visible"&&k()};return window.addEventListener("pointerup",oe,!0),window.addEventListener("pointercancel",oe,!0),window.addEventListener("lostpointercapture",oe,!0),window.addEventListener("touchend",Ee,{capture:!0,passive:!0}),window.addEventListener("touchcancel",Ee,{capture:!0,passive:!0}),window.addEventListener("blur",k),document.addEventListener("visibilitychange",Be),()=>{window.removeEventListener("pointerup",oe,!0),window.removeEventListener("pointercancel",oe,!0),window.removeEventListener("lostpointercapture",oe,!0),window.removeEventListener("touchend",Ee,!0),window.removeEventListener("touchcancel",Ee,!0),window.removeEventListener("blur",k),document.removeEventListener("visibilitychange",Be)}},[]);let $=k=>{let oe=r.current;if(!oe)return;let Ee=k.target;if(Ee&&Ee.closest&&Ee.closest(".cw-left-col, button, a, input"))return;Da();let Be=re(k),I=!1;if(!oe.holeDrag)for(let w of[0,1]){let b=ir(oe,w);!$p(oe,b,w)||!b||Math.min(Math.hypot(Be.x-b.x,Be.y-b.y),Math.hypot(Be.x-b.x,Be.y-(b.y+20)))<Yp&&(I=!0)}if(!I&&Qp(oe)){let w=Ec(oe.fartGhost.travel);Math.hypot(Be.x-w.x,Be.y-w.y)<=im&&(I=!0)}!I&&em(oe,Be.x,Be.y)&&(I=!0);let xt=Gx(oe,Be.x,Be.y,k.pointerId);xt||$x(oe,Be.x,Be.y,k.pointerId);try{k.currentTarget.setPointerCapture(k.pointerId)}catch{}if(xt||I){pe.current.set(k.pointerId,"other"),xt&&k.preventDefault();return}let tt=e.current,yt=i.current,ce=yt?yt.getBoundingClientRect():(tt??k.currentTarget).getBoundingClientRect(),ht=Ss?{relX:(k.clientX-ce.left)/Math.max(1,ce.width),relY:(k.clientY-ce.top)/Math.max(1,ce.height)}:yt?Ip(k.clientX,k.clientY,ce):{relX:(k.clientX-ce.left)/Math.max(1,ce.width),relY:(k.clientY-ce.top)/Math.max(1,ce.height)},Ge=ht.relX;if(ht.relY<.35){let w=Ge<.5?-1:1;pe.current.set(k.pointerId,"other"),Iu=w,oe.nudgeQueued=!0,Dn.flashSide=w,Dn.flashAt=performance.now(),Cp()}else{let w=Ge<.5?"L":"R";pe.current.set(k.pointerId,w),we(),Dn.flips+=1,Fa(oe)&&(oe.launchQueued=!0)}k.preventDefault()},Se=k=>{let oe=r.current;if(!oe||!oe.holeDrag&&!oe.holePress&&!oe.gremlinPress)return;let Ee=re(k),Be=!!oe.holeDrag;Hx(oe,Ee.x,Ee.y,k.pointerId),Be?oe.gremlinPress=null:jx(oe,Ee.x,Ee.y,k.pointerId),oe.holeDrag&&k.preventDefault()},De=k=>{let oe=r.current;if(qe(k.pointerId),!!oe){gp(oe,k.pointerId),yp(oe,k.pointerId);try{k.currentTarget.releasePointerCapture(k.pointerId)}catch{}}},ze=k=>{qe(k.pointerId);let oe=r.current;oe&&(gp(oe,k.pointerId,!0),yp(oe,k.pointerId))},Te=k=>oe=>{let Ee=r.current;Ee&&(Ee.ptr[k]=oe,oe&&Fa(Ee)&&(Ee.launchQueued=!0))},Ve=()=>{let k=r.current;k&&Fa(k)&&(k.launchQueued=!0)},Pt=()=>{let k=r.current;k&&mS(k)},Ye=()=>{let k=r.current;k&&(k.releaseQueued=!0)},lt=()=>{let k=r.current;Da(),Cp(),k&&(k.nudgeQueued=!0)},ct=()=>{Da();let k=!Xe.enabled;Yb(k),f(k),k&&ot("scoop")},[te,me]=_n(!1),de=ti(null),Ie=()=>{if(p.phase==="playing"&&!te){me(!0),de.current&&window.clearTimeout(de.current),de.current=window.setTimeout(()=>me(!1),3e3);return}de.current&&window.clearTimeout(de.current),me(!1),Pt()},be=()=>{let k=r.current;k&&(k.autoLaunch=!k.autoLaunch,k.autoT=0,_(oe=>({...oe,auto:k.autoLaunch})))},et=p.phase==="over"?"Time's up! Final score "+p.score.toLocaleString()+", best "+p.best.toLocaleString()+". Press Play Again or New Game.":p.phase==="ready"?"Ball waiting in the lane":p.inPlay+p.stuck+" balls on the playfield";return(0,Q.jsx)(jf,{heading:"Clockwork Pinball Simulator",caption:"Playfield drawn to the real 20\xBC\u2033 \xD7 45\u2033 proportions, with 13 flush interlocking gears.",children:(0,Q.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"flex-start"},children:[(0,Q.jsxs)("div",{className:"cw-play-col",style:{flex:"1 1 480px",maxWidth:640,minWidth:0,display:"flex",flexDirection:"column",gap:8},children:[(0,Q.jsx)(QS,{score:p.score,timeLeft:p.timeLeft,speed:p.speed,floor:T,stuck:p.stuck,callout:p.call??"",midnight:!!p.midnight,multiball:!!p.multiball,tilted:!!p.tilted,phase:p.phase,started:p.started,soundOn:d,confirmReset:te,drawer:P,onStart:Ve,onNew:Ie,onSound:ct,onFloors:()=>F(k=>k==="floors"?null:"floors"),onScores:()=>F(k=>k==="scores"?null:"scores")}),(0,Q.jsx)("div",{className:"cw-hud-row",style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:6},children:[{label:"Score",value:p.score.toLocaleString()},{label:"Time",value:Op(p.timeLeft)},{label:"Speed",value:p.speed.toFixed(2)+"x"},{label:"Stuck",value:String(p.stuck)}].map(k=>(0,Q.jsxs)("div",{style:{border:"1px solid "+t.border.default,borderRadius:8,padding:"4px 6px",textAlign:"center",minWidth:0},children:[(0,Q.jsx)("div",{style:{color:t.text.secondary,fontSize:11,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:k.label}),(0,Q.jsx)("div",{style:{color:t.text.primary,fontSize:18,fontVariantNumeric:"tabular-nums"},children:k.label==="Score"?(0,Q.jsx)(JS,{text:k.value}):k.value})]},k.label))}),(0,Q.jsxs)("div",{className:"cw-board-row",style:{position:"relative",display:"flex",flexDirection:"row",alignItems:"flex-start",justifyContent:"space-between",gap:12,minHeight:0,minWidth:0,width:"100%",touchAction:"none"},onPointerDown:$,onPointerMove:Se,onPointerUp:De,onPointerCancel:ze,onLostPointerCapture:ze,onContextMenu:k=>k.preventDefault(),children:[(0,Q.jsxs)("div",{className:"cw-left-col",style:{flex:"0 0 auto",display:"flex",flexDirection:"column",alignSelf:"flex-start",minWidth:0},children:[(0,Q.jsx)(Ap,{scores:g,highlight:M}),(0,Q.jsx)(Pp,{floor:T,unlocked:H,onPick:G})]}),(0,Q.jsx)("div",{"aria-hidden":"true",className:"cw-cab-front",style:{pointerEvents:"none",position:"absolute",left:"50%",marginLeft:-189,width:378,top:640,bottom:0,zIndex:0,background:"linear-gradient(180deg, #1a1b20 0%, #101115 30%, #08090b 100%)",borderLeft:"3px solid #23252b",borderRight:"3px solid #23252b",boxShadow:"inset 0 10px 18px rgba(0,0,0,0.8)",display:"flex",justifyContent:"center",alignItems:"flex-start",paddingTop:12,boxSizing:"border-box"},children:(0,Q.jsxs)("span",{style:{width:64,height:44,borderRadius:4,border:"2px solid #3a3d45",background:"linear-gradient(180deg, #2a2c33, #141519)",boxShadow:"inset 0 0 0 1px #07080a, 0 2px 4px rgba(0,0,0,0.7)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5},children:[(0,Q.jsx)("span",{className:"arc-slot",style:{width:22,height:4,borderRadius:2,background:"#050506",boxShadow:"inset 0 1px 1px #000, 0 1px 0 rgba(255,255,255,0.15)"}}),(0,Q.jsx)("span",{style:{width:12,height:12,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%, #d8dde2, #6d737a 60%, #23262a)"}})]})}),(0,Q.jsx)("div",{ref:i,className:"cw-cab3d",style:{position:"relative",flex:"0 1 auto",minWidth:0,minHeight:0,alignSelf:"flex-start",display:"flex",justifyContent:"center"},children:(0,Q.jsxs)("div",{className:"cw-cab3d-tilt",style:{position:"relative",display:"flex",alignSelf:"flex-start"},children:[(0,Q.jsx)("canvas",{ref:e,style:{display:"block",margin:"0 auto",height:"min(720px, max(230px, 64vw))",width:"auto",maxWidth:"100%",aspectRatio:Ce+" / "+ke,borderRadius:10,touchAction:"none"}}),(0,Q.jsx)("canvas",{ref:n,"aria-hidden":"true",style:{position:"absolute",left:0,top:0,pointerEvents:"none",opacity:0}})]})})]}),!p.started&&p.phase!=="over"?(0,Q.jsx)("div",{className:"cw-start-row",style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none"},children:(0,Q.jsx)(pu,{label:"Start Game",onTap:Ve,primary:!0})}):null,(0,Q.jsxs)("div",{className:"cw-util-row",style:{marginTop:14,paddingTop:10,borderTop:"1px solid "+t.border.default,display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:8},children:[(0,Q.jsx)(pu,{label:d?"Sound: ON":"Sound: OFF",onTap:ct}),(0,Q.jsx)(pu,{label:p.phase==="over"?"Play Again":te?"Tap Again to Reset":"New Game",onTap:Ie,primary:p.phase==="over"||te})]})]}),P!==null||x!==null?(0,Q.jsx)("div",{className:"cw-drawer-backdrop cw-drawer-backdrop",onPointerDown:k=>{k.target===k.currentTarget&&x===null&&F(null)},style:{position:"fixed",inset:0,zIndex:80,background:"rgba(2,3,6,0.72)",display:"flex",alignItems:"center",justifyContent:"center",padding:14,boxSizing:"border-box"},children:(0,Q.jsxs)("div",{className:"cw-drawer",role:"dialog","aria-label":P==="floors"?"Floors":"High Scores",style:{width:"min(340px, 100%)",maxHeight:"92dvh",overflowY:"auto",boxSizing:"border-box",padding:"10px 12px 12px",borderRadius:12,border:"3px solid #b8863b",background:"linear-gradient(160deg, #2a1a0e 0%, #170d06 60%, #0c0704 100%)",color:"#f3e2b8",boxShadow:"inset 0 0 0 1px #e2b96a, 0 18px 40px rgba(0,0,0,0.8), 0 0 30px rgba(255,150,40,0.12)",fontFamily:Is},children:[(0,Q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[(0,Q.jsx)("span",{style:{fontWeight:800,letterSpacing:1.5,color:"#f6d27a",fontSize:15},children:P==="floors"&&x===null?"CLOCKTOWER FLOORS":"HIGH SCORES"}),x===null?(0,Q.jsx)("button",{type:"button",className:"cw-drawer-close",onClick:()=>F(null),style:{minHeight:30,padding:"0 12px",borderRadius:6,border:"1px solid #c9a05a",background:"linear-gradient(180deg, #4a4e57, #1a1c21)",color:"#ffe2a0",fontWeight:800,cursor:"pointer"},children:"Close"}):null]}),x!==null?(0,Q.jsx)("div",{style:{marginBottom:8},children:(0,Q.jsx)(ZS,{score:x,value:S,onChange:A,onSave:()=>{q()},onSkip:()=>E(null)})}):null,P==="floors"&&x===null?(0,Q.jsx)(Pp,{floor:T,unlocked:H,onPick:k=>{G(k),F(null)}}):(0,Q.jsx)(Ap,{scores:g,highlight:M})]})}):null,(0,Q.jsxs)("div",{className:"cw-side-panel",style:{flex:"1 1 280px",display:"flex",flexDirection:"column",gap:14,minWidth:0},children:[(0,Q.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:10},children:[{label:"Score",value:p.score.toLocaleString()},{label:"Best",value:p.best.toLocaleString()}].map(k=>(0,Q.jsxs)("div",{style:{border:"1px solid "+t.border.default,borderRadius:10,padding:"10px 12px"},children:[(0,Q.jsx)("div",{style:{color:t.text.secondary,fontSize:12},children:k.label}),(0,Q.jsx)("div",{style:{color:t.text.primary,fontSize:24,fontVariantNumeric:"tabular-nums"},children:k.value})]},k.label))}),(0,Q.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:8},children:[{label:"In Launcher",value:p.reserve},{label:"In Play",value:p.inPlay},{label:"Stuck on Magnets",value:p.stuck},{label:"Drained",value:p.drained}].map(k=>(0,Q.jsxs)("div",{style:{border:"1px solid "+t.border.default,borderRadius:10,padding:"8px 10px"},children:[(0,Q.jsx)("div",{style:{color:t.text.secondary,fontSize:12},children:k.label}),(0,Q.jsx)("div",{style:{color:t.text.primary,fontSize:22,fontVariantNumeric:"tabular-nums"},children:k.value})]},k.label))}),(0,Q.jsxs)("div",{style:{color:t.text.secondary,fontSize:12},children:[xc," balls total for a 5:00 round (12 magnetic traps, so at least 1 ball is always live). Drained balls roll straight back into the auto-launcher. Each bumper hit speeds the gears up 2%, up to 2.2x (balls stay steady)."]}),(0,Q.jsx)(WS,{label:"JGY-370 worm gearmotor",value:s,min:0,max:25,unit:" RPM",onChange:a}),(0,Q.jsxs)("div",{style:{display:"flex",gap:18,flexWrap:"wrap"},children:[(0,Q.jsx)(au,{label:"Reverse motor",value:o,onChange:l}),(0,Q.jsx)(au,{label:"Magnet pockets",value:h,onChange:u})]}),(0,Q.jsx)($f,{rows:[{title:"Status",detail:et},{title:"Drive gear",detail:(o?"\u2212":"")+s+" RPM, meshing neighbors turn the opposite way at their tooth ratio"},{title:"Magnet catches",detail:p.captures+" this session. A caught ball stays stuck and rides the turning rim until another ball knocks it loose"},{title:"Magnet knock-offs",detail:p.knockoffs+" this session. Launch more balls to knock stuck balls free"},{title:"Scoring",detail:"Pop bumper 100 \xB7 slingshot 50 \xB7 magnet catch 50 \xB7 magnet knock-off 250 \xB7 ghost scoop 50 \xB7 Ghost Multiball 1000 \xB7 Midnight Mode 1500 (all hits score 2x during Midnight Mode)"},{title:"Midnight Mode",detail:"Trap 8 or more balls on magnets at once, or trigger your 2nd Ghost Multiball, to start 30 seconds of haunted clocktower: moonlit brass gears, 2x scoring, and a swinging pendulum that smacks live balls (+150) and knocks trapped ones loose (+200). Ghost Multiball during Midnight brings twin ghosts"},{title:"Nudge & Tilt",detail:"Tap Nudge (or shake your phone, or press N / \u2191 / W / Shift) to jolt the table. Two quick nudges flash DANGER; three trigger a 4-second TILT that locks the flippers, then play resumes"},{title:"Sound",detail:"Synthesized arcade sounds (no downloads) start after your first tap. Use Sound: ON / OFF to mute"},{title:"Ghost Multiball",detail:"Every 10 center bumper hits completes a rotation of ten. The 1st rotation releases the magnets; the 2nd (center ring turns ghostly cyan) sends a ghost to scoop up every ball, carry them to the launcher, and rapid-fire them back onto the playfield"},{title:"Controls",detail:"On a phone, touch the lower-left / lower-right of the playfield for the flippers and tap the upper-left / upper-right corners to nudge. Tap Start Game (or either flipper) to begin; the auto-launcher then fires the balls every 2 seconds on its own. On a keyboard, \u2190 / A is the left flipper, \u2192 / D is the right flipper, and Space / Enter starts the game. N / \u2191 / W / Shift nudges the table"}]})]})]})})}function tM(){let[t,e]=_n("pinball");return(0,Q.jsx)(Kf,{title:"Glenn's Holiday Invention Lab",summary:"A playable physics sandbox for your Clockwork Pinball Machine, plus three wild-to-grounded holiday workshop mashups.",width:"wide",children:(0,Q.jsx)(eM,{})})}export{tM as default};
/*! Bundled license information:

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
