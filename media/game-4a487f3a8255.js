(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Kh=0,tl=1,Jh=2;var Sr=1,$h=2,Fs=3,rn=0,xi=1,Qt=2,ns=0,Wn=1,Ii=2,el=3,il=4,Zh=5;var ss=100,Qh=101,tu=102,eu=103,iu=104,nu=200,su=201,ru=202,au=203,nl=204,sl=205,ou=206,cu=207,lu=208,hu=209,uu=210,du=211,fu=212,pu=213,mu=214,xa=0,ya=1,_a=2,Rs=3,Sa=4,Ma=5,wa=6,Ta=7,rl=0,gu=1,vu=2,an=0,al=1,ol=2,cl=3,ll=4,hl=5,ul=6,dl=7;var fl=300,rs=301,Us=302,Ka=303,Ja=304,nn=1e3,Ci=1001,Aa=1002,Ke=1003,bu=1004;var Mr=1005;var Je=1006,$a=1007;var pi=1008;var ii=1009,pl=1010,ml=1011,zs=1012,Za=1013,$e=1014,Bi=1015,ni=1016,Qa=1017,to=1018,as=1020,gl=35902,vl=35899,bl=1021,xl=1022,$i=1023,bn=1026,_n=1027,os=1028,eo=1029,qn=1030,io=1031;var no=1033,wr=33776,Tr=33777,Ar=33778,Er=33779,so=35840,ro=35841,ao=35842,oo=35843,co=36196,lo=37492,ho=37496,uo=37488,fo=37489,Rr=37490,po=37491,mo=37808,go=37809,vo=37810,bo=37811,xo=37812,yo=37813,_o=37814,So=37815,Mo=37816,wo=37817,To=37818,Ao=37819,Eo=37820,Ro=37821,Co=36492,Po=36494,Io=36495,Lo=36283,Do=36284,Cr=36285,No=36286;var sr=2300,Ea=2301,va=2302,jc=2303,Yc=2400,Kc=2401,Jc=2402;var xu=3200;var yl=0,yu=1,Sn="",Ri="srgb",rr="srgb-linear",ar="linear",me="srgb";var ba=7680;var _u=519,Su=512,Mu=513,wu=514,_l=515,Tu=516,Au=517,Sl=518,Ml=519,Eu=35044,Mn=35048;var wl="300 es",zi=2e3,or=2001;function df(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ff(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ru(){let s=cr("canvas");return s.style.display="block",s}var wh={},Cs=null;function Tl(...s){let t="THREE."+s.shift();Cs?Cs("log",t,...s):console.log(t,...s)}function Cu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ft(...s){s=Cu(s);let t="THREE."+s.shift();if(Cs)Cs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function zt(...s){s=Cu(s);let t="THREE."+s.shift();if(Cs)Cs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function nr(...s){let t=s.join(" ");t in wh||(wh[t]=!0,Ft(...s))}function Pu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Iu={[xa]:xa,[_a]:wa,[Sa]:Sa,[Rs]:Ma,[ya]:ya,[wa]:_a,[Ta]:Ta,[Ma]:Rs},sn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ac=Math.PI/180,Ra=180/Math.PI;function Pr(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[s&255]+li[s>>8&255]+li[s>>16&255]+li[s>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function re(s,t,e){return Math.max(t,Math.min(e,s))}function pf(s,t){return(s%t+t)%t}function Ec(s,t,e){return(1-e)*s+e*t}function Lu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Al(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mf(s,t){if(t.constructor===Float32Array)return s;let e=Al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function gf(s,t){if(t.constructor===Float32Array)return s;let e=Al(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Il=class Il{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Il.prototype.isVector2=!0;var Xt=Il,Oe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],d=i[n+3],f=r[a+0],p=r[a+1],v=r[a+2],_=r[a+3];if(d!==_||c!==f||l!==p||h!==v){let m=c*f+l*p+h*v+d*_;m<0&&(f=-f,p=-p,v=-v,_=-_,m=-m);let u=1-o;if(m<.9995){let g=Math.acos(m),y=Math.sin(g);u=Math.sin(u*g)/y,o=Math.sin(o*g)/y,c=c*u+f*o,l=l*u+p*o,h=h*u+v*o,d=d*u+_*o}else{c=c*u+f*o,l=l*u+p*o,h=h*u+v*o,d=d*u+_*o;let g=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=g,l*=g,h*=g,d*=g}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],d=r[a],f=r[a+1],p=r[a+2],v=r[a+3];return t[e]=o*v+h*d+c*p-l*f,t[e+1]=c*v+h*f+l*d-o*p,t[e+2]=l*v+h*p+o*f-c*d,t[e+3]=h*v-o*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),d=o(r/2),f=c(i/2),p=c(n/2),v=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*p*v,this._y=l*p*d-f*h*v,this._z=l*h*v+f*p*d,this._w=l*h*d-f*p*v;break;case"YXZ":this._x=f*h*d+l*p*v,this._y=l*p*d-f*h*v,this._z=l*h*v-f*p*d,this._w=l*h*d+f*p*v;break;case"ZXY":this._x=f*h*d-l*p*v,this._y=l*p*d+f*h*v,this._z=l*h*v+f*p*d,this._w=l*h*d-f*p*v;break;case"ZYX":this._x=f*h*d-l*p*v,this._y=l*p*d+f*h*v,this._z=l*h*v-f*p*d,this._w=l*h*d+f*p*v;break;case"YZX":this._x=f*h*d+l*p*v,this._y=l*p*d+f*h*v,this._z=l*h*v-f*p*d,this._w=l*h*d-f*p*v;break;case"XZY":this._x=f*h*d-l*p*v,this._y=l*p*d-f*h*v,this._z=l*h*v+f*p*d,this._w=l*h*d+f*p*v;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ll=class Ll{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Th.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Th.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=n+c*d+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rc.copy(this).projectOnVector(t),this.sub(Rc)}reflect(t){return this.sub(Rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ll.prototype.isVector3=!0;var k=Ll,Rc=new k,Th=new Oe,Dl=class Dl{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],p=i[5],v=i[8],_=n[0],m=n[3],u=n[6],g=n[1],y=n[4],x=n[7],S=n[2],M=n[5],b=n[8];return r[0]=a*_+o*g+c*S,r[3]=a*m+o*y+c*M,r[6]=a*u+o*x+c*b,r[1]=l*_+h*g+d*S,r[4]=l*m+h*y+d*M,r[7]=l*u+h*x+d*b,r[2]=f*_+p*g+v*S,r[5]=f*m+p*y+v*M,r[8]=f*u+p*x+v*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,f=o*c-h*r,p=l*r-a*c,v=e*d+i*f+n*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=d*_,t[1]=(n*l-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=f*_,t[4]=(h*e-n*c)*_,t[5]=(n*r-o*e)*_,t[6]=p*_,t[7]=(i*c-l*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return nr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cc.makeScale(t,e)),this}rotate(t){return nr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cc.makeRotation(-t)),this}translate(t,e){return nr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dl.prototype.isMatrix3=!0;var Ot=Dl,Cc=new Ot,Ah=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){let s={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?ar:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[rr]:{primaries:t,whitePoint:i,transfer:ar,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:i,transfer:me,toXYZ:Ah,fromXYZ:Eh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),s}var ne=vf();function vn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var fs,Ca=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fs===void 0&&(fs=cr("canvas")),fs.width=t.width,fs.height=t.height;let n=fs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=cr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vn(e[i]/255)*255):e[i]=vn(e[i]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bf=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Pr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Pc(n[a].image)):r.push(Pc(n[a]))}else r=Pc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ca.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var xf=0,Ic=new k,di=class s extends sn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ci,n=Ci,r=Je,a=pi,o=$i,c=ii,l=s.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Pr(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ic).x}get height(){return this.source.getSize(Ic).y}get depth(){return this.source.getSize(Ic).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nn:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nn:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};di.DEFAULT_IMAGE=null;di.DEFAULT_MAPPING=fl;di.DEFAULT_ANISOTROPY=1;var Nl=class Nl{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],v=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,x=(p+1)/2,S=(u+1)/2,M=(h+f)/4,b=(d+_)/4,w=(v+m)/4;return y>x&&y>S?y<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(y),n=M/i,r=b/i):x>S?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=M/n,r=w/n):S<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(S),i=b/r,n=w/r),this.set(i,n,r,e),this}let g=Math.sqrt((m-v)*(m-v)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(g)<.001&&(g=1),this.x=(m-v)/g,this.y=(d-_)/g,this.z=(f-h)/g,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(re(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nl.prototype.isVector4=!0;var le=Nl,Pa=class extends sn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Je,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Je,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xe=class extends Pa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},lr=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ya=class Ya{constructor(t,e,i,n,r,a,o,c,l,h,d,f,p,v,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,d,f,p,v,_,m)}set(t,e,i,n,r,a,o,c,l,h,d,f,p,v,_,m){let u=this.elements;return u[0]=t,u[4]=e,u[8]=i,u[12]=n,u[1]=r,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=v,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*d,v=o*h,_=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+v*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=v+p*l,e[10]=a*c}else if(t.order==="YXZ"){let f=c*h,p=c*d,v=l*h,_=l*d;e[0]=f+_*o,e[4]=v*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=p*o-v,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*h,p=c*d,v=l*h,_=l*d;e[0]=f-_*o,e[4]=-a*d,e[8]=v+p*o,e[1]=p+v*o,e[5]=a*h,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*h,p=a*d,v=o*h,_=o*d;e[0]=c*h,e[4]=v*l-p,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=p*l-v,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*l,v=o*c,_=o*l;e[0]=c*h,e[4]=_-f*d,e[8]=v*d+p,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*d+v,e[10]=f-_*d}else if(t.order==="XZY"){let f=a*c,p=a*l,v=o*c,_=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=a*h,e[9]=p*d-v,e[2]=v*d-p,e[6]=o*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yf,t,_f)}lookAt(t,e,i){let n=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),In.crossVectors(i,Ai),In.lengthSq()===0&&(Math.abs(i.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),In.crossVectors(i,Ai)),In.normalize(),Yr.crossVectors(Ai,In),n[0]=In.x,n[4]=Yr.x,n[8]=Ai.x,n[1]=In.y,n[5]=Yr.y,n[9]=Ai.y,n[2]=In.z,n[6]=Yr.z,n[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],p=i[13],v=i[2],_=i[6],m=i[10],u=i[14],g=i[3],y=i[7],x=i[11],S=i[15],M=n[0],b=n[4],w=n[8],R=n[12],E=n[1],C=n[5],I=n[9],N=n[13],P=n[2],O=n[6],B=n[10],U=n[14],et=n[3],q=n[7],Z=n[11],Y=n[15];return r[0]=a*M+o*E+c*P+l*et,r[4]=a*b+o*C+c*O+l*q,r[8]=a*w+o*I+c*B+l*Z,r[12]=a*R+o*N+c*U+l*Y,r[1]=h*M+d*E+f*P+p*et,r[5]=h*b+d*C+f*O+p*q,r[9]=h*w+d*I+f*B+p*Z,r[13]=h*R+d*N+f*U+p*Y,r[2]=v*M+_*E+m*P+u*et,r[6]=v*b+_*C+m*O+u*q,r[10]=v*w+_*I+m*B+u*Z,r[14]=v*R+_*N+m*U+u*Y,r[3]=g*M+y*E+x*P+S*et,r[7]=g*b+y*C+x*O+S*q,r[11]=g*w+y*I+x*B+S*Z,r[15]=g*R+y*N+x*U+S*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],v=t[3],_=t[7],m=t[11],u=t[15],g=c*p-l*f,y=o*p-l*d,x=o*f-c*d,S=a*p-l*h,M=a*f-c*h,b=a*d-o*h;return e*(_*g-m*y+u*x)-i*(v*g-m*S+u*M)+n*(v*y-_*S+u*b)-r*(v*x-_*M+m*b)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],v=t[12],_=t[13],m=t[14],u=t[15],g=e*o-i*a,y=e*c-n*a,x=e*l-r*a,S=i*c-n*o,M=i*l-r*o,b=n*l-r*c,w=h*_-d*v,R=h*m-f*v,E=h*u-p*v,C=d*m-f*_,I=d*u-p*_,N=f*u-p*m,P=g*N-y*I+x*C+S*E-M*R+b*w;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/P;return t[0]=(o*N-c*I+l*C)*O,t[1]=(n*I-i*N-r*C)*O,t[2]=(_*b-m*M+u*S)*O,t[3]=(f*M-d*b-p*S)*O,t[4]=(c*E-a*N-l*R)*O,t[5]=(e*N-n*E+r*R)*O,t[6]=(m*x-v*b-u*y)*O,t[7]=(h*b-f*x+p*y)*O,t[8]=(a*I-o*E+l*w)*O,t[9]=(i*E-e*I-r*w)*O,t[10]=(v*M-_*x+u*g)*O,t[11]=(d*x-h*M-p*g)*O,t[12]=(o*R-a*C-c*w)*O,t[13]=(e*C-i*R+n*w)*O,t[14]=(_*y-v*S-m*g)*O,t[15]=(h*S-d*y+f*g)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,d=o+o,f=r*l,p=r*h,v=r*d,_=a*h,m=a*d,u=o*d,g=c*l,y=c*h,x=c*d,S=i.x,M=i.y,b=i.z;return n[0]=(1-(_+u))*S,n[1]=(p+x)*S,n[2]=(v-y)*S,n[3]=0,n[4]=(p-x)*M,n[5]=(1-(f+u))*M,n[6]=(m+g)*M,n[7]=0,n[8]=(v+y)*b,n[9]=(m-g)*b,n[10]=(1-(f+_))*b,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ps.set(n[0],n[1],n[2]).length(),o=ps.set(n[4],n[5],n[6]).length(),c=ps.set(n[8],n[9],n[10]).length();r<0&&(a=-a),qi.copy(this);let l=1/a,h=1/o,d=1/c;return qi.elements[0]*=l,qi.elements[1]*=l,qi.elements[2]*=l,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,e.setFromRotationMatrix(qi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=zi,c=!1){let l=this.elements,h=2*r/(e-t),d=2*r/(i-n),f=(e+t)/(e-t),p=(i+n)/(i-n),v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(o===zi)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===or)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=zi,c=!1){let l=this.elements,h=2/(e-t),d=2/(i-n),f=-(e+t)/(e-t),p=-(i+n)/(i-n),v,_;if(c)v=1/(a-r),_=a/(a-r);else if(o===zi)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===or)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ya.prototype.isMatrix4=!0;var jt=Ya,ps=new k,qi=new jt,yf=new k(0,0,0),_f=new k(1,1,1),In=new k,Yr=new k,Ai=new k,Rh=new jt,Ch=new Oe,Oi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],d=n[2],f=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sf=0,Ph=new k,ms=new Oe,dn=new jt,Kr=new k,$s=new k,Mf=new k,wf=new Oe,Ih=new k(1,0,0),Lh=new k(0,1,0),Dh=new k(0,0,1),Nh={type:"added"},Tf={type:"removed"},gs={type:"childadded",child:null},Lc={type:"childremoved",child:null},Ie=class s extends sn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new Oi,i=new Oe,n=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ot}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(Ih,t)}rotateY(t){return this.rotateOnAxis(Lh,t)}rotateZ(t){return this.rotateOnAxis(Dh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ih,t)}translateY(t){return this.translateOnAxis(Lh,t)}translateZ(t){return this.translateOnAxis(Dh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kr.copy(t):Kr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt($s,Kr,this.up):dn.lookAt(Kr,$s,this.up),this.quaternion.setFromRotationMatrix(dn),n&&(dn.extractRotation(n.matrixWorld),ms.setFromRotationMatrix(dn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nh),gs.child=t,this.dispatchEvent(gs),gs.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tf),Lc.child=t,this.dispatchEvent(Lc),Lc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,Mf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ie.DEFAULT_UP=new k(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},Af={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,v=.005;l.inputState.pinching&&f>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Af)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ki;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Dc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ne.workingColorSpace){if(t=pf(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Dc(a,r,t+1/3),this.g=Dc(a,r,t),this.b=Dc(a,r,t-1/3)}return ne.colorSpaceToWorking(this,n),this}setStyle(t,e=Ri){function i(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ri){let i=Du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return ne.workingToColorSpace(hi.copy(this),t),Math.round(re(hi.r*255,0,255))*65536+Math.round(re(hi.g*255,0,255))*256+Math.round(re(hi.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(hi.copy(this),e);let i=hi.r,n=hi.g,r=hi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(n-r)/d+(n<r?6:0);break;case n:c=(r-i)/d+2;break;case r:c=(i-n)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(hi.copy(this),e),t.r=hi.r,t.g=hi.g,t.b=hi.b,t}getStyle(t=Ri){ne.workingToColorSpace(hi.copy(this),t);let e=hi.r,i=hi.g,n=hi.b;return t!==Ri?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Jr);let i=Ec(Ln.h,Jr.h,e),n=Ec(Ln.s,Jr.s,e),r=Ec(Ln.l,Jr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Yt;Yt.NAMES=Du;var es=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new k,fn=new k,Nc=new k,pn=new k,vs=new k,bs=new k,Fh=new k,Fc=new k,Uc=new k,zc=new k,Oc=new le,kc=new le,Bc=new le,en=class s{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xi.subVectors(t,e),n.cross(Xi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Xi.subVectors(n,e),fn.subVectors(i,e),Nc.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(fn),c=Xi.dot(Nc),l=fn.dot(fn),h=fn.dot(Nc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,p=(l*c-o*h)*f,v=(a*h-o*c)*f;return r.set(1-p-v,v,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(a,pn.y),c.addScaledVector(o,pn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Oc.setScalar(0),kc.setScalar(0),Bc.setScalar(0),Oc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,i),Bc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Oc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,i,n){return Xi.subVectors(i,e),fn.subVectors(t,e),Xi.cross(fn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Xi.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;vs.subVectors(n,i),bs.subVectors(r,i),Fc.subVectors(t,i);let c=vs.dot(Fc),l=bs.dot(Fc);if(c<=0&&l<=0)return e.copy(i);Uc.subVectors(t,n);let h=vs.dot(Uc),d=bs.dot(Uc);if(h>=0&&d<=h)return e.copy(n);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(vs,a);zc.subVectors(t,r);let p=vs.dot(zc),v=bs.dot(zc);if(v>=0&&p<=v)return e.copy(r);let _=p*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),e.copy(i).addScaledVector(bs,o);let m=h*v-p*d;if(m<=0&&d-h>=0&&p-v>=0)return Fh.subVectors(r,n),o=(d-h)/(d-h+(p-v)),e.copy(n).addScaledVector(Fh,o);let u=1/(m+_+f);return a=_*u,o=f*u,e.copy(i).addScaledVector(vs,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ji):ji.fromBufferAttribute(r,a),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zs),Zr.subVectors(this.max,Zs),xs.subVectors(t.a,Zs),ys.subVectors(t.b,Zs),_s.subVectors(t.c,Zs),Dn.subVectors(ys,xs),Nn.subVectors(_s,ys),$n.subVectors(xs,_s);let e=[0,-Dn.z,Dn.y,0,-Nn.z,Nn.y,0,-$n.z,$n.y,Dn.z,0,-Dn.x,Nn.z,0,-Nn.x,$n.z,0,-$n.x,-Dn.y,Dn.x,0,-Nn.y,Nn.x,0,-$n.y,$n.x,0];return!Gc(e,xs,ys,_s,Zr)||(e=[1,0,0,0,1,0,0,0,1],!Gc(e,xs,ys,_s,Zr))?!1:(Qr.crossVectors(Dn,Nn),e=[Qr.x,Qr.y,Qr.z],Gc(e,xs,ys,_s,Zr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new k,new k,new k,new k,new k,new k,new k,new k],ji=new k,$r=new Si,xs=new k,ys=new k,_s=new k,Dn=new k,Nn=new k,$n=new k,Zs=new k,Zr=new k,Qr=new k,Zn=new k;function Gc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Zn.fromArray(s,r);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),c=t.dot(Zn),l=e.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ze=new k,ta=new Xt,Ef=0,ui=class extends sn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Eu,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=t!==void 0?Al(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ta.fromBufferAttribute(this,e),ta.applyMatrix3(t),this.setXY(e,ta.x,ta.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gf(t,this.array)}};var ur=class extends ui{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var dr=class extends ui{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends ui{constructor(t,e,i){super(new Float32Array(t),e,i)}},Rf=new Si,Qs=new k,Vc=new k,bi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Rf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qs.subVectors(t,this.center);let e=Qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Qs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qs.copy(t.center).add(Vc)),this.expandByPoint(Qs.copy(t.center).sub(Vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cf=0,Ui=new jt,Hc=new Ie,Ss=new k,Ei=new Si,tr=new Si,Ye=new k,Ee=class s extends sn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(df(t)?dr:ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ui.makeRotationFromQuaternion(t),this.applyMatrix4(Ui),this}rotateX(t){return Ui.makeRotationX(t),this.applyMatrix4(Ui),this}rotateY(t){return Ui.makeRotationY(t),this.applyMatrix4(Ui),this}rotateZ(t){return Ui.makeRotationZ(t),this.applyMatrix4(Ui),this}translate(t,e,i){return Ui.makeTranslation(t,e,i),this.applyMatrix4(Ui),this}scale(t,e,i){return Ui.makeScale(t,e,i),this.applyMatrix4(Ui),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Ei.min,tr.min),Ei.expandByPoint(Ye),Ye.addVectors(Ei.max,tr.max),Ei.expandByPoint(Ye)):(Ei.expandByPoint(tr.min),Ei.expandByPoint(tr.max))}Ei.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ye.fromBufferAttribute(o,l),c&&(Ss.fromBufferAttribute(t,l),Ye.add(Ss)),n=Math.max(n,i.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ui(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new k,c[R]=new k;let h=new k,d=new k,f=new k,p=new Xt,v=new Xt,_=new Xt,m=new k,u=new k;function g(R,E,C){l[R]=l[E]=l[C]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,E),f.fromBufferAttribute(i,C),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,E),_.fromBufferAttribute(r,C),d.sub(h),f.sub(h),v.sub(p),_.sub(p);let I=1/(v.x*_.y-_.x*v.y);isFinite(I)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-v.y).multiplyScalar(I),u.copy(f).multiplyScalar(v.x).addScaledVector(d,-_.x).multiplyScalar(I),o[R].add(m),o[E].add(m),o[C].add(m),c[R].add(u),c[E].add(u),c[C].add(u))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,E=y.length;R<E;++R){let C=y[R],I=C.start,N=C.count;for(let P=I,O=I+N;P<O;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let x=new k,S=new k,M=new k,b=new k;function w(R){M.fromBufferAttribute(n,R),b.copy(M);let E=o[R];x.copy(E),x.sub(M.multiplyScalar(M.dot(E))).normalize(),S.crossVectors(b,E);let I=S.dot(c[R])<0?-1:1;a.setXYZW(R,x.x,x.y,x.z,I)}for(let R=0,E=i.count;R<E;++R)l[R]&&w(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let n=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,d=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let v=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,v),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),p=0,v=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*h;for(let u=0;u<h;u++)f[v++]=l[p++]}return new ui(f,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],p=t(f,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Wc=new k,Pf=new k,If=new Ot,Yi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Wc.subVectors(i,e).cross(Pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Wc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||If.getNormalMatrix(t),n=this.coplanarPoint(Wc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lf=0,Un=class extends sn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=Wn,this.side=rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nl,this.blendDst=sl,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_u,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gn=new k,qc=new k,ea=new k,ia=new k,fr=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){qc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),ia.copy(this.origin).sub(qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ea),o=ia.dot(this.direction),c=-ia.dot(ea),l=ia.lengthSq(),h=Math.abs(1-a*a),d,f,p,v;if(h>0)if(d=a*c-o,f=a*o-c,v=r*h,d>=0)if(f>=-v)if(f<=v){let _=1/h;d*=_,f*=_,p=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;else f<=-v?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l):f<=v?(d=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),p=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(qc).addScaledVector(ea,f),p}intersectSphere(t,e){if(t.radius<0)return null;gn.subVectors(t.center,this.origin);let i=gn.dot(this.direction),n=gn.dot(gn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,v=e.x-a.x,_=e.y-a.y,m=e.z-a.z,u=i.x-a.x,g=i.y-a.y,y=i.z-a.z,x=Math.abs(c),S=Math.abs(l),M=Math.abs(h),b,w,R,E,C,I,N,P,O,B,U,et;if(x>=S&&x>=M?(R=c,I=d,O=v,et=u,c>=0?(b=l,w=h,E=f,C=p,N=_,P=m,B=g,U=y):(b=h,w=l,E=p,C=f,N=m,P=_,B=y,U=g)):S>=M?(R=l,I=f,O=_,et=g,l>=0?(b=h,w=c,E=p,C=d,N=m,P=v,B=y,U=u):(b=c,w=h,E=d,C=p,N=v,P=m,B=u,U=y)):(R=h,I=p,O=m,et=y,h>=0?(b=c,w=l,E=d,C=f,N=v,P=_,B=u,U=g):(b=l,w=c,E=f,C=d,N=_,P=v,B=g,U=u)),R===0)return null;let q=b/R,Z=w/R,Y=1/R,St=E-q*I,Ut=C-Z*I,Q=N-q*O,bt=P-Z*O,wt=B-q*et,Lt=U-Z*et,xt=wt*bt-Lt*Q,Ht=St*Lt-Ut*wt,Fe=Q*Ut-bt*St;if(n){if(xt<0||Ht<0||Fe<0)return null}else if((xt<0||Ht<0||Fe<0)&&(xt>0||Ht>0||Fe>0))return null;let Nt=xt+Ht+Fe;if(Nt===0)return null;let ve=Y*(xt*I+Ht*O+Fe*et);return(Nt>0?ve<0:ve>0)?null:this.at(ve/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},La=class extends Un{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Uh=new jt,Qn=new fr,na=new bi,zh=new k,sa=new k,ra=new k,aa=new k,Xc=new k,oa=new k,Oh=new k,ca=new k,he=class extends Ie{constructor(t=new Ee,e=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){oa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(Xc.fromBufferAttribute(d,t),a?oa.addScaledVector(Xc,h):oa.addScaledVector(Xc.sub(e),h))}e.add(oa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(na.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(na,zh)===null||Qn.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Uh.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Uh),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],u=a[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,S=y;x<S;x+=3){let M=o.getX(x),b=o.getX(x+1),w=o.getX(x+2);n=la(this,u,t,i,l,h,d,M,b,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=v,u=_;m<u;m+=3){let g=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);n=la(this,a,t,i,l,h,d,g,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=f.length;v<_;v++){let m=f[v],u=a[m.materialIndex],g=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,S=y;x<S;x+=3){let M=x,b=x+1,w=x+2;n=la(this,u,t,i,l,h,d,M,b,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let v=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=v,u=_;m<u;m+=3){let g=m,y=m+1,x=m+2;n=la(this,a,t,i,l,h,d,g,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Df(s,t,e,i,n,r,a,o){let c;if(t.side===xi?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===rn,o),c===null)return null;ca.copy(o),ca.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ca);return l<e.near||l>e.far?null:{distance:l,point:ca.clone(),object:s}}function la(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,sa),s.getVertexPosition(c,ra),s.getVertexPosition(l,aa);let h=Df(s,t,e,i,sa,ra,aa,Oh);if(h){let d=new k;en.getBarycoord(Oh,sa,ra,aa,d),n&&(h.uv=en.getInterpolatedAttribute(n,o,c,l,d,new Xt)),r&&(h.uv1=en.getInterpolatedAttribute(r,o,c,l,d,new Xt)),a&&(h.normal=en.getInterpolatedAttribute(a,o,c,l,d,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new k,materialIndex:0};en.getNormal(sa,ra,aa,f.normal),h.face=f,h.barycoord=d}return h}var zn=class extends di{constructor(t=null,e=1,i=1,n,r,a,o,c,l=Ke,h=Ke,d,f){super(null,a,o,c,l,h,n,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Re=class extends ui{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new jt,kh=new jt,ha=[],Bh=new Si,Nf=new jt,er=new he,ir=new bi,ei=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Re(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Nf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),Bh.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Bh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),ir.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(er.geometry=this.geometry,er.material=this.material,er.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(i),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ms),kh.multiplyMatrices(i,Ms),er.matrixWorld=kh,er.raycast(t,ha);for(let a=0,o=ha.length;a<o;a++){let c=ha[a];c.instanceId=r,c.object=this,e.push(c)}ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Re(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(n*this.count),n,this.count,os,Bi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ts=new bi,Ff=new Xt(.5,.5),ua=new k,Ji=class{constructor(t=new Yi,e=new Yi,i=new Yi,n=new Yi,r=new Yi,a=new Yi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=zi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],f=r[6],p=r[7],v=r[8],_=r[9],m=r[10],u=r[11],g=r[12],y=r[13],x=r[14],S=r[15];if(n[0].setComponents(l-a,p-h,u-v,S-g).normalize(),n[1].setComponents(l+a,p+h,u+v,S+g).normalize(),n[2].setComponents(l+o,p+d,u+_,S+y).normalize(),n[3].setComponents(l-o,p-d,u-_,S-y).normalize(),i)n[4].setComponents(c,f,m,x).normalize(),n[5].setComponents(l-c,p-f,u-m,S-x).normalize();else if(n[4].setComponents(l-c,p-f,u-m,S-x).normalize(),e===zi)n[5].setComponents(l+c,p+f,u+m,S+x).normalize();else if(e===or)n[5].setComponents(c,f,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(t){ts.center.set(0,0,0);let e=Ff.distanceTo(t.center);return ts.radius=.7071067811865476+e,ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ua.x=n.normal.x>0?t.max.x:t.min.x,ua.y=n.normal.y>0?t.max.y:t.min.y,ua.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gh=new jt,Da=class s{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Gh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Ji),i[n].setFromProjectionMatrix(Gh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Ji),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Na=class extends Un{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vh=new jt,$c=new fr,da=new bi,fa=new k,is=class extends Ie{constructor(t=new Ee,e=new Na){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(n),da.radius+=r,t.ray.intersectsSphere(da)===!1)return;Vh.copy(n).invert(),$c.copy(t.ray).applyMatrix4(Vh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let v=f,_=p;v<_;v++){let m=l.getX(v);fa.fromBufferAttribute(d,m),Hh(fa,m,c,n,t,e,this)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,_=p;v<_;v++)fa.fromBufferAttribute(d,v),Hh(fa,v,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hh(s,t,e,i,n,r,a){let o=$c.distanceSqToPoint(s);if(o<e){let c=new k;$c.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var pr=class extends di{constructor(t=[],e=rs,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var fi=class extends di{constructor(t,e,i=$e,n,r,a,o=Ke,c=Ke,l,h=bn,d=1){if(h!==bn&&h!==_n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mr=class extends fi{constructor(t,e=$e,i=rs,n,r,a=Ke,o=Ke,c,l=bn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},gr=class extends di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class s extends Ee{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,p=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,n,a,2),v("x","z","y",1,-1,t,i,-e,n,a,3),v("x","y","z",1,-1,t,e,i,n,r,4),v("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function v(_,m,u,g,y,x,S,M,b,w,R){let E=x/b,C=S/w,I=x/2,N=S/2,P=M/2,O=b+1,B=w+1,U=0,et=0,q=new k;for(let Z=0;Z<B;Z++){let Y=Z*C-N;for(let St=0;St<O;St++){let Ut=St*E-I;q[_]=Ut*g,q[m]=Y*y,q[u]=P,l.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[u]=M>0?1:-1,h.push(q.x,q.y,q.z),d.push(St/b),d.push(1-Z/w),U+=1}}for(let Z=0;Z<w;Z++)for(let Y=0;Y<b;Y++){let St=f+Y+O*Z,Ut=f+Y+O*(Z+1),Q=f+(Y+1)+O*(Z+1),bt=f+(Y+1)+O*Z;c.push(St,Ut,bt),c.push(Ut,Q,bt),et+=6}o.addGroup(p,et,R),p+=et,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ls=class s extends Ee{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],f=[],p=[],v=0,_=[],m=i/2,u=0;g(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(p,2));function g(){let x=new k,S=new k,M=0,b=(e-t)/i;for(let w=0;w<=r;w++){let R=[],E=w/r,C=E*(e-t)+t;for(let I=0;I<=n;I++){let N=I/n,P=N*c+o,O=Math.sin(P),B=Math.cos(P);S.x=C*O,S.y=-E*i+m,S.z=C*B,d.push(S.x,S.y,S.z),x.set(O,b,B).normalize(),f.push(x.x,x.y,x.z),p.push(N,1-E),R.push(v++)}_.push(R)}for(let w=0;w<n;w++)for(let R=0;R<r;R++){let E=_[R][w],C=_[R+1][w],I=_[R+1][w+1],N=_[R][w+1];(t>0||R!==0)&&(h.push(E,C,N),M+=3),(e>0||R!==r-1)&&(h.push(C,I,N),M+=3)}l.addGroup(u,M,0),u+=M}function y(x){let S=v,M=new Xt,b=new k,w=0,R=x===!0?t:e,E=x===!0?1:-1;for(let I=1;I<=n;I++)d.push(0,m*E,0),f.push(0,E,0),p.push(.5,.5),v++;let C=v;for(let I=0;I<=n;I++){let P=I/n*c+o,O=Math.cos(P),B=Math.sin(P);b.x=R*B,b.y=m*E,b.z=R*O,d.push(b.x,b.y,b.z),f.push(0,E,0),M.x=O*.5+.5,M.y=B*.5*E+.5,p.push(M.x,M.y),v++}for(let I=0;I<n;I++){let N=S+I,P=C+I;x===!0?h.push(P,P+1,N):h.push(P+1,P,N),w+=3}l.addGroup(u,w,x===!0?1:2),u+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vr=class s extends Ee{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),l(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let y=new k,x=new k,S=new k;for(let M=0;M<e.length;M+=3)p(e[M+0],y),p(e[M+1],x),p(e[M+2],S),c(y,x,S,g)}function c(g,y,x,S){let M=S+1,b=[];for(let w=0;w<=M;w++){b[w]=[];let R=g.clone().lerp(x,w/M),E=y.clone().lerp(x,w/M),C=M-w;for(let I=0;I<=C;I++)I===0&&w===M?b[w][I]=R:b[w][I]=R.clone().lerp(E,I/C)}for(let w=0;w<M;w++)for(let R=0;R<2*(M-w)-1;R++){let E=Math.floor(R/2);R%2===0?(f(b[w][E+1]),f(b[w+1][E]),f(b[w][E])):(f(b[w][E+1]),f(b[w+1][E+1]),f(b[w+1][E]))}}function l(g){let y=new k;for(let x=0;x<r.length;x+=3)y.x=r[x+0],y.y=r[x+1],y.z=r[x+2],y.normalize().multiplyScalar(g),r[x+0]=y.x,r[x+1]=y.y,r[x+2]=y.z}function h(){let g=new k;for(let y=0;y<r.length;y+=3){g.x=r[y+0],g.y=r[y+1],g.z=r[y+2];let x=m(g)/2/Math.PI+.5,S=u(g)/Math.PI+.5;a.push(x,1-S)}v(),d()}function d(){for(let g=0;g<a.length;g+=6){let y=a[g+0],x=a[g+2],S=a[g+4],M=Math.max(y,x,S),b=Math.min(y,x,S);M>.9&&b<.1&&(y<.2&&(a[g+0]+=1),x<.2&&(a[g+2]+=1),S<.2&&(a[g+4]+=1))}}function f(g){r.push(g.x,g.y,g.z)}function p(g,y){let x=g*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function v(){let g=new k,y=new k,x=new k,S=new k,M=new Xt,b=new Xt,w=new Xt;for(let R=0,E=0;R<r.length;R+=9,E+=6){g.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),x.set(r[R+6],r[R+7],r[R+8]),M.set(a[E+0],a[E+1]),b.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),S.copy(g).add(y).add(x).divideScalar(3);let C=m(S);_(M,E+0,g,C),_(b,E+2,y,C),_(w,E+4,x,C)}}function _(g,y,x,S){S<0&&g.x===1&&(a[y]=g.x-1),x.x===0&&x.z===0&&(a[y]=S/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function u(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var xn=class s extends vr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var br=class s extends vr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},ke=class s extends Ee{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,d=t/o,f=e/c,p=[],v=[],_=[],m=[];for(let u=0;u<h;u++){let g=u*f-a;for(let y=0;y<l;y++){let x=y*d-r;v.push(x,-g,0),_.push(0,0,1),m.push(y/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let g=0;g<o;g++){let y=g+l*u,x=g+l*(u+1),S=g+1+l*(u+1),M=g+1+l*u;p.push(y,x,M),p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var xr=class s extends Ee{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new k,f=new k,p=[],v=[],_=[],m=[];for(let u=0;u<=i;u++){let g=[],y=u/i,x=a+y*o,S=t*Math.cos(x),M=Math.sqrt(t*t-S*S),b=0;u===0&&a===0?b=.5/e:u===i&&c===Math.PI&&(b=-.5/e);for(let w=0;w<=e;w++){let R=w/e,E=n+R*r;d.x=-M*Math.cos(E),d.y=S,d.z=M*Math.sin(E),v.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(R+b,1-y),g.push(l++)}h.push(g)}for(let u=0;u<i;u++)for(let g=0;g<e;g++){let y=h[u][g+1],x=h[u][g],S=h[u+1][g],M=h[u+1][g+1];(u!==0||a>0)&&p.push(y,x,M),(u!==i-1||c<Math.PI)&&p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new Wt(v,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var yr=class s extends Ee{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],d=[],f=new k,p=new k,v=new k;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let u=0;u<=n;u++){let g=u/n*r;p.x=(t+e*Math.cos(m))*Math.cos(g),p.y=(t+e*Math.cos(m))*Math.sin(g),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),f.x=t*Math.cos(g),f.y=t*Math.sin(g),v.subVectors(p,f).normalize(),h.push(v.x,v.y,v.z),d.push(u/n),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=n;m++){let u=(n+1)*_+m-1,g=(n+1)*(_-1)+m-1,y=(n+1)*(_-1)+m,x=(n+1)*_+m;c.push(u,g,x),c.push(g,y,x)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function cs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Wh(n))n.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Wh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function mi(s){let t={};for(let e=0;e<s.length;e++){let i=cs(s[e]);for(let n in i)t[n]=i[n]}return t}function Wh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Uf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function El(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Nu={clone:cs,merge:mi},zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends Un{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zf,this.fragmentShader=Of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Uf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new le().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fa=class extends ki{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ds=class extends Un{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ua=class extends Un{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ws(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var kn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends kn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-i;break;case Jc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,c=2*i-e;break;case Jc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(i-e)/(n-e),_=v*v,m=_*v,u=-f*m+2*f*_-f*v,g=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*v+1,y=(-1-p)*m+(1.5+p)*_+.5*v,x=p*m-p*_;for(let S=0;S!==o;++S)r[S]=u*a[h+S]+g*a[l+S]+y*a[c+S]+x*a[d+S];return r}},Oa=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},ka=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ba=class extends kn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let v=(i-e)/(n-e),_=1-v;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*v;return r}let f=o*2,p=t-1;for(let v=0;v!==o;++v){let _=a[l+v],m=a[c+v],u=p*f+v*2,g=d[u],y=d[u+1],x=t*f+v*2,S=h[x],M=h[x+1],b=Bf(i,e,g,S,n);r[v]=Fu(b,_,y,M,m)}return r}};function Fu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function kf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Bf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Fu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=kf(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Pi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ws(e,this.TimeBufferType),this.values=ws(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ws(t.times,Array),values:ws(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),pa(t.settings)&&(i.settings={inTangents:ws(t.settings.inTangents,Array),outTangents:ws(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ba(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sr:e=this.InterpolantFactoryMethodDiscrete;break;case Ea:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ft("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;pa(this.settings)&&(qh(this.settings.inTangents,t),qh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;pa(this.settings)&&(Xh(this.settings.inTangents,t),Xh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){zt("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){zt("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&ff(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){zt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===va,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let d=o*i,f=d-i,p=d+i;for(let v=0;v!==i;++v){let _=e[d+v];if(_!==e[f+v]||_!==e[p+v]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,pa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function qh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Xh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ea;var Bn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Bn.prototype.ValueTypeName="bool";Bn.prototype.ValueBufferType=Array;Bn.prototype.DefaultInterpolation=sr;Bn.prototype.InterpolantFactoryMethodLinear=void 0;Bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Ga.prototype.ValueTypeName="color";var Va=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="number";var Ha=class extends kn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)Oe.slerpFlat(r,0,a,l-o,a,l,c);return r}},_r=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};_r.prototype.ValueTypeName="quaternion";_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends Pi{constructor(t,e,i){super(t,e,i)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=sr;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Pi{constructor(t,e,i,n){super(t,e,i,n)}};Wa.prototype.ValueTypeName="vector";var qa=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let p=l[d],v=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uu=new qa,Xa=class{constructor(t){this.manager=t!==void 0?t:Uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Xa.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=new k,ga=new Oe,tn=new k,yn=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,tn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ma,ga,tn),tn.x===1&&tn.y===1&&tn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,tn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Fn=new k,jh=new Xt,Yh=new Xt,Ve=class extends yn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ac*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ra*2*Math.atan(Math.tan(Ac*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,jh,Yh),e.subVectors(Yh,jh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ac*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Vn=class extends yn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Hn=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ts=-90,As=1,Ns=class extends Ie{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ve(Ts,As,t,e);n.layers=this.layers,this.add(n);let r=new Ve(Ts,As,t,e);r.layers=this.layers,this.add(r);let a=new Ve(Ts,As,t,e);a.layers=this.layers,this.add(a);let o=new Ve(Ts,As,t,e);o.layers=this.layers,this.add(o);let c=new Ve(Ts,As,t,e);c.layers=this.layers,this.add(c);let l=new Ve(Ts,As,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===zi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},ja=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Rl="\\[\\]\\.:\\/",Gf=new RegExp("["+Rl+"]","g"),Cl="[^"+Rl+"]",Vf="[^"+Rl.replace("\\.","")+"]",Hf=/((?:WC+[\/:])*)/.source.replace("WC",Cl),Wf=/(WCOD+)?/.source.replace("WCOD",Vf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Cl),Xf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Cl),jf=new RegExp("^"+Hf+Wf+qf+Xf+"$"),Yf=["material","materials","bones","map"],Zc=class{constructor(t,e,i){let n=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gf,"")}static parseTrackName(t){let e=jf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Yf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=Zc;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mx=new Float32Array(1);var Fl=class Fl{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Fl.prototype.isMatrix2=!0;var Qc=Fl;function Pl(s,t,e,i){let n=Kf(i);switch(e){case bl:return s*t;case os:return s*t/n.components*n.byteLength;case eo:return s*t/n.components*n.byteLength;case qn:return s*t*2/n.components*n.byteLength;case io:return s*t*2/n.components*n.byteLength;case xl:return s*t*3/n.components*n.byteLength;case $i:return s*t*4/n.components*n.byteLength;case no:return s*t*4/n.components*n.byteLength;case wr:case Tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ro:case oo:return Math.max(s,16)*Math.max(t,8)/4;case so:case ao:return Math.max(s,8)*Math.max(t,8)/2;case co:case lo:case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ho:case Rr:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Mo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Co:case Po:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lo:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Cr:case No:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kf(s){switch(s){case ii:case pl:return{byteLength:1,components:1};case zs:case ml:case ni:return{byteLength:2,components:1};case Qa:case to:return{byteLength:2,components:4};case $e:case Za:case Bi:return{byteLength:4,components:1};case gl:case vl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function $f(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){let h=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,h);else{d.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<d.length;p++){let v=d[f],_=d[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,v=d.length;p<v;p++){let _=d[p];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qf=`#ifdef USE_ALPHAHASH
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
#endif`,tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ep=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ip=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,np=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,Sp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,Hp=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Wp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,Kp=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Jp=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,om=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ym=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Um=`float getShadowMask() {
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
}`,zm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Vm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zm=`uniform sampler2D t2D;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,ag=`#define DISTANCE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,hg=`uniform vec3 diffuse;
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
}`,ug=`#include <common>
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define MATCAP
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
}`,gg=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,xg=`#define PHONG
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
}`,yg=`#define PHONG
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
}`,_g=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
}`,Mg=`#define TOON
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
}`,wg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Rg=`uniform vec3 color;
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
}`,Cg=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Zf,alphahash_pars_fragment:Qf,alphamap_fragment:tp,alphamap_pars_fragment:ep,alphatest_fragment:ip,alphatest_pars_fragment:np,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:cp,beginnormal_vertex:lp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:dp,clipping_planes_fragment:fp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:vp,color_pars_fragment:bp,color_pars_vertex:xp,color_vertex:yp,common:_p,defaultnormal_vertex:Sp,displacementmap_pars_vertex:Mp,displacementmap_vertex:wp,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Ep,colorspace_pars_fragment:Rp,envmap_fragment:Cp,envmap_common_pars_fragment:Pp,envmap_pars_fragment:Ip,envmap_pars_vertex:Lp,envmap_physical_pars_fragment:Hp,envmap_vertex:Dp,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:Up,fog_pars_fragment:zp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:kp,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Vp,lights_toon_fragment:Wp,lights_toon_pars_fragment:qp,lights_phong_fragment:Xp,lights_phong_pars_fragment:jp,lights_physical_fragment:Yp,lights_physical_pars_fragment:Kp,lights_fragment_begin:Jp,lights_fragment_maps:$p,lights_fragment_end:Zp,lightprobes_pars_fragment:Qp,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:nm,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:cm,metalnessmap_pars_fragment:lm,morphinstance_vertex:hm,morphcolor_vertex:um,morphnormal_vertex:dm,morphtarget_pars_vertex:fm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:vm,normal_pars_vertex:bm,normal_vertex:xm,normalmap_pars_fragment:ym,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:Sm,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:wm,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Em,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Fm,shadowmask_pars_fragment:Um,skinbase_vertex:zm,skinning_pars_vertex:Om,skinning_vertex:km,skinnormal_vertex:Bm,specularmap_fragment:Gm,specularmap_pars_fragment:Vm,tonemapping_fragment:Hm,tonemapping_pars_fragment:Wm,transmission_fragment:qm,transmission_pars_fragment:Xm,uv_pars_fragment:jm,uv_pars_vertex:Ym,uv_vertex:Km,worldpos_vertex:Jm,background_vert:$m,background_frag:Zm,backgroundCube_vert:Qm,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ig,depth_vert:ng,depth_frag:sg,distance_vert:rg,distance_frag:ag,equirect_vert:og,equirect_frag:cg,linedashed_vert:lg,linedashed_frag:hg,meshbasic_vert:ug,meshbasic_frag:dg,meshlambert_vert:fg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:vg,meshnormal_frag:bg,meshphong_vert:xg,meshphong_frag:yg,meshphysical_vert:_g,meshphysical_frag:Sg,meshtoon_vert:Mg,meshtoon_frag:wg,points_vert:Tg,points_frag:Ag,shadow_vert:Eg,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},vt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},cn={basic:{uniforms:mi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:mi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:mi([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:mi([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:mi([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:mi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:mi([vt.points,vt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:mi([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:mi([vt.common,vt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:mi([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:mi([vt.sprite,vt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:mi([vt.common,vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:mi([vt.lights,vt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};cn.physical={uniforms:mi([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Fo={r:0,b:0,g:0},Ig=new jt,rd=new Ot;rd.set(-1,0,0,0,1,0,0,0,1);function Lg(s,t,e,i,n,r){let a=new Yt(0),o=n===!0?0:1,c,l,h=null,d=0,f=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){let x=g.backgroundBlurriness>0;y=t.get(y,x)}return y}function v(g){let y=!1,x=p(g);x===null?m(a,o):x&&x.isColor&&(m(x,1),y=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(g,y){let x=p(y);x&&x.isCubeTexture?(l===void 0&&(l=new he(new On(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:cs(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rd),l.material.toneMapped=ne.getTransfer(x.colorSpace)!==me,(h!==x||d!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new he(new ke(2,2),new ki({name:"BackgroundMaterial",uniforms:cs(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(x.colorSpace)!==me,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,y){g.getRGB(Fo,El(s)),e.buffers.color.setClear(Fo.r,Fo.g,Fo.b,y,r)}function u(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(a,o)},render:v,addToRenderList:_,dispose:u}}function Dg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(C,I,N,P,O){let B=!1,U=d(C,P,N,I);r!==U&&(r=U,l(r.object)),B=p(C,P,N,O),B&&v(C,P,N,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(C,I,N,P),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function d(C,I,N,P){let O=P.wireframe===!0,B=i[I.id];B===void 0&&(B={},i[I.id]=B);let U=C.isInstancedMesh===!0?C.id:0,et=B[U];et===void 0&&(et={},B[U]=et);let q=et[N.id];q===void 0&&(q={},et[N.id]=q);let Z=q[O];return Z===void 0&&(Z=f(c()),q[O]=Z),Z}function f(C){let I=[],N=[],P=[];for(let O=0;O<e;O++)I[O]=0,N[O]=0,P[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:P,object:C,attributes:{},index:null}}function p(C,I,N,P){let O=r.attributes,B=I.attributes,U=0,et=N.getAttributes();for(let q in et)if(et[q].location>=0){let Y=O[q],St=B[q];if(St===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),Y===void 0||Y.attribute!==St||St&&Y.data!==St.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function v(C,I,N,P){let O={},B=I.attributes,U=0,et=N.getAttributes();for(let q in et)if(et[q].location>=0){let Y=B[q];Y===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));let St={};St.attribute=Y,Y&&Y.data&&(St.data=Y.data),O[q]=St,U++}r.attributes=O,r.attributesNum=U,r.index=P}function _(){let C=r.newAttributes;for(let I=0,N=C.length;I<N;I++)C[I]=0}function m(C){u(C,0)}function u(C,I){let N=r.newAttributes,P=r.enabledAttributes,O=r.attributeDivisors;N[C]=1,P[C]===0&&(s.enableVertexAttribArray(C),P[C]=1),O[C]!==I&&(s.vertexAttribDivisor(C,I),O[C]=I)}function g(){let C=r.newAttributes,I=r.enabledAttributes;for(let N=0,P=I.length;N<P;N++)I[N]!==C[N]&&(s.disableVertexAttribArray(N),I[N]=0)}function y(C,I,N,P,O,B,U){U===!0?s.vertexAttribIPointer(C,I,N,O,B):s.vertexAttribPointer(C,I,N,P,O,B)}function x(C,I,N,P){_();let O=P.attributes,B=N.getAttributes(),U=I.defaultAttributeValues;for(let et in B){let q=B[et];if(q.location>=0){let Z=O[et];if(Z===void 0&&(et==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),et==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),Z!==void 0){let Y=Z.normalized,St=Z.itemSize,Ut=t.get(Z);if(Ut===void 0)continue;let Q=Ut.buffer,bt=Ut.type,wt=Ut.bytesPerElement,Lt=bt===s.INT||bt===s.UNSIGNED_INT||Z.gpuType===Za;if(Z.isInterleavedBufferAttribute){let xt=Z.data,Ht=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Fe=Z.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Nt=0;Nt<q.locationSize;Nt++)u(q.location+Nt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Nt=0;Nt<q.locationSize;Nt++)m(q.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let Nt=0;Nt<q.locationSize;Nt++)y(q.location+Nt,St/q.locationSize,bt,Y,Ht*wt,(Fe+St/q.locationSize*Nt)*wt,Lt)}else{if(Z.isInstancedBufferAttribute){for(let xt=0;xt<q.locationSize;xt++)u(q.location+xt,Z.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let xt=0;xt<q.locationSize;xt++)m(q.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Q);for(let xt=0;xt<q.locationSize;xt++)y(q.location+xt,St/q.locationSize,bt,Y,St*wt,St/q.locationSize*xt*wt,Lt)}}else if(U!==void 0){let Y=U[et];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(q.location,Y);break;case 3:s.vertexAttrib3fv(q.location,Y);break;case 4:s.vertexAttrib4fv(q.location,Y);break;default:s.vertexAttrib1fv(q.location,Y)}}}}g()}function S(){R();for(let C in i){let I=i[C];for(let N in I){let P=I[N];for(let O in P){let B=P[O];for(let U in B)h(B[U].object),delete B[U];delete P[O]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let N in I){let P=I[N];for(let O in P){let B=P[O];for(let U in B)h(B[U].object),delete B[U];delete P[O]}}delete i[C.id]}function b(C){for(let I in i){let N=i[I];for(let P in N){let O=N[P];if(O[C.id]===void 0)continue;let B=O[C.id];for(let U in B)h(B[U].object),delete B[U];delete O[C.id]}}}function w(C){for(let I in i){let N=i[I],P=C.isInstancedMesh===!0?C.id:0,O=N[P];if(O!==void 0){for(let B in O){let U=O[B];for(let et in U)h(U[et].object),delete U[et];delete O[B]}delete N[P],Object.keys(N).length===0&&delete i[I]}}}function R(){E(),a=!0,r!==n&&(r=n,l(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function Ng(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let f=0;for(let p=0;p<h;p++)f+=l[p];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(b){return!(b!==$i&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let w=b===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ii&&b!==Bi&&!w&&i.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Ft("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),u=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:x,maxSamples:S,samples:M}}function Ug(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Yi,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||n;return n=f,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){let v=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=s.get(d);if(!n||v===null||v.length===0||r&&!m)r?h(null):l();else{let g=r?0:i,y=g*4,x=u.clippingState||null;c.value=x,x=h(v,f,y,p);for(let S=0;S!==y;++S)x[S]=e[S];u.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,p,v){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,v!==!0||m===null){let u=p+_*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<u)&&(m=new Float32Array(u));for(let y=0,x=p;y!==_;++y,x+=4)a.copy(d[y]).applyMatrix4(g,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Dr=class extends xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new pr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new On(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:ns});r.uniforms.tEquirect.value=e;let a=new he(n,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Je),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},zu=256,zg=3,Og=20,ad=256,od=16,kg=3,Bg=new k,Gg=new Yt,zo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new he(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Bg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(Gg));let m=new Ns(i,n,h);return m.position.copy(o),m.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=v,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ku(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zu,Lu(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Us?this._setSize(t.image.length===0?zu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ou(t,!1,!1),i=Math.log2(t)-zg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ou(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rs||t.mapping===Us?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ku()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Vg(),this._integrationMaterial=Hg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-kg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Ou(s,t,e){return new Dr(s,{minFilter:pi,generateMipmaps:t,type:ni,colorSpace:rr,depthBuffer:e})}function Nr(s,t,e){return new ki({name:s,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:xi,blending:ns,depthTest:!1,depthWrite:!1})}function Vg(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function Hg(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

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
	`)}function Wg(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Og}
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
	`)}function ku(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bu(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Ka||p===Ja)if(t.has(f)){let v=t.get(f).texture;return o(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let _=new Dr(v.height);return _.fromEquirectangularTexture(s,f),t.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,v=p===Ka||p===Ja,_=p===rs||p===Us;if(v||_){let m=e.get(f),u=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==u)return i===null&&(i=new zo(s)),m=v?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let g=f.image;return v&&g&&g.height>0||_&&g&&c(g)?(i===null&&(i=new zo(s)),m=v?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,p){return p===Ka?f.mapping=rs:p===Ja&&(f.mapping=Us),f}function c(f){let p=0,v=6;for(let _=0;_<v;_++)f[_]!==void 0&&p++;return p===v}function l(f){let p=f.target;p.removeEventListener("dispose",l);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Xg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&nr("WebGLRenderer: "+i+" extension not supported."),n}}}function jg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(v=>delete n[v]);function o(v){c(v.target)}function c(v){v.index!==null&&t.remove(v.index);for(let m in v.attributes)t.remove(v.attributes[m]);v.removeEventListener("dispose",o),delete n[v.id],a.unregister(v);let _=r.get(v);_&&(t.remove(_),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function l(v,_){return n[_.id]!==void 0||(_.addEventListener("dispose",o),n[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(v){let _=v.attributes;for(let m in _)t.update(_[m],s.ARRAY_BUFFER)}function d(v){let _=v.index,m=v.attributes.position,u=0;if(m===void 0)return;let g=_!==null?_.array.length:m.array.length/3-1,y=m.count>=65535?dr:ur,x=new y(Math.ceil(g/3)*6,1),S=x.array;if(_!==null){let b=_.array;u=_.version;for(let w=0,R=0;w<g;w+=3){let E=b[w+0],C=b[w+1],I=b[w+2];S[R++]=E,S[R++]=C,S[R++]=C,S[R++]=I,S[R++]=I,S[R++]=E}}else{u=m.version;for(let b=0,w=0;b<g;b+=3){let R=b+0,E=b+1,C=b+2;S[w++]=R,S[w++]=E,S[w++]=E,S[w++]=C,S[w++]=C,S[w++]=R}}x.version=u;let M=r.get(v);M&&t.remove(M),r.set(v,x)}function f(v){let _=r.get(v);if(_){let m=v.index;m!==null&&_.version<m.version&&d(v)}else d(v);return r.get(v)}function p(){for(let v in n){let _=n[v].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:p}}function Yg(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,p){p!==0&&(s.drawElementsInstanced(i,f,r,d*a,p),e.update(f,i,p))}function h(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Kg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Jg(s,t,e){let i=new WeakMap,n=new le;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let R=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],u=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;p===!0&&(y=1),v===!0&&(y=2),_===!0&&(y=3);let x=o.attributes.position.count*y,S=1;x>t.maxTextureSize&&(S=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*S*4*d),b=new lr(M,x,S,d);b.type=Bi,b.needsUpdate=!0;let w=y*4;for(let E=0;E<d;E++){let C=m[E],I=u[E],N=g[E],P=x*S*4*E;for(let O=0;O<C.count;O++){let B=O*w;p===!0&&(n.fromBufferAttribute(C,O),M[P+B+0]=n.x,M[P+B+1]=n.y,M[P+B+2]=n.z,M[P+B+3]=0),v===!0&&(n.fromBufferAttribute(I,O),M[P+B+4]=n.x,M[P+B+5]=n.y,M[P+B+6]=n.z,M[P+B+7]=0),_===!0&&(n.fromBufferAttribute(N,O),M[P+B+8]=n.x,M[P+B+9]=n.y,M[P+B+10]=n.z,M[P+B+11]=N.itemSize===4?n.w:1)}}f={count:d,texture:b,size:new Xt(x,S)},i.set(o,f),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let v=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",v),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function $g(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,d=l.geometry,f=t.get(l,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Zg={[al]:"LINEAR_TONE_MAPPING",[ol]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[ll]:"ACES_FILMIC_TONE_MAPPING",[ul]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[hl]:"CUSTOM_TONE_MAPPING"};function Qg(s,t,e,i,n,r){let a=new xe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Ee;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let d=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new he(h,d),p=new Vn(-1,1,1,-1,0,1),v=null,_=null,m=!1,u,g=null,y=[],x=!1;this.setSize=function(S,M){a.setSize(S,M),o!==null&&o.setSize(S,M),c!==null&&c.setSize(S,M);for(let b=0;b<y.length;b++){let w=y[b];w.setSize&&w.setSize(S,M)}},this.setEffects=function(S){y=S,x=y.length>0&&y[0].isRenderPass===!0;let M=a.width,b=a.height;y.length>0&&o===null&&(o=new xe(M,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}),c=new xe(M,b,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&y.some(R=>R.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new fi(M,b),r===!0&&(l.format=_n,l.type=as)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let R=0;R<y.length;R++){let E=y[R];E.setSize&&E.setSize(M,b),w&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(S,M){if(m||S.toneMapping===an&&y.length===0)return!1;if(g=M,M!==null){let b=M.width,w=M.height;(a.width!==b||a.height!==w)&&this.setSize(b,w)}return x===!1&&S.setRenderTarget(a),u=S.toneMapping,S.toneMapping=an,!0},this.hasRenderPass=function(){return x},this.end=function(S,M){S.toneMapping=u,m=!0;let b=a,w=o;for(let R=0;R<y.length;R++){let E=y[R];E.enabled!==!1&&(E.render(S,w,b,M),E.needsSwap!==!1&&(b=w,w=w===o?c:o))}if(v!==S.outputColorSpace||_!==S.toneMapping){v=S.outputColorSpace,_=S.toneMapping,d.defines={},ne.getTransfer(v)===me&&(d.defines.SRGB_TRANSFER="");let R=Zg[_];R&&(d.defines[R]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,S.setRenderTarget(g),S.render(f,p),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var cd=new di,ld=new fi(1,1),hd=new mr(1),ud=new lr,dd=new Ia,fd=new pr,Gu=[],Vu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),qu=new Float32Array(4);function Bs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Gu[n];if(r===void 0&&(r=new Float32Array(n),Gu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function He(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function We(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Oo(s,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function t0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function e0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2fv(this.addr,t),We(e,t)}}function i0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;s.uniform3fv(this.addr,t),We(e,t)}}function n0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4fv(this.addr,t),We(e,t)}}function s0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;qu.set(i),s.uniformMatrix2fv(this.addr,!1,qu),We(e,i)}}function r0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Wu.set(i),s.uniformMatrix3fv(this.addr,!1,Wu),We(e,i)}}function a0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Hu.set(i),s.uniformMatrix4fv(this.addr,!1,Hu),We(e,i)}}function o0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function c0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2iv(this.addr,t),We(e,t)}}function l0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3iv(this.addr,t),We(e,t)}}function h0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4iv(this.addr,t),We(e,t)}}function u0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function d0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;s.uniform2uiv(this.addr,t),We(e,t)}}function f0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;s.uniform3uiv(this.addr,t),We(e,t)}}function p0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;s.uniform4uiv(this.addr,t),We(e,t)}}function ko(s){return s.version===0&&(s.compareFunction=Ml,s.needsUpdate=!0),s}function m0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ko(ld):r=cd,e.setTexture2D(t||r,n)}function g0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||dd,n)}function v0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ko(hd):r=fd,e.setTextureCube(t||r,n)}function b0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ud,n)}function x0(s){switch(s){case 5126:return t0;case 35664:return e0;case 35665:return i0;case 35666:return n0;case 35674:return s0;case 35675:return r0;case 35676:return a0;case 5124:case 35670:return o0;case 35667:case 35671:return c0;case 35668:case 35672:return l0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return v0;case 36289:case 36303:case 36311:case 36292:return b0}}function y0(s,t){s.uniform1fv(this.addr,t)}function _0(s,t){let e=Bs(t,this.size,2);s.uniform2fv(this.addr,e)}function S0(s,t){let e=Bs(t,this.size,3);s.uniform3fv(this.addr,e)}function M0(s,t){let e=Bs(t,this.size,4);s.uniform4fv(this.addr,e)}function w0(s,t){let e=Bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function T0(s,t){let e=Bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function A0(s,t){let e=Bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function E0(s,t){s.uniform1iv(this.addr,t)}function R0(s,t){s.uniform2iv(this.addr,t)}function C0(s,t){s.uniform3iv(this.addr,t)}function P0(s,t){s.uniform4iv(this.addr,t)}function I0(s,t){s.uniform1uiv(this.addr,t)}function L0(s,t){s.uniform2uiv(this.addr,t)}function D0(s,t){s.uniform3uiv(this.addr,t)}function N0(s,t){s.uniform4uiv(this.addr,t)}function F0(s,t,e){let i=this.cache,n=t.length,r=Oo(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ko(ld):a=cd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function U0(s,t,e){let i=this.cache,n=t.length,r=Oo(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||dd,r[a])}function z0(s,t,e){let i=this.cache,n=t.length,r=Oo(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ko(hd):a=fd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function O0(s,t,e){let i=this.cache,n=t.length,r=Oo(e,n);He(i,r)||(s.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ud,r[a])}function k0(s){switch(s){case 5126:return y0;case 35664:return _0;case 35665:return S0;case 35666:return M0;case 35674:return w0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return E0;case 35667:case 35671:return R0;case 35668:case 35672:return C0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return F0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return z0;case 36289:case 36303:case 36311:case 36292:return O0}}var Ol=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=x0(e.type)}},kl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k0(e.type)}},Bl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Ul=/(\w+)(\])?(\[|\.)?/g;function Xu(s,t){s.seq.push(t),s.map[t.id]=t}function B0(s,t,e){let i=s.name,n=i.length;for(Ul.lastIndex=0;;){let r=Ul.exec(i),a=Ul.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){Xu(e,l===void 0?new Ol(o,s,t):new kl(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Bl(o),Xu(e,d)),e=d}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);B0(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ju(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var G0=37297,V0=0;function H0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Yu=new Ot;function W0(s){ne._getMatrix(Yu,ne.workingColorSpace,s);let t=`mat3( ${Yu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case ar:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ku(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+H0(s.getShaderSource(t),o)}else return r}function q0(s,t){let e=W0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X0={[al]:"Linear",[ol]:"Reinhard",[cl]:"Cineon",[ll]:"ACESFilmic",[ul]:"AgX",[dl]:"Neutral",[hl]:"Custom"};function j0(s,t){let e=X0[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Uo=new k;function Y0(){ne.getLuminanceCoefficients(Uo);let s=Uo.x.toFixed(4),t=Uo.y.toFixed(4),e=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function J0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Lr(s){return s!==""}function Ju(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $u(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gl(s){return s.replace(Z0,Q0)}function Q0(s,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Gl(e)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(s){return s.replace(tv,ev)}function ev(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Qu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var iv={[Sr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function nv(s){return iv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sv={[Us]:"ENVMAP_MODE_REFRACTION"};function rv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var av={[rl]:"ENVMAP_BLENDING_MULTIPLY",[gu]:"ENVMAP_BLENDING_MIX",[vu]:"ENVMAP_BLENDING_ADD"};function ov(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":av[s.combine]||"ENVMAP_BLENDING_NONE"}function cv(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=nv(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=rv(e),d=ov(e),f=K0(e),p=J0(r),v=n.createProgram(),_,m,u=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Lr).join(`
`),m.length>0&&(m+=`
`)):(_=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),m=[Qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==an?"#define TONE_MAPPING":"",e.toneMapping!==an?$t.tonemapping_pars_fragment:"",e.toneMapping!==an?j0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,q0("linearToOutputTexel",e.outputColorSpace),Y0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Lr).join(`
`)),a=Gl(a),a=Ju(a,e),a=$u(a,e),o=Gl(o),o=Ju(o,e),o=$u(o,e),a=Zu(a),o=Zu(o),e.isRawShaderMaterial!==!0&&(u=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=u+_+a,y=u+m+o,x=ju(n,n.VERTEX_SHADER,g),S=ju(n,n.FRAGMENT_SHADER,y);n.attachShader(v,x),n.attachShader(v,S),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function M(E){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(x)||"",N=n.getShaderInfoLog(S)||"",P=C.trim(),O=I.trim(),B=N.trim(),U=!0,et=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(U=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,x,S);else{let q=Ku(n,x,"vertex"),Z=Ku(n,S,"fragment");zt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+q+`
`+Z)}else P!==""?Ft("WebGLProgram: Program Info Log:",P):(O===""||B==="")&&(et=!1);et&&(E.diagnostics={runnable:U,programLog:P,vertexShader:{log:O,prefix:_},fragmentShader:{log:B,prefix:m}})}n.deleteShader(x),n.deleteShader(S),b=new Os(n,v),w=$0(n,v)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(v,G0)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=V0++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=x,this.fragmentShader=S,this}var lv=0,Vl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hl(t),e.set(t,i)),i}},Hl=class{constructor(t){this.id=lv++,this.code=t,this.usedTimes=0}};function hv(s){return s===qn||s===Rr||s===Cr}function uv(s,t,e,i,n,r){let a=new hr,o=new Vl,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){return c.add(b),b===0?"uv":`uv${b}`}function v(b,w,R,E,C,I){let N=E.fog,P=C.geometry,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?E.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,U=t.get(b.envMap||O,B),et=f[b.type],q=i.precision;b.precision!==null&&(q=i.getMaxPrecision(b.precision),q!==b.precision&&Ft("WebGLProgram.getParameters:",b.precision,"not supported, using",q,"instead."));let Z=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=Z!==void 0?Z.length:0,St=0;P.morphAttributes.position!==void 0&&(St=1),P.morphAttributes.normal!==void 0&&(St=2),P.morphAttributes.color!==void 0&&(St=3);let Ut,Q,bt,wt;if(et){let gt=cn[et];Ut=gt.vertexShader,Q=gt.fragmentShader}else{Ut=b.vertexShader,Q=b.fragmentShader;let gt=o.getVertexShaderStage(b),be=o.getFragmentShaderStage(b);o.update(b,gt,be),bt=gt.id,wt=be.id}let Lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Ht=C.isInstancedMesh===!0,Fe=C.isBatchedMesh===!0,Nt=!!b.map,ve=!!b.matcap,ye=!!U,te=ye&&U.isPMREMTexture===!0,Qe=!!b.aoMap,Be=!!b.lightMap,_i=!!b.bumpMap&&b.wireframe===!1,Ce=!!b.normalMap,Qi=!!b.displacementMap,qe=!!b.emissiveMap,Li=!!b.metalnessMap,Di=!!b.roughnessMap,Ni=b.anisotropy>0,z=b.clearcoat>0,Fi=b.diffuseRoughness>0,Te=b.dispersion>0,Ae=b.retroreflectivity>0,mt=b.iridescence>0,Ge=b.sheen>0,Dt=b.transmission>0,kt=Ni&&!!b.anisotropyMap,L=z&&!!b.clearcoatMap,T=z&&!!b.clearcoatNormalMap,V=z&&!!b.clearcoatRoughnessMap,rt=Fi&&!!b.diffuseRoughnessMap,it=mt&&!!b.iridescenceMap,ct=mt&&!!b.iridescenceThicknessMap,ft=Ge&&!!b.sheenColorMap,J=Ge&&!!b.sheenRoughnessMap,$=!!b.specularMap,ht=!!b.specularColorMap,D=!!b.specularIntensityMap,tt=Dt&&!!b.transmissionMap,j=Dt&&!!b.thicknessMap,ut=!!b.gradientMap,ot=!!b.alphaMap,lt=b.alphaTest>0,Ct=!!b.alphaHash,Jt=!!b.extensions,at=an;b.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(at=s.toneMapping);let It=te?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,qt={shaderID:et,shaderType:b.type,shaderName:b.name,vertexShader:Ut,fragmentShader:Q,defines:b.defines,customVertexShaderID:bt,customFragmentShaderID:wt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:q,batching:Fe,batchingColor:Fe&&C._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&C.instanceColor!==null,instancingMorph:Ht&&C.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Nt,matcap:ve,envMap:ye,envMapMode:ye&&U.mapping,envMapPMREM:te,envMapMaxLod:te?It.length-1:null,envMapSize:te?It[0].width:null,aoMap:Qe,lightMap:Be,bumpMap:_i,normalMap:Ce,displacementMap:Qi,emissiveMap:qe,normalMapObjectSpace:Ce&&b.normalMapType===yu,normalMapTangentSpace:Ce&&b.normalMapType===yl,packedNormalMap:Ce&&b.normalMapType===yl&&hv(b.normalMap.format),metalnessMap:Li,roughnessMap:Di,anisotropy:Ni,anisotropyMap:kt,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Fi,diffuseRoughnessMap:rt,dispersion:Te,retroreflection:Ae,iridescence:mt,iridescenceMap:it,iridescenceThicknessMap:ct,sheen:Ge,sheenColorMap:ft,sheenRoughnessMap:J,specularMap:$,specularColorMap:ht,specularIntensityMap:D,transmission:Dt,transmissionMap:tt,thicknessMap:j,gradientMap:ut,opaque:b.transparent===!1&&b.blending===Wn&&b.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Ct,combine:b.combine,mapUv:Nt&&p(b.map.channel),aoMapUv:Qe&&p(b.aoMap.channel),lightMapUv:Be&&p(b.lightMap.channel),bumpMapUv:_i&&p(b.bumpMap.channel),normalMapUv:Ce&&p(b.normalMap.channel),displacementMapUv:Qi&&p(b.displacementMap.channel),emissiveMapUv:qe&&p(b.emissiveMap.channel),metalnessMapUv:Li&&p(b.metalnessMap.channel),roughnessMapUv:Di&&p(b.roughnessMap.channel),anisotropyMapUv:kt&&p(b.anisotropyMap.channel),clearcoatMapUv:L&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:J&&p(b.sheenRoughnessMap.channel),specularMapUv:$&&p(b.specularMap.channel),specularColorMapUv:ht&&p(b.specularColorMap.channel),specularIntensityMapUv:D&&p(b.specularIntensityMap.channel),transmissionMapUv:tt&&p(b.transmissionMap.channel),thicknessMapUv:j&&p(b.thicknessMap.channel),alphaMapUv:ot&&p(b.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ce||Ni),vertexNormals:!!P.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Nt||ot),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||P.attributes.normal===void 0&&Ce===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:St,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Nt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===me,decodeVideoTextureEmissive:qe&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===me,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qt,flipSided:b.side===xi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Jt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&b.extensions.multiDraw===!0||Fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function _(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(m(w,b),u(w,b),w.push(s.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function m(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapPMREM),b.push(w.envMapMaxLod),b.push(w.envMapSize),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.diffuseRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.numSunLights),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numSunLightShadows),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.numLightProbeGrids),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function u(b,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function g(b){let w=f[b.type],R;if(w){let E=cn[w];R=Nu.clone(E.uniforms)}else R=b.uniforms;return R}function y(b,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new cv(s,w,b,n),l.push(R),h.set(w,R)),R}function x(b){if(--b.usedTimes===0){let w=l.indexOf(b);l[w]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:g,acquireProgram:y,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:M}}function dv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function fv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ed(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,v,_,m,u){let g=s[t];return g===void 0?(g={id:f.id,object:f,geometry:p,material:v,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:u},s[t]=g):(g.id=f.id,g.object=f,g.geometry=p,g.material=v,g.materialVariant=a(f),g.groupOrder=_,g.renderOrder=f.renderOrder,g.z=m,g.group=u),t++,g}function c(f,p,v,_,m,u,g){g.reversedDepth===!0&&(m=-m);let y=o(f,p,v,_,m,u);v.transmission>0?i.push(y):v.transparent===!0?n.push(y):e.push(y)}function l(f,p,v,_,m,u){let g=o(f,p,v,_,m,u);v.transmission>0?i.unshift(g):v.transparent===!0?n.unshift(g):e.unshift(g)}function h(f,p){e.length>1&&e.sort(f||fv),i.length>1&&i.sort(p||td),n.length>1&&n.sort(p||td)}function d(){for(let f=t,p=s.length;f<p;f++){let v=s[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:d,sort:h}}function pv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ed,s.set(i,[a])):n>=r.length?(a=new ed,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function mv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Yt};break;case"SpotLight":e={position:new k,direction:new k,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function gv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var vv=0;function bv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xv(s){let t=new mv,e=gv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let n=new k,r=new jt,a=new jt;function o(l){let h=0,d=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,v=0,_=0,m=0,u=0,g=0,y=0,x=0,S=0,M=0,b=0,w=0,R=0,E=0;l.sort(bv);for(let I=0,N=l.length;I<N;I++){let P=l[I],O=P.color,B=P.intensity,U=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===qn?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=O.r*B,d+=O.g*B,f+=O.b*B;else if(P.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(P.sh.coefficients[q],B);E++}else if(P.isSunLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,Y=e.get(P);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[v]=Y,i.sunShadowMap[v]=et;let St=Z.getViewportCount();for(let Ut=0;Ut<St;Ut++)i.sunShadowMatrix[_+Ut]=Z.getMatrix(Ut),i.sunShadowCascade[_+Ut]=Z._cascadeData[Ut];_+=St,v++}i.sun[p]=q,p++}else if(P.isDirectionalLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let Z=P.shadow,Y=e.get(P);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=et,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=q,m++}else if(P.isSpotLight){let q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(O).multiplyScalar(B),q.distance=U,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,i.spot[g]=q;let Z=P.shadow;if(P.map&&(i.spotLightMap[w]=P.map,w++,Z.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[g]=Z.matrix,P.castShadow){let Y=e.get(P);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,i.spotShadow[g]=Y,i.spotShadowMap[g]=et,b++}g++}else if(P.isRectAreaLight){let q=t.get(P);q.color.copy(O).multiplyScalar(B),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=q,y++}else if(P.isPointLight){let q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){let Z=P.shadow,Y=e.get(P);Y.shadowIntensity=Z.intensity,Y.shadowBias=Z.bias,Y.shadowNormalBias=Z.normalBias,Y.shadowRadius=Z.radius,Y.shadowMapSize=Z.mapSize,Y.shadowCameraNear=Z.camera.near,Y.shadowCameraFar=Z.camera.far,i.pointShadow[u]=Y,i.pointShadowMap[u]=et,i.pointShadowMatrix[u]=P.shadow.matrix,M++}i.point[u]=q,u++}else if(P.isHemisphereLight){let q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(B),q.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[x]=q,x++}}y>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==u||C.spotLength!==g||C.rectAreaLength!==y||C.hemiLength!==x||C.numSunShadows!==v||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==b||C.numSpotMaps!==w||C.numLightProbes!==E)&&(i.sun.length=p,i.directional.length=m,i.spot.length=g,i.rectArea.length=y,i.point.length=u,i.hemi.length=x,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+w-R,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=E,C.sunLength=p,C.directionalLength=m,C.pointLength=u,C.spotLength=g,C.rectAreaLength=y,C.hemiLength=x,C.numSunShadows=v,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=b,C.numSpotMaps=w,C.numLightProbes=E,i.version=vv++)}function c(l,h){let d=0,f=0,p=0,v=0,_=0,m=0,u=h.matrixWorldInverse;for(let g=0,y=l.length;g<y;g++){let x=l[g];if(x.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(u),d++}else if(x.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(u),f++}else if(x.isSpotLight){let S=i.spot[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(u),S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(u),v++}else if(x.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(u),a.identity(),r.copy(x.matrixWorld),r.premultiply(u),a.extractRotation(r),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(u),p++}else if(x.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(u),m++}}}return{setup:o,setupView:c,state:i}}function id(s){let t=new xv(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function c(){t.setup(e),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function yv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new id(s),t.set(n,[o])):r>=a.length?(o=new id(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],wv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],nd=new jt,Ir=new k,zl=new k;function Tv(s,t,e){let i=new Ji,n=new Xt,r=new Xt,a=new le,o=new Ds,c=new Ua,l={},h=e.maxTextureSize,d={[rn]:xi,[xi]:rn,[Qt]:Qt},f=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:_v,fragmentShader:Sv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ee;v.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new he(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sr;let u=this.type;this.render=function(M,b,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===$h&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sr);let R=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),I=s.state;I.setBlending(ns),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=u!==this.type;N&&b.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(O=>O.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,O=M.length;P<O;P++){let B=M[P],U=B.shadow;if(U===void 0){Ft("WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);let et=U.getFrameExtents();n.multiply(et),r.copy(U.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,U.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,U.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(U.camera._reversedDepth=q,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Fs){if(B.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new xe(n.x,n.y,{format:qn,type:ni,minFilter:Je,magFilter:Je,generateMipmaps:!1}),U.map.texture.name=B.name+".shadowMap",U.map.depthTexture=new fi(n.x,n.y,Bi),U.map.depthTexture.name=B.name+".shadowMapDepth",U.map.depthTexture.format=bn,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ke,U.map.depthTexture.magFilter=Ke}else B.isPointLight?(U.map=new Dr(n.x),U.map.depthTexture=new mr(n.x,$e)):(U.map=new xe(n.x,n.y),U.map.depthTexture=new fi(n.x,n.y,$e)),U.map.depthTexture.name=B.name+".shadowMap",U.map.depthTexture.format=bn,this.type===Sr?(U.map.depthTexture.compareFunction=q?Sl:_l,U.map.depthTexture.minFilter=Je,U.map.depthTexture.magFilter=Je):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ke,U.map.depthTexture.magFilter=Ke);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();B.isPointLight!==!0&&U.updateMatrices(B,w);let Y=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:w.layers;for(let St=0;St<Z;St++){let Ut=U.getCamera(St);if(B.isPointLight){let Q=U.camera,bt=U.matrix,wt=B.distance||Q.far;wt!==Q.far&&(Q.far=wt,Q.updateProjectionMatrix()),Ir.setFromMatrixPosition(B.matrixWorld),Q.position.copy(Ir),zl.copy(Q.position),zl.add(Mv[St]),Q.up.copy(wv[St]),Q.lookAt(zl),Q.updateMatrixWorld(),bt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),nd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),U._frustum.setFromProjectionMatrix(nd,Q.coordinateSystem,Q.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)s.setRenderTarget(U.map,St),s.clear();else{St===0&&(s.setRenderTarget(U.map),s.clear());let Q=U.getViewport(St);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(a)}i=U.getFrustum(St),x(b,w,Ut,B,Y,this.type)}U.isPointLightShadow!==!0&&this.type===Fs&&g(U,w),U.needsUpdate=!1}u=this.type,m.needsUpdate=!1,s.setRenderTarget(R,E,C)};function g(M,b){let w=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new xe(n.x,n.y,{format:qn,type:ni}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(b,null,w,f,_,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(b,null,w,p,_,null)}function y(M,b,w,R){let E=null,C=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)E=C;else if(E=w.isPointLight===!0?c:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=E.uuid,N=b.uuid,P=l[I];P===void 0&&(P={},l[I]=P);let O=P[N];O===void 0&&(O=E.clone(),P[N]=O,b.addEventListener("dispose",S)),E=O}if(E.visible=b.visible,E.wireframe=b.wireframe,R===Fs?E.side=b.shadowSide!==null?b.shadowSide:b.side:E.side=b.shadowSide!==null?b.shadowSide:d[b.side],E.alphaMap=b.alphaMap,E.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,E.map=b.map,E.clipShadows=b.clipShadows,E.clippingPlanes=b.clippingPlanes,E.clipIntersection=b.clipIntersection,E.displacementMap=b.displacementMap,E.displacementScale=b.displacementScale,E.displacementBias=b.displacementBias,E.wireframeLinewidth=b.wireframeLinewidth,E.linewidth=b.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=s.properties.get(E);I.light=w}return E}function x(M,b,w,R,E,C){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Fs)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let P=t.update(M),O=M.material;if(Array.isArray(O)){let B=P.groups;for(let U=0,et=B.length;U<et;U++){let q=B[U],Z=O[q.materialIndex];if(Z&&Z.visible){let Y=y(M,Z,R,C);M.onBeforeShadow(s,M,b,w,P,Y,q),s.renderBufferDirect(w,null,P,Y,M,q),M.onAfterShadow(s,M,b,w,P,Y,q)}}}else if(O.visible){let B=y(M,O,R,C);M.onBeforeShadow(s,M,b,w,P,B,null),s.renderBufferDirect(w,null,P,B,M,null),M.onAfterShadow(s,M,b,w,P,B,null)}}let N=M.children;for(let P=0,O=N.length;P<O;P++)x(N[P],b,w,R,E,C)}function S(M){M.target.removeEventListener("dispose",S);for(let w in l){let R=l[w],E=M.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Av(s,t){function e(){let D=!1,tt=new le,j=null,ut=new le(0,0,0,0);return{setMask:function(ot){j!==ot&&!D&&(s.colorMask(ot,ot,ot,ot),j=ot)},setLocked:function(ot){D=ot},setClear:function(ot,lt,Ct,Jt,at){at===!0&&(ot*=Jt,lt*=Jt,Ct*=Jt),tt.set(ot,lt,Ct,Jt),ut.equals(tt)===!1&&(s.clearColor(ot,lt,Ct,Jt),ut.copy(tt))},reset:function(){D=!1,j=null,ut.set(-1,0,0,0)}}}function i(){let D=!1,tt=!1,j=null,ut=null,ot=null;return{setReversed:function(lt){if(tt!==lt){let Ct=t.get("EXT_clip_control");lt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),tt=lt;let Jt=ot;ot=null,this.setClear(Jt)}},getReversed:function(){return tt},setTest:function(lt){lt?xt(s.DEPTH_TEST):Ht(s.DEPTH_TEST)},setMask:function(lt){j!==lt&&!D&&(s.depthMask(lt),j=lt)},setFunc:function(lt){if(tt&&(lt=Iu[lt]),ut!==lt){switch(lt){case xa:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case _a:s.depthFunc(s.LESS);break;case Rs:s.depthFunc(s.LEQUAL);break;case Sa:s.depthFunc(s.EQUAL);break;case Ma:s.depthFunc(s.GEQUAL);break;case wa:s.depthFunc(s.GREATER);break;case Ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=lt}},setLocked:function(lt){D=lt},setClear:function(lt){ot!==lt&&(ot=lt,tt&&(lt=1-lt),s.clearDepth(lt))},reset:function(){D=!1,j=null,ut=null,ot=null,tt=!1}}}function n(){let D=!1,tt=null,j=null,ut=null,ot=null,lt=null,Ct=null,Jt=null,at=null;return{setTest:function(It){D||(It?xt(s.STENCIL_TEST):Ht(s.STENCIL_TEST))},setMask:function(It){tt!==It&&!D&&(s.stencilMask(It),tt=It)},setFunc:function(It,qt,gt){(j!==It||ut!==qt||ot!==gt)&&(s.stencilFunc(It,qt,gt),j=It,ut=qt,ot=gt)},setOp:function(It,qt,gt){(lt!==It||Ct!==qt||Jt!==gt)&&(s.stencilOp(It,qt,gt),lt=It,Ct=qt,Jt=gt)},setLocked:function(It){D=It},setClear:function(It){at!==It&&(s.clearStencil(It),at=It)},reset:function(){D=!1,tt=null,j=null,ut=null,ot=null,lt=null,Ct=null,Jt=null,at=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},d={},f={},p=new WeakMap,v=[],_=null,m=!1,u=null,g=null,y=null,x=null,S=null,M=null,b=null,w=new Yt(0,0,0),R=0,E=!1,C=null,I=null,N=null,P=null,O=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,et=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),U=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),U=et>=2);let Z=null,Y={},St=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),Q=new le().fromArray(St),bt=new le().fromArray(Ut);function wt(D,tt,j,ut){let ot=new Uint8Array(4),lt=s.createTexture();s.bindTexture(D,lt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<j;Ct++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(tt,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(tt+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return lt}let Lt={};Lt[s.TEXTURE_2D]=wt(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=wt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=wt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=wt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(Rs),_i(!1),Ce(tl),xt(s.CULL_FACE),Qe(ns);function xt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Ht(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Fe(D,tt){return f[D]!==tt?(s.bindFramebuffer(D,tt),f[D]=tt,D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=tt),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=tt),!0):!1}function Nt(D,tt){let j=v,ut=!1;if(D){j=p.get(tt),j===void 0&&(j=[],p.set(tt,j));let ot=D.textures;if(j.length!==ot.length||j[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Ct=ot.length;lt<Ct;lt++)j[lt]=s.COLOR_ATTACHMENT0+lt;j.length=ot.length,ut=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ut=!0);ut&&s.drawBuffers(j)}function ve(D){return _!==D?(s.useProgram(D),_=D,!0):!1}let ye={[ss]:s.FUNC_ADD,[Qh]:s.FUNC_SUBTRACT,[tu]:s.FUNC_REVERSE_SUBTRACT};ye[eu]=s.MIN,ye[iu]=s.MAX;let te={[nu]:s.ZERO,[su]:s.ONE,[ru]:s.SRC_COLOR,[nl]:s.SRC_ALPHA,[uu]:s.SRC_ALPHA_SATURATE,[lu]:s.DST_COLOR,[ou]:s.DST_ALPHA,[au]:s.ONE_MINUS_SRC_COLOR,[sl]:s.ONE_MINUS_SRC_ALPHA,[hu]:s.ONE_MINUS_DST_COLOR,[cu]:s.ONE_MINUS_DST_ALPHA,[du]:s.CONSTANT_COLOR,[fu]:s.ONE_MINUS_CONSTANT_COLOR,[pu]:s.CONSTANT_ALPHA,[mu]:s.ONE_MINUS_CONSTANT_ALPHA};function Qe(D,tt,j,ut,ot,lt,Ct,Jt,at,It){if(D===ns){m===!0&&(Ht(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),D!==Zh){if(D!==u||It!==E){if((g!==ss||S!==ss)&&(s.blendEquation(s.FUNC_ADD),g=ss,S=ss),It)switch(D){case Wn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFunc(s.ONE,s.ONE);break;case el:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case il:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:zt("WebGLState: Invalid blending: ",D);break}else switch(D){case Wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ii:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case el:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case il:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",D);break}y=null,x=null,M=null,b=null,w.set(0,0,0),R=0,u=D,E=It}return}ot=ot||tt,lt=lt||j,Ct=Ct||ut,(tt!==g||ot!==S)&&(s.blendEquationSeparate(ye[tt],ye[ot]),g=tt,S=ot),(j!==y||ut!==x||lt!==M||Ct!==b)&&(s.blendFuncSeparate(te[j],te[ut],te[lt],te[Ct]),y=j,x=ut,M=lt,b=Ct),(Jt.equals(w)===!1||at!==R)&&(s.blendColor(Jt.r,Jt.g,Jt.b,at),w.copy(Jt),R=at),u=D,E=!1}function Be(D,tt){D.side===Qt?Ht(s.CULL_FACE):xt(s.CULL_FACE);let j=D.side===xi;tt&&(j=!j),_i(j),D.blending===Wn&&D.transparent===!1?Qe(ns):Qe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ut=D.stencilWrite;o.setTest(ut),ut&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function _i(D){C!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),C=D)}function Ce(D){D!==Kh?(xt(s.CULL_FACE),D!==I&&(D===tl?s.cullFace(s.BACK):D===Jh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ht(s.CULL_FACE),I=D}function Qi(D){D!==N&&(U&&s.lineWidth(D),N=D)}function qe(D,tt,j){D?(xt(s.POLYGON_OFFSET_FILL),(P!==tt||O!==j)&&(P=tt,O=j,a.getReversed()&&(tt=-tt,j=-j),s.polygonOffset(tt,j))):Ht(s.POLYGON_OFFSET_FILL)}function Li(D){D?xt(s.SCISSOR_TEST):Ht(s.SCISSOR_TEST)}function Di(D){D===void 0&&(D=s.TEXTURE0+B-1),Z!==D&&(s.activeTexture(D),Z=D)}function Ni(D,tt,j){j===void 0&&(Z===null?j=s.TEXTURE0+B-1:j=Z);let ut=Y[j];ut===void 0&&(ut={type:void 0,texture:void 0},Y[j]=ut),(ut.type!==D||ut.texture!==tt)&&(Z!==j&&(s.activeTexture(j),Z=j),s.bindTexture(D,tt||Lt[D]),ut.type=D,ut.texture=tt)}function z(){let D=Y[Z];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Fi(){try{s.compressedTexImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Te(){try{s.compressedTexImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ae(){try{s.texSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function mt(){try{s.texSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function Ge(){try{s.compressedTexSubImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function Dt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function kt(){try{s.texStorage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function L(){try{s.texStorage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function T(){try{s.texImage2D(...arguments)}catch(D){zt("WebGLState:",D)}}function V(){try{s.texImage3D(...arguments)}catch(D){zt("WebGLState:",D)}}function rt(D){return d[D]!==void 0?d[D]:s.getParameter(D)}function it(D,tt){d[D]!==tt&&(s.pixelStorei(D,tt),d[D]=tt)}function ct(D){Q.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Q.copy(D))}function ft(D){bt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function J(D,tt){let j=l.get(tt);j===void 0&&(j=new WeakMap,l.set(tt,j));let ut=j.get(D);ut===void 0&&(ut=s.getUniformBlockIndex(tt,D.name),s.uniformBlockBinding(tt,ut,ut),j.set(D,ut))}function $(D,tt,j){let ot=l.get(tt).get(D);c[ot]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,j),c[ot]=j)}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},Z=null,Y={},f={},c={},p=new WeakMap,v=[],_=null,m=!1,u=null,g=null,y=null,x=null,S=null,M=null,b=null,w=new Yt(0,0,0),R=0,E=!1,C=null,I=null,N=null,P=null,O=null,Q.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Ht,bindFramebuffer:Fe,drawBuffers:Nt,useProgram:ve,setBlending:Qe,setMaterial:Be,setFlipSided:_i,setCullFace:Ce,setLineWidth:Qi,setPolygonOffset:qe,setScissorTest:Li,activeTexture:Di,bindTexture:Ni,unbindTexture:z,compressedTexImage2D:Fi,compressedTexImage3D:Te,texImage2D:T,texImage3D:V,pixelStorei:it,getParameter:rt,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:kt,texStorage3D:L,texSubImage2D:Ae,texSubImage3D:mt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Dt,scissor:ct,viewport:ft,reset:ht}}function Ev(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap,d=new Set,f,p=new WeakMap,v=new Set,_=new FinalizationRegistry(L=>v.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function u(L,T){return m?new OffscreenCanvas(L,T):cr("canvas")}function g(L,T,V){let rt=1,it=kt(L);if((it.width>V||it.height>V)&&(rt=V/Math.max(it.width,it.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ct=Math.floor(rt*it.width),ft=Math.floor(rt*it.height);f===void 0&&(f=u(ct,ft));let J=T?u(ct,ft):f;return J.width=ct,J.height=ft,J.getContext("2d").drawImage(L,0,0,ct,ft),Ft("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ct+"x"+ft+")."),J}else return"data"in L&&Ft("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),L;return L}function y(L){return L.generateMipmaps}function x(L){s.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(L,T,V,rt,it,ct=!1){if(L!==null){if(s[L]!==void 0)return s[L];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ft;rt&&(ft=t.get("EXT_texture_norm16"),ft||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===s.RED&&(V===s.FLOAT&&(J=s.R32F),V===s.HALF_FLOAT&&(J=s.R16F),V===s.UNSIGNED_BYTE&&(J=s.R8),V===s.UNSIGNED_SHORT&&ft&&(J=ft.R16_EXT),V===s.SHORT&&ft&&(J=ft.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.R8UI),V===s.UNSIGNED_SHORT&&(J=s.R16UI),V===s.UNSIGNED_INT&&(J=s.R32UI),V===s.BYTE&&(J=s.R8I),V===s.SHORT&&(J=s.R16I),V===s.INT&&(J=s.R32I)),T===s.RG&&(V===s.FLOAT&&(J=s.RG32F),V===s.HALF_FLOAT&&(J=s.RG16F),V===s.UNSIGNED_BYTE&&(J=s.RG8),V===s.UNSIGNED_SHORT&&ft&&(J=ft.RG16_EXT),V===s.SHORT&&ft&&(J=ft.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RG8UI),V===s.UNSIGNED_SHORT&&(J=s.RG16UI),V===s.UNSIGNED_INT&&(J=s.RG32UI),V===s.BYTE&&(J=s.RG8I),V===s.SHORT&&(J=s.RG16I),V===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGB8UI),V===s.UNSIGNED_SHORT&&(J=s.RGB16UI),V===s.UNSIGNED_INT&&(J=s.RGB32UI),V===s.BYTE&&(J=s.RGB8I),V===s.SHORT&&(J=s.RGB16I),V===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),V===s.UNSIGNED_INT&&(J=s.RGBA32UI),V===s.BYTE&&(J=s.RGBA8I),V===s.SHORT&&(J=s.RGBA16I),V===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&ft&&(J=ft.RGB16_EXT),V===s.SHORT&&ft&&(J=ft.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let $=ct?ar:ne.getTransfer(it);V===s.FLOAT&&(J=s.RGBA32F),V===s.HALF_FLOAT&&(J=s.RGBA16F),V===s.UNSIGNED_BYTE&&(J=$===me?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ft&&(J=ft.RGBA16_EXT),V===s.SHORT&&ft&&(J=ft.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(L,T){let V;return L?T===null||T===$e||T===as?V=s.DEPTH24_STENCIL8:T===Bi?V=s.DEPTH32F_STENCIL8:T===zs&&(V=s.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$e||T===as?V=s.DEPTH_COMPONENT24:T===Bi?V=s.DEPTH_COMPONENT32F:T===zs&&(V=s.DEPTH_COMPONENT16),V}function w(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ke&&L.minFilter!==Je?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){let T=new WeakRef(L);i.get(L).__ref=T,v.add(T),_.register(L,T,T)}function E(L){let T=i.get(L).__ref;T!==void 0&&(v.delete(T),_.unregister(T))}function C(L){N(L.target)}function I(L){P(L.target)}function N(L){L.removeEventListener("dispose",C),E(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function P(L){L.removeEventListener("dispose",I),E(L),et(L)}function O(){for(let L of v){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):N(T))}v.clear(),d.clear()}function B(L){let T=i.get(L);if(T.__webglInit===void 0)return;let V=L.source,rt=p.get(V);if(rt){let it=rt[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&U(L),Object.keys(rt).length===0&&p.delete(V)}i.remove(L)}function U(L){let T=i.get(L);s.deleteTexture(T.__webglTexture);let V=L.source,rt=p.get(V);delete rt[T.__cacheKey],a.memory.textures--}function et(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=L.depthTexture;if(V&&V.renderTarget===L&&N(V),L.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ct=0;ct<T.__webglFramebuffer[it].length;ct++)s.deleteFramebuffer(T.__webglFramebuffer[it][ct]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=L.textures;for(let it=0,ct=rt.length;it<ct;it++){let ft=i.get(rt[it]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(rt[it])}i.remove(L)}let q=0;function Z(){q=0}function Y(){return q}function St(L){q=L}function Ut(){let L=q;return L>=n.maxTextures&&Ft("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,L}function Q(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function bt(L,T){let V=i.get(L);if(L.isVideoTexture&&Ge(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&V.__version!==L.version){let rt=L.image;if(rt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Be(V,L,T);return}}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function wt(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Be(V,L,T);return}else L.isExternalTexture&&(V.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function Lt(L,T){let V=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){Be(V,L,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function xt(L,T){let V=i.get(L);if(L.version>0&&V.__version!==L.version){_i(V,L,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let Ht={[nn]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[Aa]:s.MIRRORED_REPEAT},Fe={[Ke]:s.NEAREST,[bu]:s.NEAREST_MIPMAP_NEAREST,[Mr]:s.NEAREST_MIPMAP_LINEAR,[Je]:s.LINEAR,[$a]:s.LINEAR_MIPMAP_NEAREST,[pi]:s.LINEAR_MIPMAP_LINEAR},Nt={[Su]:s.NEVER,[Ml]:s.ALWAYS,[Mu]:s.LESS,[_l]:s.LEQUAL,[wu]:s.EQUAL,[Sl]:s.GEQUAL,[Tu]:s.GREATER,[Au]:s.NOTEQUAL};function ve(L,T){if(T.type===Bi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Je||T.magFilter===$a||T.magFilter===Mr||T.magFilter===pi||T.minFilter===Je||T.minFilter===$a||T.minFilter===Mr||T.minFilter===pi)&&Ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,Ht[T.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,Ht[T.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,Ht[T.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,Fe[T.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,Fe[T.minFilter]),T.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Nt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ke||T.minFilter!==Mr&&T.minFilter!==pi||T.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ye(L,T){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),R(T));let rt=T.source,it=p.get(rt);it===void 0&&(it={},p.set(rt,it));let ct=Q(T);if(ct!==L.__cacheKey){it[ct]===void 0&&(it[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[ct].usedTimes++;let ft=it[L.__cacheKey];ft!==void 0&&(it[L.__cacheKey].usedTimes--,ft.usedTimes===0&&U(T)),L.__cacheKey=ct,L.__webglTexture=it[ct].texture}return V}function te(L,T,V){return Math.floor(Math.floor(L/V)/T)}function Qe(L,T,V,rt){let ct=L.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,rt,T.data);else{ct.sort((D,tt)=>D.start-tt.start);let ft=0;for(let D=1;D<ct.length;D++){let tt=ct[ft],j=ct[D],ut=tt.start+tt.count,ot=te(j.start,T.width,4),lt=te(tt.start,T.width,4);j.start<=ut+1&&ot===lt&&te(j.start+j.count-1,T.width,4)===ot?tt.count=Math.max(tt.count,j.start+j.count-tt.start):(++ft,ct[ft]=j)}ct.length=ft+1;let J=e.getParameter(s.UNPACK_ROW_LENGTH),$=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let D=0,tt=ct.length;D<tt;D++){let j=ct[D],ut=Math.floor(j.start/4),ot=Math.ceil(j.count/4),lt=ut%T.width,Ct=Math.floor(ut/T.width),Jt=ot,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,lt,Ct,Jt,at,V,rt,T.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,J),e.pixelStorei(s.UNPACK_SKIP_PIXELS,$),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function Be(L,T,V){let rt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=s.TEXTURE_3D);let it=ye(L,T),ct=T.source;e.bindTexture(rt,L.__webglTexture,s.TEXTURE0+V);let ft=i.get(ct);if(ct.version!==ft.__version||it===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=ne.getPrimaries(ne.workingColorSpace),It=T.colorSpace===Sn?null:ne.getPrimaries(T.colorSpace),qt=T.colorSpace===Sn||at===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let $=g(T.image,!1,n.maxTextureSize);$=Dt(T,$);let ht=r.convert(T.format,T.colorSpace),D=r.convert(T.type),tt=M(T.internalFormat,ht,D,T.normalized,T.colorSpace,T.isVideoTexture);ve(rt,T);let j,ut=T.mipmaps,ot=T.isVideoTexture!==!0,lt=ft.__version===void 0||it===!0,Ct=ct.dataReady,Jt=w(T,$);if(T.isDepthTexture)tt=b(T.format===_n,T.type),lt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,tt,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,tt,$.width,$.height,0,ht,D,null));else if(T.isDataTexture)if(ut.length>0){ot&&lt&&e.texStorage2D(s.TEXTURE_2D,Jt,tt,ut[0].width,ut[0].height);for(let at=0,It=ut.length;at<It;at++)j=ut[at],ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,ht,D,j.data):e.texImage2D(s.TEXTURE_2D,at,tt,j.width,j.height,0,ht,D,j.data);T.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(s.TEXTURE_2D,Jt,tt,$.width,$.height),Ct&&Qe(T,$,ht,D)):e.texImage2D(s.TEXTURE_2D,0,tt,$.width,$.height,0,ht,D,$.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,tt,ut[0].width,ut[0].height,$.depth);for(let at=0,It=ut.length;at<It;at++)if(j=ut[at],T.format!==$i)if(ht!==null)if(ot){if(Ct)if(T.layerUpdates.size>0){let qt=Pl(j.width,j.height,T.format,T.type);for(let gt of T.layerUpdates){let be=j.data.subarray(gt*qt/j.data.BYTES_PER_ELEMENT,(gt+1)*qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,gt,j.width,j.height,1,ht,be)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,$.depth,ht,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,tt,j.width,j.height,$.depth,0,j.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,$.depth,ht,D,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,tt,j.width,j.height,$.depth,0,ht,D,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(s.TEXTURE_2D,Jt,tt,ut[0].width,ut[0].height);for(let at=0,It=ut.length;at<It;at++)j=ut[at],T.format!==$i?ht!==null?ot?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,ht,j.data):e.compressedTexImage2D(s.TEXTURE_2D,at,tt,j.width,j.height,0,j.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,ht,D,j.data):e.texImage2D(s.TEXTURE_2D,at,tt,j.width,j.height,0,ht,D,j.data)}else if(T.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,tt,$.width,$.height,$.depth),Ct)if(T.layerUpdates.size>0){let at=Pl($.width,$.height,T.format,T.type);for(let It of T.layerUpdates){let qt=$.data.subarray(It*at/$.data.BYTES_PER_ELEMENT,(It+1)*at/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,It,$.width,$.height,1,ht,D,qt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ht,D,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,tt,$.width,$.height,$.depth,0,ht,D,$.data);else if(T.isData3DTexture)ot?(lt&&e.texStorage3D(s.TEXTURE_3D,Jt,tt,$.width,$.height,$.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ht,D,$.data)):e.texImage3D(s.TEXTURE_3D,0,tt,$.width,$.height,$.depth,0,ht,D,$.data);else if(T.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(s.TEXTURE_2D,Jt,tt,$.width,$.height);else{let at=$.width,It=$.height;for(let qt=0;qt<Jt;qt++)e.texImage2D(s.TEXTURE_2D,qt,tt,at,It,0,ht,D,null),at>>=1,It>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),$.parentNode!==at){at.appendChild($),d.add(T),at.onpaint=It=>{let qt=It.changedElements;for(let gt of d)qt.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,$);else{let qt=s.RGBA,gt=s.RGBA,be=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qt,gt,be,$)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&lt){let at=kt(ut[0]);e.texStorage2D(s.TEXTURE_2D,Jt,tt,at.width,at.height)}for(let at=0,It=ut.length;at<It;at++)j=ut[at],ot?Ct&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ht,D,j):e.texImage2D(s.TEXTURE_2D,at,tt,ht,D,j);T.generateMipmaps=!1}else if(ot){if(lt){let at=kt($);e.texStorage2D(s.TEXTURE_2D,Jt,tt,at.width,at.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,D,$)}else e.texImage2D(s.TEXTURE_2D,0,tt,ht,D,$);y(T)&&T.mipmapsAutoUpdate===!0&&x(rt),ft.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function _i(L,T,V){if(T.image.length!==6)return;let rt=ye(L,T),it=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+V);let ct=i.get(it);if(it.version!==ct.__version||rt===!0){e.activeTexture(s.TEXTURE0+V);let ft=ne.getPrimaries(ne.workingColorSpace),J=T.colorSpace===Sn?null:ne.getPrimaries(T.colorSpace),$=T.colorSpace===Sn||ft===J?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ht=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let gt=0;gt<6;gt++)!ht&&!D?tt[gt]=g(T.image[gt],!0,n.maxCubemapSize):tt[gt]=D?T.image[gt].image:T.image[gt],tt[gt]=Dt(T,tt[gt]);let j=tt[0],ut=r.convert(T.format,T.colorSpace),ot=r.convert(T.type),lt=M(T.internalFormat,ut,ot,T.normalized,T.colorSpace),Ct=T.isVideoTexture!==!0,Jt=ct.__version===void 0||rt===!0,at=it.dataReady,It=w(T,j);ve(s.TEXTURE_CUBE_MAP,T);let qt;if(T.isDepthTexture){if(lt=b(T.format===_n,T.type),Jt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,lt,j.width,j.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,j.width,j.height,0,ut,ot,null)}else if(ht){Ct&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,lt,j.width,j.height);for(let gt=0;gt<6;gt++){qt=tt[gt].mipmaps;for(let be=0;be<qt.length;be++){let Xe=qt[be];T.format!==$i?ut!==null?Ct?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,0,0,Xe.width,Xe.height,ut,Xe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,lt,Xe.width,Xe.height,0,Xe.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,0,0,Xe.width,Xe.height,ut,ot,Xe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be,lt,Xe.width,Xe.height,0,ut,ot,Xe.data)}}}else{if(qt=T.mipmaps,Ct&&Jt){qt.length>0&&It++;let gt=kt(tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(D){Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,tt[gt].width,tt[gt].height,ut,ot,tt[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,tt[gt].width,tt[gt].height,0,ut,ot,tt[gt].data);for(let be=0;be<qt.length;be++){let Cn=qt[be].image[gt].image;Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,0,0,Cn.width,Cn.height,ut,ot,Cn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,lt,Cn.width,Cn.height,0,ut,ot,Cn.data)}}else{Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ut,ot,tt[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,ut,ot,tt[gt]);for(let be=0;be<qt.length;be++){let Xe=qt[be];Ct?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,0,0,ut,ot,Xe.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,be+1,lt,ut,ot,Xe.image[gt])}}}y(T)&&T.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),ct.__version=it.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ce(L,T,V,rt,it,ct){let ft=r.convert(V.format,V.colorSpace),J=r.convert(V.type),$=M(V.internalFormat,ft,J,V.normalized,V.colorSpace),ht=i.get(T),D=i.get(V);if(D.__renderTarget=T,!ht.__hasExternalTextures){let tt=Math.max(1,T.width>>ct),j=Math.max(1,T.height>>ct);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,ct,$,tt,j,T.depth,0,ft,J,null):e.texImage2D(it,ct,$,tt,j,0,ft,J,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,it,D.__webglTexture,0,Ae(T)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,it,D.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Qi(L,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,L),T.depthBuffer){let rt=T.depthTexture,it=rt&&rt.isDepthTexture?rt.type:null,ct=b(T.stencilBuffer,it),ft=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(T),ct,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(T),ct,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ct,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,L)}else{let rt=T.textures;for(let it=0;it<rt.length;it++){let ct=rt[it],ft=r.convert(ct.format,ct.colorSpace),J=r.convert(ct.type),$=M(ct.internalFormat,ft,J,ct.normalized,ct.colorSpace);mt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae(T),$,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae(T),$,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,$,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function qe(L,T,V){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(T.depthTexture);it.__renderTarget=T;let ct=rt?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||ct.width!==T.width||ct.height!==T.height)&&(ct.width=T.width,ct.height=T.height,T.depthTexture.needsUpdate=!0),rt?xt(T.depthTexture,0):bt(T.depthTexture,0);let ft=it.__webglTexture,J=Ae(T),$=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ht=T.depthTexture.format===_n?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===bn)mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,$,ft,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ht,$,ft,0);else if(T.depthTexture.format===_n)mt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,$,ft,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,ht,$,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Li(L){let T=i.get(L),V=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let rt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",it)};rt.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=rt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)qe(T.__webglFramebuffer[rt],L,rt);else L.texture.mipmaps.length>0?qe(T.__webglFramebuffer[0],L,0):qe(T.__webglFramebuffer,L,0);else if(V){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=s.createRenderbuffer(),Qi(T.__webglDepthbuffer[rt],L,!1);else{let it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Qi(T.__webglDepthbuffer,L,!1);else{let it=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Di(L,T,V){let rt=i.get(L);T!==void 0&&Ce(rt.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Li(L)}function Ni(L){let T=L.texture,V=i.get(L),rt=i.get(T);L.addEventListener("dispose",I),R(L);let it=L.textures,ct=L.isWebGLCubeRenderTarget===!0,ft=it.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=T.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let $=0;$<T.mipmaps.length;$++)V.__webglFramebuffer[J][$]=s.createFramebuffer()}else V.__webglFramebuffer[J]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)V.__webglFramebuffer[J]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ft)for(let J=0,$=it.length;J<$;J++){let ht=i.get(it[J]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(L.samples>0&&mt(L)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<it.length;J++){let $=it[J];V.__webglColorRenderbuffer[J]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let ht=r.convert($.format,$.colorSpace),D=r.convert($.type),tt=M($.internalFormat,ht,D,$.normalized,$.colorSpace,L.isXRRenderTarget===!0),j=Ae(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,tt,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+J,s.RENDERBUFFER,V.__webglColorRenderbuffer[J])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),Qi(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),ve(s.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)Ce(V.__webglFramebuffer[J][$],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else Ce(V.__webglFramebuffer[J],L,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);y(T)?x(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let J=0,$=it.length;J<$;J++){let ht=it[J],D=i.get(ht),tt=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,D.__webglTexture),ve(tt,ht),Ce(V.__webglFramebuffer,L,ht,s.COLOR_ATTACHMENT0+J,tt,0),y(ht)&&x(tt)}e.unbindTexture()}else{let J=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(J=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),ve(J,T),T.mipmaps.length>0)for(let $=0;$<T.mipmaps.length;$++)Ce(V.__webglFramebuffer[$],L,T,s.COLOR_ATTACHMENT0,J,$);else Ce(V.__webglFramebuffer,L,T,s.COLOR_ATTACHMENT0,J,0);y(T)?x(J):T.mipmaps.length>0&&s.texParameteri(J,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&Li(L)}function z(L){let T=L.textures;for(let V=0,rt=T.length;V<rt;V++){let it=T[V];if(y(it)&&it.mipmapsAutoUpdate===!0){let ct=S(L),ft=i.get(it).__webglTexture;e.bindTexture(ct,ft),x(ct),e.unbindTexture()}}}let Fi=[];function Te(L){if(L.samples>0){if(mt(L)===!1){let T=L.textures,V=L.width,rt=L.height,it=s.COLOR_BUFFER_BIT,ct=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(L),J=T.length>1;if(J)for(let ht=0;ht<T.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<T.length;ht++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),J){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let D=i.get(T[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,V,rt,0,0,V,rt,it,s.NEAREST),c===!0&&(Fi.length=0,Fi.push(s.COLOR_ATTACHMENT0+ht),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Fi.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),J)for(let ht=0;ht<T.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let D=i.get(T[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let T=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ae(L){return Math.min(n.maxSamples,L.samples)}function mt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ge(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function Dt(L,T){let V=L.colorSpace,rt=L.format,it=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==rr&&V!==Sn&&(ne.getTransfer(V)===me?(rt!==$i||it!==ii)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",V)),T}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=Z,this.getTextureUnits=Y,this.setTextureUnits=St,this.setTexture2D=bt,this.setTexture2DArray=wt,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=Di,this.setupRenderTarget=Ni,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Li,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=mt,this.dispose=O}function Rv(s,t){function e(i,n=Sn){let r,a=ne.getTransfer(n);if(i===ii)return s.UNSIGNED_BYTE;if(i===Qa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===to)return s.UNSIGNED_SHORT_5_5_5_1;if(i===gl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===vl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===pl)return s.BYTE;if(i===ml)return s.SHORT;if(i===zs)return s.UNSIGNED_SHORT;if(i===Za)return s.INT;if(i===$e)return s.UNSIGNED_INT;if(i===Bi)return s.FLOAT;if(i===ni)return s.HALF_FLOAT;if(i===bl)return s.ALPHA;if(i===xl)return s.RGB;if(i===$i)return s.RGBA;if(i===bn)return s.DEPTH_COMPONENT;if(i===_n)return s.DEPTH_STENCIL;if(i===os)return s.RED;if(i===eo)return s.RED_INTEGER;if(i===qn)return s.RG;if(i===io)return s.RG_INTEGER;if(i===no)return s.RGBA_INTEGER;if(i===wr||i===Tr||i===Ar||i===Er)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===so||i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===so)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===lo||i===ho||i===uo||i===fo||i===Rr||i===po)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===lo)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ho)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uo)return r.COMPRESSED_R11_EAC;if(i===fo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rr)return r.COMPRESSED_RG11_EAC;if(i===po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mo||i===go||i===vo||i===bo||i===xo||i===yo||i===_o||i===So||i===Mo||i===wo||i===To||i===Ao||i===Eo||i===Ro)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===go)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_o)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===So)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===To)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eo)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ro)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Co||i===Po||i===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Co)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lo||i===Do||i===Cr||i===No)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Do)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Cv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Pv=`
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

}`,Wl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ki({vertexShader:Cv,fragmentShader:Pv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ql=class extends sn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,v=null,_=typeof XRWebGLBinding<"u",m=new Wl,u={},g=e.getContextAttributes(),y=null,x=null,S=[],M=[],b=new Xt,w=null,R=null,E=new Ve;E.viewport=new le;let C=new Ve;C.viewport=new le;let I=[E,C],N=new ja,P=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let bt=S[Q];return bt===void 0&&(bt=new Is,S[Q]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function(Q){let bt=S[Q];return bt===void 0&&(bt=new Is,S[Q]=bt),bt.getGripSpace()},this.getHand=function(Q){let bt=S[Q];return bt===void 0&&(bt=new Is,S[Q]=bt),bt.getHandSpace()};function B(Q){let bt=M.indexOf(Q.inputSource);if(bt===-1)return;let wt=S[bt];wt!==void 0&&(wt.update(Q.inputSource,Q.frame,l||a),wt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function U(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",et);for(let Q=0;Q<S.length;Q++){let bt=M[Q];bt!==null&&(M[Q]=null,S[Q].disconnect(bt))}P=null,O=null,m.reset();for(let Q in u)delete u[Q];if(t.setRenderTarget(y),p=null,f=null,d=null,n=null,x=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),R!==null){let Q=R.camera;Q.fov=R.fov,Q.zoom=R.zoom,Q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return v},this.getSession=function(){return n},this.setSession=async function(Q){if(n=Q,n!==null){if(y=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",U),n.addEventListener("inputsourceschange",et),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Lt=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=g.stencil?_n:bn,Lt=g.stencil?as:$e);let Ht={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ht),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new xe(f.textureWidth,f.textureHeight,{format:$i,type:ii,depthTexture:new fi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let wt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,wt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new xe(p.framebufferWidth,p.framebufferHeight,{format:$i,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Ut.setContext(n),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Q){for(let bt=0;bt<Q.removed.length;bt++){let wt=Q.removed[bt],Lt=M.indexOf(wt);Lt>=0&&(M[Lt]=null,S[Lt].disconnect(wt))}for(let bt=0;bt<Q.added.length;bt++){let wt=Q.added[bt],Lt=M.indexOf(wt);if(Lt===-1){for(let Ht=0;Ht<S.length;Ht++)if(Ht>=M.length){M.push(wt),Lt=Ht;break}else if(M[Ht]===null){M[Ht]=wt,Lt=Ht;break}if(Lt===-1)break}let xt=S[Lt];xt&&xt.connect(wt)}}function q(Q,bt){bt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(bt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(n===null)return;let bt=Q.near,wt=Q.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),N.near=C.near=E.near=bt,N.far=C.far=E.far=wt,(P!==N.near||O!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,O=N.far),N.layers.mask=Q.layers.mask|6,E.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;let Lt=Q.parent,xt=N.cameras;q(N,Lt);for(let Ht=0;Ht<xt.length;Ht++)q(xt[Ht],Lt);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&Q.isPerspectiveCamera&&(R={camera:Q,fov:Q.fov,zoom:Q.zoom}),Z(Q,N,Lt)};function Z(Q,bt,wt){wt===null?Q.matrix.copy(bt.matrixWorld):(Q.matrix.copy(wt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(bt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(bt.projectionMatrix),Q.projectionMatrixInverse.copy(bt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ra*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Q){return u[Q]};let Y=null;function St(Q,bt){if(h=bt.getViewerPose(l||a),v=bt,h!==null){let wt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let Lt=!1;wt.length!==N.cameras.length&&(N.cameras.length=0,Lt=!0);for(let Nt=0;Nt<wt.length;Nt++){let ve=wt[Nt],ye=null;if(p!==null)ye=p.getViewport(ve);else{let Qe=d.getViewSubImage(f,ve);ye=Qe.viewport,Nt===0&&(t.setRenderTargetTextures(x,Qe.colorTexture,Qe.depthStencilTexture),t.setRenderTarget(x))}let te=I[Nt];te===void 0&&(te=new Ve,te.layers.enable(Nt),te.viewport=new le,I[Nt]=te),te.matrix.fromArray(ve.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ve.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ye.x,ye.y,ye.width,ye.height),Nt===0&&(N.matrix.copy(te.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Lt===!0&&N.cameras.push(te)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Nt=d.getDepthInformation(wt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,n.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Nt=0;Nt<wt.length;Nt++){let ve=wt[Nt].camera;if(ve){let ye=u[ve];ye||(ye=new gr,u[ve]=ye);let te=d.getCameraImage(ve);ye.sourceTexture=te}}}}for(let wt=0;wt<S.length;wt++){let Lt=M[wt],xt=S[wt];Lt!==null&&xt!==void 0&&xt.update(Lt,bt,l||a)}Y&&Y(Q,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),v=null}let Ut=new sd;Ut.setAnimationLoop(St),this.setAnimationLoop=function(Q){Y=Q},this.dispose=function(){}}},Iv=new jt,pd=new Ot;pd.set(-1,0,0,0,1,0,0,0,1);function Lv(s,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,El(s)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function n(m,u,g,y,x){u.isNodeMaterial?u.uniformsNeedUpdate=!1:u.isMeshBasicMaterial?r(m,u):u.isMeshLambertMaterial?(r(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshToonMaterial?(r(m,u),d(m,u)):u.isMeshPhongMaterial?(r(m,u),h(m,u),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)):u.isMeshStandardMaterial?(r(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,x)):u.isMeshMatcapMaterial?(r(m,u),v(m,u)):u.isMeshDepthMaterial?r(m,u):u.isMeshDistanceMaterial?(r(m,u),_(m,u)):u.isMeshNormalMaterial?r(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,g,y):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===xi&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===xi&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let g=t.get(u),y=g.envMap,x=g.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,g,y){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*g,m.scale.value=y*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,g){m.ior.value=u.ior,u.diffuseRoughness>0&&(m.diffuseRoughness.value=u.diffuseRoughness,u.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=u.diffuseRoughnessMap,e(u.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xi&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.retroreflectivity>0&&(m.retroreflectivity.value=u.retroreflectivity),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=u.iridescenceThicknessMaximum,u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){let g=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Dv(s,t,e,i){let n={},r={};function a(g,y){let x=y.program;i.uniformBlockBinding(g,x,n[g.id])}function o(g,y){let x=n[g.id];x===void 0&&(v(g),x=c(g),n[g.id]=x,g.addEventListener("dispose",m));let S=y.program;i.updateUBOMapping(g,S);let M=t.render.frame;r[g.id]!==M&&(l(g),r[g.id]=M)}function c(g){let y=s.createBuffer(),x=g.__size,S=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,x,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function l(g){let y=n[g.id],x=g.uniforms,S=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let M=0,b=x.length;M<b;M++){let w=x[M];if(Array.isArray(w))for(let R=0,E=w.length;R<E;R++)h(w[R],M,R,S);else h(w,M,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(g,y,x,S){if(f(g,y,x,S)===!0){let M=g.__offset,b=g.value;if(Array.isArray(b)){let w=0;for(let R=0;R<b.length;R++){let E=b[R],C=_(E,!0);d(E,g.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(b,g.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,g.__data)}}function d(g,y,x){typeof g=="number"||typeof g=="boolean"?y[x]=g:g.isMatrix3?(y[x]=g.elements[0],y[x+1]=g.elements[1],y[x+2]=g.elements[2],y[x+3]=0,y[x+4]=g.elements[3],y[x+5]=g.elements[4],y[x+6]=g.elements[5],y[x+7]=0,y[x+8]=g.elements[6],y[x+9]=g.elements[7],y[x+10]=g.elements[8],y[x+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-x),x):g.toArray(y,x)}function f(g,y,x,S){let M=g.value,b=y+"_"+x;if(Array.isArray(M)){S[b]===void 0&&(S[b]=[]);let w=S[b],R=!1;for(let E=0;E<M.length;E++)p(M[E],w,E)===!0&&(R=!0);return R}return p(M,S,b)}function p(g,y,x){if(y[x]===void 0)return typeof g=="number"||typeof g=="boolean"?y[x]=g:ArrayBuffer.isView(g)?y[x]=g.slice():y[x]=g.clone(),!0;{let S=y[x];if(typeof g=="number"||typeof g=="boolean"){if(S!==g)return y[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(S.equals(g)===!1)return S.copy(g),!0}}return!1}function v(g){let y=g.uniforms,x=0,S=16;for(let b=0,w=y.length;b<w;b++){let R=Array.isArray(y[b])?y[b]:[y[b]];for(let E=0,C=R.length;E<C;E++){let I=R[E],N=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(y[b])||Array.isArray(I.value),O=x;for(let U=0,et=N.length;U<et;U++){let q=N[U],Z=_(q,P),Y=x%S,St=Y%Z.boundary,Ut=Y+St;x+=St,Ut!==0&&S-Ut<Z.storage&&(x+=S-Ut),U===0&&(O=x),x+=Z.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((x-O)/Float32Array.BYTES_PER_ELEMENT),I.__offset=O}}let M=x%S;return M>0&&(x+=S-M),g.__size=x,g.__cache={},this}function _(g,y){let x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(g){let y=g.target;y.removeEventListener("dispose",m),s.deleteBuffer(n[y.id]),delete n[y.id],delete r[y.id]}function u(){for(let g in n)s.deleteBuffer(n[g]);n={},r={}}return{bind:a,update:o,dispose:u}}var Nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),on=null;function Fv(){return on===null&&(on=new zn(Nv,16,16,qn,ni),on.name="DFG_LUT",on.minFilter=Je,on.magFilter=Je,on.wrapS=Ci,on.wrapT=Ci,on.generateMipmaps=!1,on.needsUpdate=!0),on}var ks=class{constructor(t={}){let{canvas:e=Ru(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ii}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let _=p,m=new Set([no,io,eo]),u=new Set([ii,$e,zs,as,Qa,to]),g=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,M=null,b=[],w=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=an,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,I=null,N=null,P=null,O=null;this._outputColorSpace=Ri;let B=0,U=0,et=null,q=-1,Z=null,Y=new le,St=new le,Ut=null,Q=new Yt(0),bt=0,wt=e.width,Lt=e.height,xt=1,Ht=null,Fe=null,Nt=new le(0,0,wt,Lt),ve=new le(0,0,wt,Lt),ye=!1,te=new Ji,Qe=new Da,Be=!1,_i=!1,Ce=new jt,Qi=new k,qe=new le,Li={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Di=!1;function Ni(){return et===null?xt:1}let z=i;function Fi(A,F){return e.getContext(A,F)}let Te,Ae,mt,Ge,Dt,kt,L,T,V,rt,it,ct,ft,J,$,ht,D,tt,j,ut,ot,lt,Ct;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),z===null){let F="webgl2";if(z=Fi(F,A),z===null)throw Fi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(A){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),zt("WebGLRenderer: "+A.message),A}function Jt(){Te=new Xg(z),Te.init(),ot=new Rv(z,Te),Ae=new Fg(z,Te,t,ot),mt=new Av(z,Te),Ae.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),N=z.createFramebuffer(),P=z.createFramebuffer(),O=z.createFramebuffer(),Ge=new Kg(z),Dt=new dv,kt=new Ev(z,Te,mt,Dt,Ae,ot,Ge),L=new qg(E),T=new $f(z),lt=new Dg(z,T),V=new jg(z,T,Ge,lt),rt=new $g(z,V,T,lt,Ge),tt=new Jg(z,Ae,kt),$=new Ug(Dt),it=new uv(E,L,Te,Ae,lt,$),ct=new Lv(E,Dt),ft=new pv,J=new yv(Te),D=new Lg(E,L,mt,rt,v,c),ht=new Tv(E,rt,Ae),Ct=new Dv(z,Ge,Ae,mt),j=new Ng(z,Te,Ge),ut=new Yg(z,Te,Ge),Ge.programs=it.programs,E.capabilities=Ae,E.extensions=Te,E.properties=Dt,E.renderLists=ft,E.shadowMap=ht,E.state=mt,E.info=Ge}_!==ii&&(R=new Qg(_,e.width,e.height,o,n,r));let at=new ql(E,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=Te.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Te.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A!==void 0&&(xt=A,this.setSize(wt,Lt,!1))},this.getSize=function(A){return A.set(wt,Lt)},this.setSize=function(A,F,X=!0){if(at.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=A,Lt=F,e.width=Math.floor(A*xt),e.height=Math.floor(F*xt),X===!0&&(e.style.width=A+"px",e.style.height=F+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(wt*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(A,F,X){wt=A,Lt=F,xt=X,e.width=Math.floor(A*X),e.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(_===ii){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(Nt)},this.setViewport=function(A,F,X,G){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,F,X,G),mt.viewport(Y.copy(Nt).multiplyScalar(Ni()).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,F,X,G){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,F,X,G),mt.scissor(St.copy(ve).multiplyScalar(Ni()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){mt.setScissorTest(ye=A)},this.setOpaqueSort=function(A){Ht=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let G=0;if(A){let W=!1;if(et!==null){let pt=et.texture.format;W=m.has(pt)}if(W){let pt=et.texture.type,Mt=u.has(pt),dt=D.getClearColor(),yt=D.getClearAlpha(),Et=dt.r,Gt=dt.g,ee=dt.b;Mt?(g[0]=Et,g[1]=Gt,g[2]=ee,g[3]=yt,z.clearBufferuiv(z.COLOR,0,g)):(y[0]=Et,y[1]=Gt,y[2]=ee,y[3]=yt,z.clearBufferiv(z.COLOR,0,y))}else G|=z.COLOR_BUFFER_BIT}F&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D.dispose(),ft.dispose(),J.dispose(),kt.dispose(),Dt.dispose(),L.dispose(),rt.dispose(),V.dispose(),lt.dispose(),Ct.dispose(),it.dispose(),at.dispose(),at.removeEventListener("sessionstart",ph),at.removeEventListener("sessionend",mh),Yn.stop()};function It(A){A.preventDefault(),Tl("WebGLRenderer: Context Lost."),C=!0}function qt(){Tl("WebGLRenderer: Context Restored."),C=!1;let A=Ge.autoReset,F=ht.enabled,X=ht.autoUpdate,G=ht.needsUpdate,W=ht.type;Jt(),Ge.autoReset=A,ht.enabled=F,ht.autoUpdate=X,ht.needsUpdate=G,ht.type=W}function gt(A){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function be(A){let F=A.target;F.removeEventListener("dispose",be),Xe(F)}function Xe(A){Cn(A),Dt.remove(A)}function Cn(A){let F=Dt.get(A).programs;F!==void 0&&(F.forEach(function(X){it.releaseProgram(X)}),A.isShaderMaterial&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,G,W,pt){F===null&&(F=Li);let Mt=W.isMesh&&W.matrixWorld.determinantAffine()<0,dt=lf(A,F,X,G,W);mt.setMaterial(G,Mt);let yt=X.index,Et=1;if(G.wireframe===!0){if(yt=V.getWireframeAttribute(X),yt===void 0)return;Et=2}let Gt=X.drawRange,ee=X.attributes.position,Tt=Gt.start*Et,ie=(Gt.start+Gt.count)*Et;pt!==null&&(Tt=Math.max(Tt,pt.start*Et),ie=Math.min(ie,(pt.start+pt.count)*Et)),yt!==null?(Tt=Math.max(Tt,0),ie=Math.min(ie,yt.count)):ee!=null&&(Tt=Math.max(Tt,0),ie=Math.min(ie,ee.count));let Ue=ie-Tt;if(Ue<0||Ue===1/0)return;lt.setup(W,G,dt,X,yt);let Se,_e=j;if(yt!==null&&(Se=T.get(yt),_e=ut,_e.setIndex(Se)),W.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*Ni()),_e.setMode(z.LINES)):_e.setMode(z.TRIANGLES);else if(W.isLine){let oi=G.linewidth;oi===void 0&&(oi=1),mt.setLineWidth(oi*Ni()),W.isLineSegments?_e.setMode(z.LINES):W.isLineLoop?_e.setMode(z.LINE_LOOP):_e.setMode(z.LINE_STRIP)}else W.isPoints?_e.setMode(z.POINTS):W.isSprite&&_e.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))_e.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let oi=W._multiDrawStarts,At=W._multiDrawCounts,vi=W._multiDrawCount,fe=yt?T.get(yt).bytesPerElement:1,Kn=Dt.get(G).currentProgram.getUniforms();for(let ci=0;ci<vi;ci++)Kn.setValue(z,"_gl_DrawID",ci),_e.render(oi[ci]/fe,At[ci])}else if(W.isInstancedMesh)_e.renderInstances(Tt,Ue,W.count);else if(X.isInstancedBufferGeometry){let oi=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,At=Math.min(X.instanceCount,oi);_e.renderInstances(Tt,Ue,At)}else _e.render(Tt,Ue)};function fh(A,F,X,G){I!==null&&A.isNodeMaterial&&I.setObject(G,A),Be===!0&&$.setState(A,X,!1),A.transparent===!0&&A.side===Qt&&A.forceSinglePass===!1?(A.side=xi,A.needsUpdate=!0,Js(A,F,G),A.side=rn,A.needsUpdate=!0,Js(A,F,G),A.side=Qt):Js(A,F,G)}this.compile=function(A,F,X=null){X===null&&(X=A),I!==null&&I.renderStart(A,F,X),M=J.get(X),M.init(F),w.push(M),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),A!==X&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),_i=this.localClippingEnabled,Be=$.init(this.clippingPlanes,_i),Be===!0&&$.setGlobalState(this.clippingPlanes,F),I!==null&&ht.render(M.state.shadowsArray,X,F);let G=new Set;return A.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let Mt=0;Mt<pt.length;Mt++){let dt=pt[Mt];fh(dt,X,F,W),G.add(dt)}else fh(pt,X,F,W),G.add(pt)}),M=w.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(A,F,X=null){let G=this.compile(A,F,X);return new Promise(W=>{function pt(){if(G.forEach(function(Mt){let yt=Dt.get(Mt).currentProgram;(yt===void 0||yt.isReady())&&G.delete(Mt)}),G.size===0){W(A);return}setTimeout(pt,10)}Te.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let wc=null;function of(A){wc&&wc(A)}function ph(){Yn.stop()}function mh(){Yn.start()}let Yn=new sd;Yn.setAnimationLoop(of),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(A){wc=A,at.setAnimationLoop(A),A===null?Yn.stop():Yn.start()},at.addEventListener("sessionstart",ph),at.addEventListener("sessionend",mh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(A,F);let X=at.enabled===!0&&at.isPresenting===!0,G=R!==null&&(et===null||X)&&R.begin(E,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,et),M=J.get(A,w.length),M.init(F),M.state.textureUnits=kt.getTextureUnits(),w.push(M),Ce.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Qe.setFromArrayCamera(F):te.setFromProjectionMatrix(Ce,zi,F.reversedDepth),_i=this.localClippingEnabled,Be=$.init(this.clippingPlanes,_i),S=ft.get(A,b.length),S.init(),b.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Mt=E.xr.getDepthSensingMesh();Mt!==null&&Tc(Mt,F,-1/0,E.sortObjects)}Tc(A,F,0,E.sortObjects),S.finish(),I!==null&&I.updateLights(M.state.lightsArray),E.sortObjects===!0&&S.sort(Ht,Fe),Di=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Di&&D.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Be===!0&&$.beginShadows();let W=M.state.shadowsArray;if(ht.render(W,A,F),Be===!0&&$.endShadows(),(G&&R.hasRenderPass())===!1){let Mt=S.opaque,dt=S.transmissive;if(M.setupLights(),F.isArrayCamera){let yt=F.cameras;if(dt.length>0)for(let Et=0,Gt=yt.length;Et<Gt;Et++){let ee=yt[Et];vh(Mt,dt,A,ee)}Di&&D.render(A);for(let Et=0,Gt=yt.length;Et<Gt;Et++){let ee=yt[Et];gh(S,A,ee,ee.viewport)}}else dt.length>0&&vh(Mt,dt,A,F),Di&&D.render(A),gh(S,A,F)}et!==null&&U===0&&(kt.updateMultisampleRenderTarget(et),kt.updateRenderTargetMipmap(et)),G&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),lt.resetDefaultState(),q=-1,Z=null,w.pop(),w.length>0?(M=w[w.length-1],kt.setTextureUnits(M.state.textureUnits),Be===!0&&$.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,I!==null&&I.renderEnd()};function Tc(A,F,X,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let Mt=F.isArrayCamera?Qe:te;if(!A.frustumCulled||A.intersectsFrustum(Mt)){G&&qe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);let dt=rt.update(A),yt=A.material;yt.visible&&S.push(A,dt,yt,X,qe.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Mt=F.isArrayCamera?Qe:te;if(!A.frustumCulled||A.intersectsFrustum(Mt)){let dt=rt.update(A),yt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),qe.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),qe.copy(dt.boundingSphere.center)),qe.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(yt)){let Et=dt.groups;for(let Gt=0,ee=Et.length;Gt<ee;Gt++){let Tt=Et[Gt],ie=yt[Tt.materialIndex];ie&&ie.visible&&S.push(A,dt,ie,X,qe.z,Tt,F)}}else yt.visible&&S.push(A,dt,yt,X,qe.z,null,F)}}}let pt=A.children;for(let Mt=0,dt=pt.length;Mt<dt;Mt++)Tc(pt[Mt],F,X,G)}function gh(A,F,X,G){let{opaque:W,transmissive:pt,transparent:Mt}=A;M.setupLightsView(X),Be===!0&&$.setGlobalState(E.clippingPlanes,X),G&&mt.viewport(Y.copy(G)),W.length>0&&Xr(W,F,X),pt.length>0&&Xr(pt,F,X),Mt.length>0&&Xr(Mt,F,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function vh(A,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[G.id]===void 0){let Tt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[G.id]=new xe(1,1,{generateMipmaps:!0,type:Tt?ni:ii,minFilter:pi,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let pt=M.state.transmissionRenderTarget[G.id],Mt=G.viewport||Y;pt.setSize(Mt.z*E.transmissionResolutionScale,Mt.w*E.transmissionResolutionScale);let dt=E.getRenderTarget(),yt=E.getActiveCubeFace(),Et=E.getActiveMipmapLevel();E.setRenderTarget(pt),E.getClearColor(Q),bt=E.getClearAlpha(),bt<1&&E.setClearColor(16777215,.5),E.clear(),Di&&D.render(X);let Gt=E.toneMapping;E.toneMapping=an;let ee=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),M.setupLightsView(G),Be===!0&&$.setGlobalState(E.clippingPlanes,G),Xr(A,X,G),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ie=0,Ue=F.length;ie<Ue;ie++){let Se=F[ie],{object:_e,geometry:oi,material:At,group:vi}=Se;if(At.side===Qt&&_e.layers.test(G.layers)){let fe=At.side;At.side=xi,At.needsUpdate=!0,bh(_e,X,G,oi,At,vi),At.side=fe,At.needsUpdate=!0,Tt=!0}}Tt===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}E.setRenderTarget(dt,yt,Et),E.setClearColor(Q,bt),ee!==void 0&&(G.viewport=ee),E.toneMapping=Gt}function Xr(A,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,pt=A.length;W<pt;W++){let Mt=A[W],{object:dt,geometry:yt,group:Et}=Mt,Gt=Mt.material;Gt.allowOverride===!0&&G!==null&&(Gt=G),dt.layers.test(X.layers)&&bh(dt,F,X,yt,Gt,Et)}}function bh(A,F,X,G,W,pt){I!==null&&W.isNodeMaterial&&I.setObject(A,W),A.onBeforeRender(E,F,X,G,W,pt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(E,F,X,G,A,pt),W.transparent===!0&&W.side===Qt&&W.forceSinglePass===!1?(W.side=xi,W.needsUpdate=!0,E.renderBufferDirect(X,F,G,W,A,pt),W.side=rn,W.needsUpdate=!0,E.renderBufferDirect(X,F,G,W,A,pt),W.side=Qt):E.renderBufferDirect(X,F,G,W,A,pt),A.onAfterRender(E,F,X,G,W,pt)}function xh(A){let F=0;for(let X of A)X.texture!==null&&F++;return F}function Js(A,F,X){F.isScene!==!0&&(F=Li);let G=Dt.get(A),W=M.state.lights,pt=M.state.shadowsArray,Mt=W.state.version,dt=it.getParameters(A,W.state,pt,F,X,M.state.lightProbeGridArray),yt=it.getProgramCacheKey(dt),Et=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Gt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=L.get(A.envMap||G.environment,Gt),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Et===void 0&&(A.addEventListener("dispose",be),Et=new Map,G.programs=Et,G.programVariants=new Map);let ee=Et.get(yt);if(ee!==void 0){if(G.currentProgram===ee&&G.lightsStateVersion===Mt)return _h(A,dt),ee}else dt.uniforms=it.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,X,dt),A.onBeforeCompile(dt,E),ee=it.acquireProgram(dt,yt),Et.set(yt,ee),G.uniforms=dt.uniforms;let Tt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Tt.clippingPlanes=$.uniform),_h(A,dt),G.needsLights=uf(A),G.lightsStateVersion=Mt,G.needsLights&&(Tt.ambientLightColor.value=W.state.ambient,Tt.lightProbe.value=W.state.probe,Tt.sunLights.value=W.state.sun,Tt.sunLightShadows.value=W.state.sunShadow,Tt.directionalLights.value=W.state.directional,Tt.directionalLightShadows.value=W.state.directionalShadow,Tt.spotLights.value=W.state.spot,Tt.spotLightShadows.value=W.state.spotShadow,Tt.rectAreaLights.value=W.state.rectArea,Tt.ltc_1.value=W.state.rectAreaLTC1,Tt.ltc_2.value=W.state.rectAreaLTC2,Tt.pointLights.value=W.state.point,Tt.pointLightShadows.value=W.state.pointShadow,Tt.hemisphereLights.value=W.state.hemi,Tt.sunShadowMatrix.value=W.state.sunShadowMatrix,Tt.sunShadowCascade.value=W.state.sunShadowCascade,Tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Tt.spotLightMatrix.value=W.state.spotLightMatrix,Tt.spotLightMap.value=W.state.spotLightMap,Tt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=xh(M.state.lightProbeGridArray),G.currentProgram=ee,G.uniformsList=null,ee}function cf(A,F,X,G,W){let pt=Dt.get(A),Mt=pt.currentProgram.id+","+G+","+W,dt=pt.programVariants.get(Mt);return dt===void 0?(dt=Js(A,F,X),pt.programVariants.set(Mt,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=W),dt}function yh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Os.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function _h(A,F){let X=Dt.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function lf(A,F,X,G,W){F.isScene!==!0&&(F=Li),kt.resetTextureUnits();let pt=F.fog,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,dt=et===null?E.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ne.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Et=L.get(G.envMap||Mt,yt),Gt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!X.morphAttributes.position,ie=!!X.morphAttributes.normal,Ue=!!X.morphAttributes.color,Se=an;G.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Se=E.toneMapping);let _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,oi=_e!==void 0?_e.length:0,At=Dt.get(G),vi=M.state.lights;if(Be===!0&&(_i===!0||A!==Z)){let Pe=A===Z&&G.id===q;$.setState(G,A,Pe)}let fe=!1,Kn=!1;G.version===At.__version?At.needsLights&&At.lightsStateVersion!==vi.state.version||W.isBatchedMesh&&At.batching===!1||!W.isBatchedMesh&&At.batching===!0||W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&At.instancing===!1||!W.isInstancedMesh&&At.instancing===!0||W.isSkinnedMesh&&At.skinning===!1||!W.isSkinnedMesh&&At.skinning===!0||W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null||At.envMap!==Et||G.fog===!0&&At.fog!==pt||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==$.numPlanes||At.numIntersection!==$.numIntersection)||At.vertexAlphas!==Gt||At.vertexTangents!==ee||At.morphTargets!==Tt||At.morphNormals!==ie||At.morphColors!==Ue||At.morphTargetsCount!==oi||At.numLightProbeGrids!==xh(M.state.lightProbeGridArray)?fe=!0:(At.outputColorSpace!==dt||At.toneMapping!==Se)&&(Kn=!0):(fe=!0,At.__version=G.version);let ci=At.currentProgram;(fe===!0||Kn===!0)&&(ci=Kn===!0?cf(G,F,W,dt,Se):Js(G,F,W),I&&G.isNodeMaterial&&I.onUpdateProgram(G,ci,At));let jr=!1,Pn=!1,Jn=!1,oe=ci.getUniforms(),ti=At.uniforms;if(mt.useProgram(ci.program)&&(jr=!0,Pn=!0,Jn=!0),G.id!==q&&(q=G.id,Pn=!0),jr||Z!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),oe.setValue(z,"projectionMatrix",A.projectionMatrix),oe.setValue(z,"viewMatrix",A.matrixWorldInverse);let je=oe.map.cameraPosition;je!==void 0&&je.setValue(z,Qi.setFromMatrixPosition(A.matrixWorld)),Ae.logarithmicDepthBuffer&&oe.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Pn=!0,Jn=!0)}if(At.needsLights&&(vi.state.sunShadowMap.length>0&&oe.setValue(z,"sunShadowMap",vi.state.sunShadowMap,kt),vi.state.directionalShadowMap.length>0&&oe.setValue(z,"directionalShadowMap",vi.state.directionalShadowMap,kt),vi.state.spotShadowMap.length>0&&oe.setValue(z,"spotShadowMap",vi.state.spotShadowMap,kt),vi.state.pointShadowMap.length>0&&oe.setValue(z,"pointShadowMap",vi.state.pointShadowMap,kt)),W.isSkinnedMesh){oe.setOptional(z,W,"bindMatrix"),oe.setOptional(z,W,"bindMatrixInverse");let Pe=W.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),oe.setValue(z,"boneTexture",Pe.boneTexture,kt))}W.isBatchedMesh&&(oe.setOptional(z,W,"batchingTexture"),oe.setValue(z,"batchingTexture",W._matricesTexture,kt),oe.setOptional(z,W,"batchingIdTexture"),oe.setValue(z,"batchingIdTexture",W._indirectTexture,kt),oe.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&oe.setValue(z,"batchingColorTexture",W._colorsTexture,kt));let Wi=X.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&tt.update(W,X,ci),(Pn||At.receiveShadow!==W.receiveShadow)&&(At.receiveShadow=W.receiveShadow,oe.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(ti.envMapIntensity.value=F.environmentIntensity),ti.dfgLUT!==void 0&&(ti.dfgLUT.value=Fv()),Pn){if(oe.setValue(z,"toneMappingExposure",E.toneMappingExposure),At.needsLights&&hf(ti,Jn),pt&&G.fog===!0&&ct.refreshFogUniforms(ti,pt),ct.refreshMaterialUniforms(ti,G,xt,Lt,M.state.transmissionRenderTarget[A.id]),At.needsLights&&At.numLightProbeGrids>0){let Pe=x,je=0;for(let un of M.state.lightProbeGridArray)un.texture!==null&&(Pe.textures[je]=un.texture,Pe.min[je]=un.boundingBox.min,Pe.max[je]=un.boundingBox.max,Pe.resolution[je]=un.resolution,je++);for(let un in Pe)Pe[un].length=je;ti.probesSH.value=Pe.textures,ti.probesMin.value=Pe.min,ti.probesMax.value=Pe.max,ti.probesResolution.value=Pe.resolution}Os.upload(z,yh(At),ti,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Os.upload(z,yh(At),ti,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(z,"center",W.center),oe.setValue(z,"modelViewMatrix",W.modelViewMatrix),oe.setValue(z,"normalMatrix",W.normalMatrix),oe.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let Pe=G.uniformsGroups;for(let je=0,un=Pe.length;je<un;je++){let Mh=Pe[je];Ct.update(Mh,ci),Ct.bind(Mh,ci)}}return ci}function hf(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function uf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,F,X){let G=Dt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Dt.get(A.texture).__webglTexture=F,Dt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let X=Dt.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,X=0){et=A,B=F,U=X;let G=null,W=!1,pt=!1;if(A){let dt=Dt.get(A);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,dt.__webglFramebuffer),Y.copy(A.viewport),St.copy(A.scissor),Ut=A.scissorTest,mt.viewport(Y),mt.scissor(St),mt.setScissorTest(Ut),q=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(dt.__hasExternalTextures)kt.rebindTextures(A,Dt.get(A.texture).__webglTexture,Dt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Gt=A.depthTexture;if(dt.__boundDepthTexture!==Gt){if(Gt!==null&&Dt.has(Gt)&&(A.width!==Gt.image.width||A.height!==Gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let yt=A.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);let Et=Dt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Et[F])?G=Et[F][X]:G=Et[F],W=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?G=Dt.get(A).__webglMultisampledFramebuffer:Array.isArray(Et)?G=Et[X]:G=Et,Y.copy(A.viewport),St.copy(A.scissor),Ut=A.scissorTest}else Y.copy(Nt).multiplyScalar(xt).floor(),St.copy(ve).multiplyScalar(xt).floor(),Ut=ye;if(X!==0&&(G=N),mt.bindFramebuffer(z.FRAMEBUFFER,G)&&mt.drawBuffers(A,G),mt.viewport(Y),mt.scissor(St),mt.setScissorTest(Ut),W){let dt=Dt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,X)}else if(pt){let dt=F;for(let yt=0;yt<A.textures.length;yt++){let Et=Dt.get(A.textures[yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+yt,Et.__webglTexture,X,dt)}}else if(A!==null&&X!==0){let dt=Dt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,dt.__webglTexture,X)}q=-1};function Sh(A){let F=Dt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ae.textureFormatReadable(A.format),F.__typeReadable=Ae.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,X,G,W,pt,Mt,dt=0){if(!(A&&A.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt){mt.bindFramebuffer(z.FRAMEBUFFER,yt);try{let Et=A.textures[dt],Gt=Et.format,ee=Et.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let Tt=Sh(Et);if(Tt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&X>=0&&X<=A.height-W&&z.readPixels(F,X,G,W,ot.convert(Gt),ot.convert(ee),pt)}finally{let Et=et!==null?Dt.get(et).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,G,W,pt,Mt,dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Dt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Mt!==void 0&&(yt=yt[Mt],Array.isArray(yt)&&(yt=yt[0])),yt)if(F>=0&&F<=A.width-G&&X>=0&&X<=A.height-W){mt.bindFramebuffer(z.FRAMEBUFFER,yt);let Et=A.textures[dt],Gt=Et.format,ee=Et.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+dt);let Tt=Sh(Et);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(F,X,G,W,ot.convert(Gt),ot.convert(ee),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ue=et!==null?Dt.get(et).__webglFramebuffer:null;mt.bindFramebuffer(z.FRAMEBUFFER,Ue);let Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Pu(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ie),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ie),z.deleteSync(Se),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,X=0){let G=Math.pow(2,-X),W=Math.floor(A.image.width*G),pt=Math.floor(A.image.height*G),Mt=F!==null?F.x:0,dt=F!==null?F.y:0;kt.setTexture2D(A,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Mt,dt,W,pt),mt.unbindTexture()},this.copyTextureToTexture=function(A,F,X=null,G=null,W=0,pt=0){let Mt,dt,yt,Et,Gt,ee,Tt,ie,Ue,Se=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(X!==null)Mt=X.max.x-X.min.x,dt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,Gt=X.min.y,ee=X.isBox3?X.min.z:0;else{let oe=Math.pow(2,-W);Mt=Math.floor(Se.width*oe),dt=Math.floor(Se.height*oe),A.isDataArrayTexture?yt=Se.depth:A.isData3DTexture?yt=Math.floor(Se.depth*oe):yt=1,Et=0,Gt=0,ee=0}G!==null?(Tt=G.x,ie=G.y,Ue=G.z):(Tt=0,ie=0,Ue=0);let _e=ot.convert(F.format),oi=ot.convert(F.type),At;F.isData3DTexture?(kt.setTexture3D(F,0),At=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(kt.setTexture2DArray(F,0),At=z.TEXTURE_2D_ARRAY):(kt.setTexture2D(F,0),At=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let vi=mt.getParameter(z.UNPACK_ROW_LENGTH),fe=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Kn=mt.getParameter(z.UNPACK_SKIP_PIXELS),ci=mt.getParameter(z.UNPACK_SKIP_ROWS),jr=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,Se.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Et),mt.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ee);let Pn=A.isDataArrayTexture||A.isData3DTexture,Jn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let oe=Dt.get(A),ti=Dt.get(F),Wi=Dt.get(oe.__renderTarget),Pe=Dt.get(ti.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,Wi.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let je=0;je<yt;je++)Pn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.get(A).__webglTexture,W,ee+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Dt.get(F).__webglTexture,pt,Ue+je)),z.blitFramebuffer(Et,Gt,Et+Mt,Gt+dt,Tt,ie,Tt+Mt,ie+dt,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||A.isRenderTargetTexture||Dt.has(A)){let oe=Dt.get(A),ti=Dt.get(F);mt.bindFramebuffer(z.READ_FRAMEBUFFER,P),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Wi=0;Wi<yt;Wi++)Pn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,oe.__webglTexture,W,ee+Wi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,oe.__webglTexture,W),Jn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ti.__webglTexture,pt,Ue+Wi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ti.__webglTexture,pt),W!==0?z.blitFramebuffer(Et,Gt,Et+Mt,Gt+dt,Tt,ie,Tt+Mt,ie+dt,z.COLOR_BUFFER_BIT,z.NEAREST):Jn?z.copyTexSubImage3D(At,pt,Tt,ie,Ue+Wi,Et,Gt,Mt,dt):z.copyTexSubImage2D(At,pt,Tt,ie,Et,Gt,Mt,dt);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Jn?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(At,pt,Tt,ie,Ue,Mt,dt,yt,_e,oi,Se.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(At,pt,Tt,ie,Ue,Mt,dt,yt,_e,Se.data):z.texSubImage3D(At,pt,Tt,ie,Ue,Mt,dt,yt,_e,oi,Se):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,Tt,ie,Mt,dt,_e,oi,Se.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,Tt,ie,Se.width,Se.height,_e,Se.data):z.texSubImage2D(z.TEXTURE_2D,pt,Tt,ie,Mt,dt,_e,oi,Se);mt.pixelStorei(z.UNPACK_ROW_LENGTH,vi),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fe),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Kn),mt.pixelStorei(z.UNPACK_SKIP_ROWS,ci),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,jr),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(At),mt.unbindTexture()},this.initRenderTarget=function(A){Dt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){B=0,U=0,et=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var K=(s=0,t=0,e=0)=>new k(s,t,e),nt=s=>({value:s});function md(s){return{uT:nt(0),uStrand:nt(null),uCalf:nt(new le(0,0,0,0)),uWake:nt(new le(0,0,0,0)),uTrail:nt(null),uSubsea:nt(null),uSubseaZ:nt(null),uReflection:nt(null),uCoast:nt(0),uRefMatrix:nt(new jt),uAir:nt(0),uScale:nt(1),uWave:nt(s.waves),uSky:nt(s.sky),uCaustic:nt(null),uSun:nt(K(.17,.853,-.495).normalize()),uSide:nt(K(0,0,0)),uShadow:nt(null),uShadowMat:nt(new jt),uShadowStep:nt(1/2048),uShadowMix:nt(1),uReflected:nt(0),uVisitors:nt(Array.from({length:3},()=>new le(0,-8,0,1))),uFoaming:nt(0),uJets:nt(Array.from({length:6},()=>new le)),uRipples:nt(Array.from({length:6},()=>new le(0,0,-10,0))),uPulse:nt(new le(0,0,0,-100)),uKelps:nt(0),uTrench:nt(0),uView:nt(new jt),uInvProj:nt(new jt),uEye:nt(K()),uScreen:nt(new Xt),uPixel:nt(new Xt),uNear:nt(.05),uFar:nt(1200),uBreach:nt(0),uExposure:nt(1),uSwim:nt(0),uQuality:nt(1),uGlow:nt(0)}}var ge=`
uniform float uT,uAir,uShadowStep,uShadowMix,uKelps,uTrench,uBreach,uQuality,uSwim,uGlow;
uniform vec3 uSun,uEye;
uniform vec4 uPulse;
uniform mat4 uShadowMat;
uniform sampler2D uShadow,uWave,uCaustic,uSky;
#define PI 3.14159265359
#define TAU 6.28318530718
#define SAT(a) clamp(a,0.,1.)
float s2(float x){return x*x;}
vec3 lin(vec3 c){return c*c;}
float sqrLen(vec2 v){return dot(v,v);}
float hash(vec2 co){
 vec3 p=fract(vec3(co.xyx)*vec3(.1031,.11369,.13787));
 p+=dot(p,p.yzx+19.19);
 return fract((p.x+p.y)*p.z);
}
vec2 waterUV(vec3 p){return p.xz-p.y*uSun.xz/uSun.y;}
float shadowSoft(vec3 p,vec3 n){
 if(uShadowMix<.01)return 1.;
 vec3 w=(uShadowMat*vec4(p+n*.021,1.)).xyz*.5+.5;
 vec2 offset=abs(w.xy-.5);
 float mask=1.-smoothstep(.41,.495,max(offset.x,offset.y));
 if(mask<.001||w.z>1.||w.z<0.)return 1.;
 float d=w.z-.00034-.00046*(1.-max(0.,dot(n,uSun)));
 // Integrate a quadratic footprint over adjacent shadow texels. As the
 // swimmer crosses a boundary, weights transfer without a quarter-step flash.
 vec2 grid=w.xy/uShadowStep;
 vec2 base=floor(grid)+.5;
 vec2 f=grid-base;
 vec2 a=.5*(.5-f)*(.5-f),b=.75-f*f,c=.5*(.5+f)*(.5+f);
 vec3 x=vec3(a.x,b.x,c.x),y=vec3(a.y,b.y,c.y);
 float s=0.;
 for(int j=0;j<3;j++)for(int i=0;i<3;i++){
   float z=textureLod(uShadow,(base+vec2(i-1,j-1))*uShadowStep,0.).r;
   s+=step(d,z)*x[i]*y[j];
 }
 return mix(1.,s,mask*uShadowMix);
}
float caustic(vec3 p){
 vec2 uv=waterUV(p)*.106;
 float l=texture2D(uCaustic,uv).r;
 float b=texture2D(uCaustic,vec2(.4,-.53)+uv.yx*vec2(.74,-.74)).r;
 return min(2.8,l*3.4+b*1.95);
}
vec3 deepWater(vec3 rd){
 float y=rd.y;
 float dep=max(0.,-uEye.y);
 float deep=SAT((dep-12.)*.032+uTrench*.42);
 vec3 horizon=mix(vec3(.00045,.089,.181),vec3(.00004,.0045,.036),deep);
 vec3 zenith=mix(vec3(.014,.395,.55),vec3(.0004,.05,.217),deep);
 vec3 nadir=mix(vec3(.00045,.023,.068),vec3(.00014,.0015,.014),deep);
 float vertical=pow(max(0.,y),.85);
 vec3 fog=mix(mix(horizon,nadir,smoothstep(0.,.8,-y)),zenith,vertical);
 fog+=vec3(.143,.318,.36)*pow(max(0.,dot(rd,uSun)),10.)*(1.-deep*.74);
 fog+=vec3(.42,.55,.48)*pow(max(0.,dot(rd,uSun)),52.)*(1.-deep*.79);
 fog*=1.+.32*(1.-smoothstep(1.,13.,dep));
 fog=mix(fog,fog*vec3(2.,1.18,.68),uKelps);
 return fog*mix(vec3(1.),vec3(.76,.77,1.13),uTrench)*mix(1.,.49,smoothstep(39.,77.,dep));
}
vec3 attenuation(float d){
 // Clear near field, with a longer transition into the blue at the limit of vision.
 float path=max(0.,d-.55)*mix(.48,1.,smoothstep(2.,21.,d));
 float haze=mix(.94,1.09,uKelps)+.13*uTrench+.55*smoothstep(44.,112.,d);
 return exp(-vec3(.047,.032,.0275)*path*haze)*(1.-smoothstep(86.,110.,d));
}
vec3 fogged(vec3 color,vec3 p){
 vec3 v=p-uEye;float d=max(.001,length(v));vec3 rd=v/d;
 vec3 fog=deepWater(rd);
 vec3 transmit=attenuation(d);
 vec3 f=mix(fog,color,transmit);
 if(uPulse.w>-.1){
   float k=length(p-uPulse.xyz)-uPulse.w;
   float mask=exp(-abs(k)*1.65)+.13*exp(-abs(k+1.8)*.29);
   f+=vec3(.06,.62,.58)*mask*(1.-smoothstep(22.,39.,uPulse.w));
 }
 return f;
}
vec3 lit(vec3 c,vec3 n,vec3 p,float ao,float shine,float scatter){
 vec3 V=normalize(uEye-p);
 float dep=max(0.,-p.y);
 float d=length(uEye-p);
 float nl=dot(n,uSun);
 float direct=SAT((nl+scatter)/(1.+scatter));
 float sky=n.y*.5+.5;
 float shadow=shadowSoft(p,n);
 float deep=SAT((dep-12.)*.027+uTrench*.26);
 float a=exp(-max(0.,dep-10.)*.029);
 float caustics=caustic(p);
 float cLight=mix(.56,1.,1.-deep)*(.58+caustics*.95);
 vec3 blue=mix(vec3(.439,.66,.731),vec3(.095,.29,.5),deep);
 vec3 ambient=blue*(.34+.63*sky)*ao;
 vec3 sunColor=mix(vec3(1.32,1.48,1.37),vec3(.38,.91,1.16),deep);
 sunColor*=mix(vec3(1.),vec3(1.1,1.03,.78),uKelps);
 float l=shadow*cLight*direct*mix(.6,1.,ao);
 float rim=pow(1.-SAT(dot(n,V)),3.);
 float spec=pow(SAT(dot(n,normalize(V+uSun))),26.);
 vec3 res=c*(ambient+sunColor*l)*a;
 res+=sunColor*(spec*.65*l+rim*(.06+.17*direct)*(.5+.5*shadow))*shine*a;
 res+=c*vec3(.6,.78,.84)*scatter*(.45+.35*rim)*ao;
 // A soft, short-range reflection lights small animals and restores warm coral pigments.
 res+=c*vec3(.58,.456,.355)*exp(-d*.102)*ao*(.48+.52*SAT(dot(n,V)));
 res+=c*(.08+.62*uGlow)*vec3(.74,.99,1.)*exp(-d*.071);
 return res;
}
vec3 tangentNormal(vec3 N,vec3 p,vec2 uv,vec3 m){
 vec3 q0=dFdx(p),q1=dFdy(p);vec2 st0=dFdx(uv),st1=dFdy(uv);
 vec3 q1perp=cross(q1,N),q0perp=cross(N,q0);
 vec3 T=q1perp*st0.x+q0perp*st1.x;
 vec3 B=q1perp*st0.y+q0perp*st1.y;
 float scale=inversesqrt(max(1e-18,max(dot(T,T),dot(B,B))));
 return normalize(N*m.z+(T*m.x+B*m.y)*scale);
}
`,Mi=`
vec3 normalInst(mat4 mat,vec3 n){
 mat3 m=mat3(mat);
 return normalize(m*(n/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
}
`,wn=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Bo=`
uniform mat4 uView,uInvProj;
uniform vec2 uScreen,uPixel;
uniform float uNear,uFar,uExposure;
varying vec2 vUv;
float linearZ(float z){return uNear*uFar/(uFar-z*(uFar-uNear));}
vec3 viewRay(vec2 uv){return (uInvProj*vec4(uv*2.-1.,.5,1.)).xyz;}
vec3 worldRay(vec2 uv){return mat3(uView)*viewRay(uv);}
`;function Bt(s,t,e,i={}){return new ki({uniforms:s,vertexShader:t,fragmentShader:e,...i})}var{sin:H,cos:st,sqrt:Y_,min:ce,max:Vt,abs:ae,pow:K_,atan2:Vo,hypot:se,exp:Uv,floor:Fr,PI:ue}=Math,Rt=ue*2,si=ue/180,gd=s=>ce(1,Vt(0,s)),Pt=(s,t,e)=>ce(e,Vt(t,s)),yi=(s,t,e)=>s+(t-s)*e,_t=(s,t,e)=>{let i=gd((e-s)/(t-s));return i*i*(3-2*i)},ri=(s,t,e,i)=>yi(s,t,1-Uv(-e*i)),Gs=s=>Vo(H(s),st(s)),Me=s=>s*s;function Zt(s=19789){let t=(e=0,i=1)=>(s^=s<<13,s^=s>>>17,s^=s<<5,yi(e,i,(s>>>0)/4294967296));return t.pick=e=>e[Fr(t()*e.length)],t.int=(e,i)=>Fr(t(e,i+1)),t.bell=()=>2*(t()+t()+t()-1.5),t}var zv=Zt(10590),Ov=Float32Array.from({length:65536},()=>zv(-1,1)),Go=(s,t,e=0)=>Ov[s*1039+t*3767+e*73&65535];function gi(s,t,e=0){let i=Fr(s),n=Fr(t),r=Fr(e),a=_t(0,1,s-i),o=_t(0,1,t-n),c=l=>yi(yi(Go(i,n,l),Go(i+1,n,l),a),yi(Go(i,n+1,l),Go(i+1,n+1,l),a),o);return r===e?c(r):yi(c(r),c(r+1),_t(0,1,e-r))}function ln(s,t,e=0,i=4,n=.5){let r=0,a=1;for(let o=0;o<i;o++){r+=gi(s,t,e)*a;let c=s*.73-t*1.88;t=s*1.88+t*.73+75,s=c-5,e=e*2.013+34,a*=n}return r}function vd(s,t){let e=1;for(;e<s.length-1&&s[e][0]<t;)e++;let i=s[e-1],n=s[e],r=s[Vt(0,e-2)],a=s[ce(s.length-1,e+1)],o=n[0]-i[0],c=gd((t-i[0])/o),l=1-c;return i.slice(1).map((h,d)=>{d++;let f=o*(n[d]-r[d])/(n[0]-r[0]),p=o*(a[d]-i[d])/(a[0]-i[0]);return(h-r[d])*(n[d]-h)<0&&(f=0),(n[d]-h)*(a[d]-n[d])<0&&(p=0),yi(h,n[d],c*c*(3-2*c))+c*l*(l*f-c*p)})}var kv=`
uniform float uT;
uniform vec3 uEye;
uniform vec4 uPulse;
attribute vec4 iSeed;
attribute vec4 iDrift;
varying vec3 vNormal,vPos;
varying vec2 vUv;
varying float vGlitter,vTail;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
vec3 path(float a,float latitude,float z,float time){
 float r=4.98+(1.88+sin(z*.56+time*.83)*.37)*latitude;
 r+=.435*sin(3.*a+.27*z-time*.78)+.32*cos(a*5.+time*.52+z*.25);
 r+=.49*sin(.62*z+.43*time)+.009*z*z;
 r+=smoothstep(2.,9.,z)*(.38+.54*sin(1.83*a+time*.463));
 vec2 xy=r*vec2(cos(a),sin(a));
 xy.x+=.66*cos(.36*z-time*.44);
 xy.y+=.43*sin(.49*z+time*.62)+.52*cos(a*2.+time*.29+z*.15);
 vec3 p=vec3(xy,z);
 p.yz=rot(-.187+.062*sin(time*.27))*p.yz;
 p.xz=rot(.196+.085*cos(time*.21))*p.xz;
 return vec3(4.23,-23.56,-150.15)+p;
}
void main(){
 float t=uT;
 float a=iSeed.x+t*(.318+iDrift.y*.073)+.15*sin(t*.62+iDrift.z);
 float rad=iSeed.y+.13*sin(1.43*t+iSeed.w*6.2);
 float z=iSeed.z*9.36+.8*sin(a*2.+.73*t+iSeed.w*2.)+iDrift.w;
 vec3 mid=path(a,rad,z,t);
 vec3 f=normalize(path(a+.045,rad+.005*cos(t+iSeed.w*5.),z+.072*sin(a+iSeed.w*8.),t)-mid);
 vec3 eye=mid-uEye;
 float d=length(eye);
 float avoid=1.-smoothstep(.15,2.14,d);
 vec3 delta=eye/max(.001,d);
 mid+=delta*(avoid*1.49);
 f=normalize(f+delta*avoid*.88);
 vec3 side=normalize(cross(vec3(.07,.08,1.),f));
 vec3 up=normalize(cross(f,side));
 float b=iDrift.x*.66+sin(a*2.+z*.171+t*.83)*.63+.39*sin(2.4*t+iSeed.x*1.45);
 mat3 basis=mat3(side*cos(b)+up*sin(b),-side*sin(b)+up*cos(b),f);
 vec3 body=position;
 float tail=1.-smoothstep(-1.,.2,body.z);
 body.x+=.174*tail*tail*sin(11.*t+iSeed.x*37.+body.z*3.);
 body.y*=.725;
 vTail=1.-smoothstep(-.89,-.72,body.z);
 vPos=mid+basis*body*(.188+.071*iSeed.w)*(1.-smoothstep(62.,101.,d));
 vNormal=normalize(basis*normal);
 vUv=uv;
 vGlitter=.5+.5*sin(t*4.+iDrift.z+z*.46);
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,Bv=ge+`
uniform sampler2D uFish;
varying vec3 vNormal,vPos;
varying vec2 vUv;
varying float vGlitter,vTail;
void main(){
 vec3 n=normalize(vNormal);
 if(!gl_FrontFacing)n=-n;
 vec3 V=normalize(uEye-vPos);
 vec3 skin=texture2D(uFish,vUv).rgb;
 float spec=pow(SAT(dot(reflect(-uSun,n),V)),5.);
 float f=SAT(dot(uSun,n)*.5+.5);
 float a=SAT(dot(n,V));
 vec3 body=lin(skin)*vec3(.43,.89,1.18)*(.39+1.02*f)*(.52+.87*vGlitter);
 body+=vec3(.074,.208,.32)*pow(1.-a,2.)+vec3(.42,.92,1.46)*spec;
 body+=lin(skin)*vec3(.152,.205,.241)*a;
 body=mix(body,vec3(.79,.89,.21)*(.21+.62*f+.53*vGlitter),vTail*.75);
 gl_FragColor=vec4(fogged(body,vPos),1.);
}`,Ho=class{constructor(t){this.o=t;let e=t.assets.silver,i=new Hn,n=e.geo[2];i.index=n.index;for(let c of["position","uv","normal"])i.setAttribute(c,n.getAttribute(c));let r=Zt(2382),a=[],o=[];for(let c=0;c<10240;c++){let l=r(0,Rt),h=Math.sqrt(r());a.push(r(0,Rt),h*Math.cos(l),h*Math.sin(l),r()),o.push(r(-1,1),r(-.65,.65),r(0,Rt),r.bell()*.87)}i.setAttribute("iSeed",new Re(new Float32Array(a),4)),i.setAttribute("iDrift",new Re(new Float32Array(o),4)),this.m=new he(i,Bt({...t.g,uFish:nt(e.map)},kv,Bv,{side:Qt})),this.mid=K(4.23,-23.56,-150.15),this.m.frustumCulled=!0,i.boundingSphere=new bi(this.mid,21),t.scene.add(this.m)}update(){let t=this.o.cam.position,e=t.distanceTo(this.mid);if(this.m.visible=e<122&&!this.o.lastAir,this.m.geometry.instanceCount=Math.ceil([3600,6780,10240][this.o.quality]*(1-.84*_t(39,98,e))),e<33){let i=t.clone().sub(this.mid);i.z=0,i.lengthSq()<.02&&(i.x=1),i.setLength(5.2),i.add(this.mid),i.z=this.mid.z+Math.max(-5,Math.min(5,t.z-this.mid.z));for(let n=0;n<8;n++){let r=this.mid.clone();r.x+=Math.cos(n*Math.PI/4)*5.3,r.y+=Math.sin(n*Math.PI/4)*5.3,r.z=i.z,this.o.fauna.seen.push({id:"silver",p:r,d:r.distanceTo(this.o.listener||t),size:2.8})}}}};var Wo=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(u){r=u.instance,r.exports.__wasm_call_ctors()});function o(u){for(var g=new Uint8Array(u.length),y=0;y<u.length;++y){var x=u.charCodeAt(y);g[y]=x>96?x-97:x>64?x-39:x+4}for(var S=0,y=0;y<u.length;++y)g[S++]=g[y]<60?i[g[y]]:(g[y]-60)*64+g[++y];return g.buffer.slice(0,S)}function c(u,g,y,x,S,M,b){var w=u.exports.sbrk,R=x+3&-4,E=w(R*S),C=w(M.length),I=new Uint8Array(u.exports.memory.buffer);I.set(M,C);var N=g(E,x,S,C,M.length);if(N==0&&b&&b(E,R,S),y.set(I.subarray(E,E+x*S)),w(E-w(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],f=0;function p(u){var g={object:new Worker(u),pending:0,requests:{}};return g.object.onmessage=function(y){var x=y.data;g.pending-=x.count,g.requests[x.id][x.action](x.value),delete g.requests[x.id]},g}function v(u){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([g],{type:"text/javascript"}),x=URL.createObjectURL(y),S=d.length;S<u;++S)d[S]=p(x);for(var S=u;S<d.length;++S)d[S].object.postMessage({});d.length=u,URL.revokeObjectURL(x)}function _(u,g,y,x,S){for(var M=d[0],b=1;b<d.length;++b)d[b].pending<M.pending&&(M=d[b]);return new Promise(function(w,R){var E=new Uint8Array(y),C=++f;M.pending+=u,M.requests[C]={resolve:w,reject:R},M.object.postMessage({id:C,count:u,size:g,source:E,mode:x,filter:S},[E.buffer])})}function m(u){var g=u.data;self.ready.then(function(y){if(!g.id)return self.close();try{var x=new Uint8Array(g.count*g.size);c(y,y.exports[g.mode],x,g.count,g.size,g.source,y.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:x},[x.buffer])}catch(S){self.postMessage({id:g.id,count:g.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(u){v(u)},decodeVertexBuffer:function(u,g,y,x,S){c(r,r.exports.meshopt_decodeVertexBuffer,u,g,y,x,r.exports[l[S]])},decodeIndexBuffer:function(u,g,y,x){c(r,r.exports.meshopt_decodeIndexBuffer,u,g,y,x)},decodeIndexSequence:function(u,g,y,x){c(r,r.exports.meshopt_decodeIndexSequence,u,g,y,x)},decodeGltfBuffer:function(u,g,y,x,S,M){c(r,r.exports[h[S]],u,g,y,x,r.exports[l[M]])},decodeGltfBufferAsync:function(u,g,y,x,S){return d.length>0?_(u,g,y,h[x],l[S]):a.then(function(){var M=new Uint8Array(u*g);return c(r,r.exports[h[x]],M,u,g,y,r.exports[l[S]]),M})}}})();var Xl=window.PELAGIA.files,bd="whale dolphin turtle ray manta shark idol yellow parrot silver lion brain star sponge clam sprig".split(" "),xd=["rock.avif","rock-n.avif","sand.avif","sand-n.avif","sky.avif","waves.png"];async function yd(s){let t=Xl[s],e=await fetch(t);if(!e.ok)throw Error(s+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function _d(s,t=!0,e=!1){let i=await createImageBitmap(s,{imageOrientation:e?"flipY":"none",colorSpaceConversion:"none",premultiplyAlpha:"none"}),n=new di(i);return n.wrapS=t?nn:Ci,n.wrapT=t?nn:Ci,n.flipY=!1,n.anisotropy=4,n.needsUpdate=!0,n}async function Gv(s){let t=await yd(s+".reef"),e=new DataView(t.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=h=>t.subarray(4+e+i[h][0],4+e+i[h][0]+i[h][1]),r=h=>_d(new Blob([n(h)],{type:"image/webp"})),a=Promise.all([r("albedo"),i.normal?r("normal"):null]);await Wo.ready;let o=[0,1,2].map(h=>{let[d,f]=i["size"+h],p=new Int16Array(d*8),v=new Uint16Array(f);Wo.decodeVertexBuffer(new Uint8Array(p.buffer),d,16,n("v"+h)),Wo.decodeIndexBuffer(new Uint8Array(v.buffer),f,2,n("i"+h));let _=new Float32Array(d*3),m=new Float32Array(d*3),u=new Float32Array(d*2);for(let g=0;g<d;g++){for(let y=0;y<3;y++)_[g*3+y]=p[g*8+y]/24576,m[g*3+y]=p[g*8+3+y]/2047;u[g*2]=p[g*8+6]/24576,u[g*2+1]=p[g*8+7]/24576}return Sd(_,v,u,m)}),[c,l]=await a;return{id:s,geo:o,map:c,normal:l}}function Sd(s,t,e,i,n){let r=new Ee;return t&&r.setIndex(Array.isArray(t)?t:new ui(t,1)),r.setAttribute("position",new Wt(s,3)),e&&r.setAttribute("uv",new Wt(e,2)),i?r.setAttribute("normal",new Wt(i,3)):r.computeVertexNormals(),n&&r.setAttribute("color",new Wt(n,3)),r}function ai(){let s=[],t=[],e=[],i=[],n=[];return{pos:s,idx:t,uv:e,nor:i,color:n,add(r,a,o,c,l,h){return s.push(r,a,o),e.push(c,l),h&&n.push(...h),s.length/3-1},quad(r,a,o,c){t.push(r,a,o,o,c,r)},done(){return Sd(s,t,e,i.length?i:null,n.length?n:null)}}}async function Md(s){let t={},e=0,i=()=>s(++e/(bd.length+xd.length)),n=[...xd.map(a=>async()=>{let o=Xl[a]instanceof ImageData?Xl[a]:new Blob([await yd(a)],{type:"image/"+a.split(".").pop()});t[a.split(".")[0]]=await _d(o,a!=="sky.avif")}),...bd.map(a=>async()=>{t[a]=await Gv(a)})];async function r(){for(;n.length;)await n.shift()(),i()}return await Promise.all(Array.from({length:8},r)),t}function Vv(s){let t=ai(),e=s?112:56,i=s?28:14;for(let r=0;r<=i;r++){let a=r/i,o=a*1.79;for(let c=0;c<=e;c++){let l=c/e,h=Rt*l,d=H(o)*(.926+.014*H(h*12+.25)+.018*H(h*6-1.3)*a),f=a**6,p=.167+.75*st(o)+f*(.042*st(12*h)+.015*H(24*h)),v=t.add(st(h)*d,p,H(h)*d,l,a,[0,0,0]);r&&c&&t.quad(v-e-2,v-e-1,v,v-1)}}let n=Zt(46897);for(let r=0;r<51;r++){let a=r<4,o=Rt*r/47+(a?r*1.476:0),c=a?n(.53,1.03):n(.68,1.9),l=a?.164:n(.696,.846),h=s?24:12,d=n(0,Rt);for(let f=0;f<=h;f++){let p=f/h,v=(a?.24:.087)-p*c,_=l-p*(.038+.06*H(p*7+d))+.028*H(p*11+o),m=(a?.079+.042*H(d+p*41):.007+.0031*H(d+p*9))*(1-p*.85),u=o+H(p*6+d)*.047,g=_*st(u),y=_*H(u),x=a?p*11+o:o+1.33,S=t.add(g+m*st(x),v,y+m*H(x),0,p,[a?2:1,d,c]);t.add(g-m*st(x),v,y-m*H(x),1,p,[a?2:1,d,c]),f&&t.quad(S-2,S-1,S+1,S)}}return t.done()}var Hv=`
uniform float uT;
varying vec2 vUv;
varying vec3 vPos,vNormal,vTag,vTint;
varying float vBeat;
void main(){
 vec3 p=position;
 mat4 m=instanceMatrix;
 float t=uT*(1.74+.23*fract(m[3].z))+m[3].x*.73+m[3].z*.34;
 float beat=sin(t);
 float tail=clamp(-p.y,0.,2.);
 float pulse=.936+.11*sin(t-.65*p.y+tail*2.15);
 p.xz*=pulse;
 p.y*=1.-.134*beat;
 if(color.x>.5){
   p.x+=tail*(.13*sin(t*.83+tail*2.8)+.088*sin(color.y+tail*6.-t));
   p.z+=tail*.089*cos(t*.65+uv.y*5.5+color.y);
   p.x+=tail*.12;
 }
 vNormal=normalize(mat3(m)*normal+vec3(0.,.000001,0.));
 vPos=(m*vec4(p,1.)).xyz;
 vUv=uv;vTag=color;vTint=instanceColor;
 vBeat=beat;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}
`,Wv=ge+`
varying vec2 vUv;
varying vec3 vPos,vNormal,vTag,vTint;
varying float vBeat;
void main(){
 vec3 v=uEye-vPos;
 float d=length(v);
 v/=max(.001,d);
 vec3 N=normalize(vNormal);
 float facing=SAT(abs(dot(N,v)));
 float rim=pow(1.-facing,2.55);
 float a=vUv.x*TAU;
 float t=vUv.y;
 float emission;
 vec3 tint=vTint;
 if(vTag.x<.5){
   float lining=sin(12.*a-.68*t+.26*sin(PI*t));
   float ribs=pow(max(0.,1.-abs(lining)),11.)*smoothstep(0.,.36,t);
   float vein=.34*pow(max(0.,cos(36.*a+.68*sin(11.*t))),9.)*t*t;
   float lip=pow(t,13.)*(.67+.26*sin(a*24.)+.13*cos(9.*a+uT));
   vec2 xy=vec2(cos(a),sin(a))*t;
   vec2 point=abs(xy)-vec2(.144);
   float loop=abs(length(point*vec2(1.,.94))-.1);
   float heart=.093*exp(-loop*105.);
   float glitter=texture2D(uWave,vec2(a,t)*vec2(.32,.63)+uT*.018).b;
   float micro=.093*smoothstep(.46,.88,glitter)*smoothstep(.54,.95,t);
   emission=.02+.043*(1.-t)+rim*.40+ribs*.159+lip*1.12+vein*.34+heart+micro;
   emission*=.78+.31*glitter;
   tint=mix(tint,tint+vec3(.26,.32,.37),.28*rim+.44*lip+ribs*.097);
 }else{
   float edge=sin(vUv.x*PI);
   emission=(vTag.x>1.5?.128:.27)*(1.-smoothstep(.08,1.,t))*edge;
   emission*=.68+.27*cos(uT+t*9.+vTag.y);
 }
 float pulseBoost=1.+.091*vBeat;
 float fade=exp(-.059*max(0.,d-3.3))*(1.-smoothstep(40.,64.,d))*smoothstep(.05,.98,d);
 float wave=exp(-abs(uPulse.w-d)*.85);
 vec3 rgb=tint*emission*pulseBoost*(1.+wave*.68)*fade;
 gl_FragColor=vec4(clamp(rgb,0.,5.),1.);
}`,Vs=class{constructor(t){this.o=t,this.people=[];let e=Bt(t.g,Hv,Wv,{side:Qt,transparent:!0,depthWrite:!1,vertexColors:!0,blending:Ii,forceSinglePass:!0});this.batches=[!0,!1].map(a=>{let o=new ei(Vv(a),e,180);return o.instanceColor=new Re(new Float32Array(540),3),o.frustumCulled=!1,o.renderOrder=4,t.scene.add(o),o});let i=Zt(225146),n=[[.074,.736,1.62],[.16,.37,1.12],[1.18,.095,.589],[.147,.56,1.31],[.839,.13,.988]],r=(a,o,c,l,h)=>this.people.push({x:a,y:o,z:c,r:l,tint:n[h],phase:i(0,Rt),speed:i(.39,.79)});for(let a=0;a<126;a++){let o=i(-23,21),c=i(-43.6,-15.2),l=i(-208,-169.5);ae(o+2)<5.5&&ae(c+29)<4.2||r(o,c,l,i(.45,1.49),i.pick([0,0,1,1,2,2,3,3,4]))}for(let[a,o,c,l,h]of[[-5.7,-27.8,-174.1,1.05,2],[3.1,-26.4,-176,.87,0],[1.9,-31.7,-175.1,1.28,1],[-4.87,-31.8,-178.1,1.24,0],[-7.24,-27.2,-181.3,1.45,1],[1.97,-27.35,-181.62,1.35,2],[-6.6,-28.2,-185.8,1.72,0],[-4.79,-26.2,-186.95,1.18,1],[-.33,-31.81,-185.21,.92,3],[1.68,-33.4,-182,.74,2],[-.07,-29.02,-188.67,1.22,2],[-2.9,-25.35,-191.25,1.1,0],[-7.14,-29.9,-195.37,1.3,2],[-1.13,-26.19,-197.8,1.53,1],[-6,-23.71,-203,1.22,0],[3.38,-23.1,-207,.87,2]])r(a,o,c,l,h);this.dummy=new Ie}update(t){let e=this.o.cam.position,i=this.dummy;for(let n of this.batches)n.count=0;if(Me(e.x)+Me(e.z+189)<Me(100))for(let n of this.people){let r=n.phase+t*n.speed,a=H(1.75*t+n.phase);i.position.set(n.x+.47*H(r*.63),n.y+1.05*H(r*.44)+.18*a,n.z+.63*st(.38*r));let o=e.distanceTo(i.position);if(o>68||(o<22&&this.o.fauna.seen.push({id:"jelly",p:i.position.clone(),d:this.o.listener?i.position.distanceTo(this.o.listener):o,size:n.r*1.8}),!this.o.inView(i.position,n.r*3.45)))continue;i.rotation.set(.172*st(.63*r),r*.195,.2*H(r*.43)),i.scale.setScalar(n.r),i.updateMatrix();let c=this.batches[o<18*n.r&&this.o.quality>0?0:1];c.setMatrixAt(c.count,i.matrix),c.instanceColor.setXYZ(c.count++,...n.tint)}for(let n of this.batches)n.visible=n.count>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0}};var qv=`
uniform float uT,uAir,uSwim,uBreach;
uniform vec2 uScreen;
uniform vec3 uEye;
attribute vec4 aKind;
varying vec4 vEffect;
varying float vShine;
void main(){
 vec3 p=position;
 float s=aKind.y,t=uT;
 float k=aKind.x;
 float alpha=1.;
 float sz=aKind.z;
 if(k<.5){
   p+=vec3(.29*sin(.56*t+7.*s),t*(.032+s*.064),.29*cos(.74*t+6.1*s));
   p=uEye+mod(p-uEye+14.,28.)-14.;
   float d=length(p-uEye);
   alpha=(1.-smoothstep(6.,10.,d))*smoothstep(.72,2.1,d)*(.095+s*.245);
   alpha*=1.-uAir;
   sz*=1.+.06*sin(1.6*t+s*43.);
 }else if(k<1.5){
   float f=fract(s+uT*aKind.w);
   p.y+=f*31.;
   p.x+=sin(7.1*f+37.*s)*.53+.19*sin(2.7*uT+s*53.);
   p.z+=cos(4.5*f+47.*s)*.41;
   alpha=smoothstep(0.,.09,f)*(1.-smoothstep(.84,1.,f))*(1.-uAir);
   alpha*=1.-smoothstep(15.,27.,length(p-uEye));
   sz*=.6+.65*f;
 }else{
   float phase=2.5-uBreach;
   float age=(phase-s*.32)*.86;
   vec3 delta=vec3(p.x*age*1.17,p.y*age-.5*10.2*age*age,-p.z*mix(.62,1.,age));
   vec3 viewP=delta+vec3(.23*s-.12,-.57,0.);
   p=uEye+viewP*mat3(viewMatrix);
   alpha=uAir*smoothstep(.0,.09,age)*(1.-smoothstep(.57,1.44,age));
   sz*=.78+.37*age;
 }
 float d=length(uEye-p);
 vec4 v=viewMatrix*vec4(p,1.);
 float rad=sz*projectionMatrix[1][1]*uScreen.y/max(.09,-v.z);
 vShine=.77+.24*sin(s*742.+uT*1.8);
 alpha*=smoothstep(.29,1.,rad)*smoothstep(.05,.49,d);
 alpha*=1.-smoothstep(-.34,.05,p.y)*step(k,1.5);
 gl_PointSize=clamp(rad,.94,k<.5?3.8:158.);
 gl_Position=projectionMatrix*v;
 if(alpha<.009)gl_Position=vec4(2.,2.,2.,1.);
 vEffect=vec4(k,alpha,d,s);
}`,Xv=`
varying vec4 vEffect;
varying float vShine;
void main(){
 vec2 uv=gl_PointCoord*2.-1.;
 float r=length(uv);
 if(r>=1.)discard;
 float alpha=vEffect.y;
 vec3 col;
 if(vEffect.x<.5){
    alpha*=exp(-r*r*3.4)*.52;
    col=vec3(.59,.86,.96)*vShine;
 }else{
    vec3 n=vec3(uv,sqrt(1.-r*r));
    float a=pow(1.-n.z,2.);
    float spec=pow(max(0.,dot(n,normalize(vec3(-.32,-.54,.78)))),23.);
    float edge=smoothstep(.42,.96,r);
    float light=smoothstep(.46,.93,uv.y);
    float haze=1.-smoothstep(.07,.94,r);
    col=mix(vec3(.018,.11,.175),vec3(.53,.842,.96),light*.88);
    col+=vec3(.61,.88,1.)*a+spec*vec3(2.8,3.,3.1);
    alpha*=(.18+haze*.17+spec*.9+edge*.53+light*.29)*(1.-smoothstep(.91,1.,r));
    alpha*=.83;
 }
 gl_FragColor=vec4(col,min(.99,alpha));
}`;function wd(s){let t=[],e=[],i=Zt(93408),n=(o,c,l,h,d,f=0)=>{t.push(o,c,l),e.push(h,i(),d,f)};for(let o=0;o<336;o++)n(i(-14,14),i(-14,14),i(-14,14),0,i(.003,.0115));for(let[o,c,l]of[[-2,-26,-17],[3,-28,-40],[-4,-24,-57],[2.1,-31,-76],[-1.35,-35,-98],[3,-41,-128],[1.4,-42,-136],[-.8,-43,-155],[-7.4,-47,-186],[2,-43,-194],[-3,-25,-206],[9.3,-31,-215],[-85,-27,-44],[84,-32,-73],[97,-42,-168],[-103,-41,-165],[63,-23,31]])for(let h=0;h<29;h++)n(o+i.bell()*.69,c,l+i.bell()*.7,1,.009+.102*i()**3,i(.018,.046));for(let o=0;o<164;o++)n(i(-3,3),i(2.7,7.1),i(1.15,5.86),2,i(.004,.029));let r=new Ee;r.setAttribute("position",new Wt(t,3)),r.setAttribute("aKind",new Wt(e,4));let a=new is(r,Bt(s.g,qv,Xv,{transparent:!0,depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=9,s.scene.add(a)}function jv(){let s=ai(),t=Zt(17718),e=114,i=144,n=[];for(let r of[-1,0,1])for(let a=0;a<10;a++){let o=.07+.095*a+t(-.027,.027);n.push([r*.62+t(-.06,.06),o,t(.034,.061)])}for(let r=0;r<=e;r++){let a=r/e,o=1.168*Math.sqrt(1-a**13)*(.97+.025*st(a*5));for(let c=0;c<=i;c++){let l=c/i*2-1,h=l*o,d=-.57-a*1.3,f=-.886+.017*st(a*3.8)-.131*l*l-.29*_t(.94,1,a);f+=.013*st(l*11)*H(2.4*a)+.0016*st(19*l+35*a+l*l*9);let p=0;for(let _ of n){let m=(Me((l-_[0])*o)+Me((a-_[1])*1.19))/Me(_[2]);p+=_[2]*Math.exp(-2.7*m)}f+=p*.59;let v=s.add(h,f,d,l,a,[p*15,0,0]);r&&c&&s.quad(v-i-2,v-i-1,v,v-1)}}return s.done()}var Yv=`
uniform float uT,uSwim,uChin;
varying vec3 vN,vView,vSurf;
varying vec2 vUv;
varying float vRelief;
void main(){
 vec3 p=position;
 vSurf=p;vUv=uv;vRelief=color.r;
 p.y*=uChin+.019*sin(uT*1.63)+.026*uSwim*sin(2.75*uT);
 p.y*=1.565/projectionMatrix[1][1];
 p.x+=.028*sin(uT*1.36);
 p.x*=1.-.23*clamp((projectionMatrix[0][0]/projectionMatrix[1][1]-.86),0.,1.);
 vN=normalize(normal*mat3(viewMatrix));
 vView=p*mat3(viewMatrix);
 gl_Position=projectionMatrix*vec4(p,1.);
 gl_Position.z=(gl_Position.z+gl_Position.w)*.092-gl_Position.w*.34;
}`,Kv=ge+`
uniform sampler2D tSkin;
varying vec3 vN,vView,vSurf;
varying vec2 vUv;
varying float vRelief;
void main(){
 vec3 n=normalize(vN),eye=-normalize(vView);
 vec2 uv=vSurf.xz;
 vec3 bump=texture2D(uWave,uv*vec2(.77,.291)).xyz-.5;
 vec3 grain=texture2D(tSkin,uv*vec2(1.03,.59)).rgb;
 float spot=texture2D(uWave,uv*vec2(.69,1.27)).b;
 n=normalize(n+bump*.159+(grain-.5)*.119);
 float facing=SAT(dot(eye,n));
 float rim=pow(1.-facing,3.);
 float light=pow(SAT(dot(reflect(-eye,n),uSun)),20.);
 float fleck=smoothstep(.245,.49,grain.b*(.42+spot*.58)+.288*vRelief);
 float stripe=sin(vSurf.x*23.+.5*sin(vSurf.z*5.));
 vec3 c=vec3(.003,.008,.021)+vec3(.005,.014,.019)*max(0.,dot(uSun,n));
 c+=vec3(.019,.048,.084)*rim+vec3(.053,.123,.2)*light;
 c+=vec3(.15,.192,.212)*fleck;
 c*=.69+.29*caustic(vView+uEye);
 c*=.62+grain.g*1.09+.17*stripe;
 c*=mix(1.,.54,smoothstep(.06,.27,vRelief));
 c*=mix(1.,.32,uTrench);
 gl_FragColor=vec4(c,1.);
}`,qo=class{constructor(t){this.o=t,this.m=new he(jv(),Bt({...t.g,tSkin:nt(t.assets.rock),uChin:nt(1)},Yv,Kv,{vertexColors:!0,side:rn,depthWrite:!0})),this.m.renderOrder=11,this.m.frustumCulled=!1,this.enabled=!0,t.scene.add(this.m)}update(){let t=this.o;if(this.m.visible=this.enabled&&!t.lastAir,!this.m.visible)return;let e=t.cam.rotation.x;this.m.material.uniforms.uChin.value=1.087-.153*_t(-.058,.775,e)+.23*_t(-16,-23,t.cam.position.y)*(1-_t(.16,.79,e))}};var ls={x:226,z:134,r:263},De=[{name:"\u73CA\u745A\u957F\u5ECA",en:"CORAL PASS",pos:[0,-12,0],to:[0,-11.9,0,7,-5],r:47,detail:"\u9633\u5149\u7A7F\u8FC7\u7901\u77F3\u7684\u7F1D\u9699\uFF0C\u6CBF\u6C99\u7EB9\u5411\u5317\u6E38\u53BB\u3002"},{name:"\u6F6E\u6C50\u77F3\u95E8",en:"TIDAL ARCH",pos:[-2,-13,-65],to:[-2,-13.8,-51,-3,5],r:32,detail:"\u7A7F\u8FC7\u77F3\u95E8\uFF0C\u7901\u58C1\u5916\u7684\u6D77\u6C34\u6E10\u6E10\u53D8\u84DD\u3002"},{name:"\u98DE\u7FFC\u6D77\u5CE1",en:"RAY STRAIT",pos:[3,-9,-106],to:[0,-15,-92,6,23],r:29,detail:"\u62AC\u5934\u770B\uFF0C\u6210\u7FA4\u7684\u767D\u70B9\u9E70\u9CD0\u6B63\u5728\u6ED1\u7FD4\u3002"},{name:"\u94F6\u9CDE\u98CE\u66B4",en:"SILVER SPIRAL",pos:[4,-23,-148],to:[2,-20,-129.6,7,-9],r:30,detail:"\u987A\u7740\u9C7C\u7FA4\u65CB\u8F6C\u7684\u65B9\u5411\uFF0C\u7A7F\u8FC7\u6F29\u6DA1\u7684\u4E2D\u5FC3\u3002"},{name:"\u661F\u706F\u6C34\u57DF",en:"MOONLIT DRIFT",pos:[-3,-30,-190],to:[0,-30.5,-173,-9,6],r:34,detail:"\u6C34\u6BCD\u968F\u6697\u6D41\u7F13\u6162\u8D77\u4F0F\uFF0C\u6DF1\u5904\u4EAE\u8D77\u4E00\u7247\u661F\u5149\u3002"},{name:"\u767D\u4E91\u4E4B\u6D77",en:"OPEN SKY",pos:[8,1.5,-216],to:[8,1.55,-216,0,6],r:40,detail:"\u6D6E\u51FA\u6C34\u9762\uFF0C\u542C\u6D6A\u82B1\u548C\u8FDC\u5904\u7684\u6D77\u9E1F\u3002"},{name:"\u7FE1\u7FE0\u85FB\u6797",en:"KELP FOREST",pos:[-82,-13,-36],to:[-89,-11.2,-23,18,1],r:41,detail:"\u660E\u6697\u4EA4\u9519\u7684\u5DE8\u85FB\u4E4B\u95F4\uFF0C\u7EFF\u6D77\u9F9F\u5E38\u5728\u6797\u7F18\u4F11\u61A9\u3002"},{name:"\u6C89\u6CA1\u56DE\u5ECA",en:"THE SUNKEN COURT",pos:[88,-23,-67],to:[87,-20,-45,1,-8],r:40,detail:"\u77F3\u67F1\u5411\u6DF1\u5904\u5EF6\u4F38\uFF0C\u73CA\u745A\u5DF2\u722C\u6EE1\u5EAD\u9662\u3002"},{name:"\u9CB8\u6B4C\u6DF1\u6E7E",en:"WHALESONG",pos:[-103,-23,-161],to:[-99,-22.6,-134,-15,16],r:52,detail:"\u5C4F\u606F\u9760\u8FD1\u9CB8\u7FA4\uFF0C\u8BA9\u4F4E\u6C89\u7684\u6B4C\u58F0\u73AF\u7ED5\u8EAB\u8FB9\u3002"},{name:"\u661F\u6591\u6D77\u53F0",en:"STARBANK",pos:[99,-21,-177],to:[99,-20,-158,-6,10],r:45,detail:"\u65AD\u5D16\u4E4B\u5916\uFF0C\u9CB8\u9CA8\u6E38\u8FC7\u77F3\u5CF0\u95F4\u7684\u84DD\u8272\u6C34\u9053\u3002"},{name:"\u6D45\u6C99\u6CFB\u6E56",en:"SUNLIT LAGOON",pos:[69,-6,32],to:[56,-6,43,36,7],r:39,detail:"\u8FD9\u91CC\u6C34\u6E05\u6C99\u767D\uFF0C\u5BBD\u543B\u6D77\u8C5A\u5E38\u7ED3\u4F34\u6E38\u8FC7\u3002"},{name:"\u6930\u98CE\u5C9B",en:"PALM CAY",pos:[144,1,9],to:[98,1.4,39,58,6],r:57,detail:"\u6CBF\u6930\u5F71\u4E0E\u6D6A\u82B1\u7ED5\u5C9B\u6E38\u4E00\u5708\uFF0C\u518D\u6F5C\u5165\u4E1C\u5CB8\u7901\u76D8\u3002"}],Xn=[0,12,20,29,38,53.7],Tn=s=>1.7*H(-s*.078)+.55*H(-s*.159),Xo=s=>4.85+.74*H(s*.21)+.43*st(s*.34)+.75*st(s*.093),jl=(s,t,e)=>Math.exp(-(s*s+t*t)/(e*e));function de(s,t){let e=se(s,t+84),i=ln(s*.027,t*.027,0,3),n=-32-13*_t(10,-138,t)+i*6+gi(s*.011,t*.011)*9;n+=7*gi(.078*s,.078*t)*_t(70,180,e),n-=39*jl(s-4,t+165,63),n-=30*jl(s+108,t+161,56),n-=17*jl(s-103,t+174,46),n=yi(n,-16.8+i*1.8,_t(61,22,se(s+82,t+36))),n=yi(n,-10.2+i*1.2,_t(61,21,se(s-69,t-32))),n=yi(n,-25.5+i*.25,_t(41,22,se(s-88,t+67)));let r=Math.abs(s-Tn(t)),a=-18.5+.84*H(t*.122)+.68*st(t*.23)+.37*i+.12*r;return a+=_t(3,12,r)*(6.7+i*2),n=yi(n,a,_t(31,12,r)*_t(46,15,t)*_t(-101,-78,t)),ce(-5.8,n+.2*gi(s*.52,t*.49)+.053*H(t*3.65+H(s*1.3)))}function Gi(s,t,e){return .24*H(.29*s-.51*t+1.95*e)+.135*H(-.75*s-.36*t+2.56*e)+.075*H(1.28*s-1.14*t+3.34*e)+.038*H(-2.17*s+.58*t+4.41*e)}function jo(s){if(s.y>-.12)return se(s.x-148,s.z-11)<65?11:5;let t=1.23,e=-1;return De.forEach((i,n)=>{if(n===5)return;let[r,a,o]=i.pos,c=se(r-s.x,(a-s.y)*.64,o-s.z)/i.r;c<t&&(t=c,e=n)}),e}var Jv=[[0,0,-11.55,0,8,-7,0,65],[2.7,1.8,-12.65,-11,1,-12,-1.8,68],[5.9,1.05,-13.1,-24.6,-2,-4,.9,66],[8.6,.5,-12.86,-36.2,-8,4,1.4,66],[11.1,-.48,-13.7,-47.5,-7,-2,-1,68],[13.1,-1.62,-13.55,-56.5,-2,4,.7,67],[15.15,-1.94,-13.55,-65,8,1,-.5,67],[17.6,-.75,-13.42,-76.5,6,5,-1,66],[19.8,1.12,-13.1,-86.4,4,16,.8,66],[22.25,2.58,-12.8,-97.2,8,23,-1.6,64],[24.3,2.7,-12.55,-105.2,2,28,-2.5,67],[26.6,1.45,-13.48,-115,-2,12,.5,66],[28.5,-.77,-15.18,-123.15,5,-7,2.7,63],[30.8,-1.36,-17.66,-133.8,4,-18.6,4,59],[32.55,.4,-20.6,-141.1,15,-15.5,6,66],[34.7,2.66,-23.34,-148.1,4,-4,3,72],[36.7,3.22,-24.7,-156.4,-7,-10,-3.2,71],[38.7,1.1,-26.9,-165,-6,-9,-3,67],[41.2,-1.7,-29.42,-175.5,-10,2,1,65],[43.6,-3.98,-30.15,-184.9,3,8,2.4,64],[45.5,-3.3,-29.5,-192.7,14,21,.8,66],[47.5,-1.4,-27.45,-200,16,38,-2.3,66],[49.2,.5,-23.8,-205,14,47,-2.2,68],[51,2.6,-17.22,-209.8,13,54,-1.4,70],[52.6,4,-8.6,-213.8,10,58,1.3,72],[53.65,4.68,-.18,-216,9,51,4.5,74],[54.28,5.1,2.48,-217.6,8,23,-4,71],[55.5,5.38,1.43,-219.8,6,6,-3.2,63],[57.5,5.48,1.62,-222.8,3,7,0,61],[60,5.59,1.46,-226.3,1,6.5,.3,60]];function Hs(s){let t=vd(Jv,s);return t[0]+=.09*H(s*.85),t[1]+=H(s*1.45)*.12+_t(54,56,s)*.5*Gi(t[0],t[2],s),t[3]+=.4*H(s*.89),t[4]+=.5*H(s*1.2),t}function Yl(s){let t=.115*s;return[-105+26*H(t-.74),-19.4+H(t*1.83)*3,-160+26*st(t-.74),(-t+.74)*180/ue,-1+7*H(s*.3),H(s*.45)*2,64]}var Ur=s=>[Tn(-43)+.13*H(s*.27),-12.9+.18*H(s*.53),-43.4+.48*H(s*.32),-3+1.55*H(s*.21),4+.8*H(s*.34),.34*st(s*.45),65];var Ws=`
attribute vec2 aBlend;
attribute vec3 aParent,aParentN;
vec3 shape(){return mix(position,aParent,aBlend.x)*aBlend.y;}
vec3 shading(){return mix(normal,aParentN,aBlend.x);}
`;function An(s,t,e){return s.setAttribute("aParent",t?new Wt(t,3):s.attributes.position),s.setAttribute("aParentN",e?new Wt(e,3):s.attributes.normal),s}function Yo(s){for(let[t,e]of s.entries()){let i=s[t+1];if(!i){An(e);break}let n=e.attributes.position.count,r=new Float32Array(n*3),a=new Float32Array(n*3),o=i.attributes.position.array,c=i.attributes.normal.array,l=e.attributes.position.array;for(let[h,d]of e.userData.grids.entries()){let[f,p,v,_]=d,m=i.userData.grids[h];for(let u=0;u<=v;u++)for(let g=0;g<p;g++){let y=3*(f+u*p+g);if(!m){for(let Y=0;Y<3;Y++)r[y+Y]=(l[y+Y]+l[y+(g?-3:3)+Y])*.5,a[y+Y]=e.attributes.normal.array[y+Y];continue}let[x,S,M]=m,b=u/v*M,w=_?g/p*S:g/(p-1)*(S-1),R=Math.min(M-1,Math.floor(b)),E=Math.floor(w),C=w-E,I=b-R,N=3*(x+R*S+E),P=N+3*((E+1)%S-E),O=N+S*3,B=P+S*3,U=C>I?P:O,et=1-Math.max(C,I),q=Math.abs(C-I),Z=Math.min(C,I);for(let Y=0;Y<3;Y++)r[y+Y]=et*o[N+Y]+q*o[U+Y]+Z*o[B+Y],a[y+Y]=et*c[N+Y]+q*c[U+Y]+Z*c[B+Y]}}An(e,r,a)}for(let t of s)delete t.userData.grids;return s}function $v(s){let t=s.attributes.position,e=s.attributes.normal,i=s.index.array,n=_=>new k().fromBufferAttribute(t,_),r=[];for(let _=0;_<i.length;_+=3){let m=i[_],u=i[_+1],g=i[_+2],y=new en(n(m),n(u),n(g));y.getArea()<1e-9||r.push({tri:y,mid:y.getMidpoint(new k),a:m,b:u,c:g})}function a(_){let m=new Si;for(let{tri:x}of _)m.expandByPoint(x.a).expandByPoint(x.b).expandByPoint(x.c);if(_.length<=8)return{box:m,faces:_};let u=m.getSize(new k),g=u.x>u.y&&u.x>u.z?"x":u.y>u.z?"y":"z";_.sort((x,S)=>x.mid[g]-S.mid[g]);let y=_.length>>1;return{box:m,l:a(_.slice(0,y)),r:a(_.slice(y))}}let o=a(r),c=new k,l=new k,h=new k,d=new k,f,p;function v(_){if(_.faces){for(let x of _.faces){let S=x.tri.closestPointToPoint(c,l).distanceToSquared(c);S<f&&(f=S,p=x,h.copy(l))}return}let{l:m,r:u}=_,g=m.box.clampPoint(c,l).distanceToSquared(c),y=u.box.clampPoint(c,l).distanceToSquared(c);g<y?(g<f&&v(m),y<f&&v(u)):(y<f&&v(u),g<f&&v(m))}return _=>{let{position:m,normal:u}=_.attributes,g=new Float32Array(m.array),y=new Float32Array(u.array);for(let x=0;x<m.count;x++){if(c.fromBufferAttribute(m,x),f=1/0,p=null,v(o),!p||!p.tri.getBarycoord(h,d))continue;h.toArray(g,3*x);let{a:S,b:M,c:b}=p;l.fromBufferAttribute(e,S).multiplyScalar(d.x).addScaledVector(h.fromBufferAttribute(e,M),d.y).addScaledVector(h.fromBufferAttribute(e,b),d.z),l.dot(c.fromBufferAttribute(u,x))>.2&&l.normalize().toArray(y,3*x)}return An(_,g,y)}}function Td(s){return s.map((t,e)=>e+1===s.length?An(t):$v(s[e+1])(t))}var Zv=new Oe,Ad=K(0,1,0),Qv=new Oe,tb=new jt,eb=K();function jn(s,t=0){return new Oe().setFromUnitVectors(Ad,s).multiply(Qv.setFromAxisAngle(Ad,t))}var Kl=class{constructor(t,e,i,n={}){this.field=t,this.geo=Array.isArray(e)?e:[e],this.material=i,this.color=n.color??!0,this.cast=n.cast??!0,this.rock=!!n.rock,this.far=n.far??55,this.lod=n.lod??[7,21],this.radius=n.radius??1.2,this.morph=!!this.geo[0].attributes.aParent;let r=()=>({count:0,items:[],mesh:null,cap:0});this.draws=this.geo.map(r),this.casters=this.cast?r():null,this.shadowLevel=Math.min(this.rock?1:2,this.geo.length-1)}mesh(t,e,i=!1){let{scene:n}=this.field.o;if(t.count>t.cap){t.cap=Math.max(12,Math.ceil(t.count*1.6)),t.mesh&&(n.remove(t.mesh),t.mesh.dispose(),t.blend&&t.mesh.geometry.dispose());let a=this.geo[e];this.morph&&!i&&(t.blend=new Re(new Float32Array(2*t.cap),2).setUsage(Mn),a.setAttribute("aBlend",t.blend));let o=t.mesh=new ei(a,this.material,t.cap);this.color&&!i&&(o.instanceColor=new Re(new Float32Array(3*t.cap),3)),o.instanceMatrix.setUsage(Mn),o.layers.set(i?1:4),o.frustumCulled=!1,n.add(o)}let r=t.mesh;if(r&&(r.count=t.count,r.visible=t.count>0,r.visible)){let a=r.instanceMatrix.array,o=r.instanceColor?.array;for(let c=0;c<t.count;c++){let l=t.items[c];a.set(l.m,c*16),t.blend&&t.blend.setXY(c,l.blend,l.fade),o&&(o[3*c]=l.r,o[3*c+1]=l.g,o[3*c+2]=l.b)}t.blend&&(t.blend.clearUpdateRanges(),t.blend.addUpdateRange(0,r.count*2),t.blend.needsUpdate=!0),r.instanceMatrix.clearUpdateRanges(),r.instanceMatrix.addUpdateRange(0,r.count*16),r.instanceMatrix.needsUpdate=!0,o&&(r.instanceColor.clearUpdateRanges(),r.instanceColor.addUpdateRange(0,r.count*3),r.instanceColor.needsUpdate=!0)}}add(t,e=Zv,i=1,n=[1,1,1]){typeof i=="number"&&(i=eb.setScalar(i));let r=new Float32Array(tb.compose(t,e,i).elements),a=Vt(i.x,i.y,i.z),o=a*this.radius,c=this.morph?ce(this.far,45+66*o):this.far;this.field.insert({x:t.x,y:t.y,z:t.z,m:r,r:n[0],g:n[1],b:n[2],scale:a,batch:this,radius:o,range:c,blend:0,fade:1})}},Ko=class{constructor(t){this.o=t,this.grid=new Map,this.batches=[],this.frustum=new Ji,this.mat=new jt,this.sphere=new bi,this.prev=K(1e3,0,0),this.dir=K(),this.face=K()}batch(t,e,i){let n=new Kl(this,t,e,i);return this.batches.push(n),n}insert(t){let e=Math.floor(t.x/20),i=Math.floor(t.z/20),n=e+512*i;this.grid.has(n)||this.grid.set(n,{x:e*20+10,z:i*20+10,items:[],far:0});let r=this.grid.get(n);r.items.push(t),r.far=Vt(r.far,t.range+t.radius)}update(){let{cam:t,quality:e}=this.o,i=t.position;t.getWorldDirection(this.face);let n=e===0&&this.o.scale<.8?-1:e,r=this.wasAir!==this.o.lastAir||t.fov!==this.fov||t.aspect!==this.aspect||this.lastQuality!==n,a=this.o.lastShadow.distanceToSquared(i)>=5.6||this.lastQuality!==n;if(!r&&!a&&this.prev.distanceToSquared(i)<1e-4&&this.dir.dot(this.face)>.999993)return;this.prev.copy(i),this.dir.copy(this.face),this.lastQuality=n,this.wasAir=this.o.lastAir,this.fov=t.fov,this.aspect=t.aspect,this.frustum.setFromProjectionMatrix(this.mat.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let o=[.28,.43,.72,1][n+1]*Pt(.637/Math.tan(this.fov*Math.PI/360),.84,2.4),c=this.sphere;for(let l of this.batches){for(let h of l.draws)h.count=0;a&&l.cast&&(l.casters.count=0)}for(let l of this.grid.values())if(!(Me(l.x-i.x)+Me(l.z-i.z)>Me(l.far+16)))for(let h of l.items){let d=h.batch,f=Me(h.x-i.x)+Me(h.z-i.z)+Me(h.y-i.y);if(f>Me(h.range+h.radius))continue;if(a&&d.cast&&f<Me(43+h.radius)&&h.radius>(n<1?.58:.15)){let y=d.casters;y.items[y.count++]=h}if(this.wasAir&&f>Me(39+h.radius)||(c.center.set(h.x,h.y,h.z),c.radius=h.radius+.28,!this.frustum.intersectsSphere(c)))continue;let p=Vt(0,Math.sqrt(f)-h.radius),v=o*Pt(.15+h.scale*.87,.19,2.24),_=p/v,m=d.lod,u=0;for(;u+1<d.draws.length&&_>=m[u];)u++;if(d.morph){let y=m[u];if(h.blend=u+1===d.draws.length?0:_t(u?m[u-1]*1.06:y*.53,y,_),h.fade=h.range>=110?1:1-_t(h.range*.72,h.range,p),h.fade<.002)continue}let g=d.draws[u];g.items[g.count++]=h}for(let l of this.batches)l.draws.forEach((h,d)=>l.mesh(h,d)),a&&l.cast&&l.mesh(l.casters,l.shadowLevel,!0)}};var ib=Mi+Ws+`
uniform float uT;
varying vec3 vPos,vN,vTint;
varying vec2 vUv;
void main(){
  mat4 m=instanceMatrix;
  vec3 p=shape();
  float h=max(0.,p.y);
  float t=m[3].x*.47+m[3].z*.58+uT*.71;
  float phi=h*1.38-t;
  vUv=uv;
  float weight=smoothstep(0.,4.,h);
  float leaf=.084*sin(phi*2.46+vUv.y*5.)*vUv.y;
  p.x+=weight*(.049*h*sin(phi*.35)+leaf+.086*sin(phi));
  p.z+=weight*(.035*h*cos(phi*.49)+.065*sin(t*1.65)+leaf*.5);
  vPos=(m*vec4(p,1.)).xyz;
  vN=normalInst(m,shading());
  vTint=color*instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,nb=ge+`
varying vec3 vPos,vN,vTint;
varying vec2 vUv;
void main(){
 vec3 N=normalize(vN);
 if(!gl_FrontFacing)N=-N;
 float vertical=smoothstep(.0,1.,vUv.y);
 float center=abs(vUv.x-.5);
 float rib=1.-smoothstep(.01,.074,center);
 float stria=.076*sin(vUv.x*64.+3.*sin(vUv.y*12.))*(1.-smoothstep(.02,.07,fwidth(vUv.x)));
 float spots=texture2D(uWave,vec2(vUv.x*.09,vUv.y*.26)).b;
 vec3 col=vTint*(.82+.41*spots+stria+.21*rib+.22*vertical);
 col*=mix(vec3(.76,.92,.81),vec3(1.46,1.12,.87),smoothstep(-15.,-4.,vPos.y));
 float transmit=pow(max(.0,dot(normalize(vPos-uEye),uSun)),4.);
 vec3 c=lit(lin(col),N,vPos,.91,.28,.33);
 c+=lin(col)*(.33+1.03*transmit)*(.71+caustic(vPos)*.23);
 gl_FragColor=vec4(fogged(c,vPos),1.);
}`;function sb(s,t){let e=Zt(s),i=ai(),n=[56,28,14,14][t],r=[6,3,3,3][t],a=11.25,o=[[0,r,n,!0]],c=e(.15,.43),l=d=>K(.14*d+H(.95*d+s)*c,H(d)*.21+d,st(.81*d+s)*c+.023*d);for(let d=0;d<=n;d++){let f=d/n*a,p=l(f);for(let v=0;v<r;v++){let _=Rt*v/r,m=.022*(1.75-f*.065);if(i.add(p.x+st(_)*m,p.y-.24,p.z+H(_)*m,.48,d/n,[.28,.268,.156]),d){let u=d*r,g=u+v,y=u+(v+1)%r;i.quad(g-r,g,y,y-r)}}}for(let d=0;d<78;d++){let f=(.05+.939*d/78)*a,p=l(f),v=d*2.39996+s+e(-.26,.26),_=e(.078,.19),m=e(.71,1.64),u=e(.27,.89),g=e(.35,.95),y=e(.54,1.16),x=[16,8,4,2][t];o.push([i.pos.length/3,2,x,!1]);for(let S=0;S<=x;S++){let M=S/x,b=v+M*g+.12*H(M*5+v),w=m*M*(.61+.31*H(ue*M*.8)),R=p.y+m*(u*M+.16*H(M*4.9)+.04*st(M*9+v)),E=_*(.051+.96*Vt(0,H(ue*M))**.61)*(.88+.192*st(32*M+v)),C=M*5.03+v,I=p.x+st(b)*w,N=p.z+H(b)*w,P=E*H(b)*(.7+.42*st(C)),O=-E*st(b)*(.7+.42*st(C)),B=E*H(C),U=y*(.63+.37*M),et=[U*.346,U*.53,U*.18],q=i.add(I-P,R-B,N-O,0,M,et);i.add(I+P,R+B,N+O,1,M,et),S&&i.quad(q-2,q-1,q+1,q)}}let h=i.done();return h.userData.grids=o,h}function Ed(s,t,e){let i=Bt(s.g,ib,nb,{side:Qt,vertexColors:!0}),n=Array.from({length:4},(o,c)=>t.batch(Yo([0,1,2,3].map(l=>sb(1457+c*830,l))),i,{far:112,radius:13,lod:[7,20,41]})),r=Zt(75568),a=(o,c,l)=>{let h=de(o,c),d=ce(-h-1,l),f=r(0,Rt),p=r.pick([[1.08,.92,.64],[.82,.96,.83],[1.41,1.09,.66],[.64,.83,.82],[1.14,1.05,.76]]);r.pick(n).add(K(o,h-.11,c),jn(K(0,1,0),f),K(r(.69,1.04),d/11.25,r(.72,1.1)),p)};for(let o=0;o<123;o++){let c=r(4.2,28),l=o*2.397,h=-82+H(l)*c,d=-36+st(l)*c;if(Math.abs(h-(-89+(-23-d)*.31))<4.31&&d>-43)continue;let f=r(6.7,16);for(let p=0;p<r.int(2,5);p++)a(h+r(-1.3,1.3),d+r(-1.3,1.3),f*r(.59,1.2));for(let p=0;p<21;p++){let v=h+r.bell()*1.75,_=d+r.bell()*1.75,m=K(v,de(v,_),_);p%7?e.drop(r()<.4?"fern":"grass",m,jn(K(0,1,0),r(0,Rt)),r(.42,1.48),[r(.17,.32),r(.46,.64),r(.18,.28)]):e.floor(v,_)}}for(let o=0;o<650;o++){let c=r(44,94),l=r(11,53);(se(c-68,l-33)>18||o%3===1)&&e.drop("grass",K(c,de(c,l),l),jn(K(0,1,0),r(0,Rt)),r(.21,.91),[.13,.58,.47]),o%3===0&&e.floor(c,l)}}var zr=new k;function Vi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;zr.copy(t),zr[i]=0,zr.normalize();let l=.5*a/(a+o),h=1-zr.angleTo(s)/c;return Math.sign(zr[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Jo=class s extends On{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new k,l=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,v=d.length/6,_=new k,m=.5/a;for(let u=0,g=0;u<d.length;u+=3,g+=2)switch(c.fromArray(d,u),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),d[u+0]=h.x*Math.sign(c.x)+l.x*r,d[u+1]=h.y*Math.sign(c.y)+l.y*r,d[u+2]=h.z*Math.sign(c.z)+l.z*r,f[u+0]=l.x,f[u+1]=l.y,f[u+2]=l.z,Math.floor(u/v)){case 0:_.set(1,0,0),p[g+0]=Vi(_,l,"z","y",r,i),p[g+1]=1-Vi(_,l,"y","z",r,e);break;case 1:_.set(-1,0,0),p[g+0]=1-Vi(_,l,"z","y",r,i),p[g+1]=1-Vi(_,l,"y","z",r,e);break;case 2:_.set(0,1,0),p[g+0]=1-Vi(_,l,"x","z",r,t),p[g+1]=Vi(_,l,"z","x",r,i);break;case 3:_.set(0,-1,0),p[g+0]=1-Vi(_,l,"x","z",r,t),p[g+1]=1-Vi(_,l,"z","x",r,i);break;case 4:_.set(0,0,1),p[g+0]=1-Vi(_,l,"x","y",r,t),p[g+1]=1-Vi(_,l,"y","x",r,e);break;case 5:_.set(0,0,-1),p[g+0]=Vi(_,l,"x","y",r,t),p[g+1]=1-Vi(_,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Rd=Mi+`
varying vec3 vPos,vLocal,vN,vTint;
void main(){
 mat4 m=instanceMatrix;
 vN=normalInst(m,normal);
 vPos=(m*vec4(position,1.)).xyz;
 vTint=instanceColor;vLocal=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,rb=ge+`
uniform sampler2D tStone,tGrain;
varying vec3 vPos,vLocal,vN,vTint;
void main(){
 vec3 N=normalize(vN),P=vPos;
 if(!gl_FrontFacing)N*=-1.;
 vec2 uv=vec2(P.x+P.z*.7+.19*P.y,P.y+.31*P.z-.28*P.x);
 vec3 relief=texture2D(tStone,uv*.41).rgb;
 vec3 grain=texture2D(tGrain,uv*.52).rgb;
 float stains=texture2D(uWave,uv*.085).b;
 float bloomMoss=smoothstep(.48,.77,stains*.82+grain.b*.28+N.y*.15);
 vec3 tint=mix(vTint,vec3(.31,.373,.209),bloomMoss*.91);
 vec3 albedo=tint*(.49+relief*.85+.34*grain.g);
 N=normalize(N+vec3(grain.xy-.5,relief.r-.46)*1.6);
 vec3 c=lit(lin(albedo),N,P,.67+grain.b*.33,.25,.076);
 gl_FragColor=vec4(fogged(c,P),1.);
}`,ab=ge+`
varying vec3 vPos,vLocal,vN,vTint;
void main(){
 vec3 V=normalize(uEye-vPos);
 float rim=1.-SAT(dot(normalize(vN),V));
 float shimmer=sin(uT*1.7+vPos.x*.71+vPos.y*.69);
 vec3 c=vTint*(.61+.3*shimmer+.4*rim);
 c+=vec3(.09,.22,.26)*caustic(vPos);
 gl_FragColor=vec4(fogged(c,vPos),1.);
}`;function Cd(s,t=!1){let e=Zt(s),i=ai(),n=[[0,1.13],[.04,1.13],[.058,1.04],[.07,.975],[.089,1.047],[.096,.914],[.109,.88]];for(let o=0;o<16;o++)n.push([.12+o*.047,.835-.007*o]);n.push([.847,.774],[.857,.831],[.869,.874],[.873,.846],[.889,.837],[.904,.928],[.927,1.136],[.967,1.172],[.986,1.17],[1,1.13]);let r=n.length,a=80;for(let o=0;o<r;o++){let[c,l]=n[o];for(let h=0;h<a;h++){let d=Rt*h/a,f=o>=6&&o<24?.064*(.5+.5*st(d*16)):0,p=gi(1.83*st(d),s+c*9,H(d)*1.77)*.036+gi(6*st(d),c*11,6*H(d))*.028,v=(l-f+p)*.937,_=t&&c>.72?(c-.72)*(.56*st(d)+.28*gi(s+4*st(d),3*H(d))+e(-.032,.032)):0,m=t?c*.78+_:c;if(i.add(v*st(d),m,v*H(d),h/a,c),o){let u=o*a+h,g=o*a+(h+1)%a;i.quad(u-a,u,g,g-a)}}}for(let o=1;o<a-1;o++){let c=(r-1)*a;i.idx.push(0,o,o+1,c,c+o+1,c+o)}return i.done()}function Pd(s,t,e,i){let{solids:n}=i,r=Zt(322846),a=Bt({...s.g,tStone:nt(s.assets.rock),tGrain:nt(s.assets["rock-n"])},Rd,rb,{side:Qt}),o=Bt(s.g,Rd,ab),c=(C,I=a)=>t.batch(C,I,{far:112,radius:1.43,cast:I===a}),l=c(Cd(1)),h=c(Cd(336,!0)),d=c(new Jo(1,1,1,2,.065)),f=c(new Ls(1,1,1,64)),p=c(new yr(1,.008,6,128),o),v=c(new br(1),o),_=c(new Ls(1,.68,1,5)),m=K(0,1,0),u=K(0,0,1),g=[.661,.593,.476],y=[1.21,.679,.21],x=[.09,.995,1.32],S=(C=0,I=0,N=0)=>new Oe().setFromEuler(new Oi(C,I,N,"YXZ")),M=(C,I,N,P,O,B,U=S(),et=!0,q=g)=>{d.add(K(C,I,N),U,K(P,O,B),q),et&&n.box(C,I,N,P*.5,O*.5,B*.5)},b=(C,I,N,P=!1,O=-25.46,B=1)=>{let U=O;if(M(C,U+.34,I,2.35*B,.88,2.35*B,S(0,r(-.067,.065),0)),U+=.73,(P?h:l).add(K(C,U,I),S(0,r(0,Rt),0),K(B,N,B),g),n.box(C,U+N*(P?.389:.5),I,.716*B,N*(P?.389:.5),.716*B),!P){M(C,U+N+.15,I,2.34*B,.49,2.34*B);let q=7;for(let Z=0;Z<q;Z++){let Y=Z/q*Rt;e.plant(K(C+st(Y),U+N+.35,I+H(Y)),m,r(.53,1.23))}}for(let q=0;q<30;q++){let Z=r(0,Rt),Y=K(st(Z),.34,H(Z)).normalize(),St=r(),Ut=K(C+.706*B*Y.x,U+.81+St*St*N*(P?.54:.768),I+.706*B*Y.z);r()<.18&&e.plant(Ut,Y,r(.38,.76))}for(let q=0;q<9;q++)e.plant(K(C+r(-1.04,1.04),U-.04,I+r(-1.04,1.04)),m,r(.49,1.13))},w=88,R=-68,E=-19.36;for(let C of[-1,1]){for(let I=0;I<6;I++){let N=-51.45-I*5.72,P=w+C*5.87,O=C===1?I!==1&&I!==5:I!==3;if(b(P,N,O?10.77:r(3.1,7.9),!O),C===-1&&(I===0||I===1||I===4)||C===1&&(I===2||I===3)){M(P,-13.32,N-2.86,1.97,.85,6.62),M(P,-12.81,N-2.86,2.27,.26,6.78);for(let B=0;B<6;B++)e.plant(K(P+r(-.67,.74),-12.71,N-r(.22,5.77)),m,1)}}for(let I=0;I<7;I++){let N=-53-I*4.52,P=w+C*r(10,16);b(P,N,r(4,14),I%3!==0);for(let O=0;O<6;O++)i.boulder(P+r(-4,4),N+r(-3,3),r(.61,2.2),17)}}for(let C=0;C<5;C++){let I=6.68-C*.57,N=-25.31+C*.313;f.add(K(w,N,R),S(),K(I,.44,I),g),n.box(w,N,R,I*.77,.22,I*.77)}for(let C=0;C<30;C++){let I=C*Rt/30,N=4.08,P=1.02,O=w+N*H(I),B=E+N*st(I),U=S(0,0,-I);M(O,B,R,.854,P,1.19,U,!1,[.51,.53,.457]),n.box(O,B,R,.43,.46,.63),M(w+4.57*H(I),E+4.57*st(I),R,.957,.17,1.39,U,!1),M(w+3.62*H(I),E+3.62*st(I),R,.714,.19,1.43,U,!1),v.add(K(O,B,R+.62),U,K(.084,C%5===0?.29:.15,.062),C%5===0?x:y),C%2===0&&e.plant(K(w+4.61*H(I),E+4.61*st(I),R+.17),K(H(I),st(I)+.5,.21).normalize(),r(.39,1.07))}for(let C of[-1,1])for(let I of[3.47,4.39])p.add(K(w,E,R+C*.69),S(),I,I>4?y:x);for(let C=0;C<19;C++){let I=C*Rt/19,N=w+5.22*H(I),P=R+5.22*st(I);e.plant(K(N,-24.53,P),m,r(.44,1.5))}for(let C=0;C<104;C++){let I=r(67,109),N=r(-87,-48),P=de(I,N);Math.abs(I-88)<4.6||(M(I,P+r(-.22,.14),N,r(.54,2.27),r(.36,1.07),r(.69,2.13),S(r(-.26,.26),r(0,ue),r(-.3,.3)),!1,[.544,.518,.434]),C%2===0&&e.plant(K(I,P+.267,N),m,.72))}for(let C=0;C<6;C++)for(let I=-2;I<=2;I++){let N=w+1.36*I,P=-51-C*1.93;M(N,-25.21+r(-.073,.078),P,1.32,.2,1.86,S(r(-.07,.07),r(-.05,.05),r(-.06,.06)),!1)}for(let C=0;C<5;C++)b(75+C*6,-87,r(7.42,15.3),C%2===1)}var wi={tang:{title:"\u84DD\u523A\u5C3E\u9C7C",raw:"parrot",area:0,style:1,size:.43,tip:"\u5B83\u628A\u4E00\u62B9\u84DD\u7559\u5728\u73CA\u745A\u4E4B\u95F4\u3002\u8BA4\u51C6\u5C3E\u67C4\u4E0A\u90A3\u679A\u9C9C\u9EC4\u7684\u4E09\u89D2\u3002"},butterfly:{title:"\u6761\u7EB9\u8776\u9C7C",raw:"yellow",area:0,style:2,size:.38,tip:"\u5B83\u5E38\u7ED3\u4F34\u5728\u7901\u77F3\u95F4\u7A7F\u884C\u3002\u9ED1\u8272\u659C\u7EB9\u628A\u9C7C\u8EAB\u5206\u6210\u4E00\u675F\u675F\u4EAE\u9EC4\u3002"},idol:{title:"\u9570\u9C7C",raw:"idol",area:1,style:0,size:.41,tip:"\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u622A\u98D8\u5E26\uFF0C\u8F6C\u5F2F\u65F6\u4F1A\u5728\u8EAB\u540E\u753B\u51FA\u5F27\u7EBF\u3002"},anthias:{title:"\u91D1\u8272\u82B1\u9BA8",raw:"parrot",area:1,style:3,size:.34,tip:"\u987A\u7740\u73CA\u745A\u4E0A\u65B9\u7684\u6D45\u6D41\u6E38\u53BB\uFF0C\u6A59\u8272\u7684\u5C0F\u9C7C\u4F1A\u6210\u7FA4\u63A0\u8FC7\u8EAB\u8FB9\u3002"},lion:{title:"\u84D1\u9C89",raw:"lion",area:7,style:0,size:.62,tip:"\u5728\u77F3\u67F1\u6295\u4E0B\u7684\u9634\u5F71\u91CC\u6162\u6162\u627E\u3002\u5C55\u5F00\u7684\u6761\u7EB9\u80F8\u9CCD\u50CF\u4E24\u628A\u7FBD\u6247\u3002"},silver:{title:"\u6C99\u4E01\u9C7C",raw:"silver",area:3,style:4,size:.48,tip:"\u9C7C\u7FA4\u8F6C\u8EAB\u65F6\uFF0C\u9CDE\u7247\u540C\u65F6\u53CD\u5C04\u65E5\u5149\uFF0C\u6574\u6761\u6C34\u9053\u4EFF\u4F5B\u95EA\u8FC7\u4E00\u9053\u94F6\u5149\u3002"},ray:{title:"\u767D\u70B9\u9E70\u9CD0",raw:"ray",area:2,style:5,size:4.5,tip:"\u6DF1\u8272\u80CC\u90E8\u5E03\u6EE1\u6D45\u767D\u6591\u70B9\u3002\u5411\u4E0A\u671B\uFF0C\u8FD8\u80FD\u770B\u89C1\u7FFC\u4E0B\u63A0\u8FC7\u7684\u4EAE\u5149\u3002"},manta:{title:"\u8760\u9CBC",raw:"manta",area:2,style:6,size:6.3,tip:"\u5934\u90E8\u4E24\u4FA7\u5377\u8D77\u7684\u5934\u9CCD\u662F\u5B83\u7684\u6807\u5FD7\u3002\u5BBD\u5927\u7684\u80F8\u9CCD\u8212\u5C55\u5982\u7FFC\u3002"},jelly:{title:"\u661F\u706F\u6C34\u6BCD",area:4,style:10,size:1.76,tip:"\u6DF1\u6C34\u4E2D\u7684\u5FAE\u5149\u968F\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\u3002\u8FD9\u662F\u9CB8\u9014\u6D77\u57DF\u7279\u6709\u7684\u5E7B\u60F3\u751F\u7269\u3002"},turtle:{title:"\u7EFF\u6D77\u9F9F",raw:"turtle",area:6,style:7,size:1.84,tip:"\u5B83\u62E8\u52A8\u4E24\u53EA\u524D\u9CCD\uFF0C\u6CBF\u7740\u85FB\u53F6\u95F4\u900F\u4E0B\u6765\u7684\u5149\u6162\u6162\u4E0A\u6D6E\u3002"},dolphin:{title:"\u5BBD\u543B\u6D77\u8C5A",raw:"dolphin",area:10,style:8,size:2.9,tip:"\u5728\u6CFB\u6E56\u7684\u767D\u6C99\u4E0A\u65B9\uFF0C\u6D77\u8C5A\u7528\u77ED\u4FC3\u7684\u54E8\u97F3\u547C\u5524\u540C\u4F34\u3002"},shark:{title:"\u9CB8\u9CA8",raw:"shark",area:9,style:9,size:9.8,tip:"\u5E9E\u5927\u8EAB\u5F71\u4ECE\u65AD\u5D16\u5916\u6D6E\u73B0\u3002\u80CC\u4E0A\u7684\u767D\u8272\u6591\u70B9\u50CF\u4E00\u5E45\u72EC\u7279\u7684\u661F\u56FE\u3002"},whale:{title:"\u5EA7\u5934\u9CB8",raw:"whale",area:8,style:11,size:14.8,tip:"\u5BBD\u9614\u7684\u5C3E\u9CCD\u4E0A\u4E0B\u6446\u52A8\uFF0C\u957F\u957F\u7684\u80F8\u9CCD\u5212\u8FC7\u6DF1\u84DD\u3002\u9CB8\u6B4C\u5728\u6D77\u6E7E\u91CC\u4E45\u4E45\u56DE\u8361\u3002"}},ob=Mi+`
uniform float uT;
#ifdef CALF
uniform float uStroke,uPower,uBend;
#endif
varying vec3 vNormal,vPos,vLocal;
varying vec2 vUv;
varying float vAdv,vHue;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
void main(){
 vec3 p=position,n=normal;
 vLocal=p;vUv=uv;
 float phi=instanceColor.x;
 float size=instanceColor.y;
 vAdv=instanceColor.z;vHue=size;
 float back=1.-smoothstep(-.96,.32,p.z);
 #if STYLE==5 || STYLE==6
   float q=abs(p.x),wing=smoothstep(.154,.998,q);
   float k=uT*(1.67+size*.45)+phi;
   float t=k-1.64*q+.72*p.z;
   float lift=(.67*sin(t)+.155*sin(t*2.+.94));
   float h=lift*(q-.13)*smoothstep(.135,.35,q);
   float a=sign(p.x)*(.94*lift-.52*q*cos(t))*smoothstep(.12,.49,q);
   p.y+=h+.024*sin(k+1.7);
   p.x*=1.-.19*lift*lift*wing;
   n.xy=turn(a)*n.xy;
   float tail=1.-smoothstep(-.92,-.04,p.z);
   #if STYLE==5
     float thread=1.-smoothstep(-.622,-.271,p.z);
     p.xy=mix(p.xy,vec2(.006,-.013)+(p.xy-vec2(.006,-.013))*vec2(.31,.163),thread);
     p.x+=.094*tail*sin(k+3.23*p.z);
     p.y+=.073*tail*cos(k*.87+3.04*p.z);
     p.z-=.72*tail;
   #else
     p.x+=.054*tail*sin(k+3.4*p.z);
     p.y+=.059*tail*cos(k+2.9*p.z);
   #endif
 #elif STYLE==7
   float stroke=uT*2.39+phi;
   float flipper=smoothstep(.32,.91,abs(p.x))*smoothstep(-.27,.16,p.z);
   float steer=.42*sin(stroke-abs(p.x)*1.6);
   p.y+=flipper*steer;
   p.x*=1.-.26*flipper*abs(steer);
   p.z+=.22*flipper*cos(stroke);
   n.xy=turn(sign(p.x)*flipper*steer*1.84)*n.xy;
   p.x+=back*.038*cos(stroke);
 #elif STYLE==8 || STYLE==11
   #if STYLE==8
    float stroke=uT*3.57+phi;
    float jump=smoothstep(-1.72,.74,instanceMatrix[3].y);
    float amplitude=mix(.22,.042,jump);
    float tailFin=1.-smoothstep(-.901,-.713,p.z);
    p.z-=.24*back*back;
    p.x*=.93+.42*tailFin;
    p.y*=.865+.083*smoothstep(.29,.47,p.y);
    p.y-=.198*jump*back*back;
    n.zy=turn(.19*jump*back)*n.zy;
   #else
    #ifdef CALF
    float stroke=uStroke;
    float amplitude=.102+.165*uPower;
    p.x+=uBend*.193*back*back;
    n.xz=turn(uBend*.37*back)*n.xz;
    p.x*=.918;p.y*=.79;
    float spread=smoothstep(.25,.53,abs(p.x))*smoothstep(-.57,.04,p.z);
    p.x*=1.+.23*spread;
    p.y+=.15*spread;
    p.y+=.054*back;
    #else
    float stroke=uT*1.39+phi;
    float amplitude=.145;
    p.x*=.78;p.y*=.76;
    #endif
    float fin=smoothstep(.24,.56,abs(p.x))*smoothstep(-.65,-.06,p.z);
    p.y+=fin*.13*cos(stroke*.62);
   #endif
   float a=stroke+3.1*p.z;
   p.y+=amplitude*back*sin(a)+.014*cos(stroke);
   p.z+=.048*back*(1.-cos(a*2.));
   n.zy=turn(back*amplitude*(3.1*cos(a)-1.57*sin(a)))*n.zy;
 #else
   #if STYLE==9
    p.x*=.68;p.y*=.68;
    float t=uT*1.45+phi;
    float amp=.234;
   #else
    #if STYLE==1 || STYLE==3
      p.x*=.72;
      p.y*=.87;
    #endif
    float t=uT*(7.8+size*3.3)+phi;
    float amp=.161;
   #endif
   float a=t+p.z*3.4;
   float swing=sin(a);
   p.x+=amp*(back*back+.048)*swing;
   n.zx=turn(amp*back*(3.4*back*cos(a)-2.3*swing))*n.zx;
   p.z+=.047*back*swing*swing;
 #endif
 mat4 m=modelMatrix*instanceMatrix;
 vNormal=normalInst(m,n);
 vPos=(m*vec4(p,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,cb=ge+`
uniform sampler2D tSkin,tDetail;
uniform float uReflected;
varying vec3 vNormal,vPos,vLocal;
varying vec2 vUv;
varying float vAdv,vHue;
float ellipse(vec2 a,vec2 b,vec2 scale){
 return length((a-b)/scale);
}
void main(){
 vec3 p=vLocal;
 vec3 N=normalize(vNormal);
 if(!gl_FrontFacing)N=-N;
 vec3 V=normalize(uEye-vPos);
 vec3 c=texture2D(tSkin,vUv).rgb;
 float gleam=.39;
 float scatter=.17;
 vec3 baseSkin=c;
 #ifdef DETAIL
 vec3 nm=texture2D(tDetail,vUv).xyz*2.-1.;
 N=tangentNormal(N,vPos,vUv,normalize(mix(vec3(0.,0.,1.),nm,.65)));
 #endif
 #if STYLE==1
   vec3 azure=mix(vec3(.018,.108,.76),vec3(.075,.46,1.18),smoothstep(-.33,.11,p.y));
   float a=ellipse(p.zy,vec2(.06,.22),vec2(.64,.16));
   float b=ellipse(p.zy,vec2(.22,.128),vec2(.27,.12));
   float band=1.-smoothstep(.90,1.,a);
   band*=smoothstep(.83,1.,b);
   float black=max(band,1.-smoothstep(.081,.125,abs(.51*p.z-p.y+.293)+.41*max(.0,p.z+.11)));
   black=max(black,smoothstep(.385,.457,abs(p.y)));
   float yellow=1.-smoothstep(-.565,-.54,p.z-abs(p.y)*1.4);
   c=mix(azure,vec3(.012,.025,.112),black);
   c=mix(c,vec3(.98,.92,.02),yellow*(1.-smoothstep(.23,.325,abs(p.y))));
   float eye=length(p.zy-vec2(.632,.14));
   c=mix(c,vec3(.084,.084,.056),1.-smoothstep(.048,.058,eye));
   c+=vec3(.94)*(1.-smoothstep(0.,.02,length(p.zy-vec2(.648,.15))));
 #elif STYLE==2
   // Resolve the diagonal stripes by their footprint. A distant fish
   // keeps its mean colour even when a stripe is narrower than a pixel.
   float phase=(p.z+p.y*.57)*17.2+.89*p.y*p.y;
   float width=fwidth(phase);
   float band=min(1.12,.035+.48*width);
   float coverage=1.-smoothstep(.4325-band,.4325+band,cos(phase));
   float unresolved=smoothstep(1.67,4.36,width);
   coverage=mix(coverage,.642,unresolved);
   vec3 body=mix(vec3(.94,1.,1.),vec3(1.04,1.0,.031),SAT(smoothstep(.16,.48,p.y)+.54*smoothstep(.29,.55,-p.z)));
   float mask=coverage*smoothstep(-.63,-.38,p.z)*(1.-smoothstep(.39,.58,p.z));
   mask*=smoothstep(-.62,-.35,p.y);
   c=sqrt(mix(lin(body),lin(vec3(.018,.031,.053)),mask));
   c=mix(c,texture2D(tSkin,vUv).rgb,smoothstep(.34,.6,p.z));
 #elif STYLE==3
   vec3 orange=mix(vec3(1.,.797,.54),vec3(1.05,.374,.071),smoothstep(-.42,.12,p.y));
   float lightness=dot(c,vec3(.25,.53,.22));
   c=orange*(.5+lightness*.96);
   float eye=length(p.zy-vec2(.622,.128));
   c=mix(c,vec3(.083,.043,.011),1.-smoothstep(.05,.065,eye));
   c+=.58*(1.-smoothstep(.0,.021,length(p.zy-vec2(.64,.14))));
   c+=.29*smoothstep(.32,.52,abs(p.y));
 #elif STYLE==4
   c=mix(c,vec3(.86,.96,1.),.23);
   c=mix(c,vec3(1.17,1.08,.38),1.-smoothstep(-.814,-.67,p.z));
   gleam=1.24;
 #elif STYLE==5 || STYLE==6
   scatter=.13;
   gleam=.21;
   float belly=1.-smoothstep(-.62,-.07,N.y);
   #if STYLE==5
     vec2 pp=p.xz*vec2(21.,17.);
     vec2 cell=floor(pp),q=fract(pp)-.5;
     float D=length(q-.38*(vec2(hash(cell),hash(cell.yx+11.4))-.5));
     float dots=mix(.049,1.-smoothstep(.089,.169,D),1.-smoothstep(.16,.46,length(fwidth(pp))))*smoothstep(.17,.92,hash(cell+37.));
     c+=dots*.86*smoothstep(-.058,.05,p.y)*smoothstep(-.71,-.16,p.z);
     c=mix(c,vec3(.052,.1,.174),.18);
   #endif
   float line=sin(81.*(p.z+.78*p.x*p.x));
   float gill=smoothstep(.27,.29,p.z)*(1.-smoothstep(.675,.696,p.z))*(1.-smoothstep(.175,.245,abs(p.x)))*smoothstep(.015,.064,abs(p.x));
   c*=1.-.71*belly*gill*smoothstep(.66,.96,line);
   c*=mix(vec3(.42,.59,.69),vec3(.89,1.,1.08),1.-smoothstep(.31,1.,length(p.xy*vec2(1.1,1.4))));
   c*=.86+.14*texture2D(uWave,p.xz*2.23).b;
 #elif STYLE==9
   vec2 pp=vec2(17.*p.x+6.4*p.y,24.*p.z);
   vec2 cell=floor(pp),q=fract(pp)-.5;
   float D=length(q-.42*(vec2(hash(cell),hash(cell+414.))-.5));
   float dots=mix(.024,1.-smoothstep(.062,.113,D),1.-smoothstep(.12,.33,length(fwidth(pp))))*smoothstep(.21,.6,hash(cell+3.));
   c+=dots*.57*smoothstep(-.09,0.,p.y);
   scatter=.11;gleam=.13;
 #elif STYLE==11
   float marks=texture2D(uWave,p.xz*2.39+p.y).r;
   c+=max(0.,marks-.69)*.4;
   scatter=.12;gleam=.19;
 #endif
 #if STYLE==1 || STYLE==3 || STYLE==2
   float sub=1.-smoothstep(.012,.049,length(fwidth(p.zy)));
   float scales=.94+sub*(.045*cos(p.y*116.+sin(65.*p.z))+.051*sin(87.*p.z+.4*sin(111.*p.y)));
   float stripe=.61+.87*dot(baseSkin,vec3(.24,.45,.31));
   c*=mix(1.,stripe,.51)*mix(1.,scales,1.-smoothstep(1.3,4.,length(uEye-vPos)));
   c=mix(c,c*vec3(.91,.93,1.01)*.73,smoothstep(.03,.49,p.y));
   c*=.896;
 #endif
 vec3 albedo=lin(c)*(.82+.27*vHue);
 vec3 light=lit(albedo,N,vPos,.93,gleam,scatter);
 #if STYLE==5 || STYLE==6
   float weight=pow(1.-SAT(dot(N,V)),2.);
   light*=mix(vec3(.53,.6,.7),vec3(.77,1.03,1.19),SAT(N.y*.66+.44));
   light+=vec3(.003,.028,.041)*weight;
   light*=1.-.68*smoothstep(.57,1.,weight);
   #if STYLE==5
   light+=vec3(.33,.49,.62)*dots*smoothstep(-.033,.005,p.y)*smoothstep(-.54,-.07,p.z);
   #endif
 #elif STYLE==4
   float flash=pow(SAT(dot(V,reflect(normalize(vec3(.17,-.42,-.83)),N))),8.);
   light+=vec3(.34,.55,.83)*(.136+flash*1.27)*(1.-.49*smoothstep(8.,36.,length(uEye-vPos)));
 #elif STYLE==11 || STYLE==9
   light*=mix(vec3(.37,.51,.63),vec3(.76,.97,1.06),SAT(N.y*.66+.44));
   light+=vec3(.035,.122,.163)*pow(1.-SAT(dot(N,V)),3.);
 #else
   light+=albedo*vec3(.13,.19,.22);
   light*=vec3(.83,.88,.92);
 #endif
 light+=vec3(.09,.89,.97)*vAdv*(.23+pow(1.-SAT(dot(N,V)),3.1));
 #if STYLE==8
   if(uAir>.5){
     if(uReflected>.5&&vPos.y<.025)discard;
     vec3 R=reflect(-V,N),sunD=normalize(vec3(.268,.501,-.823));
     float rim=pow(1.-SAT(dot(V,N)),3.);
     light=albedo*vec3(.82,.915,.975)*(.53+1.08*SAT(dot(N,sunD)));
     vec3 skyRay=normalize(vec3(R.x,max(.001,R.y)*1.74,R.z));
     vec2 coord=.5+.476*skyRay.xz*inversesqrt(1.+skyRay.y);
     vec3 clouds=textureLod(uSky,coord,3.92).rgb;
     vec3 env=mix(vec3(.016,.166,.215),lin(clouds)*vec3(.684,.851,1.14),smoothstep(-.18,.23,R.y));
     light+=vec3(.018,.028,.047)+env*(.176+.6*rim);
     light+=vec3(1.96,2.1,2.23)*pow(SAT(dot(R,sunD)),98.)+vec3(.15,.28,.33)*rim;
     gl_FragColor=vec4(mix(light,vec3(.41,.686,.874),1.-exp(-.003*length(vPos-uEye))),1.);
     return;
   }
 #endif
 #ifdef CALF
 vec3 specks=texture2D(uWave,p.xz*vec2(.89,1.12)+p.y*.69).rgb;
 light*=.77+specks.b*.41;
 light+=albedo*vec3(.036,.116,.151)+pow(1.-SAT(dot(N,V)),3.)*vec3(.022,.074,.094);
 light+=smoothstep(.68,.82,specks.b)*smoothstep(.31,.66,specks.r)*vec3(.176,.213,.22);
 light+=vec3(.064,.156,.208)*pow(SAT(dot(reflect(-V,N),uSun)),12.);
 if(uAir>.5){
   float fres=pow(1.-SAT(dot(N,V)),3.);
   vec3 sun=normalize(vec3(.268,.501,-.823));
   vec3 wetN=normalize(N+(specks-.5)*.046);
   vec3 R=reflect(-V,wetN);
   vec3 base=albedo*(.65+.69*SAT(dot(N,sun)))*(.73+.53*specks.b);
   base+=vec3(.061,.074,.079)*smoothstep(.664,.87,specks.b)*(.5+.48*specks.r);
   // Environment reflected by a thin wet film, with the same continuous
   // sky disc as the surrounding sea.
   vec3 ray=normalize(vec3(R.x,max(.0001,R.y)*1.74,R.z));
   vec2 skyUV=.5+.476*ray.xz*inversesqrt(1.+ray.y);
   vec3 sky=textureLod(uSky,skyUV,4.25).rgb;
   vec3 env=mix(vec3(.014,.125,.174),pow(sky,vec3(2.48))*vec3(.64,.82,1.08),smoothstep(-.17,.31,R.y));
   light=base+vec3(.012,.028,.041)+env*(.17+.54*fres);
   light+=vec3(1.38,1.27,1.11)*pow(SAT(dot(R,sun)),122.);
   gl_FragColor=vec4(light,1.);
   return;
 }
 #endif
 gl_FragColor=vec4(fogged(light,vPos),1.);
}`;function $l(s,t){let e=s.assets[t.raw];return Bt({...s.g,tSkin:nt(e.map),tDetail:nt(e.normal)},ob,cb,{defines:{STYLE:t.style,...e.normal?{DETAIL:1}:{}},side:Qt})}var lb=K(0,1,0),hb=new jt,ub=new jt,$o=K(),Jl=K(),Id=K(),db=K();function fb(s,t,e,i){return $o.copy(s).normalize(),Jl.crossVectors(lb,$o).normalize(),Id.crossVectors($o,Jl),ub.makeBasis(Jl,Id,$o).multiply(hb.makeRotationZ(i)).scale(db.setScalar(e)).setPosition(t)}var Zo=class{constructor(t){this.o=t,this.groups={},this.loops=[],this.shoals=[],this.seen=[],this.highlights={},this.r=Zt(174898);for(let[e,i]of Object.entries(wi)){if(!i.raw)continue;let n=i.size>=1.3?68:e==="silver"?1350:780,r=$l(t,i);this.groups[e]=t.assets[i.raw].geo.map(a=>{let o=new ei(a,r,n);return o.instanceMatrix.setUsage(Mn),o.instanceColor=new Re(new Float32Array(n*3),3),o.layers.set(4),e==="dolphin"&&(o.layers.enable(0),o.layers.enable(3)),o.frustumCulled=!1,o.count=0,t.scene.add(o),o})}this.populate()}school(t,e,i,n,r,a,o,c,l=1,h=0,d=0,f=0){let p=this.r,v=h||p(0,Rt),_=Array.from({length:c},(m,u)=>({phi:v+p.bell()*.51,off:p.bell()*.63,dx:p.bell()*.24,dz:p.bell()*.46,t:p()*Rt,hue:p(),size:(d||wi[t].size)*p(.69,1.32)}));this.shoals.push({id:t,x:e,y:i,z:n,rx:r,rz:a,dy:o,speed:l,fish:_,tilt:f})}orbit(t,e,i,n,r,a,o,c,l,h,d=0,f=0){this.loops.push({id:t,x:e,y:i,z:n,rx:r,rz:a,dy:o,phase:c,speed:l,size:h||wi[t].size,tilt:d,bank:f,hue:this.r()})}populate(){let t=this.r;for(let i=0;i<39;i++){let n=-i*2.62+10,r=Tn(n),a=t(-15.41,-9.1),o=["butterfly","tang","anthias","idol","tang","butterfly","anthias","tang"][i%8];this.school(o,r,a,n,ce(2.65,Xo(-n)*.51),t(1.33,3.8),.52,t.int(6,13),t(.25,.46)*t.pick([-1,1])),i%4===0&&this.school("silver",r,t(-10.5,-5.8),n,4.8,4.1,.65,t.int(14,28),.33,0,.61)}this.school("tang",1.2,-11.55,-6.2,2.6,1.7,.5,7,.32,.34,.57),this.school("butterfly",1.65,-12.91,-5.62,2.4,1.13,.65,6,-.41,-.46,.49),this.school("anthias",-1.19,-12.3,-49.9,2.12,1.3,.53,6,.39,.7,.425),this.school("tang",-.63,-12.28,-50.3,1.72,1.76,.51,8,.42,1.2,.46);for(let i=0;i<4;i++)this.school("silver",2,-8.4-i*2.04,-92-i*6,11,6,1.15,32,.21,1.3*i,.55);for(let i=0;i<6;i++)this.school(t.pick(["tang","anthias","butterfly"]),t(-5,5),t(-17.23,-12),-88-t(1,6),5,5,1,15,.28);let e=this.r;this.r=Zt(77171),this.school("silver",.72,-10.17,-17.1,3.64,4.22,.96,23,.315,-.15,.63),this.school("silver",.24,-9.71,-30.6,4.13,3.87,1.16,20,-.271,-1.34,.62),this.school("silver",1.71,-13.26,-111.4,9.1,3.62,1.17,14,.197,-1.67,.53),this.school("butterfly",1.3,-13.79,-16.3,2.13,1.4,.32,7,-.36,1.7,.52),this.r=e;for(let[i,n,r,a,o,c,l,h,d,f,p]of[["ray",-.14,-10.48,-105.35,11,6.5,.73,ue,.171,4.18,.59],["ray",7.4,-6.66,-117.3,8,6.4,.91,.32,-.179,4.68,-1.04],["ray",-13.55,-4.27,-113.29,10.9,5.4,1.44,2.43,.19,4.7,.28],["manta",-4,-6.79,-108,11,8.8,1.24,.26,-.162,5.46,-.28],["ray",-1,-8,-105,10,7,1.5,4.73,-.148,4.37,.7],["ray",6,-12,-118,13,6,1.9,2.45,.144,4.7,-1.23],["manta",6,-7.3,-126,11,8,1.23,.24,-.134,4.9,-1],["ray",-2.9,-6.2,-101,11,6.2,1.5,5.58,-.17,4.5,.29],["ray",-4.84,-8.3,-123,12,6.2,.92,3.86,-.154,4.29,-.5]])this.orbit(i,n,r,a,o,c,l,h-24*d,d,f,0,p);for(let i=0;i<5;i++)this.orbit("turtle",-82+t(-9,6),-10.2+t(-2.4,2.5),-35+i*1.8,6+t(3,8),9,t(.8,3),i*1.9,.105,t(1.36,2.2),0,.22),this.orbit("dolphin",69,-4.4+i*.23,32-i*1.46,14.1+i,5.72+i*.87,1.08+i*.37,2.24+i*.388,.263,t(2.5,3.21),-.48,.16),this.orbit("lion",88+t(-5.3,5.3),-22+t(-1,2),-55-i*5,t(2.1,4.2),3,.67,i*.8,.22,t(.57,.87));this.orbit("turtle",-85.45,-11.25,-31.7,3.55,2.87,.97,-.47,.175,2.11,-.24,.29),this.orbit("whale",-105,-17.3,-159,15,11,2.4,.19,.139,15.4,.15,.14),this.orbit("whale",-105,-12.6,-162,17,10,2.01,-.78,.139,8.4,.15,.14),this.orbit("whale",-104,-26.2,-173,24,15,4,2.02,.093,17,.64,.27),this.orbit("shark",99,-17.7,-178,16,10.1,2.3,-.04,.106,11.6,.26,.18),this.orbit("shark",94,-28,-183,14,16,3,2.8,-.128,9.32,.34,.19);for(let[i,n,r]of[[-82,-12,-36],[88,-21,-67],[69,-6,32],[104,-24,-174],[-105,-23,-159]])for(let a=0;a<13;a++){let o=a*2.399,c=t(4,19),l=n<-22?"silver":t.pick(["silver","tang","butterfly","idol","anthias"]);this.school(l,i+H(o)*c,n+t(-1,3),r+st(o)*c,5.68,4.1,.9,t.int(7,19),t(.13,.36),0,l==="silver"?.62:0)}for(let i=0;i<330;i++){let n=t(-183,183),r=t(-294,124);if(ae(n)<25&&r<15||se(n-88,r+67)<28)continue;let a=de(n,r);a<-32&&i%5===0&&this.orbit(t.pick(["manta","ray","dolphin"]),n,t(-22,-10),r,11,12,3,t(0,Rt),.14),this.school(a<-29?"silver":t.pick(["silver","butterfly","idol","tang"]),n,Pt(a+t(5,11),-38,-6),r,6,5,1.2,t.int(6,15),.26)}for(let i=0;i<36;i++){let n=i/36*Rt,r=147+st(n)*39,a=11+H(n)*53;this.school(t.pick(["tang","butterfly","silver","idol","anthias"]),r,t(-7,-3),a,4.2,3,1.15,t.int(6,17),t(.18,.5))}this.orbit("turtle",106,-3.46,21,6.3,14.6,.96,.73,.138,1.8,.19,.14),this.orbit("turtle",183,-4.77,24,6.3,10,.79,.22,.155,1.65,.34,.2)}show(t,e,i,n,r,a,o,c){let l=this.o,h=l.cam.position,d=e.distanceTo(h),f=ce(112,55+n*24);if(d>f)return;let p=l.listener?e.distanceTo(l.listener):d;if(p<Vt(24,n*3.4)&&this.seen.push({id:t,p:e.clone(),d:p,size:n}),!l.inView(e,n*.99+.15))return;let v=d/n/(l.quality===0?l.scale<.8?.36:.52:l.quality===1?.8:1),_=v<(n>1.4?7:11)?0:v<24?1:2,m=this.groups[t][_],u=m.count;if(u>=m.instanceMatrix.count)return;let g=f>=110?1:1-_t(f*.71,f,d);if(g<=.005)return;m.setMatrixAt(u,fb(i,e,n*.523*g,r));let y=l.g.uPulse.value,x=(1-_t(5,23,ae(d-y.w)))*(1-_t(24,36,y.w));m.instanceColor.setXYZ(u,a,o,Vt(x*.35,this.highlights[t]||0)),m.count++}update(t){let e=this.o.cam.position,i=K(),n=K(),r=K();this.seen.length=0;for(let a of Object.values(this.groups))for(let o of a)o.count=0;for(let a of this.loops){if(Me(a.x-e.x)+Me(a.z-e.z)>Me(114+a.rx+a.rz))continue;let o=t*a.speed+a.phase,c=st(o),l=H(o),h=st(a.tilt),d=H(a.tilt);i.set(a.x+h*a.rx*l-d*a.rz*c,a.y+a.dy*H(1.97*o+a.hue*2),a.z+h*a.rz*c+d*a.rx*l),n.set(h*a.rx*c+d*a.rz*l,1.97*a.dy*st(1.97*o+a.hue*2),-h*a.rz*l+d*a.rx*c).multiplyScalar(Math.sign(a.speed)),a.id==="dolphin"&&(i.y=ce(-.77,i.y));let f=a.bank*(.91+.38*st(o*2))+.09*H(t+a.phase);this.show(a.id,i,n,a.size,f,a.hue*Rt,a.hue,t)}for(let a of this.shoals)if(!(Me(a.x-e.x)+Me(a.z-e.z)+Me(a.y-e.y)>Me(82+a.rx+a.rz)))for(let o of a.fish){let c=t*a.speed+o.phi,l=st(c),h=H(c),d=t*.86+o.t;i.set(a.x+(a.rx+o.dx)*h+o.dx,a.y+a.dy*H(c*2+o.t)+o.off+.19*H(d),a.z+a.rz*l+o.dz),n.set(a.rx*l*a.speed,2*a.dy*st(c*2+o.t)*a.speed+.155*st(d),-a.rz*h*a.speed),r.subVectors(i,e);let f=r.length();if(f<2.68){f<.003&&r.set(0,1,0);let p=1-_t(.03,2.68,f);r.normalize(),i.addScaledVector(r,.91*p),n.addScaledVector(r,p*2.2)}this.show(a.id,i,n,o.size,H(d*.75)*.12-a.speed*.16,o.t,o.hue,t)}this.visitors?.update(t);for(let a of Object.values(this.groups))for(let o of a)o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}};var pb=Mi+Ws+`
uniform float uT;
varying vec3 vPos,vNormal,vColor,vLocal;
varying vec2 vUv;
void main(){
 mat4 m=modelMatrix*instanceMatrix;
 vec3 p=shape();
 #ifdef CURRENT
 float phase=uT*1.53+m[3].x*1.03+m[3].z;
 p.x+=p.y*p.y*sin(phase+p.z*2.7+p.y*1.3)*.072;
 p.z+=p.y*p.y*cos(phase*.61+p.x*3.)*.095;
 #endif
 vPos=(m*vec4(p,1.)).xyz;
 vNormal=normalInst(m,shading());
 vColor=instanceColor;
 #ifdef USE_COLOR
 vColor*=color;
 #endif
 vUv=uv;
 vLocal=shape();
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,mb=ge+`
uniform sampler2D tAlbedo,tRelief;
varying vec3 vPos,vNormal,vColor,vLocal;
varying vec2 vUv;
void main(){
 vec3 N=normalize(vNormal);
 vec3 c=vColor;
 if(!gl_FrontFacing)N*=-1.;
 float ao=mix(.53,1.,smoothstep(-.18,.62,vLocal.y));
 float s=.204;
 #ifdef NATURAL
 c*=texture2D(tAlbedo,vUv).rgb;
 ao=mix(.63,1.,smoothstep(-.84,.44,vLocal.y));
 #ifdef DETAIL
 N=tangentNormal(N,vPos,vUv,texture2D(tRelief,vUv).xyz*2.-1.);
 #endif
 #else
 vec2 grain=(vLocal.xz+vec2(.61,-1.3)*vLocal.y);
 vec3 detail=texture2D(uWave,grain*.82).xyz;
 vec3 holes=texture2D(tRelief,grain*1.36).rgb;
 c*=.74+.44*detail.b+.49*(holes.b-.77);
 N=normalize(N+vec3(holes.xy-.5,detail.r-.5)*.53);
 float fleck=texture2D(uWave,grain*3.).b;
 c*=.95+.18*fleck;
 c+=smoothstep(.69,.84,fleck)*vec3(.135,.135,.128);
 #if defined(POLYP) || defined(PLATE)
 // Small corallites sit in staggered rows. Fade their contrast before sampling below a pixel.
 if(uQuality>.5){
   vec2 polypUV=(vLocal.xy+vLocal.z*vec2(-.78,.51))*vec2(72.,82.);
   float fade=1.-smoothstep(.21,.74,length(fwidth(polypUV)));
   polypUV.x+=.47*step(1.,mod(floor(polypUV.y),2.));
   vec2 cell=floor(polypUV);
   vec2 bud=fract(polypUV)-.5+.24*vec2(hash(cell)-.5,hash(cell+43.)-.5);
   float d=length(bud),fresh=hash(cell+33.);
   float lip=smoothstep(.05,.16,d)*(1.-smoothstep(.175,.34,d));
   float inside=1.-smoothstep(.0,.175,d);
   c*=1.+fade*(lip*.32-.36*inside);
   c+=vec3(.27,.21,.18)*lip*fade*fresh;
   N=normalize(N+vec3(bud*lip,0.)*fade);
 }
 #endif
 #ifdef PLATE
 float rim=smoothstep(.934,.99,vUv.x);
 float lines=sin(96.*vUv.x+3.*detail.b+sin(23.*vUv.y))*(1.-smoothstep(.009,.046,fwidth(vUv.x)));
 c=mix(c*(.97+.092*lines),vec3(1.02,.91,.72),rim*.84);
 s=.16;
 #endif
 #endif
 vec3 radiance=lit(lin(c),N,vPos,ao,.135,s);
 float edge=pow(1.-SAT(dot(N,normalize(uEye-vPos))),2.6);
 radiance+=lin(c)*(.052+.17*edge)*(.55+.45*ao);
 radiance*=.78+.14*ao;
 gl_FragColor=vec4(fogged(radiance,vPos),1.);
}`;function Or(s,t,e,i,n,r,a,o,c=.97,l=!1){let h=e.clone().sub(t),d=h.length();h.normalize();let f=K(0,0,1);ae(h.z)>.93&&f.set(1,0,0),f.cross(h).normalize();let p=h.clone().cross(f),v=s.pos.length/3,_=o?3:2;for(let m=0;m<_;m++){let u=m===0?i:m===1?n:n*.57,g=m===0?0:m===1?1:1+n*.79/d,y=t.clone().lerp(e,g),x=a+(m===2?.39:m===1?.09:0),S=[x,x*(m===2?1.1:1),x];for(let M=0;M<r;M++){let b=M*Rt/r,w=f.clone().multiplyScalar(st(b)).addScaledVector(p,H(b)*c),R=y.clone().addScaledVector(w,u);s.add(R.x,R.y,R.z,M/r,g,S);let E=r===6&&M%2?.5:1,C=r===6?1.12:1;if(l)s.dest.push(t.x,t.y,t.z);else{let N=y.clone().addScaledVector(w,u*E*C);m===2&&N.copy(e).addScaledVector(w,n*E*C),s.dest.push(N.x,N.y,N.z)}let I=w.clone().normalize().multiplyScalar(E);if(s.destN.push(I.x,I.y,I.z),m===2&&w.addScaledVector(h,1.7),w.normalize(),s.nor.push(w.x,w.y,w.z),m){let N=v+r*m,P=N+M,O=N+(M+1)%r;s.quad(P-r,O-r,O,P)}}}if(o){let m=v+r*2;for(let u=1;u<r-1;u++)s.idx.push(m,m+u,m+u+1)}}function Zl(s,t,e){let i=Zt(s),n=ai(),r=t===1,a=t===2,o=e===0;n.dest=[],n.destN=[];let c=K(0,-.15,0),l=K(0,.12,0),h=o?6:3,d=o?1:1.12;Or(n,c,l,.092*d,.061*d,h,.61,!1);function f(v,_,m,u){let g=u===0?m*.84:m*.72,y=v.clone().add(_),x=u===0,S=b=>Math.min(r?2:1,Math.max(0,b-1));if(u>=S(e)){let b=o&&u>0?6:3,w=u>0?d:1;if(Or(n,v,y,m*w,g*w,b,.57+y.y*.47,x&&o,r?.69:1,u<S(e+1)),r&&u===0&&o)for(let R=-1;R<=1;R++){let E=Math.sin(57*y.x+24*y.y+R*7),C=_.clone().applyAxisAngle(K(0,0,1),R*.61+E*.24).multiplyScalar(.51+E*.19),I=y.clone().add(C);Or(n,y,I,g*.93,g*.48,3,.95+E*.094,!1,1,!0);let N=C.clone().applyAxisAngle(K(0,0,1),.62*E-.45*R).multiplyScalar(.59);Or(n,I,I.clone().add(N),g*.56,g*.32,3,1.02,!1,1,!0)}if(!r&&u>0&&o)for(let R=0;R<4;R++){let E=R*2.4+y.x*32,C=v.clone().lerp(y,.25+R*.2),I=C.clone().add(K(.82*st(E),.95,.82*H(E)).multiplyScalar(m*1.72));Or(n,C,I,m*.45,m*.34,4,1.03,!0,1,!0)}}if(x)return;let M=r?2:u>1?3:2;for(let b=0;b<M;b++){let w=b/M*Rt+.8*u+i(-.67,.67),R=_.clone().normalize();if(r){let E=(b===0?-1:1)*i(.28,.66),C=R.x*st(E)-R.y*H(E),I=R.y*st(E)+R.x*H(E);R.set(C,Vt(I,0)+.18,i(-.18,.18))}else R.add(K(st(w)*i(.71,1.34),i(.06,.68),H(w)*i(.71,1.34))),R.y=Vt(.29,R.y);R.normalize().multiplyScalar(_.length()*i(.67,.9)),f(y.clone().addScaledVector(_,-i(.02,.29)),R,g,u-1)}}let p=r?9:a?10:7;for(let v=0;v<p;v++){let _=v*2.4,m=(v/(p-1)-.5)*2.76,u=.28+.73*v/p,g=r?K(H(m),st(m)+.19,i(-.31,.31)):K(st(_)*u,i(.3,1.24),H(_)*u);g.normalize().multiplyScalar(r?i(.225,.32):i(.215,.378)),f(l.clone().addScaledVector(K(0,1,0),i(-.046,.018)),g,r?.026:a?.037:.053,r?4:2)}return An(n.done(),n.dest,n.destN)}function gb(s,t){let e=Zt(s),i=ai(),n=[64,32,16,8][t],r=[8,4,2,2][t],a=[],o=e.int(3,5);for(let l=0;l<o;l++){let h=e(.43,.8)*(1-l/o*.34),d=e(-.26,.26),f=e(-.27,.25),p=l*.111,v=i.pos.length/3;a.push([v,n,r,!0]);for(let _=0;_<=r;_++){let m=_/r;for(let u=0;u<n;u++){let g=Rt*u/n,y=h*m*(1+.15*H(3*g+s)+.072*H(7*g+l)+.044*st(17*g-2*l)),x=p+(m-.6)*.107+m*(.046*H(g*2+p*15)+.019*H(g*9))+.14*m**4,S=.64+.39*m+H(g*19)*.075;if(i.add(d*m+st(g)*y,x,f*m+H(g)*y,m,g/Rt,[S,S,S]),_){let M=v+n*_,b=M+u,w=M+(u+1)%n;i.quad(b-n,w-n,w,b)}}}}let c=i.done();return c.userData.grids=a,c}function Ld(s,t,e=!1){let i=Zt(s),n=ai(),r=[36,24,16,12][t],a=[12,6,3,2][t],o=[];for(let l=0;l<r;l++){let h=i(-.31,.31),d=i(-.31,.31),f=i(.39,1.18),p=i(0,Rt),v=i(-.5,.47),_=e?i(.035,.078):i(.012,.032);o.push([n.pos.length/3,2,a,!1]);for(let m=0;m<=a;m++){let u=m/a,g=_*(.36+.76*H(ue*(.04+u*.92)))*(1-.81*u**6),y=h+u*h*.95+H(u*3+.83)*v*u,x=d+u*d*.94+.13*u*H(p+u*3.4),S=.38+.81*u,M=n.add(y-g*st(p+u),u*f-.09,x-g*H(p+u),0,u,[S*.93,S,S*.89]);n.add(y+g*st(p+u),u*f-.09,x+g*H(p+u),1,u,[S,S*1.03,S]),m&&n.quad(M-2,M-1,M+1,M)}}let c=n.done();return c.userData.grids=o,c}var Ql={horn:[[1.02,.73,.065],[1.02,.82,.265],[.94,.54,.17],[.95,.605,.53],[.985,.28,.238],[.86,.495,.835],[.71,.51,.93],[.435,.71,.98],[.94,.81,.77]],fan:[[.905,.158,.086],[1.02,.255,.149],[.966,.316,.232],[.92,.26,.34],[.985,.461,.38],[.654,.256,.722]],soft:[[.584,.22,.96],[.776,.443,.893],[.99,.607,.728],[.713,.358,.94],[.984,.493,.347],[.476,.391,.885],[.932,.818,.981]],plate:[[.477,.546,.345],[.458,.612,.514],[.632,.474,.296],[.594,.4,.53],[.733,.605,.389],[.515,.714,.733]],grass:[[.16,.49,.26],[.25,.437,.187],[.5,.49,.202],[.12,.47,.33],[.49,.572,.263]]},th=K(0,1,0),Qo=class{constructor(t,e){let{g:i,assets:n}=t;this.r=Zt(96678);function r(d,f){return Bt({...i,tAlbedo:nt(f?.map||n.rock),tRelief:nt(f?.normal||n["rock-n"])},pb,mb,{side:Qt,vertexColors:!f,defines:d})}let a=r({POLYP:1}),o=r({PLATE:1}),c=r({CURRENT:1,POLYP:1}),l=r({CURRENT:1});this.batches={};let h=(d,f,p,v,_)=>{this.batches[d]=Array.from({length:f},(m,u)=>{let y=Array.from({length:d==="horn"||d==="soft"?3:4},(x,S)=>v(930+u*2741,S));return y[0].userData.grids&&Yo(y),e.batch(y,p,_)})};h("horn",3,a,(d,f)=>Zl(d,0,f),{lod:[8.5,27],far:84}),h("soft",2,c,(d,f)=>Zl(d,2,f),{lod:[8.5,27],far:84}),h("fan",3,c,(d,f)=>Zl(d,1,f),{lod:[10,27,49],far:100}),h("plate",2,o,gb,{lod:[9,22,44],far:89}),h("grass",2,l,(d,f)=>Ld(d,f),{lod:[6,16,30],far:70,cast:!1}),h("fern",2,l,(d,f)=>Ld(d,f,!0),{lod:[6.5,17,35],far:77,cast:!1});for(let d of["sponge","brain","star","sprig","clam"]){let f=n[d];this.batches[d]=[e.batch(Td(f.geo),r(f.normal?{NATURAL:1,DETAIL:1}:{NATURAL:1},f),{lod:[9,25],far:86})]}}drop(t,e,i,n,r){this.r.pick(this.batches[t]).add(e,i,n,r)}plant(t,e,i=1,n=0){let r=this.r,a=r.pick(["horn","horn","horn","fan","fan","soft","soft","soft","plate","sprig","sprig","sponge","brain","fern","grass","grass"]);n===1&&r()<.46&&(a="fern"),n===2&&r()<.51&&(a=r.pick(["horn","grass","grass","plate"])),e.y<.25&&r()<.29&&(a="plate");let o=r(0,Rt),c=Pt(i*r(.3,1.06),.21,1.44),l=Ql[a]?r.pick(Ql[a]):[1,1,1],h=e.clone().lerp(th,.37).normalize(),d=1;switch(a){case"fan":c*=1.5,h=e.clone().lerp(th,.48).normalize();break;case"plate":c*=1.39,h=e.clone().lerp(th,.79).normalize();break;case"horn":c*=1.19;break;case"brain":c*=.618,l=r.pick([[.9,1.08,.88],[1.19,.82,.72],[.96,.98,.71],[1.14,.65,.46]]),d=.71;break;case"sprig":c*=.97,l=r.pick([[1.89,1.05,.76],[.96,.63,1.85],[1.48,.54,.91],[1.79,1.53,.56],[1.05,.75,1.91],[1.44,1.18,1.11]]);break;case"fern":case"grass":c*=a==="fern"?.91:.62,l=r.pick(Ql.grass);break;case"sponge":c*=.49,l=r.pick([[1.4,.451,.28],[1.29,.82,.48],[1,.77,1],[.63,.73,.93]]),t=t.clone().addScaledVector(e,.38*c);break}let f=t.clone().addScaledVector(e,a==="brain"?-.06*c:-.035),p=jn(h,o);if(this.drop(a,f,p,K(c,r(.83,1.15)*c*d,c*r(.76,1.05)),l),!["fan","plate","grass","sprig"].includes(a)&&r()<.29){let v=K(r(-.47,.47),0,r(-.47,.47)).applyQuaternion(p);this.drop(a,f.clone().addScaledVector(v,c),jn(h,o+1.9),c*r(.35,.68),l)}}floor(t,e){let i=this.r,n=i()<.67,r=K(de(t-.1,e)-de(t+.1,e),.2,de(t,e-.1)-de(t,e+.1)).normalize(),a=K(t,de(t,e),e),o=jn(r,i(0,Rt));n?(o.multiply(new Oe().setFromAxisAngle(K(1,0,0),-ue/2)),this.drop("star",a.addScaledVector(r,.048),o,i(.128,.28),[1.22,.9,.77])):this.drop("clam",a.addScaledVector(r,.086),o,i(.175,.36),[.96,.9,.85])}};function kr(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,a=0,o=Object.keys(s.attributes),c=[],l=new Map,h=[],d=["getX","getY","getZ","getW"],f=t*.5,p=Math.log10(1/t),v=Math.pow(10,p),_=f*v;for(let u=0;u<r;u++){let g=i?i.getX(u):u,y="";for(let x=0,S=o.length;x<S;x++){let M=o[x],b=s.getAttribute(M),w=b.itemSize;for(let R=0;R<w;R++)y+=`${Math.trunc(b[d[R]](g)*v+_)},`}y in e?h.push(e[y]):(c.push(g),e[y]=a,h.push(a),a++)}let m=s.clone();for(let u in s.attributes)m.setAttribute(u,Dd(s.attributes[u],c,l));for(let u in s.morphAttributes)m.morphAttributes[u]=s.morphAttributes[u].map(g=>Dd(g,c,l));return m.setIndex(h),m}function Dd(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,a=i?e.get(n):void 0;if(a===void 0){let c=new n.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)c[l*r+h]=n.array[t[l]*r+h];a=i?new n.constructor(c,r,n.meshPerAttribute):new s.constructor(c,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(n.usage),i&&e.set(n,a)}let o=i?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,i||(o.gpuType=s.gpuType),o}var eh={x:148,z:11,extent:57};function Ze(s,t){s-=148,t-=11;let e=s*.919-t*.394,i=s*.394+t*.919;return se((e+.0071*i*i+2.1*H(i*.174))/21,i/34)+.037*H(.341*s+.225*t)+.024*H(.53*s-.12*t)}function Hi(s,t){let e=Ze(s,t);if(e>1.98)return-39;let i=ln(s*.104,t*.104,0,4),n=ln(s*.06+.52,t*.058,.12,3),r=.135+(1-e)*4.7+i*.32;r+=_t(.88,.64,e)*(.42+1.86*n),r+=_t(.846,.31,e)*(4.3+i*2.14),r+=_t(1,.1,Math.hypot(s-159,t-4)/17)*(9.42+5*n);let a=_t(1.01,1.74,e)**1.41;if(r-=a*(22.7+i*6.19+n*4.2),e>1.035){let o=ln(s*.235,t*.215,.331,3);r+=_t(1.035,1.49,e)*(o*2.94+gi(s*.74,t*.74,.32)*.72)}return r-=_t(1.55,1.98,e)*14,r}function Nd(s,t,e){if(Math.abs(s.x-148)>51||Math.abs(s.z-11)>68)return!1;let i=Hi(s.x,s.z)+t+.25;if(s.y>-.76&&i>-.09){let n=Ze(s.x+.09,s.z)-Ze(s.x-.09,s.z),r=Ze(s.x,s.z+.09)-Ze(s.x,s.z-.09),a=1/Vt(1e-5,se(n,r));n*=a,r*=a;let o=Pt((i+.09)*.55,.082,1.1);if(s.x+=n*o,s.z+=r*o,e){let c=ce(0,n*e.x+r*e.z);e.x-=n*c,e.z-=r*c}return!0}if(s.y<i&&s.y<=-.76){if(i>-.76){let n=Ze(s.x+.04,s.z)-Ze(s.x-.04,s.z),r=Ze(s.x,s.z+.04)-Ze(s.x,s.z-.04),a=.34/Vt(1e-4,se(n,r));s.x+=n*a,s.z+=r*a}else s.y=i;return e&&(e.y=Vt(0,e.y)),!0}return!1}var Fd=`
uniform sampler2D uReflection;
uniform mat4 uRefMatrix;
uniform float uCoast;
float shoreRadius(vec2 q){
 float x=q.x-148.,z=q.y-11.;
 float a=x*.919-z*.394,b=x*.394+z*.919;
 return length(vec2((a+.0071*b*b+2.1*sin(b*.174))/21.,b/34.))+.037*sin(.341*x+.225*z)+.024*sin(.53*x-.12*z);
}
`;var vb=Mi+Ws+`
varying vec3 vPos,vNormal,vShade;
void main(){
  mat4 mat=modelMatrix*instanceMatrix;
  vPos=(mat*vec4(shape(),1.)).xyz;
  vNormal=normalInst(mat,shading());
  vShade=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,bb=ge+`
uniform sampler2D uRock,uRockN;
varying vec3 vPos,vNormal,vShade;
void main(){
 vec3 p=vPos,N=normalize(vNormal);
 vec3 b=N*N;b=b*b;b/=max(.0001,b.x+b.y+b.z);
 vec3 coord=p*vec3(.461,.46,.462);
 vec2 tx=coord.zy*vec2(sign(N.x),1.);
 vec2 ty=coord.xz*vec2(1.,-sign(N.y));
 vec2 tz=coord.xy*vec2(-sign(N.z),1.);
 vec3 col=texture2D(uRock,tx).rgb*b.x+texture2D(uRock,ty).rgb*b.y+texture2D(uRock,tz).rgb*b.z;
 vec3 nx=texture2D(uRockN,tx).rgb;
 vec3 ny=texture2D(uRockN,ty).rgb;
 vec3 nz=texture2D(uRockN,tz).rgb;
 float ao=dot(vec3(nx.b,ny.b,nz.b),b);
 vec3 bump=vec3(0.,nx.y-.5,(nx.x-.5)*sign(N.x))*b.x+
   vec3(ny.x-.5,0.,(.5-ny.y)*sign(N.y))*b.y+
   vec3((.5-nz.x)*sign(N.z),nz.y-.5,0.)*b.z;
 // Full-resolution tangent channels preserve the rock relief with a
 // slightly gentler slope than the old chroma-subsampled normal map.
 N=normalize(N+2.24*bump);
 float moss=texture2D(uWave,p.xz*.078+p.y*.043).b;
 float stains=texture2D(uWave,p.zy*.253+p.x*.17).b;
 float tiny=texture2D(uRock,(p.zx+p.y)*1.78).b;
 col=col*vShade*mix(vec3(.71,.75,.86),vec3(1.14,1.3,1.15),moss);
 vec3 algae=mix(vec3(.16,.26,.139),vec3(.56,.44,.22),stains);
 float coat=smoothstep(.53,.891,.55*moss+.26*stains+.34*N.y+.34*(tiny-.36));
 col=mix(col,algae*(.43+1.32*tiny),coat*.74);
 // Irregular patches of coralline algae on shaded, vertical faces.
 float crust=texture2D(uWave,(p.xy*.7+p.yz*.19+vec2(.3,p.z)*.56)).b;
 float life=smoothstep(.53,.74,.47*stains+.46*crust+.29*tiny);
 vec3 patina=mix(vec3(.462,.19,.26),vec3(.65,.43,.19),smoothstep(.26,.71,moss));
 col=mix(col,patina*(.35+1.63*tiny),life*(.33+.37*ao));
 col*=.52+tiny*1.12;
 vec3 c=lit(lin(col),N,p,.12+ao*.88,.088,.013)*vec3(.945,.871,.866);
 gl_FragColor=vec4(fogged(c,p),1.);
}`,xb=`
varying vec3 vPos,vNormal;
void main(){
 vPos=(modelMatrix*vec4(position,1.)).xyz;
 vNormal=normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,yb=ge+`
uniform sampler2D uSand,uSandN,uRock;
varying vec3 vPos,vNormal;
void main(){
 vec3 p=vPos;
 vec2 uv=p.xz*.285;
 float n1=texture2D(uWave,uv*.27).b;
 float n2=texture2D(uWave,uv*.053).b;
 float d=length(uEye-p);
 float ridge=(p.z*.77+p.x*.18+sin(p.x*1.46+p.z*.25)*.116+n1*.86+n2*2.6)*TAU;
 float f=(1.-smoothstep(.55,.9,n2));
 float bands=.53*sin(ridge)+.32*sin(2.*ridge)+.15*cos(3.*ridge);
 vec3 albedo=texture2D(uSand,uv).rgb;
 vec3 s=texture2D(uSandN,uv).rgb;
 vec3 N=normalize(vNormal);
 vec3 normal=normalize(N+vec3(s.r-.5,0.,s.g-.5)*1.73+vec3(.035,0.,.157)*bands*f);
 vec3 dark=texture2D(uRock,uv*1.8).rgb;
 vec3 col=albedo*vec3(1.2,1.14,1.02)*(.94+.17*bands*f);
 float rock=smoothstep(.51,.81,n1*.54+n2*.49+(1.-N.y)*.95);
 col=mix(col,dark*vec3(.76,.88,.8),rock*.89);
 float lane=(1.-smoothstep(9.,25.,abs(p.x)))*smoothstep(-99.,-75.,p.z)*(1.-smoothstep(12.,38.,p.z));
 col*=mix(1.,.64,smoothstep(23.,55.,-p.y))*(1.-lane*.26);
 vec3 l=lit(lin(col),normal,p,.51+s.b*.49,.09,0.);
 gl_FragColor=vec4(fogged(l,p),1.);
}`;function _b(s){let{g:t,assets:e}=s,i=Bt({...t,uSand:nt(e.sand),uSandN:nt(e["sand-n"]),uRock:nt(e.rock)},xb,yb),n=new Map,r=32;function a(c,l){let h=s.quality!==0&&ae(c)<2&&l>=-4&&l<=0?80:32,d=new ke(r,r,h,h).rotateX(-ue/2).translate((c+.5)*r,0,(l+.5)*r),f=d.attributes.position;for(let v=0;v<f.count;v++){let _=f.getX(v),m=f.getZ(v),u=de(_,m);h>32&&(Number.isInteger(_/r)||Number.isInteger(m/r))&&(Number.isInteger(_/r)?u=yi(de(_,Math.floor(m)),de(_,Math.ceil(m)),m-Math.floor(m)):u=yi(de(Math.floor(_),m),de(Math.ceil(_),m),_-Math.floor(_))),f.setY(v,u)}d.computeVertexNormals();let p=new he(d,i);return p.layers.set(4),p.layers.enable(1),s.scene.add(p),p}let o=null;return{update(){let c=s.cam.position,l=Math.floor(c.x/r),h=Math.floor(c.z/r),d=l+512*h+1e5*+(s.quality===0);if(d===o)return;o=d;for(let[p,v]of n)v.visible=!1;let f=4;for(let p=l-f;p<=l+f;p++)for(let v=h-f;v<=h+f;v++){let _=p+512*v+1e5*+(s.quality===0);n.has(_)||n.set(_,a(p,v)),n.get(_).visible=!0}}}}function qs(s,t,e,i){let n=ae(s),r=ae(t),a=ae(e),o=.29*gi(s*1.76+i*7,t*1.61,e*1.87),c=ln(s*3.4,t*4.4+i*9,e*3.89,4,.53)*.143,l=.909/Math.pow(n**3.34+r**3.34+a**3.34,.299);return Pt(l+o+c,.7,1.38)}function Sb(s){let t=new xn(1,16);t.deleteAttribute("uv"),t.deleteAttribute("normal");let e=kr(t),i=e.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getY(n),o=i.getZ(n),c=qs(r,a,o,s);i.setXYZ(n,r*c,a*c,o*c)}return e.computeVertexNormals(),e.attributes}function Mb(s){let t=new xn(1,1);t.deleteAttribute("uv"),t.deleteAttribute("normal");let e=kr(t),i=Array.from(e.index.array),n=Array.from(e.attributes.position.array);for(let o=0;o<n.length;o+=3){let c=qs(n[o],n[o+1],n[o+2],s);n[o]*=c,n[o+1]*=c,n[o+2]*=c}function r(){let o=new Ee;return o.setIndex(i),o.setAttribute("position",new Wt(n,3)),o.computeVertexNormals(),o}let a=[An(r())];for(let o=1;o<=3;o++){let _=function(m,u){let g=ce(m,u)*65536+Vt(m,u);if(d.has(g))return d.get(g);let y=n.length/3;d.set(g,y),p.fromArray(n,3*m).normalize().add(v.fromArray(n,3*u).normalize()).normalize(),p.multiplyScalar(qs(p.x,p.y,p.z,s)),n.push(p.x,p.y,p.z);for(let x=0;x<3;x++)l.push((n[3*m+x]+n[3*u+x])*.5),h.push((c[3*m+x]+c[3*u+x])*.5);return y},c=a[0].attributes.normal.array,l=Array.from(n),h=Array.from(c),d=new Map,f=[],p=K(),v=K();for(let m=0;m<i.length;m+=3){let u=i[m],g=i[m+1],y=i[m+2],x=_(u,g),S=_(g,y),M=_(y,u);f.push(u,x,M,x,g,S,M,S,y,x,S,M)}i=f,a.unshift(An(r(),l,h))}return a}var ih=class{constructor(){this.rocks=[],this.blocks=[],this.grid=new Map}add(t){this.rocks.push(t);let{p:e,sz:i}=t,n=Vt(i.x,i.y,i.z)*1.42+1;for(let r=Math.floor((e.x-n)/10);r<=Math.floor((e.x+n)/10);r++)for(let a=Math.floor((e.z-n)/10);a<=Math.floor((e.z+n)/10);a++){let o=r+512*a;this.grid.has(o)||this.grid.set(o,[]),this.grid.get(o).push(t)}}box(t,e,i,n,r,a){this.blocks.push(new Si(K(t-n,e-r,i-a),K(t+n,e+r,i+a)))}resolve(t,e=.56,i=null){let n=K(),r=K(),a=K(),o=this.grid.get(Math.floor(t.x/10)+512*Math.floor(t.z/10))||[],c=l=>{i&&i.dot(l)<0&&i.addScaledVector(l,-i.dot(l))};for(let l=0;l<3;l++){let h=Nd(t,e,i),d=de(t.x,t.z)+e+.21;t.y<d&&(t.y=d,h=!0,i&&(i.y=Vt(0,i.y)));for(let f of o){n.subVectors(t,f.p).applyQuaternion(f.inv).divide(f.sz);let p=n.length();if(p>1.42+e/f.min)continue;r.copy(n).normalize();let v=qs(r.x,r.y,r.z,f.seed),_=a.copy(r).divide(f.sz).length(),m=(p-v)/Vt(1e-4,_);m>=e||(a.normalize().applyQuaternion(f.rot),t.addScaledVector(a,e-m+.025),c(a),h=!0)}for(let f of this.blocks){f.clampPoint(t,n),a.subVectors(t,n);let p=a.length();p>=e||(p>1e-4?a.normalize():(f.getCenter(n),a.subVectors(t,n).normalize()),t.addScaledVector(a,e-p+.02),c(a),h=!0)}if(!h)break}return t}};function Ud(s,t,e){let{g:i,assets:n}=s,r=Zt(29011),a=[],o=Bt({...i,uRock:nt(n.rock),uRockN:nt(n["rock-n"])},vb,bb),c=new ih,l=Array.from({length:7},(m,u)=>{let g=u+.259;return a.push(Sb(g)),t.batch(Mb(g),o,{radius:1.42,lod:[9,22,47],far:112,rock:!0})}),h=(m,u,g,y,x,S,M={})=>{let b=r.int(0,6),w=K(m,u,g),R=K(y,x,S),E=new Oe().setFromEuler(new Oi(r(-.16,.16),r(-.29,.29),r(-.16,.16),"YXZ")),C=r(.69,1.13);if(l[b].add(w,E,R,[C*r(.76,1.17),C*r(.91,1.08),C*r(.91,1.1)]),Vt(y,x,S)>.54&&M.collide!==!1&&c.add({p:w,rot:E,inv:E.clone().invert(),sz:R,min:ce(y,x,S),seed:b+.259}),!M.grow||u<-48)return;let{position:I,normal:N}=a[b];for(let P=0;P<M.grow;P++){let O=r.int(0,I.count-1),B=K().fromBufferAttribute(N,O).divide(R).normalize().applyQuaternion(E),U=K().fromBufferAttribute(I,O).multiply(R).applyQuaternion(E),et=U.clone().add(w);B.y<-.37||et.y>-.8||et.y<de(et.x,et.z)-.15||et.y<-48||M.side&&U.x*M.side>0&&U.y<x*.46||!M.side&&B.y<-.04||e.plant(et,B,M.factor??1,M.theme||0)}},d=(m,u,g,y=12,x=0)=>{let S=de(m,u);h(m,S+g*.12,u,g,r(.5,1.18)*g,g*r(.71,1.27),{grow:y,theme:x})};for(let m of[-1,1])for(let u=-19;u<87;u+=r(3.15,5.3)){if(m>0&&u>26&&u<31||m<0&&u>14&&u<20||m>0&&u>70&&u<75)continue;let g=Tn(-u),y=Xo(u)+r(-.55,.44),x=Pt(11.8+2.45*H(u*.243+m*2)+r(-2,2),7.6,14.7),S=de(g+m*y,-u)-1,M=g+m*(y+3.66);h(M,S+x*.39,-u,4.05,x*.62,4.05,{grow:52,side:m}),h(M+m*.6,ce(-5.6,S+x*.82),-u+r(-.92,.92),r(2.35,4.6),r(2.3,4.3),r(2.4,4.3),{grow:45,side:m});for(let b=0;b<10;b++){let w=r(),R=r(.82,2.4),E=-u+r(-2.73,2.73),C=g+m*(y+R*.48+1.02*w+r(-.92,.72)),I=ce(-3.32,S+.6+w*(x-.52));h(C,I,E,R,R*r(.6,1.23),R*r(.76,1.55),{grow:Math.ceil(R*10),side:m,factor:r(.75,1.21)})}for(let b=0;b<9;b++){let w=r(.14,1.1);d(g+m*(y*w*.64+y*.27),-u+r(-3,3),w*w*r(.24,1.5)+.099,Math.ceil(w*10))}}function f(m,u,g,y,x=1,S=1){for(let M=0;M<17;M++){let b=M/16*ue,w=m+st(b)*g,R=y-5.2*S+H(b)*5.2*S;h(w,R,u+r(-.42,.42)*x,r(1.52,2.53)*S,r(1.57,2.48)*S,2.33*x,{grow:18}),M%2===0&&h(w,R+.7,u+r(1.43,2.29)*x,1.4*S,1.5*S,1.16*x,{grow:12})}for(let M of[-1,1]){let b=m+M*g,w=de(b,u),R=Vt(2,(y-w)*.52);h(b,w+R*.66,u,2.25*S,R,3.66*x,{grow:35,side:M})}}f(-1.75,-65,5.68,-5.8,1.24),f(-60,-64,8.1,-10,1.35,1.32),f(98,-191,11,-13,2.12,2.5);for(let m=0;m<2100;m++){let u=r(-88,14),g=Tn(u)+r.pick([-1,1])*r()**.56*5.4,y=r(.024,.165);h(g,de(g,u)+y*.17,u,y*1.1,y*.59,y*.83,{collide:!1}),m%33===0&&e.floor(g,u)}for(let m=0;m<520;m++){let u=r(-220,220),g=r(-342,152);if(ae(u)<22&&g<24&&g>-223||se(u-88,g+67)<30||se(u+103,g+161)<41||se(u-99,g+177)<23||De.slice(0,11).some(x=>se(u-x.to[0],g-x.to[2])<13))continue;let y=r(1.1,6.6);d(u,g,y,Math.round(y*6));for(let x=0;x<r.int(2,5);x++)d(u+r(-y,y),g+r(-y,y),y*r(.18,.63),8)}for(let[m,u,g,y,x]of[[69,32,51,24,2],[-82,-36,40,26,1],[88,-67,32,25,2],[-8,7,37,31,0],[99,-177,29,32,1]])for(let S=0;S<g;S++){let M=r(0,Rt),b=r(1,4),w=r(y*.72,y*1.37),R=m+st(M)*w,E=u+H(M)*w;ae(R)<14&&E<20||De.slice(0,11).some(C=>se(R-C.to[0],E-C.to[2])<7)||(d(R,E,b,Math.ceil(b*13),x),d(R+r(-3,3),E+r(-3,3),b*.62,14,x))}for(let m=0;m<24;m++){let u=m*2.3999,g=r(25,58),y=99+H(u)*g,x=-177+st(u)*g,S=-de(y,x),M=r(-30,-7.2);if(S+M<2||ae(y-99)<9)continue;let b=r(2.2,6.9);h(y,(M-S)/2,x,b,(S+M)*.51,b*1.17,{grow:24});for(let w=0;w<5;w++)h(y+r(-.5,.5)*b,M-r(0,7),x+r(-.5,.5)*b,b*.69,b*.83,b*.75,{grow:18})}let p=Zt(38133);for(let m of[-1,1]){let u=c.rocks.filter(x=>ae(x.p.x)<16&&x.p.x*m>-3&&x.p.z<12&&x.p.z>-96),g=K(),y=K();for(let x=0;x<1370;x++){let S=p(-86,8),M=p(-17.9,-5.9),w=Tn(S)+m*1.5,R=12,E;for(let P of u){let O=1.4*Vt(P.sz.x,P.sz.y,P.sz.z);if(ae(S-P.p.z)>O||ae(M-P.p.y)>O)continue;let B=(P.p.x-w)*m;if(!(B-O>R))for(let U=Vt(.18,B-O);U<ce(B+O,R);U+=.134){y.set(w+m*U,M,S),g.subVectors(y,P.p).applyQuaternion(P.inv).divide(P.sz);let et=g.length();if(!(et>1.38)&&(g.normalize(),et<qs(g.x,g.y,g.z,P.seed))){R=U,E=P;break}}}if(!E||R>7.1||R<.51||(y.set(w+m*(R-.045),M,S),M<de(y.x,S)))continue;let C=K(-m,p(.15,.74),p(-.52,.52)).normalize(),I=p(.38,1.24),N=p(.15,.42)*I;h(y.x,y.y-.14*I,y.z,N*.84,N,N*1.4,{collide:!1}),p()>.18&&e.plant(y.clone().addScaledVector(C,.114*I),C,I),p()>.45&&e.plant(y.clone().add(K(0,-.17*I,N*.77)),C,I*.61)}}let v=Zt(45132);for(let[m,u,g,y]of[[-1,-21,-13,154],[1,-34,-26,134],[-1,-50,-32,166],[1,-58,-47,122],[-1,-70,-57,92],[1,-80,-68,112],[-1,-82,-72,98],[1,-16,3,118]]){let x=c.rocks.filter(b=>ae(b.p.x)<15&&b.p.z>u-9&&b.p.z<g+9),S=K(),M=K();for(let b=0;b<y;b++){let w=v(u,g),R=v(-18,-8.2),E=Tn(w),C=8;for(let P of x){let O=1.42*Vt(P.sz.x,P.sz.y,P.sz.z);if(!(ae(P.p.y-R)>O||ae(P.p.z-w)>O||(P.p.x-E)*m+O<1))for(let B=Vt(.01,(P.p.x-E)*m-O);B<C;B+=.125){S.set(E+B*m,R,w),M.subVectors(S,P.p).applyQuaternion(P.inv).divide(P.sz);let U=M.length();if(!(U>1.38)&&(M.normalize(),U<=qs(M.x,M.y,M.z,P.seed))){C=B;break}}}if(C>=7.92||C<1.77||(S.set(E+m*(C-.023),R,w),R<de(S.x,w)))continue;let I=K(-m,v(.17,.84),v(-.59,.52)).normalize(),N=v(.18,.49);h(S.x,S.y-N*.48,S.z,N*.84,N*.92,N*1.52,{collide:!1}),e.plant(S.clone().addScaledVector(I,N*.28),I,N*2.29);for(let P=0;P<2;P++){let O=S.clone().add(K(-m*N*.4,-N*.35,(P?1:-1)*N*.97));e.plant(O,I,N*v(.62,1.45))}}}let _=Zt(101328);for(let m=0;m<1824;m++){let u=_(104,193),g=_(-48,69),y=Ze(u,g);if(y<1.157||y>1.68)continue;let x=Hi(u,g);if(x<de(u,g)-.5||x>-2.3)continue;let S=_(.54,2.4);h(u,x,g,S,S*_(.61,1.19),S*_(.81,1.25),{grow:Math.round(S*16),theme:_()<.4?2:0})}return s.parts.push(_b(s)),{solids:c,body:o,place:h,boulder:d,arch:f}}var zd=`
const vec3 sunAir=vec3(.268,.501,-.823);
vec3 horizonLight(vec3 ray){
 float warm=pow(SAT(dot(normalize(vec3(ray.x,.0001,ray.z)),normalize(vec3(sunAir.x,0.,sunAir.z)))),5.);
 return mix(vec3(.458,.725,.915),vec3(.717,.868,.987),warm);
}
vec3 skyColor(vec3 v,float blur){
 vec3 ray=normalize(vec3(v.x,max(.00001,v.y)*1.74,v.z));
 vec2 uv=.5+.476*ray.xz*inversesqrt(1.+ray.y);
 // Continuous disc UVs have no longitude branch cut or singular pole.
 vec3 sampleSky=blur>0.?textureLod(uSky,uv,blur).rgb:texture2D(uSky,uv).rgb;
 vec3 raw=pow(sampleSky/0.82353,vec3(2.77778));
 float white=smoothstep(.29,.96,raw.r/max(.001,raw.b));
 vec3 blue=raw*vec3(.153,.55,.947);
 vec3 cloud=raw*vec3(1.13,1.134,1.112);
 vec3 outc=mix(blue,cloud,pow(white,.787));
 vec3 extra=max(vec3(0.),outc-.58);
 outc=(min(outc,vec3(.58))+extra/(1.+extra*.85))*.962;
 outc=mix(horizonLight(v),outc,smoothstep(-.006,.126,v.y));
 float alignment=SAT(dot(v,normalize(sunAir)));
 float disc=blur>0.?0.:1.63*pow(alignment,960.)+6.*smoothstep(.99991,.99997,alignment);
 outc+=vec3(1.2,1.16,1.)*(.196*pow(alignment,58.)+disc);
 return outc;
}
`,wb=ge.split("vec3 tangentNormal")[0]+`
uniform sampler2D uTrail;
uniform vec4 uWake,uCalf;
centroid varying vec3 vPos;
void main(){
 vec2 p=position.xy;
 float radius=max(abs(p.x),abs(p.y));
 // Hold the tessellation still relative to the wake while the camera
 // orbits. A detached photo camera can leave the high-density patch.
 float anchor=step(.5,dot(uCalf.zw,uCalf.zw))*(1.-smoothstep(15.,31.,distance(uEye.xz,uCalf.xy)));
 float extent=9.65+min(25.,max(0.,abs(uEye.y)-5.))*.76*(1.-anchor);
 vec2 offset=p*extent/(1.011-radius);
 float d=length(offset);
 vec2 w=mix(uEye.xz,uCalf.xy,anchor)+offset;
 float h=.24*sin(dot(w,vec2(.29,-.51))+1.95*uT)*(1.-smoothstep(45.,91.,d));
 h+=.135*sin(dot(w,vec2(-.75,-.36))+2.56*uT)*(1.-smoothstep(40.,70.,d));
 h+=.075*sin(dot(w,vec2(1.28,-1.14))+3.34*uT)*(1.-smoothstep(27.,51.,d));
 h+=.038*sin(dot(w,vec2(-2.17,.58))+4.41*uT)*(1.-smoothstep(21.,42.,d));
 h+=.015*sin(dot(w,vec2(3.48,1.9))+5.6*uT)*(1.-smoothstep(12.,24.,d));
 if(uWake.w>0.){
   vec2 uv=.5+(w-uWake.xy)*uWake.z;
   float pitch=(uQuality<.5?.01515:.00641)*extent*1.011/s2(1.011-radius);
   float mip=log2(max(1.,.39*pitch*float(textureSize(uTrail,0).x)*uWake.z));
   h+=uWake.w*(textureLod(uTrail,uv,mip).b-128./255.)/4.35;
 }
 vPos=vec3(w.x,h-min(1.25,.0000017*d*d),w.y);
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}
`,Tb=ge+zd+Fd+`
uniform vec4 uWake,uCalf,uRipples[6],uVisitors[3],uJets[6];
uniform float uFoaming,uNear,uFar;
uniform sampler2D uSubsea,uSubseaZ,uStrand;
uniform vec2 uScreen;
uniform mat4 uInvProj;
uniform sampler2D uTrail;
centroid varying vec3 vPos;
float bottomDepth(vec2 uv){
 float raw=textureLod(uSubseaZ,uv,0.).r;
 return uNear*uFar/(uFar-raw*(uFar-uNear));
}
vec3 through(vec3 deep,vec3 E,vec3 N,float d){
 if(d>35.)return deep;
 vec2 uv=gl_FragCoord.xy/uScreen;
 float z=1./gl_FragCoord.w;
 // A continuous displacement field at the interface avoids splitting a
 // silhouette where its depth changes sharply against the seabed.
 vec3 ray=refract(-E,N,.7502);
 vec3 bent=mat3(viewMatrix)*(-E*d+ray*min(d*.028,.315));
 vec2 st=.5-.5*bent.xy/bent.z/vec2(uInvProj[0][0],uInvProj[1][1]);
 vec2 offset=st-uv;
 vec2 border=min(uv,1.-uv);
 st=uv+clamp(offset,vec2(-.015),vec2(.015))*smoothstep(.0,.071,min(border.x,border.y));
 float delta=(bottomDepth(st)-z)*d/z;
 if(delta<-.045)return deep;
 float travel=max(.0,delta);
 vec3 scene=textureLod(uSubsea,st,0.).rgb;
 if(dot(uCalf.zw,uCalf.zw)>.5&&travel<12.&&travel>.36){
   // Reproject the submerged receiver towards the light. The calf's
   // penumbra broadens with depth and follows its body, independently of view.
   vec3 receiver=uEye-E*d+mix(-E,ray,.32)*travel;
   vec2 q=receiver.xz-uCalf.xy-receiver.y*uSun.xz/uSun.y;
   float along=dot(q,uCalf.zw);
   float across=abs(q.x*uCalf.w-q.y*uCalf.z);
   float soft=.061*travel;
   float body=length(vec2(along-.29,across)/vec2(2.27+soft,.76+soft));
   float pec=length(vec2(along-.6+.42*across,across)/vec2(.47+soft,1.71+soft));
   float tail=length(vec2(along+1.91+.32*across,across)/vec2(.34+soft,.86+soft));
   float shade=1.-smoothstep(.43,1.34+soft,min(body,min(pec,tail)));
   float cover=shade*smoothstep(.52,1.57,travel)*(1.-smoothstep(3.,11.5,travel));
   scene*=1.-vec3(.69,.6,.49)*cover;
 }
 vec3 trans=exp(-vec3(.188,.102,.091)*travel);
 trans*=.79*(1.-smoothstep(12.,21.,travel))*(1.-smoothstep(19.,35.,d));
 trans*=smoothstep(.015,.33,d)*smoothstep(.017,.31,E.y);
 return mix(deep,scene*vec3(.821,1.073,1.187),trans);
}
vec3 swell(vec2 p,vec2 dir,float rate,float a,float pixelWidth){
 float phase=dot(dir,p)+rate*uT;
 float k=length(dir);
 float f=a*(1.-smoothstep(.54,2.84,pixelWidth*k));
 return f*vec3(dir*cos(phase),k*sin(phase));
}
vec2 chop(vec2 p,float t,float footprint){
 // Short ripples ride the longer swell. Band-limit each octave before it
 // reaches the pixel footprint, particularly on glancing water.
 float m=log2(max(.0001,footprint)*512.);
 vec2 a=textureLod(uWave,p*.025+vec2(.013,-.009)*t,clamp(m-5.32,.82,7.)).xy-.5;
 vec2 b=textureLod(uWave,vec2(p.x-p.y,p.x+p.y)*.065-vec2(.011,.024)*t,clamp(m-3.27,1.08,7.)).xy-.5;
 vec2 c=textureLod(uWave,p*.221+vec2(.041,-.019)*t,clamp(m-1.97,1.32,7.)).xy-.5;
 vec2 r=textureLod(uWave,p*.79+vec2(.082,.047)*t,clamp(m-.32,1.57,7.)).xy-.5;
 return a*.287+vec2(b.x+b.y,b.y-b.x)*.101+c*.079+r*.037;
}
void main(){
 vec3 E=uEye-vPos;float d=max(.0001,length(E));E/=d;
 vec2 p=vPos.xz;
 float foot=d*(2.*uInvProj[1][1]/uScreen.y)*clamp(.53*d/max(.72,abs(uEye.y)),1.,17.);
 // At a wave silhouette one pixel spans more water than on the flat
 // plane. A bounded derivative prevents a single glancing face from ringing.
 float projected=max(length(dFdx(p)),length(dFdy(p)));
 float pixelWidth=max(max(foot,d*.0022),min(.65*projected,3.4*foot));
 vec3 base=swell(p,vec2(.29,-.51),1.95,.24,pixelWidth)
    +swell(p,vec2(-.75,-.36),2.56,.135,pixelWidth)
    +swell(p,vec2(1.28,-1.14),3.34,.075,pixelWidth)
    +swell(p,vec2(-2.17,.58),4.41,.038,pixelWidth)
    +swell(p,vec2(3.48,1.9),5.6,.015,pixelWidth)
    +swell(p,vec2(-4.84,-4.31),7.7,.006,pixelWidth);
 float waves=base.z;
 vec2 detail=chop(p,uT,pixelWidth);
 vec2 slope=base.xy+detail*mix(.68,1.,uAir);
 float wash=0.;
 if(uFoaming>.5&&d<50.){
    float level=log2(max(1.,foot*239.));
    float air=textureLod(uWave,p*.334+vec2(.043,.018)*uT,level).b;
    float bubbles=textureLod(uWave,p*1.16-uT*.024,level+.8).b;
    for(int i=0;i<6;i++){
       vec4 contact=uRipples[i];
       float t=contact.z;
       if(t<0.)continue;
       vec4 jet=uJets[i];
       vec2 axis=normalize(jet.xy);
       vec2 q=p-contact.xy-jet.xy*(.085*min(t,.74)-.029);
       q-=axis*dot(q,axis)*.22;
       float radius=max(.001,length(q));
       float spread=radius+.24*(air-.5)+.071*(bubbles-.5);
       float rim=spread-.155-1.64*t;
       float life=smoothstep(.0,.113,t)*(1.-smoothstep(.38,3.09,t));
       float core=exp(-spread*spread/(.106+.59*t));
       float ring=exp(-abs(rim)*mix(8.1,3.43,smoothstep(.09,1.81,t)));
       float secondary=exp(-abs(rim+.427)*4.8);
       vec2 dir=q/radius;
       slope+=dir*(.178*ring*sin(rim*15.)+.073*secondary*cos(rim*12.))*life;
       float froth=smoothstep(.22,.67,.51*air+.44*bubbles+.21*detail.r);
       wash+=life*(.87*core+.61*ring+.23*secondary)*(.29+froth*.84);
    }
 }
 float wakeFoam=0.;
 if(uWake.w>0.){
    vec2 atlas=.5+(p-uWake.xy)*uWake.z;
    float lod=log2(max(1.,float(textureSize(uTrail,0).x)*uWake.z*foot));
    vec4 trail=textureLod(uTrail,atlas,lod);
    slope+=(trail.rg-128./255.)*(uWake.w/.88);
    wakeFoam=(1.-trail.a)*uWake.w;
 }
 vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
 vec3 C;
 if(uAir>.5){
    float nv=SAT(dot(N,E));
    vec3 reflectDir=reflect(-E,N);
    float valid=smoothstep(-.22,.054,reflectDir.y);
    vec3 skyDir=normalize(vec3(reflectDir.x,max(.005,reflectDir.y),reflectDir.z));
    float rough=clamp(3.28+log2(1.+pixelWidth*16.)*.68,3.28,6.1);
    vec3 env=skyColor(skyDir,rough);
    // Smith masking keeps the back faces of rolling waves out of the sky.
    float F=.0215+.9785*pow(1.-nv,4.94);
    F*=mix(.68,.97,valid);
    float sun=SAT(dot(reflectDir,normalize(sunAir)));
    float ridge=smoothstep(.06,.48,waves+.21*detail.y);
    float back=pow(SAT(dot(E.xz,-normalize(sunAir.xz))),4.);
    float thin=SAT(.21+vPos.y*.59+ridge*.34+back*.18);
    vec3 depth=mix(vec3(.0011,.044,.115),vec3(.005,.238,.308),thin);
    depth+=vec3(.001,.073,.085)*SAT(dot(N,sunAir));
    float shore=shoreRadius(p);
    float edge=1.-smoothstep(1.,1.84,shore);
    depth=mix(depth,vec3(.008,.5,.49)+vec3(.145,.168,.076)*(edge*.51+SAT(dot(N,sunAir))*.43),edge);
    env=mix(depth*vec3(.57,.83,.94),env,valid);
    depth=through(depth,E,N,d);
    if(uCoast>.001){
       vec4 proj=uRefMatrix*vec4(p.x,.0,p.y,1.);
       vec2 uv=proj.xy/proj.w*.5+.5;
       uv+=vec2(-slope.x,slope.y)*vec2(.027,.123);
       vec4 reflection=textureLod(uReflection,uv,clamp(1.04+log2(1.+foot*27.)*.66,1.,4.6));
       float limit=smoothstep(.0,.029,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
       env=mix(env,reflection.rgb,reflection.a*limit*step(0.,proj.w)*.955*uCoast);
    }
    C=mix(depth,env,F);
    float broad=1.+min(7.,foot*27.);
    float glitter=13.8*pow(sun,815./broad)/broad+.95*pow(sun,96.)+.154*pow(sun,14.);
    C+=vec3(1.,.985,.875)*glitter*(.205+F);
    float coverMip=log2(max(1.,pixelWidth*512.));
    float foam=textureLod(uWave,p*.21+uT*.022,max(1.05,coverMip-2.1)).b;
    float lace=textureLod(uWave,p*.718-uT*.032,max(1.3,coverMip-.31)).b;
    float crest=smoothstep(.482,.659,waves+detail.y*.15+foam*.137);
    C=mix(C,vec3(.72,.913,.988),crest*smoothstep(.42,.83,foam+.26*lace)*.59);
    if(shore<1.43){
       vec2 dim=vec2(textureSize(uStrand,0));
       vec2 sandUV=.5+(p-vec2(148.,11.))/vec2(100.,132.)*(1.-1./dim);
       float bed=(textureLod(uStrand,sandUV,0.).r-.5)*8.;
       float gap=vPos.y-bed;
       float swash=1.-smoothstep(.03,.48,gap+.23*(foam-.51));
       float backwash=.269+.184*sin(uT*1.52+dot(p,vec2(.19,.17)))+.18*(foam-.5);
       float breaker=1.-smoothstep(.006,.128,abs(gap-backwash));
       float bubbles=smoothstep(.25,.82,foam*.61+.44*lace+.45*crest);
       float surf=SAT(swash*(.32+.62*bubbles)+.56*breaker*bubbles);
       surf*=1.-smoothstep(1.31,1.42,shore);
       C=mix(C,vec3(.89,1.054,1.047),surf);
    }
    if(uFoaming>.5&&d<54.){
       // The sun projects a soft footprint past each leaping animal.
       float occlusion=0.;
       for(int k=0;k<3;k++){
          vec4 dolphin=uVisitors[k];
          vec2 offset=p-dolphin.xz+sunAir.xz*max(0.,dolphin.y-vPos.y)/sunAir.y;
          offset+=detail*.52;
          occlusion+=smoothstep(-.68,.41,dolphin.y)*exp(-dot(offset,offset)*11./(dolphin.w*dolphin.w));
       }
       C*=1.-SAT(occlusion)*.59;
       C=mix(C,vec3(.19,.642,.71),.55*SAT(wash*1.7));
       C=mix(C,vec3(.92,1.16,1.19),SAT(wash)*.94);
    }
    if(wakeFoam>.001){
       // Resolve a thin network of foam filaments on top of the physical
       // displacement. All break-up coordinates drift in metres, never UVs.
       vec2 q=p+detail*.196+vec2(-.047,.022)*uT;
       vec3 cells=textureLod(uWave,q*.91,max(.2,coverMip-.18)).rgb;
       vec3 mist=textureLod(uWave,q*2.37+vec2(.053,.011)*uT,coverMip+1.22).rgb;
       float vein=.42*cells.b+.31*cells.r+.27*mist.g;
       float veil=.16*foam+.18*lace+.44*mist.b+.22*cells.g;
       float hole=smoothstep(.019,.107,abs(vein-.5));
       float net=mix(.64,1.-hole,1.-smoothstep(.007,.031,foot));
       float body=smoothstep(.052,.78,wakeFoam+.24*(veil-.5));
       float froth=smoothstep(.18,.71,veil-.09+.22*net);
       float head=smoothstep(.24,.71,wakeFoam+.37*vein-.183);
       float bubbles=.65*body+.28*froth+.32*net;
       float foamCover=clamp(wakeFoam*(.295+.884*bubbles)+.14*head,0.,.94);
       vec3 foamTint=mix(vec3(.134,.519,.648),vec3(.936,1.135,1.154),SAT(.42*body+.32*net+.49*froth));
       C=mix(C,foamTint,foamCover);
    }
    // Distant wave facets fall below a pixel near the horizon. Converge
    // to the same atmospheric colour as the sky, including its sunward tint.
    vec3 horizon=horizonLight(-E);
    float uniformity=smoothstep(.69,3.23,foot)*smoothstep(31.,106.,d);
    // Even when waves are subpixel the sea retains a blue ground beneath
    // distant land. Keep a band-limited reflection through the last swells.
    vec3 farWater=mix(vec3(.041,.218,.366),horizon,.29+.12*back);
    if(uCoast>.001&&uniformity>0.){
       vec4 ref=uRefMatrix*vec4(p.x,0.,p.y,1.);
       vec2 st=ref.xy/ref.w*.5+.5;
       vec4 coast=textureLod(uReflection,st,2.7);
       float validRef=smoothstep(0.,.024,min(min(st.x,st.y),min(1.-st.x,1.-st.y)));
       farWater=mix(farWater,coast.rgb,coast.a*validRef*step(0.,ref.w)*uCoast*.62);
    }
    C=mix(C,farWater,uniformity*.913);
    float haze=1.-exp(-d*.00334)*(1.-smoothstep(147.,547.,d));
    C=mix(C,horizon,haze);
 }else{
    vec3 R=-E;
    float nv=SAT(dot(N,R));
    vec3 refr=refract(R,-N,1.3333);
    float b=smoothstep(.615,.726,nv);
    vec3 T=normalize(refr+vec3(0.,.0001,0.));
    vec3 above=skyColor(T,2.);
    vec3 deep=deepWater(R);
    float brightness=max(0.,dot(R,uSun));
    float g=pow(brightness,24.);
    vec3 sunlight=vec3(.19,.86,.92)*(1.2+.18*nv)+above*vec3(.15,.32,.4);
    sunlight+=vec3(.75,1.14,1.05)*pow(SAT(dot(T,normalize(sunAir))),12.);
    sunlight=mix(sunlight,above,(1.-smoothstep(0.,4.4,d))*.78);
    vec3 reflectWater=vec3(.004,.145,.237)*(.49+.61*SAT(dot(reflect(R,N),uSun)));
    vec3 surface=mix(reflectWater,sunlight,b);
    surface+=g*(.25+.73*pow(nv,12.))*vec3(.77,1.1,1.04);
    vec3 tr=exp(-d*vec3(.096,.073,.065));
    C=mix(deep,surface,tr);
    C+=vec3(.3,.43,.46)*pow(brightness,32.)*exp(-d*.055);
 }
 if(any(greaterThanEqual(floatBitsToUint(abs(C)),uvec3(0x7f800000u))))C=uAir>.5?vec3(.32,.54,.76):vec3(.016,.21,.39);
 gl_FragColor=vec4(clamp(C,0.,32.),1.);
}
`;function Od(s,t,e=312){let i=new he(new ke(2,2),Bt(t,wn.replace("0.,1.);","1.,1.);"),ge+Bo+zd+`
    void main(){
      vec3 rd=normalize(worldRay(vUv));
      gl_FragColor=vec4(uAir>.5?skyColor(rd,0.):deepWater(rd),1.);
    }`,{depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=2,s.add(i);let n=new he(new ke(2,2,e,e),Bt(t,wb,Tb,{side:Qt}));return n.renderOrder=1,n.frustumCulled=!1,s.add(n),n}function kd(s,t){let e=new xe(t,t,{depthBuffer:!1,wrapS:nn,wrapT:nn,generateMipmaps:!0,minFilter:pi});s.uCaustic.value=e.texture;let i=Bt(s,`
 uniform sampler2D uWave;
 uniform float uT;
 varying vec2 source;
 void main(){
   vec2 p=position.xy*.66+.5;
   vec2 a=textureLod(uWave,p+vec2(.027,.014)*uT,3.9).xy-.5;
   vec2 b=textureLod(uWave,p.yx+vec2(.008,-.025)*uT,4.35).xy-.5;
   source=p;
   vec2 focal=p+(a+b.yx)*.096;
   gl_Position=vec4(focal*2.-1.,0.,1.);
 }`,`
 varying vec2 source;
 void main(){
   vec2 a=dFdx(source),b=dFdy(source);
   float focus=abs(a.x*b.y-b.x*a.y)*${t}.0*${t}.0;
   gl_FragColor=vec4(vec3(.185*min(4.,focus)),1.);
 }`,{blending:Ii,depthTest:!1,depthWrite:!1,side:Qt,transparent:!0,forceSinglePass:!0}),n=new he(new ke(2,2,180,180),i);return n.frustumCulled=!1,{target:e,grid:n}}var Bd=ge+Bo+`
uniform sampler2D tDepth,tScene,tLight,tBloom,tSmall,tTiny;
uniform float uFocus,uAperture,uPhotoFX;
float viewDepth(vec2 q){return linearZ(textureLod(tDepth,q,0.).r);}
vec3 positionAt(vec2 q){return viewRay(q)*viewDepth(q);}
`,Ab=Bd+`
float shadowAt(vec3 p){
 vec3 v=(uShadowMat*vec4(p,1.)).xyz*.5+.5;
 if(max(abs(v.x-.5),abs(v.y-.5))>.491||v.z>1.||v.z<0.)return 1.;
 return mix(1.,step(v.z-.0009,textureLod(uShadow,v.xy,0.).r),uShadowMix);
}
vec3 beams(vec3 viewDir,float dist){
 if(uAir>.5)return vec3(0.);
 vec3 rd=normalize(viewDir);
 float L=min(61.,dist*length(viewDir));
 float dotS=SAT(dot(rd,uSun));
 float inc=L/float(STEPS);
 // Trapezoid centres, with a small, fixed interleave. Prefilter each shaft
 // over the actual integration length to keep long rays out of the noise floor.
 float offset=.5+.17*(fract(dot(floor(gl_FragCoord.xy),vec2(.25,.5)))-.375);
 float footprint=log2(max(1.,inc*length(waterUV(rd))*1.65));
 vec3 stepD=rd*inc;
 vec3 at=uEye+stepD*offset;
 float sum=0.;
 for(int i=0;i<STEPS;++i){
   vec2 crossP=waterUV(at);
   float spread=max(.0,-at.y)*.017+footprint;
   float w=texture2DLodEXT(uWave,crossP*.019+vec2(.004,-.002)*uT,1.84+spread).b;
   float w2=texture2DLodEXT(uWave,crossP.yx*.042-vec2(.008,.002)*uT,2.34+spread).b;
   float lit=pow(max(.0,w*.86+w2*.59-.677),2.)*4.2;
   float ripple=texture2DLodEXT(uCaustic,crossP*.069,2.8+spread).r;
   float l=max(0.,lit+.13*ripple-.026);
   float d=(float(i)+offset)*inc;
   sum+=l*shadowAt(at)*exp(min(0.,(at.y+8.)*.042)-d*.056);
   at+=stepD;
 }
 vec3 tint=mix(vec3(.16,.68,.78),vec3(.21,.5,.88),uTrench*.82);
 tint=mix(tint,vec3(.56,.99,.77),uKelps*.46);
 vec2 rays=rd.xy+rd.z*vec2(.156,.84);
 float B=atan(rays.x,rays.y);
 float plume=textureLod(uWave,vec2(B/PI-.002*uT+.01*uEye.x,.35+uT*.002+rd.y*.035),2.3).b;
 float aperture=smoothstep(.28,.91,plume)*smoothstep(.05,.6,rd.y)*(1.-pow(dotS,42.));
 return tint*sum*inc*(1.+2.66*aperture)*(.018+.141*pow(dotS,4.)+.043*max(0.,rd.y));
}
float ao(vec2 uv,float dz){
 if(dz>47.||uAir>.5||uQuality<.5)return 1.;
 vec3 p=viewRay(uv)*dz;
 vec2 st=uPixel*1.5;
 vec3 a1=positionAt(uv+vec2(st.x,0.))-p;
 vec3 a2=p-positionAt(uv-vec2(st.x,0.));
 vec3 b1=positionAt(uv+vec2(0.,st.y))-p;
 vec3 b2=p-positionAt(uv-vec2(0.,st.y));
 vec3 n=normalize(cross(abs(a1.z)<abs(a2.z)?a1:a2,abs(b1.z)<abs(b2.z)?b1:b2));
 float angle=fract(dot(floor(gl_FragCoord.xy),vec2(.25,.5)))*TAU;
 vec2 dir=vec2(sin(angle),cos(angle));
 float total=0.;
 float radius=min(.16,.58/max(dz,.2));
 for(int i=0;i<16;i++){
   float t=(float(i)+.42)/16.;
   vec2 dv=(dir*vec2(uScreen.y/uScreen.x,1.))*(.022+t*t)*radius;
   vec3 r=positionAt(uv+dv)-p;
   float len=max(.0001,length(r));
   total+=max(0.,dot(n,r)/len-.105)*(1.-smoothstep(.18,1.12,len));
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 return 1.-min(.61,total*.15)*(1.-smoothstep(18.,47.,dz));
}
void main(){
 float z=viewDepth(vUv);
 vec3 v=beams(worldRay(vUv),z);
 gl_FragColor=vec4(v,ao(vUv,z));
}
`,Eb=`
uniform sampler2D tInput;
uniform vec2 uPixel;
uniform float uThreshold;
varying vec2 vUv;
void main(){
 vec3 outc=vec3(0.);float total=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
   vec3 rgb=texture2D(tInput,vUv+uPixel*vec2(float(i),float(j))*1.55).rgb;
   if(any(greaterThanEqual(floatBitsToUint(abs(rgb)),uvec3(0x7f800000u))))rgb=vec3(0.);
   float l=max(rgb.r,max(rgb.g,rgb.b)),weight=1./(1.+.59*float(i*i+j*j));
   if(uThreshold>.0){weight/=1.+.28*l;rgb*=smoothstep(uThreshold*.5,uThreshold*1.6,l);}
   total+=weight;outc+=rgb*weight;
 }
 gl_FragColor=vec4(outc/max(.001,total),1.);
}
`,Rb=Bd+`
vec3 aa(vec2 uv){
 vec3 c=texture2D(tScene,uv).rgb;
 if(uQuality<.1)return c;
 vec3 C=vec3(.30,.56,.14);
 vec2 t=uPixel;
 float l1=dot(C,texture2D(tScene,uv+t*vec2(-1.,-1.)).rgb);
 float l2=dot(C,texture2D(tScene,uv+t*vec2(1.,-1.)).rgb);
 float l3=dot(C,texture2D(tScene,uv+t*vec2(-1.,1.)).rgb);
 float l4=dot(C,texture2D(tScene,uv+t*vec2(1.,1.)).rgb);
 float l=dot(c,C);
 float lo=min(l,min(min(l1,l2),min(l3,l4)));
 float hi=max(l,max(max(l1,l2),max(l3,l4)));
 if(hi-lo<max(.008,.15*hi))return c;
 vec2 d=vec2(l3+l4-l1-l2,l1+l3-l2-l4);
 float r=max(.003,(l1+l2+l3+l4)*.03125);
 d=clamp(d/(min(abs(d.x),abs(d.y))+r),vec2(-5.),vec2(5.))*t;
 vec3 a=.5*(texture2D(tScene,uv+d/6.).rgb+texture2D(tScene,uv-d/6.).rgb);
 vec3 b=.5*a+.25*(texture2D(tScene,uv+d*.5).rgb+texture2D(tScene,uv-d*.5).rgb);
 float lum=dot(b,C);
 return mix(c,(lum<lo||lum>hi)?a:b,.74);
}
vec3 drop(vec2 p,float t,float scale){
 p*=scale;
 vec2 cell=floor(p);
 vec2 delta=fract(p)-.5;
 float n=hash(cell);
 float age=t-max(0.,n-.72)*.76;
 delta-=vec2(hash(cell+1.6)-.5,hash(cell+3.7)-.5)*.61;
 delta.y+=age*age*(.28+.68*n);
 float r=.024+.086*pow(n,3.);
 delta.y*=.78;
 float dist=length(delta)/r;
 float m=1.-smoothstep(.75,1.,dist);
 m*=smoothstep(.16,.76,n)*(1.-smoothstep(.7,2.1,age));
 return vec3(delta*m/r,m*pow(SAT(1.-length(delta/r-vec2(-.28,.54))*2.),3.));
}
vec3 film(vec3 c){
 c=max(c,vec3(.0));
 vec3 low=c*1.08;
 vec3 hi=1.-.45*exp(-(c-.509)*2.4);
 return sqrt(mix(low,hi,smoothstep(vec3(.48),vec3(.56),c)));
}
void main(){
 vec2 uv=vUv;
 vec2 center=vUv-.5;
 float vignette=dot(center,center);
 vec2 asp=vec2(uScreen.x/uScreen.y,1.);
 float glint=0.;
 if(uBreach>0.&&uAir>.5){
    float t=2.5-uBreach;
    vec2 p=uv*asp;
    vec3 a=drop(p,t,7.9)+drop(p+183.,t*.93,15.4)+drop(p+753.,t*1.13,22.);
    uv-=a.xy*.012/asp;
    glint=a.z*1.6;
    vec2 slope=texture2D(uWave,vec2(p.x,p.y+t*.65)*.16).rg-.5;
    uv+=slope*.146*exp(-t*5.7);
 }
 if(uAir<.5){
   if(uPulse.w>0.){
     float k=abs(length(center*asp)-uPulse.w*.058);
     uv+=center*.014*exp(-k*40.);
   }
 }
 uv=clamp(uv,vec2(.0001),vec2(.9999));
 vec3 color=aa(uv);
 if(uAperture>.01){
   float z=viewDepth(uv);
   float blurRadius=min(1.,abs(1.-uFocus/max(.2,z))*.86)*uAperture;
   vec2 dir=vec2(0.,1.);
   for(int i=0;i<24;i++){
      float r=sqrt((float(i)+1.)/24.);
      color+=textureLod(tScene,uv+r*dir/asp*blurRadius*.014,0.).rgb;
      dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
   }
   color/=25.;
 }
 vec4 vol=texture2D(tLight,uv)*.34;
 vec2 offset=uPixel*vec2(1.55,1.55);
 vol+=.165*(texture2D(tLight,uv+offset)+texture2D(tLight,uv-offset)+texture2D(tLight,uv+vec2(offset.x,-offset.y))+texture2D(tLight,uv+vec2(-offset.x,offset.y)));
 color=color*vol.a+vol.rgb;
 vec3 bloom=texture2D(tBloom,uv).rgb*.20+texture2D(tSmall,uv).rgb*.29+texture2D(tTiny,uv).rgb*.51;
 color+=bloom*mix(.175,.082,uAir)+glint;
 color*=uExposure*(1.-.66*vignette);
 color+=max(0.,.295-abs(2.35-uBreach))*.64;
 color=film(color);
 float lum=dot(color,vec3(.23,.64,.13));
 color=mix(vec3(lum),color,1.085);
 color=color*1.045-.015;
 if(uPhotoFX>.5&&uPhotoFX<1.5)color=color*vec3(1.09,1.,.89)+vec3(.025,.005,0.);
 if(uPhotoFX>1.5&&uPhotoFX<2.5)color=mix(vec3(lum),color*vec3(1.,1.1,1.15),1.24);
 if(uPhotoFX>2.5)color=vec3(lum*1.12-.04);
 gl_FragColor=vec4(color,1.);
}
`,tc=class{constructor(t,e){this.g=t,this.hdr=e;let i=e?ni:ii,n=(o=!1)=>new xe(4,4,{type:i,depthBuffer:o});this.scene=n(!0),this.scene.depthTexture=new fi(4,4,$e),this.blooms=[n(),n(),n()],this.light=n(),this.cam=new yn,this.quad=new he(new ke(2,2)),this.quad.frustumCulled=!1;let r={...t,tScene:nt(this.scene.texture),tDepth:nt(this.scene.depthTexture),tLight:nt(this.light.texture),tBloom:nt(this.blooms[0].texture),tSmall:nt(this.blooms[1].texture),tTiny:nt(this.blooms[2].texture),uFocus:nt(6),uAperture:nt(0),uPhotoFX:nt(0)},a={depthTest:!1,depthWrite:!1};this.vols=[12,22,36].map(o=>Bt(r,wn,Ab,{...a,defines:{STEPS:o}})),this.blur=Bt({tInput:nt(null),uPixel:nt(new Xt),uThreshold:nt(0)},wn,Eb,a),this.finish=Bt(r,wn,Rb,a),this.params=r}set(t,e,i,n){let r=this.scene,a=n?4:0;a!==r.samples&&(r.dispose(),r.samples=a),r.setSize(t,e);let o=i===0?3:2;this.light.setSize(Math.ceil(t/o),Math.ceil(e/o)),this.blooms.forEach((c,l)=>c.setSize(Math.max(1,t>>l+2),Math.max(1,e>>l+2))),this.g.uScreen.value.set(t,e),this.g.uPixel.value.set(1/t,1/e),this.vol=this.vols[i]}draw(t){let e=(r,a)=>{t.setRenderTarget(r),this.quad.material=a,t.render(this.quad,this.cam)};e(this.light,this.vol);let i=this.blur.uniforms,n=this.scene;for(let r of this.blooms)i.tInput.value=n.texture,i.uPixel.value.set(1/n.width,1/n.height),i.uThreshold.value=n===this.scene?.77:0,e(r,this.blur),n=r;e(this.output||null,this.finish)}};var ec=class{constructor(t,e){this.canvas=t,this.renderer=new ks({canvas:t,alpha:!1,powerPreference:"high-performance",stencil:!1,antialias:!1,depth:!0,preserveDrawingBuffer:!1});let i=this.renderer;i.setClearColor(new Yt(0,0,0),1),i.info.autoReset=!1;let n=i.getContext();this.maxTextureSize=Math.min(i.capabilities.maxTextureSize,n.getParameter(n.MAX_RENDERBUFFER_SIZE)),this.hdr=!!i.extensions.get("EXT_color_buffer_float");let r=n.getExtension("WEBGL_debug_renderer_info"),a=r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):"";this.strong=/radeon rx|nvidia|geforce/i.test(a),this.software=/swiftshader|llvmpipe|software|microsoft basic|warp/i.test(a),this.assets=e,this.scene=new es,this.cam=new Ve(65,1,.054,1400),this.cam.rotation.order="YXZ",this.frustum=new Ji,this.bounds=new bi,this.projection=new jt;let o=this.g=md(e);o.uNear.value=this.cam.near,o.uFar.value=this.cam.far,this.water=Od(this.scene,o),this.post=new tc(o,this.hdr),this.caustic=kd(o,512);let c=this.subsea=new xe(4,4,{type:this.hdr?ni:ii});c.depthTexture=new fi(4,4,$e),this.highSea=this.water.geometry,this.highGrid=this.caustic.grid.geometry,this.lowSea=new ke(2,2,132,132),this.lowGrid=new ke(2,2,84,84),this.shadowScene(),this.parts=[],this.quality=this.strong?2:1,this.aa=this.strong,this.scale=1,this.time=0,this.frame=0,this.lastAir=!1,this.breachAt=-30,this.setSize(innerWidth,innerHeight)}shadowScene(){(this.sunCam=new Vn(-34,34,34,-34,.5,192)).layers.set(1),this.sunDepth=new xe(2048,2048),this.sunDepth.depthTexture=new fi(2048,2048,$e),this.g.uShadow.value=this.sunDepth.depthTexture,this.shadowMaterial=new Ds({side:Qt}),this.shadowMaterial.colorWrite=!1,this.lastShadow=K(0,80,0)}shadows(){let t=this.sunCam,e=this.cam.position,i=this.g,n=this.renderer,r=this.quality===0?1024:this.quality===1?2048:3072;if(this.sunDepth.width!==r&&(this.sunDepth.setSize(r,r),i.uShadowStep.value=1/r,this.lastShadow.y=90),e.distanceToSquared(this.lastShadow)<5.6)return;this.lastShadow.copy(e);let a=e.clone().round();t.position.copy(a).addScaledVector(i.uSun.value,91),t.lookAt(a),t.updateMatrixWorld();let o=68/r,c=K().applyMatrix4(t.matrixWorldInverse);t.translateX(c.x-Math.round(c.x/o)*o),t.translateY(c.y-Math.round(c.y/o)*o),t.updateMatrixWorld(),i.uShadowMat.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setRenderTarget(this.sunDepth),this.scene.overrideMaterial=this.shadowMaterial,n.render(this.scene,t),this.scene.overrideMaterial=null}setSize(t,e,i=null){let n=t/Math.max(1,e),r=[114e4,234e4,this.strong?8294400:44e5][this.quality],a=Math.min(devicePixelRatio,2,Math.sqrt(r/Math.max(1,t*e)))*this.scale,o=Math.min(i??a,this.maxTextureSize/Math.max(t,e,1));this.width=Math.max(2,Math.round(t*o)),this.height=Math.max(2,Math.round(e*o)),this.renderer.setSize(this.width,this.height,!1),this.cam.aspect=n,this.g.uQuality.value=this.quality,this.water.geometry=this.quality===0?this.lowSea:this.highSea,this.caustic.grid.geometry=this.quality===0?this.lowGrid:this.highGrid,this.post.set(this.width,this.height,this.quality,this.quality===2&&this.aa&&this.width*this.height<=(this.strong?8388608:47e5));let c=Math.min(1,[680,1080,2112][this.quality]/Math.max(this.width,this.height));this.subsea.setSize(Math.max(2,Math.round(this.width*c)),Math.max(2,Math.round(this.height*c))),this.g.uSubsea.value=this.g.uSubseaZ.value=null}setView([t,e,i,n,r,a=0,o=65]){let c=this.cam;c.position.set(t,e,i),c.rotation.set(r*si,-n*si,a*si,"YXZ"),c.fov=o+Math.max(0,1.3-c.aspect)*15,c.updateProjectionMatrix(),c.updateMatrixWorld(),this.g.uView.value.copy(c.matrixWorld),this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),this.g.uInvProj.value.copy(c.projectionMatrixInverse),this.g.uEye.value.copy(c.position)}inView(t,e){return this.bounds.center.copy(t),this.bounds.radius=e,this.frustum.intersectsSphere(this.bounds)}render(t,e=0,i=!1){let n=this.g,r=this.cam.position,a=this.renderer;this.time=t,this.frame++;let o=r.y>Gi(r.x,r.z,t);i?(this.breachAt=-30,this.lastShadow.y=99):o&&!this.lastAir&&(this.breachAt=t),this.lastAir=o,n.uT.value=t,n.uAir.value=Number(o),n.uBreach.value=Pt(2.5-t+this.breachAt,0,2.5),n.uKelps.value=_t(54,16,se(r.x+82,r.z+36)),n.uTrench.value=_t(-104,-165,r.z)*_t(-11,-26,r.y);for(let l of this.parts)l.update?.(t,e);a.info.reset(),this.shadows(),a.setRenderTarget(this.caustic.target),a.render(this.caustic.grid,this.cam);let c=this.cam;o?(c.layers.set(4),n.uAir.value=0,a.setRenderTarget(this.subsea),a.render(this.scene,c),n.uSubsea.value=this.subsea.texture,n.uSubseaZ.value=this.subsea.depthTexture,n.uAir.value=1):n.uSubsea.value=n.uSubseaZ.value=null,c.layers.set(0),o||c.layers.enable(4),a.setRenderTarget(this.post.scene),a.render(this.scene,this.cam),this.post.draw(a)}};var nh=Mi+`
uniform float uT;
#ifdef LEAVES
attribute vec3 aCrown;
varying vec3 vCrown,vAnchor;
#endif
varying vec3 vP,vN,vC;
varying vec2 vUv;
void main(){
 mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m*=instanceMatrix;
 #endif
 vP=(m*vec4(position,1.)).xyz;
 vN=normalInst(m,normal);vUv=uv;
 #ifdef LEAVES
 vC=color*instanceColor;
 vCrown=normalInst(m,aCrown);vAnchor=vP;
 float phase=uT*.93+vP.x*.71+vP.z*.62;
 float gust=.44+.31*cos(.48*uT+vP.x*.12+vP.z*.19);
 float flex=gust*uv.x*uv.x*.74;
 vP+=vec3(.086*sin(1.4*phase)+.129,.122*cos(phase),.08*sin(phase+.3))*flex;
 #elif defined(STONE)
 vC=instanceColor;
 #else
 vC=vec3(1.);
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,sh=ge+`
uniform sampler2D tRock,tSand,tNormal,tContact;
uniform float uMirror;
uniform vec2 uScreen;
#ifdef LEAVES
varying vec3 vCrown,vAnchor;
#endif
// A tent-filtered shadow at the rest position of each leaf. The wind can
// move the outer edge without flickering across the baked branch shadows.
float coastShadow(vec3 p,vec3 n){
 vec3 uv=(uShadowMat*vec4(p+n*.019,1.)).xyz*.5+.5;
 vec2 edge=abs(uv.xy-.5);
 if(max(edge.x,edge.y)>.49||uv.z<=0.||uv.z>1.)return 1.;
 vec2 cell=uv.xy/uShadowStep-.5;
 vec2 f=fract(cell);
 vec2 anchor=floor(cell)+.5;
 float z=uv.z-.00038-.00039*(1.-max(0.,dot(n,uSun)));
 float total=0.;
 for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){
   vec2 o=vec2(i,j);
   vec2 wt=2.-abs(o-f);
   total+=wt.x*wt.y*step(z,textureLod(uShadow,(anchor+o)*uShadowStep,0.).r);
 }
 return total*.0625;
}

varying vec3 vP,vN,vC;
varying vec2 vUv;
void main(){
 vec3 P=vP,N=normalize(vN),c;
 if(uMirror>.5&&P.y<.01)discard;
 vec3 Y=vec3(.0,1.,.0);
 vec3 V=normalize(uEye-P);
 float d=length(uEye-P);
 float shade;
 float spec=0.;
 float trans=0.;
 #ifdef LEAVES
   float s=smoothstep(.04,.2,vUv.x);
   float farLeaf=smoothstep(.009,.062,d/uScreen.y);
   vec3 crown=normalize(vCrown);
   if(dot(N,crown)<0.)N=-N;
   N=normalize(mix(N,crown,s*(.28+.65*farLeaf)));
   shade=coastShadow(vAnchor,crown);
   shade=mix(shade,.38+.36*shade,s*farLeaf*.71);
   vec3 veins=texture2D(uWave,vP.zx*.31+vP.y*.273,.92).rgb;
   c=lin(vC)*(1.+(.5-veins.b)*.315*(1.-farLeaf));
   if(s<.05){
      // Horizontal leaf scars and fibrous bark. Contrast falls away as
      // neighbouring ridges project to less than a pixel.
      vec2 barkUV=vec2(P.x-P.z*.974,P.y+.062*P.x);
      vec3 bark=texture2D(tRock,barkUV*vec2(1.87,.73),.53).rgb;
      float seam=smoothstep(.72,1.,vUv.y+.089*(veins.g-.5));
      float band=1.-smoothstep(.06,.61,fwidth(vUv.y));
      c*=mix(vec3(1.),.36+1.62*bark,1.-farLeaf*.54);
      c*=1.-.315*band*seam;
      c*=vec3(.89,.946,1.106);
      c*=.57+.43*smoothstep(.19,2.31,P.y);
   }else{
      float rib=1.-smoothstep(.008,.113,abs(vUv.y));
      c*=1.+(.194*rib+.35*(veins.b-.5))*(1.-farLeaf);
   }
   trans=s*.22*pow(SAT(dot(-V,uSun)),2.)*SAT(-dot(N,uSun));
   spec=.053*s*pow(SAT(dot(normalize(V+uSun),N)),14.)*(1.-.87*farLeaf);
 #else
   shade=coastShadow(P,N);
   vec2 uv=vec2(P.x-P.z*.53+P.y*.395,P.z+P.x*.18+P.y*.87);
   vec3 grain=texture2D(tRock,uv*.36).rgb;
   vec3 detail=texture2D(tNormal,uv*.52).rgb;
   float a=texture2D(uWave,P.xz*.038+P.y*.07).b;
   vec3 n0=N;
   N=normalize(N+vec3(detail.r-.5,detail.b-.77,detail.g-.5)*1.76);
   vec3 rock=lin(grain*(.45+.68*detail.b));
   vec3 sand=lin(texture2D(tSand,(P.xz+P.y*vec2(.51,-.7))*.42).rgb*vec3(1.43,1.33,1.204));
   #ifdef STONE
     float moss=smoothstep(.33,.91,.35*n0.y+.66*a)*smoothstep(1.1,2.9,P.y);
     c=mix(rock,vec3(.047,.16,.019)*(.39+.79*detail.b),moss)*vC;
     c*=mix(.46,1.,smoothstep(-.28,.94,P.y));
   #else
     float slope=smoothstep(.31,.72,n0.y);
     // Sand gives way to a darker limestone shelf below low tide. Vary the
     // boundary with exposed faces and pockets of sand between outcrops.
     float tide=smoothstep(.02,2.98,-P.y+1.12*(.5-a)+.74*(.5-detail.b));
     float pocket=texture2D(uWave,P.xz*.113+P.y*.082).b;
     vec3 gravel=mix(rock*.73,sand*.59,smoothstep(.36,.86,.65*pocket+.39*grain.g));
     sand=mix(sand,gravel,tide);
     slope=mix(slope,smoothstep(.12,.9,n0.y+.35*(pocket-.5)),tide);
     float herb=smoothstep(.88,2.68,P.y+a*1.48-.54);
     c=mix(rock,mix(sand,vec3(.035,.116,.013)*(.46+1.31*a)*(.27+.9*detail.b),herb),slope);
     c*=.69+.31*smoothstep(.05,.51,P.y+.23*a);
     float foot=texture2D(tContact,(P.xz-vec2(148.,11.))/92.+.5).r;
     c=mix(c,c*vec3(.68,.792,.52),smoothstep(.42,.79,1.-foot)*a);
     c*=mix(.28,1.,foot);
   #endif
 #endif
 float nl=SAT(dot(N,uSun));
 vec3 direct=vec3(1.34,1.22,1.01)*shade;
 vec3 ambient=mix(vec3(.16,.185,.162),vec3(.32,.47,.64),.5+.5*N.y);
 vec3 surface=c*(ambient+direct*(.12+nl+trans))+direct*spec;
 #ifdef LEAVES
 float treetop=smoothstep(1.2,7.5,P.y);
 surface+=c*vec3(.45,.41,.157)*(.54+.77*treetop);
 surface*=mix(vec3(1.),vec3(1.16,1.02,.938),treetop);
 surface+=lin(vC)*max(0.,dot(N,normalize(vec3(-.68,.51,.34))))*vec3(.52,.49,.27);
 if(s>.05)surface*=vec3(.943,.881,1.044)*(.74+.26*smoothstep(.73,4.6,P.y));
 #endif
 float sub=1.-smoothstep(-1.4,.12,P.y);
 surface=mix(surface,surface*vec3(.13,.63,.76),sub);
 vec3 atmosphere=mix(vec3(.31,.623,.892),vec3(.617,.813,.92),SAT(dot(-V,uSun)));
 vec3 col=mix(surface,atmosphere,1.-exp(-d*.00112));
 if(uAir<.5){
   col=fogged(mix(surface,lit(c,N,P,.924,.22,.04),sub),P);
 }
 gl_FragColor=vec4(col,1.);
}`;function Cb(s){let i=new Uint8Array(60685),n=new ke(100,132,228,264).rotateX(-ue/2).translate(eh.x,0,eh.z),r=n.attributes.position;for(let o=0;o<r.count;o++){let c=r.getX(o),l=r.getZ(o),h=Hi(c,l);r.setY(o,h),i[o]=Math.round(255*Pt(.5+h*.125,0,1))}let a=new zn(i,229,265,os);return a.magFilter=a.minFilter=Je,a.needsUpdate=!0,s.value=a,n.computeVertexNormals(),n}function Pb(s){let t=new xn(1,8);t.deleteAttribute("uv"),t.deleteAttribute("normal");let e=kr(t),i=e.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getY(n),o=i.getZ(n),l=.928*(1/Math.pow(r**4+a**4+o**4,.25))*(1+ln(r*2.94+s*7,a*3.38,o*2.96,4)*.19);a*=l,i.setXYZ(n,r*l-.05*a,a+.025*H(22*a+r*3),o*l+r*.08)}return e.computeVertexNormals(),e}function Gd(s,t,e,i,n=o=>1,r=6,a=[.4,.29,.21]){let o=e.clone().sub(t).normalize(),c=o.clone().cross(K(.38,-.23,.86)).normalize(),l=o.clone().cross(c),h=s.pos.length/3;for(let d=0;d<=1;d++)for(let f=0;f<r;f++){let p=Rt*f/r,v=(d?e:t).clone().addScaledVector(c,i*st(p)*n(d)).addScaledVector(l,i*H(p)*n(d));s.add(v.x,v.y,v.z,0,d,a),d&&s.quad(h+f,h+(f+1)%r,h+r+(f+1)%r,h+r+f)}}function Ib(s){let t=Zt(s),e=ai(),i=[],n=t(.6,1.89),r=c=>K(c*n+.56*H(ue*c),6.13*c-.13,.5*c*c+.23*H(c*4.77));for(let c=0;c<31;c++){let l=c/31,h=t(.941,1.062);Gd(e,r(l-.003),r(l+.033),.144-.049*l+.062*Math.exp(-l*13),d=>1.042-.098*d,11,[.392*h,.338*h,.267*h])}let a=r(1),o=23;for(let c=0;c<o;c++){let l=c*2.39999+t(-.32,.32),h=c/o,d=K(H(l),0,st(l)),f=K(-d.z,0,d.x),p=(1.47+1.43*h)*t(.81,1.18),v=1.8-2.24*h+t(-.48,.36),_=.021+t(.41,1.088),m=t(.34,.48)*p/2,u=S=>a.clone().addScaledVector(d,p*S).add(K(0,S*v+_*H(3.56*S),0)).addScaledVector(f,.26*H(S*3.3)),g=t(.86,1.115),y=c>18&&c%2===0?[.349,.274,.136]:[.201*g,.369*g,.081*g];for(let S=0;S<8;S++)Gd(e,u(S/8),u((S+1)/8),.04-.0037*S,M=>1-.1*M,4,[.283,.354,.109]);let x=26;for(let S=0;S<x;S++){let M=(S+.31+.166*H(S*12.74+l*34.3))/x,b=(.34+.66*H(ue*M))*(.94-.72*M**4);for(let w of[-1,1]){let R=u(M),E=b*m*t(.882,1.119),C=R.clone().addScaledVector(d,(.576+M*.61)*E).addScaledVector(f,w*E);C.y-=E*t(.457,.796);let I=t(.917,1.085)*(.679+.424*M),N=y.map(U=>U*I),P=e.pos.length/3,O=(v+3.56*_*st(3.56*M))/p,B=K(-O*d.x,1,-O*d.z).addScaledVector(f,w*.38).normalize();for(let U=0;U<=2;U++){let et=U/2,q=R.clone().lerp(C,et);q.y+=.092*H(ue*et);let Z=p/x*(.691-.121*et-.481*et**5)*t(.906,1.11);for(let Y of[-1,1]){let St=q.clone().addScaledVector(d,Z*Y),Ut=e.add(St.x,St.y+Y*.007,St.z,.46+M*.33+et*.205,Y,N);i[Ut]=B}U&&e.quad(P+2*U-2,P+2*U-1,P+2*U+1,P+2*U)}}}}return Vd(e,i)}function Vd(s,t){let e=s.done(),i=e.attributes.normal.clone();for(let n=0;n<t.length;n++){let r=t[n];r&&i.setXYZ(n,r.x,r.y,r.z)}return e.setAttribute("aCrown",i),e}function Lb(s){let t=ai(),e=Zt(s),i=[],n=e.pick([[.205,.414,.119],[.264,.436,.063],[.26,.38,.118],[.096,.33,.133],[.255,.405,.052]]),r=new xn(.86,3).attributes.position;for(let a=0;a<r.count;a++){let o=K().fromBufferAttribute(r,a),c=1+.21*gi(o.x*3+s,o.y*3,o.z*3);o.multiplyScalar(c);let l=t.add(o.x,o.y*.83+.22,o.z,.26,0,n.map(h=>h*(.635+.22*o.y)));i[l]=o.clone().normalize(),a%3===2&&t.idx.push(a-2,a-1,a)}for(let a=0;a<280;a++){let o=e(0,Rt),c=e(-.55,.993),l=Math.sqrt(1-c*c),h=K(st(o)*l,c*.86,H(o)*l),d=h.clone().multiplyScalar(.79+.174*gi(h.x*3+s,h.y*3,h.z*3));d.y+=.19;let f=o+e(-1,1),p=K(st(f),c*.73+e(-.41,.23),H(f)).normalize(),v=K(-H(f),e(-.74,.74),st(f)).normalize(),_=e(.19,.46),m=_*e(.178,.53),u=(.83+.184*c)*e(.89,1.14),g=n.map(S=>S*u),y=h.clone().multiplyScalar(.84).add(K(0,.49,0)).normalize(),x=t.pos.length/3;for(let[S,M]of[[0,0],[.39,-1],[.46,0],[.39,1],[1,0]]){let b=d.clone().addScaledVector(p,S*_).addScaledVector(v,M*m);b.y+=H(S*3.2)*.08+.023*Math.abs(M);let w=t.add(b.x,b.y,b.z,.24+S*.38,M,g.map(R=>R*(.74+.285*S)));i[w]=y}t.quad(x,x+1,x+2,x+3),t.quad(x+2,x+1,x+4,x+3)}return Vd(t,i)}function Db(){let t=new Uint8Array(262144).fill(255),e=new zn(t,512,512,os);e.magFilter=Je,e.minFilter=pi,e.generateMipmaps=!0,e.needsUpdate=!0;function i(n,r,a,o){let c=512*(.5+(n-148)/92),l=512*(.5+(r-11)/92),h=a*512/92,d=1/(h*h);for(let f=Vt(0,Math.floor(c-h));f<=ce(511,c+h);f++)for(let p=Vt(0,Math.floor(l-h));p<=ce(511,l+h);p++){let v=((f+.5-c)**2+(p+.5-l)**2)*d;v>=1||(t[f+p*512]*=1-o*(1-v)**2)}}return{texture:e,stamp:i}}var ic=class{constructor(t){this.o=t;let e=t.g;this.group=new Ki,t.scene.add(this.group);let i=t.strong?3072:2048;this.shadow=new xe(i,i),this.shadow.depthTexture=new fi(i,i,$e),this.g={...e,tSand:nt(t.assets.sand),tRock:nt(t.assets.rock),tNormal:nt(t.assets["rock-n"]),uSun:nt(K(.268,.501,-.823).normalize()),uMirror:nt(0),uShadow:nt(this.shadow.depthTexture),uShadowStep:nt(1/i),uShadowMat:nt(new jt)},this.refCam=new Ve(60,1,.066,725),this.refCam.layers.set(2),this.refCam.layers.enable(3),this.ref=new xe(768,432,{depthBuffer:!0,generateMipmaps:!0,minFilter:pi}),e.uReflection.value=this.ref.texture,this.refPoint=K(),this.built=!1}build(){this.built=!0;let t=Zt(23021),e=this.g,i=Db();e.tContact=nt(i.texture);let n=Bt(e,nh,sh,{side:Qt}),r=Bt(e,nh,sh,{side:Qt,vertexColors:!0,defines:{LEAVES:1}}),a=Bt(e,nh,sh,{defines:{STONE:1}}),o=u=>{u.layers.enable(2),u.material!==r&&u.layers.enable(4),this.group.add(u)};o(new he(Cb(e.uStrand),n));let c=new Ie,l=(u,g,y,x=!1)=>{let S=new ei(u,g,y);return S.count=0,o(S),(M,b,w,R,E,C,I,N,P=0)=>{S.count>=y||(i.stamp(M,w,x?R*.74:R*1.4,x?.9:g===a?.86:.79),c.rotation.set(0,I,P,"YXZ"),c.position.set(M,b,w),c.scale.set(R,E,C),c.updateMatrix(),S.setMatrixAt(S.count,c.matrix),S.setColorAt(S.count++,new Yt(N,N,N)))}},h=Array.from({length:4},(u,g)=>l(Pb(g+37),a,128)),d=Array.from({length:5},(u,g)=>l(Lb(462+g*71),r,230)),f=Array.from({length:3},(u,g)=>l(Ib(3521+g*49),r,54,!0)),p=(u,g,y)=>{t.pick(f)(u,Hi(u,g)-.19,g,y,y*t(.8,1.29),y,t(0,Rt),t(.866,1.2),t(-.31,.324))};for(let u=0;u<66;u++){let g=t(139,162),y=t(-9,23),x=t(1.4,4.4),S=Hi(g,y);if(S<1.7)continue;let M=x*t(.69,2.18);if(t.pick(h)(g,S-1.3,y,x,M,x*t(.77,1.2),t(0,ue),t(.55,.96),t(-.3,.3)),M>3.7){let b=.52*x;t.pick(d)(g,S+M-1.68,y,b,b*.68,b,t(0,Rt),t(1,1.45))}}for(let u=0;u<71;u++){let g=t(119,174),y=t(-24,49);if(Ze(g,y)>.985||Ze(g,y)<.73)continue;let x=t(.28,1.25);for(let S=0;S<7;S++){let M=g+t(-2,2),b=y+t(-2,2),w=Hi(M,b);if(w<-.22)continue;let R=x*t(.28,1);t.pick(h)(M,w,b,R,R*t(.56,1.26),R*t(.75,1.2),t(0,ue),t(.68,1.24))}}for(let u=0;u<1510;u++){let g=t(121,173),y=t(-21,44),x=Ze(g,y);if(x>.82||x<.08)continue;let S=Hi(g,y);if(S<.93)continue;let M=t(.61,2.12)*(.42+.69*_t(.85,.58,x));t.pick(d)(g,S+M*.42,y,M,M*t(.87,1.48),M,t(0,ue),t(.76,1.36))}for(let u=0;u<427;u++){let g=t(119,175),y=t(-25,48),x=Ze(g,y);x>.87||x<.64||Hi(g,y)<.65||p(g,y,t(.71,1.68))}let v=new Vn(-43,43,43,-43,1,198);v.layers.set(2);let _=K(148,2,11);v.position.copy(_).addScaledVector(e.uSun.value,91),v.lookAt(_),v.updateMatrixWorld(),e.uShadowMat.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse);let m=this.o.renderer;m.setRenderTarget(this.shadow),this.o.scene.overrideMaterial=this.o.shadowMaterial,m.render(this.o.scene,v),this.o.scene.overrideMaterial=null,m.setRenderTarget(null)}update(){let t=this.o,e=t.g,i=t.cam.position,n=se(i.x-148,i.z-11);this.group.visible=t.lastAir||n<178,e.uCoast.value=0;let r=t.cam.getWorldDirection(this.refPoint),a=(148-i.x)*r.x+(11-i.z)*r.z;this.group.visible&&!this.built&&this.build();let o=this.group.visible&&n<=310&&a>=-74;if(!t.lastAir||t.quality===0||!o&&e.uFoaming.value===0)return;let c=this.refCam;c.position.copy(i),c.position.y=-i.y,c.up.set(0,-1,0).applyQuaternion(t.cam.quaternion),c.up.y*=-1,r.y=-r.y,c.lookAt(r.add(c.position)),c.aspect=t.cam.aspect,c.fov=t.cam.fov,c.updateProjectionMatrix(),c.updateMatrixWorld(),e.uRefMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let l=t.renderer,h=t.quality,d=Math.min(t.width,h===2?1360:768);this.ref.setSize(d,Math.min(1728,Math.round(d/c.aspect))),this.g.uMirror.value=e.uReflected.value=1,l.setRenderTarget(this.ref),l.setClearColor(0,0),l.render(t.scene,c),this.g.uMirror.value=e.uReflected.value=0,e.uCoast.value=e.uFoaming.value?1:_t(310,184,n)}};function Nb(){let s=ai(),t=[.96,.969,.964],e=[.27,.312,.348],i=[.051,.07,.077];for(let r of[-1,1]){for(let o=0;o<=19;o++){let c=o/19,l=r*(.042+.816*c),h=.069+.078*H(.94*ue*c)-.16*c**3,d=(.118+.014*H(c*ue))*(1-.918*c**3.9),f=o>14?o>16?i:e:t;for(let p=0;p<=4;p++){let v=p/4,_=s.add(l,.03+.135*H(c*ue)-.091*c+.034*H(v*ue),h+d*(1-2*v),c,v,f);o&&p&&s.quad(_-6,_-5,_,_-1)}}let a=s.add(.015*r,0,-.101,0,0,e);s.add(.17*r,.017,-.481,0,0,t),s.add(.021*r,.048,-.312,0,0,t),s.idx.push(a,a+1,a+2)}let n=[[-.325,.014,.02],[-.19,.069,.029],[.04,.104,.048],[.158,.079,.065],[.224,.077,.077],[.265,.047,.07],[.292,.023,.063],[.417,.003,.038]];for(let r=0;r<n.length;r++){let[a,o,c]=n[r];for(let l=0;l<=9;l++){let h=l*Rt/9,d=r>5?[.97,.54,.14]:r>2&&H(h)>.04?i:t,f=s.add(o*st(h),c+o*H(h),a,0,0,d);r&&l&&s.quad(f-11,f-10,f,f-1)}}return s.done()}var Fb=Mi+`
uniform float uT;
varying vec3 vP,vN,vC;
void main(){
 vec3 p=position;float v=uv.x;
 float t=uT*(6.17+instanceColor.y)+instanceColor.x;
 float beat=sin(t-1.29*v);
 float pulse=smoothstep(-.17,.53,cos(.134*t));
 float theta=.187+sin(t*.32)*.069+beat*.78*pulse;
 p.y+=v*(.58*sin(theta)-.088*v*.56);
 p.x*=mix(1.,cos(theta),smoothstep(.03,.55,v)*.75);
 vP=(instanceMatrix*vec4(p,1.)).xyz;
 vC=color;
 vN=normalInst(instanceMatrix,normal);
 gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,Ub=ge+`
varying vec3 vP,vN,vC;
void main(){
 vec3 n=normalize(vN);
 if(!gl_FrontFacing)n*=-1.;
 float d=length(uEye-vP);
 float s=SAT(dot(n,vec3(.268,.501,-.823)));
 vec3 c=lin(vC)*(vec3(.295,.359,.443)*(.85+n.y*.41)+s*vec3(1.,.99,.875));
 gl_FragColor=vec4(mix(c,vec3(.39,.69,.95),1.-exp(-d*.0031)),1.);
}`,nc=class{constructor(t){this.o=t;let e=this.m=new ei(Nb(),Bt(t.g,Fb,Ub,{vertexColors:!0,side:Qt}),51);e.instanceColor=new Re(new Float32Array(153),3),e.frustumCulled=!1,this.object=new Ie,t.scene.add(e);let i=Zt(772390);this.flocks=[];for(let[n,r,a,o]of[[-6,-279,37,6],[122,41,27,10],[155,-6,26,8],[-93,-146,35,7],[26,-28,29,6],[-134,84,41,9]]){let c=i(0,Rt),l=i(.086,.132);for(let h=0;h<o;h++)this.flocks.push({x:n+i(-2.8,2.8),y:i(5.3,14.2)+(n>120?5:0),z:r+i(-5,5),r:a+i(-6,4),t:c+i(-.47,.59),speed:l*i(.97,1.036),shade:i(.83,1.24),pitch:i(),flap:i(0,Rt)})}}update(t){let e=this.m,i=this.o,n=this.object;if(e.visible=i.lastAir,!!e.visible){e.count=0;for(let r of this.flocks){let a=r.t+t*r.speed,o=r.x+r.r*st(a),c=r.z+r.r*H(a),l=r.y+1.34*H(2.91*a+r.pitch*Rt)+.22*H(t*.68+r.pitch*Rt);se(o-i.cam.position.x,c-i.cam.position.z)>174||(n.position.set(o,l,c),n.rotation.set(-.107*st(a*2.91+r.pitch*Rt),-a,.27+.35*H(t*.72+r.pitch*Rt),"YXZ"),n.scale.setScalar(r.shade),n.updateMatrix(),e.setMatrixAt(e.count,n.matrix),e.instanceColor.setXYZ(e.count++,r.flap,r.pitch,1))}e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}};var zb={play:'<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8.3 5v14M15.7 5v14" stroke-width="3"/>',right:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M20 12H4m6 6-6-6 6-6"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',down:'<path d="M12 3v17M6 14l6 6 6-6"/>',up:'<path d="M12 21V4m-6 6 6-6 6 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="m9.9 3.8.7-1.8h2.8l.7 1.8 2.2 1.1 1.8-.8 2 2-.8 1.8 1 2.2 1.7.6v2.7l-1.8.7-1 2.2.8 1.8-2 2-1.8-.8-2.2 1-.7 1.7h-2.7l-.7-1.8-2.2-1-1.8.8-2-2 .8-1.8-1-2.2-1.7-.7v-2.7l1.8-.7 1-2.2-.8-1.8 2-2 1.8.8Z"/>',camera:'<path d="M8 6.8 9.7 4h4.6L16 6.8h3.3c1.6 0 2.5 1 2.5 2.5v8c0 1.4-1 2.4-2.5 2.4H4.7c-1.5 0-2.5-1-2.5-2.4v-8c0-1.5 1-2.5 2.5-2.5Z"/><circle cx="12" cy="13" r="4.1"/>',map:'<path d="m2.6 5.4 6.1-2.2 6.6 2.5 6.1-2.1v15l-6.1 2.1-6.6-2.5-6.1 2.2Z M8.7 3.2v15m6.6 2.5v-15"/>',compass:'<circle cx="12" cy="12" r="8.65"/><path d="m15.9 8.1-2.5 5.3-5.3 2.5 2.5-5.3Z"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',atlas:'<path d="M12 6c-2.1-1.6-6.7-2.2-9.6-1.4v14C5.3 17.8 9.9 18.4 12 20c2.1-1.6 6.7-2.2 9.6-1.4v-14C18.7 3.8 14.1 4.4 12 6Zm0 0v14M5.4 8.2l3.3.5m-3.3 3 3.3.5"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8.7c2.2 1.6 2.2 5 0 6.6m2.8-9.6a8.3 8.3 0 0 1 0 12.6"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13.6.7 4.7 4.7m0-4.7-4.7 4.7"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',note:'<path d="M2 12h1.2l2-5 2.5 10.9L10.6 3l2.6 18 2.6-14.3 2 10.3 2.1-5H22"/>',diamond:'<path d="M12 1.5 20 12l-8 10.5L4 12Z"/><path d="m12 7 3.6 5-3.6 5-3.6-5Z" fill="currentColor" stroke-width=".5"/>',pin:'<circle cx="12" cy="9.8" r="2.7"/><path d="M12 21.6S4.4 14.5 4.4 10a7.6 7.6 0 1 1 15.2 0c0 4.5-7.6 11.6-7.6 11.6Z"/>',sonar:'<circle cx="12" cy="12" r="1.7" fill="currentColor"/><path d="M7.7 8a5.7 5.7 0 0 0 0 8M16.3 8a5.7 5.7 0 0 1 0 8M4.4 4.9a10.2 10.2 0 0 0 0 14.2M19.6 4.9a10.2 10.2 0 0 1 0 14.2"/>',film:'<rect x="2.8" y="4.4" width="18.4" height="15.2" rx="2"/><path d="m10 9 5.2 3-5.2 3Z" fill="currentColor"/>',wave:'<path d="M2 9q2.4 1.8 5 0t5 0 5 0 5 0M2 14q2.4 1.8 5 0t5 0 5 0 5 0M2 19q2.4 1.8 5 0t5 0 5 0 5 0"/>',check:'<path d="m4 12 5 5L20 6"/>',fast:'<path d="m5 7 5 5-5 5m7-10 5 5-5 5"/>',mouse:'<rect x="5.2" y="2" width="13.6" height="20" rx="6.8"/><path d="M12 6v3.3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3.1 3.1 0 1 1 4.4 2.8 2.6 2.6 0 0 0-1.4 2.1M12 17v.1"/>',home:'<path d="m2 11 10-8 10 8m-18-1v11h6v-7h4v7h6V10"/>',eye:'<path d="M2 12c2.8-5 6.2-7 10-7s7.2 2 10 7c-2.8 5-6.2 7-10 7s-7.2-2-10-7Z"/><circle cx="12" cy="12" r="3"/>',headset:'<path d="M3 13V11a9 9 0 0 1 18 0v2M3 12h4v8H5c-1 0-2-1-2-2Zm18 0h-4v8h2c1 0 2-1 2-2Z"/>',horizon:'<path d="M1.7 14.5h20.6M6 14.5a6 6 0 0 1 12 0M12 2v3M3.5 6l2 2m15-2-2 2M5 18.2h14M9 21h6"/>'},Kt=(s,t=22)=>`<svg aria-hidden="true" class="ico i-${s}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${zb[s]||""}</svg>`,sc=(s,t,e=s,i="",n="")=>`<button type="button" data-do="${s}" class="icon-button ${i}" aria-label="${t}" data-hint="${t}${n?" \xB7 "+n:""}">${Kt(e)}</button>`,Br=`<svg class="fluke" aria-hidden="true" viewBox="0 0 128 85" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M35 26a32 32 0 0 1 58 0M28 55a39 39 0 0 1-1.8-20M100 55a39 39 0 0 0 1.8-20" stroke-width=".85"/>
<path d="M64 5v11M59 10.5l5 .2 5-.2M44 14v4m-2-2h4M85 16v4m-2-2h4M109 45v6m-3-3h6M19 39v6m-3-3h6" stroke-width="1.3"/>
<path d="M64 42C51 21 29 29 9 15c5 17 14 23 29 29 11 4 15 10 18 17m8-19c13-21 35-13 55-27-5 17-14 23-29 29-11 4-15 10-18 17" fill="currentColor" fill-opacity=".11" stroke-width="2"/>
<path d="M19 25c15 11 29 6 41 26M109 25C94 36 80 31 68 51M30 35c13 6 20 7 27 18m41-18C85 41 78 42 71 53"/>
<path d="M11 62c13-6 25 7 39 1 8-4 17-4 27 0 14 6 26-7 40-1M26 71c14 7 24-6 38-4 14-2 24 11 38 4M48 77q16-7 32 0" />
</svg>`,Hd=`<div class="brand">${Br}<h1>\u9CB8\u9014</h1><div class="wordmark"><i></i><span>PELAGIA</span><i></i></div></div>`,Zi=(s,t)=>`<span class="bind"><kbd>${s}</kbd>${t}</span>`,Gr=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");var Wd=new Set(["KeyW","KeyA","KeyS","KeyD","Space","KeyC","KeyQ","ControlLeft","ControlRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),rh={Escape:"back",KeyE:"ping",KeyM:"map",KeyJ:"atlas",KeyP:"photo",KeyF:"full",KeyH:"hide",KeyR:"auto",KeyV:"head",KeyK:"sound",KeyT:"tour",KeyL:"lock",KeyX:"waypoint",KeyB:"tourHold"},Ob=s=>ae(s)<.16?0:(s-Math.sign(s)*.16)/.84,rc=class{constructor(t){this.game=t,this.down=new Set,this.pointers=new Map,this.stick={x:0,y:0},this.previousButtons=[],this.surface=t.o.canvas;let e=t.ui,i=(n,r=!1)=>{if((n.ctrlKey||n.metaKey||n.altKey)&&!["ControlLeft","ControlRight"].includes(n.code))return;let a=n.code;if(!(n.target.matches?.("input,select,textarea")&&!["Escape","KeyH","KeyP"].includes(a))){if((a==="Space"||a==="Enter")&&n.target?.tagName==="BUTTON"&&document.activeElement===n.target){if(t.panel||t.mode==="home")return;n.target.blur()}if((Wd.has(a)||rh[a]||a==="Enter"||a==="Space"||a==="Tab"&&!t.panel&&t.mode!=="home")&&n.preventDefault(),r){this.down.delete(a);return}if(!n.repeat){if(t.mode==="home"&&!t.panel&&(a==="Enter"||a==="Space")){t.action("play");return}if(t.mode==="photo"&&(a==="Enter"||a==="KeyE")){t.action("capture");return}t.panel&&a!=="Escape"&&a!=="KeyF"&&a!=="KeyM"&&a!=="KeyJ"&&a!=="KeyK"||(Wd.has(a)&&t.mode!=="home"&&(t.guided&&t.takeOver(),(a==="KeyS"||a==="KeyW")&&(t.auto=!1),t.touch()),this.down.add(a),rh[a]&&t.action(rh[a]),a==="Tab"&&!t.panel&&t.mode!=="home"&&t.action("atlas"),a==="Enter"&&t.guided&&t.takeOver())}}};addEventListener("keydown",n=>i(n)),addEventListener("keyup",n=>{this.down.delete(n.code)}),addEventListener("blur",()=>this.clear()),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",document.pointerLockElement===this.surface),this.pointers.clear(),this.hover=null,document.pointerLockElement||t.touch()}),this.surface.addEventListener("pointerleave",n=>{n.pointerType==="mouse"&&(this.hover=null)}),document.addEventListener("mousemove",n=>{document.pointerLockElement===this.surface&&!n.altKey&&this.look(n.movementX,n.movementY)}),this.surface.addEventListener("contextmenu",n=>n.preventDefault()),this.surface.addEventListener("dblclick",n=>{this.lastPointer==="mouse"&&!n.sourceCapabilities?.firesTouchEvents&&t.mode!=="home"&&!t.panel&&!t.guided&&this.lock()}),this.surface.addEventListener("wheel",n=>{t.mode==="photo"&&(n.preventDefault(),t.photo.fov=Pt(t.photo.fov+Math.sign(n.deltaY)*3,23,94),e.syncPhoto(t.photo),t.touch())},{passive:!1}),document.addEventListener("pointerdown",n=>{if(this.lastPointer=n.pointerType,!n.isPrimary&&n.pointerType==="mouse"||(n.pointerType==="touch"&&document.body.classList.add("touch"),t.panel||t.mode==="home")||n.target!==this.surface&&!n.target.closest("[data-hold]")&&!n.target.closest("#stick"))return;if(n.button===2){t.action("ping");return}t.touch();let r=n.target.closest("[data-hold]")?.dataset.hold,a=n.target.closest("#stick"),o=r?"hold":a?"stick":"look";if(t.guided&&o!=="look"&&t.takeOver(),o==="look"&&n.pointerType==="mouse"){this.hover={x:n.clientX,y:n.clientY};return}o==="hold"&&this.down.add(r),o==="look"&&t.guided&&n.pointerType==="touch"&&t.touch(),o==="stick"&&(t.auto=!1);let c=a?.getBoundingClientRect();this.pointers.set(n.pointerId,{kind:o,hold:r,x:c?c.x+c.width/2:n.clientX,y:c?c.y+c.height/2:n.clientY}),n.target.setPointerCapture?.(n.pointerId),o==="stick"&&this.handle(n),n.preventDefault()},{passive:!1}),addEventListener("pointermove",n=>{if(!(t.panel||t.mode==="home")){if(n.pointerType==="mouse"&&!this.pointers.has(n.pointerId)){if(document.pointerLockElement)return;if(t.guided&&t.touch(),n.target!==this.surface||t.scrubbing||n.altKey||n.metaKey||n.buttons>1){this.hover=null;return}let r=this.hover,a=r?n.clientX-r.x:n.movementX,o=r?n.clientY-r.y:n.movementY;this.hover={x:n.clientX,y:n.clientY},(r||se(a,o)<160)&&this.look(a,o);return}this.handle(n)}});for(let n of["pointerup","pointercancel","lostpointercapture"])addEventListener(n,r=>{let a=this.pointers.get(r.pointerId);a&&(this.pointers.delete(r.pointerId),a.kind==="stick"&&this.axis(0,0),a.hold&&this.down.delete(a.hold))})}handle(t){let e=this.pointers.get(t.pointerId);if(!e||e.kind==="hold")return;let i=t.clientX-e.x,n=t.clientY-e.y;if(e.kind==="stick"){this.axis(i,n);return}e.x=t.clientX,e.y=t.clientY,this.look(i,n,!0)}look(t,e,i=!1){if(!Number.isFinite(t+e)||!t&&!e)return;let{look:n,invert:r}=this.game.prefs,a=n/100*(i?.00545:.00355);this.game.turn(t*a,-e*a*(r?-1:1))}axis(t,e){let i=Math.max(1,se(t,e)/39);this.stick.x=t/i/39,this.stick.y=e/i/39;let n=document.getElementById("knob");n&&(n.style.transform="translate("+t/i+"px,"+e/i+"px)")}clear(){this.down.clear(),this.axis(0,0),this.pointers.clear(),this.hover=null}lock(){if(document.pointerLockElement){document.exitPointerLock?.();return}let t=()=>this.game.ui.note("\u53EF\u76F4\u63A5\u79FB\u52A8\u9F20\u6807\u8F6C\u5411");if(!this.surface.requestPointerLock){t();return}try{this.surface.requestPointerLock()?.catch(t)}catch{t()}}read(){let t=this.game,e;try{e=navigator.getGamepads?.()?.find?.(f=>f&&f.mapping==="standard")}catch{}let i=f=>e?.buttons[f]?.pressed||!1,n=f=>Number(this.down.has(f));if(e)for(let[f,p]of[[0,t.mode==="home"?"play":"ping"],[1,"back"],[2,"photo"],[3,"map"],[8,"atlas"],[9,"back"]])i(f)&&!this.previousButtons[f]&&t.action(p),this.previousButtons[f]=i(f);let r=f=>Ob(e?.axes[f]||0),a=n("KeyW")-n("KeyS")-this.stick.y-r(1),o=n("KeyD")-n("KeyA")+this.stick.x+r(0),c=n("Space")+Number(i(5))-Number(n("KeyC")||n("KeyQ")||n("ControlLeft")||n("ControlRight")||i(4)),l=n("ArrowRight")-n("ArrowLeft")+r(2),h=n("ArrowUp")-n("ArrowDown")-r(3),d=!!(n("ShiftLeft")||n("ShiftRight")||i(7));return t.guided&&!t.panel&&(o||c||a||l||h)&&t.takeOver(),{forward:t.auto?1:a,side:o,lift:c,fast:d,pan:l,tilt:h}}};var Vr=class{constructor(t){this.collision=t,this.pos=K(),this.v=K(),this.want=K(),this.last=K(),this.surge=0,this.speed=0,this.roll=0,this.bob=0,this.edge=!1}place([t,e,i,n=0,r=0],a=.59){this.pos.set(t,e,i),this.yaw=this.targetYaw=n*si,this.pitch=this.targetPitch=Pt(r,-87,87)*si,this.surface=e>=-.06,this.v.set(0,0,0),this.surge=0,this.speed=0,this.roll=0,this.collision?.resolve(this.pos,a)}look(t,e){this.targetYaw+=t,this.targetPitch=Pt(this.targetPitch+e,-1.531,1.531)}state(){return[...this.pos.toArray(),this.yaw/si,this.pitch/si]}step(t,e,i,n,r=!1){let a=this.pos;this.last.copy(a);let{side:o,forward:c,lift:l,fast:h,pan:d,tilt:f}=t;this.look(d*e*1.63*n.look/100,f*e*1.4*n.look/100*(n.invert?-1:1));let p=Gs(this.targetYaw-this.yaw);this.yaw+=p*(1-Math.exp(-21*e)),this.pitch=ri(this.pitch,this.targetPitch,21,e),this.roll=ri(this.roll,Pt(-o*.038-p*.145,-.083,.083),6.5,e);let v=st(this.yaw),_=H(this.yaw),m=st(this.pitch),u=H(this.pitch);(r||this.surface&&(l<-.1||u*c<(n.follow?-.779:-.258)&&l<=0))&&(this.surface=!1);let g=r?h?5.5:2.38:h?11.4:5.42,y=this.surface||ae(l)>.2&&ae(c)<.05?1:m;this.want.set(v*o+_*c*y,l+(this.surface?0:u*c),_*o-v*c*y),this.want.clampLength(0,1).multiplyScalar(g),this.v.lerp(this.want,1-Math.exp(-(r?10.7:4.83)*e)),this.v.lengthSq()<2e-6&&this.v.set(0,0,0);let x=Math.max(1,Math.ceil(e/.018));this.edge=!1;for(let S=0;S<x;S++){let M=e/x;a.addScaledVector(this.v,M);let b=Gi(a.x,a.z,i);if(!r&&!this.surface&&this.want.y>.13&&a.y>-.41+b*.42&&(this.surface=!0),r)a.y>15&&(a.y=15,this.v.y=Math.min(0,this.v.y));else if(this.surface){let w=1.34+b*.58;a.y=ri(a.y,w,4.44,M),this.v.y=Math.min(0,this.v.y),a.y=ce(w+.41,a.y)}else this.want.y<-.09&&a.y>-.57?a.y-=M*Vt(0,3.4+this.v.y):this.want.y<.13&&a.y>-.57&&(a.y=ri(a.y,-.87,5.1,M));a.x=Pt(a.x,-ls.x,ls.x),a.z=Pt(a.z,-84-ls.r,-84+ls.r),(ae(a.x)>ls.x-2||ae(a.z+84)>ls.r-2)&&(this.edge=!0),this.collision?.resolve(a,r?.38:.62,this.v)}return this.speed=this.v.length(),this.surge=ri(this.surge,h?_t(4.2,10,this.speed):0,4,e),this.bob+=e*(1.12+this.speed*.28),a.distanceTo(this.last)}pose(t,e=!1){let i=this.state();return!e&&t.tilt&&(i[1]+=H(this.bob)*(.032+.044*ce(1,this.speed*.125)),i[4]+=.26*st(this.bob)),[...i,e||!t.tilt?0:this.roll/si+H(this.bob*.61)*.263,65+this.surge*7]}};var ac=.215,Xd=15.8,qd=38,ah=class{constructor(){this.reset()}reset(t,e){if(this.x=t,this.z=e,this.distance=0,this.power=0,this.speed=0,this.dx=0,this.dz=-1,this.gate=0,this.points||(this.points=[]),t==null)this.points.length=0;else{let i=this.points[0]??{s:0};i.x=t,i.z=e,i.s=0,this.points.length=1,this.points[0]=i}}advance(t,e,i,n=!1){if(n||this.x==null){this.reset(t,e);return}if(i<=0)return;let r=t-this.x,a=e-this.z,o=se(r,a),c=o/i;if(c<.17||c>15.2||o>2.2){this.reset(t,e);return}let l=this.points,h=l[l.length-1].s+ac,d=this.distance+o;for(;h<=d;h+=ac){let _=(h-this.distance)/o;l.push({x:this.x+r*_,z:this.z+a*_,s:h})}for(;l.length>2&&l[1].s<d-Xd-1.5;)l.shift();this.distance=d,this.x=t,this.z=e;let f=l[Math.max(0,l.length-3)],p=se(t-f.x,e-f.z);this.dx=p>.001?(t-f.x)/p:r/o,this.dz=p>.001?(e-f.z)/p:a/o,this.speed=ri(this.speed,c,7,i);let v=_t(.2,4.5,c)*(.73+.27*_t(4,11,c));this.power=ri(this.power,v,10,i),this.gate=_t(.17,.88,c)}at(t,e){let i=this.points,n=this.distance-t,r=Pt(Math.floor((n-i[0].s)/ac+1e-6),0,i.length-1),a=i[r],o=i[r+1];if(t<0)e.x=this.x-this.dx*t,e.z=this.z-this.dz*t;else if(o){let c=Pt((n-a.s)/ac,0,1);e.x=a.x+(o.x-a.x)*c,e.z=a.z+(o.z-a.z)*c}else{let c=Pt(t/Vt(1e-6,this.distance-a.s),0,1);e.x=this.x+(a.x-this.x)*c,e.z=this.z+(a.z-this.z)*c}return e}get strength(){return this.power*this.gate*_t(.015,1.25,this.distance)}},kb=`
 uniform vec4 uWake;
 varying vec2 vWater,vMeter;
 void main(){
   vMeter=uv;
   vWater=position.xz;
   gl_Position=vec4((vWater-uWake.xy)*uWake.z*2.,0.,1.);
 }
`,Bb=`
 uniform sampler2D uWave;
 uniform float uStep,uSpan,uFlow,uTime;
 varying vec2 vWater,vMeter;
 float bell(float z){return exp(-z*z);}
 void main(){
   float s=vMeter.x;
   float x=abs(vMeter.y);
   float aft=max(0.,s);
   float bow=smoothstep(-1.72,-.34,s);
   float tail=1.-smoothstep(uSpan*.61,uSpan,s);
   float gate=bow*tail;
   // The stationary-phase angles have two solutions inside the Kelvin
   // wedge. The small root produces the long transverse waves, the other
   // gives short oblique crests. They meet at atan(1 / sqrt(8)).
   float track=s+2.04;
   float arm=.35355339*track;
   vec3 fold=texture2D(uWave,vWater*.113+vec2(.015,-.009)*uTime,1.14).rgb-.5;
   float edge=x-arm+fold.b*(.18+.038*aft)+fold.r*.041+.031*sin(2.8*s+vMeter.y);
   float rel=clamp(.35355339+edge/track,.135,.35355338);
   float D=sqrt(max(.0,1.-8.*rel*rel));
   float a=2.*rel/(1.+D),b=(1.+D)/max(.001,4.*rel);
   float k=4.48-.56*uFlow;
   float phase=k*track+fold.r*.36+.34*sin(.42*uTime);
   float trans=phase*(1.-a*rel)*sqrt(1.+a*a);
   float diverge=phase*(1.-b*rel)*sqrt(1.+b*b);
   float lobe=smoothstep(.152,.306,rel)*(1.-smoothstep(-.12,.103,edge));
   float rim=.083+.014*aft;
   float line=bell(edge/(rim*1.46));
   float behind=smoothstep(0.,2.,s)*(1.-smoothstep(-.7,-.01,edge));
   float ripple=cos(diverge)*lobe;
   float crossSea=cos(trans+.31)*behind;
   float energy=gate*(1.-.62*smoothstep(2.8,16.,s));
   float height=.047*line-.036*bell((edge+.224)/(.21+.011*aft));
   height+=.039*ripple+.026*crossSea;
   height*=energy*(.89+.11*uFlow);
   vec2 slope=vec2(dFdx(height),dFdy(height))/uStep;

   // Entrained bubbles peel off the leading crest. Broad modulations are
   // anchored in the sea, the fine skin of foam is resolved by the water pass.
   vec3 fine=texture2D(uWave,vec2(s*.24-uTime*.073,vMeter.y*.75)+fold.gb*.18,.48).rgb;
   float crest=bell((edge+.018+.086*(fine.r-.5))/(rim*(.69+.26*fine.g)));
   float peak=pow(max(.0,ripple),2.9);
   float lace=smoothstep(.24,.76,.63*fine.b+.37*fold.x);
   float strand=crest*(.62+.185*lace)*(.82+.18*peak);
   float inside=bell((edge+.205-.136*(fine.b-.5))/(.164+.045*aft));
   float spur=bell((edge+.18+.066*aft+.058*sin(aft*3.)+.27*fold.g)/(.066+.008*aft));
   strand+=inside*(.065+.111*lace)*(1.-smoothstep(2.,9.,aft));
   strand+=spur*(.099+.247*lace);
   strand+=peak*(.067+.224*lace)*smoothstep(-1.47,-.4,edge)*smoothstep(.0,.68,aft);
   float middle=smoothstep(.36,2.5,s)*(1.-smoothstep(3.,11.,s));
   float jet=bell((vMeter.y+.076*sin(3.4*s-uTime*.87)+.36*fold.b)/(.37+.064*aft));
   strand+=middle*jet*(.039+.086*lace+.036*crossSea);
   float foam=energy*strand*(1.-.38*smoothstep(2.1,12.,s));
   gl_FragColor=vec4(vec3(128./255.)+vec3(slope*.88,height*4.35),1.-clamp(foam,0.,1.));
 }
`,oc=class{constructor(t){this.o=t,this.track=new ah,this.a={},this.b={},this.p={};let e=new Ee;this.pos=new ui(new Float32Array(648),3).setUsage(Mn),this.uv=new ui(new Float32Array(432),2).setUsage(Mn),e.setAttribute("position",this.pos),e.setAttribute("uv",this.uv);let i=[];for(let r=0;r<107;r++){let a=r*2;i.push(a,a+1,a+2,a+2,a+1,a+3)}e.setIndex(i),this.map=new xe(4,4,{depthBuffer:!1,generateMipmaps:!0,minFilter:pi});let n=this.uniforms={uWave:t.g.uWave,uWake:t.g.uWake,uStep:nt(0),uSpan:nt(0),uFlow:nt(0),uTime:nt(0)};this.mesh=new he(e,Bt(n,kb,Bb,{depthTest:!1,depthWrite:!1,side:Qt})),this.mesh.frustumCulled=!1,this.cam=new yn,this.clearColor=new Yt().setScalar(128/255),this.restore=new Yt}clear(){this.track.x!=null&&this.track.reset(),this.o.g.uWake.value.w=0}update(t,e,i,n=!1){let{track:r,o:a,map:o,uniforms:c,mesh:l}=this;r.advance(t.x,t.z,e,n);let h=a.g.uWake.value;if(r.strength<.001){h.w=0;return}if(!e)return;let d=a.quality===0?512:a.quality===1?768:1024,f=qd/d;o.setSize(d,d),h.set(Math.round(t.x/f)*f,Math.round(t.z/f)*f,1/qd,r.strength);let p=ce(Xd,r.distance,4.8+r.speed*1.73);for(let g=.98;g<p;g+=.29){let y=r.at(g,this.a),x=r.at(g-1,this.b);if(se(y.x-x.x,y.z-x.z)<.72||se(y.x-t.x,y.z-t.z)<.55*g){p=g;break}}let v=Math.ceil((p+1.86)/.18)+1;for(let g=0;g<v;g++){let y=p-(p+1.86)*g/(v-1),x=r.at(y,this.p),S=r.at(ce(r.distance,y+.72),this.a),M=r.at(y-.72,this.b),b=M.x-S.x,w=M.z-S.z,R=1.78+.39*Vt(0,y),E=R/Vt(1e-5,se(b,w));this.pos.setXYZ(2*g,x.x-w*E,0,x.z+b*E),this.pos.setXYZ(2*g+1,x.x+w*E,0,x.z-b*E),this.uv.setXY(2*g,y,R),this.uv.setXY(2*g+1,y,-R)}this.pos.needsUpdate=!0,this.uv.needsUpdate=!0,l.geometry.setDrawRange(0,(v-1)*6),c.uStep.value=f,c.uSpan.value=p,c.uFlow.value=Pt(r.speed/11,0,1),c.uTime.value=i;let _=a.renderer,m=_.getRenderTarget(),u=_.getClearAlpha();_.getClearColor(this.restore),_.setRenderTarget(o),_.setClearColor(this.clearColor,1),_.render(l,this.cam),a.g.uTrail.value=o.texture,_.setRenderTarget(m),_.setClearColor(this.restore,u)}};var cc=class{constructor(t){this.o=t,this.wake=new oc(t);let e=$l(t,wi.whale);e.defines.CALF=1,Object.assign(e.uniforms,{uStroke:nt(0),uPower:nt(0),uBend:nt(0)});let i=this.calf=new ei(t.assets.whale.geo[0],e,1);i.instanceColor=new Re(new Float32Array([0,.6,0]),3),i.frustumCulled=!1,i.visible=!1,i.layers.enable(4),t.scene.add(i),this.dir=K(),this.up=K(),this.sample=K(),this.corrected=K(),this.camera=K(),this.pivot=K(),this.model=new Ie,this.arm=0,this.phase=0,this.init=!1}disable(){this.calf.visible=!1,this.init=!1,this.wake.clear(),this.o.g.uCalf.value.set(0,0,0,0)}view(t,e){let i=t.pose,n=t.o,r=t.pilot,a=r.pos,o=this.model,c=!this.init||t.cut;this.init=!0;let l=Gi(a.x,a.z,t.now),h=r.surface&&a.y>l-.08,d=Math.min(1,Math.hypot(r.v.x,r.v.z)/5);this.pivot.copy(a),this.pivot.y=h?l-.18:Math.min(l-.38,a.y);let f=r.yaw,p=h?Pt(r.pitch,-.925,.71):r.pitch,v=Math.atan2(r.v.x,-r.v.z),_=h?d>.046?v:c?f:this.yaw:f+Pt(Gs(v-f),-.75,.75)*d*.72,m=Math.atan2(r.v.y,Math.hypot(r.v.x,r.v.z)+.002),u=h?Math.atan2(Gi(a.x+1.34*H(_),a.z-1.34*st(_),t.now)-Gi(a.x-1.34*H(_),a.z+1.34*st(_),t.now),3.72):0,g=h?u:r.pitch+Pt(m-r.pitch,-.89,.89)*_t(.52,4.2,r.speed)*.72;c&&(this.yaw=_,this.pitch=g,this.bank=0,this.power=0),this.yaw+=Gs(_-this.yaw)*(1-Math.exp(-7.42*e)),this.pitch=ri(this.pitch,g,5.8,e);let y=Pt(Gs(this.yaw-(h?_:f))*1.7,-1,1);this.bank=ri(this.bank,y*.32-(h?0:r.roll*.89),5.3,e),this.power=ri(this.power,_t(0,10,r.speed),6,e),this.phase+=e*(1.65+3.7*this.power);let x=this.calf.material.uniforms;x.uStroke.value=this.phase,x.uPower.value=this.power,x.uBend.value=y;let M=(h?6.85:5.98+1.03*r.surge)*(1+.22*_t(1.2,.49,n.cam.aspect));this.dir.set(H(f)*st(p),H(p),-st(f)*st(p)),this.up.set(-H(f)*H(p),st(p),st(f)*H(p));let b=this.camera.copy(this.pivot).addScaledVector(this.dir,-M);b.addScaledVector(this.up,h?2.75:2.5);let w=.856*st(p);b.x+=st(f)*w,b.z+=H(f)*w;let R=Gi(b.x,b.z,t.now);h?b.y=Pt(b.y,1.18+R*.46,7.6):b.y=Math.min(b.y,R-.42);let E=this.pivot.distanceTo(b),C=E,I=this.sample,N=this.corrected;for(let U=.41;U<E+.354;U+=.355)if(I.lerpVectors(this.pivot,b,ce(1,U/E)),N.copy(I),n.reef.solids.resolve(N,.36),N.distanceToSquared(I)>5e-5){C=Math.max(0,U-.472);break}if(this.arm=c?C:ce(C,ri(this.arm,C,3.71,e)),this.calf.visible=this.arm>2.82,h?this.wake.update(this.pivot,e,t.now,c):this.wake.clear(),h&&this.calf.visible?n.g.uCalf.value.set(a.x,a.z,H(this.yaw),-st(this.yaw)):n.g.uCalf.value.set(0,0,0,0),!this.calf.visible)return i;this.camera.lerpVectors(this.pivot,b,this.arm/E),o.position.copy(this.pivot),o.rotation.set(-this.pitch,Math.PI-this.yaw,-this.bank,"YXZ"),o.scale.setScalar(2.31),o.updateMatrix(),this.calf.setMatrixAt(0,o.matrix),this.calf.instanceMatrix.needsUpdate=!0;let P=this.sample.copy(this.pivot).sub(this.camera),O=Math.atan2(P.y,Math.hypot(P.x,P.z))/si,B=h?Pt(O+10.6+r.pitch/si*.23,-79,38):O+8.5;return[...this.camera.toArray(),i[3]-Math.atan2(w,Math.hypot(P.x,P.z))*.87/si,B,i[5]*.48,i[6]]}};var oh=`
uniform vec4 uRipples[6],uJets[6];
uniform float uT,uReflected;
uniform sampler2D uWave;
float surface(vec2 p){
 return .24*sin(dot(p,vec2(.29,-.51))+1.95*uT)
       +.135*sin(dot(p,vec2(-.75,-.36))+2.56*uT)
       +.075*sin(dot(p,vec2(1.28,-1.14))+3.34*uT)
       +.038*sin(dot(p,vec2(-2.17,.58))+4.41*uT);
}
float arc(float t,float v){return t*(v-4.905*t);}
`,Gb=oh+`
attribute vec4 aSeed;
attribute vec4 aForm;
varying vec3 vPos;
varying vec2 vUv;
varying vec4 vLife;
void main(){
 int index=int(aSeed.x);
 vec4 ring=uRipples[index],jet=uJets[index];
 float entry=step(jet.z,0.);
 float t=ring.z-aSeed.w;
 if(t<=.0||t>=1.28){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 axis=normalize(jet.xy),side=vec2(-axis.y,axis.x);
 float tip=uv.y;
 float angle=aSeed.z+uv.x*aForm.x;
 vec2 ray=axis*cos(angle)+side*sin(angle);
 vec2 randomUV=vec2(cos(angle),sin(angle))*.22+vec2(aSeed.y,.371*float(index));
 vec3 pattern=textureLod(uWave,randomUV,2.82).rgb;
 float rim=sin(7.*angle+float(index))*.21+.34*sin(11.*angle+pattern.g*1.42);
 float wind=.73+.27*abs(sin(angle))+.16*cos(angle);
 float speed=(aForm.y+rim+1.15*(pattern.b-.45))*wind*jet.w;
 speed*=1.+entry*.16;
 float wave=arc(t,speed);
 float r=aForm.z*t*(1.-.34*t);
 float spread=.152+(.52+pattern.b)*r*(.63+.55*tip*tip);
 float draft=.086+tip*(.054+(1.-entry)*.123);
 vec2 xz=ring.xy+ray*spread+jet.xy*(t*draft-.04);
 xz+=ray*(.092*sin(3.18*tip)*(pattern.y-.68)+.045*sin(angle*11.+tip*7.));
 float base=surface(xz);
 float lift=mix(base,ring.w,.68)+wave-base;
 float y=base-.19+(lift+.19)*tip;
 y+=.064*sin(tip*3.14)*sin(angle*7.+4.*t);
 vPos=vec3(xz.x,y,xz.y);
 vUv=vec2(angle/6.283185,tip);
 vLife=vec4(t,smoothstep(-.02,.19,wave)*smoothstep(.0,.076,t)*(1.-smoothstep(.39,1.04,t)),pattern.b,aForm.w);
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}
`,Vb=`
uniform sampler2D uWave;
uniform float uReflected;
varying vec3 vPos;
varying vec2 vUv;
varying vec4 vLife;
void main(){
 float t=vLife.x,u=vUv.y;
 vec2 q=vec2(fract(vUv.x),u);
 vec2 turn=vec2(cos(6.283185*q.x),sin(6.283185*q.x));
 vec3 surf=texture2D(uWave,turn*.825+.226*u-t*.225,.79).rgb;
 float bubble=texture2D(uWave,turn*1.86+u*.752+t*.26,1.15).b;
 vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos))+vec3(1.e-8));
 vec3 eye=normalize(cameraPosition-vPos);
 float edge=1.-abs(dot(n,eye));
 float curd=.49*surf.b+.28*vLife.z+.23*bubble;
 float web=texture2D(uWave,vec2(vPos.x-vPos.z,vPos.y+.36*vPos.z)*1.37+vec2(.3,-.25)*t,.94).b;
 float holes=smoothstep(.315,.66,curd*.51+web*.49+.18*(1.-u)-t*.18);
 float taper=smoothstep(.0,.21,u)*(1.-smoothstep(.54,1.,u+.31*(web-.31)));
 float film=vLife.y*vLife.w*taper;
 float shine=pow(clamp(abs(dot(n,normalize(vec3(.23,.51,-.82)+eye))),0.,1.),24.);
 float white=clamp(.08+.23*edge+.44*holes+.39*u+.19*shine,0.,1.);
 vec3 col=mix(vec3(.065,.336,.48),vec3(1.01,1.24,1.36),white);
 col+=vec3(.46,.62,.51)*shine;
 gl_FragColor=vec4(col,film*(.079+.64*holes)*mix(1.,.59,uReflected));
}
`,Hb=oh+`
attribute vec4 aSeed;
attribute vec4 aForm;
varying vec2 vUv;
varying vec3 vTint;
void main(){
 int i=int(aSeed.x);
 vec4 ring=uRipples[i],jet=uJets[i];
 float t=ring.z-aSeed.w;
 if(t<=0.||t>=1.39){gl_Position=vec4(2.,2.,2.,1.);return;}
 float u=uv.y;
 float entry=step(jet.z,0.);
 float speed=aForm.y*jet.w*(1.+.143*entry);
 float height=arc(t,speed);
 vec2 ray=vec2(cos(aSeed.z),sin(aSeed.z));
 float m=t*(1.-.215*t);
 vec2 delta=ray*aForm.z+jet.xy*(.11+.12*(1.-entry));
 vec2 xz=ring.xy-.032*jet.xy+ray*.19+m*(.42+.58*u)*delta;
 xz+=vec2(-ray.y,ray.x)*.044*sin(u*6.+aSeed.y);
 float sea=surface(xz);
 float top=ring.w+height;
 float y=mix(sea-.06,top,u)+.15*height*sin(3.14159*u);
 float width=aForm.x*(1.-u*.92)*(.76+.22*sin(21.*u+aSeed.y+t*5.));
 vec4 v=viewMatrix*vec4(xz.x,y,xz.y,1.);
 vec3 dv=mat3(viewMatrix)*vec3(delta.x*m,max(.045,top-sea),delta.y*m);
 v.xy+=normalize(vec2(-dv.y,dv.x)+vec2(.00001))*width*uv.x;
 gl_Position=projectionMatrix*v;
 vUv=uv;
 vTint=vec3(smoothstep(.0,.14,height)*smoothstep(.0,.079,t)*(1.-smoothstep(.42,1.1,t)),aForm.w,aSeed.y);
}
`,Wb=`
uniform sampler2D uWave;
uniform float uReflected;
varying vec2 vUv;
varying vec3 vTint;
void main(){
 float u=vUv.y;
 float noise=texture2D(uWave,vec2(vTint.z+.031*vUv.x,.74*u),1.26).b;
 float clip=smoothstep(.18,.52,noise+.28*(1.-u));
 float alpha=vTint.x*smoothstep(.03,.34,u)*(1.-smoothstep(.79,1.,u));
 alpha*=clip*(1.-smoothstep(.21,.98,abs(vUv.x)));
 vec3 color=mix(vec3(.16,.485,.57),vec3(1.02,1.26,1.36),.12+.61*vTint.y+.23*u);
 gl_FragColor=vec4(color,alpha*.67*mix(1.,.55,uReflected));
}
`,qb=oh+`
uniform vec2 uScreen;
attribute vec4 aSeed;
attribute vec4 aForm;
varying vec2 vUv;
varying vec4 vDrop;
void main(){
 int i=int(aSeed.x);
 vec4 ring=uRipples[i],jet=uJets[i];
 float t=ring.z-aSeed.w;
 float mode=aSeed.y;
 if(t<0.||t>1.69||mode>1.5&&jet.z<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 vec2 ray=vec2(cos(aSeed.z),sin(aSeed.z));
 float entry=step(jet.z,0.);
 float mist=1.-step(.5,mode);
 float shed=step(1.5,mode);
 float up=aForm.y*jet.w*(1.+.17*entry);
 float release=max(0.,aSeed.w-.196)*shed;
 float age=t;
 vec2 direct=jet.xy*(.088+.126*(1.-entry)+.408*shed);
 vec2 speed=ray*aForm.z+direct;
 vec2 source=ring.xy+ray*(.044+.16*aForm.w)+jet.xy*(release-.038);
 float lift=ring.w+release*(jet.z-4.905*release);
 up+=shed*(1.81-6.52*release);
 vec2 xz=source+speed*((1.-exp(-.67*t))/.67);
 float y=lift+arc(age,up);
 float fade=smoothstep(.0,.057,t)*(1.-smoothstep(.46,1.48,t));
 fade*=smoothstep(-.13,.13,y-surface(xz));
 float radius=aForm.x*(1.+mist*age*1.58);
 vec4 eye=viewMatrix*vec4(xz.x,y,xz.y,1.);
 vec3 vel=mat3(viewMatrix)*vec3(speed.x*exp(-.67*t),up-9.81*t,speed.y*exp(-.67*t));
 vec2 screenVelocity=vel.xy+eye.xy*vel.z/max(.17,-eye.z);
 float pixel=max(.00001,-eye.z)/(uScreen.y*projectionMatrix[1][1]);
 vec2 dir=normalize(screenVelocity+vec2(.00001));
 vec2 perp=vec2(-dir.y,dir.x);
 float lengthwise=min(.058,.0056*length(screenVelocity))*(1.-mist);
 float size=max(pixel*1.04,radius);
 eye.xy+=perp*size*position.x+dir*position.y*(size+lengthwise);
 gl_Position=projectionMatrix*eye;
 float alpha=mix(.46+.50*aForm.w,.104,mist)*fade*min(1.,radius/pixel);
 vDrop=vec4(alpha,mist,aForm.w,t);
 vUv=position.xy;
}
`,Xb=`
uniform float uReflected;
uniform sampler2D uWave;
varying vec2 vUv;
varying vec4 vDrop;
void main(){
 float r=dot(vUv,vUv);
 if(r>1.)discard;
 float a=vDrop.x;
 vec3 c;
 if(vDrop.y>.5){
   float vapor=texture2D(uWave,vUv*.28+vDrop.z-vDrop.w*.053,1.31).b;
   a*=pow(1.-r,1.89)*(.46+1.09*vapor);
   c=vec3(.64,.994,1.08);
 }else{
   float rim=pow(r,1.85);
   float spec=pow(max(0.,1.-length(vUv+vec2(.21,.34))),4.);
   c=mix(vec3(.167,.485,.58),vec3(1.15,1.29,1.4),.21+.62*vDrop.z+.16*rim)+spec*1.73;
   a*=1.-smoothstep(.24,.99,r);
 }
 gl_FragColor=vec4(c,a*mix(1.,.48,uReflected));
}
`;function jd(s,t,e){let i=new Hn,n=[],r=[],a=[];for(let o=0;o<=t;o++)for(let c=0;c<=s;c++){let l=e?c/s*2-1:c/s,h=o/t,d=n.length/3;n.push(l,h,0),r.push(l,h),c&&o&&a.push(d-s-2,d-s-1,d,d,d-1,d-s-2)}return i.setAttribute("position",new Wt(n,3)),i.setAttribute("uv",new Wt(r,2)),i.setIndex(a),i}function Yd(s){let t=new Ki,e=Zt(62741),i=(r,a,o,c,l)=>{let h=[],d=[],f=(v,_,m,u,g,y,x,S)=>{h.push(v,_,m,u),d.push(g,y,x,S)};for(let v=0;v<6;v++)l(v,f);r.setAttribute("aSeed",new Re(new Float32Array(h),4)),r.setAttribute("aForm",new Re(new Float32Array(d),4)),r.instanceCount=h.length/4;let p=new he(r,Bt(s.g,a,o,{transparent:!0,forceSinglePass:!0,side:Qt,depthWrite:!1}));p.frustumCulled=!1,p.renderOrder=c,p.layers.enable(3),t.add(p)};i(jd(138,12,!1),Gb,Vb,6,(r,a)=>{a(r,0,0,0,Rt,4.18,2.18,.92),a(r,.49,1.32,.092,Rt,3.33,3.18,.61),a(r,.65,2.31,.158,Rt,4.86,1.03,.82)}),i(jd(1,11,!0),Hb,Wb,7,(r,a)=>{for(let o=0;o<74;o++)a(r,e(0,9),o*2.4,e(.008,.26),e(.019,.091),e(2.76,5.85),e(.46,3.37),e())});let n=new Hn().copy(new ke(2,2));return i(n,qb,Xb,8,(r,a)=>{for(let o=0;o<78;o++)a(r,0,e(0,Rt),e(.03,.32),e(.107,.325),e(1.95,4.86),e(.86,3.27),e());for(let o=0;o<1950;o++){let c=e(0,Rt),l=e(.57,4.17);a(r,1,c,e(0,.292),.0032+.022*e()**3,5.69-l*.56+e(-1.42,1.35),l,e())}if(r%2===0)for(let o=0;o<550;o++)a(r,2,e(0,Rt),e(.161,.523),e(.003,.0126),e(2.42,4.43),e(.11,1.35),e())}),t.visible=!1,s.scene.add(t),t}var lc=6.74,ch=13.5,hc=[{delay:2.04,reach:0,high:2.24,beam:16.2,size:2.99},{delay:2.48,reach:3.85,high:2.66,beam:18.1,size:3.19},{delay:2.84,reach:1.68,high:1.94,beam:15.2,size:2.54}];function Xs(s,t,e,i,n,r=K()){let a=hc[i],o=(n-a.delay)*ue/lc,c=n>a.delay+lc*.5,l=n-a.delay-(c?lc:0),h=e+a.reach+(1-st(o))*4.8,d=a.beam*H(o)+.28-i*.28,f=a.high*(c?.91:1)-4.905*l*l,p=f>=0?f:3.1*Math.tanh(f/3.1);return r.set(s.x+h*H(t)+d*st(t),p,s.z-h*st(t)+d*H(t))}function jb(s,t,e){let i=K();if(Math.hypot(s.x-148,s.z-11)>83)return!0;for(let n=0;n<3;n++)for(let r=0;r<=64;r++)if(Xs(s,t,e,n,ch*r/64,i),Ze(i.x,i.z)<1.35)return!1;return!0}var uc=class{constructor(t,e){this.o=t,this.sound=e,this.start=-100,this.elapsed=100,this.origin=K(),this.p=K(),this.dir=K(),this.tmp=K(),this.rings=t.g.uRipples.value,this.impacts=[],this.spray=Yd(t)}get active(){return this.elapsed<ch}stop(){this.start=-100,this.elapsed=100,this.spray.visible=!1,this.o.g.uFoaming.value=0}call(t,e){if(this.active||(this.origin.copy(t.pos),this.yaw=t.yaw,this.range=[10.85,8.25,13.5].find(i=>jb(this.origin,this.yaw,i)),!this.range))return!1;this.start=e,this.elapsed=0,this.impacts.length=0;for(let i=0;i<2;i++)for(let n=0;n<3;n++){let r=hc[n].delay+lc*i;for(let a of[-1,1]){let o=0,c=1.05,l=K();for(let f=0;f<12;f++){let p=(o+c)/2,v=r+p*a;Xs(this.origin,this.yaw,this.range,n,v,l),l.y>Gi(l.x,l.z,e+v)?o=p:c=p}let h=r+a*o;Xs(this.origin,this.yaw,this.range,n,h,l);let d=Xs(this.origin,this.yaw,this.range,n,h+.008).sub(Xs(this.origin,this.yaw,this.range,n,h-.008)).multiplyScalar(62.5);this.impacts.push({at:h,atPoint:l,velocity:d,scale:hc[n].size/2.99,played:!1,slot:n*2+(a===1?1:0)})}}return this.sound.event("call"),!0}update(t){if(!this.active)return;let e=this.elapsed=t-this.start;if(e>=ch||e<0){this.stop();return}let i=this.o;for(let r=0;r<3;r++){let a=hc[r],o=this.p,c=this.dir,l=(d,f)=>Xs(this.origin,this.yaw,this.range,r,d,f);l(e,o),l(e+.016,c).sub(l(e-.016,this.tmp)).normalize(),o.y-=_t(10.55,13.5,e)*4.15+(1-_t(0,.86,e))*2.9,i.g.uVisitors.value[r].set(o.x,o.y,o.z,a.size);let h=H(3.6*e+r*1.24)*.182;i.fauna.show("dolphin",o,c,a.size,h,r*1.64,.44+r*.19,t)}this.rings.forEach(r=>r.z=-10);let n=!1;for(let r of this.impacts){let a=e-r.at,o=r.atPoint;if(a<-.139||a>2.96)continue;let{velocity:c,slot:l,scale:h}=r;if(this.rings[l].set(o.x,o.z,a+.139,o.y),i.g.uJets.value[l].set(c.x,c.z,c.y,h),n=!0,a>-.064&&!r.played){r.played=!0;let d=(1-_t(8,49,i.cam.position.distanceTo(o)))*(i.lastAir?.17:.075);this.sound.source("splash","effects",d,1.14+.053*r.slot)}}this.spray.visible=n&&i.lastAir,i.g.uFoaming.value=this.spray.visible?1:0}};var Kd={1:[[0,0]],2:[[-.25,-.25],[.25,.25]],4:[[.125,.375],[-.375,.125],[.375,-.125],[-.125,-.375]],8:[[-.4375,.0625],[.3125,.1875],[-.0625,-.1875],[.0625,.4375],[-.3125,-.3125],[.1875,-.4375],[-.1875,.3125],[.4375,-.0625]]},dc=class{constructor(t,e){if(!t.hdr||!Kd[e])throw Error("Exposure requires floating-point render targets and 1, 2, 4 or 8 samples.");this.o=t,this.taps=Kd[e];let i={depthTest:!1,depthWrite:!1},n="uniform sampler2D t;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;";this.src=new xe(t.width,t.height,{depthBuffer:!1}),this.mix=new xe(t.width,t.height,{depthBuffer:!1,type:ni}),this.add=Bt({t:nt(this.src.texture)},wn,n+"gl_FragColor=vec4(c*c,1.);}",{...i,transparent:!0,blending:Ii}),this.finish=Bt({t:nt(this.mix.texture)},wn,n+"gl_FragColor=vec4(sqrt(c/"+e+".0),1.);}",i)}frame(t){let{o:e}=this,{renderer:i,width:n,height:r,post:a,cam:o}=e,c=(l,h)=>{i.setRenderTarget(l),a.quad.material=h,i.render(a.quad,a.cam)};a.output=this.src;try{for(let[l,[h,d]]of this.taps.entries())o.setViewOffset(n,r,h,d,n,r),t(l),i.autoClear=l===0,c(this.mix,this.add),i.autoClear=!0;c(null,this.finish)}finally{a.output=null,a.quad.material=a.finish,i.autoClear=!0,o.clearViewOffset()}}dispose(){for(let t of[this.src,this.mix,this.add,this.finish])t.dispose()}};var Ne=[{region:0,name:"\u521D\u9E23",pos:[1.56,-12.85,-17.6],line:"\u7B2C\u4E00\u58F0\u4ECE\u77F3\u9699\u91CC\u4F20\u6765\u3002\u5C0F\u9CB8\u8BB0\u4F4F\u4E86\u8FD9\u7247\u73CA\u745A\u7684\u989C\u8272\u3002"},{region:2,name:"\u4E58\u6D41",pos:[2.1,-9.8,-105],line:"\u9E70\u9CD0\u8FCE\u7740\u592A\u9633\u6ED1\u7FD4\uFF0C\u5728\u6C34\u9762\u4E0B\u6295\u51FA\u4E00\u53CC\u7FC5\u8180\u3002"},{region:4,name:"\u661F\u706F",pos:[-2.26,-28.2,-186],line:"\u6C34\u6BCD\u4EAE\u8D77\u7684\u65F6\u5019\uFF0C\u6DF1\u6D77\u4E5F\u6709\u81EA\u5DF1\u7684\u661F\u7A7A\u3002"},{region:9,name:"\u661F\u56FE",pos:[99,-19.82,-174.8],line:"\u9CB8\u9CA8\u80CC\u4E0A\u7684\u661F\u70B9\u6162\u6162\u6E38\u8FDC\uFF0C\u6D77\u6D41\u9001\u6765\u719F\u6089\u7684\u4F4E\u97F3\u3002"},{region:7,name:"\u6F6E\u949F",pos:[88,-19.36,-68],line:"\u6C89\u6CA1\u7684\u77F3\u73AF\u91CC\uFF0C\u53E4\u8001\u7684\u6F6E\u58F0\u8FD8\u5728\u4E00\u5708\u5708\u56DE\u8361\u3002"},{region:10,name:"\u9010\u6D6A",pos:[68.5,-4.43,31],line:"\u6D77\u8C5A\u8DC3\u5165\u767D\u6C99\u4E0A\u65B9\u7684\u5149\u91CC\u3002\u8FD9\u4E00\u6B21\uFF0C\u5C0F\u9CB8\u542C\u89C1\u4E86\u56DE\u7B54\u3002"},{region:6,name:"\u5F52\u9014",pos:[-84.46,-11.42,-35.8],line:"\u6D77\u85FB\u671D\u540C\u4E00\u4E2A\u65B9\u5411\u5F2F\u4E0B\u8170\u3002\u6CBF\u7740\u6B4C\u58F0\u53BB\u627E\u9CB8\u7FA4\u5427\u3002"}],hs=s=>Ne.findIndex(t=>t.region===s);function Hr(s,t){let e=1/0,i=-1;return Ne.forEach((n,r)=>{if(t.notes.includes(r))return;let[a,o,c]=n.pos,l=Math.hypot(s.x-a,s.y-o,s.z-c);l<e&&(e=l,i=r)}),[i,e]}var Yb=`
varying vec3 vN,vPos;varying vec2 vUv;
void main(){
 vN=normalize(mat3(modelMatrix)*normal);
 vPos=(modelMatrix*vec4(position,1.)).xyz;
 vUv=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,Kb=ge+`
uniform float uNearness;
varying vec3 vN,vPos;varying vec2 vUv;
void main(){
 vec3 view=normalize(uEye-vPos);
 float fres=1.-SAT(abs(dot(view,normalize(vN))));
 float pearl=pow(SAT(dot(view,vN)),6.);
 float hue=texture2D(uWave,vec2(vUv.x,vUv.y*.268)+uT*.027).b;
 vec3 gold=mix(vec3(2.24,.92,.15),vec3(.43,1.36,1.56),smoothstep(.24,.82,hue));
 vec3 c=gold*(.35+.81*pearl+fres*fres)*uNearness;
 c+=vec3(1.28,.99,.67)*pow(pearl,4.);
 gl_FragColor=vec4(fogged(c,vPos),.96);
}`,Jb=`
uniform float uT,uNearness;
uniform vec2 uScreen;
attribute vec4 seed;
varying vec2 vFog;
void main(){
 float phase=uT*1.7+seed.x*25.+seed.y*3.;
 float theta=seed.y*6.2832+uT*.52;
 float radius=seed.w<.5?.39+seed.z*.074:.25+seed.z*.61;
 vec3 p;
 if(seed.w<.5){
   p=vec3(radius*cos(theta),.19*sin(2.*theta+uT*.57)+seed.x*.035,radius*sin(theta));
 }else{
   float age=fract(seed.x+uT*.14);
   p=vec3(radius*cos(theta),age*2.-1.,radius*sin(theta))*(.65+.21*sin(phase));
 }
 vec4 q=modelViewMatrix*vec4(p,1.);
 float dist=-q.z;
 gl_PointSize=clamp(uScreen.y*(.021+seed.z*.017)/max(.1,dist),1.,34.);
 gl_Position=projectionMatrix*q;
 vFog=vec2((.58+.42*cos(phase))*uNearness*(1.-smoothstep(13.,41.,dist)),seed.z);
}`,$b=`
varying vec2 vFog;
void main(){
 float d=length(gl_PointCoord-.5);
 float gain=exp(-d*d*19.)*(1.-smoothstep(.31,.5,d));
 gl_FragColor=vec4(mix(vec3(1.3,.52,.064),vec3(1.36,1.2,.56),vFog.y)*vFog.x*gain,1.);
}`,fc=class{constructor(t){this.o=t,this.collected=new Set,this.active=!1,this.burst=-1,this.at=-20;let e=Zt(5853),i=new Ee,n=[];for(let a=0;a<296;a++)n.push(e(),e(),e(),a<149?0:1);i.setAttribute("position",new Wt(new Float32Array(296*3),3)),i.setAttribute("seed",new Wt(n,4));let r=new xr(.232,32,16);this.orbs=Ne.map(a=>{let o={...t.g,uNearness:nt(1)},c=new he(r,Bt(o,Yb,Kb)),l=new is(i,Bt(o,Jb,$b,{transparent:!0,blending:Ii,depthWrite:!1}));return l.renderOrder=6,l.frustumCulled=!1,c.add(l),t.scene.add(c),c.position.fromArray(a.pos),c})}animate(t){this.burst=t,this.at=this.o.time}update(t){let e=this.o.cam.position;this.orbs.forEach((i,n)=>{let r=t-this.at,a=this.burst===n&&r>=0&&r<1.43,o=i.position.distanceTo(e);if(i.visible=this.active&&o<43&&(!this.collected.has(n)||a),!i.visible)return;i.position.y=Ne[n].pos[1]+H(t*1.76+n)*.143,i.rotation.y=t*.54;let c=a?Math.max(.009,1-r*1.08):1,l=.98+.067*st(3.11*t);i.scale.setScalar(c*(o>15?1.34:1.11)*l),i.children[0].scale.setScalar(a?(1+r*3.27)/c:1),i.material.uniforms.uNearness.value=a?2.53*(1-_t(.19,1.27,r)):_t(43,21,o)*1.07})}};var $d="pelagia-journey-v1",Zb={quality:"auto",volume:85,env:78,music:62,mute:!1,head:!0,follow:!1,tilt:!0,look:100,invert:!1,reticle:!1,quiet:!1},Jd=(s,t)=>Array.isArray(s)?[...new Set(s.filter(e=>Number.isInteger(e)&&e>=0&&e<t))]:[];function pc(s){let t=s&&typeof s=="object"?s:{},e={...Zb};for(let a of["mute","head","follow","tilt","invert","reticle","quiet"])typeof t.prefs?.[a]=="boolean"&&(e[a]=t.prefs[a]);for(let a of["volume","env","music","look"])Number.isFinite(t.prefs?.[a])&&(e[a]=Pt(t.prefs[a],a==="look"?30:0,a==="look"?210:100));["auto","low","mid","high"].includes(t.prefs?.quality)&&(e.quality=t.prefs.quality);let i=Array.isArray(t.last)&&t.last.length===5&&t.last.every(Number.isFinite)&&Math.abs(t.last[0])<=230&&Math.abs(t.last[2]+84)<=267&&t.last[1]>-130&&t.last[1]<4?[...t.last]:null,n=Jd(t.notes,Ne.length),r=Array.isArray(t.log)?[...new Set(t.log.filter(a=>typeof a=="string"&&Object.hasOwn(wi,a)))]:[];return{prefs:e,last:i,notes:n,log:r,visited:Jd(t.visited,De.length),complete:!!t.complete&&n.length===Ne.length,distance:Number.isFinite(t.distance)?Pt(t.distance,0,1e8):0,seconds:Number.isFinite(t.seconds)?Pt(t.seconds,0,1e8):0}}function Zd(){try{return pc(JSON.parse(localStorage.getItem($d)))}catch{return pc(null)}}function Qd(s){try{return localStorage.setItem($d,JSON.stringify(s)),!0}catch{return!1}}var us=(s,t,e,i=.19)=>s.setTargetAtTime(t,e.currentTime,i),mc=class{constructor(t){this.prefs=t,this.buffers={},this.buses={},this.loops={},this.whaleAt=-100,this.gullAt=-40,this.air=!1,this.elapsed=0,this.musicTime=0,this.keys=["tide","whale","depth","surface","splash","gulls"]}async prime(){let t=window.PELAGIA.files;this.sources={},await Promise.all(this.keys.map(async e=>{try{let i=await fetch(t[e+".mp3"]);this.sources[e]=await i.arrayBuffer(),this.ctx&&await this.decode(e)}catch{console.warn("Audio unavailable",e)}}))}async decode(t){if(this.buffers[t]||!this.sources[t]||!this.ctx)return;let e=this.sources[t];this.sources[t]=null;try{this.buffers[t]=await this.ctx.decodeAudioData(e),t==="tide"&&this.loop(t,"music",this.musicTime),(t==="surface"||t==="depth")&&this.loop(t,t)}catch(i){console.warn("Audio decoder",t,i.message)}}start(){if(!window.AudioContext&&!window.webkitAudioContext)return;if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let t=this.ctx=new(window.AudioContext||window.webkitAudioContext),e=t.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=14,e.ratio.value=4,e.attack.value=.006,e.release.value=.23,e.connect(t.destination);for(let i of["main","music","effects","depth","surface","calls"]){let n=this.buses[i]=t.createGain();n.gain.value=0,n.connect(i==="main"?e:i==="effects"||i==="music"?this.buses.main:this.buses.effects)}for(let i of this.keys)this.decode(i);this.apply(),t.resume().catch(()=>{})}apply(){if(!this.ctx)return;let t=this.ctx,e=this.prefs;us(this.buses.main.gain,e.mute?0:e.volume/100,t,.08),us(this.buses.music.gain,e.music/100*.85,t),us(this.buses.effects.gain,e.env/100,t)}source(t,e,i,n=1,r=!1,a=0,o=0){if(!this.ctx||!this.buffers[t])return;let c=this.ctx,l=c.createBufferSource(),h=c.createGain();return l.buffer=this.buffers[t],l.playbackRate.value=n,l.loop=r,h.gain.value=i,l.connect(h),h.connect(this.buses[e]),l.start(c.currentTime+o,a%l.buffer.duration),{s:l,b:h}}loop(t,e,i=0){this.stopLoop(t),this.loops[t]=this.source(t,e,1,1,!0,i)}stopLoop(t){let e=this.loops[t];if(e){let i=this.ctx;e.b.gain.setTargetAtTime(0,i.currentTime,.056),e.s.stop(i.currentTime+.38),delete this.loops[t]}}seek(t){this.musicTime=t,this.ctx&&this.buffers.tide&&this.loop("tide","music",t)}event(t,e=0){if(!this.ctx)return;let i=this.ctx,n=(r,a=.06,o=1.7,c=0,l=1,h="effects")=>{let d=i.currentTime+c,f=i.createOscillator(),p=i.createGain(),v=440*2**((r-69)/12);f.frequency.setValueAtTime(v,d),f.frequency.exponentialRampToValueAtTime(v*l,d+o),p.gain.setValueAtTime(1e-4,d),p.gain.exponentialRampToValueAtTime(a,d+.021),p.gain.exponentialRampToValueAtTime(1e-4,d+o),f.connect(p),p.connect(this.buses[h]),f.start(d),f.stop(d+o+.02)};if(t==="ping")n(50,.085,1.8,0,1.014),n(74,.054,1.4,0,.994),n(74,.023,1.35,.257,.998),n(86,.009,1,.461);else if(t==="call"){n(46,.117,3.24,0,1.27),n(58,.074,2.6,.045,1.21);for(let[r,a]of[[.86,1430],[1.07,1730]]){let o=i.createOscillator(),c=i.createGain(),l=i.currentTime+r;o.frequency.setValueAtTime(a,l),o.frequency.exponentialRampToValueAtTime(a*1.44,l+.128),o.frequency.exponentialRampToValueAtTime(a*1.12,l+.304),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(.023,l+.082),c.gain.exponentialRampToValueAtTime(1e-4,l+.329),o.connect(c),c.connect(this.buses.effects),o.start(l),o.stop(l+.37)}}else if(t==="found")n(78,.043,.79),n(81,.022,.77,.13),n(86,.016,1.29,.19);else if(t==="note"||t==="complete"){let r=[62,69,71,76,74,78,81],a=t==="complete"?r:[r[e%7],r[(e+2)%7]+12];for(let o=0;o<a.length;o++){let c=a[o];n(c,.072,3.1,o*.279),n(c-12,.039,3.5,o*.279+.043,1.004),n(c+12,.014,1.78,o*.279+.21)}}else t==="open"?(n(74,.021,.28),n(81,.019,.4,.043)):t==="click"?(n(69,.019,.21),n(76,.009,.31,.021)):t==="photo"?(n(83,.029,.09),n(65,.032,.12,.073)):t==="whale"&&(this.source("whale","calls",.94,.96),this.whaleAt=this.elapsed)}visible(t){this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}update(t,e){if(!this.ctx)return;let i=this.ctx,n=e.o,r=n.cam.position,a=this.buses;this.elapsed+=t;let o=n.lastAir,c=_t(-10,-50,r.y),l=1-_t(15,91,Math.hypot(r.x+105,r.z+159)),h=e.panel?.kind?.length>0,d=h?.39:1;o!==this.air&&e.mode!=="home"&&(this.air=o,this.source("splash","effects",o?.43:.32,o?1.05:.65)),o&&this.elapsed-this.gullAt>32&&(this.gullAt=this.elapsed,this.source("gulls","effects",.27,.96,!1,0,.34)),!o&&e.mode!=="home"&&this.elapsed-this.whaleAt>Math.max(32,51-l*21)&&this.event("whale"),this.musicTime=(this.musicTime+t)%120,us(a.depth.gain,o?.02:d*(.213+.091*c+.17*n.g.uSwim.value),i,.22),us(a.surface.gain,o?.385*d:.002,i,.26),us(a.calls.gain,o?0:d*(.146+.13*l),i),us(a.music.gain,this.prefs.music/100*(e.tourPaused||e.scrubbing||e.guided&&h?0:h?.44:e.mode==="home"?.52:.816),i)}};var hh=(s,t)=>[(s+169)/338,(t+256)/337],tf=(s,t)=>{let[e,i]=hh(s,t);return"left:"+Pt(e*100,2.5,97.5)+"%;top:"+Pt(i*100,3,97)+"%"},lh;function Qb(){let s=document.createElement("canvas"),t=s.getContext("2d"),e=s.width=s.height=660,i=t.createImageData(e,e),n=i.data,r=Zt(342),a=new Float32Array(e*e);for(let o=0,c=0;o<e;o++){let l=o/e*337-256;for(let h=0;h<e;h++,c++){let d=h/e*338-169;a[c]=-Math.max(de(d,l),d>92&&l>-58?Hi(d,l):-150)}}for(let o=0,c=0;o<e;o++)for(let l=0;l<e;l++,c++){let h=a[c],d=_t(80,8,h),f=Pt(((a[c-e]??h)+(a[c-1]??h)-2*h)*.74,-1,1),p=Math.abs(h/5-Math.round(h/5)),v=_t(.053,.012,p)*(.54+.41*d),_=(.52+.48*f)*d*d,m=r(-1.63,1.63);if(n[c*4]=5+7*d+9*_+v*36+m,n[c*4+1]=24+36*d+33*_+v*38+m,n[c*4+2]=40+33*d+27*_+v*36+m,h<1.5){let u=_t(0,-3,h);n[c*4]=136-71*u+m,n[c*4+1]=151-35*u+m,n[c*4+2]=119-32*u+m}n[c*4+3]=255}t.putImageData(i,0,0),t.strokeStyle="#b8f0e922",t.lineWidth=1,t.fillStyle="#c6f6ea55";for(let o=0;o<=e;o+=e/10){t.fillRect(o,0,.45,e),t.fillRect(0,o,e,.45);for(let c=0;c<=e;c+=e/10)t.fillRect(o-1,c-1,2,2)}t.beginPath();for(let o=1;o<6;o++){let c=o*e/10;t.moveTo(e*.5+c,.5*e),t.arc(e*.5,.5*e,c,0,Rt)}t.stroke(),t.setLineDash([3.5,6]),t.strokeStyle="#f4dfafcc",t.lineWidth=2,t.beginPath();for(let o=0;o<=60;o+=.5){let[c,l,h]=Hs(o),[d,f]=hh(c,h);t.lineTo(e*d,e*f)}return t.stroke(),s}function ef(s,t,e){let i=t.record;lh||(lh=Qb()),s.appendChild(lh);let n='<span class="north">N<svg width="20" height="32" viewBox="0 0 20 32"><path d="M10 0 19 29 10 23 1 29Z" fill="none" stroke="currentColor"/><path d="M10 0 10 23 1 29Z" fill="currentColor"/></svg></span>';for(let o=0;o<De.length;o++){let{pos:[c,l,h],name:d}=De[o],f=i.visited.includes(o),p=hs(o)>=0&&!i.notes.includes(hs(o)),v=[1,4,7,9,10,11].includes(o);n+=`<button data-do="map" data-n="${o}" class="spot ${v?"left":""} ${f?"visited":""} ${o===e?"picked":""}" style="${tf(c,h)}" aria-label="${d}" aria-pressed="${o===e}"><i></i><span>${d}${p?Kt("note",14):""}</span></button>`}let r=t.mode!=="home"||i.last,a=t.mode==="home"?i.last:t.pose;if(r){let[o,c,l,h]=a,[d,f]=hh(o,l);n+=`<div class="here" style="${tf(o,l)};transform:translate(-50%,-50%) rotate(${h}deg)" aria-label="\u5F53\u524D\u4F4D\u7F6E"><svg width="27" height="27" viewBox="-14 -14 28 28"><path d="M0 -11 -7 9 0 5 7 9Z" fill="#abffef" stroke="#073341" stroke-width="1.5"/></svg></div>`,(d<0||f<0||d>1||f>1)&&(n+='<div class="offchart">\u5F53\u524D\u4F4D\u7F6E\u5728\u6D77\u56FE\u8303\u56F4\u5916</div>')}s.insertAdjacentHTML("beforeend",n)}var gc=class{constructor(t){this.o=t,this.scene=new es,this.meshes={},this.cam=new Ve(34,1,.08,28),this.cam.position.z=4,this.r=new ks({antialias:!0,alpha:!0}),this.r.setClearColor(0,0),this.canvas=this.r.domElement,this.canvas.ariaLabel="\u62D6\u52A8\u65CB\u8F6C\u751F\u7269\uFF0C\u6EDA\u8F6E\u7F29\u653E",this.transform=new Ie;let e=this.canvas;e.onpointerdown=i=>{this.drag=i.pointerId,this.x=i.clientX,this.y=i.clientY,e.setPointerCapture(i.pointerId)},e.onpointermove=i=>{i.pointerId===this.drag&&(this.yaw+=(i.clientX-this.x)*.014,this.tilt=Pt(this.tilt+(i.clientY-this.y)*.013,-1.5,1.5),this.x=i.clientX,this.y=i.clientY)},e.onlostpointercapture=()=>{this.drag=null},e.onwheel=i=>{i.preventDefault(),this.zoom=Pt(this.zoom-i.deltaY*.0013,.64,1.8)},e.ondblclick=()=>this.orient()}orient(){this.yaw=this.flat?-.5:-1.12,this.tilt=this.flat?.71:this.id==="turtle"?.34:this.id==="whale"?-.18:.129,this.zoom=1}build(t){let e=t==="jelly",i=e?this.o.parts.find(l=>l instanceof Vs).batches[0]:this.o.fauna.groups[t][0],n=i.material,r={...n.uniforms,uEye:nt(this.cam.position),uShadowMix:nt(0),uShadow:nt(null),uSun:nt(K(-.485,.78,.393).normalize()),uT:nt(0),uCaustic:nt(null),uKelps:nt(0),uTrench:nt(0),uGlow:nt(.16),uPulse:nt(new le(0,0,0,-100))},a=e?n.fragmentShader.replace("vec4(clamp(rgb,0.,5.),1.)","vec4(sqrt(max(vec3(0.),rgb))*.66,clamp(emission,0.,.64))"):n.fragmentShader.replace("vec4(fogged(light,vPos),1.)","vec4(sqrt(max(vec3(0.),light*1.24)),1.)"),o=Bt(r,n.vertexShader,a,{side:Qt,defines:{...n.defines},vertexColors:e,depthWrite:!e,transparent:e,forceSinglePass:!0,blending:e?Ii:Wn,premultipliedAlpha:e}),c=new ei(i.geometry,o,1);return c.instanceColor=new Re(new Float32Array(e?[.55,.39,1.91]:[.3,.63,0]),3),c.frustumCulled=!1,this.scene.add(c),c}show(t,e){this.mesh&&(this.mesh.visible=!1),this.id=t,this.flat=["ray","manta"].includes(t),this.orient(),this.mesh=this.meshes[t]??=this.build(t),this.mesh.visible=!0,this.slot=e,e.append(this.canvas),this.last=0,this.draw(performance.now())}draw(t){if(!this.canvas.isConnected||t-this.last<23)return;this.last=t;let e=this.slot.clientWidth,i=this.slot.clientHeight,n=Math.min(2,Math.max(1.35,devicePixelRatio*this.slot.getBoundingClientRect().width/Math.max(e,1)));if(!e||!i)return;let r=Math.floor(e*n),a=Math.floor(i*n);(this.canvas.width!==r||this.canvas.height!==a)&&(this.r.setSize(r,a,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix());let o=t*.001,c=this.transform,l=this.id,h=l==="jelly",d=h?.74:this.flat?.98:l==="turtle"?.9:l==="whale"?1.48:["shark","dolphin","silver"].includes(l)?1.63:["idol","lion"].includes(l)?1.09:1.29,f=Math.min(d,this.cam.aspect*(h?.83:.91));c.position.set(0,(h?.29:l==="whale"||l==="turtle"?.097:0)+.043*H(o*.95),0),c.rotation.set(this.tilt+.042*st(o*.58),this.yaw+.12*H(o*.42),.018*H(o*1.55),"XYZ"),c.scale.setScalar(this.zoom*f),c.updateMatrix();let p=this.mesh;p.setMatrixAt(0,c.matrix),p.instanceMatrix.needsUpdate=!0,p.material.uniforms.uT.value=o*.71,this.r.render(this.scene,this.cam)}};var Wr=s=>String(s).padStart(2,"0"),tx=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Ti=(s,t,e,i="",n=null)=>`<button type="button" class="act ${i}" data-do="${s}" ${n!=null?'data-n="'+n+'"':""}>${e?Kt(e,19):""}<span>${t}</span></button>`,En=(s,t,e,i="")=>`<button type="button" class="entry" data-do="${s}">${Kt(e,19)}<span>${t}</span>${i?" <kbd>"+i+"</kbd>":Kt("right",16)}</button>`,uh={pause:["\u6682\u505C","PAUSED"],settings:["\u8BBE\u7F6E","PREFERENCES"],help:["\u64CD\u4F5C\u6307\u5357","CONTROLS"],credits:["\u5236\u4F5C\u4E0E\u8BB8\u53EF","CREDITS"],reset:["\u91CD\u7F6E\u65C5\u7A0B","RESET PROGRESS"]},nf=[["map","\u6D77\u56FE"],["atlas","\u751F\u7269\u56FE\u9274"],["song","\u9CB8\u6B4C"]],ex=s=>{let t=sc("back","\u8FD4\u56DE","close","","Esc");if(!uh[s])return`<header class="tabbar"><nav>${nf.map(([n,r])=>`<button class="tab ${n===s?"selected":""}" data-do="${n}" aria-pressed="${n===s}">${Kt(n==="song"?"note":n,19)}${r}</button>`).join("")}</nav>${t}</header>`;let[e,i]=uh[s];return`<header class="tabbar"><div class="panel-title"><h2>${e}</h2><small>${i}</small></div>${t}</header>`};function ix(s,t){let e=De[t],i=hs(t),n=i>=0&&s.record.notes.includes(i),r=i===-1?"":`<span class="echo-status ${n?"lit":""}">${Kt(n?"check":"note",15)}\u56DE\u58F0 \xB7 ${Ne[i].name}${n?"\u3000\u5DF2\u6536\u96C6":""}</span>`;return`<div class="map-layout">
    <div class="map-left">
     <div id="chart"></div>
     <div class="map-caption"><span><i class="tiny-ring"></i> \u5DF2\u63A2\u7D22 ${s.record.visited.length} / ${De.length}</span><span>${Kt("note",16)} \u56DE\u58F0</span><span><i class="dash"></i> \u5DE1\u6E38\u822A\u7EBF</span></div>
    </div>
    <div class="map-right">
     <div class="map-pic place-${t}" aria-hidden="true"></div>
     <div class="map-copy">
      <small>${Wr(t+1)}\u3000${e.en}</small>
      <h3>${e.name}</h3>
      <p>${e.detail}</p>
      <div class="region-stats"><span>${Kt("wave",16)} ${t===5||t===11?"\u6D77\u9762":"\u6C34\u6DF1 "+Math.round(-e.to[1])+" m"}</span>${r}</div>
     </div>
     <div class="actions">
      ${Ti("travel","\u5FEB\u901F\u62B5\u8FBE","fast","bright",t)}${Ti("pin",s.target?.region===t?"\u91CD\u65B0\u6807\u8BB0":"\u6807\u8BB0","pin","",t)}
     </div>
     ${t<Xn.length?Ti("jump","\u4ECE\u8FD9\u91CC\u5DE1\u6E38\u3000"+Gr(Xn[t]),"play","link",Xn[t]):""}
    </div>
 </div>`}var bc=Object.keys(wi);function nx(s,t){let e=s.record.log,i=wi[t],n=e.includes(t);return`<div class="book-layout">
  <div class="book-index">
   <div class="book-count">\u5DF2\u8BB0\u5F55 <strong>${Wr(e.length)} <em>/ ${bc.length}</em></strong></div>
   <div class="index-list">${bc.map((r,a)=>`<button data-do="atlas" data-n="${r}" class="${r===t?"selected":""} ${e.includes(r)?"lit":""}"><span>${Wr(a+1)}</span>${wi[r].title}${Kt(e.includes(r)?"check":"sonar",16)}</button>`).join("")}</div>
  </div>
  <div class="specimen">
    <div class="turntable"><div id="viewer"></div><span class="rotate-prompt">\u62D6\u52A8\u65CB\u8F6C</span></div>
    <div class="spec-text">
     <div><small>NO. ${Wr(bc.indexOf(t)+1)}\u3000 /\u3000${n?"\u5DF2\u8BB0\u5F55":"\u7B49\u5F85\u8046\u542C"}</small>
      <h3>${i.title}</h3></div>
     ${Ti("travel",De[i.area].name,"pin","",i.area)}
     <p>${i.tip}</p>
     <div class="muted">${Kt("sonar",17)} \u5728\u9644\u8FD1\u53D1\u51FA\u58F0\u5450\uFF0C\u5373\u53EF\u8BB0\u5F55\u751F\u7269</div>
    </div>
  </div>
 </div>`}function sx(s,t){let e=s.record.notes,i=e.length===Ne.length,n=Ne[t],r=e.includes(t);return`<div class="song-layout">
  <div class="melody">
   <div class="stars">${Br}</div>
   <small>${i?"THE REUNION":"SONG OF THE SEA"}</small>
   <h3>${i?"\u4E0E\u9CB8\u7FA4\u91CD\u9022":"\u5BFB\u627E\u9CB8\u6B4C"}</h3>
   <p>${i?"\u4E03\u6BB5\u56DE\u58F0\u5DF2\u6C47\u6210\u5B8C\u6574\u7684\u65CB\u5F8B\u3002\u8DDF\u968F\u5EA7\u5934\u9CB8\uFF0C\u6E38\u5411\u6DF1\u6E7E\u3002":"\u8DDF\u968F\u91D1\u8272\u822A\u6807\u9760\u8FD1\u5149\u7403\uFF0C\u5728\u516D\u7C73\u5185\u53D1\u51FA\u58F0\u5450\u3002\u96C6\u9F50\u4E03\u6BB5\u56DE\u58F0\uFF0C\u89E3\u9501\u9CB8\u7FA4\u4F34\u6E38\u3002"}</p>
   <div class="stave">${Ne.map((a,o)=>`<button class="tone ${e.includes(o)?"lit":""} ${o===t?"selected":""}" data-do="song" data-n="${o}" aria-label="${a.name}">${Kt("diamond",21)}</button>`).join("")}</div>
   ${i?Ti("pod","\u9CB8\u7FA4\u4F34\u6E38\u300000:32","play","bright"):`<div class="score-number">${e.length} <em>/ 7</em></div>`}
  </div>
  <div class="lyrics">
    <div class="verse-list">${Ne.map((a,o)=>`<button data-do="song" data-n="${o}" class="${e.includes(o)?"lit":""} ${o===t?"selected":""}"><span>${Wr(o+1)}</span><strong>${a.name}</strong><span>${De[a.region].name}</span>${Kt(e.includes(o)?"note":"diamond",18)}</button>`).join("")}</div>
    <div class="verse-footer">
     <p>${r?n.line:"\u5728"+De[n.region].name+"\u5BFB\u627E\u300C"+n.name+"\u300D\u7684\u56DE\u58F0\u3002"}</p>
     <div class="actions">${Ti("travel","\u5FEB\u901F\u62B5\u8FBE","fast",r?"":"bright",n.region)}
     ${r?Ti("tone","\u91CD\u542C","note","",t):Ti("pin","\u6807\u8BB0\u56DE\u58F0","pin","",n.region)}</div>
    </div>
  </div>
 </div>`}var ds=(s,t,e,i=!1)=>`<label class="row"><span>${e}</span><input type="checkbox" role="switch" data-pref="${t}" ${i?"data-invert":""} ${s.prefs[t]!==i?"checked":""}></label>`,vc=(s,t,e,i=0,n=100)=>`<label class="row"><span>${e}</span><input data-pref="${t}" type="range" min="${i}" max="${n}" value="${s.prefs[t]}"><output>${s.prefs[t]}%</output></label>`;function rx(s){let t=s.record,e=s.prefs.quality;return`<div class="option-panes">
   <section><h4>\u753B\u9762</h4>
    <div class="choices">${Object.entries({auto:"\u81EA\u52A8",low:"\u6D41\u7545",mid:"\u6807\u51C6",high:"\u6781\u81F4"}).map(([i,n])=>`<button data-quality="${i}" aria-pressed="${i===e}">${n}</button>`).join("")}</div>
    <div id="render-stat"></div>
    ${ds(s,"follow","\u8DDF\u968F\u5C0F\u9CB8\u6E38\u52A8")}
    ${ds(s,"head","\u7B2C\u4E00\u89C6\u89D2\u663E\u793A\u9CB8\u5934")}
    ${ds(s,"tilt","\u6E38\u52A8\u65F6\u955C\u5934\u8D77\u4F0F")}
    ${ds(s,"reticle","\u663E\u793A\u4E2D\u5FC3\u70B9")}
    ${ds(s,"quiet","\u6307\u5F15\u9644\u8FD1\u7684\u56DE\u58F0",!0)}
   </section>
   <section><h4>\u58F0\u97F3</h4>
    ${ds(s,"mute","\u5F00\u542F\u58F0\u97F3",!0)}
    ${vc(s,"volume","\u4E3B\u97F3\u91CF")}
    ${vc(s,"music","\u97F3\u4E50")}
    ${vc(s,"env","\u73AF\u5883\u4E0E\u97F3\u6548")}
    <h4>\u63A7\u5236</h4>
    ${vc(s,"look","\u89C6\u89D2\u7075\u654F\u5EA6",30,210)}
    ${ds(s,"invert","\u53CD\u8F6C\u7EB5\u5411\u89C6\u89D2")}
   </section>
 </div>
 <footer class="option-footer">${Ti("help","\u64CD\u4F5C\u6307\u5357","help","link")}${Ti("credits","\u5236\u4F5C\u4E0E\u8BB8\u53EF",null,"link")}${Ti("reset","\u91CD\u7F6E\u65C5\u7A0B",null,"link")}</footer>`}function ax(s){return`<div class="pause-wrap">
   ${Ti("resume","\u7EE7\u7EED","play","bright")}
   ${s.guided?En("take","\u63A5\u7BA1\u6E38\u52A8","compass"):En("tour","\u91CD\u6E29\u5DE1\u6E38","film","T")}
   ${s.free?En("head","\u5207\u6362\u89C6\u89D2","eye","V"):""}
   ${En("map","\u6D77\u56FE","map","M")}
   ${En("atlas","\u751F\u7269\u56FE\u9274","atlas","J")}
   ${En("song","\u9CB8\u6B4C\u3000"+s.record.notes.length+" / 7","note")}
   ${En("settings","\u8BBE\u7F6E","gear")}
   ${En("help","\u64CD\u4F5C\u6307\u5357","help")}
   ${En("home","\u8FD4\u56DE\u4E3B\u83DC\u5355","home")}
   <div class="muted">${s.lastSaveOK?"\u65C5\u7A0B\u5DF2\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u673A":"\u672C\u6B21\u65C5\u7A0B\u672A\u5B58\u6863"}\u3000\xB7\u3000${Math.round(s.record.distance)} m</div>
 </div>`}function ox(){return`<div class="help-page"><div class="keys">${[["W A S D","\u524D\u540E\u5DE6\u53F3\u6E38\u52A8"],["\u79FB\u52A8\u9F20\u6807 / \u65B9\u5411\u952E","\u8F6C\u52A8\u89C6\u89D2"],["\u7A7A\u683C / C","\u4E0A\u6D6E / \u4E0B\u6F5C"],["Shift","\u52A0\u901F\u6E38\u52A8"],["R","\u81EA\u52A8\u524D\u6E38"],["\u53CC\u51FB / L","\u9501\u5B9A\u9F20\u6807"],["E / \u53F3\u952E","\u58F0\u5450\u4E0E\u6536\u96C6\u56DE\u58F0"],["X","\u53D6\u6D88\u822A\u6807\u6216\u5207\u6362\u6307\u5F15"],["M / J","\u6D77\u56FE / \u751F\u7269\u56FE\u9274"],["T / B","\u5DE1\u6E38 / \u6682\u505C\u5DE1\u6E38"],["P / Enter","\u62CD\u7167\u6A21\u5F0F / \u4FDD\u5B58\u7167\u7247"],["H / V","\u9690\u85CF\u754C\u9762 / \u5207\u6362\u89C6\u89D2"],["F / K","\u5168\u5C4F / \u9759\u97F3"],["Esc","\u6682\u505C\u6216\u8FD4\u56DE"]].map(([t,e])=>`<div><kbd>${t}</kbd>${e}</div>`).join("")}</div>
 <p>\u79FB\u52A8\u9F20\u6807\u5373\u53EF\u73AF\u89C6\u3002\u6309\u4F4F Alt \u53EF\u6682\u505C\u8F6C\u5411\uFF0C\u65B9\u4FBF\u70B9\u51FB\u754C\u9762\u3002\u6309 L \u53EF\u8FDE\u7EED\u8F6C\u8EAB\uFF0C\u6309 Esc \u91CA\u653E\u9F20\u6807\u3002</p>
 <p>\u89E6\u5C4F\u65F6\u7528\u5DE6\u4FA7\u6447\u6746\u6E38\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u8F6C\u5411\u3002\u53F3\u4E0B\u65B9\u63A7\u5236\u4E0A\u6D6E\u548C\u4E0B\u6F5C\uFF0C\u957F\u6309\u53CC\u7BAD\u5934\u52A0\u901F\u3002\u9690\u85CF\u754C\u9762\u540E\uFF0C\u8F7B\u89E6\u753B\u9762\u6062\u590D\u3002</p>
 <p>\u8DDF\u968F\u91D1\u8272\u822A\u6807\u627E\u5230\u5149\u7403\uFF0C\u5728\u516D\u7C73\u5185\u53D1\u51FA\u58F0\u5450\u6765\u6536\u96C6\u56DE\u58F0\u3002\u58F0\u5450\u4E5F\u4F1A\u8BB0\u5F55\u9644\u8FD1\u7684\u751F\u7269\u3002\u6D6E\u5230\u6D77\u9762\u518D\u6309 E \u6216\u8F7B\u89E6\u58F0\u5450\u952E\uFF0C\u53EF\u4EE5\u547C\u5524\u6D77\u8C5A\u3002\u6D77\u56FE\u652F\u6301\u5FEB\u901F\u62B5\u8FBE\u548C\u653E\u7F6E\u822A\u6807\u3002</p>
 <p>\u5DE1\u6E38\u4E2D\u6309\u79FB\u52A8\u952E\u5373\u53EF\u63A5\u7BA1\u3002\u81EA\u7531\u63A2\u7D22\u65F6\u53EF\u6309 V \u5207\u6362\u7B2C\u4E00\u89C6\u89D2\u3001\u8DDF\u968F\u89C6\u89D2\u548C\u7EAF\u51C0\u89C6\u89D2\u3002\u62CD\u7167\u65F6\u6D77\u6C34\u4E0E\u751F\u7269\u4F1A\u6682\u505C\uFF0C\u4ECD\u53EF\u79FB\u52A8\u76F8\u673A\u6216\u6EDA\u52A8\u8C03\u7126\u8DDD\uFF0C\u9000\u51FA\u540E\u56DE\u5230\u62CD\u7167\u524D\u7684\u4F4D\u7F6E\u3002</p></div>`}function cx(){return`<div class="confirm-reset"><p>\u8FD9\u4F1A\u6E05\u9664\u672C\u673A\u7684\u63A2\u7D22\u4F4D\u7F6E\u3001\u56DE\u58F0\u3001\u56FE\u9274\u548C\u65C5\u7A0B\u8BB0\u5F55\u3002\u58F0\u97F3\u4E0E\u753B\u9762\u8BBE\u7F6E\u5C06\u4FDD\u7559\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002</p><div class="actions">${Ti("back","\u53D6\u6D88","","bright")}${Ti("resetConfirm","\u786E\u8BA4\u91CD\u7F6E","","danger")}</div></div>`}var xc=class{constructor(t){this.ui=t,this.g=t.g,this.modal=document.getElementById("modal")}open(t,e){let i=this.g,n=this.modal.dataset.page===t?this.modal.querySelector(".index-list,.verse-list")?.scrollTop:void 0,r={settings:()=>rx(i),pause:()=>ax(i),help:ox,reset:cx,credits:()=>`<div class="credits"><pre id="credits-text">${tx(window.PELAGIA.credits||"\u6B63\u5728\u8BFB\u53D6\u2026")}</pre></div>`,map:()=>ix(i,e),atlas:()=>nx(i,e),song:()=>sx(i,e)};if(t==="map"&&(e=e!=null?Number(e):i.target?.region??(i.mode==="home"?0:i.currentZone)),t==="atlas"&&(e=e||i.record.log.at(-1)||bc[0]),t==="song"&&(e!=null&&i.record.notes.includes(Number(e))&&i.sound.event("note",Number(e)),e=e!=null?Number(e):Math.max(0,Ne.findIndex((o,c)=>!i.record.notes.includes(c)))),this.modal.dataset.page=t,this.modal.innerHTML=`<section class="panel ${t}" role="dialog" aria-modal="true" aria-label="${uh[t]?.[0]||nf.find(o=>o[0]===t)[1]}">${ex(t)}<div class="panel-body">${r[t]()}</div></section>`,this.modal.hidden=!1,document.body.classList.add("modal-on"),this.ui.root.inert=!0,t==="map"&&ef(this.modal.querySelector("#chart"),i,e),t==="atlas")try{this.guide??=new gc(i.o),this.guide.show(e,this.modal.querySelector("#viewer"))}catch{this.modal.querySelector("#viewer").classList.add("map-pic","place-"+wi[e].area),this.modal.querySelector(".rotate-prompt").hidden=!0}if(t==="credits"&&!window.PELAGIA.credits){let o=document.getElementById("credits-text");fetch("./credits.txt?v="+window.PELAGIA.version).then(c=>{if(!c.ok)throw Error(c.status);return c.text()}).then(c=>o.textContent=window.PELAGIA.credits=c).catch(()=>o.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u3002")}t==="settings"&&this.stats();let a=this.modal.querySelector(".index-list,.verse-list");if(a){n!=null&&(a.scrollTop=n);let o=a.querySelector(".selected");o&&o.scrollIntoView({block:"nearest",inline:"nearest"})}this.ui.icons()}stats(){let t=this.g.o,e=this.modal.querySelector("#render-stat");e&&(e.textContent=`${t.width} \xD7 ${t.height}\u3000\xB7\u3000${["\u6D41\u7545","\u6807\u51C6","\u6781\u81F4"][t.quality]}${this.g.fps?"\u3000\xB7\u3000"+this.g.fps+" FPS":""}`)}tick(t){this.g.panel?.kind==="atlas"&&this.guide?.draw(t)}close(){this.modal.hidden=!0,this.modal.dataset.page="",this.modal.replaceChildren(),this.ui.root.inert=!1,document.body.classList.remove("modal-on")}};var hn=(s,t,e=s,i="")=>sc(s,t,e,"circle",i),lx=`<div class="home-shade"></div>
 <div class="home-menu">
   ${Hd}
   <div class="home-actions">
     <button data-do="play" id="start" class="act bright"><span>\u81EA\u7531\u63A2\u7D22</span>${Kt("arrow",22)}</button>
     <button data-do="tour" id="cruise" class="act">${Kt("play",22)}<span>\u6C89\u6D78\u5DE1\u6E38</span><small>01:00</small></button>
     <nav>
       <button data-do="map">${Kt("map",17)}\u6D77\u56FE</button><i></i>
       <button data-do="atlas">${Kt("atlas",17)}\u56FE\u9274</button><i></i>
       <button data-do="song">${Kt("note",17)}\u9CB8\u6B4C</button>
     </nav>
   </div>
 </div>
 <div class="corner">
   ${hn("sound","\u58F0\u97F3","sound","K")}${hn("settings","\u8BBE\u7F6E","gear")}${hn("full","\u5168\u5C4F","full","F")}
 </div>
 <button data-do="help" class="home-help">${Kt("help",18)}\u64CD\u4F5C\u6307\u5357</button>
 <span class="phones">${Kt("headset",18)}\u63A8\u8350\u4F69\u6234\u8033\u673A</span>`,sf=`<div class="corner">
 ${hn("map","\u6D77\u56FE","map","M")}${hn("atlas","\u751F\u7269\u56FE\u9274","atlas","J")}
 ${hn("photo","\u62CD\u7167","camera","P")}${hn("pause","\u6682\u505C","pause","Esc")}
</div>`,hx=`<div class="top-shade"></div>
 <div class="location">
  <button data-do="map" id="where"></button>
  <div class="depth">
    ${Kt("wave",16)}<span id="depth">0 m</span><i></i>
    <button data-do="song">${Kt("note",16)}<span id="notes">0 / 7</span></button>
  </div>
 </div>
 <div class="heading"><canvas id="bearing"></canvas><i></i></div>
 ${sf}
 <div id="reticle"></div>
 <div id="destination"><span class="wp"><b></b></span><span id="wpLabel"></span></div>
 <div class="bottom-left">
   <button data-do="auto" id="run">${Kt("fast",18)}<span>\u81EA\u52A8\u524D\u6E38</span><kbd>R</kbd></button>
   <button data-do="waypoint" id="unpin">${Kt("pin",16)}\u53D6\u6D88\u6807\u8BB0<kbd>X</kbd></button>
 </div>
 <button data-do="ping" class="ping">${Kt("sonar",23)}<span id="listen">\u58F0\u5450</span><kbd>E</kbd></button>
 <div id="tutorial">
   <div class="desktop-tips">${Zi("W A S D","\u6E38\u52A8")}${Zi("\u9F20\u6807","\u8F6C\u5411")}${Zi("\u7A7A\u683C","\u4E0A\u6D6E")}${Zi("C","\u4E0B\u6F5C")}${Zi("Shift","\u52A0\u901F")}${Zi("V","\u89C6\u89D2")}${Zi("H","\u9690\u85CF")}</div>
   <div class="touch-tips">\u5DE6\u4FA7\u6447\u6746\u6E38\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u753B\u9762\u8F6C\u5411</div>
 </div>`,ux=`<div id="stick"><div id="knob"></div></div>
 <div id="lift-controls">
   <button data-hold="Space" aria-label="\u4E0A\u6D6E">${Kt("up",23)}</button>
   <button data-hold="KeyC" aria-label="\u4E0B\u6F5C">${Kt("down",23)}</button>
   <button data-hold="ShiftLeft" aria-label="\u52A0\u901F">${Kt("fast",24)}</button>
 </div>`,dx=`<div class="top-shade"></div><div class="tour-title">${Kt("film",23)} <span id="film-title"></span></div>
 ${sf}
 <div class="film-bar">
  <div class="time-strip">
    <button data-do="tourHold" id="hold" aria-label="\u6682\u505C\u5DE1\u6E38">${Kt("pause",20)}</button>
    <span id="elapsed">00:00</span>
    <div class="time-line">
     <div id="ticks">${Xn.slice(1).map(s=>`<i style="left:${100*s/60}%"></i>`).join("")}</div>
     <input id="seek" type="range" min="0" max="60" value="0" step=".1" aria-label="\u5DE1\u6E38\u8FDB\u5EA6">
    </div>
    <span id="duration">01:00</span>
    <button data-do="take" class="take">\u63A5\u7BA1\u6E38\u52A8 ${Kt("arrow",17)}</button>
  </div>
 </div>`,qr=(s,t,e,i,n,r)=>`<label class="photo-slider"><span>${t}</span><input data-photo="${s}" data-unit="${r}" type="range" min="${e}" max="${i}" step="${n}"><output></output></label>`,fx=`<div class="top-shade"></div>
 <button data-do="photo" class="leave-photo">${Kt("back",20)}\u8FD4\u56DE</button>
 <div class="corner">
   ${hn("compose","\u6784\u56FE\u7EBF","compass")}${hn("hide","\u9690\u85CF\u754C\u9762","eye","H")}${hn("adjust","\u8C03\u6574\u53C2\u6570","gear")}
   <button data-do="capture" class="act bright">${Kt("camera",20)}\u4FDD\u5B58\u7167\u7247</button>
 </div>
 <div class="thirds" hidden><i></i><i></i></div>
 <div class="camera-menu">
    <div class="camera-title">\u76F8\u673A<button data-do="clearPhoto">\u590D\u4F4D</button></div>
    ${qr("fov","\u89C6\u91CE",23,94,1,"\xB0")}
    ${qr("roll","\u503E\u659C",-45,45,1,"\xB0")}
    ${qr("exposure","\u66DD\u5149",38,195,1,"%")}
    ${qr("aperture","\u865A\u5316",0,100,1,"%")}
    ${qr("focus","\u7126\u70B9",.5,42,.5,"m")}
    <div class="choices filters">${["\u539F\u8272","\u6696\u9633","\u51B7\u8C03","\u9ED1\u767D"].map((s,t)=>`<button data-fx="${t}">${s}</button>`).join("")}</div>
 </div>
 <div class="photo-hint">${Zi("W A S D","\u53D6\u666F")}${Zi("\u6EDA\u8F6E","\u53D8\u7126")}${Zi("Enter","\u62CD\u7167")}</div>`,rf=`<div id="ui">
 <div class="screen home-screen">${lx}</div>
 <div class="screen hud">${hx}</div>
 <div class="screen tour">${dx}</div>
 <div class="screen mobile">${ux}</div>
 <div class="screen photo-mode">${fx}</div>
 <div id="chapter"></div>
 <div id="notification"></div>
</div>
<div id="modal" hidden></div>
<div id="announcement" aria-live="polite"></div>
<div id="transition"></div>
<div id="shutter"></div>`;var pe=s=>document.getElementById(s),yc=s=>document.querySelectorAll(s);function Rn(s,t){s.textContent!==t&&(s.textContent=t)}function js(s,t){s.hidden===t&&(s.hidden=!t)}function dh(s,t="appear"){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}var _c=class{constructor(t){this.g=t,document.body.insertAdjacentHTML("beforeend",rf),this.root=pe("ui"),this.menus=new xc(this),this.preview=new Image,this.preview.decoding="async",this.preview.fetchPriority="low",this.preview.src=window.PELAGIA.files["places.webp"],this.preview.decode?.().catch(()=>{}),this.info=pe("announcement"),this.toast=pe("notification"),this.chapter=pe("chapter"),this.arrow=pe("destination"),this.label=pe("wpLabel"),this.projected=K(),this.heading=pe("bearing").getContext("2d"),this.timeouts=new Map,matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),document.addEventListener("fullscreenchange",()=>this.icons()),document.addEventListener("click",i=>this.click(i)),document.addEventListener("input",i=>this.change(i)),document.addEventListener("keydown",i=>{if(i.code!=="Tab"||!t.panel)return;let n=Array.from(pe("modal").querySelectorAll("button,input")).filter(a=>!!a.offsetWidth),r=n.indexOf(document.activeElement);(r===-1||i.shiftKey&&r===0||!i.shiftKey&&r===n.length-1)&&(i.preventDefault(),n[i.shiftKey?n.length-1:0]?.focus())}),document.addEventListener("pointerdown",i=>{!t.hud&&i.pointerType==="touch"&&i.target===t.o.canvas&&t.action("hide")}),document.addEventListener("change",i=>{i.target.type==="range"&&(i.target.id==="seek"&&t.finishSeek(),i.target.blur())});let e=pe("seek");e.addEventListener("pointerdown",()=>{t.scrubbing=!0,t.touch()});for(let i of["pointerup","pointercancel","blur"])e.addEventListener(i,()=>{t.finishSeek(),e.blur()});addEventListener("blur",()=>t.finishSeek())}click(t){let e=this.g;if(t.target===pe("modal")){e.action("back");return}let i=t.target.closest("button");if(!i||i.disabled)return;t.detail&&i.blur();let{do:n,n:r,quality:a,fx:o}=i.dataset;if(n!=="sound"&&n!=="back"&&e.sound.start(),a){e.setPref("quality",a),this.menus.stats(),yc("[data-quality]").forEach(c=>c.setAttribute("aria-pressed",c===i));return}if(o!=null&&e.photo){e.photo.fx=Number(o),this.syncPhoto(e.photo);return}if(["map","pause","settings","help","atlas","credits"].includes(n)&&r==null&&e.sound.event("open"),n==="tone"){e.sound.event("note",Number(r));return}if(n==="compose"){let c=document.querySelector(".thirds");c.hidden=!c.hidden,i.classList.toggle("on",!c.hidden);return}if(n==="adjust"){let c=document.querySelector(".camera-menu");c.hidden=!c.hidden,i.classList.toggle("on",!c.hidden);return}if(n==="clearPhoto"&&e.photo){Object.assign(e.photo,{exposure:100,fov:e.photo.hold.camera[6]||65,aperture:0,focus:7,roll:0,fx:0}),this.syncPhoto(e.photo);return}n&&e.action(n,r)}change(t){let e=t.target,{photo:i,pref:n}=e.dataset,r=this.g;if(e.id==="seek")r.seek(e.value,!0);else if(i&&r.photo)r.photo[i]=Number(e.value),this.syncPhoto(r.photo);else if(n){let a=e.type==="checkbox"?e.checked!==e.hasAttribute("data-invert"):+e.value;e.type==="range"&&(e.nextElementSibling.textContent=a+"%"),r.sound.start(),r.setPref(n,a)}}icons(){let t=this.g;for(let[e,i,n]of[["sound",t.prefs.mute?"mute":"sound",t.prefs.mute?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3"],["full",document.fullscreenElement?"shrink":"full",document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"]])for(let r of yc('button[data-do="'+e+'"]'))r.innerHTML=Kt(i),r.ariaLabel=n,r.dataset.hint=n+" \xB7 "+(e==="sound"?"K":"F");js(pe("reticle"),t.prefs.reticle)}open(t,e){this.menus.open(t,e)}close(){this.menus.close()}panelTick(t){this.menus.tick(t)}mode(){let t=this.g;if(document.body.dataset.mode=t.mode,this.updateHUD(),t.mode==="home"&&Rn(pe("start").firstElementChild,t.record.last?"\u7EE7\u7EED\u63A2\u7D22":"\u81EA\u7531\u63A2\u7D22"),t.mode==="photo"){let e=innerWidth<850||innerHeight<540;document.querySelector(".photo-mode .camera-menu").hidden=e,document.querySelector('[data-do="adjust"]').classList.toggle("on",!e),this.syncPhoto(t.photo)}if(t.guided){Rn(pe("film-title"),t.mode==="tour"?"\u6C89\u6D78\u5DE1\u6E38":"\u9CB8\u7FA4\u4F34\u6E38");let e=t.mode==="tour"?60:32;pe("seek").max=e,pe("duration").textContent=Gr(e),js(pe("ticks"),t.mode==="tour"),this.tourButtons()}this.icons()}tourButtons(){let t=pe("hold");t.innerHTML=Kt(this.g.tourPaused?"play":"pause"),t.ariaLabel=this.g.tourPaused?"\u7EE7\u7EED\u5DE1\u6E38":"\u6682\u505C\u5DE1\u6E38"}updateHUD(){document.body.classList.toggle("clean",!this.g.hud),this.g.hud||this.clearNotes()}hideIn(t,e){clearTimeout(this.timeouts.get(t)),dh(t),e>0&&this.timeouts.set(t,setTimeout(()=>t.classList.remove("appear"),e*1e3))}clearNotes(){for(let[t,e]of this.timeouts)clearTimeout(e),t.classList.remove("appear");this.timeouts.clear()}notice(t,e=3.2){this.info.textContent=t,this.hideIn(this.info,e)}note(t){this.toast.textContent=t,this.hideIn(this.toast,2.65)}teach(){this.hideIn(pe("tutorial"),7.7)}enterWater(){dh(pe("transition"),"dive")}flash(){dh(pe("shutter"),"flash")}discovered(t){this.toast.innerHTML=Kt("atlas",19)+"<span>\u65B0\u8BB0\u5F55\u3000"+t.slice(0,3).join(" \xB7 ")+(t.length>3?" \u7B49 "+t.length+" \u79CD":"")+"</span>",this.hideIn(this.toast,3.2)}collect(t){let e=Ne[t];this.chapter.innerHTML=`<small>${Kt("note",18)}\u3000\u56DE\u58F0\u3000${this.g.record.notes.length} / 7</small><strong>${e.name}</strong><span>${e.line}</span>`,this.hideIn(this.chapter,3.67)}discoverRegion(t){let e=De[t];this.chapter.innerHTML=`<small>${e.en}</small><strong>${e.name}</strong>`,this.hideIn(this.chapter,2.9)}zone(t){Rn(pe("where"),De[t]?.name||"\u8FDC\u6D77")}resize(){let t=this.heading.canvas,e=Math.max(1,Math.min(innerWidth/1980,innerHeight/1110,2.5));document.documentElement.style.setProperty("--ui-scale",e.toFixed(4));let i=this.width=this.root.clientWidth||innerWidth,n=this.height=this.root.clientHeight||innerHeight,r=Math.min((devicePixelRatio||1)*innerWidth/i,2);this.ratio=r,this.cw=Pt(i*.25,166,348),t.width=this.cw*r,t.height=34*r,this.lastYaw=-5e3}bearing(t){if(ae(t-this.lastYaw)<.058)return;this.lastYaw=t;let e=this.heading,i=this.cw,n=i/100;e.setTransform(this.ratio,0,0,this.ratio,0,0),e.clearRect(0,0,i,34),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font="12px Pelagia, Georgia, serif";let r=Math.round(t/5);for(let a=r-11;a<=r+11;a++){let o=i/2+(a*5-t)*n,c=Math.round(o)+.5;e.globalAlpha=(1-Math.pow(Pt(ae(2*o/i-1),0,1),2))*(a%9===0?.98:a%3===0?.86:.54),e.fillRect(c,a%9===0?16:a%3===0?19:22,1,a%9===0?11:a%3===0?8:5),a%9===0&&e.fillText(["N","NE","E","SE","S","SW","W","NW"][(a/9%8+8)%8],c,8)}}track(){let t=this.g,e=t.waypoint,i=this.arrow;if(!e){js(i,!1);return}let n=t.o.cam.position,[r,a,o]=e.pos,c=r-n.x,l=a-n.y,h=o-n.z,d=t.pilot.pos,f=Math.hypot(r-d.x,a-d.y,o-d.z);if(f<2.1){js(i,!1);return}let p=this.width,v=this.height,_=this.projected.set(r,a,o).applyMatrix4(t.o.cam.matrixWorldInverse),m=Vo(_.x,-_.z),u=Math.min(125,v*.275),g=p*.5-Math.min(82,p*.198),y=v*.5-u,x,S;_.z>-.05?(x=Math.sign(m||1)*g*3,S=-_.y/Vt(.1,_.length())*y*2):(_.applyMatrix4(t.o.cam.projectionMatrix),x=p*.5*_.x,S=-v*.5*_.y);let M=Vt(ae(x)/g,ae(S)/y),b=M>1;b&&(x/=M,S/=M);let w=f<=6.25&&e.note!=null&&!t.o.lastAir;i.style.transform="translate3d("+Math.round(p/2+x)+"px,"+Math.round(v/2+S)+"px,0)",i.classList.toggle("off",b),b&&i.style.setProperty("--angle",Vo(S,x)+Math.PI/2+"rad"),i.classList.toggle("near",w),i.classList.toggle("custom",!e.auto),Rn(this.label,w?"\u53D1\u51FA\u58F0\u5450":e.name+"\u3000"+Math.round(f)+" m"),js(i,!0)}tick(){let t=this.g;if(!t.hud)return;if(t.guided){Rn(pe("elapsed"),Gr(t.t));let i=pe("seek");t.scrubbing||(i.value=t.t),i.style.setProperty("--progress",Math.min(100,100*t.t/i.max)+"%");return}if(!t.free)return;this.zone(t.o.lastAir?t.zone===11?11:5:t.zone===5?-1:t.zone),Rn(pe("depth"),Math.max(0,-t.pose[1]).toFixed(1)+" m"),Rn(pe("notes"),t.record.notes.length+" / 7");let e=t.near>=0;Rn(pe("listen"),t.o.lastAir?t.dolphins.active?"\u6D77\u8C5A\u4F34\u6E38":"\u547C\u5524\u6D77\u8C5A":e?"\u6536\u96C6\u56DE\u58F0":"\u58F0\u5450"),pe("listen").parentElement.classList.toggle("near",e),pe("listen").parentElement.classList.toggle("cool",t.o.lastAir?t.dolphins.active:t.now-t.pulseAt<1.55&&!e),Rn(pe("run").querySelector("span"),t.auto?"\u505C\u6B62\u524D\u6E38":"\u81EA\u52A8\u524D\u6E38"),pe("run").classList.toggle("on",t.auto),js(pe("unpin"),!!t.target),this.bearing(t.pose[3]),this.track()}syncPhoto(t){for(let e of yc("[data-photo]")){let i=t[e.dataset.photo];e.value=Math.round(i*10)/10,e.nextElementSibling.textContent=e.value+e.dataset.unit}for(let e of yc("[data-fx]"))e.setAttribute("aria-pressed",Number(e.dataset.fx)===t.fx)}};var Sc=class{constructor(t,e=Zd()){this.o=t,this.record=e,this.prefs=e.prefs,this.lights=new fc(t),this.lights.collected=new Set(e.notes),t.parts.push(this.lights),this.sound=new mc(this.prefs),this.dolphins=t.fauna.visitors=new uc(t,this.sound),this.mode="home",this.panel=null,this.auto=!1,this.now=0,this.t=0,this.cut=!0,this.pulseAt=-100,this.history=[],this.scrubbing=!1,this.zone=-1,this.target=null,this.hud=!0,this.tourPaused=!1,this.wanderX=0,this.wanderY=0,this.idle=0,this.travelled=0,this.bufferSave=0,this.lastSaveOK=!0,this.active=!0,this.pending=null,this.frameDur=[],this.frameMark=0,this.fps=0,this.nextFrame=0,this.pilot=new Vr(t.reef.solids),this.follow=new cc(t),this.pilot.place(Hs(0)),this.pose=Ur(0),this.ui=new _c(this),this.input=new rc(this),this.quality(),this.sound.prime(),this.ui.mode(),this.apply(),this.paint(0),addEventListener("resize",()=>this.resize()),addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{this.lastTime=null,this.active=!document.hidden,this.input.clear(),this.active||this.save(),this.sound.visible(!this.active)}),t.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.save(),this.active=!1,this.ui.notice("\u56FE\u5F62\u8BBE\u5907\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D\u753B\u9762\u2026",0)}),t.canvas.addEventListener("webglcontextrestored",()=>{this.save(),location.reload()})}get guided(){return this.mode==="tour"||this.mode==="pod"}get currentZone(){if(this.free&&this.zone>=0)return this.zone;if(this.mode==="pod")return 8;let t=jo(this.o.cam.position);return t>=0?t:this.guided?Math.max(0,Xn.filter(e=>this.t>=e).length-1):0}get free(){return this.mode==="free"}get waypoint(){let t=this.pilot.pos,e=this.target;if(e)if(e.note!=null&&this.record.notes.includes(e.note))this.target=null;else return e;if(this.prefs.quiet)return null;let[i,n]=Hr(t,this.record);if(i<0)return null;let r=Ne[i];return{pos:r.pos,name:r.name,note:i,region:r.region,auto:!0}}get near(){let[t,e]=Hr(this.pilot.pos,this.record);return t>=0&&e<6.25?t:-1}quality(){let t=this.o,e=this.prefs.quality,i=matchMedia("(pointer:coarse)").matches;t.quality=e==="auto"?t.strong?2:i||t.software?0:1:{low:0,mid:1,high:2}[e],t.scale=e==="auto"&&t.software?.61:1,t.aa=e==="high"||e==="auto"&&t.strong,this.resize(),this.frameDur=[],this.warm=1.6}resize(){this.o.setSize(innerWidth,innerHeight),this.ui?.resize(),this.dirty=!0}apply(){this.sound.apply(),this.o.g.uGlow.value=0,this.ui.icons()}setPref(t,e){this.prefs[t]=e,t==="quality"&&this.quality(),this.apply(),this.dirty=!0,this.save()}save(){this.free&&!this.pending&&(this.record.last=this.pilot.state());let t=Qd(this.record);!t&&this.lastSaveOK&&this.ui.notice("\u6B64\u6D4F\u89C8\u5668\u672A\u5F00\u653E\u672C\u5730\u5B58\u50A8\uFF0C\u672C\u6B21\u8FDB\u5EA6\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559\u3002",5),this.lastSaveOK=t}touch(){this.idle=0,document.body.classList.remove("idle")}turn(t,e){this.panel||this.mode==="home"||(this.guided?(this.wanderX=Pt(this.wanderX+t,-2.95,2.95),this.wanderY=Pt(this.wanderY+e,-1.34,1.34)):this.pilot.look(t,e),this.touch())}modeTo(t){document.exitPointerLock?.(),this.dolphins.stop(),this.mode=t,this.auto=!1,this.hud=!0,this.tourPaused=!1,this.wanderX=0,this.wanderY=0,this.pending=null,this.input.clear(),this.panel=null,this.history.length=0,this.zone=-1,this.scrubbing=!1,this.pendingFinal=null,this.nearEdge=!1,this.ui.close(),this.ui.mode(),this.ui.clearNotes(),this.touch(),this.dirty=!0}travel(t){let e=typeof t=="number"?De[t].to:t;this.modeTo("free"),this.pilot.place(e),this.pose=this.pilot.pose(this.prefs),this.o.g.uPulse.value.w=-101,this.pulseAt=-100,this.cut=!0,this.target=null,this.playTime=0,this.ui.enterWater(),this.paint(0),this.discover(),this.save()}start(t){if(this.sound.start(),t==="tour"||t==="pod")this.save(),this.modeTo(t),this.target=null,this.t=0,this.now=0,this.cut=!0,this.pulseAt=-100,this.pose=t==="tour"?Hs(0):Yl(0),this.sound.seek(t==="tour"?0:38),t==="pod"&&(this.sound.event("complete"),this.sound.event("whale"),this.record.complete=!0,this.save()),this.ui.enterWater(),this.paint(0);else{let e=!this.record.last;this.travel(t==="new"||e?0:this.record.last),this.ui.teach()}}takeOver(){if(!this.guided)return;let t=this.pose.slice();this.modeTo("free"),this.pilot.place(t),this.playTime=0,this.cut=!1,this.discover(),this.save(),this.ui.note("\u5DF2\u8FDB\u5165\u81EA\u7531\u63A2\u7D22"),this.ui.teach()}toHome(){this.mode==="photo"&&this.endPhoto(),this.save(),this.modeTo("home"),this.t=0,this.now=0,this.pulseAt=-100,this.cut=!0,this.pose=Ur(0),this.ui.enterWater(),this.paint(0)}open(t,e){this.mode==="photo"&&this.endPhoto(),this.input.clear(),document.exitPointerLock?.();let i=n=>["atlas","map","song"].includes(n);if(this.panel&&t!==this.panel.kind&&!(i(t)&&i(this.panel.kind))){let n=this.history.findIndex(r=>r.kind===t);n<0?this.history.push(this.panel):this.history.length=n}t==="song"&&(this.pendingFinal=null),this.scrubbing=!1,this.panel={kind:t,selection:e},this.touch(),this.ui.open(t,e),this.save()}close(t=!1){if(this.panel){if(!t&&this.history.length){this.panel=this.history.pop(),this.ui.open(this.panel.kind,this.panel.selection),this.touch();return}this.panel=null,this.history.length=0,this.guided&&!this.tourPaused&&this.syncMusic(),this.ui.close(),this.touch(),this.input.clear(),this.lastTime=null}}selectTarget(t,e=null){this.free||(this.guided?this.takeOver():this.travel(this.record.last||0));let i=e!==null?Ne[e]:null,n=De[t],r=i&&!this.record.notes.includes(e);this.target={region:t,note:r?e:null,pos:r?i.pos:n.to.slice(0,3),name:r?i.name:n.name},this.close(!0),this.ui.note("\u5DF2\u6807\u8BB0\u3000"+this.target.name)}clearSave(){let t=this.prefs;this.record=pc({prefs:t}),this.prefs=this.record.prefs,this.sound.prefs=this.prefs,this.lights.collected.clear(),this.target=null,this.modeTo("home"),this.t=this.now=0,this.pulseAt=-100,this.cut=!0,this.pose=Ur(0),this.save(),this.ui.note("\u65B0\u65C5\u7A0B\u5DF2\u51C6\u5907\u597D")}syncMusic(){this.sound.seek(this.t+(this.mode==="pod"?38:0))}sampleTour(){this.pose=this.mode==="tour"?Hs(this.t):Yl(this.t),this.pose[3]+=this.wanderX/si,this.pose[4]=Pt(this.pose[4]+this.wanderY/si,-88,88),this.prefs.tilt||(this.pose[5]=0)}seek(t,e=!1){this.guided&&(this.t=this.now=Pt(Number(t),0,this.mode==="tour"?60:32),this.wanderX=this.wanderY=0,this.cut=!0,this.scrubbing=e,this.sampleTour(),!e&&!this.tourPaused&&this.syncMusic(),this.touch())}finishSeek(){this.scrubbing&&(this.scrubbing=!1,this.guided&&!this.tourPaused&&this.syncMusic(),this.touch())}action(t,e){if(t==="full"){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.ui.note("\u5F53\u524D\u6D4F\u89C8\u5668\u9650\u5236\u4E86\u5168\u5C4F\u6A21\u5F0F")):this.ui.note("\u53EF\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u529F\u80FD"),this.ui.icons();return}if(t==="back"){if(this.panel){this.close();return}if(!this.hud){this.hud=!0,this.ui.updateHUD();return}if(this.mode==="photo"){this.endPhoto();return}if(this.mode==="home"){this.open("settings");return}this.open("pause");return}if(t==="sound"){this.sound.start(),this.setPref("mute",!this.prefs.mute),this.panel?.kind==="settings"&&this.ui.open("settings");return}if(["play","new","tour","pod"].includes(t)){if(t==="pod"&&this.record.notes.length!==Ne.length)return;if(t==="tour"&&this.mode==="tour"&&!this.panel){this.takeOver();return}this.mode==="photo"&&this.endPhoto(),this.start(t);return}if(t==="home"){this.toHome();return}if(t==="resume"){this.close(!0);return}if(t==="take"){this.close(!0),this.takeOver();return}if(t==="jump"){(!this.guided||this.panel&&this.mode==="pod")&&this.start("tour"),this.close(!0),this.seek(e);return}if(t==="tourHold"&&this.guided){this.tourPaused=!this.tourPaused,this.tourPaused||this.syncMusic(),this.ui.tourButtons(),this.touch();return}if(t==="travel"){this.mode==="photo"&&this.endPhoto(),this.sound.start(),this.travel(+e);return}if(t==="pin"){let i=hs(+e);this.selectTarget(+e,i===-1?null:i);return}if(t==="resetConfirm"){this.clearSave();return}if(t==="head"){this.free?(this.prefs.follow?(this.prefs.follow=!1,this.prefs.head=!1):this.prefs.head?this.prefs.follow=!0:this.prefs.head=!0,this.ui.note(this.prefs.follow?"\u8DDF\u968F\u89C6\u89D2":this.prefs.head?"\u7B2C\u4E00\u89C6\u89D2":"\u7EAF\u51C0\u89C6\u89D2"),this.dirty=!0,this.apply(),this.save(),this.panel?.kind==="pause"&&this.close(!0)):(this.guided||this.mode==="home")&&this.setPref("head",!this.prefs.head);return}if(["map","atlas","song","settings","help","pause","reset","credits"].includes(t)){this.panel?.kind===t&&e==null?this.close():this.open(t,e);return}if(!(this.panel||this.mode==="home")){if(t==="hide"){this.hud=!this.hud,this.ui.updateHUD(),this.touch();return}if(t==="photo"){this.mode==="photo"?this.endPhoto():this.beginPhoto();return}if(t==="capture"&&this.mode==="photo"){this.capture();return}if(t==="lock"&&!this.guided){this.input.lock();return}if(t==="waypoint"){this.target?(this.target=null,this.ui.note("\u822A\u6807\u5DF2\u53D6\u6D88")):(this.setPref("quiet",!this.prefs.quiet),this.ui.note(this.prefs.quiet?"\u56DE\u58F0\u6307\u5F15\u5DF2\u9690\u85CF":"\u56DE\u58F0\u6307\u5F15\u5DF2\u5F00\u542F"));return}if(t==="auto"){this.guided&&this.takeOver(),this.auto=!this.auto,this.ui.note(this.auto?"\u81EA\u52A8\u524D\u6E38\u5DF2\u5F00\u542F":"\u5DF2\u505C\u6B62\u81EA\u52A8\u524D\u6E38");return}t==="ping"&&(this.guided&&this.takeOver(),this.free&&this.ping())}}ping(){if(this.o.lastAir){if(this.dolphins.active){this.ui.note("\u6D77\u8C5A\u8FD8\u5728\u9644\u8FD1");return}this.dolphins.call(this.pilot,this.now)?this.ui.note("\u524D\u65B9\u4F20\u6765\u6D77\u8C5A\u7684\u56DE\u5E94"):this.ui.note("\u8BF7\u9762\u5411\u5F00\u9614\u6D77\u9762\u547C\u5524\u6D77\u8C5A");return}let t=this.near;if(this.now-this.pulseAt<1.55&&t===-1){this.ui.note("\u7B49\u5F85\u56DE\u58F0\u8FD4\u56DE\u2026");return}this.pulseAt=this.now,this.o.g.uPulse.value.set(...this.pilot.pos.toArray(),0),this.sound.event("ping");let e=new Map;for(let n of this.o.fauna.seen)n.d<Math.max(15.5,n.size*2.3)&&(!e.has(n.id)||n.d<e.get(n.id).d)&&e.set(n.id,n);let i=[];for(let[n,r]of e)this.record.log.includes(n)||(i.push(wi[n].title),this.record.log.push(n)),this.o.fauna.highlights[n]=.86;if(t!==-1&&this.collect(t),i.length)this.sound.event("found"),this.ui.discovered(i),this.save();else if(t===-1){let[n,r]=Hr(this.pilot.pos,this.record),a=n>=0&&r<65?"\u6700\u8FD1\u7684\u56DE\u58F0\u3000"+Math.round(r)+" m":e.size?"\u5DF2\u8BB0\u5F55\u9644\u8FD1\u7684\u751F\u7269":"\u9760\u8FD1\u751F\u7269\u540E\u518D\u6B21\u8046\u542C";this.ui.note(a)}}collect(t){t<0||this.record.notes.includes(t)||(this.record.notes.push(t),this.lights.collected.add(t),this.lights.animate(t),this.sound.event("note",t),this.save(),this.ui.collect(t),this.record.notes.length===Ne.length&&(this.pendingFinal=3.66))}discover(){let t=jo(this.pilot.pos);t!==this.zone?(this.zone=t,t>=0&&!this.record.visited.includes(t)&&(this.record.visited.push(t),this.record.visited.length>1&&this.ui.discoverRegion(t),this.save()),this.ui.zone(t)):t===-1&&this.ui.zone(-1)}beginPhoto(){document.exitPointerLock?.(),this.input.clear(),this.auto=!1;let t={mode:this.mode,pose:this.pose.slice(),hud:this.hud,camera:this.cameraPose.slice(),pilot:this.pilot,follow:this.follow.calf.visible};this.photo={hold:t,fov:t.camera[6]||65,exposure:100,aperture:0,focus:7,fx:0,roll:t.camera[5]||0},this.pilot=new Vr(this.o.reef.solids),this.pilot.place(t.camera,.36),this.pose=t.camera.slice(),this.mode="photo",this.hud=!0,this.ui.mode(),this.ui.clearNotes(),this.touch(),this.o.g.uPulse.value.w=-100,this.paint(0)}endPhoto(){document.exitPointerLock?.();let t=this.photo.hold;this.mode=t.mode,this.hud=t.hud,this.pilot=t.pilot,this.pose=t.pose,this.o.g.uExposure.value=1;let e=this.o.post.params;e.uAperture.value=0,e.uPhotoFX.value=0,this.input.clear(),this.ui.mode(),this.touch(),this.cut=!t.follow,this.photo=null,this.paint(0),this.guided&&!this.tourPaused&&this.syncMusic()}async capture(){if(this.shooting||this.mode!=="photo")return;this.shooting=!0;let t=this.o,e={q:t.quality,aa:t.aa};try{let i=innerWidth,n=innerHeight,r=matchMedia("(pointer:coarse)").matches,a=Math.min(r?2160:3840,t.maxTextureSize);if(t.quality=2,t.aa=!1,t.setSize(i,n,a/Math.max(i,n)),!r&&t.strong&&t.hdr){let d=new dc(t,4);try{d.frame(()=>this.paint(0))}finally{d.dispose()}}else this.paint(0);let o=new Promise((d,f)=>t.canvas.toBlob(p=>p?d(p):f(Error()),"image/png"));this.sound.event("photo"),this.ui.flash();let c=await o,l=URL.createObjectURL(c),h=document.createElement("a");h.download="\u9CB8\u9014_"+(De[jo(t.cam.position)]?.name||"\u8FDC\u6D77")+"_"+Date.now()+".png",h.href=l,document.body.append(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(l),6e4),this.ui.note("\u7167\u7247\u5DF2\u5BFC\u51FA\u3000"+a+" px")}catch{this.ui.note("\u7167\u7247\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u4E0B\u8F7D\u6743\u9650")}finally{t.quality=e.q,t.aa=e.aa,this.resize(),this.paint(0),this.shooting=!1}}frame(t){let e=Pt((t-(this.lastTime??t))/1e3,0,.12);if(this.lastTime=t,!this.active||this.shooting)return;let i=this.input.read();if(this.sound.update(e,this),this.idle+=e,this.panel){this.dirty&&(this.paint(0),this.dirty=!1),this.ui.panelTick(t);return}if(this.idle>2.5&&!this.tourPaused&&document.body.classList.add("idle"),this.adaptive(e),!this.tourPaused&&!this.scrubbing&&this.mode!=="photo"&&(this.now+=e,this.t+=e),this.mode==="home")this.pose=Ur(this.t);else if(this.guided){if(this.idle>1.29&&(this.wanderX=ri(this.wanderX,0,2.3,e),this.wanderY=ri(this.wanderY,0,2.3,e)),this.sampleTour(),!this.scrubbing&&!this.tourPaused&&this.t>=(this.mode==="tour"?60:32)){let n=this.mode==="pod";this.takeOver(),n?this.ui.notice("\u4E03\u6BB5\u9CB8\u6B4C\u5DF2\u6C47\u6210\u5B8C\u6574\u65CB\u5F8B\uFF0C\u968F\u65F6\u53EF\u4ECE\u300C\u9CB8\u6B4C\u300D\u91CD\u6E29\u3002",6):this.ui.note(document.body.classList.contains("touch")?"\u5DE1\u6E38\u7ED3\u675F\u3000\u5411\u4E0B\u6E38\u52A8\u6216\u6253\u5F00\u6D77\u56FE":"\u5DE1\u6E38\u7ED3\u675F\u3000\u6309 C \u4E0B\u6F5C\uFF0C\u6216\u6309 M \u6253\u5F00\u6D77\u56FE")}}else if(this.mode==="photo"){this.pilot.step(i,e,this.now,this.prefs,!0),this.pose=this.pilot.pose(this.prefs,!0),this.pose[5]=this.photo.roll,this.pose[6]=this.photo.fov;let n=this.o.post.params;this.o.g.uExposure.value=this.photo.exposure/100,n.uAperture.value=this.photo.aperture/100,n.uFocus.value=this.photo.focus,n.uPhotoFX.value=this.photo.fx}else{this.playTime=(this.playTime||0)+e,this.record.distance+=this.pilot.step(i,e,this.now,this.prefs),this.record.seconds+=e,this.pose=this.pilot.pose(this.prefs),this.discover(),this.bufferSave+=e,this.bufferSave>3&&(this.bufferSave=0,this.save()),this.pilot.edge&&!this.nearEdge&&this.ui.notice("\u5DF2\u5230\u8FDC\u6D77\u8FB9\u7F18\uFF0C\u8BF7\u8F6C\u5411\u6216\u6253\u5F00\u6D77\u56FE\u8FD4\u56DE\u3002",4),this.nearEdge=this.pilot.edge;let[n,r]=Hr(this.pilot.pos,this.record);if(n>=0&&r<2.63&&this.collect(n),this.target&&this.target.note===null){let[a,o,c]=this.target.pos,l=this.pilot.pos;Math.hypot(a-l.x,o-l.y,c-l.z)<5&&(this.target=null,this.ui.note("\u5DF2\u62B5\u8FBE\u822A\u6807"))}this.pendingFinal!=null&&(this.pendingFinal-=e)<=0&&(this.pendingFinal=null,this.record.notes.length===Ne.length&&this.open("song"))}this.paint(e),this.ui.tick()}paint(t){let e=this.o,i=this.free&&this.prefs.follow;e.rider.enabled=this.prefs.head&&(this.mode==="tour"||this.free&&!i),e.listener=i?this.pilot.pos:null,!i&&this.mode!=="photo"&&this.follow.disable(),this.mode==="photo"&&(this.follow.calf.visible=this.photo.hold.follow&&this.pilot.pos.distanceTo(this.follow.pivot)>.68),this.cameraPose=i?this.follow.view(this,t):this.pose,this.lights.active=this.free&&this.hud,e.g.uSwim.value=this.free?this.pilot.surge:0;let n=this.now-this.pulseAt;e.g.uPulse.value.w=n>=0&&n<2.38&&this.free?n*17.2:-100;for(let r of Object.keys(e.fauna.highlights))e.fauna.highlights[r]=this.free?(1-_t(.7,2.6,n))*.43:0;e.setView(this.cameraPose),e.render(this.now,t,this.cut),this.cut=!1}adaptive(t){if(t<=0||this.panel)return;if(this.warm>0){this.warm-=t;return}if(this.frameDur.push(t),this.frameDur.length<55)return;let e=this.frameDur.sort((n,r)=>n-r);if(this.fps=Math.round(1/e[27]),this.frameDur.length=0,this.prefs.quality!=="auto"||this.fps>36)return;let i=this.o;if(i.aa)i.aa=!1;else if(i.quality>0)i.quality--;else if(i.scale>.58)i.scale=Vt(.56,i.scale*.81);else return;this.resize(),this.warm=.76}};var Ks=document.getElementById("loading"),af=document.getElementById("message");function Ys(s,t){document.getElementById("progress").style.transform="scaleX("+s+")",af.textContent=t+"\u3000"+Math.round(s*100)+"%"}var Mc=()=>new Promise(s=>requestAnimationFrame(s));async function px(){document.getElementById("symbol").innerHTML=Br;let s=document.getElementById("sea");if(!window.WebGL2RenderingContext||!s.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))throw Error("webgl");let t=await Md(l=>Ys(.02+l*.59,"\u6F5C\u5165\u6D77\u6D0B"));Ys(.64,"\u6784\u7B51\u73CA\u745A\u7901"),await Mc();let e=new ec(s,t),i=new Ko(e),n=new Qo(e,i),r=Ud(e,i,n);Ed(e,i,n),Pd(e,i,n,r),e.reef=r;let a=new ic(e);e.parts.push(i,new nc(e)),Ys(.78,"\u5524\u9192\u9C7C\u7FA4"),await Mc(),e.fauna=new Zo(e),e.parts.push(e.fauna,a),e.parts.push(new Ho(e)),e.parts.push(new Vs(e)),wd(e),e.rider=new qo(e),e.rider.enabled=!1,e.parts.push(e.rider),Ys(.86,"\u70B9\u4EAE\u6D77\u5E95"),await Mc();let o=new Sc(e);Ys(.98,"\u8046\u542C\u9CB8\u6B4C"),await Mc(),await Promise.race([document.fonts.ready,new Promise(l=>setTimeout(l,1440))]),Ys(1,"\u51C6\u5907\u5C31\u7EEA"),document.body.classList.add("ready"),Ks.addEventListener("transitionend",l=>{l.target===Ks&&Ks.remove()}),setTimeout(()=>Ks.remove(),1600);function c(l){o.frame(l),requestAnimationFrame(c)}requestAnimationFrame(c)}px().catch(s=>{console.error(s),Ks.classList.add("failed"),af.textContent=s.message==="webgl"?"\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5\u3002":"\u6D77\u57DF\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u6E38\u620F\u3002";let t=document.createElement("button");t.className="act",t.textContent="\u91CD\u65B0\u8F7D\u5165",t.addEventListener("click",()=>location.reload()),Ks.append(t)});})();
