var _m=Object.create;var Fu=Object.defineProperty;var vm=Object.getOwnPropertyDescriptor;var xm=Object.getOwnPropertyNames;var bm=Object.getPrototypeOf,Sm=Object.prototype.hasOwnProperty;var Uu=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Mm=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of xm(e))!Sm.call(t,r)&&r!==n&&Fu(t,r,{get:()=>e[r],enumerable:!(i=vm(e,r))||i.enumerable});return t};var Ou=(t,e,n)=>(n=t!=null?_m(bm(t)):{},Mm(e||!t||!t.__esModule?Fu(n,"default",{value:t,enumerable:!0}):n,t));var ep=Uu(lc=>{"use strict";var Dx=Symbol.for("react.transitional.element"),Nx=Symbol.for("react.fragment");function Qf(t,e,n){var i=null;if(n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),"key"in e){n={};for(var r in e)r!=="key"&&(n[r]=e[r])}else n=e;return e=n.ref,{$$typeof:Dx,type:t,key:i,ref:e!==void 0?e:null,props:n}}lc.Fragment=Nx;lc.jsx=Qf;lc.jsxs=Qf});var lu=Uu((OE,tp)=>{"use strict";tp.exports=ep()});var Sd=0,gh=1,Md=2;var va=1,dl=2,ps=3,Qi=0,wn=1,Un=2,vr=0,ms=1,xr=2,yh=3,_h=4,Td=5;var br=100,Ed=101,wd=102,Ad=103,Rd=104,Cd=200,Pd=201,Id=202,Ld=203,vh=204,xh=205,Dd=206,Nd=207,Fd=208,Ud=209,Od=210,kd=211,Bd=212,Gd=213,Hd=214,Co=0,Po=1,Io=2,Qr=3,Lo=4,Do=5,No=6,Fo=7,bh=0,zd=1,Vd=2,mi=0,Sh=1,Mh=2,Th=3,xa=4,Eh=5,wh=6,Ah=7;var Rh=300,Di=301,er=302,Sr=303,ba=304,Uo=1e3,ci=1001,Oo=1002,Xt=1003,fl=1004;var Ch=1005;var Tn=1006,Wd=1007;var Mr=1008;var Cn=1009,Ph=1010,Ih=1011,gs=1012,pl=1013,ti=1014,Vn=1015,ni=1016,ml=1017,gl=1018,Tr=1020,Lh=35902,Dh=35899,Nh=1021,Fh=1022,ii=1023,hi=1026,gi=1027,Uh=1028,yl=1029,tr=1030,_l=1031;var vl=1033,Sa=33776,Ma=33777,Ta=33778,Ea=33779,xl=35840,bl=35841,Sl=35842,Ml=35843,Tl=36196,El=37492,wl=37496,Al=37488,Rl=37489,wa=37490,Cl=37491,Pl=37808,Il=37809,Ll=37810,Dl=37811,Nl=37812,Fl=37813,Ul=37814,Ol=37815,kl=37816,Bl=37817,Gl=37818,Hl=37819,zl=37820,Vl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,Aa=36285,Jl=36286;var Vs=2300,ko=2301,wo=2302,ih=2303,rh=2400,sh=2401,ah=2402;var Xd=3200;var Kl=0,qd=1,Ni="",an="srgb",Ws="srgb-linear",Xs="linear",Pt="srgb";var Ao=7680;var Yd=519,Zd=512,Jd=513,Kd=514,Oh=515,$d=516,jd=517,kh=518,Bh=519,Gh=35044;var Hh="300 es",Hn=2e3,es=2001;function Tm(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Em.Float16Array=Float16Array);function wm(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ts(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Qd(){let t=ts("canvas");return t.style.display="block",t}var ku={},ns=null;function qs(...t){let e="THREE."+t.shift();ns?ns("log",e,...t):console.log(e,...t)}function ef(t){let e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){let n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function nt(...t){t=ef(t);let e="THREE."+t.shift();if(ns)ns("warn",e,...t);else{let n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function et(...t){t=ef(t);let e="THREE."+t.shift();if(ns)ns("error",e,...t);else{let n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function zn(...t){let e=t.join(" ");e in ku||(ku[e]=!0,nt(...t))}function tf(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}var nf={[Co]:Co,[Io]:No,[Lo]:Lo,[Qr]:Do,[Po]:Po,[No]:Io,[Fo]:Fo,[Do]:Qr},ui=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let n=this._listeners;if(n===void 0)return;let i=n[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cc=Math.PI/180,Bo=180/Math.PI;function nr(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[t&255]+dn[t>>8&255]+dn[t>>16&255]+dn[t>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[n&63|128]+dn[n>>8&255]+"-"+dn[n>>16&255]+dn[n>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function ft(t,e,n){return Math.max(e,Math.min(n,t))}function Am(t,e){return(t%e+e)%e}function Pc(t,e,n){return(1-n)*t+n*e}function $l(t){return Math.pow(2,Math.floor(Math.log2(t)))}function jl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=jl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function sf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=jl(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}var ce=class{static{this.prototype.isVector2=!0}constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],p=s[a+2],_=s[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=u}static multiplyQuaternionsFlat(e,n,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],p=s[a+3];return e[n]=o*p+h*u+l*f-c*d,e[n+1]=l*p+h*d+c*u-o*f,e[n+2]=c*p+h*f+o*d-l*u,e[n+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],u=n[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Bu.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ic.copy(this).projectOnVector(e),this.sub(Ic)}reflect(e){return this.sub(Ic.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ic=new F,Bu=new di,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],_=r[0],g=r[3],m=r[6],x=r[1],E=r[4],S=r[7],A=r[2],M=r[5],y=r[8];return s[0]=a*_+o*x+l*A,s[3]=a*g+o*E+l*M,s[6]=a*m+o*S+l*y,s[1]=c*_+h*x+u*A,s[4]=c*g+h*E+u*M,s[7]=c*m+h*S+u*y,s[2]=d*_+f*x+p*A,s[5]=d*g+f*E+p*M,s[8]=d*m+f*S+p*y,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,p=n*u+i*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(r*c-h*i)*_,e[2]=(o*i-r*a)*_,e[3]=d*_,e[4]=(h*n-r*l)*_,e[5]=(r*s-o*n)*_,e[6]=f*_,e[7]=(i*l-c*n)*_,e[8]=(a*n-i*s)*_,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,n)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,n){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lc=new lt,Gu=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rm(){let t={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pt&&(r.r=Ri(r.r),r.g=Ri(r.g),r.b=Ri(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(r.r=jr(r.r),r.g=jr(r.g),r.b=jr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ni?Xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Ws]:{primaries:e,whitePoint:i,transfer:Xs,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Gu,fromXYZ:Hu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),t}var bt=Rm();function Ri(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function jr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Nr,Go=class{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=ts("canvas")),Nr.width=e.width,Nr.height=e.height;let r=Nr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=ts("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ri(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ri(n[i]/255)*255):n[i]=Ri(n[i]);return{data:n,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cm=0,is=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=nr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Dc(r[a].image)):s.push(Dc(r[a]))}else s=Dc(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Dc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Go.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var Pm=0,Nc=new F,gn=class t extends ui{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=ci,r=ci,s=Tn,a=Mr,o=ii,l=Cn,c=t.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=nr(),this.name="",this.source=new is(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nc).x}get height(){return this.source.getSize(Nc).y}get depth(){return this.source.getSize(Nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let n in e){let i=e[n];if(i===void 0){nt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){nt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Uo:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Uo:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Rh;gn.DEFAULT_ANISOTROPY=1;var Bt=class{static{this.prototype.isVector4=!0}constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let n=ft(e.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(c+1)/2,S=(f+1)/2,A=(m+1)/2,M=(h+d)/4,y=(u+_)/4,T=(p+g)/4;return E>S&&E>A?E<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(E),r=M/i,s=y/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=M/r,s=T/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=y/s,r=T/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ft(this.x,e.x,n.x),this.y=ft(this.y,e.y,n.y),this.z=ft(this.z,e.z,n.z),this.w=ft(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ft(this.x,e,n),this.y=ft(this.y,e,n),this.z=ft(this.z,e,n),this.w=ft(this.w,e,n),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends ui{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Bt(0,0,e,n),this.scissorTest=!1,this.viewport=new Bt(0,0,e,n),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new gn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let n={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=n,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let r=Object.assign({},e.textures[n].image);this.textures[n].source=new is(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ho{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Ys=class extends gn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zo=class extends gn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nt=class t{static{this.prototype.isMatrix4=!0}constructor(e,n,i,r,s,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,u,d,f,p,_,g)}set(e,n,i,r,s,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=e,m[4]=n,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let n=this.elements,i=e.elements,r=1/Fr.setFromMatrixColumn(e,0).length(),s=1/Fr.setFromMatrixColumn(e,1).length(),a=1/Fr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;n[0]=l*h,n[4]=-l*u,n[8]=c,n[1]=f+p*c,n[5]=d-_*c,n[9]=-o*l,n[2]=_-d*c,n[6]=p+f*c,n[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;n[0]=d+_*o,n[4]=p*o-f,n[8]=a*c,n[1]=a*u,n[5]=a*h,n[9]=-o,n[2]=f*o-p,n[6]=_+d*o,n[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;n[0]=d-_*o,n[4]=-a*u,n[8]=p+f*o,n[1]=f+p*o,n[5]=a*h,n[9]=_-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;n[0]=l*h,n[4]=p*c-f,n[8]=d*c+_,n[1]=l*u,n[5]=_*c+d,n[9]=f*c-p,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;n[0]=l*h,n[4]=_-d*u,n[8]=p*u+f,n[1]=u,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*u+p,n[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;n[0]=l*h,n[4]=-u,n[8]=c*h,n[1]=d*u+_,n[5]=a*h,n[9]=f*u-p,n[2]=p*u-f,n[6]=o*h,n[10]=_*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Im,e,Lm)}lookAt(e,n,i){let r=this.elements;return Pn.subVectors(e,n),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),Bi.crossVectors(i,Pn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),Bi.crossVectors(i,Pn)),Bi.normalize(),Ja.crossVectors(Pn,Bi),r[0]=Bi.x,r[4]=Ja.x,r[8]=Pn.x,r[1]=Bi.y,r[5]=Ja.y,r[9]=Pn.y,r[2]=Bi.z,r[6]=Ja.z,r[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],_=i[6],g=i[10],m=i[14],x=i[3],E=i[7],S=i[11],A=i[15],M=r[0],y=r[4],T=r[8],N=r[12],R=r[1],L=r[5],G=r[9],D=r[13],B=r[2],W=r[6],J=r[10],z=r[14],ie=r[3],q=r[7],re=r[11],pe=r[15];return s[0]=a*M+o*R+l*B+c*ie,s[4]=a*y+o*L+l*W+c*q,s[8]=a*T+o*G+l*J+c*re,s[12]=a*N+o*D+l*z+c*pe,s[1]=h*M+u*R+d*B+f*ie,s[5]=h*y+u*L+d*W+f*q,s[9]=h*T+u*G+d*J+f*re,s[13]=h*N+u*D+d*z+f*pe,s[2]=p*M+_*R+g*B+m*ie,s[6]=p*y+_*L+g*W+m*q,s[10]=p*T+_*G+g*J+m*re,s[14]=p*N+_*D+g*z+m*pe,s[3]=x*M+E*R+S*B+A*ie,s[7]=x*y+E*L+S*W+A*q,s[11]=x*T+E*G+S*J+A*re,s[15]=x*N+E*D+S*z+A*pe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],g=e[11],m=e[15],x=l*f-c*d,E=o*f-c*u,S=o*d-l*u,A=a*f-c*h,M=a*d-l*h,y=a*u-o*h;return n*(_*x-g*E+m*S)-i*(p*x-g*A+m*M)+r*(p*E-_*A+m*y)-s*(p*S-_*M+g*y)}determinantAffine(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],g=e[14],m=e[15],x=n*o-i*a,E=n*l-r*a,S=n*c-s*a,A=i*l-r*o,M=i*c-s*o,y=r*c-s*l,T=h*_-u*p,N=h*g-d*p,R=h*m-f*p,L=u*g-d*_,G=u*m-f*_,D=d*m-f*g,B=x*D-E*G+S*L+A*R-M*N+y*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/B;return e[0]=(o*D-l*G+c*L)*W,e[1]=(r*G-i*D-s*L)*W,e[2]=(_*y-g*M+m*A)*W,e[3]=(d*M-u*y-f*A)*W,e[4]=(l*R-a*D-c*N)*W,e[5]=(n*D-r*R+s*N)*W,e[6]=(g*S-p*y-m*E)*W,e[7]=(h*y-d*S+f*E)*W,e[8]=(a*G-o*R+c*T)*W,e[9]=(i*R-n*G-s*T)*W,e[10]=(p*M-_*S+m*x)*W,e[11]=(u*S-h*M-f*x)*W,e[12]=(o*N-a*L-l*T)*W,e[13]=(n*L-i*N+r*T)*W,e[14]=(_*E-p*A-g*x)*W,e[15]=(h*A-u*E+d*x)*W,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,p=s*u,_=a*h,g=a*u,m=o*u,x=l*c,E=l*h,S=l*u,A=i.x,M=i.y,y=i.z;return r[0]=(1-(_+m))*A,r[1]=(f+S)*A,r[2]=(p-E)*A,r[3]=0,r[4]=(f-S)*M,r[5]=(1-(d+m))*M,r[6]=(g+x)*M,r[7]=0,r[8]=(p+E)*y,r[9]=(g-x)*y,r[10]=(1-(d+_))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Fr.set(r[0],r[1],r[2]).length(),o=Fr.set(r[4],r[5],r[6]).length(),l=Fr.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,n.setFromRotationMatrix(Zn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Hn,l=!1){let c=this.elements,h=2*s/(n-e),u=2*s/(i-r),d=(n+e)/(n-e),f=(i+r)/(i-r),p,_;if(l)p=s/(a-s),_=a*s/(a-s);else if(o===Hn)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===es)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Hn,l=!1){let c=this.elements,h=2/(n-e),u=2/(i-r),d=-(n+e)/(n-e),f=-(i+r)/(i-r),p,_;if(l)p=1/(a-s),_=a/(a-s);else if(o===Hn)p=-2/(a-s),_=-(a+s)/(a-s);else if(o===es)p=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Fr=new F,Zn=new Nt,Im=new F(0,0,0),Lm=new F(1,1,1),Bi=new F,Ja=new F,Pn=new F,zu=new Nt,Vu=new di,Ci=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dm=0,Wu=new F,Ur=new di,Mi=new Nt,Ka=new F,Ds=new F,Nm=new F,Fm=new di,Xu=new F(1,0,0),qu=new F(0,1,0),Yu=new F(0,0,1),Zu={type:"added"},Um={type:"removed"},Or={type:"childadded",child:null},Fc={type:"childremoved",child:null},Uc=!0,Oc=!0,En=class t extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new F,n=new Ci,i=new di,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new lt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Uc,this.matrixWorldAutoUpdate=Oc,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ur.setFromAxisAngle(e,n),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,n){return Ur.setFromAxisAngle(e,n),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(Xu,e)}rotateY(e){return this.rotateOnAxis(qu,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,n){return Wu.copy(e).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Xu,e)}translateY(e){return this.translateOnAxis(qu,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ka.copy(e):Ka.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Ds,Ka,this.up):Mi.lookAt(Ka,Ds,this.up),this.quaternion.setFromRotationMatrix(Mi),r&&(Mi.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zu),Or.child=e,this.dispatchEvent(Or),Or.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Um),Fc.child=e,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zu),Or.child=e,this.dispatchEvent(Or),Or.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Oc=e}};En.DEFAULT_UP=new F(0,1,0);var mn=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},Om={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=n.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Om)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function kc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var ot=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=bt.workingColorSpace){return this.r=e,this.g=n,this.b=i,bt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=bt.workingColorSpace){if(e=Am(e,1),n=ft(n,0,1),i=ft(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=kc(a,s,e+1/3),this.g=kc(a,s,e),this.b=kc(a,s,e-1/3)}return bt.colorSpaceToWorking(this,r),this}setStyle(e,n=an){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=an){let i=af[e.toLowerCase()];return i!==void 0?this.setHex(i,n):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=jr(e.r),this.g=jr(e.g),this.b=jr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return bt.workingToColorSpace(fn.copy(this),e),Math.round(ft(fn.r*255,0,255))*65536+Math.round(ft(fn.g*255,0,255))*256+Math.round(ft(fn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=bt.workingColorSpace){bt.workingToColorSpace(fn.copy(this),n);let i=fn.r,r=fn.g,s=fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=bt.workingColorSpace){return bt.workingToColorSpace(fn.copy(this),n),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=an){bt.workingToColorSpace(fn.copy(this),e);let n=fn.r,i=fn.g,r=fn.b;return e!==an?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+n,Jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Jn),e.getHSL(cr),Jn.s===0&&(Jn.h=cr.h),cr.s===0&&(cr.h=Jn.h);let i=Pc(Jn.h,cr.h,n),r=Pc(Jn.s,cr.s,n),s=Pc(Jn.l,cr.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new ot;ot.NAMES=af;var Zs=class t{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(e),this.density=n}clone(){return new t(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},Kn=new F,Ti=new F,Bc=new F,Ei=new F,kr=new F,Br=new F,Ju=new F,Gc=new F,Hc=new F,zc=new F,Vc=new Bt,Wc=new Bt,Xc=new Bt,as=class t{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Kn.subVectors(e,n),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Kn.subVectors(r,n),Ti.subVectors(i,n),Bc.subVectors(e,n);let a=Kn.dot(Kn),o=Kn.dot(Ti),l=Kn.dot(Bc),c=Ti.dot(Ti),h=Ti.dot(Bc),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return s.set(1-f-p,p,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(e,n),Wc.fromBufferAttribute(e,i),Xc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vc,s.x),a.addScaledVector(Wc,s.y),a.addScaledVector(Xc,s.z),a}static isFrontFacing(e,n,i,r){return Kn.subVectors(i,n),Ti.subVectors(e,n),Kn.cross(Ti).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Kn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,a,o;kr.subVectors(r,i),Br.subVectors(s,i),Gc.subVectors(e,i);let l=kr.dot(Gc),c=Br.dot(Gc);if(l<=0&&c<=0)return n.copy(i);Hc.subVectors(e,r);let h=kr.dot(Hc),u=Br.dot(Hc);if(h>=0&&u<=h)return n.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(kr,a);zc.subVectors(e,s);let f=kr.dot(zc),p=Br.dot(zc);if(p>=0&&f<=p)return n.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),n.copy(i).addScaledVector(Br,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ju.subVectors(s,r),o=(u-h)/(u-h+(f-p)),n.copy(r).addScaledVector(Ju,o);let m=1/(g+_+d);return a=_*m,o=d*m,n.copy(i).addScaledVector(kr,a).addScaledVector(Br,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vi=class{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint($n.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint($n.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=$n.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(s,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$a.copy(i.boundingBox)),$a.applyMatrix4(e.matrixWorld),this.union($a)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ns),ja.subVectors(this.max,Ns),Gr.subVectors(e.a,Ns),Hr.subVectors(e.b,Ns),zr.subVectors(e.c,Ns),!qc(km,Gr,Hr,zr,ja)))return!1;Gi.subVectors(Hr,Gr),Hi.subVectors(zr,Hr),hr.subVectors(Gr,zr);let n=[0,-Gi.z,Gi.y,0,-Hi.z,Hi.y,0,-hr.z,hr.y,Gi.z,0,-Gi.x,Hi.z,0,-Hi.x,hr.z,0,-hr.x,-Gi.y,Gi.x,0,-Hi.y,Hi.x,0,-hr.y,hr.x,0];return qc(n,Gr,Hr,zr,ja)?(Qa.crossVectors(Gi,Hi),n=[Qa.x,Qa.y,Qa.z],qc(n,Gr,Hr,zr,ja)):!1}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,$a=new Vi,Gr=new F,Hr=new F,zr=new F,Gi=new F,Hi=new F,hr=new F,Ns=new F,ja=new F,Qa=new F,ur=new F,km=[1,0,0,0,1,0,0,0,1];function qc(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ur.fromArray(t,s);let o=r.x*Math.abs(ur.x)+r.y*Math.abs(ur.y)+r.z*Math.abs(ur.z),l=e.dot(ur),c=n.dot(ur),h=i.dot(ur);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new F,eo=new ce,Bm=0,jn=class extends ui{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Gh,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=e!==void 0?jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)eo.fromBufferAttribute(this,n),eo.applyMatrix3(e),this.setXY(n,eo.x,eo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix3(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyMatrix4(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.applyNormalMatrix(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Kt.fromBufferAttribute(this,n),Kt.transformDirection(e),this.setXYZ(n,Kt.x,Kt.y,Kt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):rf(e,this.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):sf(e,this.array)}};var Ks=class extends jn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var $s=class extends jn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var kt=class extends jn{constructor(e,n,i){super(new Float32Array(e),n,i)}},Gm=new Vi,Fs=new F,Yc=new F,os=class{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):Gm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fs.subVectors(e,this.center);let n=Fs.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Fs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fs.copy(e.center).add(Yc)),this.expandByPoint(Fs.copy(e.center).sub(Yc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hm=0,Gn=new Nt,Zc=new En,Vr=new F,In=new Vi,Us=new Vi,oi=new F,to=new F,no=new F,Rn=class t extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Tm(e)?$s:Ks)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,n,i){return Gn.makeTranslation(e,n,i),this.applyMatrix4(Gn),this}scale(e,n,i){return Gn.makeScale(e,n,i),this.applyMatrix4(Gn),this}lookAt(e){return Zc.lookAt(e),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kt(i,3))}else{let i=Math.min(e.length,n.count);for(let r=0;r<i;r++){let s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];In.setFromBufferAttribute(s),this.morphTargetsRelative?(to.addVectors(this.boundingBox.min,In.min),no.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(to),this.boundingBox.expandByPoint(no)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(In.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){let o=n[s];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(to.addVectors(In.min,Us.min),no.addVectors(In.max,Us.max),In.expandByPoint(to),In.expandByPoint(no)):(In.expandByPoint(Us.min),In.expandByPoint(Us.max))}In.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)oi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(oi));if(n)for(let s=0,a=n.length;s<a;s++){let o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)oi.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),oi.add(Vr)),r=Math.max(r,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,r=n.normal,s=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new F,l[N]=new F;let h=new F,u=new F,d=new F,f=new ce,p=new ce,_=new ce,g=new F,m=new F;function x(N,R,L){c[N]=c[R]=c[L]=1,h.fromBufferAttribute(i,N),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),f.fromBufferAttribute(s,N),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,L),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let G=1/(p.x*_.y-_.x*p.y);isFinite(G)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(G),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(G),o[N].add(g),o[R].add(g),o[L].add(g),l[N].add(m),l[R].add(m),l[L].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let N=0,R=E.length;N<R;++N){let L=E[N],G=L.start,D=L.count;for(let B=G,W=Math.min(e.count,G+D);B<W;B+=3)x(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new F,A=new F,M=new F,y=new F;function T(N){M.fromBufferAttribute(r,N),y.copy(M);let R=o[N];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(y.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(y,S).normalize()),A.crossVectors(y,R);let G=A.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,G)}for(let N=0,R=i.count;N<R;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,p),s.fromBufferAttribute(n,_),a.fromBufferAttribute(n,g),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=n.count;d<f;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)oi.fromBufferAttribute(e,n),oi.normalize(),e.setXYZ(n,oi.x,oi.y,oi.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new jn(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);n.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vo=class{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Gh,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=Ku(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let n=Ku(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ku(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=nr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}var Mn=new F,js=class t{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyMatrix4(e),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.applyNormalMatrix(e),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Mn.fromBufferAttribute(this,n),Mn.transformDirection(e),this.setXYZ(n,Mn.x,Mn.y,Mn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){qs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new jn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new t(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let n=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):rf(e,this.data.array)}_normalize(e){let n=this._normalizationScale;return n!==void 0?Math.round(e*n):sf(e,this.data.array)}},Jc=new F,zm=new F,Vm=new lt,Ln=class{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Jc.subVectors(i,n).cross(zm.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){let r=e.delta(Jc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Vm.getNormalMatrix(e),r=this.coplanarPoint(Jc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wm=0,Pi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=ms,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vh,this.blendDst=xh,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){nt(`Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){nt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(n){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ln().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wi=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wr,Os=new F,Xr=new F,qr=new F,Yr=new ce,ks=new ce,of=new Nt,io=new F,Bs=new F,ro=new F,$u=new ce,Kc=new ce,ju=new ce,mr=class extends En{constructor(e=new Wi){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new Rn;let n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vo(n,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new js(i,3,0,!1)),Wr.setAttribute("uv",new js(i,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let a=this.center;so(io.set(-.5,-.5,0),qr,a,Xr,r,s),so(Bs.set(.5,-.5,0),qr,a,Xr,r,s),so(ro.set(.5,.5,0),qr,a,Xr,r,s),$u.set(0,0),Kc.set(1,0),ju.set(1,1);let o=e.ray.intersectTriangle(io,Bs,ro,!1,Os);if(o===null&&(so(Bs.set(-.5,.5,0),qr,a,Xr,r,s),Kc.set(0,1),o=e.ray.intersectTriangle(io,ro,Bs,!1,Os),o===null))return;let l=e.ray.origin.distanceTo(Os);l<e.near||l>e.far||n.push({distance:l,point:Os.clone(),uv:as.getInterpolation(Os,io,Bs,ro,$u,Kc,ju,new ce),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let n=super.toJSON(e);return n.object.center=this.center.toArray(),n.object.count=this.count,n}};function so(t,e,n,i,r,s){Yr.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(ks.x=s*Yr.x-r*Yr.y,ks.y=r*Yr.x+s*Yr.y):ks.copy(Yr),t.copy(e),t.x+=ks.x,t.y+=ks.y,t.applyMatrix4(of)}var Ai=new F,$c=new F,ao=new F,oo=new F,Qs=class{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ai)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Ai.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ai.copy(this.origin).addScaledVector(this.direction,n),Ai.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){$c.copy(e).add(n).multiplyScalar(.5),ao.copy(n).sub(e).normalize(),oo.copy(this.origin).sub($c);let s=e.distanceTo(n)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=s*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($c).addScaledVector(ao,d),f}intersectSphere(e,n){if(e.radius<0)return null;Ai.subVectors(e.center,this.origin);let i=Ai.dot(this.direction),r=Ai.dot(Ai)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ai)!==null}intersectTriangle(e,n,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=n.x-a.x,_=n.y-a.y,g=n.z-a.z,m=i.x-a.x,x=i.y-a.y,E=i.z-a.z,S=Math.abs(l),A=Math.abs(c),M=Math.abs(h),y,T,N,R,L,G,D,B,W,J,z,ie;if(S>=A&&S>=M?(N=l,G=u,W=p,ie=m,l>=0?(y=c,T=h,R=d,L=f,D=_,B=g,J=x,z=E):(y=h,T=c,R=f,L=d,D=g,B=_,J=E,z=x)):A>=M?(N=c,G=d,W=_,ie=x,c>=0?(y=h,T=l,R=f,L=u,D=g,B=p,J=E,z=m):(y=l,T=h,R=u,L=f,D=p,B=g,J=m,z=E)):(N=h,G=f,W=g,ie=E,h>=0?(y=l,T=c,R=u,L=d,D=p,B=_,J=m,z=x):(y=c,T=l,R=d,L=u,D=_,B=p,J=x,z=m)),N===0)return null;let q=y/N,re=T/N,pe=1/N,Ae=R-q*G,$e=L-re*G,$=D-q*W,xe=B-re*W,Ne=J-q*ie,Ve=z-re*ie,be=Ne*xe-Ve*$,Oe=Ae*Ve-$e*Ne,At=$*$e-xe*Ae;if(r){if(be<0||Oe<0||At<0)return null}else if((be<0||Oe<0||At<0)&&(be>0||Oe>0||At>0))return null;let qe=be+Oe+At;if(qe===0)return null;let ut=pe*(be*G+Oe*W+At*ie);return(qe>0?ut<0:ut>0)?null:this.at(ut/qe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qu=new Nt,dr=new Qs,lo=new os,ed=new F,co=new F,ho=new F,uo=new F,td=new F,nd=new F,id=new F,fo=new ce,po=new ce,mo=new ce,jc=new Bt,go=new Bt,rd=new F,yo=new F,je=class extends En{constructor(e=new Rn,n=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){return this.getVertexAttribute("position",e,n)}getVertexAttribute(e,n,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,n);let l=this.morphTargetInfluences;if(a&&l){go.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(jc.fromBufferAttribute(a[c],n),o?go.addScaledVector(jc,u):go.addScaledVector(jc.sub(i),u))}i.add(go)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),dr.copy(e.ray).recast(e.near),!(lo.containsPoint(dr.origin)===!1&&(dr.intersectSphere(lo,ed)===null||dr.origin.distanceToSquared(ed)>(e.far-e.near)**2))&&(Qu.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Qu),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,dr)))}_computeIntersections(e,n,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let S=x,A=E;S<A;S+=3){let M=o.getX(S),y=o.getX(S+1),T=o.getX(S+2);r=_o(this,m,e,i,c,h,u,M,y,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=o.getX(g),E=o.getX(g+1),S=o.getX(g+2);r=_o(this,a,e,i,c,h,u,x,E,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let S=x,A=E;S<A;S+=3){let M=S,y=S+1,T=S+2;r=_o(this,m,e,i,c,h,u,M,y,T),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=g,E=g+1,S=g+2;r=_o(this,a,e,i,c,h,u,x,E,S),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function Xm(t,e,n,i,r,s,a,o){let l;if(e.side===wn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Qi,o),l===null)return null;yo.copy(o),yo.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(yo);return c<n.near||c>n.far?null:{distance:c,point:yo.clone(),object:t}}function _o(t,e,n,i,r,s,a,o,l,c){t.getVertexAttribute("position",o,co),t.getVertexAttribute("position",l,ho),t.getVertexAttribute("position",c,uo);let h=Xm(t,e,n,i,co,ho,uo,rd);if(h){let u=new F;as.getBarycoord(rd,co,ho,uo,u),r&&(t.getVertexAttribute("uv",o,fo),t.getVertexAttribute("uv",l,po),t.getVertexAttribute("uv",c,mo),h.uv=new ce().addScaledVector(fo,u.x).addScaledVector(po,u.y).addScaledVector(mo,u.z)),s&&(t.getVertexAttribute("uv1",o,fo),t.getVertexAttribute("uv1",l,po),t.getVertexAttribute("uv1",c,mo),h.uv1=new ce().addScaledVector(fo,u.x).addScaledVector(po,u.y).addScaledVector(mo,u.z)),a&&(t.getVertexAttribute("normal",o,td),t.getVertexAttribute("normal",l,nd),t.getVertexAttribute("normal",c,id),h.normal=new F().addScaledVector(td,u.x).addScaledVector(nd,u.y).addScaledVector(id,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};as.getNormal(co,ho,uo,d.normal),h.face=d,h.barycoord=u}return h}var Wo=class extends gn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fr=new os,qm=new ce(.5,.5),vo=new F,Xi=class{constructor(e=new Ln,n=new Ln,i=new Ln,r=new Ln,s=new Ln,a=new Ln){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Hn,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],p=s[8],_=s[9],g=s[10],m=s[11],x=s[12],E=s[13],S=s[14],A=s[15];if(r[0].setComponents(c-a,f-h,m-p,A-x).normalize(),r[1].setComponents(c+a,f+h,m+p,A+x).normalize(),r[2].setComponents(c+o,f+u,m+_,A+E).normalize(),r[3].setComponents(c-o,f-u,m-_,A-E).normalize(),i)r[4].setComponents(l,d,g,S).normalize(),r[5].setComponents(c-l,f-d,m-g,A-S).normalize();else if(r[4].setComponents(c-l,f-d,m-g,A-S).normalize(),n===Hn)r[5].setComponents(c+l,f+d,m+g,A+S).normalize();else if(n===es)r[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fr)}intersectsSprite(e){fr.center.set(0,0,0);let n=qm.distanceTo(e.center);return fr.radius=.7071067811865476+n,fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(fr)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(vo.x=r.normal.x>0?e.max.x:e.min.x,vo.y=r.normal.y>0?e.max.y:e.min.y,vo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sd=new Nt,Xo=class t{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){let s=n[r];sd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Xi),i[r].setFromProjectionMatrix(sd,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Xi),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new t().copy(this)}};var ea=class extends gn{constructor(e=[],n=Di,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qi=class extends gn{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends gn{constructor(e,n,i=ti,r,s,a,o=Xt,l=Xt,c,h=hi,u=1){if(h!==hi&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:n,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new is(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}},ta=class extends Ii{constructor(e,n=ti,i=Di,r,s,a=Xt,o=Xt,l,c=hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},na=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},on=class t extends Rn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,n,e,a,s,0),p("z","y","x",1,-1,i,n,-e,a,s,1),p("x","z","y",1,1,e,i,n,r,a,2),p("x","z","y",1,-1,e,i,-n,r,a,3),p("x","y","z",1,-1,e,n,i,r,s,4),p("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function p(_,g,m,x,E,S,A,M,y,T,N){let R=S/y,L=A/T,G=S/2,D=A/2,B=M/2,W=y+1,J=T+1,z=0,ie=0,q=new F;for(let re=0;re<J;re++){let pe=re*L-D;for(let Ae=0;Ae<W;Ae++){let $e=Ae*R-G;q[_]=$e*x,q[g]=pe*E,q[m]=B,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[m]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ae/y),u.push(1-re/T),z+=1}}for(let re=0;re<T;re++)for(let pe=0;pe<y;pe++){let Ae=d+pe+W*re,$e=d+pe+W*(re+1),$=d+(pe+1)+W*(re+1),xe=d+(pe+1)+W*re;l.push(Ae,$e,xe),l.push($e,$,xe),ie+=6}o.addGroup(f,ie,N),f+=ie,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var yn=class t extends Rn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],p=0,_=[],g=i/2,m=0;x(),a===!1&&(e>0&&E(!0),n>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(d,3)),this.setAttribute("uv",new kt(f,2));function x(){let S=new F,A=new F,M=0,y=(n-e)/i;for(let T=0;T<=s;T++){let N=[],R=T/s,L=R*(n-e)+e;for(let G=0;G<=r;G++){let D=G/r,B=D*l+o,W=Math.sin(B),J=Math.cos(B);A.x=L*W,A.y=-R*i+g,A.z=L*J,u.push(A.x,A.y,A.z),S.set(W,y,J).normalize(),d.push(S.x,S.y,S.z),f.push(D,1-R),N.push(p++)}_.push(N)}for(let T=0;T<r;T++)for(let N=0;N<s;N++){let R=_[N][T],L=_[N+1][T],G=_[N+1][T+1],D=_[N][T+1];(e>0||N!==0)&&(h.push(R,L,D),M+=3),(n>0||N!==s-1)&&(h.push(L,G,D),M+=3)}c.addGroup(m,M,0),m+=M}function E(S){let A=p,M=new ce,y=new F,T=0,N=S===!0?e:n,R=S===!0?1:-1;for(let G=1;G<=r;G++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let G=0;G<=r;G++){let B=G/r*l+o,W=Math.cos(B),J=Math.sin(B);y.x=N*J,y.y=g*R,y.z=N*W,u.push(y.x,y.y,y.z),d.push(0,R,0),M.x=W*.5+.5,M.y=J*.5*R+.5,f.push(M.x,M.y),p++}for(let G=0;G<r;G++){let D=A+G,B=L+G;S===!0?h.push(B,B+1,D):h.push(B+1,B,D),T+=3}c.addGroup(m,T,S===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(a-h)/d;return(r+f)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new ce:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){let i=new F,r=[],s=[],a=[],o=new F,l=new Nt;for(let f=0;f<=e;f++){let p=f/e;r[f]=this.getTangentAt(p,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ft(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(r[f],s[f])}if(n===!0){let f=Math.acos(ft(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],f*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ls=class extends Nn{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new ce){let i=n,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},qo=class extends ls{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,r(a,o,d,f)},calc:function(s){let a=s*s,o=a*s;return t+e*s+n*a+i*o}}}var ad=new F,od=new F,Qc=new zh,eh=new zh,th=new zh,Yo=class extends Nn{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new F){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(od.subVectors(r[0],r[1]).add(r[0]),c=od);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(ad.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ad),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Qc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),eh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),th.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),eh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),th.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Qc.calc(l),eh.calc(l),th.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ld(t,e,n,i,r){let s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function Ym(t,e){let n=1-t;return n*n*e}function Zm(t,e){return 2*(1-t)*t*e}function Jm(t,e){return t*t*e}function Hs(t,e,n,i){return Ym(t,e)+Zm(t,n)+Jm(t,i)}function Km(t,e){let n=1-t;return n*n*n*e}function $m(t,e){let n=1-t;return 3*n*n*t*e}function jm(t,e){return 3*(1-t)*t*t*e}function Qm(t,e){return t*t*t*e}function zs(t,e,n,i,r){return Km(t,e)+$m(t,n)+jm(t,i)+Qm(t,r)}var ia=class extends Nn{constructor(e=new ce,n=new ce,i=new ce,r=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new ce){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(zs(e,r.x,s.x,a.x,o.x),zs(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zo=class extends Nn{constructor(e=new F,n=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new F){let i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(zs(e,r.x,s.x,a.x,o.x),zs(e,r.y,s.y,a.y,o.y),zs(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ra=class extends Nn{constructor(e=new ce,n=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new ce){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new ce){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends Nn{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Nn{constructor(e=new ce,n=new ce,i=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new ce){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Hs(e,r.x,s.x,a.x),Hs(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends Nn{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){let i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(Hs(e,r.x,s.x,a.x),Hs(e,r.y,s.y,a.y),Hs(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},aa=class extends Nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new ce){let i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return i.set(ld(o,l.x,c.x,h.x,u.x),ld(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new ce().fromArray(r))}return this}},oh=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:Yo,CubicBezierCurve:ia,CubicBezierCurve3:Zo,EllipseCurve:ls,LineCurve:ra,LineCurve3:Jo,QuadraticBezierCurve:sa,QuadraticBezierCurve3:Ko,SplineCurve:aa}),$o=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),n=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(n)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oh[i](n,e))}return this}getPoint(e,n){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,n)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],n=0;for(let i=0,r=this.curves.length;i<r;i++)n+=this.curves[i].getLength(),e.push(n);return this.cacheLengths=e,e}getSpacedPoints(e=40){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return this.autoClose&&n.push(n[0]),n}getPoints(e=12){let n=[],i;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(n.push(h),i=h)}}return this.autoClose&&n.length>1&&!n[n.length-1].equals(n[0])&&n.push(n[0]),n}copy(e){super.copy(e),this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let n=0,i=this.curves.length;n<i;n++){let r=this.curves[n];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let n=0,i=e.curves.length;n<i;n++){let r=e.curves[n];this.curves.push(new oh[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Yi=class extends $o{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let n=1,i=e.length;n<i;n++)this.lineTo(e[n].x,e[n].y);return this}moveTo(e,n){return this.currentPoint.set(e,n),this}lineTo(e,n){let i=new ra(this.currentPoint.clone(),new ce(e,n));return this.curves.push(i),this.currentPoint.set(e,n),this}quadraticCurveTo(e,n,i,r){let s=new sa(this.currentPoint.clone(),new ce(e,n),new ce(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,n,i,r,s,a){let o=new ia(this.currentPoint.clone(),new ce(e,n),new ce(i,r),new ce(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let n=[this.currentPoint.clone()].concat(e),i=new aa(n);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,n,i,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,n+l,i,r,s,a),this}absarc(e,n,i,r,s,a){return this.absellipse(e,n,i,i,r,s,a),this}ellipse(e,n,i,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,n+h,i,r,s,a,o,l),this}absellipse(e,n,i,r,s,a,o,l){let c=new ls(e,n,i,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Zi=class extends Yi{constructor(e){super(e),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let n=[];for(let i=0,r=this.holes.length;i<r;i++)n[i]=this.holes[i].getPoints(e);return n}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let n=0,i=this.holes.length;n<i;n++){let r=this.holes[n];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let n=0,i=e.holes.length;n<i;n++){let r=e.holes[n];this.holes.push(new Yi().fromJSON(r))}return this}};function e0(t,e,n=2){let i=e&&e.length,r=i?e[0]*n:t.length,s=lf(t,0,r,n,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c;if(i&&(s=s0(t,e,s,n)),t.length>80*n){o=t[0],l=t[1];let h=o,u=l;for(let d=n;d<r;d+=n){let f=t[d],p=t[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oa(s,a,n,o,l,c,0),a}function lf(t,e,n,i,r){let s;if(r===g0(t,e,n,i)>0)for(let a=e;a<n;a+=i)s=cd(a/i|0,t[a],t[a+1],s);else for(let a=n-i;a>=e;a-=i)s=cd(a/i|0,t[a],t[a+1],s);return s&&cs(s,s.next)&&(ca(s),s=s.next),s}function gr(t,e){if(!t)return t;e||(e=t);let n=t,i;do if(i=!1,!n.steiner&&(cs(n,n.next)||Wt(n.prev,n,n.next)===0)){if(ca(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function oa(t,e,n,i,r,s,a){if(!t)return;!a&&s&&h0(t,i,r,s);let o=t;for(;t.prev!==t.next;){let l=t.prev,c=t.next;if(s?n0(t,i,r,s):t0(t)){e.push(l.i,t.i,c.i),ca(t),t=c.next,o=c.next;continue}if(t=c,t===o){a?a===1?(t=i0(gr(t),e),oa(t,e,n,i,r,s,2)):a===2&&r0(t,e,n,i,r,s):oa(gr(t),e,n,i,r,s,1);break}}}function t0(t){let e=t.prev,n=t,i=t.next;if(Wt(e,n,i)>=0)return!1;let r=e.x,s=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(r,s,a),u=Math.min(o,l,c),d=Math.max(r,s,a),f=Math.max(o,l,c),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Gs(r,o,s,l,a,c,p.x,p.y)&&Wt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function n0(t,e,n,i){let r=t.prev,s=t,a=t.next;if(Wt(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=lh(f,p,e,n,i),x=lh(_,g,e,n,i),E=t.prevZ,S=t.nextZ;for(;E&&E.z>=m&&S&&S.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&Gs(o,h,l,u,c,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0||(E=E.prevZ,S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&Gs(o,h,l,u,c,d,S.x,S.y)&&Wt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==r&&E!==a&&Gs(o,h,l,u,c,d,E.x,E.y)&&Wt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=_&&S.y>=p&&S.y<=g&&S!==r&&S!==a&&Gs(o,h,l,u,c,d,S.x,S.y)&&Wt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function i0(t,e){let n=t;do{let i=n.prev,r=n.next.next;!cs(i,r)&&hf(i,n,n.next,r)&&la(i,r)&&la(r,i)&&(e.push(i.i,n.i,r.i),ca(n),ca(n.next),n=t=r),n=n.next}while(n!==t);return gr(n)}function r0(t,e,n,i,r,s){let a=t;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&f0(a,o)){let l=uf(a,o);a=gr(a,a.next),l=gr(l,l.next),oa(a,e,n,i,r,s,0),oa(l,e,n,i,r,s,0);return}o=o.next}a=a.next}while(a!==t)}function s0(t,e,n,i){let r=[];for(let s=0,a=e.length;s<a;s++){let o=e[s]*i,l=s<a-1?e[s+1]*i:t.length,c=lf(t,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(d0(c))}r.sort(a0);for(let s=0;s<r.length;s++)n=o0(r[s],n);return n}function a0(t,e){let n=t.x-e.x;if(n===0&&(n=t.y-e.y,n===0)){let i=(t.next.y-t.y)/(t.next.x-t.x),r=(e.next.y-e.y)/(e.next.x-e.x);n=i-r}return n}function o0(t,e){let n=l0(t,e);if(!n)return e;let i=uf(n,t);return gr(i,i.next),gr(n,n.next)}function l0(t,e){let n=e,i=t.x,r=t.y,s=-1/0,a;if(cs(t,n))return n;do{if(cs(t,n.next))return n.next;if(r<=n.y&&r>=n.next.y&&n.next.y!==n.y){let u=n.x+(r-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>s&&(s=u,a=n.x<n.next.x?n:n.next,u===i))return a}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&cf(r<c?i:s,r,l,c,r<c?s:i,r,n.x,n.y)){let u=Math.abs(r-n.y)/(i-n.x);la(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&c0(a,n)))&&(a=n,h=u)}n=n.next}while(n!==o);return a}function c0(t,e){return Wt(t.prev,t,e.prev)<0&&Wt(e.next,t,t.next)<0}function h0(t,e,n,i){let r=t;do r.z===0&&(r.z=lh(r.x,r.y,e,n,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==t);r.prevZ.nextZ=null,r.prevZ=null,u0(r)}function u0(t){let e,n=1;do{let i=t,r;t=null;let s=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<n&&(o++,a=a.nextZ,!!a);c++);let l=n;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(r=i,i=i.nextZ,o--):(r=a,a=a.nextZ,l--),s?s.nextZ=r:t=r,r.prevZ=s,s=r;i=a}s.nextZ=null,n*=2}while(e>1);return t}function lh(t,e,n,i,r){return t=(t-n)*r|0,e=(e-i)*r|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function d0(t){let e=t,n=t;do(e.x<n.x||e.x===n.x&&e.y<n.y)&&(n=e),e=e.next;while(e!==t);return n}function cf(t,e,n,i,r,s,a,o){return(r-a)*(e-o)>=(t-a)*(s-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(s-o)>=(r-a)*(i-o)}function Gs(t,e,n,i,r,s,a,o){return!(t===a&&e===o)&&cf(t,e,n,i,r,s,a,o)}function f0(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!p0(t,e)&&(la(t,e)&&la(e,t)&&m0(t,e)&&(Wt(t.prev,t,e.prev)||Wt(t,e.prev,e))||cs(t,e)&&Wt(t.prev,t,t.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function cs(t,e){return t.x===e.x&&t.y===e.y}function hf(t,e,n,i){let r=bo(Wt(t,e,n)),s=bo(Wt(t,e,i)),a=bo(Wt(n,i,t)),o=bo(Wt(n,i,e));return!!(r!==s&&a!==o||r===0&&xo(t,n,e)||s===0&&xo(t,i,e)||a===0&&xo(n,t,i)||o===0&&xo(n,e,i))}function xo(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function bo(t){return t>0?1:t<0?-1:0}function p0(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&hf(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function la(t,e){return Wt(t.prev,t,t.next)<0?Wt(t,e,t.next)>=0&&Wt(t,t.prev,e)>=0:Wt(t,e,t.prev)<0||Wt(t,t.next,e)<0}function m0(t,e){let n=t,i=!1,r=(t.x+e.x)/2,s=(t.y+e.y)/2;do n.y>s!=n.next.y>s&&n.next.y!==n.y&&r<(n.next.x-n.x)*(s-n.y)/(n.next.y-n.y)+n.x&&(i=!i),n=n.next;while(n!==t);return i}function uf(t,e){let n=ch(t.i,t.x,t.y),i=ch(e.i,e.x,e.y),r=t.next,s=e.prev;return t.next=e,e.prev=t,n.next=r,r.prev=n,i.next=n,n.prev=i,s.next=i,i.prev=s,i}function cd(t,e,n,i){let r=ch(t,e,n);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ca(t){t.next.prev=t.prev,t.prev.next=t.next,t.prevZ&&(t.prevZ.nextZ=t.nextZ),t.nextZ&&(t.nextZ.prevZ=t.prevZ)}function ch(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function g0(t,e,n,i){let r=0;for(let s=e,a=n-i;s<n;s+=i)r+=(t[a]-t[s])*(t[s+1]+t[a+1]),a=s;return r}var hh=class{static triangulate(e,n,i=2){return e0(e,n,i)}},pr=class t{static area(e){let n=e.length,i=0;for(let r=n-1,s=0;s<n;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return t.area(e)<0}static triangulateShape(e,n){let i=[],r=[],s=[];hd(e),ud(i,e);let a=e.length;n.forEach(hd);for(let l=0;l<n.length;l++)r.push(a),a+=n[l].length,ud(i,n[l]);let o=hh.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function hd(t){let e=t.length;e>2&&t[e-1].equals(t[0])&&t.pop()}function ud(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}var yr=class t extends Rn{constructor(e=new Zi([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),n={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:n},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new kt(r,3)),this.setAttribute("uv",new kt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=n.curveSegments!==void 0?n.curveSegments:12,h=n.steps!==void 0?n.steps:1,u=n.depth!==void 0?n.depth:1,d=n.bevelEnabled!==void 0?n.bevelEnabled:!0,f=n.bevelThickness!==void 0?n.bevelThickness:.2,p=n.bevelSize!==void 0?n.bevelSize:f-.1,_=n.bevelOffset!==void 0?n.bevelOffset:0,g=n.bevelSegments!==void 0?n.bevelSegments:3,m=n.extrudePath,x=n.UVGenerator!==void 0?n.UVGenerator:y0,E,S=!1,A,M,y,T;if(m){E=m.getSpacedPoints(h),S=!0,d=!1;let te=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,te),M=new F,y=new F,T=new F}d||(g=0,f=0,p=0,_=0);let N=o.extractPoints(c),R=N.shape,L=N.holes;!pr.isClockWise(R)&&(R=R.reverse());for(let te=0,me=L.length;te<me;te++){let ue=L[te];pr.isClockWise(ue)&&(L[te]=ue.reverse())}function D(te){let ue=10000000000000001e-36,Le=te[0];for(let _e=1;_e<=te.length;_e++){let it=_e%te.length,O=te[it],oe=O.x-Le.x,we=O.y-Le.y,Ge=oe*oe+we*we,P=Math.max(Math.abs(O.x),Math.abs(O.y),Math.abs(Le.x),Math.abs(Le.y)),dt=ue*P*P;if(Ge<=dt){te.splice(it,1),_e--;continue}Le=O}}D(R),L.forEach(D);let B=L.length,W=R;for(let te=0;te<B;te++){let me=L[te];R=R.concat(me)}function J(te,me,ue){return me||et("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(me,ue)}let z=R.length;function ie(te,me,ue){let Le,_e,it,O=te.x-me.x,oe=te.y-me.y,we=ue.x-te.x,Ge=ue.y-te.y,P=O*O+oe*oe,dt=O*Ge-oe*we;if(Math.abs(dt)>Number.EPSILON){let tt=Math.sqrt(P),_t=Math.sqrt(we*we+Ge*Ge),le=me.x-oe/tt,Tt=me.y+O/tt,ke=ue.x-Ge/_t,We=ue.y+we/_t,w=((ke-le)*Ge-(We-Tt)*we)/(O*Ge-oe*we);Le=le+O*w-te.x,_e=Tt+oe*w-te.y;let v=Le*Le+_e*_e;if(v<=2)return new ce(Le,_e);it=Math.sqrt(v/2)}else{let tt=!1;O>Number.EPSILON?we>Number.EPSILON&&(tt=!0):O<-Number.EPSILON?we<-Number.EPSILON&&(tt=!0):Math.sign(oe)===Math.sign(Ge)&&(tt=!0),tt?(Le=-oe,_e=O,it=Math.sqrt(P)):(Le=O,_e=oe,it=Math.sqrt(P/2))}return new ce(Le/it,_e/it)}let q=[];for(let te=0,me=W.length,ue=me-1,Le=te+1;te<me;te++,ue++,Le++)ue===me&&(ue=0),Le===me&&(Le=0),q[te]=ie(W[te],W[ue],W[Le]);let re=[],pe,Ae=q.concat();for(let te=0,me=B;te<me;te++){let ue=L[te];pe=[];for(let Le=0,_e=ue.length,it=_e-1,O=Le+1;Le<_e;Le++,it++,O++)it===_e&&(it=0),O===_e&&(O=0),pe[Le]=ie(ue[Le],ue[it],ue[O]);re.push(pe),Ae=Ae.concat(pe)}let $e;if(g===0)$e=pr.triangulateShape(W,L);else{let te=[],me=[];for(let ue=0;ue<g;ue++){let Le=ue/g,_e=f*Math.cos(Le*Math.PI/2),it=p*Math.sin(Le*Math.PI/2)+_;for(let O=0,oe=W.length;O<oe;O++){let we=J(W[O],q[O],it);Oe(we.x,we.y,-_e),Le===0&&te.push(we)}for(let O=0,oe=B;O<oe;O++){let we=L[O];pe=re[O];let Ge=[];for(let P=0,dt=we.length;P<dt;P++){let tt=J(we[P],pe[P],it);Oe(tt.x,tt.y,-_e),Le===0&&Ge.push(tt)}Le===0&&me.push(Ge)}}$e=pr.triangulateShape(te,me)}let $=$e.length,xe=p+_;for(let te=0;te<z;te++){let me=d?J(R[te],Ae[te],xe):R[te];S?(y.copy(A.normals[0]).multiplyScalar(me.x),M.copy(A.binormals[0]).multiplyScalar(me.y),T.copy(E[0]).add(y).add(M),Oe(T.x,T.y,T.z)):Oe(me.x,me.y,0)}for(let te=1;te<=h;te++)for(let me=0;me<z;me++){let ue=d?J(R[me],Ae[me],xe):R[me];S?(y.copy(A.normals[te]).multiplyScalar(ue.x),M.copy(A.binormals[te]).multiplyScalar(ue.y),T.copy(E[te]).add(y).add(M),Oe(T.x,T.y,T.z)):Oe(ue.x,ue.y,u/h*te)}for(let te=g-1;te>=0;te--){let me=te/g,ue=f*Math.cos(me*Math.PI/2),Le=p*Math.sin(me*Math.PI/2)+_;for(let _e=0,it=W.length;_e<it;_e++){let O=J(W[_e],q[_e],Le);Oe(O.x,O.y,u+ue)}for(let _e=0,it=L.length;_e<it;_e++){let O=L[_e];pe=re[_e];for(let oe=0,we=O.length;oe<we;oe++){let Ge=J(O[oe],pe[oe],Le);S?Oe(Ge.x,Ge.y+E[h-1].y,E[h-1].x+ue):Oe(Ge.x,Ge.y,u+ue)}}}Ne(),Ve();function Ne(){let te=r.length/3;if(d){let me=0,ue=z*me;for(let Le=0;Le<$;Le++){let _e=$e[Le];At(_e[2]+ue,_e[1]+ue,_e[0]+ue)}me=h+g*2,ue=z*me;for(let Le=0;Le<$;Le++){let _e=$e[Le];At(_e[0]+ue,_e[1]+ue,_e[2]+ue)}}else{for(let me=0;me<$;me++){let ue=$e[me];At(ue[2],ue[1],ue[0])}for(let me=0;me<$;me++){let ue=$e[me];At(ue[0]+z*h,ue[1]+z*h,ue[2]+z*h)}}i.addGroup(te,r.length/3-te,0)}function Ve(){let te=r.length/3,me=0;be(W,me),me+=W.length;for(let ue=0,Le=L.length;ue<Le;ue++){let _e=L[ue];be(_e,me),me+=_e.length}i.addGroup(te,r.length/3-te,1)}function be(te,me){let ue=te.length;for(;--ue>=0;){let Le=ue,_e=ue-1;_e<0&&(_e=te.length-1);for(let it=0,O=h+g*2;it<O;it++){let oe=z*it,we=z*(it+1),Ge=me+Le+oe,P=me+_e+oe,dt=me+_e+we,tt=me+Le+we;qe(Ge,P,dt,tt)}}}function Oe(te,me,ue){l.push(te),l.push(me),l.push(ue)}function At(te,me,ue){ut(te),ut(me),ut(ue);let Le=r.length/3,_e=x.generateTopUV(i,r,Le-3,Le-2,Le-1);mt(_e[0]),mt(_e[1]),mt(_e[2])}function qe(te,me,ue,Le){ut(te),ut(me),ut(Le),ut(me),ut(ue),ut(Le);let _e=r.length/3,it=x.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);mt(it[0]),mt(it[1]),mt(it[3]),mt(it[1]),mt(it[2]),mt(it[3])}function ut(te){r.push(l[te*3+0]),r.push(l[te*3+1]),r.push(l[te*3+2])}function mt(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),n=this.parameters.shapes,i=this.parameters.options;return _0(n,i,e)}static fromJSON(e,n){let i=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=n[e.shapes[s]];i.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new oh[r.type]().fromJSON(r)),new t(i,e.options)}},y0={generateTopUV:function(t,e,n,i,r){let s=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],h=e[r*3+1];return[new ce(s,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(t,e,n,i,r,s){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],p=e[r*3+2],_=e[s*3],g=e[s*3+1],m=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(d,1-p),new ce(_,1-m)]:[new ce(o,1-l),new ce(h,1-u),new ce(f,1-p),new ce(g,1-m)]}};function _0(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},e),e.extrudePath!==void 0&&(n.options.extrudePath=e.extrudePath.toJSON()),n}var ha=class t extends Rn{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],n=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:n,phiStart:i,phiLength:r},n=Math.floor(n),r=ft(r,0,Math.PI*2);let s=[],a=[],o=[],l=[],c=[],h=1/n,u=new F,d=new ce,f=new F,p=new F,_=new F,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=n;x++){let E=i+x*h*r,S=Math.sin(E),A=Math.cos(E);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*S,u.y=e[M].y,u.z=e[M].x*A,a.push(u.x,u.y,u.z),d.x=x/n,d.y=M/(e.length-1),o.push(d.x,d.y);let y=l[3*M+0]*S,T=l[3*M+1],N=l[3*M+0]*A;c.push(y,T,N)}}for(let x=0;x<n;x++)for(let E=0;E<e.length-1;E++){let S=E+x*e.length,A=S,M=S+e.length,y=S+e.length+1,T=S+1;s.push(A,M,T),s.push(y,T,M)}this.setIndex(s),this.setAttribute("position",new kt(a,3)),this.setAttribute("uv",new kt(o,2)),this.setAttribute("normal",new kt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.points,e.segments,e.phiStart,e.phiLength)}};var Qn=class t extends Rn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=n/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let E=0;E<c;E++){let S=E*u-s;p.push(S,-x,0),_.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let E=x+c*m,S=x+c*(m+1),A=x+1+c*(m+1),M=x+1+c*m;f.push(E,S,M),f.push(S,A,M)}this.setIndex(f),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var Li=class t extends Rn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],_=[],g=[];for(let m=0;m<=i;m++){let x=[],E=m/i,S=a+E*o,A=e*Math.cos(S),M=Math.sqrt(e*e-A*A),y=0;m===0&&a===0?y=.5/n:m===i&&l===Math.PI&&(y=-.5/n);for(let T=0;T<=n;T++){let N=T/n,R=r+N*s;u.x=-M*Math.cos(R),u.y=A,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(N+y,1-E),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<n;x++){let E=h[m][x+1],S=h[m][x],A=h[m+1][x],M=h[m+1][x+1];(m!==0||a>0)&&f.push(E,S,M),(m!==i-1||l<Math.PI)&&f.push(S,A,M)}this.setIndex(f),this.setAttribute("position",new kt(p,3)),this.setAttribute("normal",new kt(_,3)),this.setAttribute("uv",new kt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ji=class t extends Rn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let _=0;_<=i;_++){let g=a+_/i*o;for(let m=0;m<=r;m++){let x=m/r*s;f.x=(e+n*Math.cos(g))*Math.cos(x),f.y=(e+n*Math.cos(g))*Math.sin(x),f.z=n*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/r),u.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let m=(r+1)*_+g-1,x=(r+1)*(_-1)+g-1,E=(r+1)*(_-1)+g,S=(r+1)*_+g;l.push(m,x,S),l.push(x,E,S)}this.setIndex(l),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Er(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];if(dd(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(dd(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function _n(t){let e={};for(let n=0;n<t.length;n++){let i=Er(t[n]);for(let r in i)e[r]=i[r]}return e}function dd(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function v0(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Vh(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var df={clone:Er,merge:_n},x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=b0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=v0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new ot().setHex(r.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jo=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},zt=class extends Pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hs=class extends zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Qo=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},el=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zr(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function So(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}var Ki=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],e<r)break e}a=n.length;break t}if(!(e>=s)){let o=n[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends Ki{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rh,endingEnd:rh}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:s=e,o=2*n-i;break;case ah:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:a=e,l=2*i-n;break;case ah:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-n)/(r-n),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*_+.5*p,S=f*g-f*_;for(let A=0;A!==o;++A)s[A]=m*a[h+A]+x*a[c+A]+E*a[l+A]+S*a[u+A];return s}},nl=class extends Ki{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-n)/(r-n),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},il=class extends Ki{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rl=class extends Ki{interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-n)/(r-n),_=1-p;for(let g=0;g!==o;++g)s[g]=a[c+g]*_+a[l+g]*p;return s}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,x=u[m],E=u[m+1],S=e*d+p*2,A=h[S],M=h[S+1],y=M0(i,n,x,A,r);s[p]=ff(y,_,E,M,g)}return s}};function ff(t,e,n,i,r){let s=1-t;return s*s*s*e+3*s*s*t*n+3*s*t*t*i+t*t*t*r}function S0(t,e,n,i,r){let s=1-t;return 3*s*s*(n-e)+6*s*t*(i-n)+3*t*t*(r-i)}function M0(t,e,n,i,r){let s=(t-e)/(r-e);for(let a=0;a<8;a++){let o=ff(s,e,n,i,r)-t;if(Math.abs(o)<1e-10)break;let l=S0(s,e,n,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Fn=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zr(n,this.TimeBufferType),this.values=Zr(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:Zr(e.times,Array),values:Zr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),So(e.settings)&&(i.settings={inTangents:Zr(e.settings.inTangents,Array),outTangents:Zr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let n=new rl(this.times,this.values,this.getValueSize(),e);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(e){let n;switch(e){case Vs:n=this.InterpolantFactoryMethodDiscrete;break;case ko:n=this.InterpolantFactoryMethodLinear;break;case wo:n=this.InterpolantFactoryMethodSmooth;break;case ih:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return ih}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e;So(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e;So(this.settings)&&(pd(this.settings.inTangents,e),pd(this.settings.outTangents,e))}return this}trim(e,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){et("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){et("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&wm(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){et("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===wo,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let _=n[u+p];if(_!==n[d+p]||_!==n[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)n[d+f]=n[u+f]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,So(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function fd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function pd(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ko;var $i=class extends Fn{constructor(e,n,i){super(e,n,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Vs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Fn{constructor(e,n,i,r){super(e,n,i,r)}};sl.prototype.ValueTypeName="color";var al=class extends Fn{constructor(e,n,i,r){super(e,n,i,r)}};al.prototype.ValueTypeName="number";var ol=class extends Ki{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(r-n),c=e*o;for(let h=c+o;c!==h;c+=4)di.slerpFlat(s,0,a,c-o,a,c,l);return s}},ua=class extends Fn{constructor(e,n,i,r){super(e,n,i,r)}InterpolantFactoryMethodLinear(e){return new ol(this.times,this.values,this.getValueSize(),e)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Fn{constructor(e,n,i){super(e,n,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Vs;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Fn{constructor(e,n,i,r){super(e,n,i,r)}};ll.prototype.ValueTypeName="vector";var Ro={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(md(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!md(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function md(t){try{let e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var cl=class{constructor(e,n,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pf=new cl,us=class{constructor(e){this.manager=e!==void 0?e:pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=new WeakMap,hl=class extends us{constructor(e){super(e)}load(e,n,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,a=Ro.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){n&&n(a),s.manager.itemEnd(e)},0);else{let u=Jr.get(a);u===void 0&&(u=[],Jr.set(a,u)),u.push({onLoad:n,onError:r})}return a}let o=ts("img");function l(){h(),n&&n(this);let u=Jr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Jr.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Ro.remove(`image:${e}`);let d=Jr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Jr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ro.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var da=class extends us{constructor(e){super(e)}load(e,n,i,r){let s=new gn,a=new hl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,n!==void 0&&n(s)},i,r),s}},_r=class extends En{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}},fa=class extends _r{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){let n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}},nh=new Nt,gd=new F,yd=new F,pa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera;gd.setFromMatrixPosition(e.matrixWorld),n.position.copy(gd),yd.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(yd),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){nh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nh,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===es||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(nh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Mo=new F,To=new di,li=new F,ma=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Mo,To,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,To,li.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){let r=super.updateWorldMatrix(e,n,i);return this.matrixWorld.decompose(Mo,To,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Mo,To,li.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},zi=new F,_d=new ce,vd=new ce,pn=class extends ma{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=Bo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bo*2*Math.atan(Math.tan(Cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,n){return this.getViewBounds(e,_d,vd),n.subVectors(vd,_d)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Cc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var uh=class extends pa{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},ei=class extends _r{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new uh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},ga=class extends ma{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},dh=class extends pa{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends _r{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new dh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},ya=class extends _r{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Kr=-90,$r=1,fs=class extends En{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(Kr,$r,e,n);r.layers=this.layers,this.add(r);let s=new pn(Kr,$r,e,n);s.layers=this.layers,this.add(s);let a=new pn(Kr,$r,e,n);a.layers=this.layers,this.add(a);let o=new pn(Kr,$r,e,n);o.layers=this.layers,this.add(o);let l=new pn(Kr,$r,e,n);l.layers=this.layers,this.add(l);let c=new pn(Kr,$r,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(let c of n)this.remove(c);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===es)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},ul=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",T0=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",E0="[^"+Wh.replace("\\.","")+"]",w0=/((?:WC+[\/:])*)/.source.replace("WC",Xh),A0=/(WCOD+)?/.source.replace("WCOD",E0),R0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),C0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),P0=new RegExp("^"+w0+A0+R0+C0+"$"),I0=["material","materials","bones","map"],Eo=["__proto__","constructor","prototype"],fh=class{constructor(e,n,i){let r=i||Ht.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Ht=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let n=P0.exec(e);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);I0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Eo.includes(i)||Eo.includes(n.objectIndex)||Eo.includes(r)||Eo.includes(s)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=n.nodeName;et("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=fh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nM=new Float32Array(1);var xd=new Nt,_a=class{constructor(e,n,i=0,r=1/0){this.ray=new Qs(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):et("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return xd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xd),this}intersectObject(e,n=!0,i=[]){return ph(e,this,i,n),i.sort(bd),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ph(e[r],this,i,n);return i.sort(bd),i}};function bd(t,e){return t.distance-e.distance}function ph(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){let s=t.children;for(let a=0,o=s.length;a<o;a++)ph(s[a],e,n,!0)}}var mh=class{static{this.prototype.isMatrix2=!0}constructor(e,n,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,n,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,n=0){for(let i=0;i<4;i++)this.elements[i]=e[i+n];return this}set(e,n,i,r){let s=this.elements;return s[0]=e,s[2]=n,s[1]=i,s[3]=r,this}};function qh(t,e,n,i){let r=L0(i);switch(n){case Nh:return t*e;case Uh:return t*e/r.components*r.byteLength;case yl:return t*e/r.components*r.byteLength;case tr:return t*e*2/r.components*r.byteLength;case _l:return t*e*2/r.components*r.byteLength;case Fh:return t*e*3/r.components*r.byteLength;case ii:return t*e*4/r.components*r.byteLength;case vl:return t*e*4/r.components*r.byteLength;case Sa:case Ma:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Ea:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case bl:case Ml:return Math.max(t,16)*Math.max(e,8)/4;case xl:case Sl:return Math.max(t,8)*Math.max(e,8)/2;case Tl:case El:case Al:case Rl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wl:case wa:case Cl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Vl:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Yl:case Zl:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Aa:case Jl:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function L0(t){switch(t){case Cn:case Ph:return{byteLength:1,components:1};case gs:case Ih:case ni:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ti:case pl:case Vn:return{byteLength:4,components:1};case Lh:case Dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function N0(t){let e=new WeakMap;function n(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=t.HALF_FLOAT;else if(h instanceof Uint16Array)p=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=t.SHORT;else if(h instanceof Uint32Array)p=t.UNSIGNED_INT;else if(h instanceof Int32Array)p=t.INT;else if(h instanceof Int8Array)p=t.BYTE;else if(h instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(r);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];t.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(t.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var F0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,U0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,J0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dg=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_g=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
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
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Sg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Eg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wg=`#ifdef USE_ANISOTROPY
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`uniform sampler2D dfgLUT;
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ey=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ty=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iy=`#ifdef USE_NORMALMAP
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
#endif`,ry=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ay=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ly=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,my=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vy=`float getShadowMask() {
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
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,Sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,My=`#ifdef USE_SKINNING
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
#endif`,Ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ry=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#ifdef USE_TRANSMISSION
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
#endif`,Py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fy=`uniform sampler2D t2D;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Oy=`uniform float backgroundBlurriness;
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
}`,ky=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,By=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,zy=`#define DISTANCE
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
}`,Vy=`#define DISTANCE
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
}`,Wy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`uniform float scale;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Ky=`#define LAMBERT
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
}`,$y=`#define LAMBERT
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
}`,jy=`#define MATCAP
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
}`,Qy=`#define MATCAP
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
}`,e_=`#define NORMAL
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
}`,t_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,r_=`#define STANDARD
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
}`,s_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:F0,alphahash_pars_fragment:U0,alphamap_fragment:O0,alphamap_pars_fragment:k0,alphatest_fragment:B0,alphatest_pars_fragment:G0,aomap_fragment:H0,aomap_pars_fragment:z0,batching_pars_vertex:V0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:Z0,bumpmap_pars_fragment:J0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:$0,clipping_planes_pars_vertex:j0,clipping_planes_vertex:Q0,color_fragment:eg,color_pars_fragment:tg,color_pars_vertex:ng,color_vertex:ig,common:rg,defaultnormal_vertex:sg,displacementmap_pars_vertex:ag,displacementmap_vertex:og,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:hg,colorspace_pars_fragment:ug,envmap_fragment:dg,envmap_common_pars_fragment:fg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:wg,envmap_vertex:gg,fog_vertex:yg,fog_pars_vertex:_g,fog_fragment:vg,fog_pars_fragment:xg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Sg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Tg,lights_pars_begin:Eg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Fg,lightprobes_pars_fragment:Ug,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:Gg,map_fragment:Hg,map_pars_fragment:zg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:qg,morphinstance_vertex:Yg,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:Kg,morphtarget_vertex:$g,normal_fragment_begin:jg,normal_fragment_maps:Qg,normal_pars_fragment:ey,normal_pars_vertex:ty,normal_vertex:ny,normalmap_pars_fragment:iy,clearcoat_normal_fragment_begin:ry,clearcoat_normal_fragment_maps:sy,clearcoat_pars_fragment:ay,iridescence_pars_fragment:oy,opaque_fragment:ly,packing:cy,premultiplied_alpha_fragment:hy,project_vertex:uy,dithering_fragment:dy,dithering_pars_fragment:fy,roughnessmap_fragment:py,roughnessmap_pars_fragment:my,shadowmap_pars_fragment:gy,shadowmap_pars_vertex:yy,shadowmap_vertex:_y,shadowmask_pars_fragment:vy,skinbase_vertex:xy,skinning_pars_vertex:by,skinning_vertex:Sy,skinnormal_vertex:My,specularmap_fragment:Ty,specularmap_pars_fragment:Ey,tonemapping_fragment:wy,tonemapping_pars_fragment:Ay,transmission_fragment:Ry,transmission_pars_fragment:Cy,uv_pars_fragment:Py,uv_pars_vertex:Iy,uv_vertex:Ly,worldpos_vertex:Dy,background_vert:Ny,background_frag:Fy,backgroundCube_vert:Uy,backgroundCube_frag:Oy,cube_vert:ky,cube_frag:By,depth_vert:Gy,depth_frag:Hy,distance_vert:zy,distance_frag:Vy,equirect_vert:Wy,equirect_frag:Xy,linedashed_vert:qy,linedashed_frag:Yy,meshbasic_vert:Zy,meshbasic_frag:Jy,meshlambert_vert:Ky,meshlambert_frag:$y,meshmatcap_vert:jy,meshmatcap_frag:Qy,meshnormal_vert:e_,meshnormal_frag:t_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:r_,meshphysical_frag:s_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},Pa=class extends Dn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ea(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new on(5,5,5),s=new pi({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:vr});s.uniforms.tEquirect.value=n;let a=new je(r,s),o=n.minFilter;return n.minFilter===Mr&&(n.minFilter=Tn),new fs(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}},tc=class{constructor(e,n){this._renderer=e,this._name=n,this._cubeCamera=new fs(1,10,null),this._boxMesh=new je(new on(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,n){let i;return e.mapping===Di||e.mapping===er?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(n,0,i),n}render(e,n,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;let a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(t,e,n){return new Pa(t,{minFilter:Mr,generateMipmaps:e,type:ni,colorSpace:Ws,depthBuffer:n})}function vs(t,e,n){return new pi({name:t,uniforms:e,vertexShader:pt.cube_vert,fragmentShader:n,side:wn,blending:vr,depthTest:!1,depthWrite:!1})}function mf(t){return vs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gf(t){return vs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p_=256,yf=256,m_=512,Jh=class{constructor(e){this._cubeMapGenerator=new tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,n,i=null){let r=n*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max($l(6/s),16),p_),o=Math.min(2*a,yf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=nc(a,!1,!1),i.texture.minFilter=Tn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g_());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let n=e.image,r=e.mapping===Di||e.mapping===er?n[0].width||n[0].image.width:n.width/8,s=Math.min(Math.max($l(r),yf),m_);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function g_(){return vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},_i={basic:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:_n([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:_n([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:_n([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ot(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:_n([Re.points,Re.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:_n([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:_n([Re.common,Re.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:_n([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:_n([Re.sprite,Re.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distance:{uniforms:_n([Re.common,Re.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distance_vert,fragmentShader:pt.distance_frag},shadow:{uniforms:_n([Re.lights,Re.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};_i.physical={uniforms:_n([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Ql={r:0,b:0,g:0},y_=new Nt,Of=new lt;Of.set(-1,0,0,0,1,0,0,0,1);function __(t,e,n,i,r,s){let a=new ot(0),o=r===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let y=M.mapping;(y===Di||y===er||y===Sr||y===ba)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,y=f.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},f.set(A,y));let T=A.backgroundBlurriness;if(y.texture!==M||y.version!==M.pmremVersion||y.blurriness!==T){let N=M.image;if(!(N&&(M.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new Jh(t)),y.renderTarget=p.fromTexture(M,T,y.renderTarget),y.texture!==M&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),M.addEventListener("dispose",y.onTextureDispose),y.texture=M),y.version=M.pmremVersion,y.blurriness=T}return y.renderTarget.texture}function m(A){let M=!1,y=_(A);y===null?E(a,o):y&&y.isColor&&(E(y,1),M=!0);let T=t.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function x(A,M){let y=_(M);y&&y.isCubeTexture?(c===void 0&&(c=new je(new on(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Er(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Of),c.material.toneMapped=bt.getTransfer(y.colorSpace)!==Pt,(h!==y||u!==y.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=t.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new je(new Qn(2,2),new pi({name:"BackgroundMaterial",uniforms:Er(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=bt.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=t.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(Ql,Vh(t)),n.buffers.color.setClear(Ql.r,Ql.g,Ql.b,M,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(a,o)},render:m,addToRenderList:x,dispose:S}}function v_(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,a=!1;function o(L,G,D,B,W){let J=!1,z=u(L,B,D,G);s!==z&&(s=z,c(s.object)),J=f(L,B,D,W),J&&p(L,B,D,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(L,G,D,B),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function u(L,G,D,B){let W=B.wireframe===!0,J=i[G.id];J===void 0&&(J={},i[G.id]=J);let z=L.isInstancedMesh===!0?L.id:0,ie=J[z];ie===void 0&&(ie={},J[z]=ie);let q=ie[D.id];q===void 0&&(q={},ie[D.id]=q);let re=q[W];return re===void 0&&(re=d(l()),q[W]=re),re}function d(L){let G=[],D=[],B=[];for(let W=0;W<n;W++)G[W]=0,D[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:B,object:L,attributes:{},index:null}}function f(L,G,D,B){let W=s.attributes,J=G.attributes,z=0,ie=D.getAttributes();for(let q in ie)if(ie[q].location>=0){let pe=W[q],Ae=J[q];if(Ae===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ae=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ae=L.instanceColor)),pe===void 0||pe.attribute!==Ae||Ae&&pe.data!==Ae.data)return!0;z++}return s.attributesNum!==z||s.index!==B}function p(L,G,D,B){let W={},J=G.attributes,z=0,ie=D.getAttributes();for(let q in ie)if(ie[q].location>=0){let pe=J[q];pe===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(pe=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(pe=L.instanceColor));let Ae={};Ae.attribute=pe,pe&&pe.data&&(Ae.data=pe.data),W[q]=Ae,z++}s.attributes=W,s.attributesNum=z,s.index=B}function _(){let L=s.newAttributes;for(let G=0,D=L.length;G<D;G++)L[G]=0}function g(L){m(L,0)}function m(L,G){let D=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;D[L]=1,B[L]===0&&(t.enableVertexAttribArray(L),B[L]=1),W[L]!==G&&(t.vertexAttribDivisor(L,G),W[L]=G)}function x(){let L=s.newAttributes,G=s.enabledAttributes;for(let D=0,B=G.length;D<B;D++)G[D]!==L[D]&&(t.disableVertexAttribArray(D),G[D]=0)}function E(L,G,D,B,W,J,z){z===!0?t.vertexAttribIPointer(L,G,D,W,J):t.vertexAttribPointer(L,G,D,B,W,J)}function S(L,G,D,B){_();let W=B.attributes,J=D.getAttributes(),z=G.defaultAttributeValues;for(let ie in J){let q=J[ie];if(q.location>=0){let re=W[ie];if(re===void 0&&(ie==="instanceMatrix"&&L.instanceMatrix&&(re=L.instanceMatrix),ie==="instanceColor"&&L.instanceColor&&(re=L.instanceColor)),re!==void 0){let pe=re.normalized,Ae=re.itemSize,$e=e.get(re);if($e===void 0)continue;let $=$e.buffer,xe=$e.type,Ne=$e.bytesPerElement,Ve=xe===t.INT||xe===t.UNSIGNED_INT||re.gpuType===pl;if(re.isInterleavedBufferAttribute){let be=re.data,Oe=be.isInterleavedBuffer===!0?be.stride:be.itemSize,At=re.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let qe=0;qe<q.locationSize;qe++)m(q.location+qe,be.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let qe=0;qe<q.locationSize;qe++)g(q.location+qe);t.bindBuffer(t.ARRAY_BUFFER,$);for(let qe=0;qe<q.locationSize;qe++)E(q.location+qe,Ae/q.locationSize,xe,pe,Oe*Ne,(At+Ae/q.locationSize*qe)*Ne,Ve)}else{if(re.isInstancedBufferAttribute){for(let be=0;be<q.locationSize;be++)m(q.location+be,re.meshPerAttribute);L.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let be=0;be<q.locationSize;be++)g(q.location+be);t.bindBuffer(t.ARRAY_BUFFER,$);for(let be=0;be<q.locationSize;be++)E(q.location+be,Ae/q.locationSize,xe,pe,Ae*Ne,Ae/q.locationSize*be*Ne,Ve)}}else if(z!==void 0){let pe=z[ie];if(pe!==void 0)switch(pe.length){case 2:t.vertexAttrib2fv(q.location,pe);break;case 3:t.vertexAttrib3fv(q.location,pe);break;case 4:t.vertexAttrib4fv(q.location,pe);break;default:t.vertexAttrib1fv(q.location,pe)}}}}x()}function A(){N();for(let L in i){let G=i[L];for(let D in G){let B=G[D];for(let W in B){let J=B[W];for(let z in J)h(J[z].object),delete J[z];delete B[W]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let G=i[L.id];for(let D in G){let B=G[D];for(let W in B){let J=B[W];for(let z in J)h(J[z].object),delete J[z];delete B[W]}}delete i[L.id]}function y(L){for(let G in i){let D=i[G];for(let B in D){let W=D[B];if(W[L.id]===void 0)continue;let J=W[L.id];for(let z in J)h(J[z].object),delete J[z];delete W[L.id]}}}function T(L){for(let G in i){let D=i[G],B=L.isInstancedMesh===!0?L.id:0,W=D[B];if(W!==void 0){for(let J in W){let z=W[J];for(let ie in z)h(z[ie].object),delete z[ie];delete W[J]}delete D[B],Object.keys(D).length===0&&delete i[G]}}}function N(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function x_(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function b_(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==ii&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let T=y===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Cn&&y!==Vn&&!T&&i.convert(y)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;n.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),m=t.getParameter(t.MAX_VERTEX_ATTRIBS),x=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),M=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:M}}function S_(t){let e=this,n=null,i=0,r=!1,s=!1,a=new Ln,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=t.get(u);if(!r||p===null||p.length===0||s&&!g)s?h(null):c();else{let x=s?0:i,E=x*4,S=m.clippingState||null;l.value=S,S=h(p,d,E,f);for(let A=0;A!==E;++A)S[A]=n[A];m.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,S=f;E!==_;++E,S+=4)a.copy(u[E]).applyMatrix4(x,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var _f=256,M_=3,T_=20,kf=256,Bf=16,E_=3,w_=new F,A_=new ot,_s=class t{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){let{size:a=256,position:o=w_}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(A_));let g=new fs(i,r,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(_f,$l(e))}_fromTexture(e,n){e.mapping===Di||e.mapping===er?this._setSize(e.image.length===0?_f:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,n=nc(e,!1,!1),i=Math.log2(e)-M_;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nc(n,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R_(),this._integrationMaterial=C_());let n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Bf);for(let a=0;a<=i;a++){let o=t.lodToRoughness(a,i);if(a>i-E_)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(kf*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=P_());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function R_(){return vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function C_(){return vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function P_(){return vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T_}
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
	`)}function I_(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){let f=d.mapping;if(f===Sr||f===ba)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Pa(p.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Sr||f===ba,_=f===Di||f===er;if(p||_){let g=n.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new _s(t)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(i===null&&(i=new _s(t)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,n.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Sr?d.mapping=Di:f===ba&&(d.mapping=er),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=n.get(f);p!==void 0&&(n.delete(f),p.dispose())}function u(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function L_(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let r=n(i);return r===null&&zn("WebGLRenderer: "+i+" extension not supported."),r}}}function D_(t,e,n,i){let r={},s=new WeakMap,a=new FinalizationRegistry(p=>delete r[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id],a.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,n.memory.geometries--}function c(p,_){return r[_.id]!==void 0||(_.addEventListener("dispose",o),r[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)e.update(_[g],t.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,E=g.count>=65535?$s:Ks,S=new E(Math.ceil(x/3)*6,1),A=S.array;if(_!==null){let y=_.array;m=_.version;for(let T=0,N=0;T<x;T+=3){let R=y[T+0],L=y[T+1],G=y[T+2];A[N++]=R,A[N++]=L,A[N++]=L,A[N++]=G,A[N++]=G,A[N++]=R}}else{m=g.version;for(let y=0,T=0;y<x;y+=3){let N=y+0,R=y+1,L=y+2;A[T++]=N,A[T++]=R,A[T++]=R,A[T++]=L,A[T++]=L,A[T++]=N}}S.version=m;let M=s.get(p);M&&e.remove(M),s.set(p,S)}function d(p){let _=s.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return s.get(p)}function f(){for(let p in r){let _=r[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function N_(t,e,n){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,s,u*a),n.update(d,i,1)}function c(u,d,f){f!==0&&(t.drawElementsInstanced(i,d,s,u*a,f),n.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];n.update(_,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function F_(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function U_(t,e,n){let i=new WeakMap,r=new Bt;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*A*4*u),y=new Ys(M,S,A,u);y.type=Vn,y.needsUpdate=!0;let T=E*4;for(let R=0;R<u;R++){let L=g[R],G=m[R],D=x[R],B=S*A*4*R;for(let W=0;W<L.count;W++){let J=W*T;f===!0&&(r.fromBufferAttribute(L,W),M[B+J+0]=r.x,M[B+J+1]=r.y,M[B+J+2]=r.z,M[B+J+3]=0),p===!0&&(r.fromBufferAttribute(G,W),M[B+J+4]=r.x,M[B+J+5]=r.y,M[B+J+6]=r.z,M[B+J+7]=0),_===!0&&(r.fromBufferAttribute(D,W),M[B+J+8]=r.x,M[B+J+9]=r.y,M[B+J+10]=r.z,M[B+J+11]=D.itemSize===4?r.w:1)}}d={count:u,texture:y,size:new ce(S,A)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",p),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function O_(t,e,n,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}var k_={[Sh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Th]:"CINEON_TONE_MAPPING",[xa]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Eh]:"CUSTOM_TONE_MAPPING"};function B_(t,e,n,i,r,s){let a=new Dn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Rn;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new jo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new je(h,u),f=new ga(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,x=null,E=[],S=!1,A=performance.now();this.setSize=function(M,y){a.setSize(M,y),o!==null&&o.setSize(M,y),l!==null&&l.setSize(M,y);for(let T=0;T<E.length;T++){let N=E[T];N.setSize&&N.setSize(M,y)}},this.setEffects=function(M){E=M,S=E.length>0&&E[0].isRenderPass===!0;let y=a.width,T=a.height;E.length>0&&o===null&&(o=new Dn(y,T,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(y,T,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let N=r===!0&&E.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ii(y,T),s===!0&&(c.format=gi,c.type=Tr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<E.length;R++){let L=E[R];L.setSize&&L.setSize(y,T),N&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(M,y){if(g||M.toneMapping===mi&&E.length===0)return!1;if(x=y,y!==null){let T=y.width,N=y.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return S===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=mi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=m,g=!0;let y=performance.now(),T=(y-A)/1e3;A=y;let N=a,R=o;for(let L=0;L<E.length;L++){let G=E[L];G.enabled!==!1&&(G.render(M,R,N,T),G.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},bt.getTransfer(p)===Pt&&(u.defines.SRGB_TRANSFER="");let L=k_[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,M.setRenderTarget(x),M.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Gf=new gn,Hf=new Ii(1,1),zf=new ta(1),Vf=new Ys,Wf=new zo,Xf=new ea,vf=[],xf=[],bf=new Float32Array(16),Sf=new Float32Array(9),Mf=new Float32Array(4);function xs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=vf[r];if(s===void 0&&(s=new Float32Array(r),vf[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function en(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function tn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function rc(t,e){let n=xf[e];n===void 0&&(n=new Int32Array(e),xf[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function G_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function H_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2fv(this.addr,e),tn(n,e)}}function z_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(en(n,e))return;t.uniform3fv(this.addr,e),tn(n,e)}}function V_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4fv(this.addr,e),tn(n,e)}}function W_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;Mf.set(i),t.uniformMatrix2fv(this.addr,!1,Mf),tn(n,i)}}function X_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;Sf.set(i),t.uniformMatrix3fv(this.addr,!1,Sf),tn(n,i)}}function q_(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(en(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),tn(n,e)}else{if(en(n,i))return;bf.set(i),t.uniformMatrix4fv(this.addr,!1,bf),tn(n,i)}}function Y_(t,e){let n=this.cache;e=Number(e),n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Z_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2iv(this.addr,e),tn(n,e)}}function J_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3iv(this.addr,e),tn(n,e)}}function K_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4iv(this.addr,e),tn(n,e)}}function $_(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function j_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(en(n,e))return;t.uniform2uiv(this.addr,e),tn(n,e)}}function Q_(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(en(n,e))return;t.uniform3uiv(this.addr,e),tn(n,e)}}function ev(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(en(n,e))return;t.uniform4uiv(this.addr,e),tn(n,e)}}function sc(t){return t.version===0&&(t.compareFunction=Bh,t.needsUpdate=!0),t}function tv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=sc(Hf):s=Gf,n.setTexture2D(e||s,r)}function nv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Wf,r)}function iv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=sc(zf):s=Xf,n.setTextureCube(e||s,r)}function rv(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Vf,r)}function sv(t){switch(t){case 5126:return G_;case 35664:return H_;case 35665:return z_;case 35666:return V_;case 35674:return W_;case 35675:return X_;case 35676:return q_;case 5124:case 35670:return Y_;case 35667:case 35671:return Z_;case 35668:case 35672:return J_;case 35669:case 35673:return K_;case 5125:return $_;case 36294:return j_;case 36295:return Q_;case 36296:return ev;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return nv;case 35680:case 36300:case 36308:case 36293:return iv;case 36289:case 36303:case 36311:case 36292:return rv}}function av(t,e){t.uniform1fv(this.addr,e)}function ov(t,e){let n=xs(e,this.size,2);t.uniform2fv(this.addr,n)}function lv(t,e){let n=xs(e,this.size,3);t.uniform3fv(this.addr,n)}function cv(t,e){let n=xs(e,this.size,4);t.uniform4fv(this.addr,n)}function hv(t,e){let n=xs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function uv(t,e){let n=xs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function dv(t,e){let n=xs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function fv(t,e){t.uniform1iv(this.addr,e)}function pv(t,e){t.uniform2iv(this.addr,e)}function mv(t,e){t.uniform3iv(this.addr,e)}function gv(t,e){t.uniform4iv(this.addr,e)}function yv(t,e){t.uniform1uiv(this.addr,e)}function _v(t,e){t.uniform2uiv(this.addr,e)}function vv(t,e){t.uniform3uiv(this.addr,e)}function xv(t,e){t.uniform4uiv(this.addr,e)}function bv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=sc(Hf):a=Gf;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Sv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Wf,s[a])}function Mv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=sc(zf):a=Xf;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function Tv(t,e,n){let i=this.cache,r=e.length,s=rc(n,r);en(i,s)||(t.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Vf,s[a])}function Ev(t){switch(t){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return yv;case 36294:return _v;case 36295:return vv;case 36296:return xv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Mv;case 36289:case 36303:case 36311:case 36292:return Tv}}var Kh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=sv(n.type)}},$h=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Ev(n.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,n[o.id],i)}}},Yh=/(\w+)(\])?(\[|\.)?/g;function Tf(t,e){t.seq.push(e),t.map[e.id]=e}function wv(t,e,n){let i=t.name,r=i.length;for(Yh.lastIndex=0;;){let s=Yh.exec(i),a=Yh.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Tf(n,c===void 0?new Kh(o,t,e):new $h(o,t,e));break}else{let u=n.map[o];u===void 0&&(u=new jh(o),Tf(n,u)),n=u}}}var ys=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);wv(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){let o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in n&&i.push(a)}return i}};function Ef(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Av=37297,Rv=0;function Cv(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var wf=new lt;function Pv(t){bt._getMatrix(wf,bt.workingColorSpace,t);let e=`mat3( ${wf.elements.map(n=>n.toFixed(4))} )`;switch(bt.getTransfer(t)){case Xs:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Af(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Cv(t.getShaderSource(e),o)}else return s}function Iv(t,e){let n=Pv(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lv={[Sh]:"Linear",[Mh]:"Reinhard",[Th]:"Cineon",[xa]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[Eh]:"Custom"};function Dv(t,e){let n=Lv[e];return n===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ec=new F;function Nv(){bt.getLuminanceCoefficients(ec);let t=ec.x.toFixed(4),e=ec.y.toFixed(4),n=ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fv(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function Uv(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Ov(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),a=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ca(t){return t!==""}function Rf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qh(t){return t.replace(kv,Bv)}function Bv(t,e){let n=pt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qh(n)}var Gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(t){return t.replace(Gv,Hv)}function Hv(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function If(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}var zv={[va]:"SHADOWMAP_TYPE_PCF",[ps]:"SHADOWMAP_TYPE_VSM"};function Vv(t){return zv[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wv={[er]:"ENVMAP_MODE_REFRACTION"};function Xv(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Wv[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qv={[bh]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Vd]:"ENVMAP_BLENDING_ADD"};function Yv(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":qv[t.combine]||"ENVMAP_BLENDING_NONE"}function Zv(t,e,n,i){let r=t.getContext(),s=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Vv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Xv(n),u=Yv(n),d=Fv(n),f=Uv(s),p=r.createProgram(),_,g,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ca).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(Ca).join(`
`),g.length>0&&(g+=`
`)):(_=[If(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),g=[If(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==mi?"#define TONE_MAPPING":"",n.toneMapping!==mi?pt.tonemapping_pars_fragment:"",n.toneMapping!==mi?Dv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pt.colorspace_pars_fragment,Iv("linearToOutputTexel",n.outputColorSpace),Nv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ca).join(`
`)),a=Qh(a),a=Rf(a,n),a=Cf(a,n),o=Qh(o),o=Rf(o,n),o=Cf(o,n),a=Pf(a),o=Pf(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",n.glslVersion===Hh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Hh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+a,E=m+g+o,S=Ef(r,r.VERTEX_SHADER,x),A=Ef(r,r.FRAGMENT_SHADER,E);r.attachShader(p,S),r.attachShader(p,A),n.index0AttributeName!==void 0?r.bindAttribLocation(p,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function M(R){if(t.debug.checkShaderErrors){let L=r.getProgramInfoLog(p)||"",G=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(A)||"",B=L.trim(),W=G.trim(),J=D.trim(),z=!0,ie=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,p,S,A);else{let q=Af(r,S,"vertex"),re=Af(r,A,"fragment");et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+q+`
`+re)}else B!==""?nt("WebGLProgram: Program Info Log:",B):(W===""||J==="")&&(ie=!1);ie&&(R.diagnostics={runnable:z,programLog:B,vertexShader:{log:W,prefix:_},fragmentShader:{log:J,prefix:g}})}r.deleteShader(S),r.deleteShader(A),y=new ys(r,p),T=Ov(r,p)}let y;this.getUniforms=function(){return y===void 0&&M(this),y};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=r.getProgramParameter(p,Av)),N},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Rv++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}var Jv=0,eu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){let r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new tu(e),n.set(e,i)),i}},tu=class{constructor(e){this.id=Jv++,this.code=e,this.usedTimes=0}};function Kv(t){return t===tr||t===wa||t===Aa}function $v(t,e,n,i,r,s){let a=new rs,o=new eu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,T,N,R,L,G){let D=R.fog,B=L.geometry,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,J=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=e.get(y.envMap||W,J),ie=d[y.type],q=i.precision;y.precision!==null&&(q=i.getMaxPrecision(y.precision),q!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",q,"instead."));let re=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=re!==void 0?re.length:0,Ae=0;B.morphAttributes.position!==void 0&&(Ae=1),B.morphAttributes.normal!==void 0&&(Ae=2),B.morphAttributes.color!==void 0&&(Ae=3);let $e,$,xe,Ne;if(ie){let Ee=_i[ie];$e=Ee.vertexShader,$=Ee.fragmentShader}else{$e=y.vertexShader,$=y.fragmentShader;let Ee=o.getVertexShaderStage(y),ct=o.getFragmentShaderStage(y);o.update(y,Ee,ct),xe=Ee.id,Ne=ct.id}let Ve=t.getRenderTarget(),be=t.state.buffers.depth.getReversed(),Oe=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,qe=!!y.map,ut=!!y.matcap,mt=!!z,te=mt&&z.isPMREMTexture===!0,me=!!y.aoMap,ue=!!y.lightMap,Le=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,it=!!y.displacementMap,O=!!y.emissiveMap,oe=!!y.metalnessMap,we=!!y.roughnessMap,Ge=y.anisotropy>0,P=y.clearcoat>0,dt=y.diffuseRoughness>0,tt=y.dispersion>0,_t=y.retroreflectivity>0,le=y.iridescence>0,Tt=y.sheen>0,ke=y.transmission>0,We=Ge&&!!y.anisotropyMap,w=P&&!!y.clearcoatMap,v=P&&!!y.clearcoatNormalMap,k=P&&!!y.clearcoatRoughnessMap,se=dt&&!!y.diffuseRoughnessMap,j=le&&!!y.iridescenceMap,fe=le&&!!y.iridescenceThicknessMap,ye=Tt&&!!y.sheenColorMap,Y=Tt&&!!y.sheenRoughnessMap,Z=!!y.specularMap,ge=!!y.specularColorMap,De=!!y.specularIntensityMap,C=ke&&!!y.transmissionMap,U=ke&&!!y.thicknessMap,K=!!y.gradientMap,ne=!!y.alphaMap,de=y.alphaTest>0,ve=!!y.alphaHash,He=!!y.extensions,ae=mi;y.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(ae=t.toneMapping);let at=te?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Se={shaderID:ie,shaderType:y.type,shaderName:y.name,vertexShader:$e,fragmentShader:$,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:q,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&L.instanceColor!==null,instancingMorph:Oe&&L.morphTexture!==null,outputColorSpace:Ve===null?t.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:ut,envMap:mt,envMapMode:mt&&z.mapping,envMapPMREM:te,envMapMaxLod:te?at.length-1:null,envMapSize:te?at[0].width:null,aoMap:me,lightMap:ue,bumpMap:Le,normalMap:_e,displacementMap:it,emissiveMap:O,normalMapObjectSpace:_e&&y.normalMapType===qd,normalMapTangentSpace:_e&&y.normalMapType===Kl,packedNormalMap:_e&&y.normalMapType===Kl&&Kv(y.normalMap.format),metalnessMap:oe,roughnessMap:we,anisotropy:Ge,anisotropyMap:We,clearcoat:P,clearcoatMap:w,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:dt,diffuseRoughnessMap:se,dispersion:tt,retroreflection:_t,iridescence:le,iridescenceMap:j,iridescenceThicknessMap:fe,sheen:Tt,sheenColorMap:ye,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:ge,specularIntensityMap:De,transmission:ke,transmissionMap:C,thicknessMap:U,gradientMap:K,opaque:y.transparent===!1&&y.blending===ms&&y.alphaToCoverage===!1,alphaMap:ne,alphaTest:de,alphaHash:ve,combine:y.combine,mapUv:qe&&f(y.map.channel),aoMapUv:me&&f(y.aoMap.channel),lightMapUv:ue&&f(y.lightMap.channel),bumpMapUv:Le&&f(y.bumpMap.channel),normalMapUv:_e&&f(y.normalMap.channel),displacementMapUv:it&&f(y.displacementMap.channel),emissiveMapUv:O&&f(y.emissiveMap.channel),metalnessMapUv:oe&&f(y.metalnessMap.channel),roughnessMapUv:we&&f(y.roughnessMap.channel),anisotropyMapUv:We&&f(y.anisotropyMap.channel),clearcoatMapUv:w&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:fe&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(y.sheenRoughnessMap.channel),specularMapUv:Z&&f(y.specularMap.channel),specularColorMapUv:ge&&f(y.specularColorMap.channel),specularIntensityMapUv:De&&f(y.specularIntensityMap.channel),transmissionMapUv:C&&f(y.transmissionMap.channel),thicknessMapUv:U&&f(y.thicknessMap.channel),alphaMapUv:ne&&f(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||Ge),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!B.attributes.uv&&(qe||ne),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ae,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:t.shadowMap.enabled&&N.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&bt.getTransfer(y.map.colorSpace)===Pt,decodeVideoTextureEmissive:O&&y.emissiveMap.isVideoTexture===!0&&bt.getTransfer(y.emissiveMap.colorSpace)===Pt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Un,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:He&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&y.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function _(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)T.push(N),T.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(g(T,y),m(T,y)),T.push(y.customProgramCacheKey),T.join()}function g(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapPMREM),y.push(T.envMapMaxLod),y.push(T.envMapSize),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.diffuseRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.numSunLights),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numSunLightShadows),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbeGrids),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function m(y,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let T=d[y.type],N;if(T){let R=_i[T];N=df.clone(R.uniforms)}else N=y.uniforms;return N}function E(y,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new Zv(t,T,y,r),c.push(N),h.set(T,N)),N}function S(y){if(--y.usedTimes===0){let T=c.indexOf(y);c[T]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:M}}function jv(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Qv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Lf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Df(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let x=t[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},t[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=m),e++,x}function l(d,f,p,_,g,m,x){x.reversedDepth===!0&&(g=-g);let E=o(d,f,p,_,g,m);p.transmission>0?i.push(E):p.transparent===!0?r.push(E):n.push(E)}function c(d,f,p,_,g,m){let x=o(d,f,p,_,g,m);p.transmission>0?i.unshift(x):p.transparent===!0?r.unshift(x):n.unshift(x)}function h(d,f){n.length>1&&n.sort(d||Qv),i.length>1&&i.sort(f||Lf),r.length>1&&r.sort(f||Lf)}function u(){for(let d=e,f=t.length;d<f;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function ex(){let t=new WeakMap;function e(i,r){let s=t.get(i),a;return s===void 0?(a=new Df,t.set(i,[a])):r>=s.length?(a=new Df,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function tx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new ot};break;case"SpotLight":n={position:new F,direction:new F,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":n={color:new ot,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function nx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var ix=0;function rx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function sx(t){let e=new tx,n=nx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new Nt,a=new Nt;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,x=0,E=0,S=0,A=0,M=0,y=0,T=0,N=0;c.sort(rx);for(let L=0,G=c.length;L<G;L++){let D=c[L],B=D.color,W=D.intensity,J=D.distance,z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===tr?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*W,u+=B.g*W,d+=B.b*W;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=re,i.sunShadowMap[p]=z;let pe=q.getViewportCount();for(let Ae=0;Ae<pe;Ae++)i.sunShadowMatrix[_+Ae]=q.getMatrix(Ae),i.sunShadowCascade[_+Ae]=q._cascadeData[Ae];_+=pe,p++}i.sun[f]=ie,f++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,i.directionalShadow[g]=re,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=D.shadow.matrix,A++}i.directional[g]=ie,g++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(B).multiplyScalar(W),ie.distance=J,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,i.spot[x]=ie;let q=D.shadow;if(D.map&&(i.spotLightMap[T]=D.map,T++,q.updateMatrices(D),D.castShadow&&N++),i.spotLightMatrix[x]=q.matrix,D.castShadow){let re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,i.spotShadow[x]=re,i.spotShadowMap[x]=z,y++}x++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(B).multiplyScalar(W),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),i.rectArea[E]=ie,E++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let q=D.shadow,re=n.get(D);re.shadowIntensity=q.intensity,re.shadowBias=q.bias,re.shadowNormalBias=q.normalBias,re.shadowRadius=q.radius,re.shadowMapSize=q.mapSize,re.shadowCameraNear=q.camera.near,re.shadowCameraFar=q.camera.far,i.pointShadow[m]=re,i.pointShadowMap[m]=z,i.pointShadowMatrix[m]=D.shadow.matrix,M++}i.point[m]=ie,m++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar(W),ie.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[S]=ie,S++}}E>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==y||R.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=x,i.rectArea.length=E,i.point.length=m,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=x,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=y,R.numSpotMaps=T,i.version=ix++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let A=i.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),u++}else if(S.isDirectionalLight){let A=i.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),d++}else if(S.isSpotLight){let A=i.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Nf(t){let e=new sx(t),n=[],i=[],r=[];function s(u){h.camera=u,n.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ax(t){let e=new WeakMap;function n(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Nf(t),e.set(r,[o])):s>=a.length?(o=new Nf(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var ox=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`,cx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],hx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ff=new Nt,Ra=new F,Zh=new F;function ux(t,e,n){let i=new Xi,r=new ce,s=new ce,a=new Bt,o=new Qo,l=new el,c={},h=n.maxTextureSize,u={[Qi]:wn,[wn]:Qi,[Un]:Un},d=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:ox,fragmentShader:lx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rn;p.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new je(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=va;let m=this.type;this.render=function(M,y,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===dl&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=va);let N=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),G=t.state;G.setBlending(vr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=m!==this.type;D&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(W=>W.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,W=M.length;B<W;B++){let J=M[B],z=J.shadow;if(z===void 0){nt("WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ie=z.getFrameExtents();r.multiply(ie),s.copy(z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ie.x),r.x=s.x*ie.x,z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ie.y),r.y=s.y*ie.y,z.mapSize.y=s.y));let q=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=q,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ps){if(J.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Dn(r.x,r.y,{format:tr,type:ni,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),z.map.texture.name=J.name+".shadowMap",z.map.depthTexture=new Ii(r.x,r.y,Vn),z.map.depthTexture.name=J.name+".shadowMapDepth",z.map.depthTexture.format=hi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt}else J.isPointLight?(z.map=new Pa(r.x),z.map.depthTexture=new ta(r.x,ti)):(z.map=new Dn(r.x,r.y),z.map.depthTexture=new Ii(r.x,r.y,ti)),z.map.depthTexture.name=J.name+".shadowMap",z.map.depthTexture.format=hi,this.type===va?(z.map.depthTexture.compareFunction=q?kh:Oh,z.map.depthTexture.minFilter=Tn,z.map.depthTexture.magFilter=Tn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Xt,z.map.depthTexture.magFilter=Xt);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);let re=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();J.isPointLight!==!0&&z.updateMatrices(J,T);let pe=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:T.layers;for(let Ae=0;Ae<re;Ae++){let $e=z.getCamera(Ae);if(J.isPointLight){let $=z.camera,xe=z.matrix,Ne=J.distance||$.far;Ne!==$.far&&($.far=Ne,$.updateProjectionMatrix()),Ra.setFromMatrixPosition(J.matrixWorld),$.position.copy(Ra),Zh.copy($.position),Zh.add(cx[Ae]),$.up.copy(hx[Ae]),$.lookAt(Zh),$.updateMatrixWorld(),xe.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Ff.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ff,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,Ae),t.clear();else{Ae===0&&(t.setRenderTarget(z.map),t.clear());let $=z.getViewport(Ae);a.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),G.viewport(a)}i=z.getFrustum(Ae),S(y,T,$e,J,pe,this.type)}z.isPointLightShadow!==!0&&this.type===ps&&x(z,T),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,t.setRenderTarget(N,R,L)};function x(M,y){let T=e.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Dn(r.x,r.y,{format:tr,type:ni}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,t.setRenderTarget(M.mapPass),t.clear(),t.renderBufferDirect(y,null,T,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,t.setRenderTarget(M.map),t.clear(),t.renderBufferDirect(y,null,T,f,_,null)}function E(M,y,T,N){let R=null,L=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=T.isPointLight===!0?l:o,t.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let G=R.uuid,D=y.uuid,B=c[G];B===void 0&&(B={},c[G]=B);let W=B[D];W===void 0&&(W=R.clone(),B[D]=W,y.addEventListener("dispose",A)),R=W}if(R.visible=y.visible,R.wireframe=y.wireframe,N===ps?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=t.properties.get(R);G.light=T}return R}function S(M,y,T,N,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===ps)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let B=e.update(M),W=M.material;if(Array.isArray(W)){let J=B.groups;for(let z=0,ie=J.length;z<ie;z++){let q=J[z],re=W[q.materialIndex];if(re&&re.visible){let pe=E(M,re,N,L);M.onBeforeShadow(t,M,y,T,B,pe,q),t.renderBufferDirect(T,null,B,pe,M,q),M.onAfterShadow(t,M,y,T,B,pe,q)}}}else if(W.visible){let J=E(M,W,N,L);M.onBeforeShadow(t,M,y,T,B,J,null),t.renderBufferDirect(T,null,B,J,M,null),M.onAfterShadow(t,M,y,T,B,J,null)}}let D=M.children;for(let B=0,W=D.length;B<W;B++)S(D[B],y,T,N,R,L)}function A(M){M.target.removeEventListener("dispose",A);for(let T in c){let N=c[T],R=M.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function dx(t,e){function n(){let C=!1,U=new Bt,K=null,ne=new Bt(0,0,0,0);return{setMask:function(de){K!==de&&!C&&(t.colorMask(de,de,de,de),K=de)},setLocked:function(de){C=de},setClear:function(de,ve,He,ae,at){at===!0&&(de*=ae,ve*=ae,He*=ae),U.set(de,ve,He,ae),ne.equals(U)===!1&&(t.clearColor(de,ve,He,ae),ne.copy(U))},reset:function(){C=!1,K=null,ne.set(-1,0,0,0)}}}function i(){let C=!1,U=!1,K=null,ne=null,de=null;return{setReversed:function(ve){if(U!==ve){let He=e.get("EXT_clip_control");ve?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),U=ve;let ae=de;de=null,this.setClear(ae)}},getReversed:function(){return U},setTest:function(ve){ve?be(t.DEPTH_TEST):Oe(t.DEPTH_TEST)},setMask:function(ve){K!==ve&&!C&&(t.depthMask(ve),K=ve)},setFunc:function(ve){if(U&&(ve=nf[ve]),ne!==ve){switch(ve){case Co:t.depthFunc(t.NEVER);break;case Po:t.depthFunc(t.ALWAYS);break;case Io:t.depthFunc(t.LESS);break;case Qr:t.depthFunc(t.LEQUAL);break;case Lo:t.depthFunc(t.EQUAL);break;case Do:t.depthFunc(t.GEQUAL);break;case No:t.depthFunc(t.GREATER);break;case Fo:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ne=ve}},setLocked:function(ve){C=ve},setClear:function(ve){de!==ve&&(de=ve,U&&(ve=1-ve),t.clearDepth(ve))},reset:function(){C=!1,K=null,ne=null,de=null,U=!1}}}function r(){let C=!1,U=null,K=null,ne=null,de=null,ve=null,He=null,ae=null,at=null;return{setTest:function(Se){C||(Se?be(t.STENCIL_TEST):Oe(t.STENCIL_TEST))},setMask:function(Se){U!==Se&&!C&&(t.stencilMask(Se),U=Se)},setFunc:function(Se,Ee,ct){(K!==Se||ne!==Ee||de!==ct)&&(t.stencilFunc(Se,Ee,ct),K=Se,ne=Ee,de=ct)},setOp:function(Se,Ee,ct){(ve!==Se||He!==Ee||ae!==ct)&&(t.stencilOp(Se,Ee,ct),ve=Se,He=Ee,ae=ct)},setLocked:function(Se){C=Se},setClear:function(Se){at!==Se&&(t.clearStencil(Se),at=Se)},reset:function(){C=!1,U=null,K=null,ne=null,de=null,ve=null,He=null,ae=null,at=null}}}let s=new n,a=new i,o=new r,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,E=null,S=null,A=null,M=null,y=null,T=new ot(0,0,0),N=0,R=!1,L=null,G=null,D=null,B=null,W=null,J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,ie=0,q=t.getParameter(t.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),z=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),z=ie>=2);let re=null,pe={},Ae=t.getParameter(t.SCISSOR_BOX),$e=t.getParameter(t.VIEWPORT),$=new Bt().fromArray(Ae),xe=new Bt().fromArray($e);function Ne(C,U,K,ne){let de=new Uint8Array(4),ve=t.createTexture();t.bindTexture(C,ve),t.texParameteri(C,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(C,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let He=0;He<K;He++)C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY?t.texImage3D(U,0,t.RGBA,1,1,ne,0,t.RGBA,t.UNSIGNED_BYTE,de):t.texImage2D(U+He,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,de);return ve}let Ve={};Ve[t.TEXTURE_2D]=Ne(t.TEXTURE_2D,t.TEXTURE_2D,1),Ve[t.TEXTURE_CUBE_MAP]=Ne(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[t.TEXTURE_2D_ARRAY]=Ne(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ve[t.TEXTURE_3D]=Ne(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(t.DEPTH_TEST),a.setFunc(Qr),_e(!1),it(gh),be(t.CULL_FACE),ue(vr);function be(C){h[C]!==!0&&(t.enable(C),h[C]=!0)}function Oe(C){h[C]!==!1&&(t.disable(C),h[C]=!1)}function At(C,U){return C===t.FRAMEBUFFER?d[t.DRAW_FRAMEBUFFER]===U&&d[t.READ_FRAMEBUFFER]===U?!1:(t.bindFramebuffer(t.FRAMEBUFFER,U),d[t.DRAW_FRAMEBUFFER]=U,d[t.READ_FRAMEBUFFER]=U,!0):d[C]===U?!1:(t.bindFramebuffer(C,U),d[C]=U,!0)}function qe(C){return C===t.FRAMEBUFFER&&(C=t.DRAW_FRAMEBUFFER),d[C]||null}function ut(C,U){let K=p,ne=!1;if(C){K=f.get(U),K===void 0&&(K=[],f.set(U,K));let de=C.textures;if(K.length!==de.length||K[0]!==t.COLOR_ATTACHMENT0){for(let ve=0,He=de.length;ve<He;ve++)K[ve]=t.COLOR_ATTACHMENT0+ve;K.length=de.length,ne=!0}}else K[0]!==t.BACK&&(K[0]=t.BACK,ne=!0);ne&&t.drawBuffers(K)}function mt(C){return _!==C?(t.useProgram(C),_=C,!0):!1}let te={[br]:t.FUNC_ADD,[Ed]:t.FUNC_SUBTRACT,[wd]:t.FUNC_REVERSE_SUBTRACT};te[Ad]=t.MIN,te[Rd]=t.MAX;let me={[Cd]:t.ZERO,[Pd]:t.ONE,[Id]:t.SRC_COLOR,[vh]:t.SRC_ALPHA,[Od]:t.SRC_ALPHA_SATURATE,[Fd]:t.DST_COLOR,[Dd]:t.DST_ALPHA,[Ld]:t.ONE_MINUS_SRC_COLOR,[xh]:t.ONE_MINUS_SRC_ALPHA,[Ud]:t.ONE_MINUS_DST_COLOR,[Nd]:t.ONE_MINUS_DST_ALPHA,[kd]:t.CONSTANT_COLOR,[Bd]:t.ONE_MINUS_CONSTANT_COLOR,[Gd]:t.CONSTANT_ALPHA,[Hd]:t.ONE_MINUS_CONSTANT_ALPHA};function ue(C,U,K,ne,de,ve,He,ae,at,Se){if(C===vr){g===!0&&(Oe(t.BLEND),g=!1);return}if(g===!1&&(be(t.BLEND),g=!0),C!==Td){if(C!==m||Se!==R){if((x!==br||A!==br)&&(t.blendEquation(t.FUNC_ADD),x=br,A=br),Se)switch(C){case ms:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xr:t.blendFunc(t.ONE,t.ONE);break;case yh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case _h:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:et("WebGLState: Invalid blending: ",C);break}else switch(C){case ms:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case xr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case yh:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",C);break}E=null,S=null,M=null,y=null,T.set(0,0,0),N=0,m=C,R=Se}return}de=de||U,ve=ve||K,He=He||ne,(U!==x||de!==A)&&(t.blendEquationSeparate(te[U],te[de]),x=U,A=de),(K!==E||ne!==S||ve!==M||He!==y)&&(t.blendFuncSeparate(me[K],me[ne],me[ve],me[He]),E=K,S=ne,M=ve,y=He),(ae.equals(T)===!1||at!==N)&&(t.blendColor(ae.r,ae.g,ae.b,at),T.copy(ae),N=at),m=C,R=!1}function Le(C,U){C.side===Un?Oe(t.CULL_FACE):be(t.CULL_FACE);let K=C.side===wn;U&&(K=!K),_e(K),C.blending===ms&&C.transparent===!1?ue(vr):ue(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),s.setMask(C.colorWrite);let ne=C.stencilWrite;o.setTest(ne),ne&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),oe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?be(t.SAMPLE_ALPHA_TO_COVERAGE):Oe(t.SAMPLE_ALPHA_TO_COVERAGE)}function _e(C){L!==C&&(C?t.frontFace(t.CW):t.frontFace(t.CCW),L=C)}function it(C){C!==Sd?(be(t.CULL_FACE),C!==G&&(C===gh?t.cullFace(t.BACK):C===Md?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Oe(t.CULL_FACE),G=C}function O(C){C!==D&&(z&&t.lineWidth(C),D=C)}function oe(C,U,K){C?(be(t.POLYGON_OFFSET_FILL),(B!==U||W!==K)&&(B=U,W=K,a.getReversed()&&(U=-U,K=-K),t.polygonOffset(U,K))):Oe(t.POLYGON_OFFSET_FILL)}function we(C){C?be(t.SCISSOR_TEST):Oe(t.SCISSOR_TEST)}function Ge(C){C===void 0&&(C=t.TEXTURE0+J-1),re!==C&&(t.activeTexture(C),re=C)}function P(C,U,K){K===void 0&&(re===null?K=t.TEXTURE0+J-1:K=re);let ne=pe[K];ne===void 0&&(ne={type:void 0,texture:void 0},pe[K]=ne),(ne.type!==C||ne.texture!==U)&&(re!==K&&(t.activeTexture(K),re=K),t.bindTexture(C,U||Ve[C]),ne.type=C,ne.texture=U)}function dt(){let C=pe[re];C!==void 0&&C.type!==void 0&&(t.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function tt(){try{t.compressedTexImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function le(){try{t.texSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function Tt(){try{t.texSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function ke(){try{t.compressedTexSubImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function We(){try{t.compressedTexSubImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function w(){try{t.texStorage2D(...arguments)}catch(C){et("WebGLState:",C)}}function v(){try{t.texStorage3D(...arguments)}catch(C){et("WebGLState:",C)}}function k(){try{t.texImage2D(...arguments)}catch(C){et("WebGLState:",C)}}function se(){try{t.texImage3D(...arguments)}catch(C){et("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:t.getParameter(C)}function fe(C,U){u[C]!==U&&(t.pixelStorei(C,U),u[C]=U)}function ye(C){$.equals(C)===!1&&(t.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function Y(C){xe.equals(C)===!1&&(t.viewport(C.x,C.y,C.z,C.w),xe.copy(C))}function Z(C,U){let K=c.get(U);K===void 0&&(K=new WeakMap,c.set(U,K));let ne=K.get(C);ne===void 0&&(ne=t.getUniformBlockIndex(U,C.name),t.uniformBlockBinding(U,ne,ne),K.set(C,ne))}function ge(C,U,K){let de=c.get(U).get(C);l[de]!==K&&(t.bindBufferBase(t.UNIFORM_BUFFER,de,K),l[de]=K)}function De(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,pe={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,E=null,S=null,A=null,M=null,y=null,T=new ot(0,0,0),N=0,R=!1,L=null,G=null,D=null,B=null,W=null,$.set(0,0,t.canvas.width,t.canvas.height),xe.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:be,disable:Oe,bindFramebuffer:At,getBoundFramebuffer:qe,drawBuffers:ut,useProgram:mt,setBlending:ue,setMaterial:Le,setFlipSided:_e,setCullFace:it,setLineWidth:O,setPolygonOffset:oe,setScissorTest:we,activeTexture:Ge,bindTexture:P,unbindTexture:dt,compressedTexImage2D:tt,compressedTexImage3D:_t,texImage2D:k,texImage3D:se,pixelStorei:fe,getParameter:j,updateUBOMapping:Z,uniformBlockBinding:ge,texStorage2D:w,texStorage3D:v,texSubImage2D:le,texSubImage3D:Tt,compressedTexSubImage2D:ke,compressedTexSubImage3D:We,scissor:ye,viewport:Y,reset:De}}function fx(t,e,n,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(w=>p.delete(w)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,v){return g?new OffscreenCanvas(w,v):ts("canvas")}function x(w,v,k){let se=1,j=We(w);if((j.width>k||j.height>k)&&(se=k/Math.max(j.width,j.height)),se<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let fe=Math.floor(se*j.width),ye=Math.floor(se*j.height);d===void 0&&(d=m(fe,ye));let Y=v?m(fe,ye):d;return Y.width=fe,Y.height=ye,Y.getContext("2d").drawImage(w,0,0,fe,ye),nt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+fe+"x"+ye+")."),Y}else return"data"in w&&nt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function E(w){return w.type===Vn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function S(w){t.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?t.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(w,v,k,se,j,fe=!1){if(w!==null){if(t[w]!==void 0)return t[w];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ye;se&&(ye=e.get("EXT_texture_norm16"),ye||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===t.RED&&(k===t.FLOAT&&(Y=t.R32F),k===t.HALF_FLOAT&&(Y=t.R16F),k===t.UNSIGNED_BYTE&&(Y=t.R8),k===t.UNSIGNED_SHORT&&ye&&(Y=ye.R16_EXT),k===t.SHORT&&ye&&(Y=ye.R16_SNORM_EXT)),v===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(Y=t.R8UI),k===t.UNSIGNED_SHORT&&(Y=t.R16UI),k===t.UNSIGNED_INT&&(Y=t.R32UI),k===t.BYTE&&(Y=t.R8I),k===t.SHORT&&(Y=t.R16I),k===t.INT&&(Y=t.R32I)),v===t.RG&&(k===t.FLOAT&&(Y=t.RG32F),k===t.HALF_FLOAT&&(Y=t.RG16F),k===t.UNSIGNED_BYTE&&(Y=t.RG8),k===t.UNSIGNED_SHORT&&ye&&(Y=ye.RG16_EXT),k===t.SHORT&&ye&&(Y=ye.RG16_SNORM_EXT)),v===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(Y=t.RG8UI),k===t.UNSIGNED_SHORT&&(Y=t.RG16UI),k===t.UNSIGNED_INT&&(Y=t.RG32UI),k===t.BYTE&&(Y=t.RG8I),k===t.SHORT&&(Y=t.RG16I),k===t.INT&&(Y=t.RG32I)),v===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(Y=t.RGB8UI),k===t.UNSIGNED_SHORT&&(Y=t.RGB16UI),k===t.UNSIGNED_INT&&(Y=t.RGB32UI),k===t.BYTE&&(Y=t.RGB8I),k===t.SHORT&&(Y=t.RGB16I),k===t.INT&&(Y=t.RGB32I)),v===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(Y=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(Y=t.RGBA16UI),k===t.UNSIGNED_INT&&(Y=t.RGBA32UI),k===t.BYTE&&(Y=t.RGBA8I),k===t.SHORT&&(Y=t.RGBA16I),k===t.INT&&(Y=t.RGBA32I)),v===t.RGB&&(k===t.UNSIGNED_SHORT&&ye&&(Y=ye.RGB16_EXT),k===t.SHORT&&ye&&(Y=ye.RGB16_SNORM_EXT),k===t.UNSIGNED_INT_5_9_9_9_REV&&(Y=t.RGB9_E5),k===t.UNSIGNED_INT_10F_11F_11F_REV&&(Y=t.R11F_G11F_B10F)),v===t.RGBA){let Z=fe?Xs:bt.getTransfer(j);k===t.FLOAT&&(Y=t.RGBA32F),k===t.HALF_FLOAT&&(Y=t.RGBA16F),k===t.UNSIGNED_BYTE&&(Y=Z===Pt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT&&ye&&(Y=ye.RGBA16_EXT),k===t.SHORT&&ye&&(Y=ye.RGBA16_SNORM_EXT),k===t.UNSIGNED_SHORT_4_4_4_4&&(Y=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(Y=t.RGB5_A1)}return(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(w,v){let k;return w?v===null||v===ti||v===Tr?k=t.DEPTH24_STENCIL8:v===Vn?k=t.DEPTH32F_STENCIL8:v===gs&&(k=t.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ti||v===Tr?k=t.DEPTH_COMPONENT24:v===Vn?k=t.DEPTH_COMPONENT32F:v===gs&&(k=t.DEPTH_COMPONENT16),k}function T(w,v){return E(w)===!0||w.isFramebufferTexture&&w.minFilter!==Xt&&w.minFilter!==Tn?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function N(w){let v=new WeakRef(w);i.get(w).__ref=v,p.add(v),_.register(w,v,v)}function R(w){let v=i.get(w).__ref;v!==void 0&&(p.delete(v),_.unregister(v))}function L(w){D(w.target)}function G(w){B(w.target)}function D(w){w.removeEventListener("dispose",L),R(w),J(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function B(w){w.removeEventListener("dispose",G),R(w),ie(w)}function W(){for(let w of p){let v=w.deref();v!==void 0&&(v.isRenderTarget===!0?B(v):D(v))}p.clear(),u.clear()}function J(w){let v=i.get(w);if(v.__webglInit===void 0)return;let k=w.source,se=f.get(k);if(se){let j=se[v.__cacheKey];j.usedTimes--,j.usedTimes===0&&z(w),Object.keys(se).length===0&&f.delete(k)}i.remove(w)}function z(w){let v=i.get(w);t.deleteTexture(v.__webglTexture);let k=w.source,se=f.get(k);delete se[v.__cacheKey],a.memory.textures--}function ie(w){let v=i.get(w);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=w.depthTexture;if(k&&k.renderTarget===w&&D(k),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let fe=0;fe<v.__webglFramebuffer[j].length;fe++)t.deleteFramebuffer(v.__webglFramebuffer[j][fe]);else t.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)t.deleteFramebuffer(v.__webglFramebuffer[j]);else t.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&t.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&t.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&t.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&t.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let se=w.textures;for(let j=0,fe=se.length;j<fe;j++){let ye=i.get(se[j]);ye.__webglTexture&&(t.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(se[j])}i.remove(w)}let q=0;function re(){q=0}function pe(){return q}function Ae(w){q=w}function $e(){let w=q;return w>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,w}function $(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.mipmapsAutoUpdate),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function xe(w,v){let k=i.get(w);if(w.isVideoTexture&&Tt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let se=w.image;if(se===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ue(k,w,v);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+v)}function Ne(w,v){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ue(k,w,v);return}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+v)}function Ve(w,v){let k=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){ue(k,w,v);return}n.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+v)}function be(w,v){let k=i.get(w);if(w.version>0&&k.__version!==w.version){Le(k,w,v);return}n.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+v)}let Oe={[Uo]:t.REPEAT,[ci]:t.CLAMP_TO_EDGE,[Oo]:t.MIRRORED_REPEAT},At={[Xt]:t.NEAREST,[fl]:t.NEAREST_MIPMAP_NEAREST,[Ch]:t.NEAREST_MIPMAP_LINEAR,[Tn]:t.LINEAR,[Wd]:t.LINEAR_MIPMAP_NEAREST,[Mr]:t.LINEAR_MIPMAP_LINEAR},qe={[Zd]:t.NEVER,[Bh]:t.ALWAYS,[Jd]:t.LESS,[Oh]:t.LEQUAL,[Kd]:t.EQUAL,[kh]:t.GEQUAL,[$d]:t.GREATER,[jd]:t.NOTEQUAL};function ut(w,v){let k=v.magFilter,se=v.minFilter;if(v.type===Vn&&v.format!==hi&&v.format!==gi&&e.has("OES_texture_float_linear")===!1&&((k!==Xt||se!==Xt&&se!==fl)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Xt,se=se!==Xt&&se!==Tn&&v.mipmaps.length>0?fl:Xt),t.texParameteri(w,t.TEXTURE_WRAP_S,Oe[v.wrapS]),t.texParameteri(w,t.TEXTURE_WRAP_T,Oe[v.wrapT]),(w===t.TEXTURE_3D||w===t.TEXTURE_2D_ARRAY)&&t.texParameteri(w,t.TEXTURE_WRAP_R,Oe[v.wrapR]),t.texParameteri(w,t.TEXTURE_MAG_FILTER,At[k]),t.texParameteri(w,t.TEXTURE_MIN_FILTER,At[se]),v.compareFunction&&(t.texParameteri(w,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(w,t.TEXTURE_COMPARE_FUNC,qe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==Ch&&v.minFilter!==Mr||v.type===Vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");t.texParameterf(w,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function mt(w,v){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",L),N(v));let se=v.source,j=f.get(se);j===void 0&&(j={},f.set(se,j));let fe=$(v);if(fe!==w.__cacheKey){j[fe]===void 0&&(j[fe]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,k=!0),j[fe].usedTimes++;let ye=j[w.__cacheKey];ye!==void 0&&(j[w.__cacheKey].usedTimes--,ye.usedTimes===0&&z(v)),w.__cacheKey=fe,w.__webglTexture=j[fe].texture}return k}function te(w,v,k){return Math.floor(Math.floor(w/k)/v)}function me(w,v,k,se){let fe=w.updateRanges;if(fe.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,v.width,v.height,k,se,v.data);else{fe.sort((De,C)=>De.start-C.start);let ye=0;for(let De=1;De<fe.length;De++){let C=fe[ye],U=fe[De],K=C.start+C.count,ne=te(U.start,v.width,4),de=te(C.start,v.width,4);U.start<=K+1&&ne===de&&te(U.start+U.count-1,v.width,4)===ne?C.count=Math.max(C.count,U.start+U.count-C.start):(++ye,fe[ye]=U)}fe.length=ye+1;let Y=n.getParameter(t.UNPACK_ROW_LENGTH),Z=n.getParameter(t.UNPACK_SKIP_PIXELS),ge=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,v.width);for(let De=0,C=fe.length;De<C;De++){let U=fe[De],K=Math.floor(U.start/4),ne=Math.ceil(U.count/4),de=K%v.width,ve=Math.floor(K/v.width),He=ne,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,de),n.pixelStorei(t.UNPACK_SKIP_ROWS,ve),n.texSubImage2D(t.TEXTURE_2D,0,de,ve,He,ae,k,se,v.data)}w.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Y),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Z),n.pixelStorei(t.UNPACK_SKIP_ROWS,ge)}}function ue(w,v,k){let se=t.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=t.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=t.TEXTURE_3D);let j=mt(w,v),fe=v.source;n.bindTexture(se,w.__webglTexture,t.TEXTURE0+k);let ye=i.get(fe);if(fe.version!==ye.__version||j===!0){if(n.activeTexture(t.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let ae=bt.getPrimaries(bt.workingColorSpace),at=v.colorSpace===Ni?null:bt.getPrimaries(v.colorSpace),Se=v.colorSpace===Ni||ae===at?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=x(v.image,!1,r.maxTextureSize);Z=ke(v,Z);let ge=s.convert(v.format,v.colorSpace),De=s.convert(v.type),C=M(v.internalFormat,ge,De,v.normalized,v.colorSpace,v.isVideoTexture);ut(se,v);let U,K=v.mipmaps,ne=v.isVideoTexture!==!0,de=ye.__version===void 0||j===!0,ve=fe.dataReady,He=T(v,Z);if(v.isDepthTexture)C=y(v.format===gi,v.type),de&&(ne?n.texStorage2D(t.TEXTURE_2D,1,C,Z.width,Z.height):n.texImage2D(t.TEXTURE_2D,0,C,Z.width,Z.height,0,ge,De,null));else if(v.isDataTexture)if(K.length>0){ne&&de&&n.texStorage2D(t.TEXTURE_2D,He,C,K[0].width,K[0].height);for(let ae=0,at=K.length;ae<at;ae++)U=K[ae],ne?ve&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,U.width,U.height,ge,De,U.data):n.texImage2D(t.TEXTURE_2D,ae,C,U.width,U.height,0,ge,De,U.data);v.generateMipmaps=!1}else ne?(de&&n.texStorage2D(t.TEXTURE_2D,He,C,Z.width,Z.height),ve&&me(v,Z,ge,De)):n.texImage2D(t.TEXTURE_2D,0,C,Z.width,Z.height,0,ge,De,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ne&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,C,K[0].width,K[0].height,Z.depth);for(let ae=0,at=K.length;ae<at;ae++)if(U=K[ae],v.format!==ii)if(ge!==null)if(ne){if(ve)if(v.layerUpdates.size>0){let Se=qh(U.width,U.height,v.format,v.type);for(let Ee of v.layerUpdates){let ct=U.data.subarray(Ee*Se/U.data.BYTES_PER_ELEMENT,(Ee+1)*Se/U.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,Ee,U.width,U.height,1,ge,ct)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,U.width,U.height,Z.depth,ge,U.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,C,U.width,U.height,Z.depth,0,U.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ne?ve&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,U.width,U.height,Z.depth,ge,De,U.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,C,U.width,U.height,Z.depth,0,ge,De,U.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ne&&de&&n.texStorage2D(t.TEXTURE_2D,He,C,K[0].width,K[0].height);for(let ae=0,at=K.length;ae<at;ae++)U=K[ae],v.format!==ii?ge!==null?ne?ve&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,U.width,U.height,ge,U.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,C,U.width,U.height,0,U.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ne?ve&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,U.width,U.height,ge,De,U.data):n.texImage2D(t.TEXTURE_2D,ae,C,U.width,U.height,0,ge,De,U.data)}else if(v.isDataArrayTexture)if(ne){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,He,C,Z.width,Z.height,Z.depth),ve)if(v.layerUpdates.size>0){let ae=qh(Z.width,Z.height,v.format,v.type);for(let at of v.layerUpdates){let Se=Z.data.subarray(at*ae/Z.data.BYTES_PER_ELEMENT,(at+1)*ae/Z.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,at,Z.width,Z.height,1,ge,De,Se)}v.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,ge,De,Z.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,ge,De,Z.data);else if(v.isData3DTexture)ne?(de&&n.texStorage3D(t.TEXTURE_3D,He,C,Z.width,Z.height,Z.depth),ve&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,ge,De,Z.data)):n.texImage3D(t.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,ge,De,Z.data);else if(v.isFramebufferTexture){if(de)if(ne)n.texStorage2D(t.TEXTURE_2D,He,C,Z.width,Z.height);else{let ae=Z.width,at=Z.height;for(let Se=0;Se<He;Se++)n.texImage2D(t.TEXTURE_2D,Se,C,ae,at,0,ge,De,null),ae>>=1,at>>=1}}else if(v.isHTMLTexture){if(typeof t.texElementSubImage2D=="function"){let ae=t.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==ae){ae.appendChild(Z),u.add(v),ae.onpaint=ct=>{let qt=ct.changedElements;for(let An of u)qt.includes(An.image)&&(An.needsUpdate=!0)},ae.requestPaint();return}let at;try{at=ae.getElementImageDefaultSize(Z)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ae.requestPaint();return}let Se=Math.ceil(at.width),Ee=Math.ceil(at.height);if(Se===0||Ee===0)return;(de||w.__width!==Se||w.__height!==Ee)&&(n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Se,Ee,0,t.RGBA,t.UNSIGNED_BYTE,null),w.__width=Se,w.__height=Ee),t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,Z,{width:Se,height:Ee}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(K.length>0){if(ne&&de){let ae=We(K[0]);n.texStorage2D(t.TEXTURE_2D,He,C,ae.width,ae.height)}for(let ae=0,at=K.length;ae<at;ae++)U=K[ae],ne?ve&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,ge,De,U):n.texImage2D(t.TEXTURE_2D,ae,C,ge,De,U);v.generateMipmaps=!1}else if(ne){if(de){let ae=We(Z);n.texStorage2D(t.TEXTURE_2D,He,C,ae.width,ae.height)}ve&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,De,Z)}else n.texImage2D(t.TEXTURE_2D,0,C,ge,De,Z);E(v)&&v.mipmapsAutoUpdate===!0&&S(se),ye.__version=fe.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Le(w,v,k){if(v.image.length!==6)return;let se=mt(w,v),j=v.source;n.bindTexture(t.TEXTURE_CUBE_MAP,w.__webglTexture,t.TEXTURE0+k);let fe=i.get(j);if(j.version!==fe.__version||se===!0){n.activeTexture(t.TEXTURE0+k);let ye=bt.getPrimaries(bt.workingColorSpace),Y=v.colorSpace===Ni?null:bt.getPrimaries(v.colorSpace),Z=v.colorSpace===Ni||ye===Y?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let ge=v.isCompressedTexture||v.image[0].isCompressedTexture,De=v.image[0]&&v.image[0].isDataTexture,C=[];for(let Ee=0;Ee<6;Ee++)!ge&&!De?C[Ee]=x(v.image[Ee],!0,r.maxCubemapSize):C[Ee]=De?v.image[Ee].image:v.image[Ee],C[Ee]=ke(v,C[Ee]);let U=C[0],K=s.convert(v.format,v.colorSpace),ne=s.convert(v.type),de=M(v.internalFormat,K,ne,v.normalized,v.colorSpace),ve=v.isVideoTexture!==!0,He=fe.__version===void 0||se===!0,ae=j.dataReady,at=T(v,U);ut(t.TEXTURE_CUBE_MAP,v);let Se;if(v.isDepthTexture){if(de=y(v.format===gi,v.type),He)if(ve)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,de,U.width,U.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,U.width,U.height,0,K,ne,null)}else if(ge){ve&&He&&n.texStorage2D(t.TEXTURE_CUBE_MAP,at,de,U.width,U.height);for(let Ee=0;Ee<6;Ee++){Se=C[Ee].mipmaps;for(let ct=0;ct<Se.length;ct++){let qt=Se[ct];v.format!==ii?K!==null?ve?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,qt.width,qt.height,K,qt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,de,qt.width,qt.height,0,qt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,qt.width,qt.height,K,ne,qt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,de,qt.width,qt.height,0,K,ne,qt.data)}}}else{if(Se=v.mipmaps,ve&&He){Se.length>0&&at++;let Ee=We(C[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,at,de,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(De){ve?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,C[Ee].width,C[Ee].height,K,ne,C[Ee].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,C[Ee].width,C[Ee].height,0,K,ne,C[Ee].data);for(let ct=0;ct<Se.length;ct++){let An=Se[ct].image[Ee].image;ve?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,An.width,An.height,K,ne,An.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,de,An.width,An.height,0,K,ne,An.data)}}else{ve?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,K,ne,C[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,de,K,ne,C[Ee]);for(let ct=0;ct<Se.length;ct++){let qt=Se[ct];ve?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,K,ne,qt.image[Ee]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,de,K,ne,qt.image[Ee])}}}E(v)&&v.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),fe.__version=j.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function _e(w,v,k,se,j,fe){let ye=s.convert(k.format,k.colorSpace),Y=s.convert(k.type),Z=M(k.internalFormat,ye,Y,k.normalized,k.colorSpace),ge=i.get(v),De=i.get(k);if(De.__renderTarget=v,!ge.__hasExternalTextures){let C=Math.max(1,v.width>>fe),U=Math.max(1,v.height>>fe);j===t.TEXTURE_3D||j===t.TEXTURE_2D_ARRAY?n.texImage3D(j,fe,Z,C,U,v.depth,0,ye,Y,null):n.texImage2D(j,fe,Z,C,U,0,ye,Y,null)}n.bindFramebuffer(t.FRAMEBUFFER,w),le(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,se,j,De.__webglTexture,0,_t(v)):(j===t.TEXTURE_2D||j>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,se,j,De.__webglTexture,fe),n.bindFramebuffer(t.FRAMEBUFFER,null)}function it(w,v,k){if(t.bindRenderbuffer(t.RENDERBUFFER,w),v.depthBuffer){let se=v.depthTexture,j=se&&se.isDepthTexture?se.type:null,fe=y(v.stencilBuffer,j),ye=v.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;le(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(v),fe,v.width,v.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(v),fe,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,fe,v.width,v.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,w)}else{let se=v.textures;for(let j=0;j<se.length;j++){let fe=se[j],ye=s.convert(fe.format,fe.colorSpace),Y=s.convert(fe.type),Z=M(fe.internalFormat,ye,Y,fe.normalized,fe.colorSpace);le(v)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(v),Z,v.width,v.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(v),Z,v.width,v.height):t.renderbufferStorage(t.RENDERBUFFER,Z,v.width,v.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function O(w,v,k){let se=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(v.depthTexture);j.__renderTarget=v;let fe=se?v.depthTexture.image[0]:v.depthTexture.image;(!j.__webglTexture||fe.width!==v.width||fe.height!==v.height)&&(fe.width=v.width,fe.height=v.height,v.depthTexture.needsUpdate=!0),se?be(v.depthTexture,0):xe(v.depthTexture,0);let ye=j.__webglTexture,Y=_t(v),Z=se?t.TEXTURE_CUBE_MAP_POSITIVE_X+k:t.TEXTURE_2D,ge=v.depthTexture.format===gi?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(v.depthTexture.format===hi)le(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Z,ye,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,ge,Z,ye,0);else if(v.depthTexture.format===gi)le(v)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,Z,ye,0,Y):t.framebufferTexture2D(t.FRAMEBUFFER,ge,Z,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(w){let v=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let se=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),se){let j=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,se.removeEventListener("dispose",j)};se.addEventListener("dispose",j),v.__depthDisposeCallback=j}v.__boundDepthTexture=se}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)O(v.__webglFramebuffer[se],w,se);else w.texture.mipmaps.length>0?O(v.__webglFramebuffer[0],w,0):O(v.__webglFramebuffer,w,0);else if(k){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]===void 0)v.__webglDepthbuffer[se]=t.createRenderbuffer(),it(v.__webglDepthbuffer[se],w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer[se];t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,fe)}}else if(w.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=t.createRenderbuffer(),it(v.__webglDepthbuffer,w,!1);else{let j=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,fe),t.framebufferRenderbuffer(t.FRAMEBUFFER,j,t.RENDERBUFFER,fe)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function we(w,v,k){let se=i.get(w);v!==void 0&&_e(se.__webglFramebuffer,w,w.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&oe(w)}function Ge(w){let v=w.texture,k=i.get(w),se=i.get(v);w.addEventListener("dispose",G),N(w);let j=w.textures,fe=w.isWebGLCubeRenderTarget===!0,ye=j.length>1;if(ye||(se.__webglTexture===void 0&&(se.__webglTexture=t.createTexture()),se.__version=v.version,a.memory.textures++),fe){k.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){k.__webglFramebuffer[Y]=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[Y][Z]=t.createFramebuffer()}else k.__webglFramebuffer[Y]=t.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)k.__webglFramebuffer[Y]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ye)for(let Y=0,Z=j.length;Y<Z;Y++){let ge=i.get(j[Y]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),a.memory.textures++)}if(w.samples>0&&le(w)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Y=0;Y<j.length;Y++){let Z=j[Y];k.__webglColorRenderbuffer[Y]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[Y]);let ge=s.convert(Z.format,Z.colorSpace),De=s.convert(Z.type),C=M(Z.internalFormat,ge,De,Z.normalized,Z.colorSpace,w.isXRRenderTarget===!0),U=_t(w);t.renderbufferStorageMultisample(t.RENDERBUFFER,U,C,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Y,t.RENDERBUFFER,k.__webglColorRenderbuffer[Y])}t.bindRenderbuffer(t.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),it(k.__webglDepthRenderbuffer,w,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(fe){n.bindTexture(t.TEXTURE_CUBE_MAP,se.__webglTexture),ut(t.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)_e(k.__webglFramebuffer[Y][Z],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else _e(k.__webglFramebuffer[Y],w,v,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);E(v)?S(t.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}else if(ye){for(let Y=0,Z=j.length;Y<Z;Y++){let ge=j[Y],De=i.get(ge),C=t.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(C=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(C,De.__webglTexture),ut(C,ge),_e(k.__webglFramebuffer,w,ge,t.COLOR_ATTACHMENT0+Y,C,0),E(ge)&&S(C)}n.unbindTexture()}else{let Y=t.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Y=w.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Y,se.__webglTexture),ut(Y,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)_e(k.__webglFramebuffer[Z],w,v,t.COLOR_ATTACHMENT0,Y,Z);else _e(k.__webglFramebuffer,w,v,t.COLOR_ATTACHMENT0,Y,0);E(v)?S(Y):v.mipmaps.length>0&&t.texParameteri(Y,t.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),n.unbindTexture()}w.depthBuffer&&oe(w)}function P(w){let v=w.textures;for(let k=0,se=v.length;k<se;k++){let j=v[k];if(E(j)&&j.mipmapsAutoUpdate===!0){let fe=A(w),ye=i.get(j).__webglTexture;n.bindTexture(fe,ye),S(fe),n.unbindTexture()}}}let dt=[];function tt(w){if(w.samples>0){if(le(w)===!1){let v=w.textures,k=w.width,se=w.height,j=t.COLOR_BUFFER_BIT,fe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=i.get(w),Y=v.length>1;if(Y)for(let ge=0;ge<v.length;ge++)n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=t.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=t.STENCIL_BUFFER_BIT)),Y){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let De=i.get(v[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,De,0)}t.blitFramebuffer(0,0,k,se,0,0,k,se,j,t.NEAREST),l===!0&&(dt.length=0,dt.push(t.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&dt.push(fe),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,dt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Y)for(let ge=0;ge<v.length;ge++){n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);let De=i.get(v[ge]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,De,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&l){let v=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[v])}}}function _t(w){return Math.min(r.maxSamples,w.samples)}function le(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Tt(w){let v=a.render.frame;h.get(w)!==v&&(h.set(w,v),w.update())}function ke(w,v){let k=w.colorSpace,se=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==Ws&&k!==Ni&&(bt.getTransfer(k)===Pt?(se!==ii||j!==Cn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",k)),v}function We(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=$e,this.resetTextureUnits=re,this.getTextureUnits=pe,this.setTextureUnits=Ae,this.setTexture2D=xe,this.setTexture2DArray=Ne,this.setTexture3D=Ve,this.setTextureCube=be,this.rebindTextures=we,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=le,this.dispose=W}function px(t,e){function n(i,r=Ni){let s,a=bt.getTransfer(r);if(i===Cn)return t.UNSIGNED_BYTE;if(i===ml)return t.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Dh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ph)return t.BYTE;if(i===Ih)return t.SHORT;if(i===gs)return t.UNSIGNED_SHORT;if(i===pl)return t.INT;if(i===ti)return t.UNSIGNED_INT;if(i===Vn)return t.FLOAT;if(i===ni)return t.HALF_FLOAT;if(i===Nh)return t.ALPHA;if(i===Fh)return t.RGB;if(i===ii)return t.RGBA;if(i===hi)return t.DEPTH_COMPONENT;if(i===gi)return t.DEPTH_STENCIL;if(i===Uh)return t.RED;if(i===yl)return t.RED_INTEGER;if(i===tr)return t.RG;if(i===_l)return t.RG_INTEGER;if(i===vl)return t.RGBA_INTEGER;if(i===Sa||i===Ma||i===Ta||i===Ea)if(a===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ea)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===bl||i===Sl||i===Ml)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ml)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tl||i===El||i===wl||i===Al||i===Rl||i===wa||i===Cl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Tl||i===El)return a===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Al)return s.COMPRESSED_R11_EAC;if(i===Rl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===wa)return s.COMPRESSED_RG11_EAC;if(i===Cl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ol||i===kl||i===Bl||i===Gl||i===Hl||i===zl||i===Vl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ll)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ol)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vl)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Xl||i===ql)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wl)return a===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yl||i===Zl||i===Aa||i===Jl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Aa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){let i=new na(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new pi({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new je(new Qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iu=class extends ui{constructor(e,n){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new nu,m={},x=n.getContextAttributes(),E=null,S=null,A=[],M=[],y=new ce,T=null,N=null,R=new pn;R.viewport=new Bt;let L=new pn;L.viewport=new Bt;let G=[R,L],D=new ul,B=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xe=A[$];return xe===void 0&&(xe=new ss,A[$]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function($){let xe=A[$];return xe===void 0&&(xe=new ss,A[$]=xe),xe.getGripSpace()},this.getHand=function($){let xe=A[$];return xe===void 0&&(xe=new ss,A[$]=xe),xe.getHandSpace()};function J($){let xe=M.indexOf($.inputSource);if(xe===-1)return;let Ne=A[xe];Ne!==void 0&&(Ne.update($.inputSource,$.frame,c||a),Ne.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",ie);for(let $=0;$<A.length;$++){let xe=M[$];xe!==null&&(M[$]=null,A[$].disconnect(xe))}B=null,W=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(E),f=null,d=null,u=null,r=null,S=null,$e.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(y.width,y.height,!1),N!==null){let $=N.camera;$.fov=N.fov,$.zoom=N.zoom,$.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(r,n)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(E=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",z),r.addEventListener("inputsourceschange",ie),x.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,Ve=null,be=null;x.depth&&(be=x.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ne=x.stencil?gi:hi,Ve=x.stencil?Tr:ti);let Oe={colorFormat:n.RGBA8,depthFormat:be,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Dn(d.textureWidth,d.textureHeight,{format:ii,type:Cn,depthTexture:new Ii(d.textureWidth,d.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,Ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Dn(f.framebufferWidth,f.framebufferHeight,{format:ii,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),$e.setContext(r),$e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ie($){for(let xe=0;xe<$.removed.length;xe++){let Ne=$.removed[xe],Ve=M.indexOf(Ne);Ve>=0&&(M[Ve]=null,A[Ve].disconnect(Ne))}for(let xe=0;xe<$.added.length;xe++){let Ne=$.added[xe],Ve=M.indexOf(Ne);if(Ve===-1){for(let Oe=0;Oe<A.length;Oe++)if(Oe>=M.length){M.push(Ne),Ve=Oe;break}else if(M[Oe]===null){M[Oe]=Ne,Ve=Oe;break}if(Ve===-1)break}let be=A[Ve];be&&be.connect(Ne)}}function q($,xe){xe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let xe=$.near,Ne=$.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Ne=g.depthFar)),D.near=L.near=R.near=xe,D.far=L.far=R.far=Ne,(B!==D.near||W!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,W=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let Ve=$.parent,be=D.cameras;q(D,Ve);for(let Oe=0;Oe<be.length;Oe++)q(be[Oe],Ve);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&$.isPerspectiveCamera&&(N={camera:$,fov:$.fov,zoom:$.zoom}),re($,D,Ve)};function re($,xe,Ne){Ne===null?$.matrix.copy(xe.matrixWorld):($.matrix.copy(Ne.matrixWorld),$.matrix.invert(),$.matrix.multiply(xe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xe.projectionMatrix),$.projectionMatrixInverse.copy(xe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Bo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function($){return m[$]};let pe=null;function Ae($,xe){if(h=xe.getViewerPose(c||a),p=xe,h!==null){let Ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Ve=!1;Ne.length!==D.cameras.length&&(D.cameras.length=0,Ve=!0);for(let qe=0;qe<Ne.length;qe++){let ut=Ne[qe],mt=null;if(f!==null)mt=f.getViewport(ut);else{let me=u.getViewSubImage(d,ut);mt=me.viewport,qe===0&&(e.setRenderTargetTextures(S,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(S))}let te=G[qe];te===void 0&&(te=new pn,te.layers.enable(qe),te.viewport=new Bt,G[qe]=te),te.matrix.fromArray(ut.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ut.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(mt.x,mt.y,mt.width,mt.height),qe===0&&(D.matrix.copy(te.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ve===!0&&D.cameras.push(te)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let qe=u.getDepthInformation(Ne[0]);qe&&qe.isValid&&qe.texture&&g.init(qe,r.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let qe=0;qe<Ne.length;qe++){let ut=Ne[qe].camera;if(ut){let mt=m[ut];mt||(mt=new na,m[ut]=mt);let te=u.getCameraImage(ut);mt.sourceTexture=te}}}}for(let Ne=0;Ne<A.length;Ne++){let Ve=M[Ne],be=A[Ne];Ve!==null&&be!==void 0&&be.update(Ve,xe,c||a)}pe&&pe($,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),p=null}let $e=new Uf;$e.setAnimationLoop(Ae),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}},yx=new Nt,qf=new lt;qf.set(-1,0,0,0,1,0,0,0,1);function _x(t,e){function n(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Vh(t)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,x,E,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),u(g,m)):m.isMeshPhongMaterial?(s(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,S)):m.isMeshMatcapMaterial?(s(g,m),p(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),_(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,n(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,n(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,n(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,n(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),E=x.envMap,S=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(yx.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=E*.5,m.map&&(g.map.value=m.map,n(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,n(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,n(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vx(t,e,n,i){let r={},s={};function a(x,E){let S=E.program;i.uniformBlockBinding(x,S,r[x.id])}function o(x,E){let S=r[x.id];S===void 0&&(p(x),S=l(x),r[x.id]=S,x.addEventListener("dispose",g));let A=E.program;i.updateUBOMapping(x,A);let M=e.render.frame;s[x.id]!==M&&(c(x),s[x.id]=M)}function l(x){let E=t.createBuffer(),S=x.__size,A=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,E),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),E}function c(x){let E=r[x.id],S=x.uniforms,A=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let M=0,y=S.length;M<y;M++){let T=S[M];if(Array.isArray(T))for(let N=0,R=T.length;N<R;N++)h(T[N],M,N,A);else h(T,M,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(x,E,S,A){if(d(x,E,S,A)===!0){let M=x.__offset,y=x.value;if(Array.isArray(y)){let T=0;for(let N=0;N<y.length;N++){let R=y[N],L=_(R,!0);u(R,x.__data,T),T+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,M,x.__data)}}function u(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function d(x,E,S,A){let M=x.value,y=E+"_"+S;if(Array.isArray(M)){A[y]===void 0&&(A[y]=[]);let T=A[y],N=!1;for(let R=0;R<M.length;R++)f(M[R],T,R)===!0&&(N=!0);return N}return f(M,A,y)}function f(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let A=E[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function p(x){let E=x.uniforms,S=0,A=16;for(let y=0,T=E.length;y<T;y++){let N=Array.isArray(E[y])?E[y]:[E[y]];for(let R=0,L=N.length;R<L;R++){let G=N[R],D=Array.isArray(G.value)?G.value:[G.value],B=Array.isArray(E[y])||Array.isArray(G.value),W=S;for(let z=0,ie=D.length;z<ie;z++){let q=D[z],re=_(q,B),pe=S%A,Ae=pe%re.boundary,$e=pe+Ae;S+=Ae,$e!==0&&A-$e<re.storage&&(S+=A-$e),z===0&&(W=S),S+=re.storage}let J=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new J((S-W)/Float32Array.BYTES_PER_ELEMENT),G.__offset=W}}let M=S%A;return M>0&&(S+=A-M),x.__size=S,x.__cache={},this}function _(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(x){let E=x.target;E.removeEventListener("dispose",g),t.deleteBuffer(r[E.id]),delete r[E.id],delete s[E.id]}function m(){for(let x in r)t.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:o,dispose:m}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function bx(){return yi===null&&(yi=new Wo(xx,16,16,tr,ni),yi.name="DFG_LUT",yi.minFilter=Tn,yi.magFilter=Tn,yi.wrapS=ci,yi.wrapT=ci,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var ic=class{constructor(e={}){let{canvas:n=Qd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Cn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let _=f,g=new Set([vl,_l,yl]),m=new Set([Cn,ti,gs,Tr,ml,gl]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,y=[],T=[],N=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,G=null,D=null,B=null,W=null;this._outputColorSpace=an;let J=0,z=0,ie=null,q=-1,re=null,pe=new Bt,Ae=new Bt,$e=null,$=new ot(0),xe=0,Ne=n.width,Ve=n.height,be=1,Oe=null,At=null,qe=new Bt(0,0,Ne,Ve),ut=new Bt(0,0,Ne,Ve),mt=!1,te=new Xi,me=new Xo,ue=!1,Le=!1,_e=new Nt,it=new F,O=new Bt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ge(){return ie===null?be:1}let P=i;function dt(b,I){return n.getContext(b,I)}let tt,_t,le,Tt,ke,We,w,v,k,se,j,fe,ye,Y,Z,ge,De,C,U,K,ne,de,ve;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",at,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",Ee,!1),P===null){let I="webgl2";if(P=dt(I,b),P===null)throw dt(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}He()}catch(b){throw n.removeEventListener("webglcontextlost",at,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),et("WebGLRenderer: "+b.message),b}function He(){tt=new L_(P),tt.init(),ne=new px(P,tt),_t=new b_(P,tt,e,ne),le=new dx(P,tt),_t.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),D=P.createFramebuffer(),B=P.createFramebuffer(),W=P.createFramebuffer(),Tt=new F_(P),ke=new jv,We=new fx(P,tt,le,ke,_t,ne,Tt),w=new I_(R),v=new N0(P),de=new v_(P,v),k=new D_(P,v,Tt,de),se=new O_(P,k,v,de,Tt),C=new U_(P,_t,We),Z=new S_(ke),j=new $v(R,w,tt,_t,de,Z),fe=new _x(R,ke),ye=new ex,Y=new ax(tt),De=new __(R,w,le,se,p,l),ge=new ux(R,se,_t),ve=new vx(P,Tt,_t,le),U=new x_(P,tt,Tt),K=new N_(P,tt,Tt),Tt.programs=j.programs,R.capabilities=_t,R.extensions=tt,R.properties=ke,R.renderLists=ye,R.shadowMap=ge,R.state=le,R.info=Tt}_!==Cn&&(N=new B_(_,n.width,n.height,o,r,s));let ae=new iu(R,P);this.xr=ae,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(b){b===void 0||b===be||(be=b,this.setSize(Ne,Ve,!1))},this.getSize=function(b){return b.set(Ne,Ve)},this.setSize=function(b,I,X=!0){if(ae.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,Ve=I,n.width=Math.floor(b*be),n.height=Math.floor(I*be),X===!0&&(n.style.width=b+"px",n.style.height=I+"px"),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(Ne*be,Ve*be).floor()},this.setDrawingBufferSize=function(b,I,X){Ne=b,Ve=I,be=X,n.width=Math.floor(b*X),n.height=Math.floor(I*X),N!==null&&N.setSize(n.width,n.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(_===Cn){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(pe)},this.getViewport=function(b){return b.copy(qe)},this.setViewport=function(b,I,X,H){b.isVector4?qe.set(b.x,b.y,b.z,b.w):qe.set(b,I,X,H),le.viewport(pe.copy(qe).multiplyScalar(Ge()).round())},this.getScissor=function(b){return b.copy(ut)},this.setScissor=function(b,I,X,H){b.isVector4?ut.set(b.x,b.y,b.z,b.w):ut.set(b,I,X,H),le.scissor(Ae.copy(ut).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){le.setScissorTest(mt=b)},this.setOpaqueSort=function(b){Oe=b},this.setTransparentSort=function(b){At=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,X=!0){let H=0;if(b){let V=!1;if(ie!==null){let Me=ie.texture.format;V=g.has(Me)}if(V){let Me=ie.texture.type,Fe=m.has(Me),Te=De.getClearColor(),Pe=De.getClearAlpha(),Ke=Te.r,st=Te.g,xt=Te.b;Fe?(x[0]=Ke,x[1]=st,x[2]=xt,x[3]=Pe,P.clearBufferuiv(P.COLOR,0,x)):(E[0]=Ke,E[1]=st,E[2]=xt,E[3]=Pe,P.clearBufferiv(P.COLOR,0,E))}else H|=P.COLOR_BUFFER_BIT}I&&(H|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),G=b},this.dispose=function(){n.removeEventListener("webglcontextlost",at,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",Ee,!1),N!==null&&N.dispose(),De.dispose(),ye.dispose(),Y.dispose(),We.dispose(),ke.dispose(),w.dispose(),se.dispose(),k.dispose(),de.dispose(),ve.dispose(),j.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",he),ae.removeEventListener("sessionend",Ze),Ce.stop()};function at(b){b.preventDefault(),qs("WebGLRenderer: Context Lost."),L=!0}function Se(){qs("WebGLRenderer: Context Restored."),L=!1;let b=Tt.autoReset,I=ge.enabled,X=ge.autoUpdate,H=ge.needsUpdate,V=ge.type;He(),Tt.autoReset=b,ge.enabled=I,ge.autoUpdate=X,ge.needsUpdate=H,ge.type=V}function Ee(b){et("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){let I=b.target;I.removeEventListener("dispose",ct),qt(I)}function qt(b){An(b),ke.remove(b)}function An(b){let I=ke.get(b).programs;I!==void 0&&(I.forEach(function(X){j.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&j.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,X,H,V,Me){I===null&&(I=oe);let Fe=V.isMesh&&V.matrixWorld.determinantAffine()<0,Te=rt(b,I,X,H,V);le.setMaterial(H,Fe);let Pe=X.index,Ke=1;if(H.wireframe===!0){if(Pe=k.getWireframeAttribute(X),Pe===void 0)return;Ke=2}let st=X.drawRange,xt=X.attributes.position,ze=st.start*Ke,yt=(st.start+st.count)*Ke;Me!==null&&(ze=Math.max(ze,Me.start*Ke),yt=Math.min(yt,(Me.start+Me.count)*Ke)),Pe!==null?(ze=Math.max(ze,0),yt=Math.min(yt,Pe.count)):xt!=null&&(ze=Math.max(ze,0),yt=Math.min(yt,xt.count));let Zt=yt-ze;if(Zt<0||Zt===1/0)return;de.setup(V,H,Te,X,Pe);let Ot,Dt=U;if(Pe!==null&&(Ot=v.get(Pe),Dt=K,Dt.setIndex(Ot)),V.isMesh)H.wireframe===!0?(le.setLineWidth(H.wireframeLinewidth*Ge()),Dt.setMode(P.LINES)):Dt.setMode(P.TRIANGLES);else if(V.isLine){let hn=H.linewidth;hn===void 0&&(hn=1),le.setLineWidth(hn*Ge()),V.isLineSegments?Dt.setMode(P.LINES):V.isLineLoop?Dt.setMode(P.LINE_LOOP):Dt.setMode(P.LINE_STRIP)}else V.isPoints?Dt.setMode(P.POINTS):V.isSprite&&Dt.setMode(P.TRIANGLES);if(V.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let hn=V._multiDrawStarts,Ue=V._multiDrawCounts,Sn=V._multiDrawCount,Rt=Pe?v.get(Pe).bytesPerElement:1,or=ke.get(H).currentProgram.getUniforms();for(let un=0;un<Sn;un++)or.setValue(P,"_gl_DrawID",un),Dt.render(hn[un]/Rt,Ue[un])}else if(V.isInstancedMesh)Dt.renderInstances(ze,Zt,V.count);else if(X.isInstancedBufferGeometry){let hn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ue=Math.min(X.instanceCount,hn);Dt.renderInstances(ze,Zt,Ue)}else Dt.render(ze,Zt)};function Rc(b,I,X,H){G!==null&&b.isNodeMaterial&&G.setObject(H,b),ue===!0&&Z.setState(b,X,!1),b.transparent===!0&&b.side===Un&&b.forceSinglePass===!1?(b.side=wn,b.needsUpdate=!0,Vt(b,I,H),b.side=Qi,b.needsUpdate=!0,Vt(b,I,H),b.side=Un):Vt(b,I,H)}this.compile=function(b,I,X=null){X===null&&(X=b),G!==null&&G.renderStart(b,I,X),M=Y.get(X),M.init(I),T.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),b!==X&&b.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Le),ue===!0&&Z.setGlobalState(this.clippingPlanes,I),G!==null&&ge.render(M.state.shadowsArray,X,I);let H=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Me=V.material;if(Me)if(Array.isArray(Me))for(let Fe=0;Fe<Me.length;Fe++){let Te=Me[Fe];Rc(Te,X,I,V),H.add(Te)}else Rc(Me,X,I,V),H.add(Me)}),M=T.pop(),G!==null&&G.renderEnd(),H},this.compileAsync=function(b,I,X=null){let H=this.compile(b,I,X);return new Promise(V=>{function Me(){if(H.forEach(function(Fe){let Pe=ke.get(Fe).currentProgram;(Pe===void 0||Pe.isReady())&&H.delete(Fe)}),H.size===0){V(b);return}setTimeout(Me,10)}tt.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let Ya=null;function ee(b){Ya&&Ya(b)}function he(){Ce.stop()}function Ze(){Ce.start()}let Ce=new Uf;Ce.setAnimationLoop(ee),typeof self<"u"&&Ce.setContext(self),this.setAnimationLoop=function(b){Ya=b,ae.setAnimationLoop(b),b===null?Ce.stop():Ce.start()},ae.addEventListener("sessionstart",he),ae.addEventListener("sessionend",Ze),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(b,I);let X=ae.enabled===!0&&ae.isPresenting===!0,H=N!==null&&(ie===null||X)&&N.begin(R,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(I),I=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,I,ie),M=Y.get(b,T.length),M.init(I),M.state.textureUnits=We.getTextureUnits(),T.push(M),_e.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?me.setFromArrayCamera(I):te.setFromProjectionMatrix(_e,Hn,I.reversedDepth),Le=this.localClippingEnabled,ue=Z.init(this.clippingPlanes,Le),A=ye.get(b,y.length),A.init(),y.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&gt(Fe,I,-1/0,R.sortObjects)}gt(b,I,0,R.sortObjects),A.finish(),G!==null&&G.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Oe,At),we=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,we&&De.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),ue===!0&&Z.beginShadows();let V=M.state.shadowsArray;if(ge.render(V,b,I),ue===!0&&Z.endShadows(),(H&&N.hasRenderPass())===!1){let Fe=A.opaque,Te=A.transmissive;if(M.setupLights(),I.isArrayCamera){let Pe=I.cameras;if(Te.length>0)for(let Ke=0,st=Pe.length;Ke<st;Ke++){let xt=Pe[Ke];Et(Fe,Te,b,xt)}we&&De.render(b);for(let Ke=0,st=Pe.length;Ke<st;Ke++){let xt=Pe[Ke];vt(A,b,xt,xt.viewport)}}else Te.length>0&&Et(Fe,Te,b,I),we&&De.render(b),vt(A,b,I)}ie!==null&&z===0&&(We.updateMultisampleRenderTarget(ie),We.updateRenderTargetMipmap(ie)),H&&N.end(R),b.isScene===!0&&b.onAfterRender(R,b,I),de.resetDefaultState(),q=-1,re=null,T.pop(),T.length>0?(M=T[T.length-1],We.setTextureUnits(M.state.textureUnits),ue===!0&&Z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,G!==null&&G.renderEnd()};function gt(b,I,X,H){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let Fe=I.isArrayCamera?me:te;if(!b.frustumCulled||b.intersectsFrustum(Fe)){H&&O.setFromMatrixPosition(b.matrixWorld).applyMatrix4(_e);let Te=se.update(b),Pe=b.material;Pe.visible&&A.push(b,Te,Pe,X,O.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=I.isArrayCamera?me:te;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let Te=se.update(b),Pe=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),O.copy(b.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),O.copy(Te.boundingSphere.center)),O.applyMatrix4(b.matrixWorld).applyMatrix4(_e)),Array.isArray(Pe)){let Ke=Te.groups;for(let st=0,xt=Ke.length;st<xt;st++){let ze=Ke[st],yt=Pe[ze.materialIndex];yt&&yt.visible&&A.push(b,Te,yt,X,O.z,ze,I)}}else Pe.visible&&A.push(b,Te,Pe,X,O.z,null,I)}}}let Me=b.children;for(let Fe=0,Te=Me.length;Fe<Te;Fe++)gt(Me[Fe],I,X,H)}function vt(b,I,X,H){let{opaque:V,transmissive:Me,transparent:Fe}=b;M.setupLightsView(X),ue===!0&&Z.setGlobalState(R.clippingPlanes,X),H&&le.viewport(pe.copy(H)),V.length>0&&Ut(V,I,X),Me.length>0&&Ut(Me,I,X),Fe.length>0&&Ut(Fe,I,X),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Et(b,I,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let ze=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new Dn(1,1,{generateMipmaps:!0,type:ze?ni:Cn,minFilter:Mr,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Me=M.state.transmissionRenderTarget[H.id],Fe=H.viewport||pe;Me.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Te=R.getRenderTarget(),Pe=R.getActiveCubeFace(),Ke=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor($),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),we&&De.render(X);let st=R.toneMapping;R.toneMapping=mi;let xt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),ue===!0&&Z.setGlobalState(R.clippingPlanes,H),Ut(b,X,H),We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me),tt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let yt=0,Zt=I.length;yt<Zt;yt++){let Ot=I[yt],{object:Dt,geometry:hn,material:Ue,group:Sn}=Ot;if(Ue.side===Un&&Dt.layers.test(H.layers)){let Rt=Ue.side;Ue.side=wn,Ue.needsUpdate=!0,wt(Dt,X,H,hn,Ue,Sn),Ue.side=Rt,Ue.needsUpdate=!0,ze=!0}}ze===!0&&(We.updateMultisampleRenderTarget(Me),We.updateRenderTargetMipmap(Me))}R.setRenderTarget(Te,Pe,Ke),R.setClearColor($,xe),xt!==void 0&&(H.viewport=xt),R.toneMapping=st}function Ut(b,I,X){let H=I.isScene===!0?I.overrideMaterial:null;for(let V=0,Me=b.length;V<Me;V++){let Fe=b[V],{object:Te,geometry:Pe,group:Ke}=Fe,st=Fe.material;st.allowOverride===!0&&H!==null&&(st=H),Te.layers.test(X.layers)&&wt(Te,I,X,Pe,st,Ke)}}function wt(b,I,X,H,V,Me){G!==null&&V.isNodeMaterial&&G.setObject(b,V),b.onBeforeRender(R,I,X,H,V,Me),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(R,I,X,H,b,Me),V.transparent===!0&&V.side===Un&&V.forceSinglePass===!1?(V.side=wn,V.needsUpdate=!0,R.renderBufferDirect(X,I,H,V,b,Me),V.side=Qi,V.needsUpdate=!0,R.renderBufferDirect(X,I,H,V,b,Me),V.side=Un):R.renderBufferDirect(X,I,H,V,b,Me),b.onAfterRender(R,I,X,H,V,Me)}function jt(b){let I=0;for(let X of b)X.texture!==null&&I++;return I}function Vt(b,I,X){I.isScene!==!0&&(I=oe);let H=ke.get(b),V=M.state.lights,Me=M.state.shadowsArray,Fe=V.state.version,Te=j.getParameters(b,V.state,Me,I,X,M.state.lightProbeGridArray),Pe=j.getProgramCacheKey(Te),Ke=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,H.fog=I.fog;let st=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=w.get(b.envMap||H.environment,st),H.envMapRotation=H.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Ke===void 0&&(b.addEventListener("dispose",ct),Ke=new Map,H.programs=Ke,H.programVariants=new Map);let xt=Ke.get(Pe);if(xt!==void 0){if(H.currentProgram===xt&&H.lightsStateVersion===Fe)return Je(b,Te),xt}else Te.uniforms=j.getUniforms(b),G!==null&&b.isNodeMaterial&&G.build(b,X,Te),b.onBeforeCompile(Te,R),xt=j.acquireProgram(Te,Pe),Ke.set(Pe,xt),H.uniforms=Te.uniforms;let ze=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=Z.uniform),Je(b,Te),H.needsLights=Lt(b),H.lightsStateVersion=Fe,H.needsLights&&(ze.ambientLightColor.value=V.state.ambient,ze.sunLights.value=V.state.sun,ze.sunLightShadows.value=V.state.sunShadow,ze.directionalLights.value=V.state.directional,ze.directionalLightShadows.value=V.state.directionalShadow,ze.spotLights.value=V.state.spot,ze.spotLightShadows.value=V.state.spotShadow,ze.rectAreaLights.value=V.state.rectArea,ze.ltc_1.value=V.state.rectAreaLTC1,ze.ltc_2.value=V.state.rectAreaLTC2,ze.pointLights.value=V.state.point,ze.pointLightShadows.value=V.state.pointShadow,ze.hemisphereLights.value=V.state.hemi,ze.sunShadowMatrix.value=V.state.sunShadowMatrix,ze.sunShadowCascade.value=V.state.sunShadowCascade,ze.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ze.spotLightMatrix.value=V.state.spotLightMatrix,ze.spotLightMap.value=V.state.spotLightMap,ze.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=jt(M.state.lightProbeGridArray),H.currentProgram=xt,H.uniformsList=null,xt}function qn(b,I,X,H,V){let Me=ke.get(b),Fe=Me.currentProgram.id+","+H+","+V,Te=Me.programVariants.get(Fe);return Te===void 0?(Te=Vt(b,I,X),Me.programVariants.set(Fe,Te)):(Me.currentProgram=Te,Me.uniformsList=null,Me.outputColorSpace=H,Me.toneMapping=V),Te}function Bn(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=ys.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function Je(b,I){let X=ke.get(b);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function rt(b,I,X,H,V){I.isScene!==!0&&(I=oe),We.resetTextureUnits();let Me=I.fog,Fe=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?I.environment:null,Te=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:bt.workingColorSpace,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ke=w.get(H.envMap||Fe,Pe),st=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,xt=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ze=!!X.morphAttributes.position,yt=!!X.morphAttributes.normal,Zt=!!X.morphAttributes.color,Ot=mi;H.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Ot=R.toneMapping);let Dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,hn=Dt!==void 0?Dt.length:0,Ue=ke.get(H),Sn=M.state.lights;if(ue===!0&&(Le===!0||b!==re)){let Gt=b===re&&H.id===q;Z.setState(H,b,Gt)}let Rt=!1,or=!1;H.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Sn.state.version||V.isBatchedMesh&&Ue.batching===!1||!V.isBatchedMesh&&Ue.batching===!0||V.isBatchedMesh&&Ue.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ue.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ue.instancing===!1||!V.isInstancedMesh&&Ue.instancing===!0||V.isSkinnedMesh&&Ue.skinning===!1||!V.isSkinnedMesh&&Ue.skinning===!0||V.isInstancedMesh&&Ue.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ue.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ue.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ue.instancingMorph===!1&&V.morphTexture!==null||Ue.envMap!==Ke||H.fog===!0&&Ue.fog!==Me||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==Z.numPlanes||Ue.numIntersection!==Z.numIntersection)||Ue.vertexAlphas!==st||Ue.vertexTangents!==xt||Ue.morphTargets!==ze||Ue.morphNormals!==yt||Ue.morphColors!==Zt||Ue.morphTargetsCount!==hn||Ue.numLightProbeGrids!==jt(M.state.lightProbeGridArray)?Rt=!0:(Ue.outputColorSpace!==Te||Ue.toneMapping!==Ot)&&(or=!0):(Rt=!0,Ue.__version=H.version);let un=Ue.currentProgram;(Rt===!0||or===!0)&&(un=or===!0?qn(H,I,V,Te,Ot):Vt(H,I,V),G&&H.isNodeMaterial&&G.onUpdateProgram(H,un,Ue));let Za=!1,ki=!1,lr=!1,Mt=un.getUniforms(),sn=Ue.uniforms;if(le.useProgram(un.program)&&(Za=!0,ki=!0,lr=!0),H.id!==q&&(q=H.id,ki=!0),Za||re!==b){le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Mt.setValue(P,"projectionMatrix",b.projectionMatrix),Mt.setValue(P,"viewMatrix",b.matrixWorldInverse);let Qt=Mt.map.cameraPosition;Qt!==void 0&&Qt.setValue(P,it.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&Mt.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,ki=!0,lr=!0)}if(Ue.needsLights&&(Sn.state.sunShadowMap.length>0&&Mt.setValue(P,"sunShadowMap",Sn.state.sunShadowMap,We),Sn.state.directionalShadowMap.length>0&&Mt.setValue(P,"directionalShadowMap",Sn.state.directionalShadowMap,We),Sn.state.spotShadowMap.length>0&&Mt.setValue(P,"spotShadowMap",Sn.state.spotShadowMap,We),Sn.state.pointShadowMap.length>0&&Mt.setValue(P,"pointShadowMap",Sn.state.pointShadowMap,We)),V.isSkinnedMesh){Mt.setOptional(P,V,"bindMatrix"),Mt.setOptional(P,V,"bindMatrixInverse");let Gt=V.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Mt.setValue(P,"boneTexture",Gt.boneTexture,We))}V.isBatchedMesh&&(Mt.setOptional(P,V,"batchingTexture"),Mt.setValue(P,"batchingTexture",V._matricesTexture,We),Mt.setOptional(P,V,"batchingIdTexture"),Mt.setValue(P,"batchingIdTexture",V._indirectTexture,We),Mt.setOptional(P,V,"batchingColorTexture"),V._colorsTexture!==null&&Mt.setValue(P,"batchingColorTexture",V._colorsTexture,We));let Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&C.update(V,X,un),(ki||Ue.receiveShadow!==V.receiveShadow)&&(Ue.receiveShadow=V.receiveShadow,Mt.setValue(P,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&I.environment!==null&&(sn.envMapIntensity.value=I.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=bx()),ki){if(Mt.setValue(P,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&Yt(sn,lr),Me&&H.fog===!0&&fe.refreshFogUniforms(sn,Me),fe.refreshMaterialUniforms(sn,H,be,Ve,M.state.transmissionRenderTarget[b.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Gt=S,Qt=0;for(let ai of M.state.lightProbeGridArray)ai.texture!==null&&(Gt.textures[Qt]=ai.texture,Gt.min[Qt]=ai.boundingBox.min,Gt.max[Qt]=ai.boundingBox.max,Gt.resolution[Qt]=ai.resolution,Gt.intensity[Qt]=ai.intensity,Qt++);for(let ai in Gt)Gt[ai].length=Qt;sn.probesSH.value=Gt.textures,sn.probesMin.value=Gt.min,sn.probesMax.value=Gt.max,sn.probesResolution.value=Gt.resolution,sn.probesIntensity.value=Gt.intensity}ys.upload(P,Bn(Ue),sn,We)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ys.upload(P,Bn(Ue),sn,We),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(P,"center",V.center),Mt.setValue(P,"modelViewMatrix",V.modelViewMatrix),Mt.setValue(P,"normalMatrix",V.normalMatrix),Mt.setValue(P,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let Gt=H.uniformsGroups;for(let Qt=0,ai=Gt.length;Qt<ai;Qt++){let Nu=Gt[Qt];ve.update(Nu,un),ve.bind(Nu,un)}}return un}function Yt(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function Lt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,I,X){let H=ke.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ke.get(b.texture).__webglTexture=I,ke.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let X=ke.get(b);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,X=0){ie=b,J=I,z=X;let H=null,V=!1,Me=!1;if(b){let Te=ke.get(b);if(Te.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(P.FRAMEBUFFER,Te.__webglFramebuffer),pe.copy(b.viewport),Ae.copy(b.scissor),$e=b.scissorTest,le.viewport(pe),le.scissor(Ae),le.setScissorTest($e),q=-1;return}else if(Te.__webglFramebuffer===void 0)We.setupRenderTarget(b);else if(Te.__hasExternalTextures)We.rebindTextures(b,ke.get(b.texture).__webglTexture,ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let st=b.depthTexture;if(Te.__boundDepthTexture!==st){if(st!==null&&ke.has(st)&&(b.width!==st.image.width||b.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let Ke=ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ke[I])?H=Ke[I][X]:H=Ke[I],V=!0):b.samples>0&&We.useMultisampledRTT(b)===!1?H=ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Ke)?H=Ke[X]:H=Ke,pe.copy(b.viewport),Ae.copy(b.scissor),$e=b.scissorTest}else pe.copy(qe).multiplyScalar(be).round(),Ae.copy(ut).multiplyScalar(be).round(),$e=mt;if(X!==0&&(H=D),le.bindFramebuffer(P.FRAMEBUFFER,H)&&le.drawBuffers(b,H),le.viewport(pe),le.scissor(Ae),le.setScissorTest($e),V){let Te=ke.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+I,Te.__webglTexture,X)}else if(Me){let Te=I;for(let Pe=0;Pe<b.textures.length;Pe++){let Ke=ke.get(b.textures[Pe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Pe,Ke.__webglTexture,X,Te)}}else if(b!==null&&X!==0){let Te=ke.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Te.__webglTexture,X)}q=-1};function si(b){let I=ke.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=_t.textureFormatReadable(b.format),I.__typeReadable=_t.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,X,H,V,Me,Fe,Te=0){if(!(b&&b.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let Ke=le.getBoundFramebuffer(P.READ_FRAMEBUFFER);le.bindFramebuffer(P.READ_FRAMEBUFFER,Pe);try{let st=b.textures[Te],xt=st.format,ze=st.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let yt=si(st);if(yt.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-H&&X>=0&&X<=b.height-V&&P.readPixels(I,X,H,V,ne.convert(xt),ne.convert(ze),Me)}finally{le.bindFramebuffer(P.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(b,I,X,H,V,Me,Fe,Te=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Pe=Pe[Fe]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(I>=0&&I<=b.width-H&&X>=0&&X<=b.height-V){let Ke=le.getBoundFramebuffer(P.READ_FRAMEBUFFER);le.bindFramebuffer(P.READ_FRAMEBUFFER,Pe);let st=b.textures[Te],xt=st.format,ze=st.type;b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Te);let yt=si(st);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.bufferData(P.PIXEL_PACK_BUFFER,Me.byteLength,P.STREAM_READ),P.readPixels(I,X,H,V,ne.convert(xt),ne.convert(ze),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(P.READ_FRAMEBUFFER,Ke);let Ot=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await tf(P,Ot,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Zt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Me),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Zt),P.deleteSync(Ot),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,X=0){let H=Math.pow(2,-X),V=Math.floor(b.image.width*H),Me=Math.floor(b.image.height*H),Fe=I!==null?I.x:0,Te=I!==null?I.y:0;We.setTexture2D(b,0),le.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,Fe,Te,V,Me),le.unbindTexture()},this.copyTextureToTexture=function(b,I,X=null,H=null,V=0,Me=0){let Fe,Te,Pe,Ke,st,xt,ze,yt,Zt,Ot=b.isCompressedTexture?b.mipmaps[Me]:b.image;if(X!==null)Fe=X.max.x-X.min.x,Te=X.max.y-X.min.y,Pe=X.isBox3?X.max.z-X.min.z:1,Ke=X.min.x,st=X.min.y,xt=X.isBox3?X.min.z:0;else{let Mt=Math.pow(2,-V);Fe=Math.floor(b.width*Mt),Te=Math.floor(b.height*Mt),b.isDataArrayTexture?Pe=Ot.depth:b.isData3DTexture?Pe=Math.floor(Ot.depth*Mt):Pe=1,Ke=0,st=0,xt=0}H!==null?(ze=H.x,yt=H.y,Zt=H.z):(ze=0,yt=0,Zt=0);let Dt=ne.convert(I.format),hn=ne.convert(I.type),Ue;I.isData3DTexture?(We.setTexture3D(I,0),Ue=P.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(We.setTexture2DArray(I,0),Ue=P.TEXTURE_2D_ARRAY):(We.setTexture2D(I,0),Ue=P.TEXTURE_2D),le.activeTexture(P.TEXTURE0),le.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,I.flipY),le.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),le.pixelStorei(P.UNPACK_ALIGNMENT,I.unpackAlignment);let Sn=le.getParameter(P.UNPACK_ROW_LENGTH),Rt=le.getParameter(P.UNPACK_IMAGE_HEIGHT),or=le.getParameter(P.UNPACK_SKIP_PIXELS),un=le.getParameter(P.UNPACK_SKIP_ROWS),Za=le.getParameter(P.UNPACK_SKIP_IMAGES);le.pixelStorei(P.UNPACK_ROW_LENGTH,Ot.width),le.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ot.height),le.pixelStorei(P.UNPACK_SKIP_PIXELS,Ke),le.pixelStorei(P.UNPACK_SKIP_ROWS,st),le.pixelStorei(P.UNPACK_SKIP_IMAGES,xt);let ki=b.isDataArrayTexture||b.isData3DTexture,lr=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let Mt=ke.get(b),sn=ke.get(I),Yn=ke.get(Mt.__renderTarget),Gt=ke.get(sn.__renderTarget);le.bindFramebuffer(P.READ_FRAMEBUFFER,Yn.__webglFramebuffer),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Qt=0;Qt<Pe;Qt++)ki&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.get(b).__webglTexture,V,xt+Qt),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ke.get(I).__webglTexture,Me,Zt+Qt)),P.blitFramebuffer(Ke,st,Ke+Fe,st+Te,ze,yt,ze+Fe,yt+Te,P.DEPTH_BUFFER_BIT,P.NEAREST);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||ke.has(b)){let Mt=ke.get(b),sn=ke.get(I);le.bindFramebuffer(P.READ_FRAMEBUFFER,B),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,W);for(let Yn=0;Yn<Pe;Yn++)ki?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Mt.__webglTexture,V,xt+Yn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Mt.__webglTexture,V),lr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,sn.__webglTexture,Me,Zt+Yn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,sn.__webglTexture,Me),V!==0?P.blitFramebuffer(Ke,st,Ke+Fe,st+Te,ze,yt,ze+Fe,yt+Te,P.COLOR_BUFFER_BIT,P.NEAREST):lr?P.copyTexSubImage3D(Ue,Me,ze,yt,Zt+Yn,Ke,st,Fe,Te):P.copyTexSubImage2D(Ue,Me,ze,yt,Ke,st,Fe,Te);le.bindFramebuffer(P.READ_FRAMEBUFFER,null),le.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else lr?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(Ue,Me,ze,yt,Zt,Fe,Te,Pe,Dt,hn,Ot.data):I.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,Me,ze,yt,Zt,Ot.width,Ot.height,Pe,Dt,Ot.data):P.texSubImage3D(Ue,Me,ze,yt,Zt,Fe,Te,Pe,Dt,hn,Ot):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Me,ze,yt,Fe,Te,Dt,hn,Ot.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Me,ze,yt,Ot.width,Ot.height,Dt,Ot.data):P.texSubImage2D(P.TEXTURE_2D,Me,ze,yt,Fe,Te,Dt,hn,Ot);le.pixelStorei(P.UNPACK_ROW_LENGTH,Sn),le.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Rt),le.pixelStorei(P.UNPACK_SKIP_PIXELS,or),le.pixelStorei(P.UNPACK_SKIP_ROWS,un),le.pixelStorei(P.UNPACK_SKIP_IMAGES,Za),Me===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&P.generateMipmap(Ue),le.unbindTexture()},this.initRenderTarget=function(b){ke.get(b).__webglFramebuffer===void 0&&We.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?We.setTextureCube(b,0):b.isData3DTexture?We.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?We.setTexture2DArray(b,0):We.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){J=0,z=0,ie=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),n.unpackColorSpace=bt._getUnpackColorSpace()}};var xn=350,vn=756,bs=8.5,ru=310,Mx=330,Tx=96,wr={x:40,y:712,r:16},ac=2.1,su=16,au=48,Yf=[{x:160,y:290,r:56},{x:160,y:200,r:34},{x:74,y:290,r:30},{x:244,y:290,r:28},{x:160,y:378,r:32},{x:110.9,y:165.6,r:26},{x:207.5,y:166.7,r:24},{x:41.5,y:322.5,r:16},{x:280.8,y:326.8,r:24},{x:124,y:420.9,r:24},{x:197.3,y:422.4,r:26},{x:65.7,y:149.2,r:22},{x:250.7,y:151,r:22}],$t=t=>t-xn/2,Jt=t=>t-vn/2;function Ex(t){let e=Math.min(1,t/ac),n=e*e*(3-2*e)*.35+e*.65;return{x:-24+(xn+36+24)*n,y:265+Math.sin(t*9)*14}}function wx(t){let e=document.createElement("canvas");e.width=512,e.height=256;let n=e.getContext("2d"),i=n.createLinearGradient(0,0,0,256);i.addColorStop(0,"#241c2e"),i.addColorStop(.35,"#0f0c18"),i.addColorStop(.55,"#1c1410"),i.addColorStop(1,"#07060a"),n.fillStyle=i,n.fillRect(0,0,512,256);let r=(l,c,h,u,d,f=14)=>{n.save(),n.shadowColor=d,n.shadowBlur=f,n.fillStyle=d,n.fillRect(l,c,h,u),n.restore()};r(40,22,160,18,"#fff4dc",22),r(290,26,170,16,"#e6f0ff",22),r(130,58,250,14,"#ffd79a",18),r(16,98,95,22,"#9a5cff",24),r(395,96,100,22,"#ffb338",24),r(190,110,130,12,"#7fe8ff",16);let s=new qi(e);s.mapping=Sr,s.colorSpace=an;let a=new _s(t);a.compileEquirectangularShader();let o=a.fromEquirectangular(s);return s.dispose(),a.dispose(),o.texture}function Ia(t){let e=document.createElement("canvas");e.width=64,e.height=64;let n=e.getContext("2d"),i=n.createRadialGradient(32,32,2,32,32,31);for(let[r,s]of t)i.addColorStop(r,s);return n.fillStyle=i,n.fillRect(0,0,64,64),new qi(e)}function Ax(t,e,n){let i=new Zi,r=t*.86,s=e*4;for(let o=0;o<s;o++){let l=o/s*Math.PI*2,c=o%4,h=c===1||c===2?t:r,u=Math.cos(l)*h,d=Math.sin(l)*h;o===0?i.moveTo(u,d):i.lineTo(u,d)}if(i.closePath(),t>=26){let o=t>=50?6:5;for(let l=0;l<o;l++){let c=l/o*Math.PI*2+.16,h=(l+1)/o*Math.PI*2-.16,u=t*.3,d=t*.68,f=new Yi;f.moveTo(Math.cos(c)*u,Math.sin(c)*u),f.lineTo(Math.cos(c)*d,Math.sin(c)*d),f.absarc(0,0,d,c,h,!1),f.lineTo(Math.cos(h)*u,Math.sin(h)*u),f.absarc(0,0,u,h,c,!0),f.closePath(),i.holes.push(f)}}else{let o=new Yi;o.absarc(0,0,t*.32,0,Math.PI*2,!0),i.holes.push(o)}let a=new yr(i,{depth:n,bevelEnabled:!0,bevelThickness:.8,bevelSize:.7,bevelSegments:1,curveSegments:10});return a.rotateX(-Math.PI/2),a}function Zf(t,e=8.5,n=5,i=13){let r=new Zi,s=Math.asin(Math.max(-.99,Math.min(.99,(e-n)/t)));r.absarc(0,0,e,Math.PI/2-s,Math.PI*3/2+s,!1),r.absarc(t,0,n,-Math.PI/2+s,Math.PI/2-s,!1),r.closePath();let a=new yr(r,{depth:i,bevelEnabled:!0,bevelThickness:1.2,bevelSize:.9,bevelSegments:2,curveSegments:14});return a.rotateX(-Math.PI/2),a}function Rx(){let t=[];t.push(new ce(.01,20));for(let i=1;i<=10;i++){let r=i/10*Math.PI*.5;t.push(new ce(Math.sin(r)*12,8+Math.cos(r)*12))}t.push(new ce(12.4,0)),t.push(new ce(13.2,-8)),t.push(new ce(12.6,-12));let e=new ha(t,22),n=e.attributes.position;for(let i=0;i<n.count;i++){let r=n.getY(i);if(r<-9){let s=Math.atan2(n.getZ(i),n.getX(i));n.setY(i,r+Math.sin(s*6)*2.6)}}return n.needsUpdate=!0,e.computeVertexNormals(),e}function Jf(t,e){let n=new ic({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),n.toneMapping=xa,n.toneMappingExposure=.98,n.shadowMap.enabled=!0,n.shadowMap.type=dl,n.outputColorSpace=an;let i=new Js;i.background=new ot(394506),i.fog=new Zs(394506,25e-5);let r=wx(n);i.environment=r;let s=new pn(40,.55,40,3600),a=new mn;i.add(a);let o=new ya(3813448,.42);i.add(o);let l=new fa(16769208,1182746,.42);i.add(l);let c=new ds(16770756,1.55);c.position.set(-140,640,-160),c.castShadow=!0,c.shadow.mapSize.width=1024,c.shadow.mapSize.height=1024,c.shadow.camera.near=100,c.shadow.camera.far=1500,c.shadow.camera.left=-240,c.shadow.camera.right=240,c.shadow.camera.top=440,c.shadow.camera.bottom=-440,c.shadow.bias=-6e-4,i.add(c);let h=new ds(10467583,.8);h.position.set(240,380,260),i.add(h);let u=new ei(16765066,40,420,1.3);u.position.set(-10,130,270),a.add(u);let d=new ei(9431295,0,260,1.4);d.position.set($t(160),70,Jt(290)),a.add(d);let f=new ei(10514687,0,520,1.2);f.position.set($t(60),120,Jt(120)),a.add(f);let p=new zt({color:15265526,metalness:.97,roughness:.1,envMapIntensity:1.5}),_=new zt({color:12765392,metalness:.9,roughness:.22,envMapIntensity:1.2}),g=new zt({color:3809298,metalness:.1,roughness:.5}),m=new zt({color:1839114,metalness:.1,roughness:.55}),x=new zt({color:14264644,metalness:.9,roughness:.26,envMapIntensity:1.3}),E=new zt({color:9069602,metalness:.85,roughness:.38,envMapIntensity:1}),S=new zt({color:2763828,metalness:.78,roughness:.34}),A=new Qn(xn,vn);A.rotateX(-Math.PI/2);let M=new hs({color:16777215,roughness:.38,metalness:.05,clearcoat:.3,clearcoatRoughness:.35,envMapIntensity:.12}),y=new da().load(e,()=>{y.anisotropy=Math.min(8,n.capabilities.getMaxAnisotropy())});y.colorSpace=an,M.map=y;let T=new je(A,M);T.receiveShadow=!0,a.add(T);let N=new je(new on(xn+44,22,vn+56),m);N.position.set(0,-11.5,4),a.add(N);let R=50,L=16;for(let ee of[-1,1]){let he=new je(new on(L,R,vn+36),g);he.position.set(ee*(xn/2+L/2-1),R/2-4,2),he.castShadow=!0,a.add(he);let Ze=new je(new on(L+4,6,vn+38),x);Ze.position.set(ee*(xn/2+L/2-1),R+1,2),a.add(Ze);let Ce=new je(new on(L-4,2.2,vn+38),_);Ce.position.set(ee*(xn/2+L/2-1),R+5,2),a.add(Ce)}let G=new je(new on(xn+L*2,R+6,18),g);G.position.set(0,(R+6)/2-4,-vn/2-8),a.add(G);let D=new je(new on(xn+L*2+4,6,20),x);D.position.set(0,R+1,-vn/2-8),a.add(D);let B=new je(new on(xn+L*2+6,22,30),m);B.position.set(0,R-10,vn/2+14),a.add(B);let W=new je(new on(xn+L*2+8,5,32),x);W.position.set(0,R+2,vn/2+14),a.add(W);let J=new je(new on(xn-2,6,26),S);J.position.set(0,3,vn/2-12),a.add(J);let z=[[16,16,16,520],[16,520,84,666],[ru,Tx,ru,520],[ru,520,242,666],[344,60,344,740],[16,16,262,16]],ie=(ee,he,Ze,Ce,gt=13,vt=4)=>{let Et=Math.hypot(Ze-ee,Ce-he),Ut=new je(new on(Et+vt,gt,vt),x);Ut.position.set($t((ee+Ze)/2),gt/2,Jt((he+Ce)/2)),Ut.rotation.y=-Math.atan2(Ce-he,Ze-ee),Ut.castShadow=!0,a.add(Ut)};for(let[ee,he,Ze,Ce]of z)ie(ee,he,Ze,Ce);for(let he=0;he<18;he++){let Ze=-Math.PI*.5+he/18*(Math.PI*.5-.02),Ce=-Math.PI*.5+(he+1)/18*(Math.PI*.5-.02);ie(262+Math.cos(Ze)*84,118+Math.sin(Ze)*84,262+Math.cos(Ce)*84,118+Math.sin(Ce)*84)}let q=[],re=[];Yf.forEach((ee,he)=>{let Ze=new mn;Ze.position.set($t(ee.x),.4,Jt(ee.y));let Ce=Math.round(ee.r/2.8),gt=he===0?6.5:5,vt=(he===0||he%2===0?x:E).clone();he===0&&(vt.color.setHex(15120462),vt.roughness=.22);let Et=new je(Ax(ee.r,Ce,gt),vt);Et.castShadow=!0,Et.receiveShadow=!0,Ze.add(Et);let Ut=new je(new yn(Math.max(4,ee.r*.2),Math.max(4.5,ee.r*.23),gt+4,18),E);Ut.position.y=(gt+4)/2-.5,Ut.castShadow=!0,Ze.add(Ut);let wt=new je(new yn(2.2,2.2,gt+7,10),p);if(wt.position.y=(gt+7)/2-.5,Ze.add(wt),he===0){let jt=new je(new Ji(ee.r*.78,1.3,8,48),x);jt.rotation.x=Math.PI/2,jt.position.y=gt+.8,Ze.add(jt)}a.add(Ze),q.push(Ze),re.push(vt)});let pe=[{g:0,off:.4},{g:0,off:3.5},{g:1,off:1.2},{g:2,off:2.2},{g:3,off:.3},{g:4,off:4.1},{g:5,off:2.6},{g:6,off:5},{g:8,off:1.7},{g:9,off:.9},{g:10,off:3.3},{g:12,off:4.4}],Ae=[];pe.forEach((ee,he)=>{let Ce=Yf[ee.g].r-11,gt=new zt({color:2830656,metalness:.7,roughness:.3,emissive:1929128,emissiveIntensity:.5}),vt=new je(new yn(6.2,6.6,1.6,18),gt);vt.position.set(Math.cos(ee.off)*Ce,(ee.g===0?6.5:5)+.9,Math.sin(ee.off)*Ce),q[ee.g].add(vt);let Et=new je(new Ji(6.6,.8,6,20),x);Et.rotation.x=Math.PI/2,Et.position.copy(vt.position),Et.position.y+=.6,q[ee.g].add(Et),Ae.push({mesh:vt,mat:gt,idx:he})});let $e=[];[{x:58,y:92,r:15},{x:112,y:56,r:24},{x:270,y:72,r:15}].forEach(ee=>{let he=new mn;he.position.set($t(ee.x),0,Jt(ee.y));let Ze=new je(new yn(ee.r+4,ee.r+6,4,28),x);Ze.position.y=2,Ze.receiveShadow=!0,he.add(Ze);let Ce=new zt({color:15921386,metalness:.1,roughness:.35,emissive:6962431,emissiveIntensity:.5,transparent:!0,opacity:.92}),gt=new je(new yn(ee.r*.92,ee.r,12,28,1,!0),Ce);gt.position.y=10,he.add(gt);let vt=new zt({color:12159540,metalness:.85,roughness:.25,emissive:3809800,emissiveIntensity:.4}),Et=new je(new yn(ee.r*.98,ee.r*1.02,4,28),vt);Et.position.y=18,Et.castShadow=!0,he.add(Et);let Ut=new je(new Li(ee.r*.28,14,10),p);Ut.position.y=21,he.add(Ut);let wt=new ei(10514687,10,120,1.5);wt.position.y=14,he.add(wt),a.add(he),$e.push({cap:Et,capMat:vt,skirtMat:Ce,light:wt,base:he})});let xe=[];[{ax:24,ay:556,bx:64,by:624,side:-1},{ax:302,ay:556,bx:262,by:624,side:1}].forEach(ee=>{let he=ee.side*16,Ze=new Zi,Ce=[[ee.ax+he,ee.ay],[ee.bx+he,ee.by],[ee.bx,ee.by],[ee.ax,ee.ay]];Ze.moveTo($t(Ce[0][0]),-Jt(Ce[0][1]));for(let Bn=1;Bn<Ce.length;Bn++)Ze.lineTo($t(Ce[Bn][0]),-Jt(Ce[Bn][1]));Ze.closePath();let gt=new yr(Ze,{depth:9,bevelEnabled:!0,bevelThickness:1,bevelSize:.8,bevelSegments:1});gt.rotateX(-Math.PI/2);let vt=new zt({color:7217712,metalness:.3,roughness:.32,emissive:3803696,emissiveIntensity:.4}),Et=new je(gt,vt);Et.position.y=.5,Et.castShadow=!0,a.add(Et);let Ut=Math.hypot(ee.bx-ee.ax,ee.by-ee.ay),wt=new zt({color:12071466,roughness:.5,metalness:.05,emissive:4196360,emissiveIntensity:.4}),jt=new je(new yn(4.6,4.6,Ut,12),wt);jt.position.set($t((ee.ax+ee.bx)/2),11,Jt((ee.ay+ee.by)/2));let Vt=new F(ee.bx-ee.ax,0,ee.by-ee.ay).normalize();jt.quaternion.setFromUnitVectors(new F(0,1,0),Vt),jt.castShadow=!0,a.add(jt);for(let[Bn,Je]of[[ee.ax,ee.ay],[ee.bx,ee.by]]){let rt=new je(new yn(3.6,4,18,12),p);rt.position.set($t(Bn),9,Jt(Je)),a.add(rt)}let qn=new ei(16742986,0,120,1.5);qn.position.set($t((ee.ax+ee.bx)/2+he/2),24,Jt((ee.ay+ee.by)/2)),a.add(qn),xe.push({mat:vt,rubberMat:wt,light:qn})});let Ve=[],be=[];for(let ee=0;ee<2;ee++){let he=new mn,Ze=new zt({color:15909198,metalness:.25,roughness:.32,emissive:3810308,emissiveIntensity:.35}),Ce=new je(Zf(56),Ze);Ce.position.y=1,Ce.castShadow=!0,he.add(Ce);let gt=new je(Zf(56,9.4,5.9,4),new zt({color:16052194,roughness:.55}));gt.position.y=4.5,gt.scale.set(1,1,1),he.add(gt);let vt=new je(new yn(3.2,3.2,16,12),p);vt.position.y=8,he.add(vt),a.add(he),Ve.push(he),be.push(Ze)}let Oe=new mn,At=new je(new yn(3.2,3.2,22,12),_);At.rotation.x=Math.PI/2,At.position.y=6,Oe.add(At);let qe=new je(new yn(6,6,6,14),new zt({color:13120044,roughness:.4}));qe.rotation.x=Math.PI/2,qe.position.set(0,6,12),Oe.add(qe),Oe.position.set($t(Mx),0,Jt(730)),a.add(Oe);let ut=[],mt=Ia([[0,"rgba(0,0,0,0.7)"],[.55,"rgba(0,0,0,0.3)"],[1,"rgba(0,0,0,0)"]]),te=[],me=[],ue=new Li(bs,28,20),Le=new Qn(bs*3.2,bs*3.2);Le.rotateX(-Math.PI/2);let _e=new Ji(bs+3.5,1.1,6,24);_e.rotateX(Math.PI/2);for(let ee=0;ee<su;ee++){let he=new je(ue,p);he.castShadow=!0,he.visible=!1,a.add(he),ut.push(he);let Ze=new je(Le,new fi({map:mt,transparent:!0,depthWrite:!1,opacity:.8}));Ze.visible=!1,a.add(Ze),te.push(Ze);let Ce=new je(_e,new fi({color:7920895,transparent:!0,opacity:.9,depthWrite:!1}));Ce.visible=!1,a.add(Ce),me.push(Ce)}let it=Ia([[0,"rgba(190,250,255,0.9)"],[.4,"rgba(120,220,255,0.35)"],[1,"rgba(80,180,255,0)"]]),O=Ia([[0,"rgba(236,217,255,0.9)"],[.4,"rgba(170,120,255,0.35)"],[1,"rgba(120,80,255,0)"]]),oe=Rx(),we=ee=>{let he=new mn,Ze=new zt({color:ee?14468351:13170431,emissive:ee?8015103:3983615,emissiveIntensity:.9,transparent:!0,opacity:.72,roughness:.3,metalness:0,depthWrite:!1,side:Un}),Ce=new je(oe,Ze);he.add(Ce);let gt=new zt({color:1054760,emissive:ee?14201087:10483455,emissiveIntensity:2.2});for(let Ut of[-4.4,4.4]){let wt=new je(new Li(2.3,10,8),gt);wt.position.set(Ut,11,10.4),wt.scale.set(1,1.35,.6),he.add(wt)}let vt=new mr(new Wi({map:ee?O:it,transparent:!0,depthWrite:!1,blending:xr,opacity:.75}));vt.scale.set(58,64,1),vt.position.y=4,he.add(vt);let Et=new ei(ee?11567359:7397631,30,150,1.4);return Et.position.y=16,he.add(Et),he.visible=!1,a.add(he),{grp:he,mat:Ze}},Ge=we(!1),P=we(!0),dt=new mn,tt=new zt({color:16769258,emissive:16752576,emissiveIntensity:.7,transparent:!0,opacity:.85,depthWrite:!1,side:Un});dt.add(new je(oe,tt));let _t=new zt({color:2101272,emissive:16777215,emissiveIntensity:.6});for(let ee of[-4.4,4.4]){let he=new je(new Li(2.4,10,8),_t);he.position.set(ee,11,10.4),he.scale.set(1,1.3,.6),dt.add(he)}let le=new fi({color:16740250,transparent:!0,opacity:.7});for(let ee of[-7.5,7.5]){let he=new je(new Li(2.2,8,6),le);he.position.set(ee,6.5,9.6),he.scale.set(1,.7,.4),dt.add(he)}dt.visible=!1,a.add(dt);let Tt=Ia([[0,"rgba(200,255,120,0.95)"],[.45,"rgba(139,232,60,0.55)"],[1,"rgba(94,196,40,0)"]]),ke=[];for(let ee=0;ee<au;ee++){let he=new mr(new Wi({map:Tt,transparent:!0,depthWrite:!1,opacity:.9,toneMapped:!1}));he.visible=!1,a.add(he),ke.push(he)}let We=new mn;We.position.set($t(wr.x),0,Jt(wr.y));let w=new zt({color:328456,roughness:.8,metalness:.1}),v=new je(new yn(wr.r,wr.r,1.2,32),w);v.position.y=.4,We.add(v);let k=new je(new Ji(wr.r+1.5,2.2,8,36),x);k.rotation.x=Math.PI/2,k.position.y=1.6,We.add(k);let se=(()=>{let ee=document.createElement("canvas");ee.width=128,ee.height=128;let he=ee.getContext("2d");he.clearRect(0,0,128,128);for(let Ce=0;Ce<3;Ce++){he.beginPath();for(let gt=0;gt<=40;gt++){let vt=gt/40,Et=Ce*(Math.PI*2/3)+vt*4.2,Ut=6+vt*52,wt=64+Math.cos(Et)*Ut,jt=64+Math.sin(Et)*Ut;gt===0?he.moveTo(wt,jt):he.lineTo(wt,jt)}he.strokeStyle=Ce===1?"rgba(190,140,255,0.9)":"rgba(125,255,170,0.9)",he.lineWidth=6,he.shadowColor="#8dffb0",he.shadowBlur=8,he.stroke()}return new qi(ee)})(),j=new je(new Qn(wr.r*2,wr.r*2),new fi({map:se,transparent:!0,depthWrite:!1,blending:xr,opacity:.85}));j.rotation.x=-Math.PI/2,j.position.y=1.3,We.add(j);let fe=Ia([[0,"rgba(160,255,190,0.8)"],[.5,"rgba(150,100,255,0.3)"],[1,"rgba(80,40,160,0)"]]),ye=new mr(new Wi({map:fe,transparent:!0,depthWrite:!1,blending:xr,opacity:.6}));ye.scale.set(70,70,1),ye.position.y=8,We.add(ye);let Y=new ei(8257450,18,130,1.5);Y.position.y=18,We.add(Y),a.add(We);let Z=null,ge=null,De=ee=>{if(Z)return;Z=new qi(ee),Z.colorSpace=an;let he=new Qn(xn,vn);he.rotateX(-Math.PI/2);let Ze=new fi({map:Z,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1});ge=new je(he,Ze),ge.position.y=30,ge.renderOrder=999,a.add(ge)},C=new Qn(xn+6,vn+10);C.rotateX(-Math.PI/2);let U=new je(C,new hs({color:14477567,transparent:!0,opacity:.02,roughness:.06,metalness:.1,envMapIntensity:.4,depthWrite:!1}));U.position.y=52,a.add(U);let K=390,ne=700,de=new F(0,-6,34),ve=(ee,he)=>{K=Math.max(1,ee),ne=Math.max(1,he);let Ze=K/ne;n.setSize(K,ne,!1),s.aspect=Ze;let Ce=27*(Math.PI/180),gt=s.fov*Math.PI/180,vt=Math.tan(gt/2),Et=vt*Ze,wt=(vn/2+26)*Math.cos(Ce)/vt+30,jt=(xn/2+24)/Et+vn/2*Math.sin(Ce),Vt=Math.max(wt,jt)*.93;s.position.set(0,Math.cos(Ce)*Vt,de.z+Math.sin(Ce)*Vt),s.lookAt(de),s.updateProjectionMatrix(),s.updateMatrixWorld()},He=new F,ae=(ee,he,Ze=12)=>(He.set($t(ee),Ze,Jt(he)),a.localToWorld(He),He.project(s),{sx:(He.x*.5+.5)*K,sy:(-He.y*.5+.5)*ne}),at=new _a,Se=new Ln(new F(0,1,0),0),Ee=new ce,ct=new F,qt=(ee,he)=>(Ee.set(ee/K*2-1,-(he/ne)*2+1),at.setFromCamera(Ee,s),at.ray.intersectPlane(Se,ct)?(a.worldToLocal(ct),{x:ct.x+xn/2,y:ct.z+vn/2}):null),An=new ot;return{resize:ve,render:(ee,he,Ze)=>{let Ce=Math.max(0,Math.min(1,ee.nightBlend||0)),gt=ee.ghost?1:0;ee.shakeT>0?a.position.set(ee.shakeX||0,0,ee.shakeY||0):a.position.set(0,0,0);let vt=.5+.5*Math.sin(he*3.1);o.color.setHex(Ce>.01?2759242:3813448),o.intensity=.42-Ce*.2,l.intensity=.42-Ce*.2,c.intensity=1.55-Ce*1.05,c.color.setHex(Ce>.5?10128639:16770756),h.color.setHex(Ce>.5?8015103:10467583),h.intensity=.8+Ce*.6,f.intensity=Ce*(70+vt*30),d.intensity=gt*(60+vt*40)+Ce*20,u.intensity=40-Ce*18,n.toneMappingExposure=.98-Ce*.22,i.background.setRGB(.024+Ce*.02,.02,.04+Ce*.05),M.color.setRGB(1-Ce*.35,1-Ce*.4,1-Ce*.1+gt*0),An.setHex(14264644).lerp(new ot(9406168),Ce*.6),x.color.copy(An);for(let Je=0;Je<q.length;Je++){let rt=ee.angles[Je]||0;Je===ee.jamGear&&(rt+=Math.sin(he*38)*.035),q[Je].rotation.y=-rt}for(let Je of Ae){let rt=ee.balls.some(Yt=>Yt.stuck===Je.idx);Je.mat.emissiveIntensity=rt?2.2:.45+.25*Math.sin(he*4+Je.idx)}let Et=ee.goldenT>0;$e.forEach((Je,rt)=>{let Yt=ee.bumpers[rt],Lt=Yt?Math.min(1,Yt.flash*7):0,si=.5+.25*Math.sin(he*4+rt*2);Je.skirtMat.emissive.setHex(Lt>.15?16765562:Et?16760864:Ce>.5?9063679:6962431),Je.skirtMat.emissiveIntensity=.45+si*.35+Lt*3.4,Je.capMat.emissiveIntensity=.35+Lt*2.4,Je.cap.position.y=18-Lt*3,Je.light.intensity=8+si*8+Lt*160,Je.light.color.setHex(Lt>.15?16769162:Ce>.5?10120447:11570431)}),xe.forEach((Je,rt)=>{let Yt=ee.slings[rt],Lt=Yt?Math.min(1,Yt.flash*6):0;Je.rubberMat.emissiveIntensity=.4+Lt*3,Je.mat.emissiveIntensity=.4+Lt*2,Je.light.intensity=Lt*90});let Ut=[ee.left,ee.right];for(let Je=0;Je<2;Je++){let rt=Ut[Je],Yt=Ve[Je];Yt.position.set($t(rt.px),0,Jt(rt.py)),Yt.rotation.y=-rt.a;let Lt=Je===0?ee.keys.left||ee.ptr.left:ee.keys.right||ee.ptr.right;be[Je].emissiveIntensity=Lt?.9:.35}Oe.position.z=Jt(730+ee.plunger*8);let wt=0;for(let Je of ee.balls){if(Je.cannon)continue;if(wt>=su)break;let rt=ut[wt];rt.visible=!0,rt.position.set($t(Je.x),bs+.6,Jt(Je.y));let Yt=te[wt];Yt.visible=!0,Yt.position.set($t(Je.x)+2,.35,Jt(Je.y)+3);let Lt=me[wt];Lt.visible=Je.stuck>=0||!!Je.carried,Lt.position.set($t(Je.x),bs+.6,Jt(Je.y)),Lt.material.color.setHex(Je.carried?12517375:7920895),wt++}for(;wt<su;wt++)ut[wt].visible=!1,te[wt].visible=!1,me[wt].visible=!1;let jt=(Je,rt)=>{if(!rt){Je.grp.visible=!1;return}Je.grp.visible=!0;let Yt=rt.phase==="fade"?Math.max(0,1-rt.t/.6):Math.min(1,rt.age/.25);Je.mat.opacity=.72*Yt;let Lt=Math.sin(he*5+rt.age)*2.2;Je.grp.position.set($t(rt.x),20+Lt+(rt.held?6:0),Jt(rt.y));let si=rt.x-rt.px;Je.grp.rotation.y=si<-.2?-.5:si>.2?.5:0,Je.grp.rotation.z=Math.sin(he*3+rt.age)*.08,Je.grp.rotation.x=.62,Je.grp.scale.setScalar(rt.held?1.5:1.35)};jt(Ge,ee.ghost),jt(P,ee.ghost2);let Vt=ee.fartGhost,qn=0;if(Vt){let Je=Vt.t>3.8?Math.max(0,1-(Vt.t-3.8)/1):1;if(Vt.travel<=ac+.25){let rt=Ex(Vt.travel),Yt=Math.min(1,Vt.t/.12),Lt=Vt.travel>ac?Math.max(0,1-(Vt.travel-ac)/.25):1;dt.visible=Yt*Lt>.02,dt.position.set($t(rt.x),26+Math.sin(he*9)*1.5,Jt(rt.y)),dt.rotation.z=Vt.freeze>0?.1:-.25,dt.rotation.x=.62,dt.scale.setScalar(Vt.freeze>0?1.6:1.4),tt.opacity=.88*Yt*Lt}else dt.visible=!1;for(let rt of Vt.puffs){if(qn>=au)break;let Yt=Math.min(1,(rt.life-rt.age)/.5)*Math.min(1,rt.age/.08+.3),Lt=ke[qn++];Lt.visible=!0;let si=Math.sin(Vt.t*5+rt.wob)*2;Lt.position.set($t(rt.x+si),16+rt.r*.3,Jt(rt.y));let b=1+rt.age*.6;Lt.scale.set(rt.r*3.2*b,rt.r*3.2*b,1),Lt.material.opacity=.75*Yt*Je}}else dt.visible=!1;for(;qn<au;qn++)ke[qn].visible=!1;j.rotation.z=-he*2.4;let Bn=ee.holeFlash||0;ye.material.opacity=.45+Bn*.5+.1*Math.sin(he*3),Y.intensity=16+Bn*80+(ee.holeDrag?30:0)+Ce*14,Ze&&(De(Ze),Z&&(Z.needsUpdate=!0)),n.render(i,s)},unproject:qt,projectPoint:ae,dispose:()=>{n.dispose(),r.dispose()}}}var c2=globalThis.Audio,h2=globalThis.Avatar,u2=globalThis.AvatarStack,d2=globalThis.Await,f2=globalThis.BackToTop,p2=globalThis.Bars,Cx=globalThis.BulletList,m2=globalThis.Button,g2=globalThis.CalendarHeatmap,Px=globalThis.Callout,y2=globalThis.CardCarousel,_2=globalThis.CardGrid,v2=globalThis.Checkbox,x2=globalThis.Checklist,b2=globalThis.CodeBlock,S2=globalThis.ColumnSeries,M2=globalThis.Columns,T2=globalThis.Confirm,E2=globalThis.ConfirmButton,w2=globalThis.DayView,A2=globalThis.Diagram,R2=globalThis.Divider,C2=globalThis.Equation,P2=globalThis.Floating,I2=globalThis.Footnote,L2=globalThis.Frac,D2=globalThis.Fragment,N2=globalThis.Gallery,F2=globalThis.Grid,U2=globalThis.Heatmap,O2=globalThis.Image,k2=globalThis.Input,B2=globalThis.Legend,G2=globalThis.LineChart,H2=globalThis.LinkButton,z2=globalThis.LinkCards,V2=globalThis.MapView,W2=globalThis.Matrix2x2,X2=globalThis.Metrics,q2=globalThis.MonthView,Y2=globalThis.NumberedList,Kf=globalThis.Page,Z2=globalThis.PageHero,J2=globalThis.PageMeta,K2=globalThis.Paren,$2=globalThis.PhotoStrip,j2=globalThis.Pie,Q2=globalThis.Pow,eE=globalThis.ProductCard,tE=globalThis.ProductRows,nE=globalThis.Properties,iE=globalThis.ProsCons,rE=globalThis.Quote,sE=globalThis.RatingSummary,aE=globalThis.ReplyButton,$f=globalThis.Rows,oE=globalThis.Scatter,jf=globalThis.Section,lE=globalThis.Segmented,cE=globalThis.Select,hE=globalThis.Sequence,uE=globalThis.SourceStamp,dE=globalThis.Sqrt,fE=globalThis.StackedBars,pE=globalThis.Stamp,mE=globalThis.Status,gE=globalThis.Stepper,Ix=globalThis.Steps,yE=globalThis.Suggestions,_E=globalThis.Sum,vE=globalThis.SvgArrow,xE=globalThis.Table,bE=globalThis.TableOfContents,Lx=globalThis.Text,SE=globalThis.TextLink,ou=globalThis.Toggle,ME=globalThis.Venn,TE=globalThis.Video,EE=globalThis.WatchCard,wE=globalThis.WeekView,AE=globalThis.YearInReview,RE=globalThis.computeDAGLayout,CE=globalThis.definePage,PE=globalThis.refreshSources,IE=globalThis.useCallback,La=globalThis.useEffect,oc=globalThis.useGrokTheme,LE=globalThis.useMemo,DE=globalThis.useReducer,ri=globalThis.useRef,NE=globalThis.useSource,bn=globalThis.useState;var Q=Ou(lu()),Xe={ctx:null,master:null,noise:null,enabled:!0,unlocked:!1,log:[],last:{}};function Lp(){if(Xe.ctx)return Xe.ctx;let t=globalThis,e=t.AudioContext||t.webkitAudioContext;if(!e)return null;try{let n=new e,i=n.createGain();i.gain.value=Xe.enabled?.55:0;let r=n.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=6,i.connect(r),r.connect(n.destination);let s=Math.floor(n.sampleRate*1),a=n.createBuffer(1,s,n.sampleRate),o=a.getChannelData(0);for(let l=0;l<s;l++)o[l]=Math.random()*2-1;Xe.ctx=n,Xe.master=i,Xe.noise=a}catch{return null}return Xe.ctx}function Da(){let t=Lp();if(t){if(t.state!=="running")try{let e=t.resume();e&&typeof e.then=="function"&&e.then(()=>{Xe.unlocked=t.state==="running"}).catch(()=>{})}catch{}try{let e=t.createBuffer(1,1,22050),n=t.createBufferSource();n.buffer=e,n.connect(t.destination),n.start(0)}catch{}Xe.unlocked=t.state==="running"}}var Tu=.12,Tc=t=>440*Math.pow(2,(t-69)/12),Ye={bus:null,calliopeBus:null,organBus:null,timer:null,running:!1,nextTime:0,step:0,mode:"calliope",starts:0,stops:0,notes:0},Fx=[48,45,41,43,48,45,41,43],Ux=[!1,!0,!1,!1,!1,!0,!1,!1],Ox=[[76,0,79,76,72,0,74,76],[72,0,76,81,79,76,0,0],[77,0,81,77,72,74,76,77],[74,0,79,83,81,79,74,71],[76,79,84,79,76,0,79,81],[81,79,76,72,76,0,74,72],[77,76,74,72,74,0,77,81],[79,0,74,0,71,74,79,0]],kx=[45,41,48,40,45,41,38,40],Bx=[!0,!1,!1,!1,!0,!1,!0,!1],np=[[76,72],[77,76],[76,79],[71,68],[76,81],[77,72],[74,77],[76,68]];function Gx(){let t=Xe.ctx;return!t||!Xe.master?null:(Ye.bus||(Ye.bus=t.createGain(),Ye.bus.gain.value=Tu,Ye.bus.connect(Xe.master),Ye.calliopeBus=t.createGain(),Ye.calliopeBus.gain.value=1,Ye.calliopeBus.connect(Ye.bus),Ye.organBus=t.createGain(),Ye.organBus.gain.value=0,Ye.organBus.connect(Ye.bus)),Ye.bus)}function Wa(t,e,n,i,r,s,a){let o=t.createGain();return o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(a,n+i),o.gain.setValueAtTime(a,n+i+r),o.gain.exponentialRampToValueAtTime(1e-4,n+i+r+s),o.connect(e),o}function Hx(t,e,n,i,r){let s=Ye.calliopeBus,a=Tc(e),o=Wa(t,s,n,.02,i*.6,i*.4+.05,r),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=3200,l.Q.value=.8,l.connect(o);let c=t.createOscillator();c.type="sine",c.frequency.value=5.4;let h=t.createGain();h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(a*.008,n+.12),c.connect(h);for(let p of[-7,7]){let _=t.createOscillator();_.type="triangle",_.frequency.value=a,_.detune.value=p,h.connect(_.detune),_.connect(l),_.start(n),_.stop(n+i+.12)}let u=t.createOscillator();u.type="square",u.frequency.value=a*2;let d=t.createBiquadFilter();d.type="lowpass",d.frequency.value=2200;let f=t.createGain();f.gain.value=.12,u.connect(d),d.connect(f),f.connect(o),u.start(n),u.stop(n+i+.12),c.start(n),c.stop(n+i+.12),Ye.notes++}function Ss(t,e,n,i){let r=Tc(e),s=Wa(t,Ye.calliopeBus,n,.005,.02,.22,i),a=t.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1400,n),a.frequency.exponentialRampToValueAtTime(220,n+.24),a.connect(s);for(let[o,l]of[["triangle",.8],["sine",.6]]){let c=t.createOscillator();c.type=o,c.frequency.value=o==="sine"?r/2:r;let h=t.createGain();h.gain.value=l,c.connect(h),h.connect(a),c.start(n),c.stop(n+.3)}Ye.notes++}function zx(t,e,n,i){if(!Xe.noise)return;let r=t.createBufferSource();r.buffer=Xe.noise;let s=t.createBiquadFilter();s.type="bandpass",s.frequency.value=n?2400:1500,s.Q.value=9;let a=Wa(t,Ye.calliopeBus,e,.001,.004,.045,i);r.connect(s),s.connect(a),r.start(e),r.stop(e+.07),Ye.notes++}function Na(t,e,n,i,r,s=!1){let a=Ye.organBus,o=Wa(t,a,n,s?.08:.05,i*.8,.25,r),l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=s?600:2600,l.connect(o);for(let c of e){let h=Tc(c);for(let[u,d,f]of[[1,"sine",.7],[2,"triangle",.28],[3,"sine",.1],[4,"sine",.08]]){if(s&&u>2)continue;let p=t.createOscillator();p.type=d,p.frequency.value=h*u;let _=t.createGain();_.gain.value=f/e.length,p.connect(_),_.connect(l),p.start(n),p.stop(n+i+.35)}}Ye.notes++}function ip(t,e,n){let i=Tc(e),r=Wa(t,Ye.organBus,n,.01,.05,1.6,.16);for(let[s,a]of[[1,1],[2.76,.3],[5.4,.12]]){let o=t.createOscillator();o.type="sine",o.frequency.value=i*s;let l=t.createGain();l.gain.value=a,o.connect(l),l.connect(r),o.start(n),o.stop(n+1.8)}Ye.notes++}function Vx(t,e,n,i){let r=Xe.ctx,s=Math.floor(e/16),a=e%16;if(Ye.mode==="calliope"){let o=Fx[s],l=Ux[s];if(a%2===0){let h=Ox[s][a/2];h&&Hx(r,h,n,i*1.7,.5)}a%4===0&&zx(r,n,a/4%2===0,a===0?.55:.4);let c=o+7;a===0?Ss(r,o,n,.7):a===4?Ss(r,c,n,.55):a===6?Ss(r,c+(l?3:4),n,.3):a===8?Ss(r,o+12,n,.6):a===12?Ss(r,c,n,.55):a===14&&Ss(r,o+(s%2===1?11:12),n,.32)}else{let o=kx[s],l=Bx[s],c=o+(l?3:4);if(a===0&&(Na(r,[o+12,c+12,o+19],n,i*15,.55),Na(r,[o-12,o-12+12],n,i*15,.6,!0)),a===8){let h=np[s][1];Na(r,[h],n,i*7,.5)}a===0&&Na(r,[np[s][0]],n,i*7,.5),a===8&&Na(r,[o-12],n,i*6,.35,!0),(s===3||s===7)&&a===12&&ip(r,s===3?88:87,n),s===5&&a===4&&ip(r,84,n)}}function rp(t){let e=Xe.ctx,n=t();if(!e||!n||!Ye.running)return;let i=n.midnightT>0?"organ":"calliope";if(i!==Ye.mode){Ye.mode=i;let o=e.currentTime,l=Ye.calliopeBus,c=Ye.organBus;l.gain.cancelScheduledValues(o),c.gain.cancelScheduledValues(o),l.gain.setTargetAtTime(i==="calliope"?1:0,o,.25),c.gain.setTargetAtTime(i==="organ"?1:0,o,.25)}let r=Math.max(1,Math.min(2.2,n.speed||1)),a=60/Math.min(150,116*(1+(r-1)*.45))/4;for(Ye.nextTime<e.currentTime-.2&&(Ye.nextTime=e.currentTime+.05);Ye.nextTime<e.currentTime+.15;)Vx(n,Ye.step,Ye.nextTime,a),Ye.nextTime+=a,Ye.step=(Ye.step+1)%128}function Wx(t){if(Ye.running)return;let e=Xe.ctx;if(!e||e.state!=="running"||!Xe.enabled)return;let n=Gx();!n||!e||(n.gain.cancelScheduledValues(e.currentTime),n.gain.setValueAtTime(Tu,e.currentTime),Ye.running=!0,Ye.starts++,Ye.nextTime=e.currentTime+.06,Ye.timer=setInterval(()=>rp(t),30),rp(t))}function Eu(){Ye.timer!==null&&(clearInterval(Ye.timer),Ye.timer=null),Ye.running&&Ye.stops++,Ye.running=!1;let t=Xe.ctx;if(t&&Ye.bus){let e=t.currentTime;Ye.bus.gain.cancelScheduledValues(e),Ye.bus.gain.setTargetAtTime(0,e,.05);let n=Ye.bus;setTimeout(()=>{Ye.running||(n.gain.cancelScheduledValues(t.currentTime),n.gain.setValueAtTime(Tu,t.currentTime))},400)}}function Xx(t,e){Xe.enabled&&t.timerStarted&&t.phase!=="over"?Wx(e):Ye.running&&Eu()}globalThis.__pinMusic=Ye;function qx(t){Xe.enabled=t,Xe.master&&Xe.ctx&&Xe.master.gain.setTargetAtTime(t?.55:0,Xe.ctx.currentTime,.02),t||Eu()}function Qe(t,e,n,i,r,s,a,o){if(!Xe.master)return;let l=t.createOscillator();l.type=e,o?.detune&&(l.detune.value=o.detune),l.frequency.setValueAtTime(Math.max(20,n),r),i!==n&&l.frequency.exponentialRampToValueAtTime(Math.max(20,i),r+s);let c=t.createGain(),h=o?.attack??.003;c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(a,r+h),c.gain.exponentialRampToValueAtTime(1e-4,r+s),l.connect(c),c.connect(Xe.master),l.start(r),l.stop(r+s+.02)}function Ft(t,e,n,i,r,s,a,o=1){if(!Xe.master||!Xe.noise)return;let l=t.createBufferSource();l.buffer=Xe.noise;let c=t.createBiquadFilter();c.type=r,c.Q.value=o,c.frequency.setValueAtTime(Math.max(20,s),e),a!==s&&c.frequency.exponentialRampToValueAtTime(Math.max(20,a),e+n);let h=t.createGain();h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(i,e+.002),h.gain.exponentialRampToValueAtTime(1e-4,e+n),l.connect(c),c.connect(h),h.connect(Xe.master),l.start(e),l.stop(e+n+.02)}function xi(t,e,n,i,r){Qe(t,"sine",n,n,e,i,r),Qe(t,"sine",n*2.76,n*2.76,e,i*.55,r*.35),Qe(t,"sine",n*5.4,n*5.4,e,i*.3,r*.15)}function ht(t){if(Xe.log.push(t),Xe.log.length>300&&Xe.log.splice(0,Xe.log.length-300),!Xe.enabled)return;let e=Xe.ctx;if(!e||e.state!=="running")return;let n=e.currentTime,r={bumper:.04,bumperGhost:.04,thunk:.05,knock:.05,scoop:.05,sling:.05,pendulum:.06}[t]??0;if(r&&Xe.last[t]!==void 0&&n-Xe.last[t]<r)return;Xe.last[t]=n;let s=n+.005;switch(t){case"flipper":Ft(e,s,.016,.85,"bandpass",2500,1900,1.1),Qe(e,"sine",140,65,s,.055,.75),Qe(e,"triangle",150,70,s,.05,.3),Qe(e,"sine",620,600,s,.02,.09);break;case"flipperReturn":Ft(e,s,.01,.3,"bandpass",2200,1700,1.2),Qe(e,"sine",118,96,s,.035,.26);break;case"launch":Ft(e,s,.08,.35,"bandpass",900,400,1),Qe(e,"sine",140,70,s,.1,.3);break;case"bumper":Ft(e,s,.03,.35,"highpass",2500,2500),xi(e,s,1180,.22,.28),Qe(e,"triangle",420,180,s,.08,.25);break;case"bumperGhost":Ft(e,s,.03,.28,"highpass",1800,1800),xi(e,s,740,.32,.28),xi(e,s+.01,784,.3,.12),Qe(e,"triangle",260,120,s,.1,.22);break;case"sling":Ft(e,s,.05,.3,"bandpass",1400,700,1.5),Qe(e,"square",300,150,s,.06,.08);break;case"thunk":Ft(e,s,.035,.45,"bandpass",1100,600,3),Qe(e,"sine",330,150,s,.09,.35),Qe(e,"sine",1320,1200,s,.05,.08);break;case"knock":Ft(e,s,.03,.5,"highpass",3200,3200),Qe(e,"sine",2600,2300,s,.07,.18),Qe(e,"sine",3900,3600,s,.05,.1),Qe(e,"triangle",520,300,s,.05,.15);break;case"gearStop":for(let a=0;a<4;a++)Ft(e,s+a*.055,.025,.3-a*.04,"bandpass",2200-a*250,1500,4);Qe(e,"triangle",160,70,s+.2,.12,.25);break;case"gearResume":Qe(e,"triangle",90,150,s,.12,.25);for(let a=0;a<3;a++)Ft(e,s+.05+a*.05,.022,.22,"bandpass",1600+a*250,1800,4);break;case"ghost":{Ft(e,s,.9,.35,"bandpass",400,2800,6),Ft(e,s+.25,.8,.25,"bandpass",2600,500,6),Qe(e,"sine",520,1040,s,.5,.08),Qe(e,"sine",530,1060,s,.5,.06);break}case"scoop":Qe(e,"sine",1760,1760,s,.12,.12),Qe(e,"sine",2349,2349,s+.04,.12,.1),Qe(e,"sine",2794,2794,s+.08,.14,.08);break;case"knocker":Ft(e,s,.05,.95,"bandpass",1500,500,.8),Qe(e,"triangle",220,70,s,.09,.7),Qe(e,"sine",95,55,s,.14,.55),Ft(e,s+.07,.03,.35,"bandpass",2200,900,1);break;case"nudge":Qe(e,"sine",120,45,s,.18,.7),Ft(e,s,.07,.4,"lowpass",600,200);break;case"danger":Qe(e,"square",150,150,s,.12,.12),Qe(e,"square",150,150,s+.17,.12,.12);break;case"tilt":Qe(e,"sawtooth",110,100,s,.55,.16),Qe(e,"square",165,150,s,.55,.1),Ft(e,s,.3,.3,"lowpass",500,150);break;case"tiltClear":Qe(e,"sine",440,440,s,.1,.14),Qe(e,"sine",660,660,s+.1,.14,.14);break;case"midnight":xi(e,s,392,1.2,.22),xi(e,s+.35,311,1.4,.22),Qe(e,"sine",98,98,s,1.2,.12);break;case"pendulum":Ft(e,s,.02,.4,"highpass",3e3,3e3),Qe(e,"sine",1800,1500,s,.05,.12);break;case"jam":Ft(e,s,.05,.5,"bandpass",2600,1400,5),Qe(e,"square",620,540,s,.07,.07);for(let a=0;a<5;a++)Ft(e,s+.1+a*.06,.025,.22-a*.03,"bandpass",3e3-a*200,2200,6);break;case"wrench":Ft(e,s,.03,.6,"highpass",2800,2800),Qe(e,"sine",2100,1700,s,.12,.22),Qe(e,"sine",3150,2900,s,.08,.12),Qe(e,"triangle",380,200,s,.08,.2);break;case"skill":Qe(e,"sine",1319,1319,s,.14,.16),Qe(e,"sine",1661,1661,s+.07,.14,.16),Qe(e,"sine",2093,2093,s+.14,.3,.16),xi(e,s+.14,2637,.4,.08);break;case"trapOpen":Ft(e,s,.35,.25,"bandpass",700,1800,3),Qe(e,"triangle",180,320,s,.3,.14);break;case"cannonCharge":Ft(e,s,.6,.35,"bandpass",300,2400,4),Qe(e,"sawtooth",90,300,s,.65,.08);break;case"cannonShot":Ft(e,s,.25,.8,"lowpass",1800,200),Qe(e,"sine",160,45,s,.3,.6),Qe(e,"triangle",600,200,s,.1,.2);break;case"fart":{let o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(135,s),o.frequency.exponentialRampToValueAtTime(52,s+.7);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(28,s),l.frequency.linearRampToValueAtTime(19,s+.7);let c=e.createGain();c.gain.setValueAtTime(26,s),c.gain.linearRampToValueAtTime(9,s+.7),l.connect(c),c.connect(o.frequency);let h=e.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.5,s+.015),h.gain.setValueAtTime(.5,s+.4),h.gain.exponentialRampToValueAtTime(1e-4,s+.7);let u=e.createGain();u.gain.setValueAtTime(.2,s),l.connect(u),u.connect(h.gain);let d=e.createBiquadFilter();if(d.type="lowpass",d.frequency.setValueAtTime(1400,s),d.frequency.exponentialRampToValueAtTime(420,s+.7),d.Q.value=2.5,o.connect(d),d.connect(h),h.connect(Xe.master),o.start(s),o.stop(s+.7+.05),l.start(s),l.stop(s+.7+.05),Xe.noise){let E=e.createBufferSource();E.buffer=Xe.noise;let S=e.createBiquadFilter();S.type="bandpass",S.frequency.setValueAtTime(350,s),S.frequency.exponentialRampToValueAtTime(240,s+.7),S.Q.value=2.2;let A=e.createGain();A.gain.setValueAtTime(1e-4,s);for(let M=0;M<14;M++){let y=s+M*.045;A.gain.linearRampToValueAtTime(M%2===0?.55:.12,y+.012),A.gain.linearRampToValueAtTime(M%2===0?.18:.4,y+.034)}A.gain.exponentialRampToValueAtTime(1e-4,s+.7),E.connect(S),S.connect(A),A.connect(Xe.master),E.start(s),E.stop(s+.7+.05)}let f=s+.72,p=e.createOscillator();p.type="sawtooth",p.frequency.setValueAtTime(210,f),p.frequency.exponentialRampToValueAtTime(120,f+.2);let _=e.createOscillator();_.type="sine",_.frequency.setValueAtTime(34,f);let g=e.createGain();g.gain.setValueAtTime(30,f),_.connect(g),g.connect(p.frequency);let m=e.createGain();m.gain.setValueAtTime(1e-4,f),m.gain.linearRampToValueAtTime(.38,f+.015),m.gain.exponentialRampToValueAtTime(1e-4,f+.22);let x=e.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(1600,f),x.Q.value=3,p.connect(x),x.connect(m),m.connect(Xe.master),p.start(f),p.stop(f+.25),_.start(f),_.stop(f+.25),Ft(e,f,.12,.3,"bandpass",420,300,2.2);break}case"ghostCatch":{let o=e.createGain();o.gain.setValueAtTime(1e-4,s),o.gain.linearRampToValueAtTime(.42,s+.05),o.gain.setValueAtTime(.42,s+.26),o.gain.exponentialRampToValueAtTime(1e-4,s+.48),o.connect(Xe.master);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(7,s),l.frequency.linearRampToValueAtTime(6.2,s+.48);let c=e.createGain();c.gain.setValueAtTime(22,s),c.gain.linearRampToValueAtTime(38,s+.48),l.connect(c);for(let[h,u,d]of[["sine",.75,0],["triangle",.3,7]]){let f=e.createOscillator();f.type=h,f.detune.value=d,f.frequency.setValueAtTime(520,s),f.frequency.exponentialRampToValueAtTime(740,s+.17),f.frequency.exponentialRampToValueAtTime(360,s+.48),c.connect(f.frequency);let p=e.createGain();p.gain.value=u,f.connect(p),p.connect(o),f.start(s),f.stop(s+.48+.05)}if(l.start(s),l.stop(s+.48+.05),Xe.noise){let h=e.createBufferSource();h.buffer=Xe.noise;let u=e.createBiquadFilter();u.type="bandpass",u.Q.value=1.6,u.frequency.setValueAtTime(1400,s),u.frequency.exponentialRampToValueAtTime(2600,s+.17),u.frequency.exponentialRampToValueAtTime(900,s+.48);let d=e.createGain();d.gain.setValueAtTime(1e-4,s),d.gain.linearRampToValueAtTime(.16,s+.08),d.gain.exponentialRampToValueAtTime(1e-4,s+.48),h.connect(u),u.connect(d),d.connect(Xe.master),h.start(s),h.stop(s+.48+.05)}break}case"megaFart":{Qe(e,"sine",90,32,s,.45,.7),Ft(e,s,.2,.5,"lowpass",300,60);let o=e.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(82,s),o.frequency.exponentialRampToValueAtTime(30,s+1.3);let l=e.createOscillator();l.type="sine",l.frequency.setValueAtTime(19,s),l.frequency.linearRampToValueAtTime(11,s+1.3);let c=e.createGain();c.gain.setValueAtTime(20,s),c.gain.linearRampToValueAtTime(6,s+1.3),l.connect(c),c.connect(o.frequency);let h=e.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.linearRampToValueAtTime(.62,s+.02),h.gain.setValueAtTime(.62,s+.85),h.gain.exponentialRampToValueAtTime(1e-4,s+1.3);let u=e.createGain();u.gain.setValueAtTime(.26,s),l.connect(u),u.connect(h.gain);let d=e.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(700,s),d.frequency.exponentialRampToValueAtTime(180,s+1.3),d.Q.value=3,o.connect(d),d.connect(h),h.connect(Xe.master),o.start(s),o.stop(s+1.3+.05),l.start(s),l.stop(s+1.3+.05);let f=e.createOscillator();f.type="square",f.frequency.setValueAtTime(41,s),f.frequency.exponentialRampToValueAtTime(22,s+1.3);let p=e.createGain();p.gain.setValueAtTime(1e-4,s),p.gain.linearRampToValueAtTime(.22,s+.03),p.gain.setValueAtTime(.22,s+.8),p.gain.exponentialRampToValueAtTime(1e-4,s+1.3);let _=e.createBiquadFilter();if(_.type="lowpass",_.frequency.value=140,f.connect(_),_.connect(p),p.connect(Xe.master),f.start(s),f.stop(s+1.3+.05),Xe.noise){let m=e.createBufferSource();m.buffer=Xe.noise;let x=e.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(220,s),x.frequency.exponentialRampToValueAtTime(120,s+1.3),x.Q.value=1.8;let E=e.createGain();E.gain.setValueAtTime(1e-4,s);for(let S=0;S<20;S++){let A=s+S*.06;E.gain.linearRampToValueAtTime(S%2===0?.6:.15,A+.015),E.gain.linearRampToValueAtTime(S%2===0?.2:.42,A+.045)}E.gain.exponentialRampToValueAtTime(1e-4,s+1.3),m.connect(x),x.connect(E),E.connect(Xe.master),m.start(s),m.stop(s+1.3+.05)}let g=s+1.28;Qe(e,"sawtooth",70,34,g,.3,.3),Ft(e,g,.25,.3,"lowpass",260,80);break}case"gremlinYeet":Qe(e,"square",900,2400,s,.12,.16),Qe(e,"square",2300,700,s+.12,.16,.14),Ft(e,s,.32,.3,"bandpass",600,4500,1.5),Qe(e,"sine",300,1400,s+.05,.25,.12);break;case"goldenBumpers":[523,659,784,1047].forEach((a,o)=>{xi(e,s+o*.09,a,.5,.22),Qe(e,"triangle",a,a,s+o*.09,.18,.1)}),[1047,1319,1568,2093].forEach((a,o)=>xi(e,s+.4+o*.07,a,.7,.16)),[523,659,784,1047].forEach(a=>Qe(e,"sine",a,a,s+.4,.9,.07));break;case"frenzy":[523,659,784,1047,1319].forEach((a,o)=>Qe(e,"square",a,a,s+o*.06,.12,.07));break}}var Ie=350,Be=756,rn=310,Wn=330,vc=96,Ct=8.5,Yx=430,Dp=752,xc=.5,sp=-.5,Zx=17,Jx=[{x:160,y:290,r:56},{x:160,y:200,r:34},{x:74,y:290,r:30},{x:244,y:290,r:28},{x:160,y:378,r:32},{x:110.9,y:165.6,r:26},{x:207.5,y:166.7,r:24},{x:41.5,y:322.5,r:16},{x:280.8,y:326.8,r:24},{x:124,y:420.9,r:24},{x:197.3,y:422.4,r:26},{x:65.7,y:149.2,r:22},{x:250.7,y:151,r:22}],It=Jx.map(t=>({...t,teeth:Math.round(t.r/2.8)})),Kx=[[0,1],[0,2],[0,3],[0,4],[1,5],[1,6],[2,7],[3,8],[4,9],[4,10],[5,11],[6,12]],Np=It.map(()=>-1);Kx.forEach(([t,e])=>{Np[e]=t});var rr=[{g:0,off:.4},{g:0,off:3.5},{g:1,off:1.2},{g:2,off:2.2},{g:3,off:.3},{g:4,off:4.1},{g:5,off:2.6},{g:6,off:5},{g:8,off:1.7},{g:9,off:.9},{g:10,off:3.3},{g:12,off:4.4}],$x=[{x:58,y:92},{x:112,y:56},{x:270,y:72}],jx=[{ax:24,ay:556,bx:64,by:624},{ax:302,ay:556,bx:262,by:624}],bc=13,wu=300,Qx=.02,Fp=1.4;function Up(t){let e=Math.max(0,Math.ceil(t-1e-6)),n=Math.floor(e/60),i=e%60;return n+":"+(i<10?"0":"")+i}var eb=.25,Op=2,Au=.6,Sc=3,tb=1.25,ka=706;function nb(){return $x.map((t,e)=>({x:t.x,y:t.y,r:e===1?24:15,flash:0}))}function ib(){return jx.map((t,e)=>{let n=t.bx-t.ax,i=t.by-t.ay,r=Math.hypot(n,i)||1,s=-i/r,a=n/r,o=(t.ax+t.bx)/2;return(e===0&&s<0||e===1&&s>0)&&(s=-s,a=-a),{...t,nx:s,ny:a,flash:0}})}function Lr(){return{x:Wn,y:ka,vx:0,vy:0,lane:!0,stuck:-1,cool:0,stuckT:0}}function kp(){try{let t=globalThis.Capacitor;return t&&t.Plugins?t.Plugins:null}catch{return null}}function Xn(t){try{let e=kp()?.Haptics;if(e){let i=r=>{r&&typeof r.catch=="function"&&r.catch(()=>{})};if(t==="knocker"||t==="jackpot"){i(e.notification?.({type:"SUCCESS"}));return}if(t==="tilt"){i(e.notification?.({type:"WARNING"}));return}i(e.impact?.({style:t==="bumper"?"MEDIUM":"LIGHT"}));return}let n=globalThis.navigator;if(n&&typeof n.vibrate=="function"){let i=t==="flipper"?8:t==="bumper"?14:t==="tilt"?[24,40,24]:t==="jackpot"?[14,30,28]:30;n.vibrate(i)}}catch{}}var ap={1:"clockwork_floor1_workshop",2:"clockwork_floor2_belltower",3:"clockwork_floor3_vault"};function rb(t,e){try{let n=kp()?.GameCenter;if(!n||!(t>0))return;let i=["clockwork_pinball_overall",ap[e]||ap[1]];for(let r of i){let s=n.submitScore?n.submitScore({leaderboardID:r,score:Math.round(t)}):n.submit?n.submit({leaderboard:r,score:Math.round(t)}):void 0;s&&typeof s.catch=="function"&&s.catch(()=>{})}}catch{}}var sb={1:"THE WORKSHOP",2:"THE BELL TOWER",3:"THE HAUNTED VAULT"},ab=8e3,ob=18e3,lb=25e3,Bp="clockwork_gauntlet_unlocked_v1",cb={1:1,2:1.12,3:1.22};function hb(t){return cb[t]||1}var ub=.6;function db(t){return ub*Math.min(Fp,t.speed||1)*hb(t.floor)}function Ru(t){return t.floor===3?bu*.45:bu}var Ar=44,Rr=452,nn=13;var Gp=3,Hp=!1;function gc(){try{if(window.localStorage.getItem(Bp)==="1")return!0}catch{}return Hp}function fb(){if(gc())return!1;Hp=!0;try{window.localStorage.setItem(Bp,"1")}catch{}return!0}function _u(t,e,n){n&&(t.floorManual=!0),t.floor!==e&&(t.floor=e,e===3&&(t.reached3=!0),t.floorBanner=2.2,t.floorBannerText="FLOOR "+e+": "+sb[e],e===2&&(t.bellAge=0),St(t,163,300,24,e===3?["#7dffcf","#b8ffe6","#c9a2ff","#ffffff"]:["#ffd166","#fff1b8","#ffb347"],220),ht(e===2?"pendulum":"gearResume"))}function cu(){let t=Lp();if(!t||!Xe.enabled||!Xe.master)return;let e=t.currentTime;xi(t,e,660,1.1,.5),xi(t,e+.02,1320,.7,.2)}function pb(t,e){if(t.floorBanner=Math.max(0,t.floorBanner-e),t.bellFlash=Math.max(0,t.bellFlash-e),t.bellCd=Math.max(0,t.bellCd-e),t.bossFlash=Math.max(0,t.bossFlash-e),t.bossCd=Math.max(0,t.bossCd-e),t.gearSparkCd=Math.max(0,t.gearSparkCd-e),t.flipSparkCd=Math.max(0,t.flipSparkCd-e),!t.floorManual&&t.timerStarted&&t.phase!=="over"&&(t.floor===1&&t.score>=ab?_u(t,2,!1):t.floor===2&&t.score>=ob&&_u(t,3,!1)),t.floor===3&&(t.reached3=!0),t.floor===3&&t.score>=lb&&fb()&&(t.pops.push({x:163,y:560,text:"THE GAUNTLET UNLOCKED!",life:2.6}),Xn("jackpot")),t.floor===2&&t.midnightT<=0){t.bellAge+=e;let n=t.pendA;t.pendA=-Ga*Math.cos(t.bellAge*Ps),t.pendW=e>0?(t.pendA-n)/e:0;let i=Math.sign(Math.sin((t.bellAge-e)*Ps)),r=Math.sign(Math.sin(t.bellAge*Ps));if(i!==r&&t.bellAge>e&&t.timerStarted&&ht("pendulum"),t.phase!=="over"){let s=Iu(t);for(let a of t.balls){if(a.lane||a.carried||a.cannon)continue;a.pendCd=Math.max(0,(a.pendCd??0)-e);let o=Math.hypot(a.x-s.x,a.y-s.y);if(a.stuck>=0){o<Fi+Ct+12&&a.pendCd<=0&&!t.ghost&&(Dr(t,a,120),a.vy-=60,a.pendCd=.6,Si(t,"pendulum"),cn(t,200),t.knockoffs+=1,t.pops.push({x:a.x,y:a.y-14,text:"PENDULUM +"+200*Ir(t)+ir(t),life:1}),Pr(t,a.x,a.y,10,220),cu());continue}let l=Fi+Ct;if(o<l&&o>1e-4){let c=(a.x-s.x)/o,h=(a.y-s.y)/o;a.x=s.x+c*l,a.y=s.y+h*l;let u=(a.vx-s.vx)*c+(a.vy-s.vy)*h;u<0&&(a.vx-=1.7*u*c,a.vy-=1.7*u*h);let d=Math.hypot(s.vx,s.vy);d>1&&(a.vx+=s.vx/d*Math.min(260,d*.6),a.vy+=s.vy/d*Math.min(260,d*.6)),a.vx+=c*80,a.vy+=h*80,Oi(a,1150),a.pendCd<=0&&(a.pendCd=.35,Si(t,"pendulum"),cn(t,150),t.pops.push({x:a.x,y:a.y-14,text:"+"+150*Ir(t)+ir(t),life:.8}),Pr(t,a.x,a.y,8,190),cu())}}}}if(t.phase!=="over"&&t.floor===2)for(let n of t.balls){if(n.lane||n.carried||n.cannon||n.stuck>=0)continue;let i=n.x-Ar,r=n.y-Rr,s=Math.hypot(i,r),a=nn+Ct;if(s<a&&s>1e-4){let o=i/s,l=r/s;n.x=Ar+o*a,n.y=Rr+l*a;let c=n.vx*o+n.vy*l;c<0&&(n.vx-=1.6*c*o,n.vy-=1.6*c*l),t.bellCd<=0&&(t.bellCd=1.2,t.bellFlash=.6,t.bellHits+=1,Si(t,"bell"),cn(t,1e3),t.pops.push({x:Ar+40,y:Rr-18,text:"BELL JACKPOT +"+(1e3*Ir(t)).toLocaleString()+ir(t),life:1.4}),Pr(t,Ar,Rr,18,260),cu(),Xn("jackpot"))}}}function mb(t,e,n){if(e.lane||e.carried||e.stuck>=0)return;let i=r=>Math.abs(r.w)>6;if(t.flipSparkCd<=0&&e.vy<-420&&(i(t.left)||i(t.right))&&e.y>560&&(t.flipSparkCd=.12,Pr(t,e.x,e.y+6,8,210)),t.gearSparkCd<=0&&Math.hypot(e.vx,e.vy)>380)for(let s of It){let a=Math.hypot(e.x-s.x,e.y-s.y);if(a<s.r+2&&a>s.r*.55){t.gearSparkCd=.09,Pr(t,e.x,e.y,3,120);break}}}var bi=[];function Pr(t,e,n,i,r){for(let s=0;s<i;s++){let a=Math.random()*Math.PI*2,o=r*(.4+Math.random()*.6),l=.28+Math.random()*.32;bi.push({x:e,y:n,vx:Math.cos(a)*o,vy:Math.sin(a)*o-30,life:l,max:l,c:s%3===0?"#fff4c2":s%3===1?"#ffc14d":"#ff9a2e"})}bi.length>260&&bi.splice(0,bi.length-260)}function gb(t){for(let e of bi)e.life-=t,e.vy+=420*t,e.vx*=1-1.2*t,e.x+=e.vx*t,e.y+=e.vy*t;for(let e=bi.length-1;e>=0;e--)bi[e].life<=0&&bi.splice(e,1)}function yb(t){if(bi.length){t.save(),t.globalCompositeOperation="lighter",t.lineCap="round";for(let e of bi){let n=Math.max(0,e.life/e.max),i=e.x-e.vx*.035,r=e.y-e.vy*.035;t.globalAlpha=n*.55,t.strokeStyle="#ff9a2e",t.lineWidth=3.2,t.beginPath(),t.moveTo(i,r),t.lineTo(e.x,e.y),t.stroke(),t.globalAlpha=n,t.strokeStyle=e.c,t.lineWidth=1.4,t.beginPath(),t.moveTo(i,r),t.lineTo(e.x,e.y),t.stroke()}t.restore()}}var cc=2,hu={};function _b(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function hc(t,e){if(hu[t])return hu[t];if(typeof document>"u")return null;let n=document.createElement("canvas");n.width=Ie*cc,n.height=Be*cc;let i=n.getContext("2d");return i?(i.scale(cc,cc),e(i,_b(t.length*7919+t.charCodeAt(0)*131)),hu[t]=n,n):null}function uu(t,e,n,i,r,s){for(let a=0;a<r;a++){let o=e()*Ie,l=2+e()*7,c=.006+e()*.012,h=e()*6.28;t.beginPath(),t.moveTo(o,0);for(let u=0;u<=Be;u+=8)t.lineTo(o+Math.sin(u*c+h)*l+Math.sin(u*.05+h)*.8,u);t.strokeStyle=e()<.7?n:i,t.globalAlpha=s*(.4+e()*.6),t.lineWidth=.5+e()*1.6,t.stroke()}t.globalAlpha=1}function du(t,e){t.strokeStyle=e,t.lineWidth=1.2;for(let n=70;n<Ie;n+=70)t.beginPath(),t.moveTo(n,0),t.lineTo(n,Be),t.stroke()}function uc(t,e){let n=t.createRadialGradient(Ie/2,Be/2,Be*.25,Ie/2,Be/2,Be*.62);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,"+e+")"),t.fillStyle=n,t.fillRect(0,0,Ie,Be)}function fu(t,e){return e?hc("night",(n,i)=>{let r=n.createLinearGradient(0,0,Ie,Be);r.addColorStop(0,"#1d2350"),r.addColorStop(.5,"#161b40"),r.addColorStop(1,"#0f1230"),n.fillStyle=r,n.fillRect(0,0,Ie,Be),uu(n,i,"rgba(8, 10, 30, 1)","rgba(90, 110, 170, 1)",150,.35),du(n,"rgba(5, 6, 20, 0.45)"),uc(n,.45)}):t===2?hc("f2",(n,i)=>{let r=n.createLinearGradient(0,0,Ie,Be);r.addColorStop(0,"#6e2f1c"),r.addColorStop(.5,"#5a2415"),r.addColorStop(1,"#431a0f"),n.fillStyle=r,n.fillRect(0,0,Ie,Be),uu(n,i,"rgba(30, 8, 4, 1)","rgba(170, 90, 50, 1)",170,.32),du(n,"rgba(20, 6, 2, 0.5)");for(let a=0;a<900;a++){let o=i()*Be,l=i()*Ie,c=10+i()*50;n.strokeStyle=i()<.5?"rgba(255, 214, 130, 0.07)":"rgba(40, 20, 5, 0.08)",n.lineWidth=.6,n.beginPath(),n.moveTo(l,o),n.lineTo(l+c,o+(i()-.5)*1.5),n.stroke()}let s=n.createLinearGradient(0,0,Ie,Be);s.addColorStop(0,"rgba(255, 200, 110, 0.10)"),s.addColorStop(.45,"rgba(255, 220, 150, 0.02)"),s.addColorStop(1,"rgba(120, 70, 20, 0.10)"),n.fillStyle=s,n.fillRect(0,0,Ie,Be),uc(n,.4)}):t===3?hc("f3",(n,i)=>{let r=n.createLinearGradient(0,0,Ie,Be);r.addColorStop(0,"#2a2c30"),r.addColorStop(.5,"#222428"),r.addColorStop(1,"#17181c"),n.fillStyle=r,n.fillRect(0,0,Ie,Be);let s=46,a=88;for(let o=0,l=0;l<Be;o++,l+=s){let c=o%2===0?0:a/2;for(let h=-a;h<Ie+a;h+=a){let u=i();n.fillStyle="rgba("+Math.round(60+u*30)+","+Math.round(62+u*30)+","+Math.round(66+u*30)+",0.22)",n.fillRect(h+c+1.5,l+1.5,a-3,s-3)}n.strokeStyle="rgba(4, 5, 8, 0.7)",n.lineWidth=2,n.beginPath(),n.moveTo(0,l),n.lineTo(Ie,l),n.stroke();for(let h=-a;h<Ie+a;h+=a)n.beginPath(),n.moveTo(h+c,l),n.lineTo(h+c,l+s),n.stroke()}for(let o=0;o<2600;o++)n.fillStyle=i()<.5?"rgba(0,0,0,0.18)":"rgba(200,210,220,0.06)",n.fillRect(i()*Ie,i()*Be,1+i()*1.5,1+i()*1.5);for(let o=0;o<26;o++){let l=i()*Ie,c=i()*Be,h=14+i()*40,u=n.createRadialGradient(l,c,1,l,c,h);u.addColorStop(0,i()<.5?"rgba(70, 170, 140, 0.16)":"rgba(170, 100, 50, 0.16)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(l,c,h,0,Math.PI*2),n.fill()}uc(n,.55)}):hc("f1",(n,i)=>{let r=n.createLinearGradient(0,0,Ie,Be);r.addColorStop(0,"#7a4a26"),r.addColorStop(.5,"#6a3d1e"),r.addColorStop(1,"#553017"),n.fillStyle=r,n.fillRect(0,0,Ie,Be),du(n,"rgba(30, 14, 4, 0.55)"),uu(n,i,"rgba(40, 18, 6, 1)","rgba(190, 130, 70, 1)",240,.34);for(let a=0;a<9;a++){let o=i()*Ie,l=i()*Be;n.strokeStyle="rgba(36, 16, 4, 0.16)";for(let c=1;c<7;c++)n.lineWidth=1+i(),n.beginPath(),n.ellipse(o,l,c*5,c*22,0,0,Math.PI*2),n.stroke()}let s=n.createRadialGradient(Ie/2,Be*.35,20,Ie/2,Be*.35,Be*.6);s.addColorStop(0,"rgba(255, 190, 110, 0.10)"),s.addColorStop(1,"rgba(255, 190, 110, 0)"),n.fillStyle=s,n.fillRect(0,0,Ie,Be),uc(n,.38)})}function vb(t,e,n){let i=e.nightBlend,r=e.floor===3?1:0,s=.92+.05*Math.sin(n*9.3)+.03*Math.sin(n*17.1+2);t.save();let a=Math.max(r*.42,i*.25);a>.01&&(t.fillStyle=r>0&&i<.5?"rgba(6, 10, 18, "+a.toFixed(3)+")":"rgba(10, 6, 24, "+a.toFixed(3)+")",t.fillRect(0,0,Ie,Be)),t.globalCompositeOperation="lighter";let o=(l,c,h,u,d,f)=>{let p=t.createRadialGradient(l,c,4,l,c,h);p.addColorStop(0,u.replace("A)",(f*s).toFixed(3)+")")),p.addColorStop(.45,d.replace("A)",(f*.45*s).toFixed(3)+")")),p.addColorStop(1,d.replace("A)","0)")),t.fillStyle=p,t.fillRect(0,0,Ie,Be)};if(i>.01||r>0){let l=Math.max(i,r*.9);o(34,40,230,"rgba(255, 176, 80, A)","rgba(255, 140, 50, A)",.34*l),o(300,470,250,"rgba(255, 160, 70, A)","rgba(190, 90, 40, A)",.26*l),o(170,300,260,"rgba(170, 110, 255, A)","rgba(120, 70, 220, A)",.16*l)}if(i<.99){let l=1-i;r>0?o(Ie/2,60,240,"rgba(255, 196, 110, A)","rgba(255, 150, 60, A)",.22*l):e.floor===2?(o(Ie/2,40,280,"rgba(255, 214, 130, A)","rgba(255, 180, 80, A)",.26*l),o(60,520,200,"rgba(255, 200, 120, A)","rgba(255, 170, 70, A)",.12*l)):(o(Ie/2,40,280,"rgba(255, 206, 120, A)","rgba(255, 170, 70, A)",.24*l),o(70,560,210,"rgba(255, 196, 110, A)","rgba(255, 160, 60, A)",.1*l))}t.restore();for(let l of[30,296]){t.save();let c=t.createRadialGradient(l,44,2,l,44,22),h=i>.3||r>0;c.addColorStop(0,"rgba(255, 226, 150, "+(.85*s).toFixed(3)+")"),c.addColorStop(1,"rgba(255, 150, 50, 0)"),t.fillStyle=c,t.beginPath(),t.arc(l,44,22,0,Math.PI*2),t.fill(),t.strokeStyle=h?"#8a6a3a":"#5a3a16",t.lineWidth=1.5,t.beginPath(),t.moveTo(l,30),t.lineTo(l,36),t.stroke(),t.fillStyle="#3a2410",t.fillRect(l-5,36,10,3),t.fillStyle="rgba(255, 190, 80, "+(.75*s).toFixed(3)+")",t.beginPath(),t.moveTo(l-4.5,39),t.lineTo(l+4.5,39),t.lineTo(l+3.5,50),t.lineTo(l-3.5,50),t.closePath(),t.fill(),t.strokeStyle="#c9a24a",t.lineWidth=1,t.stroke(),t.fillStyle="#3a2410",t.fillRect(l-5,50,10,2.5),t.restore()}}function xb(t,e,n){if(e.floor!==2)return;let i=e.bellFlash>0?e.bellFlash/.6:0;if(t.save(),t.translate(Ar,Rr),t.rotate(Math.sin(n*(i>0?30:2.2))*(.05+i*.25)),i>0){let s=t.createRadialGradient(0,0,4,0,0,40);s.addColorStop(0,"rgba(255, 220, 120, "+(.8*i).toFixed(3)+")"),s.addColorStop(1,"rgba(255, 200, 80, 0)"),t.fillStyle=s,t.beginPath(),t.arc(0,0,40,0,Math.PI*2),t.fill()}t.fillStyle="#3a2410",t.fillRect(-1.5,-nn-7,3,6);let r=t.createLinearGradient(-nn,0,nn,0);r.addColorStop(0,"#7a4e16"),r.addColorStop(.4,"#ffe2a0"),r.addColorStop(.7,"#d29a3a"),r.addColorStop(1,"#6e4412"),t.beginPath(),t.moveTo(-nn,nn*.6),t.quadraticCurveTo(-nn*.9,-nn*.9,0,-nn),t.quadraticCurveTo(nn*.9,-nn*.9,nn,nn*.6),t.quadraticCurveTo(0,nn*.95,-nn,nn*.6),t.closePath(),t.fillStyle=r,t.fill(),t.lineWidth=1.4,t.strokeStyle="#4a2c0a",t.stroke(),t.beginPath(),t.arc(0,nn*.75,3,0,Math.PI*2),t.fillStyle="#5a360e",t.fill(),t.restore(),t.save(),t.font="bold 8px sans-serif",t.textAlign="center",t.fillStyle="rgba(30, 12, 4, 0.75)",t.fillRect(Ar-22,Rr-nn-19,44,11),t.fillStyle="#ffe2a0",t.fillText("BELL JACKPOT",Ar,Rr-nn-10.5),t.restore()}function bb(){let t=[],e=["#ff5a5a","#ffd166","#5ad67a","#5ac8ff","#ff8ad1"];for(let n=0;n<9;n++)t.push({x:28+n*24,y:24,p:n*.7,c:e[n%e.length]});return{balls:[Lr()],reserve:bc-1,drained:0,phase:"ready",score:0,best:0,angles:It.map((n,i)=>i*.37),omegas:It.map(()=>0),captures:0,knockoffs:0,bumpers:nb(),slings:ib(),sparks:[],pops:[],left:{px:84,py:666,len:56,side:1,a:xc,w:0},right:{px:242,py:666,len:56,side:-1,a:Math.PI-xc,w:0},plunger:0,lights:t,keys:{left:!1,right:!1},ptr:{left:!1,right:!1},launchQueued:!1,launchCd:0,releaseQueued:!1,prevMagnets:!0,spin:1,nextSpin:1,spinPause:0,sideHits:0,centerHits:0,releases:0,bumperCd:[0,0,0],speed:1,timeLeft:wu,timerStarted:!1,autoLaunch:!0,autoT:0,autoLaunches:0,ghost:null,ghost2:null,ghostCount:0,midnightT:0,midnightAge:0,nightBlend:0,midnightCount:0,midnightCd:0,pendA:0,pendW:0,ghostMultiballs:0,nudgeQueued:!1,shakeT:0,shakeX:0,shakeY:0,tiltHeat:0,tiltGrace:0,tiltT:0,dangerT:0,dangerShown:!1,knockerMark:0,prevFlipL:!1,prevFlipR:!1,settings:{rpm:10,reverse:!1,magnets:!0},hudTick:0,combo:0,comboT:0,comboCd:0,comboKnocks:0,breakerShown:!1,callouts:[],flyers:[],jamNext:bu,jamGear:-1,lastJamGear:-1,jamT:0,jamAge:0,jams:0,gearBusters:0,skillT:0,skillAge:0,skillHits:0,skillCd:0,skillFlash:0,trapNext:Ha,trapT:0,trapAge:0,trapCd:0,trapOpens:0,cannonBall:null,cannonT:0,cannonAge:0,cannonShots:0,muzzleT:0,twoMinWarned:!1,fartGhost:null,holeDrag:null,holeDrops:[],holeFlash:0,holePops:[],holeDumps:0,holePress:null,megaWave:null,gremlinPress:null,goldenHold:0,goldenT:0,goldenCd:0,goldenAge:0,floor:1,floorManual:!1,floorBanner:0,floorBannerText:"",reached3:!1,bellAge:0,bellFlash:0,bellCd:0,bellHits:0,bossHp:Gp,bossFlash:0,bossCd:0,bossCracked:!1,bossResetT:0,gearSparkCd:0,flipSparkCd:0}}function Sb(t){return t.ghost?t.balls.filter(e=>e.carried).length:0}function Cu(t){let e=t.balls.filter(r=>r.stuck>=0&&!r.carried).length,n=t.balls.filter(r=>!r.lane&&r.stuck<0&&!r.carried).length+Sb(t),i=t.balls.some(r=>r.lane)?1:0;return{reserve:t.reserve+i,inPlay:n,stuck:e,drained:t.drained}}function St(t,e,n,i,r,s){for(let a=0;a<i;a++){let o=Math.random()*Math.PI*2,l=s*(.35+Math.random()*.65),c=.35+Math.random()*.3;t.sparks.push({x:e,y:n,vx:Math.cos(o)*l,vy:Math.sin(o)*l,life:c,max:c,c:r[a%Mb(r)]})}t.sparks.length>200&&t.sparks.splice(0,t.sparks.length-200)}function Mb(t){return Math.max(1,t.length)}function cn(t,e){let n=e*Ir(t);return t.score+=n,n}function ir(t){return Va(t)}function Oi(t,e){let n=Math.hypot(t.vx,t.vy);n>e&&(t.vx=t.vx/n*e,t.vy=t.vy/n*e)}function Tb(t,e,n,i,r,s){let a=t.x-e,o=t.y-n,l=Math.hypot(a,o),c=i+Ct;if(l>=c||l===0)return!1;let h=a/l,u=o/l;t.x=e+h*c,t.y=n+u*c;let d=t.vx*h+t.vy*u;return d<0&&(t.vx-=(1+r)*d*h,t.vy-=(1+r)*d*u),s>0&&(t.vx+=h*s,t.vy+=u*s),!0}function dc(t,e,n){n===1&&t.x<e+Ct&&(t.x=e+Ct,t.vx<0&&(t.vx=-t.vx*.55)),n===-1&&t.x>e-Ct&&(t.x=e-Ct,t.vx>0&&(t.vx=-t.vx*.55))}function yc(t,e,n,i,r,s,a,o,l){let c=i-e,h=r-n,u=c*c+h*h||1,d=((t.x-e)*c+(t.y-n)*h)/u;d=Math.max(0,Math.min(1,d));let f=e+c*d,p=n+h*d,_=t.x-f,g=t.y-p,m=Math.hypot(_,g),x=s+Ct;if(m>=x)return null;m<1e-4?(_=0,g=-1):(_/=m,g/=m),t.x=f+_*x,t.y=p+g*x;let E=t.vx-o,S=t.vy-l,A=E*_+S*g;return A<0&&(t.vx-=(1+a)*A*_,t.vy-=(1+a)*A*g),{nx:_,ny:g,impact:-A}}function op(t,e){let n=t.px+Math.cos(t.a)*t.len,i=t.py+Math.sin(t.a)*t.len,r=n-t.px,s=i-t.py,a=r*r+s*s||1,o=((e.x-t.px)*r+(e.y-t.py)*s)/a;o=Math.max(0,Math.min(1,o));let l=t.px+r*o,c=t.py+s*o,h=-(e.y-t.py)*t.w,u=(e.x-t.px)*t.w;if(yc(e,t.px,t.py,n,i,7,.35,h,u)&&Math.abs(t.w)>2&&t.w*(l-t.px)<0){let p=Math.min(620,Math.abs(t.w)*(10+o*t.len)*.9);e.vy-=p,e.vx+=t.side*p*.18}}function lp(t,e,n){let i=t.side===1?e?sp:xc:e?Math.PI-sp:Math.PI-xc,r=t.a,s=i-t.a,a=Zx*n;t.a+=Math.max(-a,Math.min(a,s)),t.w=n>0?(t.a-r)/n:0}function Eb(t,e){let n=t.spinPause>0?0:t.settings.rpm*Math.PI*2/60*t.spin;t.omegas[0]=n;for(let i=1;i<It.length;i++){let r=Np[i];t.omegas[i]=-t.omegas[r]*(It[r].teeth/It[i].teeth)}for(let i=0;i<It.length;i++)t.angles[i]+=t.omegas[i]*e}function Ec(t,e){let n=It[e.g],i=t.angles[e.g]+e.off,r=n.r-11;return{x:n.x+Math.cos(i)*r,y:n.y+Math.sin(i)*r}}function zp(t,e){let n=rr[e],i=It[n.g],r=Ec(t,n),s=t.omegas[n.g];return{vx:-s*(r.y-i.y),vy:s*(r.x-i.x)}}function Dr(t,e,n){if(e.stuck<0)return;let i=rr[e.stuck],r=It[i.g],s=zp(t,e.stuck),a=Math.hypot(s.vx,s.vy),o=Math.max(a*1.4,110)+n;a>.001?(e.vx=s.vx/a*o,e.vy=s.vy/a*o):(e.vx=(Math.random()-.5)*160,e.vy=120);let l=e.x-r.x,c=e.y-r.y,h=Math.hypot(l,c)||1;e.vx+=l/h*50,e.vy+=c/h*50,e.stuck=-1,e.stuckT=0,e.cool=Au,St(t,e.x,e.y,8,["#c9a24a","#fff1b8","#f4f6f8"],140)}function cp(t){for(let e of t.balls)e.stuck>=0&&Dr(t,e,0)}function Xa(t){return!t.balls.some(e=>!e.lane&&e.stuck<0&&e.x>rn-4&&e.y>600)}function wb(t,e,n){if(e.carried)return;if(e.cannon){let r=It[0];e.x=r.x,e.y=r.y,e.vx=0,e.vy=0;return}if(e.cool=Math.max(0,e.cool-n),e.stuck>=0){let r=Ec(t,rr[e.stuck]);e.x=r.x,e.y=r.y;let s=zp(t,e.stuck);e.vx=s.vx,e.vy=s.vy,e.stuckT+=n;return}if(e.lane){e.x=Wn,e.y=ka,e.vx=0,e.vy=0;return}e.vy+=Yx*n,e.vx*=1-.12*n,e.vy*=1-.12*n;for(let r=0;r<It.length;r++){let s=It[r],a=e.x-s.x,o=e.y-s.y;if(a*a+o*o<s.r*s.r){let l=t.omegas[r],c=-l*o,h=l*a,u=2/7*(-l*e.vy),d=2/7*(l*e.vx);u+=(c-e.vx)*.65,d+=(h-e.vy)*.65;let f=260,p=Math.hypot(u,d);if(p>f){let _=f/p;u*=_,d*=_}e.vx+=u*n,e.vy+=d*n;break}}e.x+=e.vx*n,e.y+=e.vy*n;let i=e.x>rn+2;if(dc(e,16,1),i?(dc(e,344,-1),e.y>vc&&dc(e,rn,1)):e.y>vc&&dc(e,rn,-1),e.y<16+Ct&&(e.y=16+Ct,e.vy<0&&(e.vy=-e.vy*.5),e.x>rn-10&&(e.vx-=260*n*6)),e.x>236){let o=e.x-262,l=e.y-118,c=Math.hypot(o,l);if(e.y<128&&c>84-Ct&&c>.001){let h=o/c,u=l/c;e.x=262+h*(84-Ct),e.y=118+u*(84-Ct);let d=e.vx*h+e.vy*u;if(d>0&&(e.vx-=1.4*d*h,e.vy-=1.4*d*u),e.vx-=90*n*4,e.rampSpin!==void 0&&h<-.15&&u>-.2){let f=e.rampSpin;e.rampSpin=void 0,e.vx+=f*95-20,e.vy+=f*45}}else e.rampSpin!==void 0&&e.y>158&&e.vy>0&&(e.rampSpin=void 0)}for(let r=0;r<t.bumpers.length;r++){let s=t.bumpers[r];Tb(e,s.x,s.y,s.r,.5,330)&&(s.flash=.18,cn(t,t.goldenT>0?500:100),ht(r===1&&t.releases%2===1?"bumperGhost":"bumper"),Xn("bumper"),St(t,e.x,e.y,12,["#ffd166","#ff8a3d","#fff6d6"],190),Pr(t,e.x,e.y,9,230),Cb(t,r))}for(let r of t.slings){let s=yc(e,r.ax,r.ay,r.bx,r.by,4,.5,0,0);s&&s.impact>20&&(e.vx+=r.nx*240,e.vy+=r.ny*240,r.flash=.16,cn(t,50),ht("sling"),St(t,e.x,e.y,8,["#ffe08a","#ff6b6b"],150),Pr(t,e.x,e.y,7,200))}yc(e,16,520,84,666,3,.3,0,0),yc(e,rn,520,242,666,3,.3,0,0),op(t.left,e),op(t.right,e),mb(t,e,n),Oi(e,1150)}function Ab(t){let e=t.balls;for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++){let r=e[n],s=e[i];if(r.lane||s.lane||r.carried||s.carried||r.cannon||s.cannon)continue;let a=s.x-r.x,o=s.y-r.y,l=Math.hypot(a,o),c=Ct*2;if(l>=c)continue;let h=1,u=0;l>1e-4?(h=a/l,u=o/l):l=1e-4;let d=r.stuck>=0,f=s.stuck>=0;if(d&&f)continue;if(!d&&!f){let A=c-l;r.x-=h*A*.5,r.y-=u*A*.5,s.x+=h*A*.5,s.y+=u*A*.5;let M=(s.vx-r.vx)*h+(s.vy-r.vy)*u;if(M<0){let y=-1.92*M*.5;r.vx-=y*h,r.vy-=y*u,s.vx+=y*h,s.vy+=y*u,-M>60&&St(t,(r.x+s.x)/2,(r.y+s.y)/2,4,["#ffffff","#d5dbe1"],90)}continue}let p=d?r:s,_=d?s:r,g=d?-h:h,m=d?-u:u;Dr(t,p,40);let x=c-l;_.x+=g*x,_.y+=m*x;let E=(_.vx-p.vx)*g+(_.vy-p.vy)*m;if(E<0){let A=-1.9*E*.5;p.vx-=A*g,p.vy-=A*m,_.vx+=A*g,_.vy+=A*m}let S=-(p.vx*g+p.vy*m);S<140&&(p.vx-=g*(140-Math.max(0,S)),p.vy-=m*(140-Math.max(0,S))),p.cool=Au,Oi(p,1150),Oi(_,1150),Si(t,"knock"),cn(t,250),ht("knock"),t.knockoffs+=1,t.pops.push({x:p.x,y:p.y-14,text:"MAGNET KNOCK-OFF! +"+250*Ir(t)+ir(t),life:1.1}),St(t,(r.x+s.x)/2,(r.y+s.y)/2,16,["#78dcff","#fff1b8","#ffffff","#c9a24a"],220)}}function Rb(t){if(!t.settings.magnets||t.phase==="over")return;let e=new Set;for(let n of t.balls)n.stuck>=0&&e.add(n.stuck);for(let n of t.balls)if(!(n.lane||n.stuck>=0||n.cool>0||n.carried||n.cannon)&&!(n.x>rn))for(let i=0;i<rr.length;i++){if(e.has(i))continue;let r=Ec(t,rr[i]);if(Math.hypot(n.x-r.x,n.y-r.y)<11){n.stuck=i,n.stuckT=0,e.add(i),t.captures+=1,cn(t,50),ht("thunk"),n.x=r.x,n.y=r.y,St(t,n.x,n.y,6,["#78dcff","#d0d6dc"],90);break}}}function Fa(t){return!t.timerStarted&&t.phase!=="over"}var Vp=950,Wp=230;function hp(t){if(t.phase==="over"||t.launchCd>0||!Xa(t))return;let e=t.balls.find(n=>n.lane);if(!e){if(t.reserve<=0)return;t.reserve-=1,e=Lr(),t.balls.push(e)}e.lane=!1,e.x=Wn,e.y=700,e.vx=0,e.vy=-(Vp+Math.random()*Wp),e.rampSpin=Math.random()*2-1,e.launched=!0,e.launchAge=0,e.cool=0,t.launchCd=eb,t.phase="play",t.timerStarted=!0,t.plunger=1,ht("launch"),wS(t),St(t,Wn,716,8,["#fff1b8","#c9a24a"],120)}function Cb(t,e){if(!((t.bumperCd[e]??0)>0))if(t.bumperCd[e]=.3,Si(t,"bumper"),t.speed=Math.min(Fp,Math.round((t.speed+Qx)*100)/100),e===0||e===2){t.sideHits+=1;let n=t.bumpers[e],i=e===0?n.x+12:n.x-12;if(t.sideHits>=Sc){t.sideHits=0;let r=t.spinPause>0?t.nextSpin:t.spin;t.nextSpin=r===1?-1:1,t.spinPause=tb,ht("gearStop"),t.pops.push({x:i,y:n.y+38,text:"GEARS STOP",life:1.1})}else t.pops.push({x:i,y:n.y+38,text:t.sideHits+"/"+Sc,life:.75})}else e===1&&um(t,1)}function Pb(t){let e=t.bumpers[1];for(let n of t.balls){if(n.stuck<0)continue;let i=rr[n.stuck],r=It[i.g];Dr(t,n,160);let s=n.x-r.x,a=n.y-r.y,o=Math.hypot(s,a)||1;n.vx+=s/o*180,n.vy+=a/o*180,Oi(n,1150),St(t,n.x,n.y,14,["#78dcff","#fff1b8","#ffffff","#ff8ad1"],240)}St(t,e.x,e.y,26,["#ffd166","#ff5a5a","#5ad67a","#5ac8ff","#ffffff"],280),t.pops=t.pops.filter(n=>n.text!=="MAGNETS RELEASED!"),t.pops.push({x:170,y:150,text:"MAGNETS RELEASED!",life:1.8}),cn(t,500)}var Ba=["#78f0ff","#d8fbff","#ffffff","#8ad8ff"],up=["#c9a2ff","#ecd9ff","#ffffff","#9f7bff"],pu={x:Wn,y:ka-24},dp=.2,vu=.6;function Cr(t){return!t.lane&&!t.carried&&!t.cannon}function Ib(t){let e=t.bumpers[1],n=t.balls.filter(Cr).length;t.ghostCount+=1;let i=t.floor===3||t.midnightT>0||t.ghostCount%2===0&&t.midnightCd<=0;t.ghost={phase:"collect",x:i?34:e.x,y:i?120:e.y,px:i?34:e.x,py:i?120:e.y,t:0,age:0,speed:Math.max(260,Math.min(900,n*150/2.2)),fireT:0,shots:0,trailT:0,twin:i,idx:0},t.ghost2=i?{phase:"collect",x:292,y:120,px:292,py:120,t:0,age:0,speed:Math.max(260,Math.min(900,n*150/2.2)),fireT:0,shots:0,trailT:0,twin:!0,idx:1}:null,t.autoT=0,t.pops=t.pops.filter(r=>r.text!=="GHOST MULTIBALL!"&&r.text!=="MAGNETS RELEASED!"&&r.text!=="TWIN GHOSTS!"),t.pops.push({x:170,y:150,text:i?"TWIN GHOSTS!":"GHOST MULTIBALL!",life:2}),cn(t,1e3),ht("ghost"),ht("knocker"),Xn("knocker"),St(t,e.x,e.y,30,Ba,260),t.ghostCount%2===0&&em(t,"ghost")}function _c(t,e,n=0){(n===1?t.ghost2:t.ghost)&&(e.carried=!0,e.carrier=n,e.stuck=-1,e.stuckT=0,e.vx=0,e.vy=0,cn(t,50),ht("scoop"),t.pops.push({x:e.x,y:e.y-14,text:"+"+(t.midnightT>0?100:50)+ir(t),life:.7}),St(t,e.x,e.y,10,Ba,150))}function Xp(t,e){let n=e.idx===1?1:0,i=t.balls.filter(s=>s.carried&&(s.carrier===1?1:0)===n),r=i.length;i.forEach((s,a)=>{let o=16+Math.min(14,r*1.2),l=e.age*5+a/Math.max(1,r)*Math.PI*2,c=Math.sin(e.age*7+a)*3;s.x=Math.max(Ct+4,Math.min(Ie-Ct-4,e.x+Math.cos(l)*o)),s.y=Math.max(Ct+4,Math.min(Be-Ct-4,e.y+20+Math.sin(l)*o*.7+c)),s.vx=0,s.vy=0})}function Lb(t){let e=t.ghost;if(e){for(let n of t.balls)n.carried&&(n.carried=!1,St(t,n.x,n.y,4,Ba,90),!n.lane&&(t.balls=t.balls.filter(i=>i!==n),t.reserve+=1));!t.balls.some(n=>n.lane)&&t.reserve>0&&Xa(t)&&(t.reserve-=1,t.balls.push(Lr())),St(t,e.x,e.y,24,Ba,220)}}function Db(t){if(!Xa(t))return!1;let e=t.balls.find(n=>n.lane);if(!e){if(t.reserve<=0)return!1;t.reserve-=1,e=Lr(),t.balls.push(e)}return e.lane=!1,e.carried=!1,e.stuck=-1,e.x=Wn,e.y=700,e.vx=0,e.vy=-(Vp+Math.random()*Wp),e.rampSpin=Math.random()*2-1,e.launched=!0,e.launchAge=0,e.cool=0,t.plunger=1,St(t,Wn,716,6,["#fff1b8","#78f0ff","#c9a24a"],120),!0}function Nb(t){for(let e of t.balls)e.carried&&(e.carried=!1,e.stuck=-1,e.vx=(Math.random()-.5)*120,e.vy=60);t.ghost=null,t.ghost2=null;for(let e of t.balls)e.carrier=0}function fp(t,e,n,i){let r=e.idx===1?1:0;if(e.t+=n,e.age+=n,e.px=e.x,e.py=e.y,e.held&&t.holeDrag&&t.holeDrag.who===r&&(e.phase==="collect"||e.phase==="carry")){Qb(t,e,r,n);return}if(e.phase==="collect"){let s=t.balls.filter(Cr);if(s.length===0)e.phase="carry",e.t=0;else{let a=s[0],o=1/0;for(let h of s){let u=Math.hypot(h.x-e.x,h.y-e.y);e.twin&&((r===0?h.x<165:h.x>=165)||(u+=90)),u<o&&(o=u,a=h)}let l=Math.hypot(a.x-e.x,a.y-e.y)||1e-4,c=e.speed*mp*n;l<=c+14?(e.x=a.x,e.y=a.y):(e.x+=(a.x-e.x)/l*c,e.y+=(a.y-e.y)/l*c);for(let h of t.balls)Cr(h)&&(h===a?Math.hypot(h.x-e.x,h.y-e.y)<16:Math.hypot(h.x-e.x,h.y-e.y)<24)&&_c(t,h,r);if(e.t>8)for(let h of t.balls)Cr(h)&&_c(t,h,r)}}if(e.phase==="carry"){for(let u of t.balls)Cr(u)&&Math.hypot(u.x-e.x,u.y-e.y)<24&&_c(t,u,r);let s=r===1?{x:pu.x-2,y:pu.y-46}:pu,a=s.x-e.x,o=s.y-e.y,l=Math.hypot(a,o),c=520*mp*n;l<=c+2?(e.x=s.x,e.y=s.y,e.fireT=-1):(e.x+=a/l*c,e.y+=o/l*c);let h=r===1&&!!t.ghost&&!!t.ghost.dumped;e.fireT===-1&&(r===0||h)&&(!t.balls.some(d=>!d.lane&&!d.carried&&d.x>rn-4&&d.y>600)&&i()||e.t>3.5)&&(Lb(t),e.phase="fire",e.t=0,e.fireT=dp,t.ghost2&&r===0&&(t.ghost2.phase="fire",t.ghost2.t=0))}if(e.phase==="fire"){let s=r===1&&!!t.ghost&&!!t.ghost.dumped;r===1&&!s?(e.x=Wn-24+Math.sin(e.age*6+1.5)*3,e.y=ka-78+Math.sin(e.age*9+1)*3):(e.x=Wn-6+Math.sin(e.age*6)*3,e.y=ka-34+Math.sin(e.age*9)*3,t.balls.some(o=>o.lane)||t.reserve>0?(e.fireT+=n,e.fireT>=dp&&Db(t)&&(e.fireT=0,e.shots+=1,ht("launch"))):(e.phase="fade",e.t=0,t.ghost2&&(t.ghost2.phase="fade",t.ghost2.t=0),s&&t.ghost&&(t.ghost.phase="fade")))}if(e.phase==="fade"&&(e.y-=40*n),e.trailT+=n,e.trailT>.04&&e.phase!=="fade"){e.trailT=0;let s=r===1?Math.random()<.5?"#c9a2ff":"#ecd9ff":Math.random()<.5?"#78f0ff":"#d8fbff";t.sparks.push({x:e.x+(Math.random()-.5)*14,y:e.y+18+Math.random()*8,vx:(Math.random()-.5)*30,vy:20+Math.random()*30,life:.5,max:.5,c:s})}Xp(t,e)}function Fb(t,e){let n=t.ghost;if(!n)return;if(t.phase==="over"){t.holeDrag=null,Nb(t);return}t.autoT=0;let i=t.ghost2,r=()=>!t.ghost2||t.ghost2.phase==="carry"&&t.ghost2.fireT===-1;if(i&&fp(t,i,e,r),fp(t,n,e,r),t.ghost2&&t.ghost2.dumped&&t.ghost2.phase==="fade"&&t.ghost2.t>=vu&&(St(t,t.ghost2.x,t.ghost2.y,14,up,120),t.ghost2=null),n.phase==="fade"&&n.t>=vu){if(St(t,n.x,n.y,14,Ba,120),n.dumped&&t.ghost2&&!t.ghost2.dumped&&t.ghost2.phase!=="fade"){let s=t.ghost2;for(let a of t.balls)a.carried&&a.carrier===1&&(a.carrier=0);s.idx=0,t.holeDrag&&t.holeDrag.who===1&&(t.holeDrag.who=0),t.ghost=s,t.ghost2=null;return}t.ghost2&&St(t,t.ghost2.x,t.ghost2.y,14,up,120),t.ghost=null,t.ghost2=null,t.holeDrag=null,t.autoT=0}}function Ub(t,e){e.ghost2&&pp(t,e.ghost2),e.ghost&&pp(t,e.ghost)}function pp(t,e){let n=e.phase==="fade"?Math.max(0,1-e.t/vu):Math.min(1,e.age/.25),i=e.x<e.px-.01?-1:1,r=!!e.held,s=Math.sin(e.age*3.1)*3.4+Math.sin(e.age*1.7+1.1)*1.2,a=Math.sin(e.age*2.3)*.06;t.save();{let m=e.px-e.x,x=e.py-e.y,E=Math.hypot(m,x),S=E>.01?m/E:0,A=E>.01?x/E:1,M=e.idx===1?"200, 160, 255":"140, 240, 255";for(let y=1;y<=5;y++){let T=y*7+Math.sin(e.age*4+y)*1.5,N=S*T+Math.sin(e.age*3+y*1.7)*3,R=A*T+14+y*3.2+Math.cos(e.age*2.6+y)*2,L=5.5-y*.8,G=n*(.34-y*.055),D=t.createRadialGradient(e.x+N,e.y+R,.5,e.x+N,e.y+R,L*1.8);D.addColorStop(0,"rgba("+M+", "+Math.max(0,G).toFixed(3)+")"),D.addColorStop(1,"rgba("+M+", 0)"),t.fillStyle=D,t.beginPath(),t.arc(e.x+N,e.y+R,L*1.8,0,Math.PI*2),t.fill()}}t.save(),t.globalAlpha=n,t.translate(e.x,e.y+s),t.rotate(a),r&&(t.rotate(Math.sin(e.age*26)*.12),t.scale(1.08,1.08),t.beginPath(),t.arc(0,0,30,0,Math.PI*2),t.lineWidth=2.5,t.strokeStyle="rgba(150, 250, 255, "+(.55+.35*Math.sin(e.age*14)).toFixed(3)+")",t.stroke());let o=e.idx===1;for(let m=3;m>=1;m--){let x=(r?30:24)+m*9+Math.sin(e.age*2.4+m)*2,E=t.createRadialGradient(0,2,2,0,2,x);E.addColorStop(0,o?"rgba(220, 190, 255, 0.16)":"rgba(200, 250, 255, 0.16)"),E.addColorStop(.7,o?"rgba(170, 120, 255, 0.08)":"rgba(110, 230, 255, 0.08)"),E.addColorStop(1,"rgba(120, 240, 255, 0)"),t.fillStyle=E,t.beginPath(),t.arc(0,2,x,0,Math.PI*2),t.fill()}let l=r?54:40,c=t.createRadialGradient(0,0,4,0,0,l);c.addColorStop(0,r?"rgba(225, 255, 255, 0.9)":o?"rgba(236, 217, 255, 0.55)":"rgba(190, 250, 255, 0.55)"),c.addColorStop(.5,o?"rgba(190, 150, 255, 0.24)":"rgba(120, 240, 255, 0.22)"),c.addColorStop(1,o?"rgba(190, 150, 255, 0)":"rgba(120, 240, 255, 0)"),t.fillStyle=c,t.beginPath(),t.arc(0,0,l,0,Math.PI*2),t.fill();let h=17,u=-20,d=18;t.beginPath(),t.moveTo(-h,d),t.lineTo(-h,u+14),t.arc(0,u+14,h,Math.PI,0,!1),t.lineTo(h,d);let f=4;for(let m=0;m<f;m++){let x=h-m*(2*h)/f,E=h-(m+1)*(2*h)/f,S=Math.sin(e.age*10+m*1.3)*2.5;t.quadraticCurveTo((x+E)/2,d+7+S,E,d+(m%2===0?0:1))}t.closePath();let p=t.createLinearGradient(0,u,0,d+6);p.addColorStop(0,"rgba(255, 255, 255, 0.92)"),p.addColorStop(.6,o?"rgba(236, 222, 255, 0.78)":"rgba(214, 250, 255, 0.78)"),p.addColorStop(1,o?"rgba(196, 160, 255, 0.55)":"rgba(140, 235, 255, 0.55)"),t.fillStyle=p,t.fill(),t.lineWidth=1.4,t.strokeStyle=o?"rgba(196, 160, 255, 0.9)":"rgba(120, 240, 255, 0.9)",t.stroke(),t.lineWidth=5,t.lineCap="round",t.strokeStyle="rgba(225, 252, 255, 0.8)";let _=e.phase==="fire"?-10:2;t.beginPath(),t.moveTo(-h+2,0),t.quadraticCurveTo(-h-7,-2+_*.4,-h-9,_),t.moveTo(h-2,0),t.quadraticCurveTo(h+7,-2+_*.4,h+9,_),t.stroke();let g=i*1.2;for(let m of[-6,6])t.beginPath(),t.ellipse(m+g,-6,3.2,4.2,0,0,Math.PI*2),t.fillStyle="#0e2a3a",t.fill(),t.beginPath(),t.arc(m+g+1,-7.5,1.2,0,Math.PI*2),t.fillStyle="#ffffff",t.fill();t.beginPath(),t.arc(g,1,3.2,.15*Math.PI,.85*Math.PI),t.lineWidth=1.4,t.strokeStyle="#0e2a3a",t.stroke(),t.restore(),t.globalAlpha=1}var sr={x:40,y:712,r:16},qp=72,Ob=40,mp=.72,Yp=36,Zp=.42;function ar(t,e){return e===1?t.ghost2:t.ghost}function Jp(t,e){return ar(t,e)?t.balls.filter(n=>n.carried&&(n.carrier===1?1:0)===e).length:0}function Kp(t,e,n){return!(!e||e.dumped||t.phase==="over"||e.phase!=="collect"&&e.phase!=="carry")}function kb(t,e,n){let i=ar(t,e);i.held=!0,t.holeDrag={who:e,id:n,tx:i.x,ty:i.y},t.holePress=null,ht("ghostCatch")}function Pu(t,e,n,i){if(t.holeDrag)return!1;let r=-1,s=qp;for(let a of[0,1]){let o=ar(t,a);if(!Kp(t,o,a)||!o)continue;let l=Math.min(Math.hypot(e-o.x,n-o.y),Math.hypot(e-o.x,n-(o.y+20)));l<s&&(s=l,r=a)}return r===-1?!1:(kb(t,r,i),!0)}function Bb(t,e,n,i){return Pu(t,e,n,i)?!0:(t.holeDrag||(t.holePress={id:i,x:e,y:n}),!1)}function Gb(t,e,n,i){let r=t.holeDrag;if(r){if(r.id!==i)return;r.tx=Math.max(22,Math.min(Ie-22,e)),r.ty=Math.max(26,Math.min(Be-30,n));return}let s=t.holePress;!s||s.id!==i||(s.x=e,s.y=n,Pu(t,e,n,i))}function gp(t,e,n=!1){t.holePress&&t.holePress.id===e&&(t.holePress=null);let i=t.holeDrag;if(!i||i.id!==e)return;let r=ar(t,i.who);t.holeDrag=null,r&&(r.held=!1,!n&&Math.hypot(r.x-sr.x,r.y-sr.y)<Yp&&Jp(t,i.who)>=1&&$p(t,i.who))}function $p(t,e){let n=ar(t,e);if(!n)return;let i=t.balls.filter(a=>a.carried&&(a.carrier===1?1:0)===e),r=i.length;if(r===0)return;i.forEach((a,o)=>{t.holeDrops.push({x0:a.x,y0:a.y,t:0,delay:o*.035}),a.carried=!1,a.carrier=0}),t.balls=t.balls.filter(a=>!i.includes(a)),t.reserve+=r,!t.balls.some(a=>a.lane)&&t.reserve>0&&Xa(t)&&(t.reserve-=1,t.balls.push(Lr()));let s=cn(t,1e3*r);t.holePops.push({text:"+"+s.toLocaleString()+"!",sub:"1000 x "+r+(s!==1e3*r?ir(t):""),t:0}),t.holeFlash=1,t.holeDumps+=1,ht("knocker"),Xn("knocker"),ht("scoop"),St(t,sr.x,sr.y,26,["#ffd166","#fff1b8","#7dff9a","#ffffff"],200),t.holeDrag&&t.holeDrag.who===e&&(t.holeDrag=null),n.held=!1,n.dumped=!0,e===1||t.ghost2&&!t.ghost2.dumped&&t.ghost2.phase,n.phase="fade",n.t=0}function Hb(t,e){t.holeFlash=Math.max(0,t.holeFlash-e*1.4);for(let r of t.holeDrops)r.t+=e;t.holeDrops=t.holeDrops.filter(r=>r.t<r.delay+Zp);for(let r of t.holePops)r.t+=e;t.holePops=t.holePops.filter(r=>r.t<1.8);let n=t.holePress;n&&!t.holeDrag&&(t.phase==="over"?t.holePress=null:Pu(t,n.x,n.y,n.id));let i=t.holeDrag;if(i){let r=ar(t,i.who);(!r||t.phase==="over"||r.phase==="fade"||r.phase==="fire")&&(r&&(r.held=!1),t.holeDrag=null)}}function jp(t){let e=t.fartGhost;return!!e&&!e.tapped&&t.phase!=="over"&&e.travel<=Is+.2}function zb(t,e,n){if(!jp(t))return!1;let i=t.fartGhost,r=wc(i.travel);if(Math.hypot(e-r.x,n-r.y)>nm)return!1;i.tapped=!0,i.freeze=_p,i.blush=_p+.35,t.megaWave={x:r.x,y:r.y+10,t:0},ht("megaFart");for(let a of t.balls)a.lane||a.carried||a.cannon||a.stuck>=0||(a.vy=-Math.max(640,Math.abs(a.vy)*.4+640),a.vx+=(Math.random()-.5)*160,Oi(a,1150),a.x=Math.max(Ct+3,Math.min(rn-Ct-3,a.x)),a.y=Math.max(Ct+3,Math.min(Dp-Ct,a.y)),St(t,a.x,a.y+6,8,["#b8f25a","#8be83c","#e6ffb0","#ffffff"],160));let s=cn(t,2500);return Ui(t,"MEGA TOOT! +"+s.toLocaleString(),"\u{1F4A8}","#b8f25a"),St(t,r.x,r.y+12,40,["#8be83c","#b8f25a","#5ec428","#e6ffb0"],320),!0}var Vb=64,Wb=20;function Qp(t,e,n){if(t.jamGear<0||t.phase==="over")return!1;let i=qa(t);return Math.hypot(e-i.x,n-(i.y-4))<=Vb}function Xb(t,e,n){if(t.jamGear<0)return;let i=qa(t),r=Math.hypot(e,n)||1,s=e/r,a=n/r;r<1&&(s=i.x>160?1:-1,a=-.6);let o=760;t.flyers.push({kind:"gremlin",x:i.x,y:i.y,vx:s*o,vy:a*o-60,rot:0,vr:(s>=0?1:-1)*28,life:1.1,max:1.1}),St(t,i.x,i.y,30,["#ffd166","#fff1b8","#ff8a3d","#ffffff","#ff4a2a"],340),cm(t,!0)}var qb=3,Yb=5,Zb=25;function Jb(t,e){t.goldenCd=Math.max(0,t.goldenCd-e),t.goldenAge+=e,t.goldenT>0&&(t.goldenT=Math.max(0,t.goldenT-e),t.phase==="over"&&(t.goldenT=0));let n=(t.keys.left||t.ptr.left)&&(t.keys.right||t.ptr.right);if(t.phase==="play"&&n){if(t.goldenHold+=e,t.goldenHold>=qb&&t.goldenT<=0&&t.goldenCd<=0){t.goldenT=Yb,t.goldenCd=Zb,t.goldenAge=0,t.goldenHold=0,Ui(t,"5X GOLDEN BUMPERS!","5 SECONDS","#ffd23f"),ht("goldenBumpers");for(let i of t.bumpers)St(t,i.x,i.y,18,["#ffd23f","#fff1b8","#ffb300","#ffffff"],200)}}else t.goldenHold=0}function Kb(t,e,n,i){t.holeDrag||zb(t,e,n)||Qp(t,e,n)&&(t.gremlinPress={id:i,x0:e,y0:n,x:e,y:n})}function $b(t,e,n,i){let r=t.gremlinPress;if(!(!r||r.id!==i)){if(t.holeDrag){t.gremlinPress=null;return}if(r.x=e,r.y=n,t.jamGear<0){t.gremlinPress=null;return}Math.hypot(e-r.x0,n-r.y0)>=Wb&&(t.gremlinPress=null,Xb(t,e-r.x0,n-r.y0))}}function yp(t,e){t.gremlinPress&&t.gremlinPress.id===e&&(t.gremlinPress=null)}function jb(t,e){if(e.goldenT<=0)return;let n=Math.min(1,e.goldenT/.5),i=e.goldenAge;e.bumpers.forEach(r=>{let s=.5+.5*Math.sin(i*9);t.save();let a=t.createRadialGradient(r.x,r.y,r.r*.4,r.x,r.y,r.r+20);a.addColorStop(0,"rgba(255, 226, 110, "+(.75*n).toFixed(3)+")"),a.addColorStop(1,"rgba(255, 190, 30, 0)"),t.fillStyle=a,t.beginPath(),t.arc(r.x,r.y,r.r+20,0,Math.PI*2),t.fill(),t.globalAlpha=.92*n;let o=t.createRadialGradient(r.x-r.r*.3,r.y-r.r*.3,2,r.x,r.y,r.r);o.addColorStop(0,"#fffbe0"),o.addColorStop(.45,"#ffd23f"),o.addColorStop(1,"#c98a00"),t.fillStyle=o,t.beginPath(),t.arc(r.x,r.y,r.r-1,0,Math.PI*2),t.fill(),t.globalAlpha=n,t.lineWidth=2.5+s*1.5,t.strokeStyle="#fff4b0",t.beginPath(),t.arc(r.x,r.y,r.r+4,0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(255, 255, 255, "+(.5+.5*s).toFixed(3)+")",t.lineWidth=2,t.beginPath(),t.arc(r.x,r.y,r.r+8,i*5,i*5+1.1),t.stroke(),t.beginPath(),t.arc(r.x,r.y,r.r+8,i*5+Math.PI,i*5+Math.PI+1.1),t.stroke(),t.fillStyle="#7a4a00",t.font="900 11px 'Arial Black', Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText("5X",r.x,r.y+1),t.restore()}),t.globalAlpha=1}function Qb(t,e,n,i){let r=t.holeDrag;e.t+=i,e.age+=i,e.px=e.x,e.py=e.y;let s=1-Math.exp(-i*22);e.x+=(r.tx-e.x)*s,e.y+=(r.ty-e.y)*s;for(let a of t.balls)Cr(a)&&Math.hypot(a.x-e.x,a.y-e.y)<Ob&&_c(t,a,n);e.phase==="collect"&&!t.balls.some(Cr)&&(e.phase="carry",e.t=0),Xp(t,e),Math.hypot(e.x-sr.x,e.y-sr.y)<Yp&&Jp(t,n)>=1&&$p(t,n)}function eS(t,e,n){let i=sr,r=e.nightBlend,s=0;if(e.holeDrag){let u=ar(e,e.holeDrag.who);u&&(s=Math.max(0,1-Math.hypot(u.x-i.x,u.y-i.y)/110))}let a=Math.max(s,e.holeFlash);if(t.save(),a>.02){let u=t.createRadialGradient(i.x,i.y,i.r*.6,i.x,i.y,i.r+22);u.addColorStop(0,"rgba(255, 226, 120, "+(.75*a).toFixed(3)+")"),u.addColorStop(.6,"rgba(125, 255, 154, "+(.4*a).toFixed(3)+")"),u.addColorStop(1,"rgba(125, 255, 154, 0)"),t.fillStyle=u,t.beginPath(),t.arc(i.x,i.y,i.r+22,0,Math.PI*2),t.fill()}t.beginPath(),t.ellipse(i.x+1.5,i.y+2.5,i.r+5,i.r+4,0,0,Math.PI*2),t.fillStyle="rgba(20, 10, 2, 0.35)",t.fill();let o=t.createLinearGradient(i.x-i.r,i.y-i.r,i.x+i.r,i.y+i.r);o.addColorStop(0,a>.02?"#fff3b0":"#f3d98a"),o.addColorStop(.5,"#c9a24a"),o.addColorStop(1,"#7a5818"),t.beginPath(),t.arc(i.x,i.y,i.r+3.5,0,Math.PI*2),t.fillStyle=o,t.fill(),t.lineWidth=1.2,t.strokeStyle="#4a3208",t.stroke(),a>.02&&(t.beginPath(),t.arc(i.x,i.y,i.r+3.5,0,Math.PI*2),t.lineWidth=2.5,t.strokeStyle="rgba(255, 236, 140, "+a.toFixed(3)+")",t.stroke());let l=t.createRadialGradient(i.x+3,i.y+4,1,i.x,i.y,i.r);l.addColorStop(0,"#050302"),l.addColorStop(.7,"#120b06"),l.addColorStop(1,"#3a2612"),t.beginPath(),t.arc(i.x,i.y,i.r,0,Math.PI*2),t.fillStyle=l,t.fill(),t.beginPath(),t.arc(i.x,i.y,i.r-.5,Math.PI*1.05,Math.PI*1.95),t.lineWidth=2.2,t.strokeStyle="rgba(0, 0, 0, 0.7)",t.stroke(),t.beginPath(),t.arc(i.x,i.y,i.r-1,Math.PI*.1,Math.PI*.9),t.lineWidth=1.4,t.strokeStyle="rgba(255, 220, 150, 0.28)",t.stroke();for(let u of e.holeDrops){let d=Math.max(0,Math.min(1,(u.t-u.delay)/Zp));if(u.t<u.delay)continue;let f=d*d,p=u.x0+(i.x-u.x0)*f,_=u.y0+(i.y-u.y0)*f,g=Ct*(1-.85*d);t.save(),t.beginPath(),t.arc(i.x,i.y,i.r,0,Math.PI*2),t.clip();let m=t.createRadialGradient(p-2,_-2,1,p,_,Math.max(.5,g));m.addColorStop(0,"#ffffff"),m.addColorStop(.5,"#d5dbe1"),m.addColorStop(1,"#6d7680"),t.globalAlpha=1-d*.3,t.beginPath(),t.arc(p,_,g,0,Math.PI*2),t.fillStyle=m,t.fill(),t.restore()}t.restore();let c=44,h=681;t.save(),t.fillStyle=r>.5?"rgba(10, 12, 34, 0.88)":"rgba(36, 20, 6, 0.86)",t.strokeStyle="#e2bf62",t.lineWidth=1.6,t.beginPath(),typeof t.roundRect=="function"?t.roundRect(c-27,h-14,54,29,5):t.rect(c-27,h-14,54,29),t.fill(),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="bold 16px sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0, 0, 0, 0.85)",t.strokeText("1000",c,h-5),t.fillStyle="#ffe27a",t.fillText("1000",c,h-5),t.font="bold 9px sans-serif",t.lineWidth=2.4,t.strokeText("POINTS",c,h+8),t.fillStyle="#fff6dc",t.fillText("POINTS",c,h+8),t.textBaseline="alphabetic",t.restore()}function tS(t,e){for(let n of e.holePops){let i=Math.max(0,Math.min(1,(1.8-n.t)/.5)),r=640-n.t*26,s=n.t<.18?1+(.18-n.t)*2.2:1;t.save(),t.globalAlpha=i,t.translate(78,r),t.scale(s,s),t.textAlign="center",t.lineJoin="round",t.font="bold 22px sans-serif",t.lineWidth=5,t.strokeStyle="rgba(30, 14, 2, 0.9)",t.strokeText(n.text,0,0),t.fillStyle="#ffe066",t.fillText(n.text,0,0),t.font="bold 11px sans-serif",t.lineWidth=3.5,t.strokeText(n.sub,0,15),t.fillStyle="#ffffff",t.fillText(n.sub,0,15),t.restore()}t.globalAlpha=1}var nS=30,iS=10,rS=8,ws=165,As=26,Rs=125,Fi=14,Ga=.78,Ps=2.6,xu=["#bfe9ff","#e8f6ff","#ffffff","#8fd3ff","#c9a2ff"];function em(t,e){t.phase!=="over"&&(t.midnightT>0||t.midnightCd>0&&e==="stuck"||(t.midnightT=nS,t.midnightAge=0,t.midnightCount+=1,t.pendA=-Ga,t.pendW=0,t.score+=1500,ht("knocker"),Xn("knocker"),ht("midnight"),t.pops=t.pops.filter(n=>n.text!=="MIDNIGHT MODE!"),t.pops.push({x:163,y:250,text:"MIDNIGHT MODE!",life:2.4}),St(t,163,200,40,xu,280)))}function Iu(t){let e=t.pendA;return{x:ws+Math.sin(e)*Rs,y:As+Math.cos(e)*Rs,vx:Math.cos(e)*Rs*t.pendW,vy:-Math.sin(e)*Rs*t.pendW}}function sS(t,e){t.midnightCd=Math.max(0,t.midnightCd-e);let n=t.midnightT>0?1:0;if(t.nightBlend+=(n-t.nightBlend)*Math.min(1,e*2.2),Math.abs(n-t.nightBlend)<.005&&(t.nightBlend=n),t.midnightT<=0){t.timerStarted&&t.phase!=="over"&&t.balls.filter(l=>l.stuck>=0&&!l.carried).length>=rS&&em(t,"stuck");return}if(t.phase==="over"){t.midnightT=0;return}t.midnightAge+=e,t.midnightT=Math.max(0,t.midnightT-e);let i=t.pendA;t.pendA=-Ga*Math.cos(t.midnightAge*Ps),t.pendW=e>0?(t.pendA-i)/e:0;let r=Math.sign(Math.sin((t.midnightAge-e)*Ps)),s=Math.sign(Math.sin(t.midnightAge*Ps));if(r!==s&&t.midnightAge>e&&ht("pendulum"),t.midnightT===0){t.midnightCd=iS,t.pops.push({x:163,y:230,text:"MIDNIGHT OVER",life:1.6});return}let a=Iu(t);for(let o of t.balls){if(o.lane||o.carried)continue;o.pendCd=Math.max(0,(o.pendCd??0)-e);let l=Math.hypot(o.x-a.x,o.y-a.y);if(o.stuck>=0){l<Fi+Ct+12&&o.pendCd<=0&&!t.ghost&&(Dr(t,o,120),o.vy-=60,o.pendCd=.6,Si(t,"pendulum"),cn(t,200),t.knockoffs+=1,t.pops.push({x:o.x,y:o.y-14,text:"PENDULUM +"+200*Ir(t)+ir(t),life:1}),St(t,o.x,o.y,16,xu,220),ht("knock"));continue}let c=Fi+Ct;if(l<c&&l>1e-4){let h=(o.x-a.x)/l,u=(o.y-a.y)/l;o.x=a.x+h*c,o.y=a.y+u*c;let d=o.vx-a.vx,f=o.vy-a.vy,p=d*h+f*u;p<0&&(o.vx-=1.7*p*h,o.vy-=1.7*p*u);let _=Math.hypot(a.vx,a.vy);_>1&&(o.vx+=a.vx/_*Math.min(260,_*.6),o.vy+=a.vy/_*Math.min(260,_*.6)),o.vx+=h*80,o.vy+=u*80,Oi(o,1150),o.pendCd<=0&&(o.pendCd=.35,Si(t,"pendulum"),cn(t,150),t.pops.push({x:o.x,y:o.y-14,text:"+"+150*Ir(t)+ir(t),life:.8}),St(t,o.x,o.y,10,xu,180),ht("knock"))}}}var aS=4,tm=.12,Lu=0,On={hintStart:-1,flips:0,flashSide:0,flashAt:-1};function oS(t){let e=performance.now();On.hintStart<0&&(On.hintStart=e);let n=(e-On.hintStart)/1e3,i=0;if(On.flips<2&&n<3.1&&(i=n<2.5?1:Math.max(0,1-(n-2.5)/.6)),t.save(),i>0){t.globalAlpha=.34*i,t.strokeStyle="#ffe6a8",t.fillStyle="#fff1cc",t.lineWidth=1.5,t.setLineDash([5,4]);let r=Be*.35;t.strokeRect(6,6,Ie/2-10,r-12),t.strokeRect(Ie/2+4,6,Ie/2-10,r-12),t.strokeRect(6,r+4,Ie/2-10,Be-r-12),t.strokeRect(Ie/2+4,r+4,Ie/2-10,Be-r-12),t.setLineDash([]),t.font="bold 12px Georgia, serif",t.textBaseline="middle",t.textAlign="left",t.fillText("NUDGE \u25C0",14,22),t.textAlign="right",t.fillText("\u25B6 NUDGE",Ie-14,22),t.font="bold 13px Georgia, serif",t.textAlign="left",t.fillText("\u25C0 LEFT FLIP",14,Be-22),t.textAlign="right",t.fillText("RIGHT FLIP \u25B6",Ie-14,Be-22)}if(On.flashSide!==0&&On.flashAt>=0){let r=(e-On.flashAt)/1e3;if(r<.28){let s=1-r/.28,a=On.flashSide<0?0:Ie/2,o=t.createRadialGradient(On.flashSide<0?0:Ie,0,4,On.flashSide<0?0:Ie,0,Ie*.55);o.addColorStop(0,"rgba(255, 226, 150, "+(.42*s).toFixed(3)+")"),o.addColorStop(1,"rgba(255, 200, 90, 0)"),t.fillStyle=o,t.fillRect(a,0,Ie/2,Be*.35)}}t.restore()}function lS(t){if(t.phase==="over"||t.tiltT>0)return;t.timerStarted=!0,t.shakeT=tm,ht("nudge");for(let n of t.balls)n.lane||n.carried||n.stuck>=0||(n.vx+=(Math.random()*2-1)*75+Lu*55,n.vy-=95,Oi(n,1150));let e=t.balls.filter(n=>n.stuck>=0&&!n.carried&&n.stuckT>1);if(e.length>0&&!t.ghost){let n=t.tiltHeat>=1;if(n||Math.random()<.45){let i=Math.min(e.length,n||Math.random()<.4?2:1);for(let r=0;r<i;r++){let s=Math.floor(Math.random()*e.length),a=e.splice(s,1)[0];Dr(t,a,60),St(t,a.x,a.y,10,["#fff1b8","#c9a24a","#ffffff"],160)}ht("thunk")}}t.tiltHeat+=1,t.tiltGrace=.9,t.tiltHeat>=3?(t.tiltT=aS,t.tiltHeat=0,t.dangerT=0,t.dangerShown=!1,t.keys.left=!1,t.keys.right=!1,t.ptr.left=!1,t.ptr.right=!1,ht("tilt"),Xn("tilt"),t.pops=t.pops.filter(n=>n.text!=="DANGER!")):t.tiltHeat>=2&&(t.dangerT=1.2,t.dangerShown=!0,ht("danger"))}function cS(t,e){if(t.nudgeQueued&&(t.nudgeQueued=!1,lS(t),Lu=0),t.shakeT=Math.max(0,t.shakeT-e),t.shakeT>0){let n=t.shakeT/tm;t.shakeX=(Math.random()*2-1)*7*n,t.shakeY=(Math.random()*2-1)*9*n}else t.shakeX=0,t.shakeY=0;if(t.tiltT>0)t.tiltT=Math.max(0,t.tiltT-e),t.tiltT===0&&(ht("tiltClear"),t.pops.push({x:163,y:440,text:"TILT CLEARED",life:1.2}));else{let n=Math.min(e,t.tiltGrace);t.tiltGrace=Math.max(0,t.tiltGrace-e),t.tiltHeat=Math.max(0,t.tiltHeat-(e-n)*.75),t.tiltHeat<1.5&&(t.dangerShown=!1)}t.dangerT=Math.max(0,t.dangerT-e)}function hS(t){let e=Math.floor(t.score/5e3);e>t.knockerMark&&(t.knockerMark=e,ht("knocker"),Xn("knocker"),t.pops.push({x:163,y:300,text:(e*5e3).toLocaleString()+"!",life:1.4}))}var uS=4.8,Is=2.1,nm=72,_p=.45,im=.7,fc=["#8be83c","#b8f25a","#5ec428"];function wc(t){let e=Math.min(1,t/Is),n=e*e*(3-2*e)*.35+e*.65;return{x:-24+(Ie+36+24)*n,y:265+Math.sin(t*9)*14}}function dS(t,e){t.phase!=="over"&&t.timerStarted&&!t.twoMinWarned&&t.timeLeft<=120&&(t.twoMinWarned=!0,t.fartGhost={t:0,puffs:[],spawn:0,seed:Math.random()*10,travel:0,freeze:0,tapped:!1,blush:0},ht("fart"));let n=t.fartGhost;if(!n)return;if(n.t+=e,n.freeze>0?n.freeze=Math.max(0,n.freeze-e):n.travel+=e,n.blush=Math.max(0,n.blush-e),t.megaWave&&(t.megaWave.t+=e,t.megaWave.t>=im&&(t.megaWave=null)),n.travel<=Is+.05){n.spawn+=e;let r=wc(n.travel);for(;n.spawn>=.035;){n.spawn-=.035;let s=r.x-20,a=r.y+14;for(let o=0;o<2;o++)n.puffs.push({x:s-Math.random()*8,y:a+(Math.random()-.5)*10,r:7+Math.random()*6,vx:-35-Math.random()*30,vy:6+Math.random()*14,age:0,life:4.2,c:Math.floor(Math.random()*3),wob:Math.random()*Math.PI*2})}}let i=n.t>1.2?Math.min(1,(n.t-1.2)/.9):0;for(let r of n.puffs){if(r.age+=e,r.x+=r.vx*e,r.y+=r.vy*e,r.vx*=Math.max(0,1-1.6*e),r.vy*=Math.max(0,1-1.2*e),r.r+=(r.r<22?9:1)*e,i>0){let s=Math.min(1,i*2.4*e);r.x+=(165-r.x)*s,r.y+=(262-r.y)*s}n.t>3.8&&(r.y-=34*e)}n.puffs=n.puffs.filter(r=>r.age<r.life),n.t>=uS&&(t.fartGhost=null)}function pc(t,e,n,i,r,s){let a=t.createRadialGradient(e-i*.3,n-i*.3,i*.1,e,n,i);a.addColorStop(0,r),a.addColorStop(.7,r),a.addColorStop(1,"rgba(120, 200, 40, 0)"),t.globalAlpha=s,t.fillStyle=a,t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fill(),t.globalAlpha=s*.45,t.strokeStyle="#e6ffb0",t.lineWidth=1.2,t.beginPath(),t.arc(e,n,i*.82,0,Math.PI*2),t.stroke()}function vp(t,e,n,i,r,s){t.font="900 "+r+"px 'Arial Black', Impact, sans-serif",t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.globalAlpha=s*.85,t.fillStyle="#0d2206",t.fillText(e,n+3,i+4),t.globalAlpha=s,t.lineWidth=9,t.strokeStyle="#2f7a12",t.strokeText(e,n,i),t.lineWidth=4,t.strokeStyle="#5ec428",t.strokeText(e,n,i);let a=t.createLinearGradient(0,i-r/2,0,i+r/2);a.addColorStop(0,"#f2ffb8"),a.addColorStop(.5,"#c8f86a"),a.addColorStop(1,"#8be83c"),t.fillStyle=a,t.fillText(e,n,i)}function fS(t,e){let n=e.fartGhost;if(!n)return;let i=n.t,r=i>3.8?Math.max(0,1-(i-3.8)/1):1,s=i>3.8?(i-3.8)*34:0,a=i<1.2?0:Math.min(1,(i-1.2)/1.4),o=1-a*.92;t.save();for(let c of n.puffs){if(ln)break;let h=Math.min(1,(c.life-c.age)/.5)*Math.min(1,c.age/.08+.3),u=Math.sin(i*5+c.wob)*2;pc(t,c.x+u,c.y,c.r,fc[c.c],.62*h*o*r)}if(a>0){let c=a*r;for(let h=0;h<7;h++){let u=h*.9+n.seed;pc(t,165+Math.cos(u)*70,262-s+Math.sin(u*1.7)*30,34+h%3*6,fc[h%3],.22*c*(1-a*.5))}}if(a>0){let c=Math.min(1,a*1.25)*r,h=.55+.45*(1-Math.pow(1-a,3))+Math.sin(i*7)*.015*a;t.save(),t.translate(165,262-s),t.scale(h,h),vp(t,"TWO MINUTE",0,-24,40,c),vp(t,"WARNING!",0,24,46,c),t.restore();let u=Math.min(1,a*1.5)*r;for(let d=0;d<5;d++){let f=(i*.6+d*.21)%1,p=70+d*48+Math.sin(i*3+d)*5,_=262-s-58-f*46;pc(t,p,_,7+f*9,fc[(d+1)%3],.4*u*(1-f))}t.globalAlpha=.75*u,t.strokeStyle="#7fd62f",t.lineWidth=2.2,t.lineCap="round";for(let d=0;d<4;d++){let f=95+d*52,p=262-s-62;t.beginPath();for(let _=0;_<=12;_++){let g=p-_*2.4,m=f+Math.sin(_*.7+i*6+d)*4;_===0?t.moveTo(m,g):t.lineTo(m,g)}t.stroke()}}let l=e.megaWave;if(l){let c=Math.min(1,l.t/im),h=1-Math.pow(1-c,2);t.save();for(let u=0;u<10;u++){let d=u*.628+.3,f=18+h*120;pc(t,l.x+Math.cos(d)*f*.8,l.y+Math.sin(d)*f*.6,14+h*26,fc[u%3],.5*(1-c))}t.globalAlpha=.9*(1-c),t.strokeStyle="#b8f25a",t.lineWidth=7*(1-c)+1.5,t.beginPath(),t.arc(l.x,l.y,14+h*150,0,Math.PI*2),t.stroke(),t.globalAlpha=.7*(1-c),t.strokeStyle="#e6ffb0",t.lineWidth=3,t.beginPath(),t.arc(l.x,l.y,8+h*100,0,Math.PI*2),t.stroke(),t.restore()}if(!ln&&n.travel<=Is+.25){let c=wc(n.travel),h=n.blush>0?Math.min(1,n.blush/.12):0,u=n.freeze>0,d=Math.min(1,i/.12),f=i>Is?Math.max(0,1-(i-Is)/.25):1;t.save(),t.globalAlpha=d*f,t.translate(c.x,c.y+(u?Math.sin(n.blush*40)*1.5:0)),t.rotate(u?.1:.28+Math.sin(i*9)*.06),t.scale(u?1.38:1.2,u?1.38:1.2);let p=t.createRadialGradient(0,0,4,0,0,38);p.addColorStop(0,"rgba(200, 252, 255, 0.55)"),p.addColorStop(1,"rgba(120, 240, 255, 0)"),t.fillStyle=p,t.beginPath(),t.arc(0,0,38,0,Math.PI*2),t.fill();let _=16,g=-19,m=16;t.beginPath(),t.moveTo(-_,m),t.lineTo(-_,g+13),t.arc(0,g+13,_,Math.PI,0,!1),t.lineTo(_,m);for(let E=0;E<4;E++){let S=_-E*(2*_)/4,A=_-(E+1)*(2*_)/4,M=Math.sin(i*22+E*1.3)*3;t.quadraticCurveTo((S+A)/2,m+7+M,A,m+(E%2===0?0:1))}t.closePath();let x=t.createLinearGradient(0,g,0,m+6);h>0?(x.addColorStop(0,"rgba(255, 214, 226, 0.98)"),x.addColorStop(.6,"rgba(255, 176, 200, 0.92)"),x.addColorStop(1,"rgba(255, 140, 175, 0.8)")):(x.addColorStop(0,"rgba(255, 255, 255, 0.97)"),x.addColorStop(.6,"rgba(220, 252, 255, 0.88)"),x.addColorStop(1,"rgba(150, 238, 255, 0.7)")),t.fillStyle=x,t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(90, 225, 250, 0.95)",t.stroke(),t.lineWidth=4.5,t.lineCap="round",t.strokeStyle="rgba(225, 252, 255, 0.9)",t.beginPath(),t.moveTo(-_+2,2),t.quadraticCurveTo(-_-8,4+Math.sin(i*18)*3,-_-12,10),t.moveTo(_-2,0),t.quadraticCurveTo(_+6,-6,_+9,-12),t.stroke(),t.fillStyle="#ffffff",t.beginPath(),t.ellipse(-6,-8,5.5,6.5,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(6.5,-8.5,5,6,0,0,Math.PI*2),t.fill(),t.fillStyle="#14324a",t.beginPath(),t.arc(-8,-7.5,2.8,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(4.8,-8,2.6,0,Math.PI*2),t.fill(),t.fillStyle="#ffffff",t.beginPath(),t.arc(-8.8,-8.5,1,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(4,-9,.9,0,Math.PI*2),t.fill(),t.fillStyle="#1d3b55",t.beginPath(),t.moveTo(-9,2),t.quadraticCurveTo(1,12,10,1),t.quadraticCurveTo(1,5,-9,2),t.closePath(),t.fill(),t.fillStyle="#ff7a9a",t.beginPath(),t.ellipse(2,6.2,3.2,2.2,.2,0,Math.PI*2),t.fill(),t.fillStyle=h>0?"rgba(255, 70, 120, 0.85)":"rgba(255, 140, 170, 0.45)",t.beginPath(),t.ellipse(-11,0,h>0?4.4:3,h>0?3:2,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(12,-1,h>0?4.4:3,h>0?3:2,0,0,Math.PI*2),t.fill(),t.restore()}t.globalAlpha=1,t.restore()}function pS(t){t.score=0,t.ghost=null,t.ghost2=null,t.ghostCount=0,t.midnightT=0,t.midnightAge=0,t.nightBlend=0,t.midnightCount=0,t.midnightCd=0,t.pendA=0,t.pendW=0,t.tiltHeat=0,t.tiltGrace=0,t.tiltT=0,t.dangerT=0,t.dangerShown=!1,t.shakeT=0,t.nudgeQueued=!1,t.knockerMark=0;for(let e of t.balls)e.carried=!1,e.carrier=0;for(let e of t.balls)e.cannon=!1;t.combo=0,t.comboT=0,t.comboCd=0,t.comboKnocks=0,t.breakerShown=!1,t.callouts=[],t.flyers=[],t.jamNext=Ru(t),t.jamGear=-1,t.lastJamGear=-1,t.jamT=0,t.jamAge=0,t.jams=0,t.gearBusters=0,t.skillT=0,t.skillAge=0,t.skillHits=0,t.trapNext=Ha,t.trapT=0,t.trapAge=0,t.trapCd=0,t.trapOpens=0,t.cannonBall=null,t.cannonT=0,t.cannonAge=0,t.cannonShots=0,t.muzzleT=0,t.twoMinWarned=!1,t.fartGhost=null,t.holeDrag=null,t.holePress=null,t.holeDrops=[],t.holeFlash=0,t.holePops=[],t.holeDumps=0,t.megaWave=null,t.gremlinPress=null,t.goldenHold=0,t.goldenT=0,t.goldenCd=0,t.goldenAge=0,t.floorManual=!1,t.reached3=t.floor===3,t.floorBanner=0,t.bellAge=0,t.bellFlash=0,t.bellCd=0,t.bellHits=0,t.bossHp=Gp,t.bossFlash=0,t.bossCd=0,t.bossCracked=!1,t.bossResetT=0,t.centerHits=0,t.releases=0,t.bumperCd=[0,0,0],t.spin=t.settings.reverse?-1:1,t.nextSpin=t.spin,t.spinPause=0,t.sideHits=0,t.reserve=bc-1,t.speed=1,t.timeLeft=wu,t.timerStarted=!1,t.autoT=0,t.drained=0,t.captures=0,t.knockoffs=0,t.balls=[Lr()],t.pops=[],t.phase="ready",t.launchCd=0,globalThis.__pinLab=t}function mS(t,e){t.timerStarted&&t.phase!=="over"&&(t.timeLeft=Math.max(0,t.timeLeft-e)),cS(t,e),sS(t,e),pb(t,e),IS(t,e),dS(t,e),Hb(t,e),Jb(t,e);let n=(t.keys.left||t.ptr.left)&&t.tiltT<=0,i=(t.keys.right||t.ptr.right)&&t.tiltT<=0;(n&&!t.prevFlipL||i&&!t.prevFlipR)&&(ht("flipper"),Xn("flipper")),(!n&&t.prevFlipL&&t.tiltT<=0||!i&&t.prevFlipR&&t.tiltT<=0)&&ht("flipperReturn"),t.prevFlipL=n,t.prevFlipR=i,t.spinPause>0&&(t.spinPause=Math.max(0,t.spinPause-e),t.spinPause===0&&(t.spin=t.nextSpin,ht("gearResume"),t.pops.push({x:86,y:458,text:t.spin===1?"SPIN RIGHT \u21BB":"SPIN LEFT \u21BA",life:1.1}))),Eb(t,e*db(t));for(let r=0;r<t.bumperCd.length;r++)t.bumperCd[r]=Math.max(0,t.bumperCd[r]-e);t.plunger=Math.max(0,t.plunger-e*4),t.launchCd=Math.max(0,t.launchCd-e);for(let r of t.bumpers)r.flash=Math.max(0,r.flash-e);for(let r of t.slings)r.flash=Math.max(0,r.flash-e);for(let r of t.sparks)r.life-=e,r.vy+=260*e,r.x+=r.vx*e,r.y+=r.vy*e;t.sparks=t.sparks.filter(r=>r.life>0),gb(e);for(let r of t.pops)r.life-=e,r.y-=22*e;if(t.pops=t.pops.filter(r=>r.life>0),t.prevMagnets&&!t.settings.magnets&&cp(t),t.prevMagnets=t.settings.magnets,t.releaseQueued&&(t.releaseQueued=!1,cp(t)),t.ghost&&Fb(t,e),t.autoLaunch&&t.timerStarted&&t.phase!=="over"&&!t.ghost)if(t.balls.some(s=>s.lane)||t.reserve>0){if(t.autoT+=e,t.autoT>=Op){let s=t.balls.filter(o=>!o.lane).length;hp(t),t.balls.filter(o=>!o.lane).length>s&&(t.autoLaunches+=1,t.autoT=0)}}else t.autoT=0;if(t.launchQueued&&(t.launchQueued=!1,Fa(t)&&hp(t)),t.phase!=="over"){let s=e/4,a=e/4;for(let l=0;l<4;l++){let c=t.tiltT<=0;lp(t.left,c&&(t.keys.left||t.ptr.left),a),lp(t.right,c&&(t.keys.right||t.ptr.right),a);for(let h of t.balls)wb(t,h,s);Ab(t),Rb(t)}let o=[];for(let l of t.balls)!l.lane&&!l.carried&&!l.cannon&&l.stuck<0&&l.y>Dp?(t.drained+=1,t.reserve+=1,St(t,Math.max(30,Math.min(300,l.x)),730,14,["#ff5a5a","#ffd166"],160)):o.push(l);if(t.balls=o,!t.balls.some(l=>l.lane)&&t.reserve>0&&Xa(t)&&(t.reserve-=1,t.balls.push(Lr())),t.timerStarted&&t.timeLeft<=0)t.timeLeft=0,t.phase="over",t.best=Math.max(t.best,t.score);else{let l=Cu(t);t.phase=l.inPlay+l.stuck>0?"play":"ready"}}t.best=Math.max(t.best,t.score),hS(t)}var rm=4.5,gS=.15,bu=40,sm=12,Ha=30,yS=12,_S=25,vi=16,am=.75,Su=165,Mu=42,xp=780,om=20,kn=Op,vS=.6,lm=.45,xS=1,bS=230,SS=[0,1,2,3,4,5,6,8,9,10,12];function za(t){let e=t.combo;return e>=15?5:e>=10?4:e>=6?3:e>=3?2:1}function Ir(t){return za(t)*(t.midnightT>0?2:1)}function Va(t){let e=[],n=za(t);return n>1&&e.push(n+"X"),t.midnightT>0&&e.push("2X"),e.length?" "+e.join("\xB7"):""}function Ui(t,e,n,i){t.callouts=t.callouts.filter(r=>r.text!==e),t.callouts.push({text:e,sub:n,life:1.9,max:1.9,c:i}),t.callouts.length>2&&t.callouts.splice(0,t.callouts.length-2)}function Si(t,e){if(t.comboT=rm,e==="knock"&&(t.comboKnocks+=1),t.comboCd>0)return!1;t.comboCd=gS;let n=za(t);t.combo+=1;let i=za(t);return i===5&&n<5&&(Ui(t,"CLOCKWORK FRENZY!","5X COMBO","#ffd166"),ht("frenzy")),e==="knock"&&t.comboKnocks>=3&&!t.breakerShown&&(t.breakerShown=!0,Ui(t,"MAGNET BREAKER!",t.comboKnocks+" KNOCK-OFFS","#78dcff"),ht("skill")),i>=3&&n<3&&RS(t),!0}function MS(t,e){t.comboCd=Math.max(0,t.comboCd-e);for(let n of t.callouts)n.life-=e;t.callouts=t.callouts.filter(n=>n.life>0);for(let n of t.flyers)n.life-=e,n.vy+=320*e,n.x+=n.vx*e,n.y+=n.vy*e,n.rot+=n.vr*e;t.flyers=t.flyers.filter(n=>n.life>0),(t.combo>0||t.comboT>0)&&(t.comboT-=e,(t.comboT<=0||t.phase==="over")&&(t.combo=0,t.comboT=0,t.comboKnocks=0,t.breakerShown=!1))}function TS(t,e){let n=e;if(n===void 0){let r=SS.filter(s=>s!==t.lastJamGear);n=r[Math.floor(Math.random()*r.length)]}t.jamGear=n,t.lastJamGear=n,t.jamT=sm,t.jamAge=0,t.jams+=1,ht("jam");let i=It[n];t.pops.push({x:i.x,y:i.y-i.r-14,text:"GEAR JAMMED!",life:1.4})}function cm(t,e=!1){let n=t.jamGear;if(n<0)return;let i=It[n];Si(t,"buster");let r=cn(t,1e3);t.gearBusters+=1,e?(Ui(t,"FLICKED!","+"+r.toLocaleString()+Va(t),"#ffd166"),ht("gremlinYeet"),ht("knocker"),Xn("knocker")):(Ui(t,"GEAR BUSTER!","+"+r.toLocaleString()+Va(t),"#ff8a3d"),ht("wrench"),ht("knocker"),Xn("knocker")),St(t,i.x,i.y,40,["#ff4a2a","#ff8a3d","#ffd166","#fff1b8","#ffffff"],300);let s=qa(t);t.flyers.push({kind:"wrench",x:s.x,y:s.y,vx:160+Math.random()*80,vy:-420,rot:0,vr:16,life:1.3,max:1.3}),e||t.flyers.push({kind:"gremlin",x:s.x,y:s.y,vx:-180-Math.random()*60,vy:-360,rot:0,vr:-9,life:1.3,max:1.3});let a=0;for(let o of t.balls){if(o.stuck<0||o.carried||rr[o.stuck].g!==n)continue;Dr(t,o,80);let l=o.x-i.x,c=o.y-i.y,h=Math.hypot(l,c)||1;o.vx+=l/h*260,o.vy+=c/h*260-40,o.cool=Math.max(o.cool,Au+.3),Oi(o,1150),St(t,o.x,o.y,12,["#ff8a3d","#ffd166","#78dcff","#ffffff"],220),a+=1}a>=2&&(t.comboKnocks+=a,Ui(t,"MAGNET BREAKER!",a+" BALLS FREED","#78dcff"),t.breakerShown=!0),t.jamGear=-1,t.jamT=0,t.jamNext=Ru(t)}function qa(t){let e=t.jamGear>=0?t.jamGear:Math.max(0,t.lastJamGear),n=It[e],i=n.x>200?-1:1;return{x:Math.max(30,Math.min(rn-18,n.x+i*n.r*.72)),y:Math.max(34,n.y-n.r*.78)}}function ES(t,e){if(t.jamGear<0){t.phase==="play"&&t.timerStarted&&(t.jamNext-=e,t.jamNext<=0&&TS(t));return}t.jamAge+=e,t.jamT-=e;let n=It[t.jamGear];for(let i of t.balls)if(!(i.lane||i.carried||i.cannon||i.stuck>=0)&&Math.hypot(i.x-n.x,i.y-n.y)<n.r+Ct*.5){cm(t);return}if(t.jamT<=0){let i=qa(t);t.flyers.push({kind:"gremlin",x:i.x,y:i.y,vx:i.x>160?120:-120,vy:-220,rot:0,vr:4,life:1,max:1}),t.jamGear=-1,t.jamT=0,t.jamNext=Ru(t)}}function wS(t){t.ghost||(t.skillT=kn)}function hm(t){let e=(t.skillAge%kn+kn)%kn/kn,n=.5-.5*Math.cos(e*Math.PI*2);return{x:80+n*160,y:104+Math.sin(n*Math.PI)*-12}}function um(t,e){for(let n=0;n<e;n++)t.centerHits+=1,t.centerHits>=10&&(t.centerHits=0,t.releases+=1,t.releases%2===0&&!t.ghost?Ib(t):Pb(t))}function AS(t,e){let n=1;if(t.skillT>0&&!t.ghost){t.skillT=Math.max(0,t.skillT-e);let r=(t.skillAge%kn+kn)%kn,a=kn-t.skillT-r;a>kn/2&&(a-=kn),a<-kn/2&&(a+=kn),n=1+Math.max(-.8,Math.min(1.2,a*6))}else t.ghost&&(t.skillT=0);t.skillAge+=e*n,t.skillCd=Math.max(0,t.skillCd-e),t.skillFlash=Math.max(0,t.skillFlash-e);for(let r of t.balls)r.launchAge!==void 0&&(r.launchAge+=e),r.launched&&(r.y>bS||r.stuck>=0)&&(r.launched=!1);for(let r of t.balls)r.launchAge!==void 0&&r.launchAge>30&&(r.launchAge=void 0);if(t.phase!=="play"||!t.timerStarted||t.skillCd>0)return;let i=hm(t);for(let r of t.balls)if(!(r.lane||r.carried||r.cannon||r.stuck>=0)&&!(r.x>rn)&&!(r.launched||r.launchAge!==void 0&&r.launchAge<xS)&&Math.hypot(r.x-i.x,r.y-i.y)<om+Ct*.5){t.skillCd=vS,t.skillFlash=lm,t.skillHits+=1,Si(t,"skill");let s=cn(t,750);Ui(t,"BULLSEYE!","+"+s.toLocaleString()+Va(t)+"  \xB7  +2 CENTER","#ffe066"),ht("skill"),St(t,i.x,i.y,30,["#ffe066","#fff1b8","#ffb347","#ff4a3a","#ffffff"],240),um(t,2);return}}function dm(t,e){if(t.trapT>0)return;t.trapT=yS,t.trapAge=0,t.trapOpens+=1,e==="combo"&&(t.trapCd=_S),ht("trapOpen");let n=It[0];t.pops.push({x:n.x,y:n.y-26,text:e==="combo"?"TRAPDOOR OPEN! (3X)":"TRAPDOOR OPEN!",life:1.5}),St(t,n.x,n.y,16,["#78f0ff","#ffe066","#ffffff"],160)}function RS(t){t.trapT>0||t.cannonBall||t.trapCd>0||t.phase!=="play"||dm(t,"combo")}function fm(t){let e=t.cannonBall;e&&(e.cannon=!1,e.x=It[0].x,e.y=It[0].y+20,e.vx=(Math.random()-.5)*120,e.vy=120,e.cool=.3,t.cannonBall=null,t.cannonT=0)}function CS(t){let e=t.cannonBall;if(!e)return;e.cannon=!1,t.cannonBall=null,t.cannonT=0,e.x=Su,e.y=Mu+26;let n=(Math.random()-.5)*.5;e.vx=Math.sin(n)*xp,e.vy=Math.cos(n)*xp,e.cool=.25,Si(t,"cannon");let i=cn(t,1200);t.cannonShots+=1,Ui(t,"CANNON SHOT!","+"+i.toLocaleString()+Va(t),"#78f0ff"),ht("cannonShot"),ht("knocker"),Xn("knocker"),t.muzzleT=.35,St(t,Su,Mu+24,34,["#ffd166","#ff8a3d","#78f0ff","#ffffff","#fff1b8"],300),t.trapT=0,t.trapNext=Ha}function PS(t,e){if(t.trapCd=Math.max(0,t.trapCd-e),t.muzzleT=Math.max(0,t.muzzleT-e),t.cannonBall){if(t.phase==="over"){fm(t);return}t.cannonT-=e,t.cannonAge+=e,t.cannonT<=0&&CS(t);return}let n=It[0];if(t.trapT>0){t.trapAge+=e,t.trapT-=e;for(let i of t.balls)if(!(i.lane||i.carried||i.cannon||i.stuck>=0)&&Math.hypot(i.x-n.x,i.y-n.y)<vi+1){i.cannon=!0,i.vx=0,i.vy=0,i.stuck=-1,t.cannonBall=i,t.cannonT=am,t.cannonAge=0,t.trapT=0,t.trapNext=Ha,ht("cannonCharge"),St(t,n.x,n.y,14,["#78f0ff","#ffe066","#ffffff"],140);return}t.trapT<=0&&(t.trapT=0,t.trapNext=Ha);return}t.phase==="play"&&t.timerStarted&&(t.trapNext-=e,t.trapNext<=0&&dm(t,"timer"))}function IS(t,e){if(MS(t,e),t.phase==="over"){t.cannonBall&&fm(t),t.skillT=0,t.skillCd=0,t.jamGear=-1,t.trapT=0;return}ES(t,e),AS(t,e),PS(t,e)}function Ms(t,e,n){let i=Math.max(4,e*.13),r=e-i*.45,s=e+i*.55,a=Math.PI*2/n;t.beginPath();for(let o=0;o<n;o++){let l=o*a,c=[[l,r],[l+a*.18,r],[l+a*.3,s],[l+a*.62,s],[l+a*.74,r],[l+a,r]];for(let[h,u]of c){let d=Math.cos(h)*u,f=Math.sin(h)*u;o===0&&h===l?t.moveTo(d,f):t.lineTo(d,f)}}t.closePath()}var Ua=0,Cs=1;function Oa(t,e,n){let i=[parseInt(t.slice(1,3),16),parseInt(t.slice(3,5),16),parseInt(t.slice(5,7),16)],r=[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)];return"rgb("+i.map((s,a)=>Math.round(s+(r[a]-s)*n)).join(",")+")"}function bp(t,e,n,i,r){t.save(),t.translate(e.x,e.y),t.save(),t.translate(5,7.5),t.rotate(n),Ms(t,e.r+1,e.teeth),t.fillStyle="rgba(8, 4, 1, 0.20)",t.fill(),t.translate(-1.5,-2),Ms(t,e.r+1,e.teeth),t.fillStyle="rgba(8, 4, 1, 0.22)",t.fill(),t.restore();let s=Cs===3?["#15181b","#23272b","#343a3f"]:["#2e1b07","#4a2e0e","#6a4518"];for(let p=5;p>=1;p--)t.save(),t.translate(p*.25,p),t.rotate(n),Ms(t,e.r,e.teeth),t.fillStyle=p>=4?s[0]:p>=2?s[1]:s[2],t.fill(),t.restore();t.restore(),t.save(),t.translate(e.x,e.y),t.rotate(n),Ms(t,e.r,e.teeth);let a=t.createRadialGradient(-e.r*.3,-e.r*.3,e.r*.1,0,0,e.r*1.1),o=Ua,l=Cs,c;l===2?c=i%2===0?["#fff0b8","#e0b04a","#9a6a1c","#5e3e0c"]:["#ffd2a0","#d98a4a","#8e4a1e","#5a2c0e"]:l===3?c=i%2===0?["#8e9aa0","#4d565c","#23282c","#0c0e10"]:["#d89a66","#9a5a34","#4e2c1a","#24120a"]:c=i%2===0?["#d9a866","#b07a3c","#7a4e20","#4a2c0e"]:["#cfa060","#a06c32","#6c441a","#42280c"],a.addColorStop(0,Oa(c[0],"#cfe6f2",o*.55)),a.addColorStop(.6,Oa(c[1],"#8f8a5e",o*.7)),a.addColorStop(1,Oa(c[2],"#4f4a3a",o*.8)),t.fillStyle=a,t.fill(),t.lineWidth=1.2+o*.8,t.strokeStyle=o>.01?Oa(c[3],"#9fe3ff",o*.8):c[3],t.stroke(),o>.01&&(Ms(t,e.r,e.teeth),t.lineWidth=2.2,t.strokeStyle="rgba(190, 240, 255, "+(.35*o).toFixed(3)+")",t.stroke()),l===3&&o<.5&&(Ms(t,e.r,e.teeth),t.lineWidth=1.6,t.strokeStyle="rgba(120, 255, 205, "+(.35*(1-o)).toFixed(3)+")",t.stroke());let h=Math.max(4,e.r*.13),u=e.r-h*.45-1;if(t.beginPath(),t.arc(0,0,u,0,Math.PI*2),t.lineWidth=Math.max(1.5,e.r*.07),t.strokeStyle="rgba(50, 28, 8, 0.48)",t.stroke(),t.beginPath(),t.arc(-.6,-.6,u-Math.max(1.5,e.r*.06),0,Math.PI*2),t.lineWidth=1,t.strokeStyle=l===3?"rgba(220, 240, 235, 0.28)":"rgba(255, 236, 180, 0.45)",t.stroke(),l===1){t.strokeStyle="rgba(70, 38, 12, 0.28)",t.lineWidth=1;for(let p=1;p<=3;p++)t.beginPath(),t.arc(0,0,e.r*p/4.2,.3*p,Math.PI*1.4+.2*p),t.stroke()}else if(l===2){t.strokeStyle="rgba(255, 246, 210, 0.22)",t.lineWidth=.8;for(let p=1;p<=4;p++)t.beginPath(),t.arc(0,0,u*(.35+p*.14),-2.4,-.8),t.stroke()}let d=Math.max(5,e.r*.2);if(e.r>=22){let p=e.r>=40?6:5;for(let g=0;g<p;g++){let m=g/p*Math.PI*2,x=Math.cos(m)*d,E=Math.sin(m)*d,S=Math.cos(m)*(u-1),A=Math.sin(m)*(u-1);t.beginPath(),t.moveTo(x,E),t.lineTo(S,A),t.lineWidth=Math.max(2.4,e.r*.09),t.strokeStyle=l===3?"rgba(12, 14, 16, 0.55)":"rgba(70, 40, 12, 0.5)",t.stroke(),t.beginPath(),t.moveTo(x,E),t.lineTo(S,A),t.lineWidth=Math.max(1,e.r*.035),t.strokeStyle=l===1?"rgba(226, 176, 110, 0.55)":l===2?"rgba(255, 236, 180, 0.7)":"rgba(200, 150, 100, 0.5)",t.stroke()}let _=e.r>=40?8:6;for(let g=0;g<_;g++){let m=g/_*Math.PI*2+.3,x=u-Math.max(3,e.r*.1);t.beginPath(),t.arc(Math.cos(m)*x,Math.sin(m)*x,Math.max(1.3,e.r*.045),0,Math.PI*2),t.fillStyle="rgba(20, 10, 2, 0.5)",t.beginPath(),t.arc(Math.cos(m)*x+.6,Math.sin(m)*x+1.1,Math.max(1.3,e.r*.045),0,Math.PI*2),t.fill(),t.beginPath(),t.arc(Math.cos(m)*x,Math.sin(m)*x,Math.max(1.3,e.r*.045),0,Math.PI*2),t.fillStyle=l===3?"#b8c4c8":"#f2d58a",t.fill(),t.lineWidth=.6,t.strokeStyle="rgba(40, 22, 6, 0.7)",t.stroke()}}else t.beginPath(),t.moveTo(e.r*.25,0),t.lineTo(e.r*.72,0),t.strokeStyle="rgba(80, 48, 12, 0.55)",t.lineWidth=2,t.stroke();t.beginPath(),t.arc(1.2,2.6,d+1.6,0,Math.PI*2),t.fillStyle="rgba(20, 10, 2, 0.45)",t.fill(),t.beginPath(),t.arc(.4,2.2,d+.6,0,Math.PI*2),t.fillStyle=l===3?"#1a1d20":"#5a3a10",t.fill();let f=t.createRadialGradient(-d*.4,-d*.4,.5,0,0,d);f.addColorStop(0,"#fff1c0"),f.addColorStop(.55,"#d4a64a"),f.addColorStop(1,r?"#6a4814":"#8a5e1c"),t.beginPath(),t.arc(0,0,d,0,Math.PI*2),t.fillStyle=f,t.fill(),t.lineWidth=1,t.strokeStyle="#4a2e0c",t.stroke(),t.beginPath(),t.arc(0,0,Math.max(2,e.r*.07),0,Math.PI*2),t.fillStyle="#2e2010",t.fill(),t.beginPath(),t.arc(-.6,-.6,Math.max(1,e.r*.03),0,Math.PI*2),t.fillStyle="#f4ecd8",t.fill(),t.restore()}function Sp(t,e,n){let i=e.px+Math.cos(e.a)*e.len,r=e.py+Math.sin(e.a)*e.len,s=(h,u,d,f)=>{t.beginPath(),t.moveTo(e.px+u,e.py+h),t.lineTo(i+u,r+h),t.lineWidth=d,t.strokeStyle=f,t.stroke()};t.save(),t.lineCap="round",s(8,4,20,"rgba(12, 6, 2, 0.16)"),s(6.5,3,18,"rgba(12, 6, 2, 0.26)"),s(5,1,18,"#1e1106"),s(3.6,.7,18,"#2c1a0a"),s(2.2,.4,18,"#3a2410"),s(0,0,18.5,"#2a1a0c"),s(0,0,16.5,"#4a3018"),s(0,0,13.5,n?"#ffefb0":"#f4f0e6");let a=-Math.sin(e.a),o=Math.cos(e.a),l=o<0?1:-1;t.beginPath(),t.moveTo(e.px-a*l*4.6+Math.cos(e.a)*2,e.py-o*l*4.6+Math.sin(e.a)*2),t.lineTo(i-a*l*4.6-Math.cos(e.a)*2,r-o*l*4.6-Math.sin(e.a)*2),t.lineWidth=2.4,t.strokeStyle=n?"rgba(190, 140, 50, 0.45)":"rgba(120, 110, 90, 0.42)",t.stroke(),t.beginPath(),t.moveTo(e.px+a*l*3.2+Math.cos(e.a)*4,e.py+o*l*3.2+Math.sin(e.a)*4),t.lineTo(i+a*l*3.2-Math.cos(e.a)*4,r+o*l*3.2-Math.sin(e.a)*4),t.lineWidth=2.2,t.strokeStyle="rgba(255, 255, 255, 0.85)",t.stroke(),t.beginPath(),t.arc(e.px+1.5,e.py+6,7,0,Math.PI*2),t.fillStyle="rgba(12, 6, 2, 0.3)",t.fill(),t.beginPath(),t.arc(e.px,e.py+3,6.4,0,Math.PI*2),t.fillStyle="#6a4e18",t.fill();let c=t.createRadialGradient(e.px-2,e.py-2.2,.6,e.px,e.py,6.4);c.addColorStop(0,"#fff4c4"),c.addColorStop(.5,"#d8b050"),c.addColorStop(1,"#7a5a1c"),t.beginPath(),t.arc(e.px,e.py,6.2,0,Math.PI*2),t.fillStyle=c,t.fill(),t.lineWidth=.8,t.strokeStyle="#4a3210",t.stroke(),t.restore()}function LS(t,e,n,i){t.save(),t.beginPath(),t.ellipse(e+i*.42,n+i*.62,i*1.25,i*.78,.25,0,Math.PI*2),t.fillStyle="rgba(8, 4, 1, 0.22)",t.fill(),t.beginPath(),t.ellipse(e+i*.28,n+i*.45,i*1.02,i*.66,.25,0,Math.PI*2),t.fillStyle="rgba(8, 4, 1, 0.38)",t.fill();let r=t.createRadialGradient(e-i*.35,n-i*.4,i*.08,e,n,i*1.02);r.addColorStop(0,"#ffffff"),r.addColorStop(.22,"#e6ecf2"),r.addColorStop(.5,"#9aa5b1"),r.addColorStop(.74,"#4a535d"),r.addColorStop(.9,"#2a3038"),r.addColorStop(1,"#6c7682"),t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.fillStyle=r,t.fill(),t.save(),t.beginPath(),t.arc(e,n,i-.3,0,Math.PI*2),t.clip();let s=t.createRadialGradient(e+i*.15,n+i*.95,i*.1,e+i*.15,n+i*.95,i*.85);s.addColorStop(0,"rgba(214, 170, 110, 0.55)"),s.addColorStop(1,"rgba(214, 170, 110, 0)"),t.fillStyle=s,t.fillRect(e-i,n-i,i*2,i*2),t.beginPath(),t.arc(e,n,i*.86,-Math.PI*.42,Math.PI*.08),t.lineWidth=i*.13,t.strokeStyle="rgba(235, 244, 255, 0.55)",t.stroke(),t.restore(),t.beginPath(),t.ellipse(e-i*.36,n-i*.42,i*.34,i*.2,-.7,0,Math.PI*2),t.fillStyle="rgba(255, 255, 255, 0.95)",t.fill(),t.beginPath(),t.ellipse(e-i*.2,n-i*.62,i*.12,i*.07,-.5,0,Math.PI*2),t.fillStyle="#ffffff",t.fill(),t.lineWidth=.7,t.strokeStyle="rgba(20, 24, 30, 0.55)",t.beginPath(),t.arc(e,n,i,0,Math.PI*2),t.stroke(),t.restore()}var ln=!1,DS=new URL("./playfield.jpg?v=27",import.meta.url).href,NS=new URL("./backglass.jpg?v=27",import.meta.url).href,Ts=null;function Mp(t,e,n){let i=e.nightBlend;if(Ua=i,Cs=e.floor,ln&&(t.save(),t.setTransform(1,0,0,1,0,0),t.clearRect(0,0,t.canvas.width,t.canvas.height),t.restore()),t.save(),e.shakeT>0&&!ln&&t.translate(e.shakeX,e.shakeY),!ln){let s=i>.5,a=fu(e.floor,s);if(a){if(t.drawImage(a,0,0,Ie,Be),!s&&i>.01){let l=fu(e.floor,!0);l&&(t.save(),t.globalAlpha=i,t.drawImage(l,0,0,Ie,Be),t.restore())}else if(s&&i<.99){let l=fu(e.floor,!1);l&&(t.save(),t.globalAlpha=1-i,t.drawImage(l,0,0,Ie,Be),t.restore())}}else t.fillStyle="#6a3d1e",t.fillRect(0,0,Ie,Be);let o=t.createRadialGradient(Ie/2,40,10,Ie/2,40,260);if(o.addColorStop(0,i>.01?"rgba(190, 225, 255, "+(.28+.12*i).toFixed(2)+")":"rgba(255, 214, 120, 0.28)"),o.addColorStop(1,"rgba(180, 220, 255, 0)"),t.fillStyle=o,t.fillRect(0,0,Ie,Be),i>.01){t.save(),t.globalAlpha=i*.9;let l=t.createRadialGradient(40,60,4,40,60,40);l.addColorStop(0,"rgba(235, 248, 255, 0.9)"),l.addColorStop(.35,"rgba(200, 230, 255, 0.45)"),l.addColorStop(1,"rgba(160, 210, 255, 0)"),t.fillStyle=l,t.beginPath(),t.arc(40,60,40,0,Math.PI*2),t.fill(),t.fillStyle="#eaf6ff",t.beginPath(),t.arc(40,60,12,0,Math.PI*2),t.fill(),t.restore()}if(t.lineWidth=8,t.strokeStyle=Oa("#5a3416","#1a1d3d",i),t.strokeRect(8,8,Ie-16,Be-16),i>.01){let l=.55+.25*Math.sin(n*11)+.12*Math.sin(n*23+1.3)+.08*Math.sin(n*37);t.save(),t.lineWidth=5,t.strokeStyle="rgba(255, 196, 110, "+(i*l*.8).toFixed(3)+")",t.strokeRect(8,8,Ie-16,Be-16),t.lineWidth=2,t.strokeStyle="rgba(170, 225, 255, "+(i*(.75-l*.3)).toFixed(3)+")",t.strokeRect(13,13,Ie-26,Be-26),t.restore()}{let l=t.createRadialGradient(Ie*.28,Be*.12,20,Ie*.35,Be*.3,Be*.95);l.addColorStop(0,"rgba(255, 240, 200, 0.10)"),l.addColorStop(.55,"rgba(255, 230, 180, 0.02)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.fillRect(0,0,Ie,Be);let c=t.createRadialGradient(Ie/2,Be*.48,Be*.3,Ie/2,Be*.5,Be*.72);c.addColorStop(0,"rgba(0, 0, 0, 0)"),c.addColorStop(.8,"rgba(10, 5, 2, 0.16)"),c.addColorStop(1,"rgba(6, 3, 1, 0.42)"),t.fillStyle=c,t.fillRect(0,0,Ie,Be),t.save(),t.lineWidth=5,t.strokeStyle="rgba(8, 4, 1, 0.38)",t.strokeRect(14.5,14.5,Ie-29,Be-29),t.lineWidth=1.2,t.strokeStyle="rgba(255, 226, 170, 0.22)",t.beginPath(),t.moveTo(12,Be-12),t.lineTo(12,12),t.lineTo(Ie-12,12),t.stroke(),t.restore()}}if(!ln){t.save(),t.lineCap="round";let s=[[16,16,16,520],[16,520,84,666],[rn,vc,rn,520],[rn,520,242,666],[344,60,344,740],[16,16,262,16]],a=(o,l)=>{t.beginPath();for(let[c,h,u,d]of s)t.moveTo(c+o,h+l),t.lineTo(u+o,d+l);t.moveTo(262+o,34+l),t.arc(262+o,118+l,84,-Math.PI*.5,-Math.PI*.02)};a(3,4.5),t.lineWidth=5,t.strokeStyle="rgba(10, 5, 1, 0.32)",t.stroke();for(let o=4;o>=1.5;o-=1.25)a(o*.2,o),t.lineWidth=4.2,t.strokeStyle="#3a220c",t.stroke();a(0,1.2),t.lineWidth=4.2,t.strokeStyle="#5a3614",t.stroke(),a(0,0),t.lineWidth=3.4,t.strokeStyle="#9a6a2c",t.stroke(),a(-.6,-.8),t.lineWidth=1.1,t.strokeStyle="rgba(255, 232, 170, 0.75)",t.stroke(),t.restore(),t.lineWidth=3,t.strokeStyle="#7a4d22",t.globalAlpha=0,t.beginPath(),t.moveTo(16,16),t.lineTo(16,520),t.lineTo(84,666),t.stroke(),t.beginPath(),t.moveTo(rn,vc),t.lineTo(rn,520),t.lineTo(242,666),t.stroke(),t.beginPath(),t.moveTo(344,60),t.lineTo(344,740),t.stroke(),t.beginPath(),t.arc(262,118,84,-Math.PI*.5,-Math.PI*.02),t.stroke(),t.beginPath(),t.moveTo(16,16),t.lineTo(262,16),t.stroke(),t.globalAlpha=1}if(t.save(),t.translate(Wn,420),t.rotate(-Math.PI/2),t.fillStyle="rgba(80, 48, 12, 0.55)",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText("SHOOTER LANE",0,3),t.restore(),ln||It.forEach((s,a)=>{let o=e.angles[a];if(a===e.jamGear){o+=Math.sin(n*38)*.035+Math.sin(n*61)*.015,t.save(),t.translate(Math.sin(n*47)*.8,Math.cos(n*53)*.6),bp(t,s,o,a,a===0),t.restore();return}bp(t,s,o,a,a===0)}),FS(t,e,n),US(t,e,n),kS(t,e,n),rr.forEach((s,a)=>{let o=Ec(e,s),l=e.balls.some(c=>c.stuck===a);if(t.beginPath(),t.arc(o.x,o.y,7,0,Math.PI*2),t.fillStyle=e.settings.magnets?"#2b2f36":"#6b5436",t.fill(),t.lineWidth=1.5,t.strokeStyle=e.settings.magnets?"#9fb3c8":"#8a6a3c",t.stroke(),e.settings.magnets){let c=.5+.5*Math.sin(n*4+a);t.beginPath(),t.arc(o.x,o.y,10+c*2,0,Math.PI*2),t.strokeStyle=l?"rgba(120, 220, 255, 0.95)":"rgba(90, 180, 255, "+(.25+c*.3).toFixed(2)+")",t.lineWidth=l?3:1.5,t.stroke(),t.fillStyle="#d0d6dc",t.beginPath(),t.arc(o.x-2,o.y-2,1.8,0,Math.PI*2),t.fill()}}),It.forEach((s,a)=>{let o=e.omegas[a];if(Math.abs(o)<.001)return;let l=o>0?1:-1,c=Math.max(9,s.r*.55),h=-Math.PI*.85,u=Math.PI*1.25,d=h+l*u;t.beginPath(),t.arc(s.x,s.y,c,h,d,l<0),t.strokeStyle="rgba(40, 90, 150, 0.85)",t.lineWidth=Math.max(2,s.r*.07),t.stroke();let f=-Math.sin(d)*l,p=Math.cos(d)*l,_=s.x+Math.cos(d)*c,g=s.y+Math.sin(d)*c,m=Math.max(5,s.r*.2),x=Math.cos(d),E=Math.sin(d);t.beginPath(),t.moveTo(_+f*m,g+p*m),t.lineTo(_-f*m*.4+x*m*.7,g-p*m*.4+E*m*.7),t.lineTo(_-f*m*.4-x*m*.7,g-p*m*.4-E*m*.7),t.closePath(),t.fillStyle="rgba(30, 80, 140, 0.95)",t.fill()}),t.fillStyle="rgba(60, 36, 10, 0.7)",t.font="bold 9px sans-serif",t.textAlign="center",t.fillText("JGY-370",It[0].x,It[0].y+22),!ln)for(let s of e.slings){t.save(),t.lineCap="round";let a=(h,u,d,f)=>{t.beginPath(),t.moveTo(s.ax+h,s.ay+u),t.lineTo(s.bx+h,s.by+u),t.lineWidth=d,t.strokeStyle=f,t.stroke()},o=(s.ax+s.bx)/2<Ie/2,l=o?-16:16;t.beginPath(),t.moveTo(s.ax+l+3,s.ay+5),t.lineTo(s.bx+l+3,s.by+5),t.lineTo(s.bx+3,s.by+5),t.lineTo(s.ax+3,s.ay+5),t.closePath(),t.fillStyle="rgba(10, 5, 1, 0.28)",t.fill(),t.beginPath(),t.moveTo(s.ax+l,s.ay+4),t.lineTo(s.bx+l,s.by+4),t.lineTo(s.bx,s.by+4),t.lineTo(s.ax,s.ay+4),t.closePath(),t.fillStyle="#4a140e",t.fill(),t.beginPath(),t.moveTo(s.ax+l,s.ay),t.lineTo(s.bx+l,s.by),t.lineTo(s.bx,s.by),t.lineTo(s.ax,s.ay),t.closePath();let c=t.createLinearGradient(s.ax+l,0,s.ax,0);o?(c.addColorStop(0,"#8e2a20"),c.addColorStop(1,"#c4463a")):(c.addColorStop(0,"#c4463a"),c.addColorStop(1,"#8e2a20")),t.fillStyle=s.flash>0?"#f2c27a":c,t.fill(),t.lineWidth=1,t.strokeStyle="rgba(255, 220, 160, 0.35)",t.stroke(),a(3,6,11,"rgba(10, 5, 1, 0.30)"),a(.6,4,10.5,"#4a100c"),a(.3,2.2,10.5,"#6a1a14"),a(0,0,10,s.flash>0?"#fff3c4":"#b8322a"),a(-.5,-1.2,2.6,"#f4d27a"),a(-1,-2.2,1,"rgba(255, 250, 220, 0.8)"),t.restore()}if(ln||e.bumpers.forEach((s,a)=>{let o=s.flash>0;t.beginPath(),t.ellipse(s.x+4,s.y+8,s.r+8,s.r+5,0,0,Math.PI*2),t.fillStyle="rgba(10, 5, 1, 0.20)",t.fill(),t.beginPath(),t.ellipse(s.x+2.5,s.y+6,s.r+5,s.r+3,0,0,Math.PI*2),t.fillStyle="rgba(10, 5, 1, 0.28)",t.fill();let l=6,c=t.createLinearGradient(s.x-s.r,0,s.x+s.r,0);c.addColorStop(0,"#6e6658"),c.addColorStop(.35,"#d8d0be"),c.addColorStop(.7,"#8a8274"),c.addColorStop(1,"#3e3830"),t.fillStyle=c,t.beginPath(),t.moveTo(s.x-s.r-2,s.y),t.lineTo(s.x-s.r-2,s.y+l),t.arc(s.x,s.y+l,s.r+2,Math.PI,0,!0),t.lineTo(s.x+s.r+2,s.y),t.arc(s.x,s.y,s.r+2,0,Math.PI,!1),t.closePath(),t.fill(),t.fillStyle=o?"rgba(255, 236, 150, 0.95)":Cs===3&&Ua<.5?"rgba(60, 230, 180, 0.55)":"rgba(230, 70, 50, 0.55)",t.fillRect(s.x-s.r-1,s.y+l-2.6,(s.r+1)*2,1.6),t.beginPath(),t.arc(s.x,s.y+3,s.r+3,0,Math.PI*2),t.fillStyle="rgba(40, 20, 6, 0.25)",t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r+2,0,Math.PI*2);let h=t.createLinearGradient(s.x-s.r,s.y-s.r,s.x+s.r,s.y+s.r);if(h.addColorStop(0,"#fffaf0"),h.addColorStop(.6,"#e8dcc0"),h.addColorStop(1,"#9a8c70"),t.fillStyle=h,t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r-2,0,Math.PI*2),t.fillStyle=o?"#fff4bf":Cs===3&&Ua<.5?"#1fbf8f":"#c8322c",Cs===3&&Ua<.5){let u=t.createRadialGradient(s.x,s.y,2,s.x,s.y,s.r+12);u.addColorStop(0,"rgba(140, 255, 215, "+(o?.75:.38).toFixed(2)+")"),u.addColorStop(1,"rgba(80, 255, 190, 0)"),t.fillStyle=u,t.beginPath(),t.arc(s.x,s.y,s.r+12,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r-2,0,Math.PI*2),t.fillStyle=o?"#eafff6":"#1fbf8f",t.fill()}t.fill(),t.beginPath(),t.arc(s.x,s.y,a===1?s.r-5:s.r-8,0,Math.PI*2),t.fillStyle=o?"#ffffff":"#f4f0e6",t.fill();{let u=t.createRadialGradient(s.x-s.r*.35,s.y-s.r*.4,.5,s.x-s.r*.3,s.y-s.r*.35,s.r*.55);u.addColorStop(0,"rgba(255, 255, 255, 0.55)"),u.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=u,t.beginPath(),t.arc(s.x,s.y,s.r-2,0,Math.PI*2),t.fill()}if(o){let u=t.createRadialGradient(s.x,s.y,s.r*.6,s.x,s.y,s.r+22);u.addColorStop(0,"rgba(255, 244, 190, 0.55)"),u.addColorStop(.5,"rgba(255, 220, 120, 0.22)"),u.addColorStop(1,"rgba(255, 210, 100, 0)"),t.fillStyle=u,t.beginPath(),t.arc(s.x,s.y,s.r+22,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(s.x,s.y,s.r+8,0,Math.PI*2),t.strokeStyle="rgba(255, 230, 140, 0.8)",t.lineWidth=3,t.stroke()}(a===0||a===2)&&(e.sideHits>0&&(t.beginPath(),t.arc(s.x,s.y,s.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(e.sideHits/Sc)),t.strokeStyle="#ffe066",t.lineWidth=3,t.stroke()),e.spinPause>0?(t.beginPath(),t.arc(s.x,s.y,s.r+6,0,Math.PI*2),t.strokeStyle="rgba(255, 168, 70, 0.92)",t.lineWidth=2.5,t.stroke()):(a===0&&e.spin===-1||a===2&&e.spin===1)&&(t.beginPath(),t.arc(s.x,s.y,s.r+6,0,Math.PI*2),t.strokeStyle="rgba(120, 220, 255, 0.85)",t.lineWidth=2,t.stroke()),t.fillStyle=o?"#3a2208":"#2a1606",t.font="bold 11px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e.sideHits+"/"+Sc,s.x,s.y+.5),t.textBaseline="alphabetic"),a===1&&(t.beginPath(),t.arc(s.x,s.y,s.r+5,-Math.PI/2,-Math.PI/2+Math.PI*2*(e.centerHits/10)),t.strokeStyle=e.releases%2===1?"#78f0ff":"#ffe066",t.lineWidth=3,t.stroke(),e.releases%2===1&&(t.beginPath(),t.arc(s.x,s.y,s.r+9,0,Math.PI*2),t.strokeStyle="rgba(120, 240, 255, "+(.35+.3*Math.sin(n*6)).toFixed(3)+")",t.lineWidth=1.5,t.stroke(),t.font="bold 9px sans-serif",t.textAlign="center",t.fillStyle="#bff8ff",t.fillText("\u{1F47B} 2/2",s.x,s.y+s.r+21)),t.fillStyle=o?"#3a2208":"#2a1606",t.font="bold 17px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(e.centerHits+"/10",s.x,s.y+.5),t.textBaseline="alphabetic")}),t.textAlign="center",t.font="bold 11px sans-serif",t.fillStyle="rgba(40, 22, 8, 0.8)",t.fillRect(20,470,92,20),t.fillStyle=e.spinPause>0?"#ffb35c":"#ffe9b0",t.fillText(e.spinPause>0?"GEARS: STOPPED":e.spin===1?"GEARS: RIGHT \u21BB":"GEARS: LEFT \u21BA",66,484),!ln)eS(t,e,n);else{let s=sr,a=44,o=681;t.save(),t.fillStyle=e.nightBlend>.5?"rgba(10, 12, 34, 0.88)":"rgba(36, 20, 6, 0.86)",t.strokeStyle="#e2bf62",t.lineWidth=1.6,t.beginPath(),typeof t.roundRect=="function"?t.roundRect(a-27,o-14,54,29,5):t.rect(a-27,o-14,54,29),t.fill(),t.stroke(),t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.font="bold 16px sans-serif",t.lineWidth=3,t.strokeStyle="rgba(0, 0, 0, 0.85)",t.strokeText("1000",a,o-5),t.fillStyle="#ffe27a",t.fillText("1000",a,o-5),t.font="bold 9px sans-serif",t.lineWidth=2.4,t.strokeText("POINTS",a,o+8),t.fillStyle="#fff6dc",t.fillText("POINTS",a,o+8),t.restore()}jb(t,e),ln||Sp(t,e.left,e.keys.left||e.ptr.left),ln||Sp(t,e.right,e.keys.right||e.ptr.right),t.fillStyle="rgba(30, 16, 6, 0.55)",t.fillRect(150,742,26,8),ln||(t.fillStyle="#8a8f96",t.fillRect(Wn-6,722+e.plunger*8,12,22),t.fillStyle="#c8322c",t.fillRect(Wn-8,740+e.plunger*8,16,8));for(let s of e.balls){if(ln)break;s.cannon||(LS(t,s.x,s.y,Ct),s.carried?(t.beginPath(),t.arc(s.x,s.y,Ct+4,0,Math.PI*2),t.strokeStyle="rgba(190, 250, 255, 0.85)",t.lineWidth=2,t.stroke()):s.stuck>=0&&(t.beginPath(),t.arc(s.x,s.y,Ct+3,0,Math.PI*2),t.strokeStyle="rgba(120, 220, 255, 0.9)",t.lineWidth=2,t.stroke()))}ln||Ub(t,e),vb(t,e,n),e.balls.some(s=>s.lane)&&(t.fillStyle="rgba(40, 22, 8, 0.7)",t.fillRect(rn-36,606,32,16),t.fillStyle="#ffe9b0",t.font="bold 10px sans-serif",t.textAlign="center",t.fillText(String(e.reserve+1),rn-20,618));for(let s of e.sparks)t.globalAlpha=Math.max(0,s.life/s.max),t.fillStyle=s.c,t.beginPath(),t.arc(s.x,s.y,2.2,0,Math.PI*2),t.fill();t.globalAlpha=1,yb(t);for(let s of e.lights){let a=.55+.45*Math.sin(n*3+s.p);t.beginPath(),t.arc(s.x,s.y,7,0,Math.PI*2),t.fillStyle=s.c,t.globalAlpha=.18*a,t.fill(),t.globalAlpha=1,t.beginPath(),t.arc(s.x,s.y,3.2,0,Math.PI*2),t.fillStyle=s.c,t.globalAlpha=.6+.4*a,t.fill(),t.globalAlpha=1}e.midnightT>0||i>.05?Tp(t,e,i):e.floor===2&&Tp(t,e,1,!0),xb(t,e,n),BS(t,e,n),OS(t,e,n),HS(t,e,n),zS(t,e,n),GS(t,e),t.textAlign="center";for(let s of e.pops)t.globalAlpha=Math.max(0,Math.min(1,s.life/.5)),t.font="bold 11px sans-serif",t.lineWidth=3,t.strokeStyle="rgba(40, 22, 8, 0.85)",t.strokeText(s.text,Math.max(70,Math.min(Ie-70,s.x)),s.y),t.fillStyle="#bff0ff",t.fillText(s.text,Math.max(70,Math.min(Ie-70,s.x)),s.y);t.globalAlpha=1,fS(t,e),tS(t,e),t.textAlign="center";let r=Cu(e);e.phase==="ready"?(t.fillStyle="rgba(40, 22, 8, 0.78)",t.fillRect(52,486,222,40),t.fillStyle="#ffe9b0",t.font="bold 15px sans-serif",t.fillText("Tap Start Game to begin",163,511)):e.phase==="over"&&(t.fillStyle="rgba(40, 22, 8, 0.84)",t.fillRect(60,470,206,70),t.fillStyle="#ffe9b0",t.font="bold 22px sans-serif",t.fillText("TIME'S UP",163,496),t.font="bold 13px sans-serif",t.fillText("Score "+e.score.toLocaleString()+"  \xB7  Best "+e.best.toLocaleString(),163,516),t.fillText("Play Again or New Game to replay",163,532)),t.restore(),oS(t)}function pm(t,e,n,i,r){t.save(),t.translate(e,n),t.rotate(i),t.scale(r,r),t.lineCap="round",t.lineWidth=3.2,t.strokeStyle="#2e2418",t.beginPath(),t.moveTo(0,5),t.lineTo(0,-4),t.stroke(),t.lineWidth=2.2,t.strokeStyle="#c8ccd2",t.beginPath(),t.moveTo(0,5),t.lineTo(0,-4),t.stroke(),t.lineWidth=2.2,t.strokeStyle="#dfe3e8",t.beginPath(),t.arc(0,-6,3.2,Math.PI*.75,Math.PI*.25),t.stroke(),t.beginPath(),t.arc(0,6.5,2.4,0,Math.PI*2),t.stroke(),t.restore()}function mm(t,e,n,i,r,s,a){t.save(),t.globalAlpha=s,t.translate(e,n+(a?Math.abs(Math.sin(i*9))*-3:0)),t.rotate(r+(a?Math.sin(i*9)*.08:0));let o=t.createRadialGradient(-3,-4,1,0,0,13);o.addColorStop(0,"#f6dc96"),o.addColorStop(.6,"#c9973f"),o.addColorStop(1,"#7a5418"),t.fillStyle="#b8862f",t.beginPath(),t.moveTo(-7,-7),t.lineTo(-14,-15),t.lineTo(-3,-10),t.closePath(),t.fill(),t.beginPath(),t.moveTo(7,-7),t.lineTo(14,-15),t.lineTo(3,-10),t.closePath(),t.fill(),t.beginPath(),t.ellipse(0,0,10,11,0,0,Math.PI*2),t.fillStyle=o,t.fill(),t.lineWidth=1.2,t.strokeStyle="#5a3c10",t.stroke(),t.fillStyle="#7a5418",t.beginPath(),t.ellipse(-5,11,4,2,0,0,Math.PI*2),t.fill(),t.beginPath(),t.ellipse(5,11,4,2,0,0,Math.PI*2),t.fill();for(let l of[-4,4])t.beginPath(),t.ellipse(l,-3,2.8,3.2,0,0,Math.PI*2),t.fillStyle="#fff7d6",t.fill(),t.beginPath(),t.arc(l+.8,-2.4,1.5,0,Math.PI*2),t.fillStyle="#c8201a",t.fill();t.beginPath(),t.arc(0,2,4.5,.1*Math.PI,.9*Math.PI),t.lineWidth=1.3,t.strokeStyle="#3a2408",t.stroke(),t.restore(),t.globalAlpha=1}function FS(t,e,n){if(e.jamGear<0)return;let i=It[e.jamGear],r=.5+.5*Math.sin(n*10),s=e.jamT<3?.5+.5*Math.sin(n*22):1;t.save();let a=t.createRadialGradient(i.x,i.y,i.r*.6,i.x,i.y,i.r+22);a.addColorStop(0,"rgba(255, 60, 20, 0)"),a.addColorStop(.7,"rgba(255, 70, 25, "+(.28+.22*r).toFixed(3)+")"),a.addColorStop(1,"rgba(255, 40, 10, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i.x,i.y,i.r+22,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(i.x,i.y,i.r+6+r*2,0,Math.PI*2),t.lineWidth=3.5,t.strokeStyle="rgba(255, "+Math.round(60+80*r)+", 30, "+(.75*s+.2).toFixed(3)+")",t.stroke(),t.beginPath(),t.arc(i.x,i.y,i.r+11,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(0,e.jamT/sm)),t.lineWidth=2,t.strokeStyle="rgba(255, 220, 120, 0.9)",t.stroke(),t.restore();let o=qa(e),l=Math.min(1,e.jamAge/.35);mm(t,o.x,o.y-(1-l)*30,n,0,l,!0),pm(t,o.x+11,o.y+4,.7+Math.sin(n*12)*.25,1),t.save(),t.font="bold 11px sans-serif",t.textAlign="center",t.textBaseline="middle";let c=Math.max(40,Math.min(rn-40,i.x)),h=Math.min(Be-30,i.y+i.r+18);t.lineWidth=3,t.strokeStyle="rgba(50, 10, 0, 0.85)",t.strokeText("JAMMED!",c,h),t.fillStyle=r>.5?"#ff4a2a":"#ffd166",t.fillText("JAMMED!",c,h),t.restore()}function US(t,e,n){let i=It[0];if(e.trapT>0){let r=Math.min(1,e.trapAge/.4),s=.5+.5*Math.sin(n*7);t.save();let a=t.createRadialGradient(i.x,i.y,2,i.x,i.y,vi+16);a.addColorStop(0,"rgba(120, 240, 255, "+(.55*r).toFixed(3)+")"),a.addColorStop(.5,"rgba(255, 220, 120, "+(.3*r).toFixed(3)+")"),a.addColorStop(1,"rgba(120, 240, 255, 0)"),t.fillStyle=a,t.beginPath(),t.arc(i.x,i.y,vi+16,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(i.x,i.y,vi*r,0,Math.PI*2),t.fillStyle="#120c06",t.fill(),t.lineWidth=2.5,t.strokeStyle="rgba(255, 214, 120, 0.95)",t.stroke(),t.translate(i.x,i.y),t.rotate(n*2.4);for(let o=0;o<6;o++){let l=o/6*Math.PI*2;t.beginPath(),t.arc(0,0,vi+4,l,l+.62),t.lineWidth=3,t.strokeStyle=o%2?"#e8c36a":"#9fdff0",t.stroke(),t.beginPath(),t.moveTo(Math.cos(l)*(vi+1),Math.sin(l)*(vi+1)),t.lineTo(Math.cos(l+.5)*(vi*.45*r+2),Math.sin(l+.5)*(vi*.45*r+2)),t.lineWidth=1.2,t.strokeStyle="rgba(232, 195, 106, 0.8)",t.stroke()}t.restore(),t.save(),t.font="bold 8px sans-serif",t.textAlign="center",t.fillStyle="rgba(200, 250, 255, "+(.7+.3*s).toFixed(2)+")",t.fillText("OPEN",i.x,i.y+3),t.restore()}else e.cannonBall||(t.save(),t.beginPath(),t.arc(i.x,i.y,vi-4,0,Math.PI*2),t.lineWidth=1.2,t.strokeStyle="rgba(90, 58, 18, 0.55)",t.stroke(),t.restore())}function OS(t,e,n){let i=!!e.cannonBall;if(!i&&e.muzzleT<=0)return;let r=i?Math.min(1,e.cannonAge/am):0;t.save(),t.translate(Su,Mu),t.fillStyle="#5a3c18",t.beginPath(),t.arc(0,-4,9,0,Math.PI*2),t.fill(),t.strokeStyle="#e0b85a",t.lineWidth=1.5,t.stroke(),t.rotate(i?Math.sin(n*30)*.04*r:0);let s=t.createLinearGradient(-9,0,9,0);if(s.addColorStop(0,"#7a5418"),s.addColorStop(.4,"#f0d38a"),s.addColorStop(1,"#8a5e1c"),t.fillStyle=s,t.beginPath(),t.moveTo(-7,-6),t.lineTo(7,-6),t.lineTo(9,22),t.lineTo(-9,22),t.closePath(),t.fill(),t.lineWidth=1.2,t.strokeStyle="#4a3010",t.stroke(),t.fillStyle="#3a2408",t.fillRect(-10,19,20,4),t.fillStyle="#c9a24a",t.fillRect(-8,2,16,2.5),t.fillRect(-8.6,11,17.2,2.5),i)t.beginPath(),t.arc(0,21,5+5*r,0,Math.PI*2),t.fillStyle="rgba(120, 240, 255, "+(.35+.5*r).toFixed(2)+")",t.fill(),t.beginPath(),t.arc(0,21,4.5,0,Math.PI*2),t.fillStyle="#d5dbe1",t.fill();else{let a=e.muzzleT/.35;t.beginPath(),t.moveTo(-8,23),t.lineTo(0,23+26*a),t.lineTo(8,23),t.closePath(),t.fillStyle="rgba(255, 220, 120, "+(.85*a).toFixed(2)+")",t.fill()}t.restore()}function kS(t,e,n){let i=hm(e),r=e.midnightT>0,s=Math.max(0,e.skillFlash/lm),a=.5+.5*Math.sin(n*3),o=om*(1+.18*s);t.save(),t.translate(i.x,i.y);let l=t.createRadialGradient(0,0,o*.4,0,0,o+12);l.addColorStop(0,"rgba(255, 220, 110, "+(.18+.12*a+.6*s).toFixed(2)+")"),l.addColorStop(1,"rgba(255, 200, 60, 0)"),t.fillStyle=l,t.beginPath(),t.arc(0,0,o+12,0,Math.PI*2),t.fill(),t.beginPath(),t.arc(0,0,o+2,0,Math.PI*2),t.fillStyle=r?"#e8c26a":"#b8862f",t.fill(),t.lineWidth=1.5,t.strokeStyle=r?"#fff0b8":"#5a3a12",t.stroke();let c=(h,u)=>{t.beginPath(),t.arc(0,0,h,0,Math.PI*2),t.fillStyle=u,t.fill()};c(o,r?"#fff4d6":"#fbf1d8"),c(o*.74,r?"#ff4d4d":"#c62828"),c(o*.48,r?"#fff4d6":"#fbf1d8"),c(o*.24,r?"#ff4d4d":"#c62828"),t.lineWidth=1,t.strokeStyle=r?"rgba(40, 10, 10, 0.7)":"rgba(70, 30, 10, 0.55)";for(let h of[o,o*.74,o*.48,o*.24])t.beginPath(),t.arc(0,0,h,0,Math.PI*2),t.stroke();c(o*.08,"#ffd766"),s>0&&(t.globalAlpha=s,t.beginPath(),t.arc(0,0,o+4+(1-s)*16,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="#fffbe0",t.stroke(),t.globalAlpha=s*.55,c(o,"#ffffff")),t.restore(),t.globalAlpha=1}function BS(t,e,n){for(let i of e.flyers){let r=Math.max(0,Math.min(1,i.life/(i.max*.5)));i.kind==="wrench"?(t.save(),t.globalAlpha=r,pm(t,i.x,i.y,i.rot,1.6),t.restore()):mm(t,i.x,i.y,n,i.rot,r,!1)}t.globalAlpha=1}function GS(t,e){let n=za(e);if(n<2||e.comboT<=0)return;let i=70,r=118,s=446;t.save(),t.fillStyle="rgba(40, 22, 8, 0.82)",t.fillRect(r,s,i,18),t.lineWidth=1.2,t.strokeStyle=n>=5?"#ff8a3d":n>=4?"#ffd166":"#ffe9b0",t.strokeRect(r,s,i,18),t.font="bold 10px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillStyle=n>=5?"#ffb347":"#ffe9b0",t.fillText(n+"X COMBO",r+i/2,s+7),t.fillStyle="rgba(255, 255, 255, 0.18)",t.fillRect(r+5,s+13,i-10,3),t.fillStyle="#ffd166",t.fillRect(r+5,s+13,(i-10)*Math.max(0,Math.min(1,e.comboT/rm)),3),t.restore(),t.textBaseline="alphabetic"}function Tp(t,e,n,i=!1){let r=Iu(e),s=e.midnightT>0||i?r.x:ws,a=e.midnightT>0||i?r.y:As+Rs;t.save(),t.globalAlpha=Math.max(0,Math.min(1,n*1.2)),t.beginPath(),t.arc(ws,As,Rs,Math.PI/2-Ga,Math.PI/2+Ga),t.strokeStyle="rgba(170, 225, 255, 0.18)",t.lineWidth=1.5,t.stroke(),t.beginPath(),t.moveTo(ws,As),t.lineTo(s,a),t.lineWidth=5,t.strokeStyle="#3a2a12",t.stroke(),t.lineWidth=2.6,t.strokeStyle="#d8b25a",t.stroke(),t.beginPath(),t.moveTo(ws,As),t.lineTo(s,a),t.lineWidth=.9,t.strokeStyle="rgba(200, 240, 255, 0.8)",t.stroke(),t.beginPath(),t.arc(ws,As,6,0,Math.PI*2),t.fillStyle="#c9a24a",t.fill(),t.lineWidth=1.5,t.strokeStyle="#bfe9ff",t.stroke();let o=t.createRadialGradient(s,a,4,s,a,Fi*2.4);o.addColorStop(0,"rgba(170, 230, 255, 0.55)"),o.addColorStop(1,"rgba(170, 230, 255, 0)"),t.fillStyle=o,t.beginPath(),t.arc(s,a,Fi*2.4,0,Math.PI*2),t.fill();let l=t.createRadialGradient(s-4,a-5,2,s,a,Fi);l.addColorStop(0,"#fff1c2"),l.addColorStop(.5,"#d2a650"),l.addColorStop(1,"#7a571e"),t.beginPath(),t.arc(s,a,Fi,0,Math.PI*2),t.fillStyle=l,t.fill(),t.lineWidth=2.2,t.strokeStyle="#a8e6ff",t.stroke(),t.beginPath(),t.arc(s,a,Fi*.42,0,Math.PI*2),t.fillStyle="#8fe0ff",t.fill(),t.lineWidth=1,t.strokeStyle="#3a2a12",t.stroke(),t.restore()}function HS(t,e,n){if(e.midnightT<=0)return;let i="MIDNIGHT "+Math.ceil(e.midnightT)+"s";t.save(),t.font="bold 12px sans-serif",t.textAlign="center",t.textBaseline="middle";let r=104,s=163-r/2,a=36;if(t.beginPath(),t.moveTo(s+10,a),t.lineTo(s+r-10,a),t.arc(s+r-10,a+10,10,-Math.PI/2,Math.PI/2),t.lineTo(s+10,a+20),t.arc(s+10,a+10,10,Math.PI/2,-Math.PI/2),t.closePath(),t.fillStyle="rgba(10, 12, 36, 0.82)",t.fill(),t.lineWidth=1.5,t.strokeStyle="rgba(160, 225, 255, 0.9)",t.stroke(),t.fillStyle="#d8f3ff",t.fillText(i,163,a+10.5),t.font="bold 10px sans-serif",t.fillStyle="#ffe08a",t.fillText("2X SCORE",163,a+31),e.midnightAge<2.4){let o=e.midnightAge<.3?e.midnightAge/.3:1;t.globalAlpha=e.midnightAge>1.9?Math.max(0,(2.4-e.midnightAge)/.5):1,t.fillStyle="rgba(8, 10, 32, 0.78)",t.fillRect(38,262,250,52),t.lineWidth=2,t.strokeStyle="rgba(170, 225, 255, 0.9)",t.strokeRect(38,262,250,52),t.font="bold "+Math.round(22*(.8+.2*o))+"px sans-serif",t.fillStyle="#e6f7ff",t.fillText("MIDNIGHT MODE!",163,283),t.font="bold 12px sans-serif",t.fillStyle="#ffe08a",t.fillText("+1,500  \xB7  2X SCORE  \xB7  30s",163,303)}t.restore(),t.globalAlpha=1}function zS(t,e,n){if(t.save(),t.textAlign="center",t.textBaseline="middle",e.tiltT>0){let i=Math.sin(n*14)>-.3;t.fillStyle="rgba(120, 0, 0, "+(i?.28:.12).toFixed(2)+")",t.fillRect(0,0,Ie,Be),t.fillStyle=i?"rgba(200, 20, 20, 0.92)":"rgba(120, 10, 10, 0.85)",t.fillRect(70,380,186,64),t.lineWidth=3,t.strokeStyle="#ffd0d0",t.strokeRect(70,380,186,64),t.font="bold 40px sans-serif",t.fillStyle="#ffffff",t.fillText("TILT",163,408),t.font="bold 11px sans-serif",t.fillText("flippers locked \xB7 "+Math.ceil(e.tiltT)+"s",163,434)}else if(e.dangerT>0||e.dangerShown&&e.tiltHeat>=1.5){let i=Math.sin(n*18)>0;t.font="bold 26px sans-serif",t.lineWidth=4,t.strokeStyle="rgba(40, 10, 0, 0.85)",t.strokeText("DANGER!",163,404),t.fillStyle=i?"#ff4a2a":"#ffd166",t.fillText("DANGER!",163,404)}if(e.tiltT<=0&&e.tiltHeat>.15){t.fillStyle="rgba(40, 22, 8, 0.8)",t.fillRect(214,474,92,14);for(let s=0;s<3;s++){let a=Math.max(0,Math.min(1,e.tiltHeat-s));t.fillStyle="rgba(255, 255, 255, 0.15)",t.fillRect(218+s*29,478,26,6),t.fillStyle=s>=2?"#ff3b30":s===1?"#ff9f0a":"#ffe066",t.fillRect(218+s*29,478,26*a,6)}}t.restore(),t.textBaseline="alphabetic"}function Ep(t,e,n){let i=Math.min(2,window.devicePixelRatio||1);t.width=Math.round(e*i),t.height=Math.round(n*i);let r=t.getContext("2d");return r&&r.setTransform(i,0,0,i,0,0),r}function VS({label:t,value:e,min:n,max:i,step:r,unit:s,onChange:a}){let o=oc();return(0,Q.jsxs)("label",{style:{display:"flex",flexDirection:"column",gap:6,color:o.text.primary,fontSize:14},children:[(0,Q.jsxs)("span",{style:{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"},children:[(0,Q.jsx)("span",{style:{color:o.text.secondary},children:t}),(0,Q.jsxs)("span",{style:{fontVariantNumeric:"tabular-nums"},children:[e,s]})]}),(0,Q.jsx)("input",{type:"range",min:n,max:i,step:r??1,value:e,onChange:l=>a(Number(l.target.value)),style:{width:"100%",accentColor:o.fill.accent,margin:0}})]})}function mu({label:t,onTap:e,primary:n}){let i=oc(),[r,s]=bn(!1),a={flex:n?"1.25 1 0":"1 1 0",minHeight:56,padding:"0 4px",borderRadius:12,border:"1px solid "+(n?i.fill.primary:i.border.default),background:n?i.fill.primary:r?i.fill.pressed:i.fill.secondary,color:n?i.text.onPrimary:i.text.primary,fontSize:n?18:15,fontWeight:700,cursor:"pointer",touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none",WebkitTouchCallout:"none",WebkitTapHighlightColor:"transparent",minWidth:0};return(0,Q.jsx)("button",{type:"button",style:a,onPointerDown:o=>{o.preventDefault(),s(!0),e()},onPointerUp:()=>s(!1),onPointerLeave:()=>s(!1),onPointerCancel:()=>s(!1),onClick:o=>{o.detail===0&&e()},onContextMenu:o=>o.preventDefault(),children:t})}var gm="clockwork_pinball_high_scores_v1",ym="clockwork_pinball_last_initials_v1",Mc=10;function Ac(t){return t.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,3)}function Du(t){return t.slice().sort((e,n)=>n.score-e.score).slice(0,Mc)}function gu(){try{let t=window.localStorage.getItem(gm);if(!t)return[];let e=JSON.parse(t);return Array.isArray(e)?Du(e.filter(n=>n&&typeof n.score=="number"&&isFinite(n.score)&&n.score>0).map(n=>({initials:Ac(String(n.initials||""))||"AAA",score:Math.round(n.score),date:typeof n.date=="string"?n.date:""}))):[]}catch{return[]}}function WS(t){try{window.localStorage.setItem(gm,JSON.stringify(Du(t)))}catch{}}function XS(){try{return Ac(window.localStorage.getItem(ym)||"")}catch{return""}}function qS(t,e){return e<=0?!1:t.length<Mc||e>t[Mc-1].score}var Ls='Georgia, "Times New Roman", serif';function wp({scores:t,highlight:e}){let n=[];for(let i=0;i<Mc;i++){let r=t[i],s=!!r&&!!e&&r===e;n.push((0,Q.jsxs)("div",{className:"cw-hs-row"+(s?" cw-hs-hot":""),style:{display:"grid",gridTemplateColumns:"14px 1fr auto",alignItems:"center",gap:3,padding:"3px 4px",borderRadius:4,borderTop:i===0?"none":"1px solid rgba(201, 160, 90, 0.18)",background:s?"linear-gradient(90deg, #f6d27a, #d9a441)":"transparent",color:s?"#2a1606":r?"#f3e2b8":"#8a6f45",fontWeight:s?800:600,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap",boxShadow:s?"0 0 8px rgba(246, 210, 122, 0.8)":"none"},children:[(0,Q.jsx)("span",{style:{textAlign:"right",color:s?"#2a1606":"#c9a05a",fontSize:"0.9em"},children:i+1}),(0,Q.jsx)("span",{style:{letterSpacing:1,textAlign:"center"},children:r?r.initials:"---"}),(0,Q.jsx)("span",{style:{textAlign:"right"},children:r?r.score.toLocaleString("en-US"):"---"})]},i))}return(0,Q.jsxs)("aside",{className:"cw-highscores","aria-label":"High Scores",style:{flex:"0 0 auto",alignSelf:"flex-start",boxSizing:"border-box",padding:4,borderRadius:10,border:"3px solid #b8863b",outline:"1px solid #5a3a12",background:"linear-gradient(160deg, #3b2010 0%, #241208 55%, #1a0c05 100%)",boxShadow:"inset 0 0 0 1px #e2b96a, inset 0 0 14px rgba(0,0,0,0.7), 0 2px 6px rgba(0,0,0,0.45)",fontFamily:Ls,color:"#f3e2b8"},children:[(0,Q.jsxs)("div",{className:"cw-hs-title",style:{textAlign:"center",fontWeight:800,letterSpacing:1,color:"#f6d27a",textShadow:"0 1px 0 #3a2008, 0 0 6px rgba(246, 210, 122, 0.45)",borderBottom:"2px solid #b8863b",padding:"3px 0 4px",marginBottom:3,lineHeight:1.1},children:["HIGH",(0,Q.jsx)("br",{className:"cw-hs-br"})," SCORES"]}),n]})}function YS({score:t,value:e,onChange:n,onSave:i,onSkip:r}){return(0,Q.jsxs)("div",{className:"cw-hs-entry",style:{display:"flex",flexWrap:"wrap",alignItems:"center",justifyContent:"center",gap:6,padding:"6px 8px",borderRadius:10,border:"2px solid #b8863b",background:"linear-gradient(160deg, #3b2010, #1a0c05)",color:"#f6d27a",fontFamily:Ls,boxShadow:"inset 0 0 0 1px #e2b96a"},children:[(0,Q.jsxs)("div",{style:{fontWeight:800,letterSpacing:.5,fontSize:14,whiteSpace:"nowrap"},children:["NEW HIGH SCORE! ",(0,Q.jsx)("span",{style:{color:"#f3e2b8",fontVariantNumeric:"tabular-nums"},children:t.toLocaleString("en-US")})]}),(0,Q.jsx)("input",{className:"cw-hs-input",type:"text",inputMode:"text",autoCapitalize:"characters",autoCorrect:"off",autoComplete:"off",spellCheck:!1,maxLength:3,placeholder:"AAA","aria-label":"Your initials",value:e,onChange:s=>n(Ac(s.target.value)),onKeyDown:s=>{s.key==="Enter"&&(s.preventDefault(),i())},style:{width:74,fontSize:16,fontWeight:800,letterSpacing:4,textAlign:"center",textTransform:"uppercase",padding:"6px 4px",borderRadius:6,border:"2px solid #c9a05a",background:"#fff8e6",color:"#2a1606",fontFamily:Ls,userSelect:"text",WebkitUserSelect:"text",touchAction:"manipulation",boxSizing:"border-box"}}),(0,Q.jsx)("button",{type:"button",className:"cw-hs-save",onClick:i,style:{minHeight:36,padding:"4px 14px",borderRadius:8,border:"1px solid #f6d27a",background:"linear-gradient(#f6d27a, #c9942f)",color:"#2a1606",fontWeight:800,fontSize:15,cursor:"pointer"},children:"Save"}),(0,Q.jsx)("button",{type:"button",className:"cw-hs-skip",onClick:r,style:{minHeight:36,padding:"4px 8px",borderRadius:8,border:"1px solid #8a6f45",background:"transparent",color:"#c9a05a",fontWeight:600,fontSize:13,cursor:"pointer"},children:"Skip"})]})}var Ap=!1;function Rp(){if(!Ap){Ap=!0;try{let t=globalThis.DeviceMotionEvent;t&&typeof t.requestPermission=="function"&&t.requestPermission().catch(()=>{})}catch{}}}globalThis.__pinSfx=Xe;function ZS({text:t}){return(0,Q.jsx)("span",{className:"cw-nixie","aria-label":"Score "+t,style:{display:"inline-flex",alignItems:"center",gap:1,padding:"0 5px",borderRadius:5,background:"linear-gradient(180deg, #1a0e08 0%, #0b0604 100%)",border:"1px solid #6b4520",boxShadow:"inset 0 0 6px rgba(255, 120, 30, 0.35), 0 0 4px rgba(255, 140, 40, 0.25)",fontFamily:'"Courier New", ui-monospace, monospace',fontWeight:700,lineHeight:1.15},children:t.split("").map((e,n)=>(0,Q.jsxs)("span",{style:{position:"relative",display:"inline-block",minWidth:e===","?3:9,textAlign:"center",color:"#ffb347",textShadow:"0 0 2px #fff1c0, 0 0 6px #ff8a1e, 0 0 12px #ff5a00, 0 0 18px rgba(255, 80, 0, 0.7)"},children:[e!==","?(0,Q.jsx)("span",{"aria-hidden":"true",style:{position:"absolute",inset:0,color:"rgba(255, 120, 40, 0.16)",textShadow:"none"},children:"8"}):null,(0,Q.jsx)("span",{style:{position:"relative"},children:e})]},n))})}function Cp({floor:t,unlocked:e,onPick:n}){let i=[{f:1,n:"1",name:"Workshop"},{f:2,n:"2",name:"Bell Tower"},{f:3,n:"3",name:"Haunted Vault"}],r={display:"block",width:"100%",boxSizing:"border-box",textAlign:"left",cursor:"pointer",borderRadius:6,padding:"4px 5px",marginTop:3,fontFamily:Ls,lineHeight:1.1,touchAction:"manipulation"};return(0,Q.jsxs)("nav",{className:"cw-floors","aria-label":"Clocktower floors",style:{width:"100%",boxSizing:"border-box",marginTop:6,padding:4,borderRadius:10,border:"2px solid #b8863b",background:"linear-gradient(160deg, #3b2010 0%, #241208 55%, #1a0c05 100%)",boxShadow:"inset 0 0 0 1px #e2b96a, 0 2px 6px rgba(0,0,0,0.45)",color:"#f3e2b8"},children:[(0,Q.jsx)("div",{className:"cw-floors-title",style:{textAlign:"center",fontWeight:800,letterSpacing:1,color:"#f6d27a",fontSize:10,fontFamily:Ls,paddingBottom:2},children:"FLOORS"}),i.map(s=>{let a=s.f===t;return(0,Q.jsxs)("button",{type:"button",className:"cw-floor-btn","aria-pressed":a,onClick:()=>n(s.f),style:{...r,border:a?"1px solid #ffe2a0":"1px solid rgba(201, 160, 90, 0.35)",background:a?"linear-gradient(90deg, #f6d27a, #d9a441)":"rgba(0,0,0,0.25)",color:a?"#2a1606":"#f3e2b8",fontWeight:a?800:600},children:[(0,Q.jsxs)("span",{style:{fontSize:10,opacity:.85},children:[s.n," "]}),(0,Q.jsx)("span",{className:"cw-floor-name",style:{fontSize:10},children:s.name})]},s.f)}),(0,Q.jsxs)("a",{className:"cw-floor-btn cw-gauntlet",href:typeof location<"u"&&location.pathname.includes("/clockwork")?"../gauntlet/":"./gauntlet/",style:{...r,textDecoration:"none",border:"1px solid "+(e?"#9ff5d8":"rgba(201, 160, 90, 0.35)"),background:e?"linear-gradient(90deg, #2fbf95, #1d8a6a)":"rgba(0,0,0,0.25)",color:e?"#04140e":"#c9b48a",fontWeight:700},children:[(0,Q.jsx)("span",{style:{fontSize:10},children:e?"\u2605 ":"\u{1F512} "}),(0,Q.jsx)("span",{className:"cw-floor-name",style:{fontSize:10},children:"Gauntlet"}),(0,Q.jsx)("span",{className:"cw-gauntlet-sub",style:{display:"block",fontSize:8.5,opacity:.85},children:e?"Bonus unlocked":"Bonus \xB7 Play"})]})]})}function Pp(t,e,n){let i=Math.max(1,n.width),r=Math.max(1,n.height),s=t-n.left,a=e-n.top,o=680,l=22*Math.PI/180,c=1.06,h=.5*i,u=.72*r,d=.5*i,f=.5*r,p=Math.cos(l),_=Math.sin(l),g=u-f,m=o*(a-f-g)/(c*(o*p+(a-f)*_)),x=c*m*_,E=o/(o-x),S=d+(s-d)/E,A=h+(S-h)/c,M=u+m;return{relX:A/i,relY:M/r}}var JS='"Courier New", Courier, "Lucida Console", monospace',KS='"Courier New", Courier, monospace';function Ip({side:t}){return(0,Q.jsxs)("div",{"aria-hidden":"true",className:"arc-speaker arc-speaker-"+t.toLowerCase(),style:{position:"relative",width:"100%",height:"100%",borderRadius:6,overflow:"hidden",background:"radial-gradient(circle at 50% 45%, #1b1c20 0%, #0c0d10 70%, #050506 100%)",boxShadow:"inset 0 0 0 2px #2c2e34, inset 0 0 0 3px #07080a, inset 0 3px 8px rgba(0,0,0,0.9)",display:"flex",alignItems:"center",justifyContent:"center"},children:[(0,Q.jsx)("div",{style:{width:"82%",aspectRatio:"1 / 1",borderRadius:"50%",background:"radial-gradient(circle, #3a3d44 0 9%, #0a0a0c 10% 16%, transparent 17%), repeating-radial-gradient(circle, rgba(120,126,136,0.55) 0 1.2px, rgba(8,8,10,0.95) 1.6px 4.2px)",boxShadow:"inset 0 0 0 2px #3b3e45, inset 0 0 10px rgba(0,0,0,0.9), 0 0 0 1px #000"}}),(0,Q.jsx)("div",{style:{position:"absolute",inset:0,background:"repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 1px, transparent 1px 3px)"}})]})}function Es({label:t,onTap:e,href:n,active:i,primary:r,aria:s}){let a={flex:"1 1 0",minWidth:0,height:24,display:"inline-flex",alignItems:"center",justifyContent:"center",padding:"0 3px",borderRadius:4,textDecoration:"none",whiteSpace:"nowrap",overflow:"hidden",font:"800 10.5px/1 "+JS,letterSpacing:.3,cursor:"pointer",color:r?"#1d0e02":i?"#ffe2a0":"#d9dde3",background:r?"linear-gradient(180deg, #ffd27a 0%, #f0a83a 55%, #b86e14 100%)":i?"linear-gradient(180deg, #5a4630 0%, #3a2a1a 100%)":"linear-gradient(180deg, #4a4e57 0%, #2b2e35 45%, #1a1c21 100%)",border:"1px solid "+(r?"#8a5410":i?"#c9a05a":"#0a0b0d"),boxShadow:"inset 0 1px 0 rgba(255,255,255,0.22), inset 0 -1px 0 rgba(0,0,0,0.6), 0 1px 2px rgba(0,0,0,0.7)",touchAction:"manipulation",WebkitTapHighlightColor:"transparent"};return n?(0,Q.jsx)("a",{className:"arc-btn",href:n,"aria-label":s??t,style:a,children:t}):(0,Q.jsx)("button",{type:"button",className:"arc-btn","aria-label":s??t,"aria-pressed":i,onClick:e,style:a,children:t})}var mc=t=>({position:"absolute",width:6,height:6,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%, #e8ebee, #8b919a 55%, #2c2f34 100%)",boxShadow:"0 0.5px 1px rgba(0,0,0,0.8)",...t});function $S({children:t,buttons:e,title:n}){return(0,Q.jsxs)("div",{className:"arc-backbox",role:"group","aria-label":n+" backbox",style:{position:"relative",flex:"0 0 auto",width:"94%",margin:"0 auto",height:164,boxSizing:"border-box",borderRadius:"8px 8px 5px 5px",padding:"4px 7px 7px",background:"linear-gradient(180deg, #3a2a1c 0%, #241a12 8%, #15161a 14%, #1d1f25 60%, #111216 100%)",border:"2px solid #3d4048",boxShadow:"inset 0 0 0 2px #0a0a0c, inset 0 0 0 3px #5a4630, inset 0 2px 0 rgba(255,255,255,0.08), 0 10px 22px rgba(0,0,0,0.75), 0 0 26px rgba(255,140,40,0.10)",display:"flex",flexDirection:"column",gap:4,zIndex:3},children:[(0,Q.jsx)("div",{"aria-hidden":"true",className:"cw-backglass",style:{position:"relative",flex:"0 0 46px",borderRadius:4,overflow:"hidden",margin:"1px 6px 0",backgroundImage:'url("'+NS+'")',backgroundSize:"cover",backgroundPosition:"center 30%",border:"1px solid #8a6432",boxShadow:"inset 0 0 12px rgba(160,110,255,0.35), 0 1px 4px rgba(0,0,0,0.8)"}}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({left:5,top:5})}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({right:5,top:5})}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({left:5,bottom:4})}),(0,Q.jsx)("span",{"aria-hidden":"true",style:mc({right:5,bottom:4})}),(0,Q.jsx)("div",{"aria-hidden":"true",style:{position:"absolute",left:14,right:14,top:3,height:2,borderRadius:2,background:"linear-gradient(90deg, rgba(255,120,20,0) 0%, #ff9e2c 20%, #ffd28a 50%, #ff9e2c 80%, rgba(255,120,20,0) 100%)",boxShadow:"0 0 8px rgba(255,150,40,0.8)"}}),(0,Q.jsx)("div",{className:"arc-util",style:{display:"flex",gap:4,padding:"3px 8px 0",flex:"0 0 auto"},children:e}),(0,Q.jsxs)("div",{style:{flex:"1 1 auto",minHeight:0,display:"grid",gridTemplateColumns:"58px minmax(0, 1fr) 58px",gap:6,padding:"0 6px"},children:[(0,Q.jsx)(Ip,{side:"L"}),(0,Q.jsxs)("div",{className:"arc-dmd",style:{position:"relative",borderRadius:4,overflow:"hidden",padding:"2px 6px",background:"#050302",border:"2px solid #07080a",boxShadow:"inset 0 0 0 1px #2a2c31, inset 0 0 14px rgba(255,120,20,0.18), inset 0 3px 6px rgba(0,0,0,0.9), 0 1px 0 rgba(255,255,255,0.08)",fontFamily:KS,color:"#ff9e2c",display:"flex",flexDirection:"column",justifyContent:"center"},children:[t,(0,Q.jsx)("div",{"aria-hidden":"true",style:{pointerEvents:"none",position:"absolute",inset:0,backgroundImage:"radial-gradient(circle, rgba(0,0,0,0.55) 0.7px, transparent 1px)",backgroundSize:"3px 3px",mixBlendMode:"multiply"}}),(0,Q.jsx)("div",{"aria-hidden":"true",style:{pointerEvents:"none",position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0) 40%)"}})]}),(0,Q.jsx)(Ip,{side:"R"})]}),(0,Q.jsx)("div",{"aria-hidden":"true",style:{position:"absolute",left:"6%",right:"6%",bottom:-7,height:7,background:"linear-gradient(180deg, #0a0a0c, #1c1d22)",borderRadius:"0 0 3px 3px",boxShadow:"0 3px 6px rgba(0,0,0,0.7)"}})]})}var yu="0 0 2px rgba(255,170,60,0.95), 0 0 7px rgba(255,106,0,0.75), 0 0 14px rgba(255,90,0,0.35)";function jS(t){let e=!t.started&&t.phase!=="over",n=typeof location<"u"&&location.pathname.includes("/clockwork")?"../":"./",i=t.tilted?"TILT!":t.callout?t.callout:t.midnight?"MIDNIGHT MODE":t.multiball?"GHOST MULTIBALL":t.phase==="over"?"GAME OVER":e?"CLOCKWORK PINBALL":"SHOOT AGAIN",r=t.tilted||!!t.callout||t.midnight||t.multiball,s={fontSize:10.5,fontWeight:700,letterSpacing:.6,textShadow:yu,whiteSpace:"nowrap",fontVariantNumeric:"tabular-nums"};return(0,Q.jsxs)($S,{title:"Clockwork Pinball",buttons:(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(Es,{label:"\u2190 Garage",href:n,aria:"Back to Pinball Garage"}),e?(0,Q.jsx)(Es,{label:"Start",onTap:t.onStart,primary:!0}):(0,Q.jsx)(Es,{label:t.phase==="over"?"Play Again":t.confirmReset?"Tap Again":"New",onTap:t.onNew,primary:t.phase==="over"||t.confirmReset}),(0,Q.jsx)(Es,{label:t.soundOn?"Sound":"Muted",onTap:t.onSound,active:!t.soundOn,aria:t.soundOn?"Sound on":"Sound off"}),(0,Q.jsx)(Es,{label:"Floors",onTap:t.onFloors,active:t.drawer==="floors"}),(0,Q.jsx)(Es,{label:"Scores",onTap:t.onScores,active:t.drawer==="scores"})]}),children:[(0,Q.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"center",gap:8,lineHeight:1},children:[(0,Q.jsx)("span",{style:{fontSize:10,fontWeight:700,letterSpacing:2,color:"#ffb454",textShadow:yu},children:"SCORE"}),(0,Q.jsx)("span",{className:"arc-dmd-score",style:{fontSize:24,fontWeight:900,letterSpacing:2,color:"#ff9e2c",textShadow:yu,fontVariantNumeric:"tabular-nums"},children:t.score.toLocaleString("en-US")})]}),(0,Q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",marginTop:2,lineHeight:1.05,color:"#ff9e2c"},children:[(0,Q.jsxs)("span",{style:s,children:["TIME ",Up(t.timeLeft)]}),(0,Q.jsxs)("span",{style:s,children:["SPD ",t.speed.toFixed(2),"x"]})]}),(0,Q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:1,lineHeight:1.05,gap:4},children:[(0,Q.jsxs)("span",{style:{...s,color:"#ff9e2c"},children:["FLOOR ",t.floor]}),(0,Q.jsx)("span",{className:"arc-dmd-msg",style:{...s,flex:"1 1 auto",textAlign:"center",overflow:"hidden",textOverflow:"ellipsis",color:t.tilted?"#ff5a2a":r?"#ffc266":"#e07a12",animation:r?"arcBlink 0.7s steps(2, end) infinite":void 0},children:i}),(0,Q.jsxs)("span",{style:{...s,color:"#ff9e2c"},children:["STUCK ",t.stuck]})]})]})}function QS(){let t=oc(),e=ri(null),n=ri(null),i=ri(null),r=ri(null);r.current===null&&(r.current=bb());let[s,a]=bn(10),[o,l]=bn(!1),c=ri(!1),[h,u]=bn(!0),[d,f]=bn(!0),[p,_]=bn({score:0,best:0,phase:"ready",reserve:bc,inPlay:0,stuck:0,drained:0,captures:0,knockoffs:0,speed:1,timeLeft:wu,started:!1,auto:!0}),[g,m]=bn(()=>gu()),[x,E]=bn(null),[S,A]=bn(""),[M,y]=bn(null),[T,N]=bn(1),[R,L]=bn(null),[G,D]=bn(()=>gc()),B=O=>{let oe=r.current;oe&&(Da(),_u(oe,O,!0),ie(O))},W=ri("ready"),J=ri(1),z=ri(gc()),ie=N;La(()=>{let O=W.current;if(W.current=p.phase,p.phase==="over"&&O!=="over"){rb(p.score,r.current?r.current.floor:1);let oe=gu();m(oe),qS(oe,p.score)&&(L("scores"),E(p.score),A(XS()),y(null))}else p.phase!=="over"&&O==="over"&&(E(null),y(null))},[p.phase,p.score]);let q=()=>{if(x===null)return;let O=Ac(S)||"AAA",oe={initials:O,score:x,date:new Date().toISOString()},we=Du([...gu(),oe]);WS(we);try{window.localStorage.setItem(ym,O)}catch{}m(we),y(we.includes(oe)?oe:null),E(null)};La(()=>{let O=r.current;O&&(O.settings={rpm:s,reverse:o,magnets:h},c.current!==o&&(c.current=o,O.spin=o?-1:1,O.nextSpin=O.spin,O.spinPause=0))},[s,o,h]),La(()=>{let O=e.current;if(!O)return;let oe=n.current,we=null,Ge=null,P=null;if(oe)try{we=Jf(O,DS),Ge=oe,P=Ep(oe,Ie,Be),globalThis.__clockworkWebGL=!0}catch(C){console.warn("Three.js WebGL unavailable, falling back to 2D canvas:",C),we=null}if(we||(P=Ep(O,Ie,Be),globalThis.__clockworkWebGL=!1),Ts=we,!P)return;let dt=P,tt=1,_t=1,le=()=>{if(!we)return;let C=O.getBoundingClientRect();tt=Math.max(1,Math.round(C.width)),_t=Math.max(1,Math.round(C.height)),we.resize(tt,_t)};le();let Tt=typeof ResizeObserver<"u"?new ResizeObserver(()=>le()):null;Tt&&Tt.observe(O);let ke=0,We=performance.now(),w=0,v=C=>{let U=r.current,K=Math.min(.033,Math.max(0,(C-We)/1e3));if(We=C,w+=K,U){mS(U,K),Xx(U,()=>r.current),globalThis.__pinLab=U,we?(ln=!0,Mp(dt,U,w),ln=!1,(Math.round(O.getBoundingClientRect().width)!==tt||Math.round(O.getBoundingClientRect().height)!==_t)&&le(),we.render(U,w,Ge)):Mp(dt,U,w),U.floor!==J.current&&(J.current=U.floor,ie(U.floor));let ne=gc();if(ne!==z.current&&(z.current=ne,D(ne)),U.hudTick+=K,U.hudTick>.08){U.hudTick=0;let de=Cu(U),ve=U.callouts.length?U.callouts[U.callouts.length-1].text:"",He=U.midnightT>0,ae=!!U.ghost,at=U.tiltT>0;_(Se=>Se.score===U.score&&Se.best===U.best&&Se.phase===U.phase&&Se.captures===U.captures&&Se.knockoffs===U.knockoffs&&Se.reserve===de.reserve&&Se.inPlay===de.inPlay&&Se.stuck===de.stuck&&Se.drained===de.drained&&Se.speed===U.speed&&Math.ceil(Se.timeLeft)===Math.ceil(U.timeLeft)&&Se.started===U.timerStarted&&Se.auto===U.autoLaunch&&Se.floor===U.floor&&Se.midnight===He&&Se.multiball===ae&&Se.tilted===at&&Se.call===ve?Se:{score:U.score,best:U.best,phase:U.phase,captures:U.captures,knockoffs:U.knockoffs,speed:U.speed,timeLeft:U.timeLeft,started:U.timerStarted,auto:U.autoLaunch,floor:U.floor,midnight:He,multiball:ae,tilted:at,call:ve,...de})}}ke=requestAnimationFrame(v)};ke=requestAnimationFrame(v);let k=()=>Da(),se={capture:!0,passive:!0};window.addEventListener("pointerdown",k,se),window.addEventListener("touchend",k,se),window.addEventListener("mousedown",k,se),window.addEventListener("keydown",k,se);let j=0,fe=null,ye=C=>{let U=r.current,K=C.accelerationIncludingGravity||C.acceleration;if(!U||!K||K.x==null||K.y==null||K.z==null)return;let ne={x:K.x,y:K.y,z:K.z},de=Math.hypot(ne.x,ne.y,ne.z),ve=fe?Math.hypot(ne.x-fe.x,ne.y-fe.y,ne.z-fe.z):0;fe=ne;let He=performance.now();(ve>17||de>27)&&He-j>450&&(j=He,U.nudgeQueued=!0)};window.addEventListener("devicemotion",ye);let Y=C=>{let U=C.target;if(!U)return!1;let K=U.tagName;return K==="INPUT"||K==="TEXTAREA"||K==="SELECT"},Z=C=>U=>{let K=r.current;if(!K)return;let ne=U.key;if(ne==="ArrowLeft"||ne==="a"||ne==="A"||ne==="z"||ne==="Z")K.keys.left=C,Y(U)||U.preventDefault();else if(ne==="ArrowRight"||ne==="d"||ne==="D"||ne==="/")K.keys.right=C,Y(U)||U.preventDefault();else if(ne===" "||ne==="Spacebar"||ne==="Enter"){if(Y(U))return;let de=U.target;if(de&&de.tagName==="BUTTON")return;U.preventDefault(),C&&!U.repeat&&Fa(K)&&(K.launchQueued=!0)}else if(U.code==="KeyN"||ne==="ArrowUp"||U.code==="KeyW"||ne==="Shift"){if(Y(U))return;U.preventDefault(),C&&!U.repeat&&(K.nudgeQueued=!0)}},ge=Z(!0),De=Z(!1);return window.addEventListener("keydown",ge),window.addEventListener("keyup",De),()=>{Eu(),cancelAnimationFrame(ke),Tt&&Tt.disconnect(),we&&we.dispose(),Ts===we&&(Ts=null),window.removeEventListener("keydown",ge),window.removeEventListener("keyup",De),window.removeEventListener("pointerdown",k,se),window.removeEventListener("touchend",k,se),window.removeEventListener("mousedown",k,se),window.removeEventListener("keydown",k,se),window.removeEventListener("devicemotion",ye)}},[]);let re=O=>{let oe=e.current,we=i.current;if(Ts&&oe){let dt=oe.getBoundingClientRect(),tt=Ts.unproject(O.clientX-dt.left,O.clientY-dt.top);if(tt)return tt}let Ge=we?we.getBoundingClientRect():(oe??O.currentTarget).getBoundingClientRect(),P=we?Pp(O.clientX,O.clientY,Ge):{relX:(O.clientX-Ge.left)/Math.max(1,Ge.width),relY:(O.clientY-Ge.top)/Math.max(1,Ge.height)};return{x:P.relX*Ie,y:P.relY*Be}},pe=ri(new Map),Ae=()=>{let O=r.current;if(!O)return;let oe=[...pe.current.values()];O.ptr.left=oe.includes("L"),O.ptr.right=oe.includes("R")},$e=O=>{pe.current.delete(O)&&Ae()};La(()=>{let O=()=>{pe.current.clear();let P=r.current;P&&(P.ptr.left=!1,P.ptr.right=!1),Ae()},oe=P=>{if(P.pointerType==="mouse"&&P.type==="lostpointercapture"){$e(P.pointerId);return}$e(P.pointerId)},we=P=>{if(P.touches.length===0){O();return}P.touches.length<pe.current.size&&O()},Ge=()=>{document.visibilityState!=="visible"&&O()};return window.addEventListener("pointerup",oe,!0),window.addEventListener("pointercancel",oe,!0),window.addEventListener("lostpointercapture",oe,!0),window.addEventListener("touchend",we,{capture:!0,passive:!0}),window.addEventListener("touchcancel",we,{capture:!0,passive:!0}),window.addEventListener("blur",O),document.addEventListener("visibilitychange",Ge),()=>{window.removeEventListener("pointerup",oe,!0),window.removeEventListener("pointercancel",oe,!0),window.removeEventListener("lostpointercapture",oe,!0),window.removeEventListener("touchend",we,!0),window.removeEventListener("touchcancel",we,!0),window.removeEventListener("blur",O),document.removeEventListener("visibilitychange",Ge)}},[]);let $=O=>{let oe=r.current;if(!oe)return;let we=O.target;if(we&&we.closest&&we.closest(".cw-left-col, button, a, input"))return;Da();let Ge=re(O),P=!1;if(!oe.holeDrag)for(let w of[0,1]){let v=ar(oe,w);!Kp(oe,v,w)||!v||Math.min(Math.hypot(Ge.x-v.x,Ge.y-v.y),Math.hypot(Ge.x-v.x,Ge.y-(v.y+20)))<qp&&(P=!0)}if(!P&&jp(oe)){let w=wc(oe.fartGhost.travel);Math.hypot(Ge.x-w.x,Ge.y-w.y)<=nm&&(P=!0)}!P&&Qp(oe,Ge.x,Ge.y)&&(P=!0);let dt=Bb(oe,Ge.x,Ge.y,O.pointerId);dt||Kb(oe,Ge.x,Ge.y,O.pointerId);try{O.currentTarget.setPointerCapture(O.pointerId)}catch{}if(dt||P){pe.current.set(O.pointerId,"other"),dt&&O.preventDefault();return}let tt=e.current,_t=i.current,le=_t?_t.getBoundingClientRect():(tt??O.currentTarget).getBoundingClientRect(),Tt=Ts?{relX:(O.clientX-le.left)/Math.max(1,le.width),relY:(O.clientY-le.top)/Math.max(1,le.height)}:_t?Pp(O.clientX,O.clientY,le):{relX:(O.clientX-le.left)/Math.max(1,le.width),relY:(O.clientY-le.top)/Math.max(1,le.height)},ke=Tt.relX;if(Tt.relY<.35){let w=ke<.5?-1:1;pe.current.set(O.pointerId,"other"),Lu=w,oe.nudgeQueued=!0,On.flashSide=w,On.flashAt=performance.now(),Rp()}else{let w=ke<.5?"L":"R";pe.current.set(O.pointerId,w),Ae(),On.flips+=1,Fa(oe)&&(oe.launchQueued=!0)}O.preventDefault()},xe=O=>{let oe=r.current;if(!oe||!oe.holeDrag&&!oe.holePress&&!oe.gremlinPress)return;let we=re(O),Ge=!!oe.holeDrag;Gb(oe,we.x,we.y,O.pointerId),Ge?oe.gremlinPress=null:$b(oe,we.x,we.y,O.pointerId),oe.holeDrag&&O.preventDefault()},Ne=O=>{let oe=r.current;if($e(O.pointerId),!!oe){gp(oe,O.pointerId),yp(oe,O.pointerId);try{O.currentTarget.releasePointerCapture(O.pointerId)}catch{}}},Ve=O=>{$e(O.pointerId);let oe=r.current;oe&&(gp(oe,O.pointerId,!0),yp(oe,O.pointerId))},be=O=>oe=>{let we=r.current;we&&(we.ptr[O]=oe,oe&&Fa(we)&&(we.launchQueued=!0))},Oe=()=>{let O=r.current;O&&Fa(O)&&(O.launchQueued=!0)},At=()=>{let O=r.current;O&&pS(O)},qe=()=>{let O=r.current;O&&(O.releaseQueued=!0)},ut=()=>{let O=r.current;Da(),Rp(),O&&(O.nudgeQueued=!0)},mt=()=>{Da();let O=!Xe.enabled;qx(O),f(O),O&&ht("scoop")},[te,me]=bn(!1),ue=ri(null),Le=()=>{if(p.phase==="playing"&&!te){me(!0),ue.current&&window.clearTimeout(ue.current),ue.current=window.setTimeout(()=>me(!1),3e3);return}ue.current&&window.clearTimeout(ue.current),me(!1),At()},_e=()=>{let O=r.current;O&&(O.autoLaunch=!O.autoLaunch,O.autoT=0,_(oe=>({...oe,auto:O.autoLaunch})))},it=p.phase==="over"?"Time's up! Final score "+p.score.toLocaleString()+", best "+p.best.toLocaleString()+". Press Play Again or New Game.":p.phase==="ready"?"Ball waiting in the lane":p.inPlay+p.stuck+" balls on the playfield";return(0,Q.jsx)(jf,{heading:"Clockwork Pinball Simulator",caption:"Playfield drawn to the real 20\xBC\u2033 \xD7 45\u2033 proportions, with 13 flush interlocking gears.",children:(0,Q.jsxs)("div",{style:{display:"flex",flexWrap:"wrap",gap:16,alignItems:"flex-start"},children:[(0,Q.jsxs)("div",{className:"cw-play-col",style:{flex:"1 1 480px",maxWidth:640,minWidth:0,display:"flex",flexDirection:"column",gap:8},children:[(0,Q.jsx)(jS,{score:p.score,timeLeft:p.timeLeft,speed:p.speed,floor:T,stuck:p.stuck,callout:p.call??"",midnight:!!p.midnight,multiball:!!p.multiball,tilted:!!p.tilted,phase:p.phase,started:p.started,soundOn:d,confirmReset:te,drawer:R,onStart:Oe,onNew:Le,onSound:mt,onFloors:()=>L(O=>O==="floors"?null:"floors"),onScores:()=>L(O=>O==="scores"?null:"scores")}),(0,Q.jsx)("div",{className:"cw-hud-row",style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:6},children:[{label:"Score",value:p.score.toLocaleString()},{label:"Time",value:Up(p.timeLeft)},{label:"Speed",value:p.speed.toFixed(2)+"x"},{label:"Stuck",value:String(p.stuck)}].map(O=>(0,Q.jsxs)("div",{style:{border:"1px solid "+t.border.default,borderRadius:8,padding:"4px 6px",textAlign:"center",minWidth:0},children:[(0,Q.jsx)("div",{style:{color:t.text.secondary,fontSize:11,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:O.label}),(0,Q.jsx)("div",{style:{color:t.text.primary,fontSize:18,fontVariantNumeric:"tabular-nums"},children:O.label==="Score"?(0,Q.jsx)(ZS,{text:O.value}):O.value})]},O.label))}),(0,Q.jsxs)("div",{className:"cw-board-row",style:{position:"relative",display:"flex",flexDirection:"row",alignItems:"flex-start",justifyContent:"space-between",gap:12,minHeight:0,minWidth:0,width:"100%",touchAction:"none"},onPointerDown:$,onPointerMove:xe,onPointerUp:Ne,onPointerCancel:Ve,onLostPointerCapture:Ve,onContextMenu:O=>O.preventDefault(),children:[(0,Q.jsxs)("div",{className:"cw-left-col",style:{flex:"0 0 auto",display:"flex",flexDirection:"column",alignSelf:"flex-start",minWidth:0},children:[(0,Q.jsx)(wp,{scores:g,highlight:M}),(0,Q.jsx)(Cp,{floor:T,unlocked:G,onPick:B})]}),(0,Q.jsx)("div",{"aria-hidden":"true",className:"cw-cab-front",style:{pointerEvents:"none",position:"absolute",left:"50%",marginLeft:-189,width:378,top:640,bottom:0,zIndex:0,background:"linear-gradient(180deg, #1a1b20 0%, #101115 30%, #08090b 100%)",borderLeft:"3px solid #23252b",borderRight:"3px solid #23252b",boxShadow:"inset 0 10px 18px rgba(0,0,0,0.8)",display:"flex",justifyContent:"center",alignItems:"flex-start",paddingTop:12,boxSizing:"border-box"},children:(0,Q.jsxs)("span",{style:{width:64,height:44,borderRadius:4,border:"2px solid #3a3d45",background:"linear-gradient(180deg, #2a2c33, #141519)",boxShadow:"inset 0 0 0 1px #07080a, 0 2px 4px rgba(0,0,0,0.7)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:5},children:[(0,Q.jsx)("span",{className:"arc-slot",style:{width:22,height:4,borderRadius:2,background:"#050506",boxShadow:"inset 0 1px 1px #000, 0 1px 0 rgba(255,255,255,0.15)"}}),(0,Q.jsx)("span",{style:{width:12,height:12,borderRadius:"50%",background:"radial-gradient(circle at 35% 30%, #d8dde2, #6d737a 60%, #23262a)"}})]})}),(0,Q.jsx)("div",{ref:i,className:"cw-cab3d",style:{position:"relative",flex:"0 1 auto",minWidth:0,minHeight:0,alignSelf:"flex-start",display:"flex",justifyContent:"center"},children:(0,Q.jsxs)("div",{className:"cw-cab3d-tilt",style:{position:"relative",display:"flex",alignSelf:"flex-start"},children:[(0,Q.jsx)("canvas",{ref:e,style:{display:"block",margin:"0 auto",height:"min(720px, max(230px, 64vw))",width:"auto",maxWidth:"100%",aspectRatio:Ie+" / "+Be,borderRadius:10,touchAction:"none"}}),(0,Q.jsx)("canvas",{ref:n,"aria-hidden":"true",style:{position:"absolute",left:0,top:0,pointerEvents:"none",opacity:0}})]})})]}),!p.started&&p.phase!=="over"?(0,Q.jsx)("div",{className:"cw-start-row",style:{display:"grid",gridTemplateColumns:"minmax(0, 1fr)",touchAction:"manipulation",userSelect:"none",WebkitUserSelect:"none"},children:(0,Q.jsx)(mu,{label:"Start Game",onTap:Oe,primary:!0})}):null,(0,Q.jsxs)("div",{className:"cw-util-row",style:{marginTop:14,paddingTop:10,borderTop:"1px solid "+t.border.default,display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:8},children:[(0,Q.jsx)(mu,{label:d?"Sound: ON":"Sound: OFF",onTap:mt}),(0,Q.jsx)(mu,{label:p.phase==="over"?"Play Again":te?"Tap Again to Reset":"New Game",onTap:Le,primary:p.phase==="over"||te})]})]}),R!==null||x!==null?(0,Q.jsx)("div",{className:"cw-drawer-backdrop cw-drawer-backdrop",onPointerDown:O=>{O.target===O.currentTarget&&x===null&&L(null)},style:{position:"fixed",inset:0,zIndex:80,background:"rgba(2,3,6,0.72)",display:"flex",alignItems:"center",justifyContent:"center",padding:14,boxSizing:"border-box"},children:(0,Q.jsxs)("div",{className:"cw-drawer",role:"dialog","aria-label":R==="floors"?"Floors":"High Scores",style:{width:"min(340px, 100%)",maxHeight:"92dvh",overflowY:"auto",boxSizing:"border-box",padding:"10px 12px 12px",borderRadius:12,border:"3px solid #b8863b",background:"linear-gradient(160deg, #2a1a0e 0%, #170d06 60%, #0c0704 100%)",color:"#f3e2b8",boxShadow:"inset 0 0 0 1px #e2b96a, 0 18px 40px rgba(0,0,0,0.8), 0 0 30px rgba(255,150,40,0.12)",fontFamily:Ls},children:[(0,Q.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8},children:[(0,Q.jsx)("span",{style:{fontWeight:800,letterSpacing:1.5,color:"#f6d27a",fontSize:15},children:R==="floors"&&x===null?"CLOCKTOWER FLOORS":"HIGH SCORES"}),x===null?(0,Q.jsx)("button",{type:"button",className:"cw-drawer-close",onClick:()=>L(null),style:{minHeight:30,padding:"0 12px",borderRadius:6,border:"1px solid #c9a05a",background:"linear-gradient(180deg, #4a4e57, #1a1c21)",color:"#ffe2a0",fontWeight:800,cursor:"pointer"},children:"Close"}):null]}),x!==null?(0,Q.jsx)("div",{style:{marginBottom:8},children:(0,Q.jsx)(YS,{score:x,value:S,onChange:A,onSave:()=>{q()},onSkip:()=>E(null)})}):null,R==="floors"&&x===null?(0,Q.jsx)(Cp,{floor:T,unlocked:G,onPick:O=>{B(O),L(null)}}):(0,Q.jsx)(wp,{scores:g,highlight:M})]})}):null,(0,Q.jsxs)("div",{className:"cw-side-panel",style:{flex:"1 1 280px",display:"flex",flexDirection:"column",gap:14,minWidth:0},children:[(0,Q.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(2, minmax(0, 1fr))",gap:10},children:[{label:"Score",value:p.score.toLocaleString()},{label:"Best",value:p.best.toLocaleString()}].map(O=>(0,Q.jsxs)("div",{style:{border:"1px solid "+t.border.default,borderRadius:10,padding:"10px 12px"},children:[(0,Q.jsx)("div",{style:{color:t.text.secondary,fontSize:12},children:O.label}),(0,Q.jsx)("div",{style:{color:t.text.primary,fontSize:24,fontVariantNumeric:"tabular-nums"},children:O.value})]},O.label))}),(0,Q.jsx)("div",{style:{display:"grid",gridTemplateColumns:"repeat(4, minmax(0, 1fr))",gap:8},children:[{label:"In Launcher",value:p.reserve},{label:"In Play",value:p.inPlay},{label:"Stuck on Magnets",value:p.stuck},{label:"Drained",value:p.drained}].map(O=>(0,Q.jsxs)("div",{style:{border:"1px solid "+t.border.default,borderRadius:10,padding:"8px 10px"},children:[(0,Q.jsx)("div",{style:{color:t.text.secondary,fontSize:12},children:O.label}),(0,Q.jsx)("div",{style:{color:t.text.primary,fontSize:22,fontVariantNumeric:"tabular-nums"},children:O.value})]},O.label))}),(0,Q.jsxs)("div",{style:{color:t.text.secondary,fontSize:12},children:[bc," balls total for a 5:00 round (12 magnetic traps, so at least 1 ball is always live). Drained balls roll straight back into the auto-launcher. Each bumper hit speeds the gears up 2%, up to 2.2x (balls stay steady)."]}),(0,Q.jsx)(VS,{label:"JGY-370 worm gearmotor",value:s,min:0,max:25,unit:" RPM",onChange:a}),(0,Q.jsxs)("div",{style:{display:"flex",gap:18,flexWrap:"wrap"},children:[(0,Q.jsx)(ou,{label:"Reverse motor",value:o,onChange:l}),(0,Q.jsx)(ou,{label:"Magnet pockets",value:h,onChange:u})]}),(0,Q.jsx)($f,{rows:[{title:"Status",detail:it},{title:"Drive gear",detail:(o?"\u2212":"")+s+" RPM, meshing neighbors turn the opposite way at their tooth ratio"},{title:"Magnet catches",detail:p.captures+" this session. A caught ball stays stuck and rides the turning rim until another ball knocks it loose"},{title:"Magnet knock-offs",detail:p.knockoffs+" this session. Launch more balls to knock stuck balls free"},{title:"Scoring",detail:"Pop bumper 100 \xB7 slingshot 50 \xB7 magnet catch 50 \xB7 magnet knock-off 250 \xB7 ghost scoop 50 \xB7 Ghost Multiball 1000 \xB7 Midnight Mode 1500 (all hits score 2x during Midnight Mode)"},{title:"Midnight Mode",detail:"Trap 8 or more balls on magnets at once, or trigger your 2nd Ghost Multiball, to start 30 seconds of haunted clocktower: moonlit brass gears, 2x scoring, and a swinging pendulum that smacks live balls (+150) and knocks trapped ones loose (+200). Ghost Multiball during Midnight brings twin ghosts"},{title:"Nudge & Tilt",detail:"Tap Nudge (or shake your phone, or press N / \u2191 / W / Shift) to jolt the table. Two quick nudges flash DANGER; three trigger a 4-second TILT that locks the flippers, then play resumes"},{title:"Sound",detail:"Synthesized arcade sounds (no downloads) start after your first tap. Use Sound: ON / OFF to mute"},{title:"Ghost Multiball",detail:"Every 10 center bumper hits completes a rotation of ten. The 1st rotation releases the magnets; the 2nd (center ring turns ghostly cyan) sends a ghost to scoop up every ball, carry them to the launcher, and rapid-fire them back onto the playfield"},{title:"Controls",detail:"On a phone, touch the lower-left / lower-right of the playfield for the flippers and tap the upper-left / upper-right corners to nudge. Tap Start Game (or either flipper) to begin; the auto-launcher then fires the balls every 2 seconds on its own. On a keyboard, \u2190 / A is the left flipper, \u2192 / D is the right flipper, and Space / Enter starts the game. N / \u2191 / W / Shift nudges the table"}]})]})]})})}function eM(){let[t,e]=bn("pinball");return(0,Q.jsx)(Kf,{title:"Glenn's Holiday Invention Lab",summary:"A playable physics sandbox for your Clockwork Pinball Machine, plus three wild-to-grounded holiday workshop mashups.",width:"wide",children:(0,Q.jsx)(QS,{})})}export{eM as default};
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
