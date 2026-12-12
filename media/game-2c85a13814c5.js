(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Gh=0,jc=1,Vh=2;var vr=1,Hh=2,Is=3,en=0,fi=1,se=2,Qn=0,Bn=1,Ri=2,Yc=3,Kc=4,Wh=5;var ts=100,qh=101,Xh=102,jh=103,Yh=104,Kh=200,Jh=201,$h=202,Zh=203,Jc=204,$c=205,Qh=206,tu=207,eu=208,iu=209,nu=210,su=211,ru=212,au=213,ou=214,fa=0,pa=1,ma=2,ws=3,ga=4,va=5,ba=6,xa=7,Zc=0,cu=1,lu=2,nn=0,Qc=1,tl=2,el=3,il=4,nl=5,sl=6,rl=7;var al=300,es=301,Ls=302,Ha=303,Wa=304,Qi=1e3,Ni=1001,ya=1002,Ye=1003,hu=1004;var br=1005;var hi=1006,qa=1007;var Yi=1008;var pi=1009,ol=1010,cl=1011,Ds=1012,Xa=1013,ti=1014,ki=1015,mi=1016,ja=1017,Ya=1018,is=1020,ll=35902,hl=35899,ul=1021,dl=1022,Ki=1023,gn=1026,bn=1027,Ka=1028,Ja=1029,Gn=1030,$a=1031;var Za=1033,xr=33776,yr=33777,_r=33778,Sr=33779,Qa=35840,to=35841,eo=35842,io=35843,no=36196,so=37492,ro=37496,ao=37488,oo=37489,Mr=37490,co=37491,lo=37808,ho=37809,uo=37810,fo=37811,po=37812,mo=37813,go=37814,vo=37815,bo=37816,xo=37817,yo=37818,_o=37819,So=37820,Mo=37821,wo=36492,To=36494,Ao=36495,Eo=36283,Ro=36284,wr=36285,Co=36286;var $s=2300,_a=2301,ua=2302,Bc=2303,Gc=2400,Vc=2401,Hc=2402;var uu=3200;var fl=0,du=1,xn="",Ti="srgb",Zs="srgb-linear",Qs="linear",ue="srgb";var da=7680;var fu=519,pu=512,mu=513,gu=514,pl=515,vu=516,bu=517,ml=518,gl=519,xu=35044,Tr=35048;var vl="300 es",Fi=2e3,tr=2001;function $d(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Zd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function er(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yu(){let s=er("canvas");return s.style.display="block",s}var gh={},Ts=null;function bl(...s){let t="THREE."+s.shift();Ts?Ts("log",t,...s):console.log(t,...s)}function _u(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Nt(...s){s=_u(s);let t="THREE."+s.shift();if(Ts)Ts("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=_u(s);let t="THREE."+s.shift();if(Ts)Ts("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Js(...s){let t=s.join(" ");t in gh||(gh[t]=!0,Nt(...s))}function Su(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mu={[fa]:fa,[ma]:ba,[ga]:ga,[ws]:va,[pa]:pa,[ba]:ma,[xa]:xa,[va]:ws},tn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xc=Math.PI/180,Sa=180/Math.PI;function Ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function Qd(s,t){return(s%t+t)%t}function yc(s,t,e){return(1-e)*s+e*t}function wu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function xl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(s,t){if(t.constructor===Float32Array)return s;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function ef(s,t){if(t.constructor===Float32Array)return s;let e=xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var wl=class wl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wl.prototype.isVector2=!0;var Wt=wl,Oe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],p=r[a+1],b=r[a+2],y=r[a+3];if(f!==y||c!==u||l!==p||h!==b){let m=c*u+l*p+h*b+f*y;m<0&&(u=-u,p=-p,b=-b,y=-y,m=-m);let d=1-o;if(m<.9995){let g=Math.acos(m),_=Math.sin(g);d=Math.sin(d*g)/_,o=Math.sin(o*g)/_,c=c*d+u*o,l=l*d+p*o,h=h*d+b*o,f=f*d+y*o}else{c=c*d+u*o,l=l*d+p*o,h=h*d+b*o,f=f*d+y*o;let g=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=g,l*=g,h*=g,f*=g}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],f=r[a],u=r[a+1],p=r[a+2],b=r[a+3];return t[e]=o*b+h*f+c*p-l*u,t[e+1]=c*b+h*u+l*f-o*p,t[e+2]=l*b+h*p+o*u-c*f,t[e+3]=h*b-o*f-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),f=o(r/2),u=c(i/2),p=c(n/2),b=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*p*b,this._y=l*p*f-u*h*b,this._z=l*h*b+u*p*f,this._w=l*h*f-u*p*b;break;case"YXZ":this._x=u*h*f+l*p*b,this._y=l*p*f-u*h*b,this._z=l*h*b-u*p*f,this._w=l*h*f+u*p*b;break;case"ZXY":this._x=u*h*f-l*p*b,this._y=l*p*f+u*h*b,this._z=l*h*b+u*p*f,this._w=l*h*f-u*p*b;break;case"ZYX":this._x=u*h*f-l*p*b,this._y=l*p*f+u*h*b,this._z=l*h*b-u*p*f,this._w=l*h*f+u*p*b;break;case"YZX":this._x=u*h*f+l*p*b,this._y=l*p*f+u*h*b,this._z=l*h*b-u*p*f,this._w=l*h*f-u*p*b;break;case"XZY":this._x=u*h*f-l*p*b,this._y=l*p*f-u*h*b,this._z=l*h*b+u*p*f,this._w=l*h*f+u*p*b;break;default:Nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-n)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-c)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-l)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-n)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tl=class Tl{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=n+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tl.prototype.isVector3=!0;var k=Tl,_c=new k,vh=new Oe,Al=class Al{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],u=i[2],p=i[5],b=i[8],y=n[0],m=n[3],d=n[6],g=n[1],_=n[4],x=n[7],M=n[2],T=n[5],v=n[8];return r[0]=a*y+o*g+c*M,r[3]=a*m+o*_+c*T,r[6]=a*d+o*x+c*v,r[1]=l*y+h*g+f*M,r[4]=l*m+h*_+f*T,r[7]=l*d+h*x+f*v,r[2]=u*y+p*g+b*M,r[5]=u*m+p*_+b*T,r[8]=u*d+p*x+b*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,p=l*r-a*c,b=e*f+i*u+n*p;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/b;return t[0]=f*y,t[1]=(n*l-h*i)*y,t[2]=(o*i-n*a)*y,t[3]=u*y,t[4]=(h*e-n*c)*y,t[5]=(n*r-o*e)*y,t[6]=p*y,t[7]=(i*c-l*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return Js("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return Js("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return Js("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Al.prototype.isMatrix3=!0;var Ot=Al,Sc=new Ot,bh=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xh=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nf(){let s={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ue&&(n.r=mn(n.r),n.g=mn(n.g),n.b=mn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ue&&(n.r=Ms(n.r),n.g=Ms(n.g),n.b=Ms(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xn?Qs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Zs]:{primaries:t,whitePoint:i,transfer:Qs,toXYZ:bh,fromXYZ:xh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:bh,fromXYZ:xh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),s}var ee=nf();function mn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ls,Ma=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ls===void 0&&(ls=er("canvas")),ls.width=t.width,ls.height=t.height;let n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ls}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=mn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(mn(e[i]/255)*255):e[i]=mn(e[i]);return{data:e,width:t.width,height:t.height}}else return Nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},sf=0,As=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Mc(n[a].image)):r.push(Mc(n[a]))}else r=Mc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ma.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Nt("Texture: Unable to serialize Texture."),{})}var rf=0,wc=new k,oi=class s extends tn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ni,n=Ni,r=hi,a=Yi,o=Ki,c=pi,l=s.DEFAULT_ANISOTROPY,h=xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ar(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wc).x}get height(){return this.source.getSize(wc).y}get depth(){return this.source.getSize(wc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Nt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Nt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case Ni:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case Ni:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=al;oi.DEFAULT_ANISOTROPY=1;var El=class El{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],p=c[5],b=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(b-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(b+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,x=(p+1)/2,M=(d+1)/2,T=(h+u)/4,v=(f+y)/4,S=(b+m)/4;return _>x&&_>M?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=T/i,r=v/i):x>M?x<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(x),i=T/n,r=S/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=v/r,n=S/r),this.set(i,n,r,e),this}let g=Math.sqrt((m-b)*(m-b)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(g)<.001&&(g=1),this.x=(m-b)/g,this.y=(f-y)/g,this.z=(u-h)/g,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};El.prototype.isVector4=!0;var de=El,wa=class extends tn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new oi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new As(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Se=class extends wa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ir=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends oi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Va=class Va{constructor(t,e,i,n,r,a,o,c,l,h,f,u,p,b,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,f,u,p,b,y,m)}set(t,e,i,n,r,a,o,c,l,h,f,u,p,b,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=b,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Va().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,b=o*h,y=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+b*l,e[5]=u-y*l,e[9]=-o*c,e[2]=y-u*l,e[6]=b+p*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,p=c*f,b=l*h,y=l*f;e[0]=u+y*o,e[4]=b*o-p,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-b,e[6]=y+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,p=c*f,b=l*h,y=l*f;e[0]=u-y*o,e[4]=-a*f,e[8]=b+p*o,e[1]=p+b*o,e[5]=a*h,e[9]=y-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,p=a*f,b=o*h,y=o*f;e[0]=c*h,e[4]=b*l-p,e[8]=u*l+y,e[1]=c*f,e[5]=y*l+u,e[9]=p*l-b,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,p=a*l,b=o*c,y=o*l;e[0]=c*h,e[4]=y-u*f,e[8]=b*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*f+b,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*c,p=a*l,b=o*c,y=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+y,e[5]=a*h,e[9]=p*f-b,e[2]=b*f-p,e[6]=o*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(af,t,of)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),En.crossVectors(i,Mi),En.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),En.crossVectors(i,Mi)),En.normalize(),Vr.crossVectors(Mi,En),n[0]=En.x,n[4]=Vr.x,n[8]=Mi.x,n[1]=En.y,n[5]=Vr.y,n[9]=Mi.y,n[2]=En.z,n[6]=Vr.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],u=i[9],p=i[13],b=i[2],y=i[6],m=i[10],d=i[14],g=i[3],_=i[7],x=i[11],M=i[15],T=n[0],v=n[4],S=n[8],I=n[12],R=n[1],E=n[5],L=n[9],N=n[13],C=n[2],O=n[6],B=n[10],z=n[14],et=n[3],X=n[7],Q=n[11],it=n[15];return r[0]=a*T+o*R+c*C+l*et,r[4]=a*v+o*E+c*O+l*X,r[8]=a*S+o*L+c*B+l*Q,r[12]=a*I+o*N+c*z+l*it,r[1]=h*T+f*R+u*C+p*et,r[5]=h*v+f*E+u*O+p*X,r[9]=h*S+f*L+u*B+p*Q,r[13]=h*I+f*N+u*z+p*it,r[2]=b*T+y*R+m*C+d*et,r[6]=b*v+y*E+m*O+d*X,r[10]=b*S+y*L+m*B+d*Q,r[14]=b*I+y*N+m*z+d*it,r[3]=g*T+_*R+x*C+M*et,r[7]=g*v+_*E+x*O+M*X,r[11]=g*S+_*L+x*B+M*Q,r[15]=g*I+_*N+x*z+M*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],p=t[14],b=t[3],y=t[7],m=t[11],d=t[15],g=c*p-l*u,_=o*p-l*f,x=o*u-c*f,M=a*p-l*h,T=a*u-c*h,v=a*f-o*h;return e*(y*g-m*_+d*x)-i*(b*g-m*M+d*T)+n*(b*_-y*M+d*v)-r*(b*x-y*T+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],p=t[11],b=t[12],y=t[13],m=t[14],d=t[15],g=e*o-i*a,_=e*c-n*a,x=e*l-r*a,M=i*c-n*o,T=i*l-r*o,v=n*l-r*c,S=h*y-f*b,I=h*m-u*b,R=h*d-p*b,E=f*m-u*y,L=f*d-p*y,N=u*d-p*m,C=g*N-_*L+x*E+M*R-T*I+v*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/C;return t[0]=(o*N-c*L+l*E)*O,t[1]=(n*L-i*N-r*E)*O,t[2]=(y*v-m*T+d*M)*O,t[3]=(u*T-f*v-p*M)*O,t[4]=(c*R-a*N-l*I)*O,t[5]=(e*N-n*R+r*I)*O,t[6]=(m*x-b*v-d*_)*O,t[7]=(h*v-u*x+p*_)*O,t[8]=(a*L-o*R+l*S)*O,t[9]=(i*R-e*L-r*S)*O,t[10]=(b*T-y*x+d*g)*O,t[11]=(f*x-h*T-p*g)*O,t[12]=(o*I-a*E-c*S)*O,t[13]=(e*E-i*I+n*S)*O,t[14]=(y*_-b*M-m*g)*O,t[15]=(h*M-f*_+u*g)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,p=r*h,b=r*f,y=a*h,m=a*f,d=o*f,g=c*l,_=c*h,x=c*f,M=i.x,T=i.y,v=i.z;return n[0]=(1-(y+d))*M,n[1]=(p+x)*M,n[2]=(b-_)*M,n[3]=0,n[4]=(p-x)*T,n[5]=(1-(u+d))*T,n[6]=(m+g)*T,n[7]=0,n[8]=(b+_)*v,n[9]=(m-g)*v,n[10]=(1-(u+y))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=hs.set(n[0],n[1],n[2]).length(),o=hs.set(n[4],n[5],n[6]).length(),c=hs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Hi.copy(this);let l=1/a,h=1/o,f=1/c;return Hi.elements[0]*=l,Hi.elements[1]*=l,Hi.elements[2]*=l,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,e.setFromRotationMatrix(Hi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=Fi,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-n),u=(e+t)/(e-t),p=(i+n)/(i-n),b,y;if(c)b=r/(a-r),y=a*r/(a-r);else if(o===Fi)b=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===tr)b=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=b,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Fi,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),p=-(i+n)/(i-n),b,y;if(c)b=1/(a-r),y=a/(a-r);else if(o===Fi)b=-2/(a-r),y=-(a+r)/(a-r);else if(o===tr)b=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=b,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Va.prototype.isMatrix4=!0;var qt=Va,hs=new k,Hi=new qt,af=new k(0,0,0),of=new k(1,1,1),En=new k,Vr=new k,Mi=new k,yh=new qt,_h=new Oe,Ui=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],f=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cf=0,Sh=new k,us=new Oe,ln=new qt,Hr=new k,Ws=new k,lf=new k,hf=new Oe,Mh=new k(1,0,0),wh=new k(0,1,0),Th=new k(0,0,1),Ah={type:"added"},uf={type:"removed"},ds={type:"childadded",child:null},Tc={type:"childremoved",child:null},Ce=class s extends tn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new Ui,i=new Oe,n=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ot}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Mh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return Sh.copy(t).applyQuaternion(this.quaternion),this.position.add(Sh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ln.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hr.copy(t):Hr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ln.lookAt(Ws,Hr,this.up):ln.lookAt(Hr,Ws,this.up),this.quaternion.setFromRotationMatrix(ln),n&&(ln.extractRotation(n.matrixWorld),us.setFromRotationMatrix(ln),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ah),ds.child=t,this.dispatchEvent(ds),ds.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(uf),Tc.child=t,this.dispatchEvent(Tc),Tc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ln.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ln.multiply(t.parent.matrixWorld)),t.applyMatrix4(ln),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ah),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,lf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,hf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),b=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),b.length>0&&(i.nodes=b)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ce.DEFAULT_UP=new k(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},df={type:"move"},Es=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,b=.005;l.inputState.pinching&&u>p+b?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-b&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(df)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Ac(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var $t=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=Qd(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=Ti){function i(r){r!==void 0&&parseFloat(r)<1&&Nt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Nt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Nt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ti){let i=Tu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Nt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mn(t.r),this.g=mn(t.g),this.b=mn(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ti){return ee.workingToColorSpace(ai.copy(this),t),Math.round(ie(ai.r*255,0,255))*65536+Math.round(ie(ai.g*255,0,255))*256+Math.round(ie(ai.b*255,0,255))}getHexString(t=Ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(n-r)/f+(n<r?6:0);break;case n:c=(r-i)/f+2;break;case r:c=(i-n)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=Ti){ee.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==Ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Wr);let i=yc(Rn.h,Wr.h,e),n=yc(Rn.s,Wr.s,e),r=yc(Rn.l,Wr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new $t;$t.NAMES=Tu;var $n=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new k,hn=new k,Ec=new k,un=new k,fs=new k,ps=new k,Eh=new k,Rc=new k,Cc=new k,Pc=new k,Ic=new de,Lc=new de,Dc=new de,Ln=class s{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Wi.subVectors(t,e),n.cross(Wi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Wi.subVectors(n,e),hn.subVectors(i,e),Ec.subVectors(t,e);let a=Wi.dot(Wi),o=Wi.dot(hn),c=Wi.dot(Ec),l=hn.dot(hn),h=hn.dot(Ec),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(l*c-o*h)*u,b=(a*h-o*c)*u;return r.set(1-p-b,b,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,un)===null?!1:un.x>=0&&un.y>=0&&un.x+un.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,un.x),c.addScaledVector(a,un.y),c.addScaledVector(o,un.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ic.setScalar(0),Lc.setScalar(0),Dc.setScalar(0),Ic.fromBufferAttribute(t,e),Lc.fromBufferAttribute(t,i),Dc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Lc,r.y),a.addScaledVector(Dc,r.z),a}static isFrontFacing(t,e,i,n){return Wi.subVectors(i,e),hn.subVectors(t,e),Wi.cross(hn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),hn.subVectors(this.a,this.b),Wi.cross(hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;fs.subVectors(n,i),ps.subVectors(r,i),Rc.subVectors(t,i);let c=fs.dot(Rc),l=ps.dot(Rc);if(c<=0&&l<=0)return e.copy(i);Cc.subVectors(t,n);let h=fs.dot(Cc),f=ps.dot(Cc);if(h>=0&&f<=h)return e.copy(n);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(fs,a);Pc.subVectors(t,r);let p=fs.dot(Pc),b=ps.dot(Pc);if(b>=0&&p<=b)return e.copy(r);let y=p*l-c*b;if(y<=0&&l>=0&&b<=0)return o=l/(l-b),e.copy(i).addScaledVector(ps,o);let m=h*b-p*f;if(m<=0&&f-h>=0&&p-b>=0)return Eh.subVectors(r,n),o=(f-h)/(f-h+(p-b)),e.copy(n).addScaledVector(Eh,o);let d=1/(m+y+u);return a=y*d,o=u*d,e.copy(i).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qr.copy(i.boundingBox)),qr.applyMatrix4(t.matrixWorld),this.union(qr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Xr.subVectors(this.max,qs),ms.subVectors(t.a,qs),gs.subVectors(t.b,qs),vs.subVectors(t.c,qs),Cn.subVectors(gs,ms),Pn.subVectors(vs,gs),jn.subVectors(ms,vs);let e=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-jn.z,jn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,jn.z,0,-jn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-jn.y,jn.x,0];return!Nc(e,ms,gs,vs,Xr)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,ms,gs,vs,Xr))?!1:(jr.crossVectors(Cn,Pn),e=[jr.x,jr.y,jr.z],Nc(e,ms,gs,vs,Xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},dn=[new k,new k,new k,new k,new k,new k,new k,new k],qi=new k,qr=new Oi,ms=new k,gs=new k,vs=new k,Cn=new k,Pn=new k,jn=new k,qs=new k,Xr=new k,jr=new k,Yn=new k;function Nc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Yn.fromArray(s,r);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),c=t.dot(Yn),l=e.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Ue=new k,Yr=new Wt,ff=0,Ai=class extends tn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ff++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xu,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=t!==void 0?xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ef(t,this.array)}};var sr=class extends Ai{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var rr=class extends Ai{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Ai{constructor(t,e,i){super(new Float32Array(t),e,i)}},pf=new Oi,Xs=new k,Fc=new k,ui=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xs.subVectors(t,this.center);let e=Xs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Xs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xs.copy(t.center).add(Fc)),this.expandByPoint(Xs.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mf=0,Di=new qt,Uc=new Ce,bs=new k,wi=new Oi,js=new Oi,je=new k,Pe=class s extends tn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($d(t)?rr:sr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,i){return Di.makeTranslation(t,e,i),this.applyMatrix4(Di),this}scale(t,e,i){return Di.makeScale(t,e,i),this.applyMatrix4(Di),this}lookAt(t){return Uc.lookAt(t),Uc.updateMatrix(),this.applyMatrix4(Uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(je.addVectors(wi.min,js.min),wi.expandByPoint(je),je.addVectors(wi.max,js.max),wi.expandByPoint(je)):(wi.expandByPoint(js.min),wi.expandByPoint(js.max))}wi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)je.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)je.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(t,l),je.add(bs)),n=Math.max(n,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ai(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new k,c[I]=new k;let h=new k,f=new k,u=new k,p=new Wt,b=new Wt,y=new Wt,m=new k,d=new k;function g(I,R,E){l[I]=l[R]=l[E]=1,h.fromBufferAttribute(i,I),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,E),p.fromBufferAttribute(r,I),b.fromBufferAttribute(r,R),y.fromBufferAttribute(r,E),f.sub(h),u.sub(h),b.sub(p),y.sub(p);let L=1/(b.x*y.y-y.x*b.y);isFinite(L)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-b.y).multiplyScalar(L),d.copy(u).multiplyScalar(b.x).addScaledVector(f,-y.x).multiplyScalar(L),o[I].add(m),o[R].add(m),o[E].add(m),c[I].add(d),c[R].add(d),c[E].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let I=0,R=_.length;I<R;++I){let E=_[I],L=E.start,N=E.count;for(let C=L,O=L+N;C<O;C+=3)g(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let x=new k,M=new k,T=new k,v=new k;function S(I){T.fromBufferAttribute(n,I),v.copy(T);let R=o[I];x.copy(R),x.sub(T.multiplyScalar(T.dot(R))).normalize(),M.crossVectors(v,R);let L=M.dot(c[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,L)}for(let I=0,R=i.count;I<R;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ai(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){let b=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,b),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,b),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),p=0,b=0;for(let y=0,m=c.length;y<m;y++){o.isInterleavedBufferAttribute?p=c[y]*o.data.stride+o.offset:p=c[y]*h;for(let d=0;d<h;d++)u[b++]=l[p++]}return new Ai(u,h,f)}if(this.index===null)return Nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],p=t(u,i);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Oc=new k,gf=new k,vf=new Ot,Xi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Oc.subVectors(i,e).cross(gf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Oc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||vf.getNormalMatrix(t),n=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bf=0,Dn=class extends tn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Bn,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Nt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Nt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Xi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fn=new k,zc=new k,Kr=new k,Jr=new k,ar=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){zc.copy(t).add(e).multiplyScalar(.5),Kr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Kr),o=Jr.dot(this.direction),c=-Jr.dot(Kr),l=Jr.lengthSq(),h=Math.abs(1-a*a),f,u,p,b;if(h>0)if(f=a*c-o,u=a*o-c,b=r*h,f>=0)if(u>=-b)if(u<=b){let y=1/h;f*=y,u*=y,p=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;else u<=-b?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l):u<=b?(f=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(zc).addScaledVector(Kr,u),p}intersectSphere(t,e){if(t.radius<0)return null;fn.subVectors(t.center,this.origin);let i=fn.dot(this.direction),n=fn.dot(fn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,n=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,n=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,p=t.z-a.z,b=e.x-a.x,y=e.y-a.y,m=e.z-a.z,d=i.x-a.x,g=i.y-a.y,_=i.z-a.z,x=Math.abs(c),M=Math.abs(l),T=Math.abs(h),v,S,I,R,E,L,N,C,O,B,z,et;if(x>=M&&x>=T?(I=c,L=f,O=b,et=d,c>=0?(v=l,S=h,R=u,E=p,N=y,C=m,B=g,z=_):(v=h,S=l,R=p,E=u,N=m,C=y,B=_,z=g)):M>=T?(I=l,L=u,O=y,et=g,l>=0?(v=h,S=c,R=p,E=f,N=m,C=b,B=_,z=d):(v=c,S=h,R=f,E=p,N=b,C=m,B=d,z=_)):(I=h,L=p,O=m,et=_,h>=0?(v=c,S=l,R=f,E=u,N=b,C=y,B=d,z=g):(v=l,S=c,R=u,E=f,N=y,C=b,B=g,z=d)),I===0)return null;let X=v/I,Q=S/I,it=1/I,St=R-X*L,Ut=E-Q*L,$=N-X*O,bt=C-Q*O,Mt=B-X*et,It=z-Q*et,xt=Mt*bt-It*$,Gt=St*It-Ut*Mt,Ne=$*Ut-bt*St;if(n){if(xt<0||Gt<0||Ne<0)return null}else if((xt<0||Gt<0||Ne<0)&&(xt>0||Gt>0||Ne>0))return null;let Dt=xt+Gt+Ne;if(Dt===0)return null;let pe=it*(xt*L+Gt*O+Ne*et);return(Dt>0?pe<0:pe>0)?null:this.at(pe/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Aa=class extends Dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=Zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rh=new qt,Kn=new ar,$r=new ui,Ch=new k,Zr=new k,Qr=new k,ta=new k,kc=new k,ea=new k,Ph=new k,ia=new k,ve=class extends Ce{constructor(t=new Pe,e=new Aa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){ea.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(kc.fromBufferAttribute(f,t),a?ea.addScaledVector(kc,h):ea.addScaledVector(kc.sub(e),h))}e.add(ea)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!($r.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere($r,Ch)===null||Kn.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Rh.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(Rh),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let b=0,y=u.length;b<y;b++){let m=u[b],d=a[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,M=_;x<M;x+=3){let T=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);n=na(this,d,t,i,l,h,f,T,v,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let b=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=b,d=y;m<d;m+=3){let g=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);n=na(this,a,t,i,l,h,f,g,_,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let b=0,y=u.length;b<y;b++){let m=u[b],d=a[m.materialIndex],g=Math.max(m.start,p.start),_=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let x=g,M=_;x<M;x+=3){let T=x,v=x+1,S=x+2;n=na(this,d,t,i,l,h,f,T,v,S),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let b=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=b,d=y;m<d;m+=3){let g=m,_=m+1,x=m+2;n=na(this,a,t,i,l,h,f,g,_,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function xf(s,t,e,i,n,r,a,o){let c;if(t.side===fi?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===en,o),c===null)return null;ia.copy(o),ia.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:s}}function na(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,Zr),s.getVertexPosition(c,Qr),s.getVertexPosition(l,ta);let h=xf(s,t,e,i,Zr,Qr,ta,Ph);if(h){let f=new k;Ln.getBarycoord(Ph,Zr,Qr,ta,f),n&&(h.uv=Ln.getInterpolatedAttribute(n,o,c,l,f,new Wt)),r&&(h.uv1=Ln.getInterpolatedAttribute(r,o,c,l,f,new Wt)),a&&(h.normal=Ln.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new k,materialIndex:0};Ln.getNormal(Zr,Qr,ta,u.normal),h.face=u,h.barycoord=f}return h}var or=class extends oi{constructor(t=null,e=1,i=1,n,r,a,o,c,l=Ye,h=Ye,f,u){super(null,a,o,c,l,h,n,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class extends Ai{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},xs=new qt,Ih=new qt,sa=[],Lh=new Oi,yf=new qt,Ys=new ve,Ks=new ui,Qe=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ze(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),Lh.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Lh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ui),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,xs),Ks.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(i),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,xs),Ih.multiplyMatrices(i,xs),Ys.matrixWorld=Ih,Ys.raycast(t,sa);for(let a=0,o=sa.length;a<o;a++){let c=sa[a];c.instanceId=r,c.object=this,e.push(c)}sa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ze(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new or(new Float32Array(n*this.count),n,this.count,Ka,ki));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jn=new ui,_f=new Wt(.5,.5),ra=new k,ji=class{constructor(t=new Xi,e=new Xi,i=new Xi,n=new Xi,r=new Xi,a=new Xi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],p=r[7],b=r[8],y=r[9],m=r[10],d=r[11],g=r[12],_=r[13],x=r[14],M=r[15];if(n[0].setComponents(l-a,p-h,d-b,M-g).normalize(),n[1].setComponents(l+a,p+h,d+b,M+g).normalize(),n[2].setComponents(l+o,p+f,d+y,M+_).normalize(),n[3].setComponents(l-o,p-f,d-y,M-_).normalize(),i)n[4].setComponents(c,u,m,x).normalize(),n[5].setComponents(l-c,p-u,d-m,M-x).normalize();else if(n[4].setComponents(l-c,p-u,d-m,M-x).normalize(),e===Fi)n[5].setComponents(l+c,p+u,d+m,M+x).normalize();else if(e===tr)n[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);let e=_f.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(ra.x=n.normal.x>0?t.max.x:t.min.x,ra.y=n.normal.y>0?t.max.y:t.min.y,ra.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(ra)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dh=new qt,Ea=class s{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ji),i[n].setFromProjectionMatrix(Dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ji),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Ra=class extends Dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nh=new qt,Wc=new ar,aa=new ui,oa=new k,vn=class extends Ce{constructor(t=new Pe,e=new Ra){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),aa.copy(i.boundingSphere),aa.applyMatrix4(n),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Nh.copy(n).invert(),Wc.copy(t.ray).applyMatrix4(Nh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let b=u,y=p;b<y;b++){let m=l.getX(b);oa.fromBufferAttribute(f,m),Fh(oa,m,c,n,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let b=u,y=p;b<y;b++)oa.fromBufferAttribute(f,b),Fh(oa,b,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fh(s,t,e,i,n,r,a){let o=Wc.distanceSqToPoint(s);if(o<e){let c=new k;Wc.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends oi{constructor(t=[],e=es,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var di=class extends oi{constructor(t,e,i=ti,n,r,a,o=Ye,c=Ye,l,h=gn,f=1){if(h!==gn&&h!==bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},lr=class extends di{constructor(t,e=ti,i=es,n,r,a=Ye,o=Ye,c,l=gn){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hr=class extends oi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Nn=class s extends Pe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,p=0;b("z","y","x",-1,-1,i,e,t,a,r,0),b("z","y","x",1,-1,i,e,-t,a,r,1),b("x","z","y",1,1,t,i,e,n,a,2),b("x","z","y",1,-1,t,i,-e,n,a,3),b("x","y","z",1,-1,t,e,i,n,r,4),b("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function b(y,m,d,g,_,x,M,T,v,S,I){let R=x/v,E=M/S,L=x/2,N=M/2,C=T/2,O=v+1,B=S+1,z=0,et=0,X=new k;for(let Q=0;Q<B;Q++){let it=Q*E-N;for(let St=0;St<O;St++){let Ut=St*R-L;X[y]=Ut*g,X[m]=it*_,X[d]=C,l.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[d]=T>0?1:-1,h.push(X.x,X.y,X.z),f.push(St/v),f.push(1-Q/S),z+=1}}for(let Q=0;Q<S;Q++)for(let it=0;it<v;it++){let St=u+it+O*Q,Ut=u+it+O*(Q+1),$=u+(it+1)+O*(Q+1),bt=u+(it+1)+O*Q;c.push(St,Ut,bt),c.push(Ut,$,bt),et+=6}o.addGroup(p,et,I),p+=et,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rs=class s extends Pe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],u=[],p=[],b=0,y=[],m=i/2,d=0;g(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(u,3)),this.setAttribute("uv",new Jt(p,2));function g(){let x=new k,M=new k,T=0,v=(e-t)/i;for(let S=0;S<=r;S++){let I=[],R=S/r,E=R*(e-t)+t;for(let L=0;L<=n;L++){let N=L/n,C=N*c+o,O=Math.sin(C),B=Math.cos(C);M.x=E*O,M.y=-R*i+m,M.z=E*B,f.push(M.x,M.y,M.z),x.set(O,v,B).normalize(),u.push(x.x,x.y,x.z),p.push(N,1-R),I.push(b++)}y.push(I)}for(let S=0;S<n;S++)for(let I=0;I<r;I++){let R=y[I][S],E=y[I+1][S],L=y[I+1][S+1],N=y[I][S+1];(t>0||I!==0)&&(h.push(R,E,N),T+=3),(e>0||I!==r-1)&&(h.push(E,L,N),T+=3)}l.addGroup(d,T,0),d+=T}function _(x){let M=b,T=new Wt,v=new k,S=0,I=x===!0?t:e,R=x===!0?1:-1;for(let L=1;L<=n;L++)f.push(0,m*R,0),u.push(0,R,0),p.push(.5,.5),b++;let E=b;for(let L=0;L<=n;L++){let C=L/n*c+o,O=Math.cos(C),B=Math.sin(C);v.x=I*B,v.y=m*R,v.z=I*O,f.push(v.x,v.y,v.z),u.push(0,R,0),T.x=O*.5+.5,T.y=B*.5*R+.5,p.push(T.x,T.y),b++}for(let L=0;L<n;L++){let N=M+L,C=E+L;x===!0?h.push(C,C+1,N):h.push(C+1,C,N),S+=3}l.addGroup(d,S,x===!0?1:2),d+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ur=class s extends Pe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),l(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let _=new k,x=new k,M=new k;for(let T=0;T<e.length;T+=3)p(e[T+0],_),p(e[T+1],x),p(e[T+2],M),c(_,x,M,g)}function c(g,_,x,M){let T=M+1,v=[];for(let S=0;S<=T;S++){v[S]=[];let I=g.clone().lerp(x,S/T),R=_.clone().lerp(x,S/T),E=T-S;for(let L=0;L<=E;L++)L===0&&S===T?v[S][L]=I:v[S][L]=I.clone().lerp(R,L/E)}for(let S=0;S<T;S++)for(let I=0;I<2*(T-S)-1;I++){let R=Math.floor(I/2);I%2===0?(u(v[S][R+1]),u(v[S+1][R]),u(v[S][R])):(u(v[S][R+1]),u(v[S+1][R+1]),u(v[S+1][R]))}}function l(g){let _=new k;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(g),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let g=new k;for(let _=0;_<r.length;_+=3){g.x=r[_+0],g.y=r[_+1],g.z=r[_+2];let x=m(g)/2/Math.PI+.5,M=d(g)/Math.PI+.5;a.push(x,1-M)}b(),f()}function f(){for(let g=0;g<a.length;g+=6){let _=a[g+0],x=a[g+2],M=a[g+4],T=Math.max(_,x,M),v=Math.min(_,x,M);T>.9&&v<.1&&(_<.2&&(a[g+0]+=1),x<.2&&(a[g+2]+=1),M<.2&&(a[g+4]+=1))}}function u(g){r.push(g.x,g.y,g.z)}function p(g,_){let x=g*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function b(){let g=new k,_=new k,x=new k,M=new k,T=new Wt,v=new Wt,S=new Wt;for(let I=0,R=0;I<r.length;I+=9,R+=6){g.set(r[I+0],r[I+1],r[I+2]),_.set(r[I+3],r[I+4],r[I+5]),x.set(r[I+6],r[I+7],r[I+8]),T.set(a[R+0],a[R+1]),v.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),M.copy(g).add(_).add(x).divideScalar(3);let E=m(M);y(T,R+0,g,E),y(v,R+2,_,E),y(S,R+4,x,E)}}function y(g,_,x,M){M<0&&g.x===1&&(a[_]=g.x-1),x.x===0&&x.z===0&&(a[_]=M/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function d(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Fn=class s extends ur{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var dr=class s extends ur{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ke=class s extends Pe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,f=t/o,u=e/c,p=[],b=[],y=[],m=[];for(let d=0;d<h;d++){let g=d*u-a;for(let _=0;_<l;_++){let x=_*f-r;b.push(x,-g,0),y.push(0,0,1),m.push(_/o),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let g=0;g<o;g++){let _=g+l*d,x=g+l*(d+1),M=g+1+l*(d+1),T=g+1+l*d;p.push(_,x,T),p.push(x,M,T)}this.setIndex(p),this.setAttribute("position",new Jt(b,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var fr=class s extends Pe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,u=new k,p=[],b=[],y=[],m=[];for(let d=0;d<=i;d++){let g=[],_=d/i,x=a+_*o,M=t*Math.cos(x),T=Math.sqrt(t*t-M*M),v=0;d===0&&a===0?v=.5/e:d===i&&c===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let I=S/e,R=n+I*r;f.x=-T*Math.cos(R),f.y=M,f.z=T*Math.sin(R),b.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),m.push(I+v,1-_),g.push(l++)}h.push(g)}for(let d=0;d<i;d++)for(let g=0;g<e;g++){let _=h[d][g+1],x=h[d][g],M=h[d+1][g],T=h[d+1][g+1];(d!==0||a>0)&&p.push(_,x,T),(d!==i-1||c<Math.PI)&&p.push(x,M,T)}this.setIndex(p),this.setAttribute("position",new Jt(b,3)),this.setAttribute("normal",new Jt(y,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pr=class s extends Pe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],f=[],u=new k,p=new k,b=new k;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let d=0;d<=n;d++){let g=d/n*r;p.x=(t+e*Math.cos(m))*Math.cos(g),p.y=(t+e*Math.cos(m))*Math.sin(g),p.z=e*Math.sin(m),l.push(p.x,p.y,p.z),u.x=t*Math.cos(g),u.y=t*Math.sin(g),b.subVectors(p,u).normalize(),h.push(b.x,b.y,b.z),f.push(d/n),f.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=n;m++){let d=(n+1)*y+m-1,g=(n+1)*(y-1)+m-1,_=(n+1)*(y-1)+m,x=(n+1)*y+m;c.push(d,g,x),c.push(g,_,x)}this.setIndex(c),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ns(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Uh(n))n.isRenderTargetTexture?(Nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Uh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=ns(s[e]);for(let n in i)t[n]=i[n]}return t}function Uh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Au={clone:ns,merge:ci},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(n.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new de().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ca=class extends zi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Cs=class extends Dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends Dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ys(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ca(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Un=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ia=class extends Un{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-i;break;case Hc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,c=2*i-e;break;case Hc:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,b=(i-e)/(n-e),y=b*b,m=y*b,d=-u*m+2*u*y-u*b,g=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*b+1,_=(-1-p)*m+(1.5+p)*y+.5*b,x=p*m-p*y;for(let M=0;M!==o;++M)r[M]=d*a[h+M]+g*a[l+M]+_*a[c+M]+x*a[f+M];return r}},La=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Da=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Na=class extends Un{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let b=(i-e)/(n-e),y=1-b;for(let m=0;m!==o;++m)r[m]=a[l+m]*y+a[c+m]*b;return r}let u=o*2,p=t-1;for(let b=0;b!==o;++b){let y=a[l+b],m=a[c+b],d=p*u+b*2,g=f[d],_=f[d+1],x=t*u+b*2,M=h[x],T=h[x+1],v=Af(i,e,g,M,n);r[b]=Eu(v,y,_,T,m)}return r}};function Eu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Tf(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Af(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Eu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=Tf(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Ei=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ys(e,this.TimeBufferType),this.values=ys(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ys(t.times,Array),values:ys(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ca(t.settings)&&(i.settings={inTangents:ys(t.settings.inTangents,Array),outTangents:ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Na(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case _a:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Nt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return _a;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;ca(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ca(this.settings)&&(zh(this.settings.inTangents,t),zh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&Zd(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let f=o*i,u=f-i,p=f+i;for(let b=0;b!==i;++b){let y=e[f+b];if(y!==e[u+b]||y!==e[p+b]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ca(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Oh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function zh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=_a;var On=class extends Ei{constructor(t,e,i){super(t,e,i)}};On.prototype.ValueTypeName="bool";On.prototype.ValueBufferType=Array;On.prototype.DefaultInterpolation=$s;On.prototype.InterpolantFactoryMethodLinear=void 0;On.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Fa.prototype.ValueTypeName="color";var Ua=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};Ua.prototype.ValueTypeName="number";var Oa=class extends Un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)Oe.slerpFlat(r,0,a,l-o,a,l,c);return r}},mr=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var zn=class extends Ei{constructor(t,e,i){super(t,e,i)}};zn.prototype.ValueTypeName="string";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=$s;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Ei{constructor(t,e,i,n){super(t,e,i,n)}};za.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let p=l[f],b=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ru=new ka,Ba=class{constructor(t){this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=new k,ha=new Oe,Zi=new k,Zn=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ha,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ha,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(la,ha,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ha,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},In=new k,kh=new Wt,Bh=new Wt,Ge=class extends Zn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(xc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Bh),e.subVectors(Bh,kh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kn=class extends Zn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gr=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var _s=-90,Ss=1,Ps=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ge(_s,Ss,t,e);n.layers=this.layers,this.add(n);let r=new Ge(_s,Ss,t,e);r.layers=this.layers,this.add(r);let a=new Ge(_s,Ss,t,e);a.layers=this.layers,this.add(a);let o=new Ge(_s,Ss,t,e);o.layers=this.layers,this.add(o);let c=new Ge(_s,Ss,t,e);c.layers=this.layers,this.add(c);let l=new Ge(_s,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===tr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),b=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=b,i.texture.needsPMREMUpdate=!0}},Ga=class extends Ge{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var _l="\\[\\]\\.:\\/",Ef=new RegExp("["+_l+"]","g"),Sl="[^"+_l+"]",Rf="[^"+_l.replace("\\.","")+"]",Cf=/((?:WC+[\/:])*)/.source.replace("WC",Sl),Pf=/(WCOD+)?/.source.replace("WCOD",Rf),If=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Lf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Df=new RegExp("^"+Cf+Pf+If+Lf+"$"),Nf=["material","materials","bones","map"],qc=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ef,"")}static parseTrackName(t){let e=Df.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Nf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=qc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jb=new Float32Array(1);var Rl=class Rl{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Rl.prototype.isMatrix2=!0;var Xc=Rl;function Ml(s,t,e,i){let n=Ff(i);switch(e){case ul:return s*t;case Ka:return s*t/n.components*n.byteLength;case Ja:return s*t/n.components*n.byteLength;case Gn:return s*t*2/n.components*n.byteLength;case $a:return s*t*2/n.components*n.byteLength;case dl:return s*t*3/n.components*n.byteLength;case Ki:return s*t*4/n.components*n.byteLength;case Za:return s*t*4/n.components*n.byteLength;case xr:case yr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _r:case Sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case to:case io:return Math.max(s,16)*Math.max(t,8)/4;case Qa:case eo:return Math.max(s,8)*Math.max(t,8)/2;case no:case so:case ao:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ro:case Mr:case co:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case uo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case fo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case po:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case go:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case So:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case wo:case To:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Eo:case Ro:return Math.ceil(s/4)*Math.ceil(t/4)*8;case wr:case Co:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(s){switch(s){case pi:case ol:return{byteLength:1,components:1};case Ds:case cl:case mi:return{byteLength:2,components:1};case ja:case Ya:return{byteLength:2,components:4};case ti:case Xa:case ki:return{byteLength:4,components:1};case ll:case hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ju(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Of(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(s.bindBuffer(l,o),f.length===0)s.bufferSubData(l,0,h);else{f.sort((p,b)=>p.start-b.start);let u=0;for(let p=1;p<f.length;p++){let b=f[u],y=f[p];y.start<=b.start+b.count+1?b.count=Math.max(b.count,y.start+y.count-b.start):(++u,f[u]=y)}f.length=u+1;for(let p=0,b=f.length;p<b;p++){let y=f[p];s.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wf=`#ifdef USE_AOMAP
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
#endif`,qf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,jf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Zf=`#ifdef USE_BUMPMAP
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Tp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Up=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sm=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,qm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,ng=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,lg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:zf,alphahash_pars_fragment:kf,alphamap_fragment:Bf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Wf,aomap_pars_fragment:qf,batching_pars_vertex:Xf,batching_vertex:jf,begin_vertex:Yf,beginnormal_vertex:Kf,bsdfs:Jf,iridescence_fragment:$f,bumpmap_pars_fragment:Zf,clipping_planes_fragment:Qf,clipping_planes_pars_fragment:tp,clipping_planes_pars_vertex:ep,clipping_planes_vertex:ip,color_fragment:np,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:ap,common:op,defaultnormal_vertex:cp,displacementmap_pars_vertex:lp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:vp,envmap_pars_vertex:bp,envmap_physical_pars_fragment:Cp,envmap_vertex:xp,fog_vertex:yp,fog_pars_vertex:_p,fog_fragment:Sp,fog_pars_fragment:Mp,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Tp,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Ep,lights_pars_begin:Rp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Lp,lights_phong_pars_fragment:Dp,lights_physical_fragment:Np,lights_physical_pars_fragment:Fp,lights_fragment_begin:Up,lights_fragment_maps:Op,lights_fragment_end:zp,lightprobes_pars_fragment:kp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Hp,map_fragment:Wp,map_pars_fragment:qp,map_particle_fragment:Xp,map_particle_pars_fragment:jp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Jp,morphcolor_vertex:$p,morphnormal_vertex:Zp,morphtarget_pars_vertex:Qp,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:im,normal_pars_fragment:nm,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:cm,clearcoat_pars_fragment:lm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:vm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:ym,shadowmap_vertex:_m,shadowmask_pars_fragment:Sm,skinbase_vertex:Mm,skinning_pars_vertex:wm,skinning_vertex:Tm,skinnormal_vertex:Am,specularmap_fragment:Em,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Pm,transmission_fragment:Im,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Nm,uv_vertex:Fm,worldpos_vertex:Um,background_vert:Om,background_frag:zm,backgroundCube_vert:km,backgroundCube_frag:Bm,cube_vert:Gm,cube_frag:Vm,depth_vert:Hm,depth_frag:Wm,distance_vert:qm,distance_frag:Xm,equirect_vert:jm,equirect_frag:Ym,linedashed_vert:Km,linedashed_frag:Jm,meshbasic_vert:$m,meshbasic_frag:Zm,meshlambert_vert:Qm,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ig,meshnormal_vert:ng,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:cg,meshtoon_vert:lg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg},vt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},rn={basic:{uniforms:ci([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:ci([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:ci([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:ci([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:ci([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:ci([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:ci([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:ci([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:ci([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:ci([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:ci([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:ci([vt.common,vt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:ci([vt.lights,vt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};rn.physical={uniforms:ci([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Po={r:0,b:0,g:0},vg=new qt,$u=new Ot;$u.set(-1,0,0,0,1,0,0,0,1);function bg(s,t,e,i,n,r){let a=new $t(0),o=n===!0?0:1,c,l,h=null,f=0,u=null;function p(g){let _=g.isScene===!0?g.background:null;if(_&&_.isTexture){let x=g.backgroundBlurriness>0;_=t.get(_,x)}return _}function b(g){let _=!1,x=p(g);x===null?m(a,o):x&&x.isColor&&(m(x,1),_=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(g,_){let x=p(_);x&&x.isCubeTexture?(l===void 0&&(l=new ve(new Nn(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:ns(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(_.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply($u),l.material.toneMapped=ee.getTransfer(x.colorSpace)!==ue,(h!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ve(new Ke(2,2),new zi({name:"BackgroundMaterial",uniforms:ns(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(x.colorSpace)!==ue,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function m(g,_){g.getRGB(Po,yl(s)),e.buffers.color.setClear(Po.r,Po.g,Po.b,_,r)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,_=1){a.set(g),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,m(a,o)},render:b,addToRenderList:y,dispose:d}}function xg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(E,L,N,C,O){let B=!1,z=f(E,C,N,L);r!==z&&(r=z,l(r.object)),B=p(E,C,N,O),B&&b(E,C,N,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,x(E,L,N,C),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return s.createVertexArray()}function l(E){return s.bindVertexArray(E)}function h(E){return s.deleteVertexArray(E)}function f(E,L,N,C){let O=C.wireframe===!0,B=i[L.id];B===void 0&&(B={},i[L.id]=B);let z=E.isInstancedMesh===!0?E.id:0,et=B[z];et===void 0&&(et={},B[z]=et);let X=et[N.id];X===void 0&&(X={},et[N.id]=X);let Q=X[O];return Q===void 0&&(Q=u(c()),X[O]=Q),Q}function u(E){let L=[],N=[],C=[];for(let O=0;O<e;O++)L[O]=0,N[O]=0,C[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:C,object:E,attributes:{},index:null}}function p(E,L,N,C){let O=r.attributes,B=L.attributes,z=0,et=N.getAttributes();for(let X in et)if(et[X].location>=0){let it=O[X],St=B[X];if(St===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(St=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(St=E.instanceColor)),it===void 0||it.attribute!==St||St&&it.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==C}function b(E,L,N,C){let O={},B=L.attributes,z=0,et=N.getAttributes();for(let X in et)if(et[X].location>=0){let it=B[X];it===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(it=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(it=E.instanceColor));let St={};St.attribute=it,it&&it.data&&(St.data=it.data),O[X]=St,z++}r.attributes=O,r.attributesNum=z,r.index=C}function y(){let E=r.newAttributes;for(let L=0,N=E.length;L<N;L++)E[L]=0}function m(E){d(E,0)}function d(E,L){let N=r.newAttributes,C=r.enabledAttributes,O=r.attributeDivisors;N[E]=1,C[E]===0&&(s.enableVertexAttribArray(E),C[E]=1),O[E]!==L&&(s.vertexAttribDivisor(E,L),O[E]=L)}function g(){let E=r.newAttributes,L=r.enabledAttributes;for(let N=0,C=L.length;N<C;N++)L[N]!==E[N]&&(s.disableVertexAttribArray(N),L[N]=0)}function _(E,L,N,C,O,B,z){z===!0?s.vertexAttribIPointer(E,L,N,O,B):s.vertexAttribPointer(E,L,N,C,O,B)}function x(E,L,N,C){y();let O=C.attributes,B=N.getAttributes(),z=L.defaultAttributeValues;for(let et in B){let X=B[et];if(X.location>=0){let Q=O[et];if(Q===void 0&&(et==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),et==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){let it=Q.normalized,St=Q.itemSize,Ut=t.get(Q);if(Ut===void 0)continue;let $=Ut.buffer,bt=Ut.type,Mt=Ut.bytesPerElement,It=bt===s.INT||bt===s.UNSIGNED_INT||Q.gpuType===Xa;if(Q.isInterleavedBufferAttribute){let xt=Q.data,Gt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ne=Q.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Dt=0;Dt<X.locationSize;Dt++)d(X.location+Dt,xt.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Dt=0;Dt<X.locationSize;Dt++)m(X.location+Dt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Dt=0;Dt<X.locationSize;Dt++)_(X.location+Dt,St/X.locationSize,bt,it,Gt*Mt,(Ne+St/X.locationSize*Dt)*Mt,It)}else{if(Q.isInstancedBufferAttribute){for(let xt=0;xt<X.locationSize;xt++)d(X.location+xt,Q.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xt=0;xt<X.locationSize;xt++)m(X.location+xt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let xt=0;xt<X.locationSize;xt++)_(X.location+xt,St/X.locationSize,bt,it,St*Mt,St/X.locationSize*xt*Mt,It)}}else if(z!==void 0){let it=z[et];if(it!==void 0)switch(it.length){case 2:s.vertexAttrib2fv(X.location,it);break;case 3:s.vertexAttrib3fv(X.location,it);break;case 4:s.vertexAttrib4fv(X.location,it);break;default:s.vertexAttrib1fv(X.location,it)}}}}g()}function M(){I();for(let E in i){let L=i[E];for(let N in L){let C=L[N];for(let O in C){let B=C[O];for(let z in B)h(B[z].object),delete B[z];delete C[O]}}delete i[E]}}function T(E){if(i[E.id]===void 0)return;let L=i[E.id];for(let N in L){let C=L[N];for(let O in C){let B=C[O];for(let z in B)h(B[z].object),delete B[z];delete C[O]}}delete i[E.id]}function v(E){for(let L in i){let N=i[L];for(let C in N){let O=N[C];if(O[E.id]===void 0)continue;let B=O[E.id];for(let z in B)h(B[z].object),delete B[z];delete O[E.id]}}}function S(E){for(let L in i){let N=i[L],C=E.isInstancedMesh===!0?E.id:0,O=N[C];if(O!==void 0){for(let B in O){let z=O[B];for(let et in z)h(z[et].object),delete z[et];delete O[B]}delete N[C],Object.keys(N).length===0&&delete i[L]}}}function I(){R(),a=!0,r!==n&&(r=n,l(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:g}}function yg(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _g(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ki&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==pi&&v!==ki&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Nt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),M=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:b,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:g,maxVaryings:_,maxFragmentUniforms:x,maxSamples:M,samples:T}}function Sg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Xi,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||n;return n=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let b=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=s.get(f);if(!n||b===null||b.length===0||r&&!m)r?h(null):l();else{let g=r?0:i,_=g*4,x=d.clippingState||null;c.value=x,x=h(b,u,_,p);for(let M=0;M!==_;++M)x[M]=e[M];d.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=g}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,b){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,b!==!0||m===null){let d=p+y*4,g=u.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==y;++_,x+=4)a.copy(f[_]).applyMatrix4(g,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Cr=class extends Se{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new cr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Nn(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:fi,blending:Qn});r.uniforms.tEquirect.value=e;let a=new ve(n,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=hi),new Ps(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Cu=256,Mg=3,wg=20,Zu=256,Qu=16,Tg=3,Ag=new k,Eg=new $t,Lo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new ve(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Ag}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,b=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Eg));let m=new Ps(i,n,h);return m.position.copy(o),m.update(c,t),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=b,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cu,wu(t))}_fromTexture(t,e){t.mapping===es||t.mapping===Ls?this._setSize(t.image.length===0?Cu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Pu(t,!1,!1),i=Math.log2(t)-Mg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===es||t.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Iu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Rg(),this._integrationMaterial=Cg());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qu);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Tg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Pg());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Pu(s,t,e){return new Cr(s,{minFilter:Yi,generateMipmaps:t,type:mi,colorSpace:Zs,depthBuffer:e})}function Pr(s,t,e){return new zi({name:s,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:e,side:fi,blending:Qn,depthTest:!1,depthWrite:!1})}function Rg(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function Cg(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qu}},`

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
	`)}function Pg(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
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
	`)}function Iu(){return Pr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lu(){return Pr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ig(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ha||p===Wa)if(t.has(u)){let b=t.get(u).texture;return o(b,u.mapping)}else{let b=u.image;if(b&&b.height>0){let y=new Cr(b.height);return y.fromEquirectangularTexture(s,u),t.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,b=p===Ha||p===Wa,y=p===es||p===Ls;if(b||y){let m=e.get(u),d=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return i===null&&(i=new Lo(s)),m=b?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let g=u.image;return b&&g&&g.height>0||y&&g&&c(g)?(i===null&&(i=new Lo(s)),m=b?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===Ha?u.mapping=es:p===Wa&&(u.mapping=Ls),u}function c(u){let p=0,b=6;for(let y=0;y<b;y++)u[y]!==void 0&&p++;return p===b}function l(u){let p=u.target;p.removeEventListener("dispose",l);let b=t.get(p);b!==void 0&&(t.delete(p),b.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let b=e.get(p);b!==void 0&&(e.delete(p),b.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Lg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Js("WebGLRenderer: "+i+" extension not supported."),n}}}function Dg(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(b=>delete n[b]);function o(b){c(b.target)}function c(b){b.index!==null&&t.remove(b.index);for(let m in b.attributes)t.remove(b.attributes[m]);b.removeEventListener("dispose",o),delete n[b.id],a.unregister(b);let y=r.get(b);y&&(t.remove(y),r.delete(b)),i.releaseStatesOfGeometry(b),b.isInstancedBufferGeometry===!0&&delete b._maxInstanceCount,e.memory.geometries--}function l(b,y){return n[y.id]!==void 0||(y.addEventListener("dispose",o),n[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(b){let y=b.attributes;for(let m in y)t.update(y[m],s.ARRAY_BUFFER)}function f(b){let y=b.index,m=b.attributes.position,d=0;if(m===void 0)return;let g=y!==null?y.array.length:m.array.length/3-1,_=m.count>=65535?rr:sr,x=new _(Math.ceil(g/3)*6,1),M=x.array;if(y!==null){let v=y.array;d=y.version;for(let S=0,I=0;S<g;S+=3){let R=v[S+0],E=v[S+1],L=v[S+2];M[I++]=R,M[I++]=E,M[I++]=E,M[I++]=L,M[I++]=L,M[I++]=R}}else{d=m.version;for(let v=0,S=0;v<g;v+=3){let I=v+0,R=v+1,E=v+2;M[S++]=I,M[S++]=R,M[S++]=R,M[S++]=E,M[S++]=E,M[S++]=I}}x.version=d;let T=r.get(b);T&&t.remove(T),r.set(b,x)}function u(b){let y=r.get(b);if(y){let m=b.index;m!==null&&y.version<m.version&&f(b)}else f(b);return r.get(b)}function p(){for(let b in n){let y=n[b].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function Ng(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){s.drawElements(i,u,r,f*a),e.update(u,i,1)}function l(f,u,p){p!==0&&(s.drawElementsInstanced(i,u,r,f*a,p),e.update(u,i,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Fg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Ug(s,t,e){let i=new WeakMap,n=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,b=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;p===!0&&(_=1),b===!0&&(_=2),y===!0&&(_=3);let x=o.attributes.position.count*_,M=1;x>t.maxTextureSize&&(M=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*M*4*f),v=new ir(T,x,M,f);v.type=ki,v.needsUpdate=!0;let S=_*4;for(let R=0;R<f;R++){let E=m[R],L=d[R],N=g[R],C=x*M*4*R;for(let O=0;O<E.count;O++){let B=O*S;p===!0&&(n.fromBufferAttribute(E,O),T[C+B+0]=n.x,T[C+B+1]=n.y,T[C+B+2]=n.z,T[C+B+3]=0),b===!0&&(n.fromBufferAttribute(L,O),T[C+B+4]=n.x,T[C+B+5]=n.y,T[C+B+6]=n.z,T[C+B+7]=0),y===!0&&(n.fromBufferAttribute(N,O),T[C+B+8]=n.x,T[C+B+9]=n.y,T[C+B+10]=n.z,T[C+B+11]=N.itemSize===4?n.w:1)}}u={count:f,texture:v,size:new Wt(x,M)},i.set(o,u),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let b=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",b),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Og(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,f=l.geometry,u=t.get(l,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var zg={[Qc]:"LINEAR_TONE_MAPPING",[tl]:"REINHARD_TONE_MAPPING",[el]:"CINEON_TONE_MAPPING",[il]:"ACES_FILMIC_TONE_MAPPING",[sl]:"AGX_TONE_MAPPING",[rl]:"NEUTRAL_TONE_MAPPING",[nl]:"CUSTOM_TONE_MAPPING"};function kg(s,t,e,i,n,r){let a=new Se(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Pe;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ve(h,f),p=new kn(-1,1,1,-1,0,1),b=null,y=null,m=!1,d,g=null,_=[],x=!1;this.setSize=function(M,T){a.setSize(M,T),o!==null&&o.setSize(M,T),c!==null&&c.setSize(M,T);for(let v=0;v<_.length;v++){let S=_[v];S.setSize&&S.setSize(M,T)}},this.setEffects=function(M){_=M,x=_.length>0&&_[0].isRenderPass===!0;let T=a.width,v=a.height;_.length>0&&o===null&&(o=new Se(T,v,{type:mi,depthBuffer:!1,stencilBuffer:!1}),c=new Se(T,v,{type:mi,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&_.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&l===null&&(l=new di(T,v),r===!0&&(l.format=bn,l.type=is)),a.dispose(),a.depthTexture=S?l:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<_.length;I++){let R=_[I];R.setSize&&R.setSize(T,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,T){if(m||M.toneMapping===nn&&_.length===0)return!1;if(g=T,T!==null){let v=T.width,S=T.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return x===!1&&M.setRenderTarget(a),d=M.toneMapping,M.toneMapping=nn,!0},this.hasRenderPass=function(){return x},this.end=function(M,T){M.toneMapping=d,m=!0;let v=a,S=o;for(let I=0;I<_.length;I++){let R=_[I];R.enabled!==!1&&(R.render(M,S,v,T),R.needsSwap!==!1&&(v=S,S=S===o?c:o))}if(b!==M.outputColorSpace||y!==M.toneMapping){b=M.outputColorSpace,y=M.toneMapping,f.defines={},ee.getTransfer(b)===ue&&(f.defines.SRGB_TRANSFER="");let I=zg[y];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,M.setRenderTarget(g),M.render(u,p),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var td=new oi,ed=new di(1,1),id=new lr(1),nd=new ir,sd=new Ta,rd=new cr,Du=[],Nu=[],Fu=new Float32Array(16),Uu=new Float32Array(9),Ou=new Float32Array(4);function Us(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Du[n];if(r===void 0&&(r=new Float32Array(n),Du[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ve(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function He(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Do(s,t){let e=Nu[t];e===void 0&&(e=new Int32Array(t),Nu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Bg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2fv(this.addr,t),He(e,t)}}function Vg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;s.uniform3fv(this.addr,t),He(e,t)}}function Hg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4fv(this.addr,t),He(e,t)}}function Wg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Ou.set(i),s.uniformMatrix2fv(this.addr,!1,Ou),He(e,i)}}function qg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Uu.set(i),s.uniformMatrix3fv(this.addr,!1,Uu),He(e,i)}}function Xg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Fu.set(i),s.uniformMatrix4fv(this.addr,!1,Fu),He(e,i)}}function jg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2iv(this.addr,t),He(e,t)}}function Kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3iv(this.addr,t),He(e,t)}}function Jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4iv(this.addr,t),He(e,t)}}function $g(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Zg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;s.uniform2uiv(this.addr,t),He(e,t)}}function Qg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;s.uniform3uiv(this.addr,t),He(e,t)}}function t0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;s.uniform4uiv(this.addr,t),He(e,t)}}function No(s){return s.version===0&&(s.compareFunction=gl,s.needsUpdate=!0),s}function e0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=No(ed):r=td,e.setTexture2D(t||r,n)}function i0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||sd,n)}function n0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=No(id):r=rd,e.setTextureCube(t||r,n)}function s0(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||nd,n)}function r0(s){switch(s){case 5126:return Bg;case 35664:return Gg;case 35665:return Vg;case 35666:return Hg;case 35674:return Wg;case 35675:return qg;case 35676:return Xg;case 5124:case 35670:return jg;case 35667:case 35671:return Yg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Zg;case 36295:return Qg;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return s0}}function a0(s,t){s.uniform1fv(this.addr,t)}function o0(s,t){let e=Us(t,this.size,2);s.uniform2fv(this.addr,e)}function c0(s,t){let e=Us(t,this.size,3);s.uniform3fv(this.addr,e)}function l0(s,t){let e=Us(t,this.size,4);s.uniform4fv(this.addr,e)}function h0(s,t){let e=Us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function u0(s,t){let e=Us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function d0(s,t){let e=Us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function f0(s,t){s.uniform1iv(this.addr,t)}function p0(s,t){s.uniform2iv(this.addr,t)}function m0(s,t){s.uniform3iv(this.addr,t)}function g0(s,t){s.uniform4iv(this.addr,t)}function v0(s,t){s.uniform1uiv(this.addr,t)}function b0(s,t){s.uniform2uiv(this.addr,t)}function x0(s,t){s.uniform3uiv(this.addr,t)}function y0(s,t){s.uniform4uiv(this.addr,t)}function _0(s,t,e){let i=this.cache,n=t.length,r=Do(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=No(ed):a=td;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function S0(s,t,e){let i=this.cache,n=t.length,r=Do(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||sd,r[a])}function M0(s,t,e){let i=this.cache,n=t.length,r=Do(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),He(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=No(id):a=rd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function w0(s,t,e){let i=this.cache,n=t.length,r=Do(e,n);Ve(i,r)||(s.uniform1iv(this.addr,r),He(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||nd,r[a])}function T0(s){switch(s){case 5126:return a0;case 35664:return o0;case 35665:return c0;case 35666:return l0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return b0;case 36295:return x0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return S0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return w0}}var Il=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r0(e.type)}},Ll=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T0(e.type)}},Dl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Cl=/(\w+)(\])?(\[|\.)?/g;function zu(s,t){s.seq.push(t),s.map[t.id]=t}function A0(s,t,e){let i=s.name,n=i.length;for(Cl.lastIndex=0;;){let r=Cl.exec(i),a=Cl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){zu(e,l===void 0?new Il(o,s,t):new Ll(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Dl(o),zu(e,f)),e=f}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);A0(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ku(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var E0=37297,R0=0;function C0(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Bu=new Ot;function P0(s){ee._getMatrix(Bu,ee.workingColorSpace,s);let t=`mat3( ${Bu.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case Qs:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return Nt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Gu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+C0(s.getShaderSource(t),o)}else return r}function I0(s,t){let e=P0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L0={[Qc]:"Linear",[tl]:"Reinhard",[el]:"Cineon",[il]:"ACESFilmic",[sl]:"AgX",[rl]:"Neutral",[nl]:"Custom"};function D0(s,t){let e=L0[t];return e===void 0?(Nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new k;function N0(){ee.getLuminanceCoefficients(Io);let s=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function F0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function U0(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function O0(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Rr(s){return s!==""}function Vu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(s){return s.replace(z0,k0)}function k0(s,t){let e=Yt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nl(e)}var B0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wu(s){return s.replace(B0,G0)}function G0(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function qu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var V0={[vr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function H0(s){return V0[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[Ls]:"ENVMAP_MODE_REFRACTION"};function q0(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":W0[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X0={[Zc]:"ENVMAP_BLENDING_MULTIPLY",[cu]:"ENVMAP_BLENDING_MIX",[lu]:"ENVMAP_BLENDING_ADD"};function j0(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":X0[s.combine]||"ENVMAP_BLENDING_NONE"}function Y0(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=H0(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q0(e),f=j0(e),u=F0(e),p=U0(r),b=n.createProgram(),y,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(y=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[qu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nn?"#define TONE_MAPPING":"",e.toneMapping!==nn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==nn?D0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,I0("linearToOutputTexel",e.outputColorSpace),N0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Nl(a),a=Vu(a,e),a=Hu(a,e),o=Nl(o),o=Vu(o,e),o=Hu(o,e),a=Wu(a),o=Wu(o),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let g=d+y+a,_=d+m+o,x=ku(n,n.VERTEX_SHADER,g),M=ku(n,n.FRAGMENT_SHADER,_);n.attachShader(b,x),n.attachShader(b,M),e.index0AttributeName!==void 0?n.bindAttribLocation(b,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(b,0,"position"),n.linkProgram(b);function T(R){if(s.debug.checkShaderErrors){let E=n.getProgramInfoLog(b)||"",L=n.getShaderInfoLog(x)||"",N=n.getShaderInfoLog(M)||"",C=E.trim(),O=L.trim(),B=N.trim(),z=!0,et=!0;if(n.getProgramParameter(b,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,b,x,M);else{let X=Gu(n,x,"vertex"),Q=Gu(n,M,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(b,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+X+`
`+Q)}else C!==""?Nt("WebGLProgram: Program Info Log:",C):(O===""||B==="")&&(et=!1);et&&(R.diagnostics={runnable:z,programLog:C,vertexShader:{log:O,prefix:y},fragmentShader:{log:B,prefix:m}})}n.deleteShader(x),n.deleteShader(M),v=new Ns(n,b),S=O0(n,b)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(b,E0)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=R0++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=x,this.fragmentShader=M,this}var K0=0,Fl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ul(t),e.set(t,i)),i}},Ul=class{constructor(t){this.id=K0++,this.code=t,this.usedTimes=0}};function J0(s){return s===Gn||s===Mr||s===wr}function $0(s,t,e,i,n,r){let a=new nr,o=new Fl,c=new Set,l=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function b(v,S,I,R,E,L){let N=R.fog,C=E.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||O,B),et=u[v.type],X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Nt("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let Q=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,it=Q!==void 0?Q.length:0,St=0;C.morphAttributes.position!==void 0&&(St=1),C.morphAttributes.normal!==void 0&&(St=2),C.morphAttributes.color!==void 0&&(St=3);let Ut,$,bt,Mt;if(et){let gt=rn[et];Ut=gt.vertexShader,$=gt.fragmentShader}else{Ut=v.vertexShader,$=v.fragmentShader;let gt=o.getVertexShaderStage(v),me=o.getFragmentShaderStage(v);o.update(v,gt,me),bt=gt.id,Mt=me.id}let It=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Gt=E.isInstancedMesh===!0,Ne=E.isBatchedMesh===!0,Dt=!!v.map,pe=!!v.matcap,be=!!z,Zt=be&&z.isPMREMTexture===!0,$e=!!v.aoMap,ke=!!v.lightMap,vi=!!v.bumpMap&&v.wireframe===!1,Ee=!!v.normalMap,$i=!!v.displacementMap,We=!!v.emissiveMap,Ci=!!v.metalnessMap,Pi=!!v.roughnessMap,Ii=v.anisotropy>0,U=v.clearcoat>0,Li=v.diffuseRoughness>0,Me=v.dispersion>0,we=v.retroreflectivity>0,mt=v.iridescence>0,Be=v.sheen>0,Lt=v.transmission>0,kt=Ii&&!!v.anisotropyMap,P=U&&!!v.clearcoatMap,w=U&&!!v.clearcoatNormalMap,V=U&&!!v.clearcoatRoughnessMap,rt=Li&&!!v.diffuseRoughnessMap,tt=mt&&!!v.iridescenceMap,ct=mt&&!!v.iridescenceThicknessMap,ft=Be&&!!v.sheenColorMap,Y=Be&&!!v.sheenRoughnessMap,J=!!v.specularMap,ht=!!v.specularColorMap,D=!!v.specularIntensityMap,Z=Lt&&!!v.transmissionMap,j=Lt&&!!v.thicknessMap,ut=!!v.gradientMap,ot=!!v.alphaMap,lt=v.alphaTest>0,Et=!!v.alphaHash,jt=!!v.extensions,at=nn;v.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=s.toneMapping);let Ct=Zt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ht={shaderID:et,shaderType:v.type,shaderName:v.name,vertexShader:Ut,fragmentShader:$,defines:v.defines,customVertexShaderID:bt,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Ne,batchingColor:Ne&&E._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&E.instanceColor!==null,instancingMorph:Gt&&E.morphTexture!==null,outputColorSpace:It===null?s.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Dt,matcap:pe,envMap:be,envMapMode:be&&z.mapping,envMapPMREM:Zt,envMapMaxLod:Zt?Ct.length-1:null,envMapSize:Zt?Ct[0].width:null,aoMap:$e,lightMap:ke,bumpMap:vi,normalMap:Ee,displacementMap:$i,emissiveMap:We,normalMapObjectSpace:Ee&&v.normalMapType===du,normalMapTangentSpace:Ee&&v.normalMapType===fl,packedNormalMap:Ee&&v.normalMapType===fl&&J0(v.normalMap.format),metalnessMap:Ci,roughnessMap:Pi,anisotropy:Ii,anisotropyMap:kt,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:V,diffuseRoughness:Li,diffuseRoughnessMap:rt,dispersion:Me,retroreflection:we,iridescence:mt,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:Be,sheenColorMap:ft,sheenRoughnessMap:Y,specularMap:J,specularColorMap:ht,specularIntensityMap:D,transmission:Lt,transmissionMap:Z,thicknessMap:j,gradientMap:ut,opaque:v.transparent===!1&&v.blending===Bn&&v.alphaToCoverage===!1,alphaMap:ot,alphaTest:lt,alphaHash:Et,combine:v.combine,mapUv:Dt&&p(v.map.channel),aoMapUv:$e&&p(v.aoMap.channel),lightMapUv:ke&&p(v.lightMap.channel),bumpMapUv:vi&&p(v.bumpMap.channel),normalMapUv:Ee&&p(v.normalMap.channel),displacementMapUv:$i&&p(v.displacementMap.channel),emissiveMapUv:We&&p(v.emissiveMap.channel),metalnessMapUv:Ci&&p(v.metalnessMap.channel),roughnessMapUv:Pi&&p(v.roughnessMap.channel),anisotropyMapUv:kt&&p(v.anisotropyMap.channel),clearcoatMapUv:P&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&p(v.sheenRoughnessMap.channel),specularMapUv:J&&p(v.specularMap.channel),specularColorMapUv:ht&&p(v.specularColorMap.channel),specularIntensityMapUv:D&&p(v.specularIntensityMap.channel),transmissionMapUv:Z&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:ot&&p(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Ee||Ii),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!C.attributes.uv&&(Dt||ot),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&Ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:xt,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Dt&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:We&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===se,flipSided:v.side===fi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:jt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&v.extensions.multiDraw===!0||Ne)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function y(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(S,v),d(S,v),S.push(s.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function m(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function d(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function g(v){let S=u[v.type],I;if(S){let R=rn[S];I=Au.clone(R.uniforms)}else I=v.uniforms;return I}function _(v,S){let I=h.get(S);return I!==void 0?++I.usedTimes:(I=new Y0(s,S,v,n),l.push(I),h.set(S,I)),I}function x(v){if(--v.usedTimes===0){let S=l.indexOf(v);l[S]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function M(v){o.remove(v)}function T(){o.dispose()}return{getParameters:b,getProgramCacheKey:y,getUniforms:g,acquireProgram:_,releaseProgram:x,releaseShaderCache:M,programs:l,dispose:T}}function Z0(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Q0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Xu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ju(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,b,y,m,d){let g=s[t];return g===void 0?(g={id:u.id,object:u,geometry:p,material:b,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:d},s[t]=g):(g.id=u.id,g.object=u,g.geometry=p,g.material=b,g.materialVariant=a(u),g.groupOrder=y,g.renderOrder=u.renderOrder,g.z=m,g.group=d),t++,g}function c(u,p,b,y,m,d,g){g.reversedDepth===!0&&(m=-m);let _=o(u,p,b,y,m,d);b.transmission>0?i.push(_):b.transparent===!0?n.push(_):e.push(_)}function l(u,p,b,y,m,d){let g=o(u,p,b,y,m,d);b.transmission>0?i.unshift(g):b.transparent===!0?n.unshift(g):e.unshift(g)}function h(u,p){e.length>1&&e.sort(u||Q0),i.length>1&&i.sort(p||Xu),n.length>1&&n.sort(p||Xu)}function f(){for(let u=t,p=s.length;u<p;u++){let b=s[u];if(b.id===null)break;b.id=null,b.object=null,b.geometry=null,b.material=null,b.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:f,sort:h}}function tv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ju,s.set(i,[a])):n>=r.length?(a=new ju,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ev(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new $t};break;case"SpotLight":e={position:new k,direction:new k,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function iv(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var nv=0;function sv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rv(s){let t=new ev,e=iv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let n=new k,r=new qt,a=new qt;function o(l){let h=0,f=0,u=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,b=0,y=0,m=0,d=0,g=0,_=0,x=0,M=0,T=0,v=0,S=0,I=0,R=0;l.sort(sv);for(let L=0,N=l.length;L<N;L++){let C=l[L],O=C.color,B=C.intensity,z=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Gn?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=O.r*B,f+=O.g*B,u+=O.b*B;else if(C.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(C.sh.coefficients[X],B);R++}else if(C.isSunLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,it=e.get(C);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[b]=it,i.sunShadowMap[b]=et;let St=Q.getViewportCount();for(let Ut=0;Ut<St;Ut++)i.sunShadowMatrix[y+Ut]=Q.getMatrix(Ut),i.sunShadowCascade[y+Ut]=Q._cascadeData[Ut];y+=St,b++}i.sun[p]=X,p++}else if(C.isDirectionalLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let Q=C.shadow,it=e.get(C);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.directionalShadow[m]=it,i.directionalShadowMap[m]=et,i.directionalShadowMatrix[m]=C.shadow.matrix,M++}i.directional[m]=X,m++}else if(C.isSpotLight){let X=t.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(O).multiplyScalar(B),X.distance=z,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,i.spot[g]=X;let Q=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,Q.updateMatrices(C),C.castShadow&&I++),i.spotLightMatrix[g]=Q.matrix,C.castShadow){let it=e.get(C);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,i.spotShadow[g]=it,i.spotShadowMap[g]=et,v++}g++}else if(C.isRectAreaLight){let X=t.get(C);X.color.copy(O).multiplyScalar(B),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),i.rectArea[_]=X,_++}else if(C.isPointLight){let X=t.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){let Q=C.shadow,it=e.get(C);it.shadowIntensity=Q.intensity,it.shadowBias=Q.bias,it.shadowNormalBias=Q.normalBias,it.shadowRadius=Q.radius,it.shadowMapSize=Q.mapSize,it.shadowCameraNear=Q.camera.near,it.shadowCameraFar=Q.camera.far,i.pointShadow[d]=it,i.pointShadowMap[d]=et,i.pointShadowMatrix[d]=C.shadow.matrix,T++}i.point[d]=X,d++}else if(C.isHemisphereLight){let X=t.get(C);X.skyColor.copy(C.color).multiplyScalar(B),X.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[x]=X,x++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let E=i.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==d||E.spotLength!==g||E.rectAreaLength!==_||E.hemiLength!==x||E.numSunShadows!==b||E.numDirectionalShadows!==M||E.numPointShadows!==T||E.numSpotShadows!==v||E.numSpotMaps!==S||E.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=g,i.rectArea.length=_,i.point.length=d,i.hemi.length=x,i.sunShadow.length=b,i.sunShadowMap.length=b,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,E.sunLength=p,E.directionalLength=m,E.pointLength=d,E.spotLength=g,E.rectAreaLength=_,E.hemiLength=x,E.numSunShadows=b,E.numDirectionalShadows=M,E.numPointShadows=T,E.numSpotShadows=v,E.numSpotMaps=S,E.numLightProbes=R,i.version=nv++)}function c(l,h){let f=0,u=0,p=0,b=0,y=0,m=0,d=h.matrixWorldInverse;for(let g=0,_=l.length;g<_;g++){let x=l[g];if(x.isSunLight){let M=i.sun[f];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),f++}else if(x.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(d),u++}else if(x.isSpotLight){let M=i.spot[b];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(n),M.direction.transformDirection(d),b++}else if(x.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),a.identity(),r.copy(x.matrixWorld),r.premultiply(d),a.extractRotation(r),M.halfWidth.set(x.width*.5,0,0),M.halfHeight.set(0,x.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(x.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(d),p++}else if(x.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(d),m++}}}return{setup:o,setupView:c,state:i}}function Yu(s){let t=new rv(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function c(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function av(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Yu(s),t.set(n,[o])):r>=a.length?(o=new Yu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,lv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],hv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Ku=new qt,Er=new k,Pl=new k;function uv(s,t,e){let i=new ji,n=new Wt,r=new Wt,a=new de,o=new Cs,c=new Pa,l={},h=e.maxTextureSize,f={[en]:fi,[fi]:en,[se]:se},u=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:ov,fragmentShader:cv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let b=new Pe;b.setAttribute("position",new Ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ve(b,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let d=this.type;this.render=function(T,v,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Hh&&(Nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Qn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=d!==this.type;N&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(O=>O.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,O=T.length;C<O;C++){let B=T[C],z=B.shadow;if(z===void 0){Nt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let et=z.getFrameExtents();n.multiply(et),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,z.mapSize.y=r.y));let X=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Is){if(B.isPointLight){Nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Se(n.x,n.y,{format:Gn,type:mi,minFilter:hi,magFilter:hi,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new di(n.x,n.y,ki),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=gn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ye,z.map.depthTexture.magFilter=Ye}else B.isPointLight?(z.map=new Cr(n.x),z.map.depthTexture=new lr(n.x,ti)):(z.map=new Se(n.x,n.y),z.map.depthTexture=new di(n.x,n.y,ti)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=gn,this.type===vr?(z.map.depthTexture.compareFunction=X?ml:pl,z.map.depthTexture.minFilter=hi,z.map.depthTexture.magFilter=hi):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ye,z.map.depthTexture.magFilter=Ye);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==n.x||z.map.height!==n.y)&&z.map.setSize(n.x,n.y);let Q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,S);let it=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let St=0;St<Q;St++){let Ut=z.getCamera(St);if(B.isPointLight){let $=z.camera,bt=z.matrix,Mt=B.distance||$.far;Mt!==$.far&&($.far=Mt,$.updateProjectionMatrix()),Er.setFromMatrixPosition(B.matrixWorld),$.position.copy(Er),Pl.copy($.position),Pl.add(lv[St]),$.up.copy(hv[St]),$.lookAt(Pl),$.updateMatrixWorld(),bt.makeTranslation(-Er.x,-Er.y,-Er.z),Ku.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ku,$.coordinateSystem,$.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,St),s.clear();else{St===0&&(s.setRenderTarget(z.map),s.clear());let $=z.getViewport(St);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}i=z.getFrustum(St),x(v,S,Ut,B,it,this.type)}z.isPointLightShadow!==!0&&this.type===Is&&g(z,S),z.needsUpdate=!1}d=this.type,m.needsUpdate=!1,s.setRenderTarget(I,R,E)};function g(T,v){let S=t.update(y);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Se(n.x,n.y,{format:Gn,type:mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(v,null,S,u,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(v,null,S,p,y,null)}function _(T,v,S,I){let R=null,E=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)R=E;else if(R=S.isPointLight===!0?c:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,N=v.uuid,C=l[L];C===void 0&&(C={},l[L]=C);let O=C[N];O===void 0&&(O=R.clone(),C[N]=O,v.addEventListener("dispose",M)),R=O}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Is?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=s.properties.get(R);L.light=S}return R}function x(T,v,S,I,R,E){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===Is)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let C=t.update(T),O=T.material;if(Array.isArray(O)){let B=C.groups;for(let z=0,et=B.length;z<et;z++){let X=B[z],Q=O[X.materialIndex];if(Q&&Q.visible){let it=_(T,Q,I,E);T.onBeforeShadow(s,T,v,S,C,it,X),s.renderBufferDirect(S,null,C,it,T,X),T.onAfterShadow(s,T,v,S,C,it,X)}}}else if(O.visible){let B=_(T,O,I,E);T.onBeforeShadow(s,T,v,S,C,B,null),s.renderBufferDirect(S,null,C,B,T,null),T.onAfterShadow(s,T,v,S,C,B,null)}}let N=T.children;for(let C=0,O=N.length;C<O;C++)x(N[C],v,S,I,R,E)}function M(T){T.target.removeEventListener("dispose",M);for(let S in l){let I=l[S],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function dv(s,t){function e(){let D=!1,Z=new de,j=null,ut=new de(0,0,0,0);return{setMask:function(ot){j!==ot&&!D&&(s.colorMask(ot,ot,ot,ot),j=ot)},setLocked:function(ot){D=ot},setClear:function(ot,lt,Et,jt,at){at===!0&&(ot*=jt,lt*=jt,Et*=jt),Z.set(ot,lt,Et,jt),ut.equals(Z)===!1&&(s.clearColor(ot,lt,Et,jt),ut.copy(Z))},reset:function(){D=!1,j=null,ut.set(-1,0,0,0)}}}function i(){let D=!1,Z=!1,j=null,ut=null,ot=null;return{setReversed:function(lt){if(Z!==lt){let Et=t.get("EXT_clip_control");lt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),Z=lt;let jt=ot;ot=null,this.setClear(jt)}},getReversed:function(){return Z},setTest:function(lt){lt?xt(s.DEPTH_TEST):Gt(s.DEPTH_TEST)},setMask:function(lt){j!==lt&&!D&&(s.depthMask(lt),j=lt)},setFunc:function(lt){if(Z&&(lt=Mu[lt]),ut!==lt){switch(lt){case fa:s.depthFunc(s.NEVER);break;case pa:s.depthFunc(s.ALWAYS);break;case ma:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case ga:s.depthFunc(s.EQUAL);break;case va:s.depthFunc(s.GEQUAL);break;case ba:s.depthFunc(s.GREATER);break;case xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=lt}},setLocked:function(lt){D=lt},setClear:function(lt){ot!==lt&&(ot=lt,Z&&(lt=1-lt),s.clearDepth(lt))},reset:function(){D=!1,j=null,ut=null,ot=null,Z=!1}}}function n(){let D=!1,Z=null,j=null,ut=null,ot=null,lt=null,Et=null,jt=null,at=null;return{setTest:function(Ct){D||(Ct?xt(s.STENCIL_TEST):Gt(s.STENCIL_TEST))},setMask:function(Ct){Z!==Ct&&!D&&(s.stencilMask(Ct),Z=Ct)},setFunc:function(Ct,Ht,gt){(j!==Ct||ut!==Ht||ot!==gt)&&(s.stencilFunc(Ct,Ht,gt),j=Ct,ut=Ht,ot=gt)},setOp:function(Ct,Ht,gt){(lt!==Ct||Et!==Ht||jt!==gt)&&(s.stencilOp(Ct,Ht,gt),lt=Ct,Et=Ht,jt=gt)},setLocked:function(Ct){D=Ct},setClear:function(Ct){at!==Ct&&(s.clearStencil(Ct),at=Ct)},reset:function(){D=!1,Z=null,j=null,ut=null,ot=null,lt=null,Et=null,jt=null,at=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},f={},u={},p=new WeakMap,b=[],y=null,m=!1,d=null,g=null,_=null,x=null,M=null,T=null,v=null,S=new $t(0,0,0),I=0,R=!1,E=null,L=null,N=null,C=null,O=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,et=0,X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=et>=1):X.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=et>=2);let Q=null,it={},St=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),$=new de().fromArray(St),bt=new de().fromArray(Ut);function Mt(D,Z,j,ut){let ot=new Uint8Array(4),lt=s.createTexture();s.bindTexture(D,lt),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Et=0;Et<j;Et++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(Z+Et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return lt}let It={};It[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),It[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),It[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(ws),vi(!1),Ee(jc),xt(s.CULL_FACE),$e(Qn);function xt(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function Gt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ne(D,Z){return u[D]!==Z?(s.bindFramebuffer(D,Z),u[D]=Z,D===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Z),D===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Z),!0):!1}function Dt(D,Z){let j=b,ut=!1;if(D){j=p.get(Z),j===void 0&&(j=[],p.set(Z,j));let ot=D.textures;if(j.length!==ot.length||j[0]!==s.COLOR_ATTACHMENT0){for(let lt=0,Et=ot.length;lt<Et;lt++)j[lt]=s.COLOR_ATTACHMENT0+lt;j.length=ot.length,ut=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ut=!0);ut&&s.drawBuffers(j)}function pe(D){return y!==D?(s.useProgram(D),y=D,!0):!1}let be={[ts]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[Xh]:s.FUNC_REVERSE_SUBTRACT};be[jh]=s.MIN,be[Yh]=s.MAX;let Zt={[Kh]:s.ZERO,[Jh]:s.ONE,[$h]:s.SRC_COLOR,[Jc]:s.SRC_ALPHA,[nu]:s.SRC_ALPHA_SATURATE,[eu]:s.DST_COLOR,[Qh]:s.DST_ALPHA,[Zh]:s.ONE_MINUS_SRC_COLOR,[$c]:s.ONE_MINUS_SRC_ALPHA,[iu]:s.ONE_MINUS_DST_COLOR,[tu]:s.ONE_MINUS_DST_ALPHA,[su]:s.CONSTANT_COLOR,[ru]:s.ONE_MINUS_CONSTANT_COLOR,[au]:s.CONSTANT_ALPHA,[ou]:s.ONE_MINUS_CONSTANT_ALPHA};function $e(D,Z,j,ut,ot,lt,Et,jt,at,Ct){if(D===Qn){m===!0&&(Gt(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),D!==Wh){if(D!==d||Ct!==R){if((g!==ts||M!==ts)&&(s.blendEquation(s.FUNC_ADD),g=ts,M=ts),Ct)switch(D){case Bn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Bn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ri:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}_=null,x=null,T=null,v=null,S.set(0,0,0),I=0,d=D,R=Ct}return}ot=ot||Z,lt=lt||j,Et=Et||ut,(Z!==g||ot!==M)&&(s.blendEquationSeparate(be[Z],be[ot]),g=Z,M=ot),(j!==_||ut!==x||lt!==T||Et!==v)&&(s.blendFuncSeparate(Zt[j],Zt[ut],Zt[lt],Zt[Et]),_=j,x=ut,T=lt,v=Et),(jt.equals(S)===!1||at!==I)&&(s.blendColor(jt.r,jt.g,jt.b,at),S.copy(jt),I=at),d=D,R=!1}function ke(D,Z){D.side===se?Gt(s.CULL_FACE):xt(s.CULL_FACE);let j=D.side===fi;Z&&(j=!j),vi(j),D.blending===Bn&&D.transparent===!1?$e(Qn):$e(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ut=D.stencilWrite;o.setTest(ut),ut&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),We(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vi(D){E!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),E=D)}function Ee(D){D!==Gh?(xt(s.CULL_FACE),D!==L&&(D===jc?s.cullFace(s.BACK):D===Vh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Gt(s.CULL_FACE),L=D}function $i(D){D!==N&&(z&&s.lineWidth(D),N=D)}function We(D,Z,j){D?(xt(s.POLYGON_OFFSET_FILL),(C!==Z||O!==j)&&(C=Z,O=j,a.getReversed()&&(Z=-Z,j=-j),s.polygonOffset(Z,j))):Gt(s.POLYGON_OFFSET_FILL)}function Ci(D){D?xt(s.SCISSOR_TEST):Gt(s.SCISSOR_TEST)}function Pi(D){D===void 0&&(D=s.TEXTURE0+B-1),Q!==D&&(s.activeTexture(D),Q=D)}function Ii(D,Z,j){j===void 0&&(Q===null?j=s.TEXTURE0+B-1:j=Q);let ut=it[j];ut===void 0&&(ut={type:void 0,texture:void 0},it[j]=ut),(ut.type!==D||ut.texture!==Z)&&(Q!==j&&(s.activeTexture(j),Q=j),s.bindTexture(D,Z||It[D]),ut.type=D,ut.texture=Z)}function U(){let D=it[Q];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Li(){try{s.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Me(){try{s.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function we(){try{s.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function mt(){try{s.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Be(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function kt(){try{s.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function P(){try{s.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function w(){try{s.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function V(){try{s.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function rt(D){return f[D]!==void 0?f[D]:s.getParameter(D)}function tt(D,Z){f[D]!==Z&&(s.pixelStorei(D,Z),f[D]=Z)}function ct(D){$.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function ft(D){bt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),bt.copy(D))}function Y(D,Z){let j=l.get(Z);j===void 0&&(j=new WeakMap,l.set(Z,j));let ut=j.get(D);ut===void 0&&(ut=s.getUniformBlockIndex(Z,D.name),s.uniformBlockBinding(Z,ut,ut),j.set(D,ut))}function J(D,Z,j){let ot=l.get(Z).get(D);c[ot]!==j&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,j),c[ot]=j)}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},Q=null,it={},u={},c={},p=new WeakMap,b=[],y=null,m=!1,d=null,g=null,_=null,x=null,M=null,T=null,v=null,S=new $t(0,0,0),I=0,R=!1,E=null,L=null,N=null,C=null,O=null,$.set(0,0,s.canvas.width,s.canvas.height),bt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Gt,bindFramebuffer:Ne,drawBuffers:Dt,useProgram:pe,setBlending:$e,setMaterial:ke,setFlipSided:vi,setCullFace:Ee,setLineWidth:$i,setPolygonOffset:We,setScissorTest:Ci,activeTexture:Pi,bindTexture:Ii,unbindTexture:U,compressedTexImage2D:Li,compressedTexImage3D:Me,texImage2D:w,texImage3D:V,pixelStorei:tt,getParameter:rt,updateUBOMapping:Y,uniformBlockBinding:J,texStorage2D:kt,texStorage3D:P,texSubImage2D:we,texSubImage3D:mt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Lt,scissor:ct,viewport:ft,reset:ht}}function fv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Wt,h=new WeakMap,f=new Set,u,p=new WeakMap,b=new Set,y=new FinalizationRegistry(P=>b.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(P,w){return m?new OffscreenCanvas(P,w):er("canvas")}function g(P,w,V){let rt=1,tt=kt(P);if((tt.width>V||tt.height>V)&&(rt=V/Math.max(tt.width,tt.height)),rt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let ct=Math.floor(rt*tt.width),ft=Math.floor(rt*tt.height);u===void 0&&(u=d(ct,ft));let Y=w?d(ct,ft):u;return Y.width=ct,Y.height=ft,Y.getContext("2d").drawImage(P,0,0,ct,ft),Nt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ct+"x"+ft+")."),Y}else return"data"in P&&Nt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function _(P){return P.generateMipmaps}function x(P){s.generateMipmap(P)}function M(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(P,w,V,rt,tt,ct=!1){if(P!==null){if(s[P]!==void 0)return s[P];Nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ft;rt&&(ft=t.get("EXT_texture_norm16"),ft||Nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=w;if(w===s.RED&&(V===s.FLOAT&&(Y=s.R32F),V===s.HALF_FLOAT&&(Y=s.R16F),V===s.UNSIGNED_BYTE&&(Y=s.R8),V===s.UNSIGNED_SHORT&&ft&&(Y=ft.R16_EXT),V===s.SHORT&&ft&&(Y=ft.R16_SNORM_EXT)),w===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.R8UI),V===s.UNSIGNED_SHORT&&(Y=s.R16UI),V===s.UNSIGNED_INT&&(Y=s.R32UI),V===s.BYTE&&(Y=s.R8I),V===s.SHORT&&(Y=s.R16I),V===s.INT&&(Y=s.R32I)),w===s.RG&&(V===s.FLOAT&&(Y=s.RG32F),V===s.HALF_FLOAT&&(Y=s.RG16F),V===s.UNSIGNED_BYTE&&(Y=s.RG8),V===s.UNSIGNED_SHORT&&ft&&(Y=ft.RG16_EXT),V===s.SHORT&&ft&&(Y=ft.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RG8UI),V===s.UNSIGNED_SHORT&&(Y=s.RG16UI),V===s.UNSIGNED_INT&&(Y=s.RG32UI),V===s.BYTE&&(Y=s.RG8I),V===s.SHORT&&(Y=s.RG16I),V===s.INT&&(Y=s.RG32I)),w===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),V===s.UNSIGNED_INT&&(Y=s.RGB32UI),V===s.BYTE&&(Y=s.RGB8I),V===s.SHORT&&(Y=s.RGB16I),V===s.INT&&(Y=s.RGB32I)),w===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),V===s.UNSIGNED_INT&&(Y=s.RGBA32UI),V===s.BYTE&&(Y=s.RGBA8I),V===s.SHORT&&(Y=s.RGBA16I),V===s.INT&&(Y=s.RGBA32I)),w===s.RGB&&(V===s.UNSIGNED_SHORT&&ft&&(Y=ft.RGB16_EXT),V===s.SHORT&&ft&&(Y=ft.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),w===s.RGBA){let J=ct?Qs:ee.getTransfer(tt);V===s.FLOAT&&(Y=s.RGBA32F),V===s.HALF_FLOAT&&(Y=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Y=J===ue?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&ft&&(Y=ft.RGBA16_EXT),V===s.SHORT&&ft&&(Y=ft.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(P,w){let V;return P?w===null||w===ti||w===is?V=s.DEPTH24_STENCIL8:w===ki?V=s.DEPTH32F_STENCIL8:w===Ds&&(V=s.DEPTH24_STENCIL8,Nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ti||w===is?V=s.DEPTH_COMPONENT24:w===ki?V=s.DEPTH_COMPONENT32F:w===Ds&&(V=s.DEPTH_COMPONENT16),V}function S(P,w){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ye&&P.minFilter!==hi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function I(P){let w=new WeakRef(P);i.get(P).__ref=w,b.add(w),y.register(P,w,w)}function R(P){let w=i.get(P).__ref;w!==void 0&&(b.delete(w),y.unregister(w))}function E(P){N(P.target)}function L(P){C(P.target)}function N(P){P.removeEventListener("dispose",E),R(P),B(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function C(P){P.removeEventListener("dispose",L),R(P),et(P)}function O(){for(let P of b){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):N(w))}b.clear(),f.clear()}function B(P){let w=i.get(P);if(w.__webglInit===void 0)return;let V=P.source,rt=p.get(V);if(rt){let tt=rt[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&z(P),Object.keys(rt).length===0&&p.delete(V)}i.remove(P)}function z(P){let w=i.get(P);s.deleteTexture(w.__webglTexture);let V=P.source,rt=p.get(V);delete rt[w.__cacheKey],a.memory.textures--}function et(P){let w=i.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let V=P.depthTexture;if(V&&V.renderTarget===P&&N(V),P.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(w.__webglFramebuffer[tt]))for(let ct=0;ct<w.__webglFramebuffer[tt].length;ct++)s.deleteFramebuffer(w.__webglFramebuffer[tt][ct]);else s.deleteFramebuffer(w.__webglFramebuffer[tt]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[tt])}else{if(Array.isArray(w.__webglFramebuffer))for(let tt=0;tt<w.__webglFramebuffer.length;tt++)s.deleteFramebuffer(w.__webglFramebuffer[tt]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let tt=0;tt<w.__webglColorRenderbuffer.length;tt++)w.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[tt]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let rt=P.textures;for(let tt=0,ct=rt.length;tt<ct;tt++){let ft=i.get(rt[tt]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(rt[tt])}i.remove(P)}let X=0;function Q(){X=0}function it(){return X}function St(P){X=P}function Ut(){let P=X;return P>=n.maxTextures&&Nt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),X+=1,P}function $(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function bt(P,w){let V=i.get(P);if(P.isVideoTexture&&Be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let rt=P.image;if(rt===null)Nt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(V,P,w);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+w)}function Mt(P,w){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ke(V,P,w);return}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+w)}function It(P,w){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){ke(V,P,w);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+w)}function xt(P,w){let V=i.get(P);if(P.version>0&&V.__version!==P.version){vi(V,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+w)}let Gt={[Qi]:s.REPEAT,[Ni]:s.CLAMP_TO_EDGE,[ya]:s.MIRRORED_REPEAT},Ne={[Ye]:s.NEAREST,[hu]:s.NEAREST_MIPMAP_NEAREST,[br]:s.NEAREST_MIPMAP_LINEAR,[hi]:s.LINEAR,[qa]:s.LINEAR_MIPMAP_NEAREST,[Yi]:s.LINEAR_MIPMAP_LINEAR},Dt={[pu]:s.NEVER,[gl]:s.ALWAYS,[mu]:s.LESS,[pl]:s.LEQUAL,[gu]:s.EQUAL,[ml]:s.GEQUAL,[vu]:s.GREATER,[bu]:s.NOTEQUAL};function pe(P,w){if(w.type===ki&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hi||w.magFilter===qa||w.magFilter===br||w.magFilter===Yi||w.minFilter===hi||w.minFilter===qa||w.minFilter===br||w.minFilter===Yi)&&Nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,Gt[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Gt[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Gt[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Ne[w.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Ne[w.minFilter]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ye||w.minFilter!==br&&w.minFilter!==Yi||w.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function be(P,w){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E),I(w));let rt=w.source,tt=p.get(rt);tt===void 0&&(tt={},p.set(rt,tt));let ct=$(w);if(ct!==P.__cacheKey){tt[ct]===void 0&&(tt[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),tt[ct].usedTimes++;let ft=tt[P.__cacheKey];ft!==void 0&&(tt[P.__cacheKey].usedTimes--,ft.usedTimes===0&&z(w)),P.__cacheKey=ct,P.__webglTexture=tt[ct].texture}return V}function Zt(P,w,V){return Math.floor(Math.floor(P/V)/w)}function $e(P,w,V,rt){let ct=P.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,V,rt,w.data);else{ct.sort((D,Z)=>D.start-Z.start);let ft=0;for(let D=1;D<ct.length;D++){let Z=ct[ft],j=ct[D],ut=Z.start+Z.count,ot=Zt(j.start,w.width,4),lt=Zt(Z.start,w.width,4);j.start<=ut+1&&ot===lt&&Zt(j.start+j.count-1,w.width,4)===ot?Z.count=Math.max(Z.count,j.start+j.count-Z.start):(++ft,ct[ft]=j)}ct.length=ft+1;let Y=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let D=0,Z=ct.length;D<Z;D++){let j=ct[D],ut=Math.floor(j.start/4),ot=Math.ceil(j.count/4),lt=ut%w.width,Et=Math.floor(ut/w.width),jt=ot,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Et),e.texSubImage2D(s.TEXTURE_2D,0,lt,Et,jt,at,V,rt,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Y),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function ke(P,w,V){let rt=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=s.TEXTURE_3D);let tt=be(P,w),ct=w.source;e.bindTexture(rt,P.__webglTexture,s.TEXTURE0+V);let ft=i.get(ct);if(ct.version!==ft.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let at=ee.getPrimaries(ee.workingColorSpace),Ct=w.colorSpace===xn?null:ee.getPrimaries(w.colorSpace),Ht=w.colorSpace===xn||at===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let J=g(w.image,!1,n.maxTextureSize);J=Lt(w,J);let ht=r.convert(w.format,w.colorSpace),D=r.convert(w.type),Z=T(w.internalFormat,ht,D,w.normalized,w.colorSpace,w.isVideoTexture);pe(rt,w);let j,ut=w.mipmaps,ot=w.isVideoTexture!==!0,lt=ft.__version===void 0||tt===!0,Et=ct.dataReady,jt=S(w,J);if(w.isDepthTexture)Z=v(w.format===bn,w.type),lt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,Z,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,Z,J.width,J.height,0,ht,D,null));else if(w.isDataTexture)if(ut.length>0){ot&&lt&&e.texStorage2D(s.TEXTURE_2D,jt,Z,ut[0].width,ut[0].height);for(let at=0,Ct=ut.length;at<Ct;at++)j=ut[at],ot?Et&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,ht,D,j.data):e.texImage2D(s.TEXTURE_2D,at,Z,j.width,j.height,0,ht,D,j.data);w.generateMipmaps=!1}else ot?(lt&&e.texStorage2D(s.TEXTURE_2D,jt,Z,J.width,J.height),Et&&$e(w,J,ht,D)):e.texImage2D(s.TEXTURE_2D,0,Z,J.width,J.height,0,ht,D,J.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ot&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Z,ut[0].width,ut[0].height,J.depth);for(let at=0,Ct=ut.length;at<Ct;at++)if(j=ut[at],w.format!==Ki)if(ht!==null)if(ot){if(Et)if(w.layerUpdates.size>0){let Ht=Ml(j.width,j.height,w.format,w.type);for(let gt of w.layerUpdates){let me=j.data.subarray(gt*Ht/j.data.BYTES_PER_ELEMENT,(gt+1)*Ht/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,gt,j.width,j.height,1,ht,me)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,J.depth,ht,j.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,Z,j.width,j.height,J.depth,0,j.data,0,0);else Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Et&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,j.width,j.height,J.depth,ht,D,j.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,Z,j.width,j.height,J.depth,0,ht,D,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ot&&lt&&e.texStorage2D(s.TEXTURE_2D,jt,Z,ut[0].width,ut[0].height);for(let at=0,Ct=ut.length;at<Ct;at++)j=ut[at],w.format!==Ki?ht!==null?ot?Et&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,ht,j.data):e.compressedTexImage2D(s.TEXTURE_2D,at,Z,j.width,j.height,0,j.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Et&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,j.width,j.height,ht,D,j.data):e.texImage2D(s.TEXTURE_2D,at,Z,j.width,j.height,0,ht,D,j.data)}else if(w.isDataArrayTexture)if(ot){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,jt,Z,J.width,J.height,J.depth),Et)if(w.layerUpdates.size>0){let at=Ml(J.width,J.height,w.format,w.type);for(let Ct of w.layerUpdates){let Ht=J.data.subarray(Ct*at/J.data.BYTES_PER_ELEMENT,(Ct+1)*at/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,J.width,J.height,1,ht,D,Ht)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,D,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Z,J.width,J.height,J.depth,0,ht,D,J.data);else if(w.isData3DTexture)ot?(lt&&e.texStorage3D(s.TEXTURE_3D,jt,Z,J.width,J.height,J.depth),Et&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,D,J.data)):e.texImage3D(s.TEXTURE_3D,0,Z,J.width,J.height,J.depth,0,ht,D,J.data);else if(w.isFramebufferTexture){if(lt)if(ot)e.texStorage2D(s.TEXTURE_2D,jt,Z,J.width,J.height);else{let at=J.width,Ct=J.height;for(let Ht=0;Ht<jt;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,Z,at,Ct,0,ht,D,null),at>>=1,Ct>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),J.parentNode!==at){at.appendChild(J),f.add(w),at.onpaint=Ct=>{let Ht=Ct.changedElements;for(let gt of f)Ht.includes(gt.image)&&(gt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let Ht=s.RGBA,gt=s.RGBA,me=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ht,gt,me,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(ot&&lt){let at=kt(ut[0]);e.texStorage2D(s.TEXTURE_2D,jt,Z,at.width,at.height)}for(let at=0,Ct=ut.length;at<Ct;at++)j=ut[at],ot?Et&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ht,D,j):e.texImage2D(s.TEXTURE_2D,at,Z,ht,D,j);w.generateMipmaps=!1}else if(ot){if(lt){let at=kt(J);e.texStorage2D(s.TEXTURE_2D,jt,Z,at.width,at.height)}Et&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,D,J)}else e.texImage2D(s.TEXTURE_2D,0,Z,ht,D,J);_(w)&&w.mipmapsAutoUpdate===!0&&x(rt),ft.__version=ct.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function vi(P,w,V){if(w.image.length!==6)return;let rt=be(P,w),tt=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);let ct=i.get(tt);if(tt.version!==ct.__version||rt===!0){e.activeTexture(s.TEXTURE0+V);let ft=ee.getPrimaries(ee.workingColorSpace),Y=w.colorSpace===xn?null:ee.getPrimaries(w.colorSpace),J=w.colorSpace===xn||ft===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=w.isCompressedTexture||w.image[0].isCompressedTexture,D=w.image[0]&&w.image[0].isDataTexture,Z=[];for(let gt=0;gt<6;gt++)!ht&&!D?Z[gt]=g(w.image[gt],!0,n.maxCubemapSize):Z[gt]=D?w.image[gt].image:w.image[gt],Z[gt]=Lt(w,Z[gt]);let j=Z[0],ut=r.convert(w.format,w.colorSpace),ot=r.convert(w.type),lt=T(w.internalFormat,ut,ot,w.normalized,w.colorSpace),Et=w.isVideoTexture!==!0,jt=ct.__version===void 0||rt===!0,at=tt.dataReady,Ct=S(w,j);pe(s.TEXTURE_CUBE_MAP,w);let Ht;if(w.isDepthTexture){if(lt=v(w.format===bn,w.type),jt)if(Et)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,lt,j.width,j.height);else for(let gt=0;gt<6;gt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,j.width,j.height,0,ut,ot,null)}else if(ht){Et&&jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,lt,j.width,j.height);for(let gt=0;gt<6;gt++){Ht=Z[gt].mipmaps;for(let me=0;me<Ht.length;me++){let qe=Ht[me];w.format!==Ki?ut!==null?Et?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me,0,0,qe.width,qe.height,ut,qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me,lt,qe.width,qe.height,0,qe.data):Nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me,0,0,qe.width,qe.height,ut,ot,qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me,lt,qe.width,qe.height,0,ut,ot,qe.data)}}}else{if(Ht=w.mipmaps,Et&&jt){Ht.length>0&&Ct++;let gt=kt(Z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,lt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(D){Et?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Z[gt].width,Z[gt].height,ut,ot,Z[gt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,Z[gt].width,Z[gt].height,0,ut,ot,Z[gt].data);for(let me=0;me<Ht.length;me++){let Tn=Ht[me].image[gt].image;Et?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me+1,0,0,Tn.width,Tn.height,ut,ot,Tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me+1,lt,Tn.width,Tn.height,0,ut,ot,Tn.data)}}else{Et?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ut,ot,Z[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,lt,ut,ot,Z[gt]);for(let me=0;me<Ht.length;me++){let qe=Ht[me];Et?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me+1,0,0,ut,ot,qe.image[gt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+gt,me+1,lt,ut,ot,qe.image[gt])}}}_(w)&&w.mipmapsAutoUpdate===!0&&x(s.TEXTURE_CUBE_MAP),ct.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ee(P,w,V,rt,tt,ct){let ft=r.convert(V.format,V.colorSpace),Y=r.convert(V.type),J=T(V.internalFormat,ft,Y,V.normalized,V.colorSpace),ht=i.get(w),D=i.get(V);if(D.__renderTarget=w,!ht.__hasExternalTextures){let Z=Math.max(1,w.width>>ct),j=Math.max(1,w.height>>ct);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,ct,J,Z,j,w.depth,0,ft,Y,null):e.texImage2D(tt,ct,J,Z,j,0,ft,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,rt,tt,D.__webglTexture,0,we(w)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,rt,tt,D.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function $i(P,w,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let rt=w.depthTexture,tt=rt&&rt.isDepthTexture?rt.type:null,ct=v(w.stencilBuffer,tt),ft=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),ct,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),ct,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,ct,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,P)}else{let rt=w.textures;for(let tt=0;tt<rt.length;tt++){let ct=rt[tt],ft=r.convert(ct.format,ct.colorSpace),Y=r.convert(ct.type),J=T(ct.internalFormat,ft,Y,ct.normalized,ct.colorSpace);mt(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we(w),J,w.width,w.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,we(w),J,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,J,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function We(P,w,V){let rt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(w.depthTexture);tt.__renderTarget=w;let ct=rt?w.depthTexture.image[0]:w.depthTexture.image;(!tt.__webglTexture||ct.width!==w.width||ct.height!==w.height)&&(ct.width=w.width,ct.height=w.height,w.depthTexture.needsUpdate=!0),rt?xt(w.depthTexture,0):bt(w.depthTexture,0);let ft=tt.__webglTexture,Y=we(w),J=rt?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ht=w.depthTexture.format===bn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===gn)mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,ft,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,ft,0);else if(w.depthTexture.format===bn)mt(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,ft,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ci(P){let w=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let rt=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",tt)};rt.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=rt}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(V)for(let rt=0;rt<6;rt++)We(w.__webglFramebuffer[rt],P,rt);else P.texture.mipmaps.length>0?We(w.__webglFramebuffer[0],P,0):We(w.__webglFramebuffer,P,0);else if(V){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=s.createRenderbuffer(),$i(w.__webglDepthbuffer[rt],P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[rt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),$i(w.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pi(P,w,V){let rt=i.get(P);w!==void 0&&Ee(rt.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Ci(P)}function Ii(P){let w=P.texture,V=i.get(P),rt=i.get(w);P.addEventListener("dispose",L),I(P);let tt=P.textures,ct=P.isWebGLCubeRenderTarget===!0,ft=tt.length>1;if(ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture()),rt.__version=w.version,a.memory.textures++),ct){V.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0){V.__webglFramebuffer[Y]=[];for(let J=0;J<w.mipmaps.length;J++)V.__webglFramebuffer[Y][J]=s.createFramebuffer()}else V.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(w.mipmaps.length>0){V.__webglFramebuffer=[];for(let Y=0;Y<w.mipmaps.length;Y++)V.__webglFramebuffer[Y]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(ft)for(let Y=0,J=tt.length;Y<J;Y++){let ht=i.get(tt[Y]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(P.samples>0&&mt(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Y=0;Y<tt.length;Y++){let J=tt[Y];V.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Y]);let ht=r.convert(J.format,J.colorSpace),D=r.convert(J.type),Z=T(J.internalFormat,ht,D,J.normalized,J.colorSpace,P.isXRRenderTarget===!0),j=we(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,j,Z,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,V.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),$i(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,rt.__webglTexture),pe(s.TEXTURE_CUBE_MAP,w);for(let Y=0;Y<6;Y++)if(w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)Ee(V.__webglFramebuffer[Y][J],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ee(V.__webglFramebuffer[Y],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);_(w)?x(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Y=0,J=tt.length;Y<J;Y++){let ht=tt[Y],D=i.get(ht),Z=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,D.__webglTexture),pe(Z,ht),Ee(V.__webglFramebuffer,P,ht,s.COLOR_ATTACHMENT0+Y,Z,0),_(ht)&&x(Z)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Y=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,rt.__webglTexture),pe(Y,w),w.mipmaps.length>0)for(let J=0;J<w.mipmaps.length;J++)Ee(V.__webglFramebuffer[J],P,w,s.COLOR_ATTACHMENT0,Y,J);else Ee(V.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,Y,0);_(w)?x(Y):w.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ci(P)}function U(P){let w=P.textures;for(let V=0,rt=w.length;V<rt;V++){let tt=w[V];if(_(tt)&&tt.mipmapsAutoUpdate===!0){let ct=M(P),ft=i.get(tt).__webglTexture;e.bindTexture(ct,ft),x(ct),e.unbindTexture()}}}let Li=[];function Me(P){if(P.samples>0){if(mt(P)===!1){let w=P.textures,V=P.width,rt=P.height,tt=s.COLOR_BUFFER_BIT,ct=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(P),Y=w.length>1;if(Y)for(let ht=0;ht<w.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ht=0;ht<w.length;ht++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let D=i.get(w[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,V,rt,0,0,V,rt,tt,s.NEAREST),c===!0&&(Li.length=0,Li.push(s.COLOR_ATTACHMENT0+ht),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Li.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Li))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let ht=0;ht<w.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ht]);let D=i.get(w[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function we(P){return Math.min(n.maxSamples,P.samples)}function mt(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Be(P){let w=a.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Lt(P,w){let V=P.colorSpace,rt=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==Zs&&V!==xn&&(ee.getTransfer(V)===ue?(rt!==Ki||tt!==pi)&&Nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",V)),w}function kt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Ut,this.resetTextureUnits=Q,this.getTextureUnits=it,this.setTextureUnits=St,this.setTexture2D=bt,this.setTexture2DArray=Mt,this.setTexture3D=It,this.setTextureCube=xt,this.rebindTextures=Pi,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ci,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=mt,this.dispose=O}function pv(s,t){function e(i,n=xn){let r,a=ee.getTransfer(n);if(i===pi)return s.UNSIGNED_BYTE;if(i===ja)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ll)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===hl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ol)return s.BYTE;if(i===cl)return s.SHORT;if(i===Ds)return s.UNSIGNED_SHORT;if(i===Xa)return s.INT;if(i===ti)return s.UNSIGNED_INT;if(i===ki)return s.FLOAT;if(i===mi)return s.HALF_FLOAT;if(i===ul)return s.ALPHA;if(i===dl)return s.RGB;if(i===Ki)return s.RGBA;if(i===gn)return s.DEPTH_COMPONENT;if(i===bn)return s.DEPTH_STENCIL;if(i===Ka)return s.RED;if(i===Ja)return s.RED_INTEGER;if(i===Gn)return s.RG;if(i===$a)return s.RG_INTEGER;if(i===Za)return s.RGBA_INTEGER;if(i===xr||i===yr||i===_r||i===Sr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===to||i===eo||i===io)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===no||i===so||i===ro||i===ao||i===oo||i===Mr||i===co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===no||i===so)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ro)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ao)return r.COMPRESSED_R11_EAC;if(i===oo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mr)return r.COMPRESSED_RG11_EAC;if(i===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===lo||i===ho||i===uo||i===fo||i===po||i===mo||i===go||i===vo||i===bo||i===xo||i===yo||i===_o||i===So||i===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===po)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_o)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Mo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wo||i===To||i===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===wo)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Eo||i===Ro||i===wr||i===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Eo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===is?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,Ol=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zi({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zl=class extends tn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,p=null,b=null,y=typeof XRWebGLBinding<"u",m=new Ol,d={},g=e.getContextAttributes(),_=null,x=null,M=[],T=[],v=new Wt,S=null,I=null,R=new Ge;R.viewport=new de;let E=new Ge;E.viewport=new de;let L=[R,E],N=new Ga,C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let bt=M[$];return bt===void 0&&(bt=new Es,M[$]=bt),bt.getTargetRaySpace()},this.getControllerGrip=function($){let bt=M[$];return bt===void 0&&(bt=new Es,M[$]=bt),bt.getGripSpace()},this.getHand=function($){let bt=M[$];return bt===void 0&&(bt=new Es,M[$]=bt),bt.getHandSpace()};function B($){let bt=T.indexOf($.inputSource);if(bt===-1)return;let Mt=M[bt];Mt!==void 0&&(Mt.update($.inputSource,$.frame,l||a),Mt.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){n.removeEventListener("select",B),n.removeEventListener("selectstart",B),n.removeEventListener("selectend",B),n.removeEventListener("squeeze",B),n.removeEventListener("squeezestart",B),n.removeEventListener("squeezeend",B),n.removeEventListener("end",z),n.removeEventListener("inputsourceschange",et);for(let $=0;$<M.length;$++){let bt=T[$];bt!==null&&(T[$]=null,M[$].disconnect(bt))}C=null,O=null,m.reset();for(let $ in d)delete d[$];if(t.setRenderTarget(_),p=null,u=null,f=null,n=null,x=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return b},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",B),n.addEventListener("selectstart",B),n.addEventListener("selectend",B),n.addEventListener("squeeze",B),n.addEventListener("squeezestart",B),n.addEventListener("squeezeend",B),n.addEventListener("end",z),n.addEventListener("inputsourceschange",et),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,It=null,xt=null;g.depth&&(xt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=g.stencil?bn:gn,It=g.stencil?is:ti);let Gt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Se(u.textureWidth,u.textureHeight,{format:Ki,type:pi,depthTexture:new di(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Se(p.framebufferWidth,p.framebufferHeight,{format:Ki,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Ut.setContext(n),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et($){for(let bt=0;bt<$.removed.length;bt++){let Mt=$.removed[bt],It=T.indexOf(Mt);It>=0&&(T[It]=null,M[It].disconnect(Mt))}for(let bt=0;bt<$.added.length;bt++){let Mt=$.added[bt],It=T.indexOf(Mt);if(It===-1){for(let Gt=0;Gt<M.length;Gt++)if(Gt>=T.length){T.push(Mt),It=Gt;break}else if(T[Gt]===null){T[Gt]=Mt,It=Gt;break}if(It===-1)break}let xt=M[It];xt&&xt.connect(Mt)}}function X($,bt){bt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(bt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let bt=$.near,Mt=$.far;m.texture!==null&&(m.depthNear>0&&(bt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),N.near=E.near=R.near=bt,N.far=E.far=R.far=Mt,(C!==N.near||O!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),C=N.near,O=N.far),N.layers.mask=$.layers.mask|6,R.layers.mask=N.layers.mask&-5,E.layers.mask=N.layers.mask&-3;let It=$.parent,xt=N.cameras;X(N,It);for(let Gt=0;Gt<xt.length;Gt++)X(xt[Gt],It);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),Q($,N,It)};function Q($,bt,Mt){Mt===null?$.matrix.copy(bt.matrixWorld):($.matrix.copy(Mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(bt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(bt.projectionMatrix),$.projectionMatrixInverse.copy(bt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Sa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function($){return d[$]};let it=null;function St($,bt){if(h=bt.getViewerPose(l||a),b=bt,h!==null){let Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let It=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,It=!0);for(let Dt=0;Dt<Mt.length;Dt++){let pe=Mt[Dt],be=null;if(p!==null)be=p.getViewport(pe);else{let $e=f.getViewSubImage(u,pe);be=$e.viewport,Dt===0&&(t.setRenderTargetTextures(x,$e.colorTexture,$e.depthStencilTexture),t.setRenderTarget(x))}let Zt=L[Dt];Zt===void 0&&(Zt=new Ge,Zt.layers.enable(Dt),Zt.viewport=new de,L[Dt]=Zt),Zt.matrix.fromArray(pe.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(pe.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(be.x,be.y,be.width,be.height),Dt===0&&(N.matrix.copy(Zt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),It===!0&&N.cameras.push(Zt)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Dt=f.getDepthInformation(Mt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,n.renderState)}if(xt&&xt.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Dt=0;Dt<Mt.length;Dt++){let pe=Mt[Dt].camera;if(pe){let be=d[pe];be||(be=new hr,d[pe]=be);let Zt=f.getCameraImage(pe);be.sourceTexture=Zt}}}}for(let Mt=0;Mt<M.length;Mt++){let It=T[Mt],xt=M[Mt];It!==null&&xt!==void 0&&xt.update(It,bt,l||a)}it&&it($,bt),bt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:bt}),b=null}let Ut=new Ju;Ut.setAnimationLoop(St),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}},vv=new qt,ad=new Ot;ad.set(-1,0,0,0,1,0,0,0,1);function bv(s,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,yl(s)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function n(m,d,g,_,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(m,d):d.isMeshLambertMaterial?(r(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(m,d),f(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(m,d),u(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),b(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),y(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?c(m,d,g,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===fi&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===fi&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let g=t.get(d),_=g.envMap,x=g.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(x)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ad),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,g,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*g,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function u(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,g){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===fi&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function b(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let g=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function xv(s,t,e,i){let n={},r={};function a(g,_){let x=_.program;i.uniformBlockBinding(g,x,n[g.id])}function o(g,_){let x=n[g.id];x===void 0&&(b(g),x=c(g),n[g.id]=x,g.addEventListener("dispose",m));let M=_.program;i.updateUBOMapping(g,M);let T=t.render.frame;r[g.id]!==T&&(l(g),r[g.id]=T)}function c(g){let _=s.createBuffer(),x=g.__size,M=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,x,M),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function l(g){let _=n[g.id],x=g.uniforms,M=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let T=0,v=x.length;T<v;T++){let S=x[T];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)h(S[I],T,I,M);else h(S,T,0,M)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(g,_,x,M){if(u(g,_,x,M)===!0){let T=g.__offset,v=g.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){let R=v[I],E=y(R,!0);f(R,g.__data,S),S+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,g.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,g.__data)}}function f(g,_,x){typeof g=="number"||typeof g=="boolean"?_[x]=g:g.isMatrix3?(_[x]=g.elements[0],_[x+1]=g.elements[1],_[x+2]=g.elements[2],_[x+3]=0,_[x+4]=g.elements[3],_[x+5]=g.elements[4],_[x+6]=g.elements[5],_[x+7]=0,_[x+8]=g.elements[6],_[x+9]=g.elements[7],_[x+10]=g.elements[8],_[x+11]=0):ArrayBuffer.isView(g)?_.set(g.subarray(0,_.length-x),x):g.toArray(_,x)}function u(g,_,x,M){let T=g.value,v=_+"_"+x;if(Array.isArray(T)){M[v]===void 0&&(M[v]=[]);let S=M[v],I=!1;for(let R=0;R<T.length;R++)p(T[R],S,R)===!0&&(I=!0);return I}return p(T,M,v)}function p(g,_,x){if(_[x]===void 0)return typeof g=="number"||typeof g=="boolean"?_[x]=g:ArrayBuffer.isView(g)?_[x]=g.slice():_[x]=g.clone(),!0;{let M=_[x];if(typeof g=="number"||typeof g=="boolean"){if(M!==g)return _[x]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(M.equals(g)===!1)return M.copy(g),!0}}return!1}function b(g){let _=g.uniforms,x=0,M=16;for(let v=0,S=_.length;v<S;v++){let I=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,E=I.length;R<E;R++){let L=I[R],N=Array.isArray(L.value)?L.value:[L.value],C=Array.isArray(_[v])||Array.isArray(L.value),O=x;for(let z=0,et=N.length;z<et;z++){let X=N[z],Q=y(X,C),it=x%M,St=it%Q.boundary,Ut=it+St;x+=St,Ut!==0&&M-Ut<Q.storage&&(x+=M-Ut),z===0&&(O=x),x+=Q.storage}let B=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new B((x-O)/Float32Array.BYTES_PER_ELEMENT),L.__offset=O}}let T=x%M;return T>0&&(x+=M-T),g.__size=x,g.__cache={},this}function y(g,_){let x={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(x.boundary=4,x.storage=4):g.isVector2?(x.boundary=8,x.storage=8):g.isVector3||g.isColor?(x.boundary=16,x.storage=12):g.isVector4?(x.boundary=16,x.storage=16):g.isMatrix3?(x.boundary=16,x.storage=48):g.isMatrix4?(x.boundary=16,x.storage=64):g.isTexture?Nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(x.boundary=16,x.storage=g.byteLength):Nt("WebGLRenderer: Unsupported uniform value type.",g),_===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(g){let _=g.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function d(){for(let g in n)s.deleteBuffer(n[g]);n={},r={}}return{bind:a,update:o,dispose:d}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null;function _v(){return sn===null&&(sn=new or(yv,16,16,Gn,mi),sn.name="DFG_LUT",sn.minFilter=hi,sn.magFilter=hi,sn.wrapS=Ni,sn.wrapT=Ni,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}var Fs=class{constructor(t={}){let{canvas:e=yu(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=pi}=t;this.isWebGLRenderer=!0;let b;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=i.getContextAttributes().alpha}else b=a;let y=p,m=new Set([Za,$a,Ja]),d=new Set([pi,ti,Ds,is,ja,Ya]),g=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},M=null,T=null,v=[],S=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,E=!1,L=null,N=null,C=null,O=null;this._outputColorSpace=Ti;let B=0,z=0,et=null,X=-1,Q=null,it=new de,St=new de,Ut=null,$=new $t(0),bt=0,Mt=e.width,It=e.height,xt=1,Gt=null,Ne=null,Dt=new de(0,0,Mt,It),pe=new de(0,0,Mt,It),be=!1,Zt=new ji,$e=new Ea,ke=!1,vi=!1,Ee=new qt,$i=new k,We=new de,Ci={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Ii(){return et===null?xt:1}let U=i;function Li(A,F){return e.getContext(A,F)}let Me,we,mt,Be,Lt,kt,P,w,V,rt,tt,ct,ft,Y,J,ht,D,Z,j,ut,ot,lt,Et;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let F="webgl2";if(U=Li(F,A),U===null)throw Li(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ft("WebGLRenderer: "+A.message),A}function jt(){Me=new Lg(U),Me.init(),ot=new pv(U,Me),we=new _g(U,Me,t,ot),mt=new dv(U,Me),we.reversedDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),N=U.createFramebuffer(),C=U.createFramebuffer(),O=U.createFramebuffer(),Be=new Fg(U),Lt=new Z0,kt=new fv(U,Me,mt,Lt,we,ot,Be),P=new Ig(R),w=new Of(U),lt=new xg(U,w),V=new Dg(U,w,Be,lt),rt=new Og(U,V,w,lt,Be),Z=new Ug(U,we,kt),J=new Sg(Lt),tt=new $0(R,P,Me,we,lt,J),ct=new bv(R,Lt),ft=new tv,Y=new av(Me),D=new bg(R,P,mt,rt,b,c),ht=new uv(R,rt,we),Et=new xv(U,Be,we,mt),j=new yg(U,Me,Be),ut=new Ng(U,Me,Be),Be.programs=tt.programs,R.capabilities=we,R.extensions=Me,R.properties=Lt,R.renderLists=ft,R.shadowMap=ht,R.state=mt,R.info=Be}y!==pi&&(I=new kg(y,e.width,e.height,o,n,r));let at=new zl(R,U);this.xr=at,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(A){A!==void 0&&(xt=A,this.setSize(Mt,It,!1))},this.getSize=function(A){return A.set(Mt,It)},this.setSize=function(A,F,q=!0){if(at.isPresenting){Nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=A,It=F,e.width=Math.floor(A*xt),e.height=Math.floor(F*xt),q===!0&&(e.style.width=A+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Mt*xt,It*xt).floor()},this.setDrawingBufferSize=function(A,F,q){Mt=A,It=F,xt=q,e.width=Math.floor(A*q),e.height=Math.floor(F*q),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(y===pi){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(it)},this.getViewport=function(A){return A.copy(Dt)},this.setViewport=function(A,F,q,G){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,F,q,G),mt.viewport(it.copy(Dt).multiplyScalar(Ii()).round())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,F,q,G){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,F,q,G),mt.scissor(St.copy(pe).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(A){mt.setScissorTest(be=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){Ne=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,q=!0){let G=0;if(A){let H=!1;if(et!==null){let pt=et.texture.format;H=m.has(pt)}if(H){let pt=et.texture.type,_t=d.has(pt),dt=D.getClearColor(),yt=D.getClearAlpha(),At=dt.r,Bt=dt.g,Qt=dt.b;_t?(g[0]=At,g[1]=Bt,g[2]=Qt,g[3]=yt,U.clearBufferuiv(U.COLOR,0,g)):(_[0]=At,_[1]=Bt,_[2]=Qt,_[3]=yt,U.clearBufferiv(U.COLOR,0,_))}else G|=U.COLOR_BUFFER_BIT}F&&(G|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),D.dispose(),ft.dispose(),Y.dispose(),kt.dispose(),Lt.dispose(),P.dispose(),rt.dispose(),V.dispose(),lt.dispose(),Et.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",ah),at.removeEventListener("sessionend",oh),Wn.stop()};function Ct(A){A.preventDefault(),bl("WebGLRenderer: Context Lost."),E=!0}function Ht(){bl("WebGLRenderer: Context Restored."),E=!1;let A=Be.autoReset,F=ht.enabled,q=ht.autoUpdate,G=ht.needsUpdate,H=ht.type;jt(),Be.autoReset=A,ht.enabled=F,ht.autoUpdate=q,ht.needsUpdate=G,ht.type=H}function gt(A){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function me(A){let F=A.target;F.removeEventListener("dispose",me),qe(F)}function qe(A){Tn(A),Lt.remove(A)}function Tn(A){let F=Lt.get(A).programs;F!==void 0&&(F.forEach(function(q){tt.releaseProgram(q)}),A.isShaderMaterial&&tt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,q,G,H,pt){F===null&&(F=Ci);let _t=H.isMesh&&H.matrixWorld.determinantAffine()<0,dt=Yd(A,F,q,G,H);mt.setMaterial(G,_t);let yt=q.index,At=1;if(G.wireframe===!0){if(yt=V.getWireframeAttribute(q),yt===void 0)return;At=2}let Bt=q.drawRange,Qt=q.attributes.position,wt=Bt.start*At,te=(Bt.start+Bt.count)*At;pt!==null&&(wt=Math.max(wt,pt.start*At),te=Math.min(te,(pt.start+pt.count)*At)),yt!==null?(wt=Math.max(wt,0),te=Math.min(te,yt.count)):Qt!=null&&(wt=Math.max(wt,0),te=Math.min(te,Qt.count));let Fe=te-wt;if(Fe<0||Fe===1/0)return;lt.setup(H,G,dt,q,yt);let ye,xe=j;if(yt!==null&&(ye=w.get(yt),xe=ut,xe.setIndex(ye)),H.isMesh)G.wireframe===!0?(mt.setLineWidth(G.wireframeLinewidth*Ii()),xe.setMode(U.LINES)):xe.setMode(U.TRIANGLES);else if(H.isLine){let ni=G.linewidth;ni===void 0&&(ni=1),mt.setLineWidth(ni*Ii()),H.isLineSegments?xe.setMode(U.LINES):H.isLineLoop?xe.setMode(U.LINE_LOOP):xe.setMode(U.LINE_STRIP)}else H.isPoints?xe.setMode(U.POINTS):H.isSprite&&xe.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let ni=H._multiDrawStarts,Tt=H._multiDrawCounts,li=H._multiDrawCount,le=yt?w.get(yt).bytesPerElement:1,qn=Lt.get(G).currentProgram.getUniforms();for(let si=0;si<li;si++)qn.setValue(U,"_gl_DrawID",si),xe.render(ni[si]/le,Tt[si])}else if(H.isInstancedMesh)xe.renderInstances(wt,Fe,H.count);else if(q.isInstancedBufferGeometry){let ni=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Tt=Math.min(q.instanceCount,ni);xe.renderInstances(wt,Fe,Tt)}else xe.render(wt,Fe)};function rh(A,F,q,G){L!==null&&A.isNodeMaterial&&L.setObject(G,A),ke===!0&&J.setState(A,q,!1),A.transparent===!0&&A.side===se&&A.forceSinglePass===!1?(A.side=fi,A.needsUpdate=!0,Hs(A,F,G),A.side=en,A.needsUpdate=!0,Hs(A,F,G),A.side=se):Hs(A,F,G)}this.compile=function(A,F,q=null){q===null&&(q=A),L!==null&&L.renderStart(A,F,q),T=Y.get(q),T.init(F),S.push(T),q.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),vi=this.localClippingEnabled,ke=J.init(this.clippingPlanes,vi),ke===!0&&J.setGlobalState(this.clippingPlanes,F),L!==null&&ht.render(T.state.shadowsArray,q,F);let G=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pt=H.material;if(pt)if(Array.isArray(pt))for(let _t=0;_t<pt.length;_t++){let dt=pt[_t];rh(dt,q,F,H),G.add(dt)}else rh(pt,q,F,H),G.add(pt)}),T=S.pop(),L!==null&&L.renderEnd(),G},this.compileAsync=function(A,F,q=null){let G=this.compile(A,F,q);return new Promise(H=>{function pt(){if(G.forEach(function(_t){let yt=Lt.get(_t).currentProgram;(yt===void 0||yt.isReady())&&G.delete(_t)}),G.size===0){H(A);return}setTimeout(pt,10)}Me.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let vc=null;function Xd(A){vc&&vc(A)}function ah(){Wn.stop()}function oh(){Wn.start()}let Wn=new Ju;Wn.setAnimationLoop(Xd),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(A){vc=A,at.setAnimationLoop(A),A===null?Wn.stop():Wn.start()},at.addEventListener("sessionstart",ah),at.addEventListener("sessionend",oh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(A,F);let q=at.enabled===!0&&at.isPresenting===!0,G=I!==null&&(et===null||q)&&I.begin(R,et);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(F),F=at.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,F,et),T=Y.get(A,S.length),T.init(F),T.state.textureUnits=kt.getTextureUnits(),S.push(T),Ee.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?$e.setFromArrayCamera(F):Zt.setFromProjectionMatrix(Ee,Fi,F.reversedDepth),vi=this.localClippingEnabled,ke=J.init(this.clippingPlanes,vi),M=ft.get(A,v.length),M.init(),v.push(M),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&bc(_t,F,-1/0,R.sortObjects)}bc(A,F,0,R.sortObjects),M.finish(),L!==null&&L.updateLights(T.state.lightsArray),R.sortObjects===!0&&M.sort(Gt,Ne),Pi=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Pi&&D.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),ke===!0&&J.beginShadows();let H=T.state.shadowsArray;if(ht.render(H,A,F),ke===!0&&J.endShadows(),(G&&I.hasRenderPass())===!1){let _t=M.opaque,dt=M.transmissive;if(T.setupLights(),F.isArrayCamera){let yt=F.cameras;if(dt.length>0)for(let At=0,Bt=yt.length;At<Bt;At++){let Qt=yt[At];lh(_t,dt,A,Qt)}Pi&&D.render(A);for(let At=0,Bt=yt.length;At<Bt;At++){let Qt=yt[At];ch(M,A,Qt,Qt.viewport)}}else dt.length>0&&lh(_t,dt,A,F),Pi&&D.render(A),ch(M,A,F)}et!==null&&z===0&&(kt.updateMultisampleRenderTarget(et),kt.updateRenderTargetMipmap(et)),G&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,F),lt.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(T=S[S.length-1],kt.setTextureUnits(T.state.textureUnits),ke===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?M=v[v.length-1]:M=null,L!==null&&L.renderEnd()};function bc(A,F,q,G){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let _t=F.isArrayCamera?$e:Zt;if(!A.frustumCulled||A.intersectsFrustum(_t)){G&&We.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ee);let dt=rt.update(A),yt=A.material;yt.visible&&M.push(A,dt,yt,q,We.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let _t=F.isArrayCamera?$e:Zt;if(!A.frustumCulled||A.intersectsFrustum(_t)){let dt=rt.update(A),yt=A.material;if(G&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),We.copy(A.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),We.copy(dt.boundingSphere.center)),We.applyMatrix4(A.matrixWorld).applyMatrix4(Ee)),Array.isArray(yt)){let At=dt.groups;for(let Bt=0,Qt=At.length;Bt<Qt;Bt++){let wt=At[Bt],te=yt[wt.materialIndex];te&&te.visible&&M.push(A,dt,te,q,We.z,wt,F)}}else yt.visible&&M.push(A,dt,yt,q,We.z,null,F)}}}let pt=A.children;for(let _t=0,dt=pt.length;_t<dt;_t++)bc(pt[_t],F,q,G)}function ch(A,F,q,G){let{opaque:H,transmissive:pt,transparent:_t}=A;T.setupLightsView(q),ke===!0&&J.setGlobalState(R.clippingPlanes,q),G&&mt.viewport(it.copy(G)),H.length>0&&Br(H,F,q),pt.length>0&&Br(pt,F,q),_t.length>0&&Br(_t,F,q),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function lh(A,F,q,G){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let wt=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Se(1,1,{generateMipmaps:!0,type:wt?mi:pi,minFilter:Yi,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let pt=T.state.transmissionRenderTarget[G.id],_t=G.viewport||it;pt.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),yt=R.getActiveCubeFace(),At=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor($),bt=R.getClearAlpha(),bt<1&&R.setClearColor(16777215,.5),R.clear(),Pi&&D.render(q);let Bt=R.toneMapping;R.toneMapping=nn;let Qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),ke===!0&&J.setGlobalState(R.clippingPlanes,G),Br(A,q,G),kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt),Me.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let te=0,Fe=F.length;te<Fe;te++){let ye=F[te],{object:xe,geometry:ni,material:Tt,group:li}=ye;if(Tt.side===se&&xe.layers.test(G.layers)){let le=Tt.side;Tt.side=fi,Tt.needsUpdate=!0,hh(xe,q,G,ni,Tt,li),Tt.side=le,Tt.needsUpdate=!0,wt=!0}}wt===!0&&(kt.updateMultisampleRenderTarget(pt),kt.updateRenderTargetMipmap(pt))}R.setRenderTarget(dt,yt,At),R.setClearColor($,bt),Qt!==void 0&&(G.viewport=Qt),R.toneMapping=Bt}function Br(A,F,q){let G=F.isScene===!0?F.overrideMaterial:null;for(let H=0,pt=A.length;H<pt;H++){let _t=A[H],{object:dt,geometry:yt,group:At}=_t,Bt=_t.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),dt.layers.test(q.layers)&&hh(dt,F,q,yt,Bt,At)}}function hh(A,F,q,G,H,pt){L!==null&&H.isNodeMaterial&&L.setObject(A,H),A.onBeforeRender(R,F,q,G,H,pt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(R,F,q,G,A,pt),H.transparent===!0&&H.side===se&&H.forceSinglePass===!1?(H.side=fi,H.needsUpdate=!0,R.renderBufferDirect(q,F,G,H,A,pt),H.side=en,H.needsUpdate=!0,R.renderBufferDirect(q,F,G,H,A,pt),H.side=se):R.renderBufferDirect(q,F,G,H,A,pt),A.onAfterRender(R,F,q,G,H,pt)}function uh(A){let F=0;for(let q of A)q.texture!==null&&F++;return F}function Hs(A,F,q){F.isScene!==!0&&(F=Ci);let G=Lt.get(A),H=T.state.lights,pt=T.state.shadowsArray,_t=H.state.version,dt=tt.getParameters(A,H.state,pt,F,q,T.state.lightProbeGridArray),yt=tt.getProgramCacheKey(dt),At=G.programs;G.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Bt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;G.envMap=P.get(A.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,At===void 0&&(A.addEventListener("dispose",me),At=new Map,G.programs=At,G.programVariants=new Map);let Qt=At.get(yt);if(Qt!==void 0){if(G.currentProgram===Qt&&G.lightsStateVersion===_t)return fh(A,dt),Qt}else dt.uniforms=tt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,q,dt),A.onBeforeCompile(dt,R),Qt=tt.acquireProgram(dt,yt),At.set(yt,Qt),G.uniforms=dt.uniforms;let wt=G.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=J.uniform),fh(A,dt),G.needsLights=Jd(A),G.lightsStateVersion=_t,G.needsLights&&(wt.ambientLightColor.value=H.state.ambient,wt.lightProbe.value=H.state.probe,wt.sunLights.value=H.state.sun,wt.sunLightShadows.value=H.state.sunShadow,wt.directionalLights.value=H.state.directional,wt.directionalLightShadows.value=H.state.directionalShadow,wt.spotLights.value=H.state.spot,wt.spotLightShadows.value=H.state.spotShadow,wt.rectAreaLights.value=H.state.rectArea,wt.ltc_1.value=H.state.rectAreaLTC1,wt.ltc_2.value=H.state.rectAreaLTC2,wt.pointLights.value=H.state.point,wt.pointLightShadows.value=H.state.pointShadow,wt.hemisphereLights.value=H.state.hemi,wt.sunShadowMatrix.value=H.state.sunShadowMatrix,wt.sunShadowCascade.value=H.state.sunShadowCascade,wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,wt.spotLightMatrix.value=H.state.spotLightMatrix,wt.spotLightMap.value=H.state.spotLightMap,wt.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=uh(T.state.lightProbeGridArray),G.currentProgram=Qt,G.uniformsList=null,Qt}function jd(A,F,q,G,H){let pt=Lt.get(A),_t=pt.currentProgram.id+","+G+","+H,dt=pt.programVariants.get(_t);return dt===void 0?(dt=Hs(A,F,q),pt.programVariants.set(_t,dt)):(pt.currentProgram=dt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=H),dt}function dh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Ns.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function fh(A,F){let q=Lt.get(A);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function Yd(A,F,q,G,H){F.isScene!==!0&&(F=Ci),kt.resetTextureUnits();let pt=F.fog,_t=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,dt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:ee.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,At=P.get(G.envMap||_t,yt),Bt=G.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Qt=!!q.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!q.morphAttributes.position,te=!!q.morphAttributes.normal,Fe=!!q.morphAttributes.color,ye=nn;G.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ye=R.toneMapping);let xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ni=xe!==void 0?xe.length:0,Tt=Lt.get(G),li=T.state.lights;if(ke===!0&&(vi===!0||A!==Q)){let Re=A===Q&&G.id===X;J.setState(G,A,Re)}let le=!1,qn=!1;G.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==li.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==At||G.fog===!0&&Tt.fog!==pt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==J.numPlanes||Tt.numIntersection!==J.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==Qt||Tt.morphTargets!==wt||Tt.morphNormals!==te||Tt.morphColors!==Fe||Tt.morphTargetsCount!==ni||Tt.numLightProbeGrids!==uh(T.state.lightProbeGridArray)?le=!0:(Tt.outputColorSpace!==dt||Tt.toneMapping!==ye)&&(qn=!0):(le=!0,Tt.__version=G.version);let si=Tt.currentProgram;(le===!0||qn===!0)&&(si=qn===!0?jd(G,F,H,dt,ye):Hs(G,F,H),L&&G.isNodeMaterial&&L.onUpdateProgram(G,si,Tt));let Gr=!1,An=!1,Xn=!1,ae=si.getUniforms(),Ze=Tt.uniforms;if(mt.useProgram(si.program)&&(Gr=!0,An=!0,Xn=!0),G.id!==X&&(X=G.id,An=!0),Gr||Q!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ae.setValue(U,"projectionMatrix",A.projectionMatrix),ae.setValue(U,"viewMatrix",A.matrixWorldInverse);let Xe=ae.map.cameraPosition;Xe!==void 0&&Xe.setValue(U,$i.setFromMatrixPosition(A.matrixWorld)),we.logarithmicDepthBuffer&&ae.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ae.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,An=!0,Xn=!0)}if(Tt.needsLights&&(li.state.sunShadowMap.length>0&&ae.setValue(U,"sunShadowMap",li.state.sunShadowMap,kt),li.state.directionalShadowMap.length>0&&ae.setValue(U,"directionalShadowMap",li.state.directionalShadowMap,kt),li.state.spotShadowMap.length>0&&ae.setValue(U,"spotShadowMap",li.state.spotShadowMap,kt),li.state.pointShadowMap.length>0&&ae.setValue(U,"pointShadowMap",li.state.pointShadowMap,kt)),H.isSkinnedMesh){ae.setOptional(U,H,"bindMatrix"),ae.setOptional(U,H,"bindMatrixInverse");let Re=H.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),ae.setValue(U,"boneTexture",Re.boneTexture,kt))}H.isBatchedMesh&&(ae.setOptional(U,H,"batchingTexture"),ae.setValue(U,"batchingTexture",H._matricesTexture,kt),ae.setOptional(U,H,"batchingIdTexture"),ae.setValue(U,"batchingIdTexture",H._indirectTexture,kt),ae.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&ae.setValue(U,"batchingColorTexture",H._colorsTexture,kt));let Vi=q.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&Z.update(H,q,si),(An||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,ae.setValue(U,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Ze.envMapIntensity.value=F.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=_v()),An){if(ae.setValue(U,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&Kd(Ze,Xn),pt&&G.fog===!0&&ct.refreshFogUniforms(Ze,pt),ct.refreshMaterialUniforms(Ze,G,xt,It,T.state.transmissionRenderTarget[A.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Re=x,Xe=0;for(let cn of T.state.lightProbeGridArray)cn.texture!==null&&(Re.textures[Xe]=cn.texture,Re.min[Xe]=cn.boundingBox.min,Re.max[Xe]=cn.boundingBox.max,Re.resolution[Xe]=cn.resolution,Xe++);for(let cn in Re)Re[cn].length=Xe;Ze.probesSH.value=Re.textures,Ze.probesMin.value=Re.min,Ze.probesMax.value=Re.max,Ze.probesResolution.value=Re.resolution}Ns.upload(U,dh(Tt),Ze,kt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ns.upload(U,dh(Tt),Ze,kt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ae.setValue(U,"center",H.center),ae.setValue(U,"modelViewMatrix",H.modelViewMatrix),ae.setValue(U,"normalMatrix",H.normalMatrix),ae.setValue(U,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let Xe=0,cn=Re.length;Xe<cn;Xe++){let mh=Re[Xe];Et.update(mh,si),Et.bind(mh,si)}}return si}function Kd(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Jd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(A,F,q){let G=Lt.get(A);G.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Lt.get(A.texture).__webglTexture=F,Lt.get(A.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:q,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let q=Lt.get(A);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,q=0){et=A,B=F,z=q;let G=null,H=!1,pt=!1;if(A){let dt=Lt.get(A);if(dt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(U.FRAMEBUFFER,dt.__webglFramebuffer),it.copy(A.viewport),St.copy(A.scissor),Ut=A.scissorTest,mt.viewport(it),mt.scissor(St),mt.setScissorTest(Ut),X=-1;return}else if(dt.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(dt.__hasExternalTextures)kt.rebindTextures(A,Lt.get(A.texture).__webglTexture,Lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Bt=A.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&Lt.has(Bt)&&(A.width!==Bt.image.width||A.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let yt=A.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);let At=Lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(At[F])?G=At[F][q]:G=At[F],H=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?G=Lt.get(A).__webglMultisampledFramebuffer:Array.isArray(At)?G=At[q]:G=At,it.copy(A.viewport),St.copy(A.scissor),Ut=A.scissorTest}else it.copy(Dt).multiplyScalar(xt).floor(),St.copy(pe).multiplyScalar(xt).floor(),Ut=be;if(q!==0&&(G=N),mt.bindFramebuffer(U.FRAMEBUFFER,G)&&mt.drawBuffers(A,G),mt.viewport(it),mt.scissor(St),mt.setScissorTest(Ut),H){let dt=Lt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+F,dt.__webglTexture,q)}else if(pt){let dt=F;for(let yt=0;yt<A.textures.length;yt++){let At=Lt.get(A.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,At.__webglTexture,q,dt)}}else if(A!==null&&q!==0){let dt=Lt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,q)}X=-1};function ph(A){let F=Lt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=we.textureFormatReadable(A.format),F.__typeReadable=we.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,q,G,H,pt,_t,dt=0){if(!(A&&A.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t],Array.isArray(yt)&&(yt=yt[0])),yt){mt.bindFramebuffer(U.FRAMEBUFFER,yt);try{let At=A.textures[dt],Bt=At.format,Qt=At.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let wt=ph(At);if(wt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-G&&q>=0&&q<=A.height-H&&U.readPixels(F,q,G,H,ot.convert(Bt),ot.convert(Qt),pt)}finally{let At=et!==null?Lt.get(et).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(A,F,q,G,H,pt,_t,dt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(yt=yt[_t],Array.isArray(yt)&&(yt=yt[0])),yt)if(F>=0&&F<=A.width-G&&q>=0&&q<=A.height-H){mt.bindFramebuffer(U.FRAMEBUFFER,yt);let At=A.textures[dt],Bt=At.format,Qt=At.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+dt);let wt=ph(At);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.bufferData(U.PIXEL_PACK_BUFFER,pt.byteLength,U.STREAM_READ),U.readPixels(F,q,G,H,ot.convert(Bt),ot.convert(Qt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Fe=et!==null?Lt.get(et).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Fe);let ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Su(U,ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,te),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(te),U.deleteSync(ye),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,q=0){let G=Math.pow(2,-q),H=Math.floor(A.image.width*G),pt=Math.floor(A.image.height*G),_t=F!==null?F.x:0,dt=F!==null?F.y:0;kt.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,_t,dt,H,pt),mt.unbindTexture()},this.copyTextureToTexture=function(A,F,q=null,G=null,H=0,pt=0){let _t,dt,yt,At,Bt,Qt,wt,te,Fe,ye=A.isCompressedTexture?A.mipmaps[pt]:A.image;if(q!==null)_t=q.max.x-q.min.x,dt=q.max.y-q.min.y,yt=q.isBox3?q.max.z-q.min.z:1,At=q.min.x,Bt=q.min.y,Qt=q.isBox3?q.min.z:0;else{let ae=Math.pow(2,-H);_t=Math.floor(ye.width*ae),dt=Math.floor(ye.height*ae),A.isDataArrayTexture?yt=ye.depth:A.isData3DTexture?yt=Math.floor(ye.depth*ae):yt=1,At=0,Bt=0,Qt=0}G!==null?(wt=G.x,te=G.y,Fe=G.z):(wt=0,te=0,Fe=0);let xe=ot.convert(F.format),ni=ot.convert(F.type),Tt;F.isData3DTexture?(kt.setTexture3D(F,0),Tt=U.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(kt.setTexture2DArray(F,0),Tt=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(F,0),Tt=U.TEXTURE_2D),mt.activeTexture(U.TEXTURE0),mt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(U.UNPACK_ALIGNMENT,F.unpackAlignment);let li=mt.getParameter(U.UNPACK_ROW_LENGTH),le=mt.getParameter(U.UNPACK_IMAGE_HEIGHT),qn=mt.getParameter(U.UNPACK_SKIP_PIXELS),si=mt.getParameter(U.UNPACK_SKIP_ROWS),Gr=mt.getParameter(U.UNPACK_SKIP_IMAGES);mt.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,At),mt.pixelStorei(U.UNPACK_SKIP_ROWS,Bt),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,Qt);let An=A.isDataArrayTexture||A.isData3DTexture,Xn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ae=Lt.get(A),Ze=Lt.get(F),Vi=Lt.get(ae.__renderTarget),Re=Lt.get(Ze.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,Vi.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Xe=0;Xe<yt;Xe++)An&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(A).__webglTexture,H,Qt+Xe),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.get(F).__webglTexture,pt,Fe+Xe)),U.blitFramebuffer(At,Bt,At+_t,Bt+dt,wt,te,wt+_t,te+dt,U.DEPTH_BUFFER_BIT,U.NEAREST);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Lt.has(A)){let ae=Lt.get(A),Ze=Lt.get(F);mt.bindFramebuffer(U.READ_FRAMEBUFFER,C),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,O);for(let Vi=0;Vi<yt;Vi++)An?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ae.__webglTexture,H,Qt+Vi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ae.__webglTexture,H),Xn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ze.__webglTexture,pt,Fe+Vi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ze.__webglTexture,pt),H!==0?U.blitFramebuffer(At,Bt,At+_t,Bt+dt,wt,te,wt+_t,te+dt,U.COLOR_BUFFER_BIT,U.NEAREST):Xn?U.copyTexSubImage3D(Tt,pt,wt,te,Fe+Vi,At,Bt,_t,dt):U.copyTexSubImage2D(Tt,pt,wt,te,At,Bt,_t,dt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Xn?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Tt,pt,wt,te,Fe,_t,dt,yt,xe,ni,ye.data):F.isCompressedArrayTexture?U.compressedTexSubImage3D(Tt,pt,wt,te,Fe,_t,dt,yt,xe,ye.data):U.texSubImage3D(Tt,pt,wt,te,Fe,_t,dt,yt,xe,ni,ye):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pt,wt,te,_t,dt,xe,ni,ye.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pt,wt,te,ye.width,ye.height,xe,ye.data):U.texSubImage2D(U.TEXTURE_2D,pt,wt,te,_t,dt,xe,ni,ye);mt.pixelStorei(U.UNPACK_ROW_LENGTH,li),mt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le),mt.pixelStorei(U.UNPACK_SKIP_PIXELS,qn),mt.pixelStorei(U.UNPACK_SKIP_ROWS,si),mt.pixelStorei(U.UNPACK_SKIP_IMAGES,Gr),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&U.generateMipmap(Tt),mt.unbindTexture()},this.initRenderTarget=function(A){Lt.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){B=0,z=0,et=null,mt.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var K=(s=0,t=0,e=0)=>new k(s,t,e),st=s=>({value:s});function od(s){return{uT:st(0),uWake:st(new de(0,0,0,-1)),uReflection:st(null),uCoast:st(0),uRefMatrix:st(new qt),uAir:st(0),uScale:st(1),uWave:st(s.waves),uSky:st(s.sky),uCaustic:st(null),uSun:st(K(.17,.853,-.495).normalize()),uSide:st(K(0,0,0)),uShadow:st(null),uShadowMat:st(new qt),uShadowStep:st(1/2048),uShadowMix:st(1),uReflected:st(0),uVisitors:st(Array.from({length:3},()=>new de(0,-8,0,1))),uFoaming:st(0),uRipples:st(Array.from({length:6},()=>new de(0,0,-10,0))),uPulse:st(new de(0,0,0,-100)),uKelps:st(0),uTrench:st(0),uView:st(new qt),uInvProj:st(new qt),uEye:st(K()),uScreen:st(new Wt),uPixel:st(new Wt),uNear:st(.05),uFar:st(1200),uBreach:st(0),uExposure:st(1),uSwim:st(0),uQuality:st(1),uGlow:st(0)}}var fe=`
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
 vec2 f=abs(w.xy-.5);
 float mask=1.-smoothstep(.41,.495,max(f.x,f.y));
 if(mask<.001||w.z>1.||w.z<0.)return 1.;
 float d=w.z-.00034-.00046*(1.-max(0.,dot(n,uSun)));
 vec2 b=uShadowStep*vec2(.47,1.02);
 float s=step(d,texture2D(uShadow,w.xy+b).r)+step(d,texture2D(uShadow,w.xy-b).r)
       +step(d,texture2D(uShadow,w.xy+vec2(b.y,-b.x)).r)+step(d,texture2D(uShadow,w.xy+vec2(-b.y,b.x)).r);
 return mix(1.,s*.25,mask*uShadowMix);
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
 vec3 horizon=mix(vec3(.00045,.099,.175),vec3(.00004,.0045,.036),deep);
 vec3 zenith=mix(vec3(.016,.415,.525),vec3(.0004,.05,.217),deep);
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
 return exp(-vec3(.075,.051,.046)*max(0.,d-.45)*mix(.89,1.08,uKelps)*mix(.52,1.,smoothstep(1.8,17.,d)));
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
 vec3 blue=mix(vec3(.41,.63,.70),vec3(.095,.29,.5),deep);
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
 res+=c*vec3(.56,.42,.32)*exp(-d*.13)*ao*(.48+.52*SAT(dot(n,V)));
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
`,bi=`
vec3 normalInst(mat4 mat,vec3 n){
 mat3 m=mat3(mat);
 return normalize(m*(n/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
}
`,yn=`
varying vec2 vUv;
void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}
`,Fo=`
uniform mat4 uView,uInvProj;
uniform vec2 uScreen,uPixel;
uniform float uNear,uFar,uExposure;
varying vec2 vUv;
float linearZ(float z){return uNear*uFar/(uFar-z*(uFar-uNear));}
vec3 viewRay(vec2 uv){return (uInvProj*vec4(uv*2.-1.,.5,1.)).xyz;}
vec3 worldRay(vec2 uv){return mat3(uView)*viewRay(uv);}
`;function Vt(s,t,e,i={}){return new zi({uniforms:s,vertexShader:t,fragmentShader:e,...i})}var{sin:W,cos:nt,sqrt:A_,min:Te,max:ne,abs:re,pow:E_,atan2:Oo,hypot:ge,exp:Sv,floor:Ir,PI:oe}=Math,Pt=oe*2,ei=oe/180,cd=s=>Te(1,ne(0,s)),zt=(s,t,e)=>Te(e,ne(t,s)),gi=(s,t,e)=>s+(t-s)*e,Rt=(s,t,e)=>{let i=cd((e-s)/(t-s));return i*i*(3-2*i)},xi=(s,t,e,i)=>gi(s,t,1-Sv(-e*i)),Os=s=>Oo(W(s),nt(s)),Ae=s=>s*s;function Kt(s=19789){let t=(e=0,i=1)=>(s^=s<<13,s^=s>>>17,s^=s<<5,gi(e,i,(s>>>0)/4294967296));return t.pick=e=>e[Ir(t()*e.length)],t.int=(e,i)=>Ir(t(e,i+1)),t.bell=()=>2*(t()+t()+t()-1.5),t}var Mv=Kt(10590),wv=Float32Array.from({length:65536},()=>Mv(-1,1)),Uo=(s,t,e=0)=>wv[s*1039+t*3767+e*73&65535];function yi(s,t,e=0){let i=Ir(s),n=Ir(t),r=Ir(e),a=Rt(0,1,s-i),o=Rt(0,1,t-n),c=l=>gi(gi(Uo(i,n,l),Uo(i+1,n,l),a),gi(Uo(i,n+1,l),Uo(i+1,n+1,l),a),o);return r===e?c(r):gi(c(r),c(r+1),Rt(0,1,e-r))}function _n(s,t,e=0,i=4,n=.5){let r=0,a=1;for(let o=0;o<i;o++){r+=yi(s,t,e)*a;let c=s*.73-t*1.88;t=s*1.88+t*.73+75,s=c-5,e=e*2.013+34,a*=n}return r}function ld(s,t){let e=1;for(;e<s.length-1&&s[e][0]<t;)e++;let i=s[e-1],n=s[e],r=s[ne(0,e-2)],a=s[Te(s.length-1,e+1)],o=n[0]-i[0],c=cd((t-i[0])/o),l=1-c;return i.slice(1).map((h,f)=>{f++;let u=o*(n[f]-r[f])/(n[0]-r[0]),p=o*(a[f]-i[f])/(a[0]-i[0]);return(h-r[f])*(n[f]-h)<0&&(u=0),(n[f]-h)*(a[f]-n[f])<0&&(p=0),gi(h,n[f],c*c*(3-2*c))+c*l*(l*u-c*p)})}var Tv=`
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
 vPos=mid+basis*body*(.188+.071*iSeed.w);
 vNormal=normalize(basis*normal);
 vUv=uv;
 vGlitter=.5+.5*sin(t*4.+iDrift.z+z*.46);
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,Av=fe+`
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
}`,zo=class{constructor(t){this.o=t;let e=t.assets.silver,i=new gr,n=e.geo[2];i.index=n.index;for(let c of["position","uv","normal"])i.setAttribute(c,n.getAttribute(c));let r=Kt(2382),a=[],o=[];for(let c=0;c<10240;c++){let l=r(0,Pt),h=Math.sqrt(r());a.push(r(0,Pt),h*Math.cos(l),h*Math.sin(l),r()),o.push(r(-1,1),r(-.65,.65),r(0,Pt),r.bell()*.87)}i.setAttribute("iSeed",new ze(new Float32Array(a),4)),i.setAttribute("iDrift",new ze(new Float32Array(o),4)),this.m=new ve(i,Vt({...t.g,uFish:st(e.map)},Tv,Av,{side:se})),this.mid=K(4.23,-23.56,-150.15),this.m.frustumCulled=!0,i.boundingSphere=new ui(this.mid,17),t.scene.add(this.m)}update(){let t=this.o.cam.position,e=t.distanceTo(this.mid);if(this.m.visible=e<67&&t.y<0,this.m.geometry.instanceCount=[3600,6780,10240][this.o.quality],e<33){let i=t.clone().sub(this.mid);i.z=0,i.lengthSq()<.02&&(i.x=1),i.setLength(5.2),i.add(this.mid),i.z=this.mid.z+Math.max(-5,Math.min(5,t.z-this.mid.z));for(let n=0;n<8;n++){let r=this.mid.clone();r.x+=Math.cos(n*Math.PI/4)*5.3,r.y+=Math.sin(n*Math.PI/4)*5.3,r.z=i.z,this.o.fauna.seen.push({id:"silver",p:r,d:r.distanceTo(this.o.listener||t),size:2.8})}}}};var ko=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var n=WebAssembly.validate(e)?o(t):o(s),r,a=WebAssembly.instantiate(n,{}).then(function(d){r=d.instance,r.exports.__wasm_call_ctors()});function o(d){for(var g=new Uint8Array(d.length),_=0;_<d.length;++_){var x=d.charCodeAt(_);g[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<d.length;++_)g[M++]=g[_]<60?i[g[_]]:(g[_]-60)*64+g[++_];return g.buffer.slice(0,M)}function c(d,g,_,x,M,T,v){var S=d.exports.sbrk,I=x+3&-4,R=S(I*M),E=S(T.length),L=new Uint8Array(d.exports.memory.buffer);L.set(T,E);var N=g(R,x,M,E,T.length);if(N==0&&v&&v(R,I,M),_.set(L.subarray(R,R+x*M)),S(R-S(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function p(d){var g={object:new Worker(d),pending:0,requests:{}};return g.object.onmessage=function(_){var x=_.data;g.pending-=x.count,g.requests[x.id][x.action](x.value),delete g.requests[x.id]},g}function b(d){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(n)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([g],{type:"text/javascript"}),x=URL.createObjectURL(_),M=f.length;M<d;++M)f[M]=p(x);for(var M=d;M<f.length;++M)f[M].object.postMessage({});f.length=d,URL.revokeObjectURL(x)}function y(d,g,_,x,M){for(var T=f[0],v=1;v<f.length;++v)f[v].pending<T.pending&&(T=f[v]);return new Promise(function(S,I){var R=new Uint8Array(_),E=++u;T.pending+=d,T.requests[E]={resolve:S,reject:I},T.object.postMessage({id:E,count:d,size:g,source:R,mode:x,filter:M},[R.buffer])})}function m(d){var g=d.data;self.ready.then(function(_){if(!g.id)return self.close();try{var x=new Uint8Array(g.count*g.size);c(_,_.exports[g.mode],x,g.count,g.size,g.source,_.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:g.id,count:g.count,action:"reject",value:M})}})}return{ready:a,supported:!0,useWorkers:function(d){b(d)},decodeVertexBuffer:function(d,g,_,x,M){c(r,r.exports.meshopt_decodeVertexBuffer,d,g,_,x,r.exports[l[M]])},decodeIndexBuffer:function(d,g,_,x){c(r,r.exports.meshopt_decodeIndexBuffer,d,g,_,x)},decodeIndexSequence:function(d,g,_,x){c(r,r.exports.meshopt_decodeIndexSequence,d,g,_,x)},decodeGltfBuffer:function(d,g,_,x,M,T){c(r,r.exports[h[M]],d,g,_,x,r.exports[l[T]])},decodeGltfBufferAsync:function(d,g,_,x,M){return f.length>0?y(d,g,_,h[x],l[M]):a.then(function(){var T=new Uint8Array(d*g);return c(r,r.exports[h[x]],T,d,g,_,r.exports[l[M]]),T})}}})();var Ev=window.PELAGIA.files,hd="whale dolphin turtle ray manta shark idol yellow parrot silver lion brain star sponge clam sprig".split(" "),ud=["rock.webp","rock-n.webp","sand.webp","sand-n.webp","sky.webp","waves.png"];async function dd(s){let t=Ev[s],e=await fetch(t);if(!e.ok)throw Error(s+" "+e.status);return new Uint8Array(await e.arrayBuffer())}async function fd(s,t=!0,e=!1){let i=await createImageBitmap(s,{imageOrientation:e?"flipY":"none",colorSpaceConversion:"none",premultiplyAlpha:"none"}),n=new oi(i);return n.wrapS=Qi,n.wrapT=t?Qi:Ni,n.flipY=!1,n.anisotropy=4,n.needsUpdate=!0,n}async function Rv(s){let t=await dd(s+".reef"),e=new DataView(t.buffer).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(t.subarray(4,4+e))),n=h=>t.subarray(4+e+i[h][0],4+e+i[h][0]+i[h][1]),r=h=>fd(new Blob([n(h)],{type:"image/webp"})),a=Promise.all([r("albedo"),i.normal?r("normal"):null]);await ko.ready;let o=[0,1,2].map(h=>{let[f,u]=i["size"+h],p=new Int16Array(f*8),b=new Uint16Array(u);ko.decodeVertexBuffer(new Uint8Array(p.buffer),f,16,n("v"+h)),ko.decodeIndexBuffer(new Uint8Array(b.buffer),u,2,n("i"+h));let y=new Float32Array(f*3),m=new Float32Array(f*3),d=new Float32Array(f*2);for(let g=0;g<f;g++){for(let _=0;_<3;_++)y[g*3+_]=p[g*8+_]/24576,m[g*3+_]=p[g*8+3+_]/2047;d[g*2]=p[g*8+6]/24576,d[g*2+1]=p[g*8+7]/24576}return pd(y,b,d,m)}),[c,l]=await a;return{id:s,geo:o,map:c,normal:l}}function pd(s,t,e,i,n){let r=new Pe;return t&&r.setIndex(Array.isArray(t)?t:new Ai(t,1)),r.setAttribute("position",new Jt(s,3)),e&&r.setAttribute("uv",new Jt(e,2)),i?r.setAttribute("normal",new Jt(i,3)):r.computeVertexNormals(),n&&r.setAttribute("color",new Jt(n,3)),r}function ii(){let s=[],t=[],e=[],i=[],n=[];return{pos:s,idx:t,uv:e,nor:i,color:n,add(r,a,o,c,l,h){return s.push(r,a,o),e.push(c,l),h&&n.push(...h),s.length/3-1},quad(r,a,o,c){t.push(r,a,o,o,c,r)},done(){return pd(s,t,e,i.length?i:null,n.length?n:null)}}}async function md(s){let t={},e=0,i=()=>s(++e/(hd.length+ud.length)),n=[...ud.map(a=>async()=>{let o=await dd(a);t[a.split(".")[0]]=await fd(new Blob([o],{type:a.endsWith("png")?"image/png":"image/webp"}),a!=="sky.webp")}),...hd.map(a=>async()=>{t[a]=await Rv(a)})];async function r(){for(;n.length;)await n.shift()(),i()}return await Promise.all(Array.from({length:8},r)),t}function Cv(s){let t=ii(),e=s?108:48,i=s?27:14;for(let r=0;r<=i;r++){let a=r/i,o=a*1.79;for(let c=0;c<=e;c++){let l=c/e,h=Pt*l,f=W(o)*(.926+.014*W(h*12+.25)+.018*W(h*6-1.3)*a),u=a**6,p=.167+.75*nt(o)+u*(.042*nt(12*h)+.015*W(24*h)),b=t.add(nt(h)*f,p,W(h)*f,l,a,[0,0,0]);r&&c&&t.quad(b-e-2,b-e-1,b,b-1)}}let n=Kt(46897);for(let r=0;r<(s?51:23);r++){let a=r<4,o=Pt*r/(s?47:19)+(a?r*1.476:0),c=a?n(.53,1.03):n(.68,1.9),l=a?.164:n(.696,.846),h=s?24:9,f=n(0,Pt);for(let u=0;u<=h;u++){let p=u/h,b=(a?.24:.087)-p*c,y=l-p*(.038+.06*W(p*7+f))+.028*W(p*11+o),m=(a?.079+.042*W(f+p*41):.007+.0031*W(f+p*9))*(1-p*.85)*(s?1:1.58),d=o+W(p*6+f)*.047,g=y*nt(d),_=y*W(d),x=a?p*11+o:o+1.33,M=t.add(g+m*nt(x),b,_+m*W(x),0,p,[a?2:1,f,c]);t.add(g-m*nt(x),b,_-m*W(x),1,p,[a?2:1,f,c]),u&&t.quad(M-2,M-1,M+1,M)}}return t.done()}var Pv=`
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
`,Iv=fe+`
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
 float fade=exp(-.067*max(0.,d-3.3))*(1.-smoothstep(34.,56.,d))*smoothstep(.05,.98,d);
 float wave=exp(-abs(uPulse.w-d)*.85);
 vec3 rgb=tint*emission*pulseBoost*(1.+wave*.68)*fade;
 gl_FragColor=vec4(clamp(rgb,0.,5.),1.);
}`,zs=class{constructor(t){this.o=t,this.people=[];let e=Vt(t.g,Pv,Iv,{side:se,transparent:!0,depthWrite:!1,vertexColors:!0,blending:Ri,forceSinglePass:!0});this.batches=[!0,!1].map(a=>{let o=new Qe(Cv(a),e,180);return o.instanceColor=new ze(new Float32Array(540),3),o.frustumCulled=!1,o.renderOrder=4,t.scene.add(o),o});let i=Kt(225146),n=[[.074,.736,1.62],[.16,.37,1.12],[1.18,.095,.589],[.147,.56,1.31],[.839,.13,.988]],r=(a,o,c,l,h)=>this.people.push({x:a,y:o,z:c,r:l,tint:n[h],phase:i(0,Pt),speed:i(.39,.79)});for(let a=0;a<126;a++){let o=i(-23,21),c=i(-43.6,-15.2),l=i(-208,-169.5);re(o+2)<5.5&&re(c+29)<4.2||r(o,c,l,i(.45,1.49),i.pick([0,0,1,1,2,2,3,3,4]))}for(let[a,o,c,l,h]of[[-5.7,-27.8,-174.1,1.05,2],[3.1,-26.4,-176,.87,0],[1.9,-31.7,-175.1,1.28,1],[-4.87,-31.8,-178.1,1.24,0],[-7.24,-27.2,-181.3,1.45,1],[1.97,-27.35,-181.62,1.35,2],[-6.6,-28.2,-185.8,1.72,0],[-4.79,-26.2,-186.95,1.18,1],[-.33,-31.81,-185.21,.92,3],[1.68,-33.4,-182,.74,2],[-.07,-29.02,-188.67,1.22,2],[-2.9,-25.35,-191.25,1.1,0],[-7.14,-29.9,-195.37,1.3,2],[-1.13,-26.19,-197.8,1.53,1],[-6,-23.71,-203,1.22,0],[3.38,-23.1,-207,.87,2]])r(a,o,c,l,h);this.dummy=new Ce}update(t){let e=this.o.cam.position,i=this.dummy;for(let n of this.batches)n.count=0;if(Ae(e.x)+Ae(e.z+189)<Ae(84))for(let n of this.people){let r=n.phase+t*n.speed,a=W(1.75*t+n.phase);i.position.set(n.x+.47*W(r*.63),n.y+1.05*W(r*.44)+.18*a,n.z+.63*nt(.38*r));let o=e.distanceTo(i.position);if(o>53||(o<22&&this.o.fauna.seen.push({id:"jelly",p:i.position.clone(),d:this.o.listener?i.position.distanceTo(this.o.listener):o,size:n.r*1.8}),!this.o.inView(i.position,n.r*3.45)))continue;i.rotation.set(.172*nt(.63*r),r*.195,.2*W(r*.43)),i.scale.setScalar(n.r),i.updateMatrix();let c=this.batches[o<13&&this.o.quality>0?0:1];c.setMatrixAt(c.count,i.matrix),c.instanceColor.setXYZ(c.count++,...n.tint)}for(let n of this.batches)n.visible=n.count>0,n.instanceMatrix.needsUpdate=!0,n.instanceColor.needsUpdate=!0}};var Lv=`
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
   alpha=(1.-smoothstep(9.,14.,d))*smoothstep(.1,1.2,d)*(.19+s*.62);
   alpha*=1.-uAir;
   sz*=1.+.22*sin(4.*t+s*43.);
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
 gl_PointSize=clamp(rad,.94,k<.5?6.:158.);
 gl_Position=projectionMatrix*v;
 if(alpha<.009)gl_Position=vec4(2.,2.,2.,1.);
 vEffect=vec4(k,alpha,d,s);
}`,Dv=`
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
}`;function gd(s){let t=[],e=[],i=Kt(93408),n=(o,c,l,h,f,u=0)=>{t.push(o,c,l),e.push(h,i(),f,u)};for(let o=0;o<2870;o++)n(i(-14,14),i(-14,14),i(-14,14),0,i(.004,.016));for(let[o,c,l]of[[-2,-26,-17],[3,-28,-40],[-4,-24,-57],[2.1,-31,-76],[-1.35,-35,-98],[3,-41,-128],[1.4,-42,-136],[-.8,-43,-155],[-7.4,-47,-186],[2,-43,-194],[-3,-25,-206],[9.3,-31,-215],[-85,-27,-44],[84,-32,-73],[97,-42,-168],[-103,-41,-165],[63,-23,31]])for(let h=0;h<47;h++)n(o+i.bell()*.69,c,l+i.bell()*.7,1,.009+.102*i()**3,i(.018,.046));for(let o=0;o<164;o++)n(i(-3,3),i(2.7,7.1),i(1.15,5.86),2,i(.004,.029));let r=new Pe;r.setAttribute("position",new Jt(t,3)),r.setAttribute("aKind",new Jt(e,4));let a=new vn(r,Vt(s.g,Lv,Dv,{transparent:!0,depthWrite:!1}));a.frustumCulled=!1,a.renderOrder=9,s.scene.add(a)}function Nv(){let s=ii(),t=Kt(17718),e=114,i=144,n=[];for(let r of[-1,0,1])for(let a=0;a<10;a++){let o=.07+.095*a+t(-.027,.027);n.push([r*.62+t(-.06,.06),o,t(.034,.061)])}for(let r=0;r<=e;r++){let a=r/e,o=1.168*Math.sqrt(1-a**13)*(.97+.025*nt(a*5));for(let c=0;c<=i;c++){let l=c/i*2-1,h=l*o,f=-.57-a*1.3,u=-.886+.017*nt(a*3.8)-.131*l*l-.29*Rt(.94,1,a);u+=.013*nt(l*11)*W(2.4*a)+.0016*nt(19*l+35*a+l*l*9);let p=0;for(let y of n){let m=(Ae((l-y[0])*o)+Ae((a-y[1])*1.19))/Ae(y[2]);p+=y[2]*Math.exp(-2.7*m)}u+=p*.59;let b=s.add(h,u,f,l,a,[p*15,0,0]);r&&c&&s.quad(b-i-2,b-i-1,b,b-1)}}return s.done()}var Fv=`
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
}`,Uv=fe+`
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
}`,Bo=class{constructor(t){this.o=t,this.m=new ve(Nv(),Vt({...t.g,tSkin:st(t.assets.rock),uChin:st(1)},Fv,Uv,{vertexColors:!0,side:en,depthWrite:!0})),this.m.renderOrder=11,this.m.frustumCulled=!1,this.enabled=!0,t.scene.add(this.m)}update(){let t=this.o;if(this.m.visible=this.enabled&&!t.lastAir,!this.m.visible)return;let e=t.cam.rotation.x;this.m.material.uniforms.uChin.value=1.087-.153*Rt(-.058,.775,e)+.23*Rt(-16,-23,t.cam.position.y)*(1-Rt(.16,.79,e))}};var ss={x:226,z:134,r:263},Ie=[{name:"\u73CA\u745A\u957F\u5ECA",en:"CORAL PASS",pos:[0,-12,0],to:[0,-11.9,0,7,-5],r:47,detail:"\u9633\u5149\u7A7F\u8FC7\u7901\u77F3\u7684\u7F1D\u9699\uFF0C\u6CBF\u6C99\u7EB9\u5411\u5317\u6E38\u53BB\u3002"},{name:"\u6F6E\u6C50\u77F3\u95E8",en:"TIDAL ARCH",pos:[-2,-13,-65],to:[-2,-13.8,-51,-3,5],r:32,detail:"\u7A7F\u8FC7\u77F3\u95E8\uFF0C\u7901\u58C1\u5916\u7684\u6D77\u6C34\u6E10\u6E10\u53D8\u84DD\u3002"},{name:"\u98DE\u7FFC\u6D77\u5CE1",en:"RAY STRAIT",pos:[3,-9,-106],to:[0,-15,-92,6,23],r:29,detail:"\u62AC\u5934\u770B\uFF0C\u6210\u7FA4\u7684\u767D\u70B9\u9E70\u9CD0\u6B63\u5728\u6ED1\u7FD4\u3002"},{name:"\u94F6\u9CDE\u98CE\u66B4",en:"SILVER SPIRAL",pos:[4,-23,-148],to:[2,-20,-129.6,7,-9],r:30,detail:"\u987A\u7740\u9C7C\u7FA4\u65CB\u8F6C\u7684\u65B9\u5411\uFF0C\u7A7F\u8FC7\u6F29\u6DA1\u7684\u4E2D\u5FC3\u3002"},{name:"\u661F\u706F\u6C34\u57DF",en:"MOONLIT DRIFT",pos:[-3,-30,-190],to:[0,-30.5,-173,-9,6],r:34,detail:"\u6C34\u6BCD\u968F\u6697\u6D41\u7F13\u6162\u8D77\u4F0F\uFF0C\u6DF1\u5904\u4EAE\u8D77\u4E00\u7247\u661F\u5149\u3002"},{name:"\u767D\u4E91\u4E4B\u6D77",en:"OPEN SKY",pos:[8,1.5,-216],to:[8,1.55,-216,0,6],r:40,detail:"\u6D6E\u51FA\u6C34\u9762\uFF0C\u542C\u6D6A\u82B1\u548C\u8FDC\u5904\u7684\u6D77\u9E1F\u3002"},{name:"\u7FE1\u7FE0\u85FB\u6797",en:"KELP FOREST",pos:[-82,-13,-36],to:[-89,-11.2,-23,18,1],r:41,detail:"\u660E\u6697\u4EA4\u9519\u7684\u5DE8\u85FB\u4E4B\u95F4\uFF0C\u7EFF\u6D77\u9F9F\u5E38\u5728\u6797\u7F18\u4F11\u61A9\u3002"},{name:"\u6C89\u6CA1\u56DE\u5ECA",en:"THE SUNKEN COURT",pos:[88,-23,-67],to:[87,-20,-45,1,-8],r:40,detail:"\u77F3\u67F1\u5411\u6DF1\u5904\u5EF6\u4F38\uFF0C\u73CA\u745A\u5DF2\u722C\u6EE1\u5EAD\u9662\u3002"},{name:"\u9CB8\u6B4C\u6DF1\u6E7E",en:"WHALESONG",pos:[-103,-23,-161],to:[-99,-22.6,-134,-15,16],r:52,detail:"\u5C4F\u606F\u9760\u8FD1\u9CB8\u7FA4\uFF0C\u8BA9\u4F4E\u6C89\u7684\u6B4C\u58F0\u73AF\u7ED5\u8EAB\u8FB9\u3002"},{name:"\u661F\u6591\u6D77\u53F0",en:"STARBANK",pos:[99,-21,-177],to:[99,-20,-158,-6,10],r:45,detail:"\u65AD\u5D16\u4E4B\u5916\uFF0C\u9CB8\u9CA8\u6E38\u8FC7\u77F3\u5CF0\u95F4\u7684\u84DD\u8272\u6C34\u9053\u3002"},{name:"\u6D45\u6C99\u6CFB\u6E56",en:"SUNLIT LAGOON",pos:[69,-6,32],to:[56,-6,43,36,7],r:39,detail:"\u8FD9\u91CC\u6C34\u6E05\u6C99\u767D\uFF0C\u5BBD\u543B\u6D77\u8C5A\u5E38\u7ED3\u4F34\u6E38\u8FC7\u3002"},{name:"\u6930\u98CE\u5C9B",en:"PALM CAY",pos:[144,1,9],to:[98,1.4,39,58,6],r:57,detail:"\u6CBF\u6930\u5F71\u4E0E\u6D6A\u82B1\u7ED5\u5C9B\u6E38\u4E00\u5708\uFF0C\u518D\u6F5C\u5165\u4E1C\u5CB8\u7901\u76D8\u3002"}],Vn=[0,12,20,29,38,53.7],Sn=s=>1.7*W(-s*.078)+.55*W(-s*.159),Go=s=>4.85+.74*W(s*.21)+.43*nt(s*.34)+.75*nt(s*.093),kl=(s,t,e)=>Math.exp(-(s*s+t*t)/(e*e));function ce(s,t){let e=ge(s,t+84),i=_n(s*.027,t*.027,0,3),n=-32-13*Rt(10,-138,t)+i*6+yi(s*.011,t*.011)*9;n+=7*yi(.078*s,.078*t)*Rt(70,180,e),n-=39*kl(s-4,t+165,63),n-=30*kl(s+108,t+161,56),n-=17*kl(s-103,t+174,46),n=gi(n,-16.8+i*1.8,Rt(61,22,ge(s+82,t+36))),n=gi(n,-10.2+i*1.2,Rt(61,21,ge(s-69,t-32))),n=gi(n,-25.5+i*.25,Rt(41,22,ge(s-88,t+67)));let r=Math.abs(s-Sn(t)),a=-18.5+.84*W(t*.122)+.68*nt(t*.23)+.37*i+.12*r;return a+=Rt(3,12,r)*(6.7+i*2),n=gi(n,a,Rt(31,12,r)*Rt(46,15,t)*Rt(-101,-78,t)),Te(-5.8,n+.2*yi(s*.52,t*.49)+.053*W(t*3.65+W(s*1.3)))}function an(s,t,e){return .24*W(.29*s-.51*t+1.95*e)+.135*W(-.75*s-.36*t+2.56*e)+.075*W(1.28*s-1.14*t+3.34*e)+.038*W(-2.17*s+.58*t+4.41*e)}function Vo(s){if(s.y>-.12)return ge(s.x-148,s.z-11)<65?11:5;let t=1.23,e=-1;return Ie.forEach((i,n)=>{if(n===5)return;let[r,a,o]=i.pos,c=ge(r-s.x,(a-s.y)*.64,o-s.z)/i.r;c<t&&(t=c,e=n)}),e}var Ov=[[0,0,-11.55,0,8,-7,0,65],[2.7,1.8,-12.65,-11,1,-12,-1.8,68],[5.9,1.05,-13.1,-24.6,-2,-4,.9,66],[8.6,.5,-12.86,-36.2,-8,4,1.4,66],[11.1,-.48,-13.7,-47.5,-7,-2,-1,68],[13.1,-1.62,-13.55,-56.5,-2,4,.7,67],[15.15,-1.94,-13.55,-65,8,1,-.5,67],[17.6,-.75,-13.42,-76.5,6,5,-1,66],[19.8,1.12,-13.1,-86.4,4,16,.8,66],[22.25,2.58,-12.8,-97.2,8,23,-1.6,64],[24.3,2.7,-12.55,-105.2,2,28,-2.5,67],[26.6,1.45,-13.48,-115,-2,12,.5,66],[28.5,-.77,-15.18,-123.15,5,-7,2.7,63],[30.8,-1.36,-17.66,-133.8,4,-18.6,4,59],[32.55,.4,-20.6,-141.1,15,-15.5,6,66],[34.7,2.66,-23.34,-148.1,4,-4,3,72],[36.7,3.22,-24.7,-156.4,-7,-10,-3.2,71],[38.7,1.1,-26.9,-165,-6,-9,-3,67],[41.2,-1.7,-29.42,-175.5,-10,2,1,65],[43.6,-3.98,-30.15,-184.9,3,8,2.4,64],[45.5,-3.3,-29.5,-192.7,14,21,.8,66],[47.5,-1.4,-27.45,-200,16,38,-2.3,66],[49.2,.5,-23.8,-205,14,47,-2.2,68],[51,2.6,-17.22,-209.8,13,54,-1.4,70],[52.6,4,-8.6,-213.8,10,58,1.3,72],[53.65,4.68,-.18,-216,9,51,4.5,74],[54.28,5.1,2.48,-217.6,8,23,-4,71],[55.5,5.38,1.43,-219.8,6,6,-3.2,63],[57.5,5.48,1.62,-222.8,3,7,0,61],[60,5.59,1.46,-226.3,1,6.5,.3,60]];function ks(s){let t=ld(Ov,s);return t[0]+=.09*W(s*.85),t[1]+=W(s*1.45)*.12+Rt(54,56,s)*.5*an(t[0],t[2],s),t[3]+=.4*W(s*.89),t[4]+=.5*W(s*1.2),t}function Bl(s){let t=.115*s;return[-105+26*W(t-.74),-19.4+W(t*1.83)*3,-160+26*nt(t-.74),(-t+.74)*180/oe,-1+7*W(s*.3),W(s*.45)*2,64]}var Lr=s=>[Sn(-43)+.13*W(s*.27),-12.9+.18*W(s*.53),-43.4+.48*W(s*.32),-3+1.55*W(s*.21),4+.8*W(s*.34),.34*nt(s*.45),65];var zv=new Oe,vd=K(0,1,0),kv=new Oe,Bv=new qt,Gv=K();function Hn(s,t=0){return new Oe().setFromUnitVectors(vd,s).multiply(kv.setFromAxisAngle(vd,t))}var Gl=class{constructor(t,e,i,n={}){this.field=t,this.geo=Array.isArray(e)?e:[e],this.material=i,this.color=n.color??!0,this.cast=n.cast??!0,this.rock=!!n.rock,this.far=n.far??55,this.lod=n.lod??[7,21],this.radius=n.radius??1.2,this.draws=this.geo.map(()=>({count:0,items:[],mesh:null,cap:0}))}mesh(t,e){let{scene:i}=this.field.o;if(t.count>t.cap){t.cap=Math.max(12,Math.ceil(t.count*1.6)),t.mesh&&(i.remove(t.mesh),t.mesh.dispose());let r=t.mesh=new Qe(this.geo[e],this.material,t.cap);this.color&&(r.instanceColor=new ze(new Float32Array(3*t.cap),3)),r.instanceMatrix.setUsage(Tr),this.cast&&r.layers.enable(1),r.frustumCulled=!1,i.add(r)}let n=t.mesh;if(n&&(n.count=t.count,n.visible=t.count>0,n.visible)){let r=n.instanceMatrix.array,a=n.instanceColor?.array;for(let o=0;o<t.count;o++){let c=t.items[o];r.set(c.m,o*16),a&&(a[3*o]=c.r,a[3*o+1]=c.g,a[3*o+2]=c.b)}n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(0,n.count*16),n.instanceMatrix.needsUpdate=!0,a&&(n.instanceColor.clearUpdateRanges(),n.instanceColor.addUpdateRange(0,n.count*3),n.instanceColor.needsUpdate=!0)}}add(t,e=zv,i=1,n=[1,1,1]){typeof i=="number"&&(i=Gv.setScalar(i));let r=new Float32Array(Bv.compose(t,e,i).elements),a=ne(i.x,i.y,i.z);this.field.insert({x:t.x,y:t.y,z:t.z,m:r,r:n[0],g:n[1],b:n[2],scale:a,batch:this,radius:a*this.radius})}},Ho=class{constructor(t){this.o=t,this.grid=new Map,this.batches=[],this.frustum=new ji,this.mat=new qt,this.sphere=new ui,this.prev=K(1e3,0,0),this.dir=K(),this.face=K()}batch(t,e,i){let n=new Gl(this,t,e,i);return this.batches.push(n),n}insert(t){let e=Math.floor(t.x/20),i=Math.floor(t.z/20),n=e+512*i;this.grid.has(n)||this.grid.set(n,{x:e*20+10,z:i*20+10,items:[],far:0});let r=this.grid.get(n);r.items.push(t),r.far=ne(r.far,t.batch.far+t.radius)}update(){let{cam:t,quality:e,frame:i}=this.o,n=t.position;t.getWorldDirection(this.face);let r=this.o.lastShadow.distanceToSquared(n)>=5.6,a=e===0&&this.o.scale<.8?-1:e;if(!r&&!this.hadCasters&&this.prev.distanceToSquared(n)<.022&&this.dir.dot(this.face)>.999&&this.lastQuality===a&&i%30!==1)return;this.hadCasters=r,this.prev.copy(n),this.dir.copy(this.face),this.lastQuality=a,this.frustum.setFromProjectionMatrix(this.mat.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let o=[.29,.44,.8,1.06][a+1],c=this.sphere,l=a<1,h=a<0;for(let f of this.batches)for(let u of f.draws)u.count=0;for(let f of this.grid.values())if(!(Ae(f.x-n.x)+Ae(f.z-n.z)>Ae(f.far+16)))for(let u of f.items){let p=u.batch,b=Ae(u.x-n.x)+Ae(u.z-n.z)+Ae(u.y-n.y),y=l?Math.min(p.far*(h?.61:.74),(h?2.9:4.2)+u.scale*(h?14.1:18.3))+u.radius:Math.min(p.far*(.69+.31*o),15+u.scale*35)+u.radius;if(b>y*y)continue;c.center.set(u.x,u.y,u.z),c.radius=u.radius+.62;let m=this.frustum.intersectsSphere(c);if(!m&&(!r||!p.cast||b>Ae((l?17:29)+u.radius)||l&&u.scale<.68))continue;let d=Math.max(0,Math.sqrt(b)-u.radius),g=o*Math.min(1.72,.3+u.scale*.77),_=m?d<p.lod[0]*g?0:d<p.lod[1]*g?1:2:2;l?(p.rock&&u.scale<.93&&d>Math.max(1.2,u.scale*9)?_=3:p.rock&&_===0&&(h||u.scale<1.21)&&(_=1),!p.rock&&d>u.scale*(h?4.3:6.7)+.62&&(_=3),h&&d>3.7&&(_=Math.max(_,2))):a===1&&p.rock&&u.scale<.5&&d>Math.max(3,u.scale*14)&&(_=3);let x=p.draws[Math.min(_,p.draws.length-1)];x.items[x.count++]=u}for(let f of this.batches)f.draws.forEach((u,p)=>f.mesh(u,p))}};var Vv=bi+`
uniform float uT;
varying vec3 vPos,vN,vTint;
varying vec2 vUv;
void main(){
  mat4 m=instanceMatrix;
  vec3 p=position;
  float h=max(0.,p.y);
  float t=m[3].x*.47+m[3].z*.58+uT*.71;
  float phi=h*1.38-t;
  vUv=uv;
  float weight=smoothstep(0.,4.,h);
  float leaf=.084*sin(phi*2.46+vUv.y*5.)*vUv.y;
  p.x+=weight*(.049*h*sin(phi*.35)+leaf+.086*sin(phi));
  p.z+=weight*(.035*h*cos(phi*.49)+.065*sin(t*1.65)+leaf*.5);
  vPos=(m*vec4(p,1.)).xyz;
  vN=normalInst(m,normal);
  vTint=color*instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,Hv=fe+`
varying vec3 vPos,vN,vTint;
varying vec2 vUv;
void main(){
 vec3 N=normalize(vN);
 if(!gl_FrontFacing)N=-N;
 float vertical=smoothstep(.0,1.,vUv.y);
 float center=abs(vUv.x-.5);
 float rib=1.-smoothstep(.01,.074,center);
 float stria=.095*sin(vUv.x*64.+3.*sin(vUv.y*12.));
 float spots=texture2D(uWave,vec2(vUv.x*.09,vUv.y*.26)).b;
 vec3 col=vTint*(.82+.41*spots+stria+.21*rib+.22*vertical);
 col*=mix(vec3(.76,.92,.81),vec3(1.46,1.12,.87),smoothstep(-15.,-4.,vPos.y));
 float transmit=pow(max(.0,dot(normalize(vPos-uEye),uSun)),4.);
 vec3 c=lit(lin(col),N,vPos,.91,.28,.33);
 c+=lin(col)*(.33+1.03*transmit)*(.71+caustic(vPos)*.23);
 gl_FragColor=vec4(fogged(c,vPos),1.);
}`;function Wv(s,t){let e=Kt(s),i=ii(),n=[53,33,21,14][t],r=[7,4,3,3][t],a=11.25,o=e(.15,.43),c=l=>K(.14*l+W(.95*l+s)*o,W(l)*.21+l,nt(.81*l+s)*o+.023*l);for(let l=0;l<=n;l++){let h=l/n*a,f=c(h);for(let u=0;u<r;u++){let p=Pt*u/r,b=.022*(1.75-h*.065);if(i.add(f.x+nt(p)*b,f.y-.24,f.z+W(p)*b,.48,l/n,[.28,.268,.156]),l){let y=l*r,m=y+u,d=y+(u+1)%r;i.quad(m-r,m,d,d-r)}}}for(let l=0;l<78;l++){let h=(.05+.939*l/78)*a,f=c(h),u=l*2.39996+s+e(-.26,.26),p=e(.078,.19),b=e(.71,1.64),y=e(.27,.89),m=e(.35,.95),d=e(.54,1.16);if(t===2&&l%3===1||t===3&&l%2)continue;let g=[17,9,4,3][t];for(let _=0;_<=g;_++){let x=_/g,M=u+x*m+.12*W(x*5+u),T=b*x*(.61+.31*W(oe*x*.8)),v=f.y+b*(y*x+.16*W(x*4.9)+.04*nt(x*9+u)),S=p*(.051+.96*ne(0,W(oe*x))**.61)*(.88+.192*nt(32*x+u)),I=x*5.03+u,R=f.x+nt(M)*T,E=f.z+W(M)*T,L=S*W(M)*(.7+.42*nt(I)),N=-S*nt(M)*(.7+.42*nt(I)),C=S*W(I),O=d*(.63+.37*x),B=[O*.346,O*.53,O*.18],z=i.add(R-L,v-C,E-N,0,x,B);i.add(R+L,v+C,E+N,1,x,B),_&&i.quad(z-2,z-1,z+1,z)}}return i.done()}function bd(s,t,e){let i=Vt(s.g,Vv,Hv,{side:se,vertexColors:!0}),n=Array.from({length:4},(o,c)=>t.batch([0,1,2,3].map(l=>Wv(1457+c*830,l)),i,{far:42,radius:12,lod:[6,15]})),r=Kt(75568),a=(o,c,l)=>{let h=ce(o,c),f=Te(-h-1,l),u=r(0,Pt),p=r.pick([[1.08,.92,.64],[.82,.96,.83],[1.41,1.09,.66],[.64,.83,.82],[1.14,1.05,.76]]);r.pick(n).add(K(o,h-.11,c),Hn(K(0,1,0),u),K(r(.69,1.04),f/11.25,r(.72,1.1)),p)};for(let o=0;o<123;o++){let c=r(4.2,28),l=o*2.397,h=-82+W(l)*c,f=-36+nt(l)*c;if(Math.abs(h-(-89+(-23-f)*.31))<4.31&&f>-43)continue;let u=r(6.7,16);for(let p=0;p<r.int(2,5);p++)a(h+r(-1.3,1.3),f+r(-1.3,1.3),u*r(.59,1.2));for(let p=0;p<21;p++){let b=h+r.bell()*1.75,y=f+r.bell()*1.75,m=K(b,ce(b,y),y);p%7?e.drop(r()<.4?"fern":"grass",m,Hn(K(0,1,0),r(0,Pt)),r(.42,1.48),[r(.17,.32),r(.46,.64),r(.18,.28)]):e.floor(b,y)}}for(let o=0;o<650;o++){let c=r(44,94),l=r(11,53);(ge(c-68,l-33)>18||o%3===1)&&e.drop("grass",K(c,ce(c,l),l),Hn(K(0,1,0),r(0,Pt)),r(.21,.91),[.13,.58,.47]),o%3===0&&e.floor(c,l)}}var Dr=new k;function Bi(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;Dr.copy(t),Dr[i]=0,Dr.normalize();let l=.5*a/(a+o),h=1-Dr.angleTo(s)/c;return Math.sign(Dr[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Wo=class s extends Nn{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new k,l=new k,h=new k(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,b=f.length/6,y=new k,m=.5/a;for(let d=0,g=0;d<f.length;d+=3,g+=2)switch(c.fromArray(f,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[d+0]=h.x*Math.sign(c.x)+l.x*r,f[d+1]=h.y*Math.sign(c.y)+l.y*r,f[d+2]=h.z*Math.sign(c.z)+l.z*r,u[d+0]=l.x,u[d+1]=l.y,u[d+2]=l.z,Math.floor(d/b)){case 0:y.set(1,0,0),p[g+0]=Bi(y,l,"z","y",r,i),p[g+1]=1-Bi(y,l,"y","z",r,e);break;case 1:y.set(-1,0,0),p[g+0]=1-Bi(y,l,"z","y",r,i),p[g+1]=1-Bi(y,l,"y","z",r,e);break;case 2:y.set(0,1,0),p[g+0]=1-Bi(y,l,"x","z",r,t),p[g+1]=Bi(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),p[g+0]=1-Bi(y,l,"x","z",r,t),p[g+1]=1-Bi(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),p[g+0]=1-Bi(y,l,"x","y",r,t),p[g+1]=1-Bi(y,l,"y","x",r,e);break;case 5:y.set(0,0,-1),p[g+0]=Bi(y,l,"x","y",r,t),p[g+1]=1-Bi(y,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var xd=bi+`
varying vec3 vPos,vLocal,vN,vTint;
void main(){
 mat4 m=instanceMatrix;
 vN=normalInst(m,normal);
 vPos=(m*vec4(position,1.)).xyz;
 vTint=instanceColor;vLocal=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,qv=fe+`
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
}`,Xv=fe+`
varying vec3 vPos,vLocal,vN,vTint;
void main(){
 vec3 V=normalize(uEye-vPos);
 float rim=1.-SAT(dot(normalize(vN),V));
 float shimmer=sin(uT*1.7+vPos.x*.71+vPos.y*.69);
 vec3 c=vTint*(.61+.3*shimmer+.4*rim);
 c+=vec3(.09,.22,.26)*caustic(vPos);
 gl_FragColor=vec4(fogged(c,vPos),1.);
}`;function yd(s,t=!1){let e=Kt(s),i=ii(),n=[[0,1.13],[.04,1.13],[.058,1.04],[.07,.975],[.089,1.047],[.096,.914],[.109,.88]];for(let o=0;o<16;o++)n.push([.12+o*.047,.835-.007*o]);n.push([.847,.774],[.857,.831],[.869,.874],[.873,.846],[.889,.837],[.904,.928],[.927,1.136],[.967,1.172],[.986,1.17],[1,1.13]);let r=n.length,a=80;for(let o=0;o<r;o++){let[c,l]=n[o];for(let h=0;h<a;h++){let f=Pt*h/a,u=o>=6&&o<24?.064*(.5+.5*nt(f*16)):0,p=yi(1.83*nt(f),s+c*9,W(f)*1.77)*.036+yi(6*nt(f),c*11,6*W(f))*.028,b=(l-u+p)*.937,y=t&&c>.72?(c-.72)*(.56*nt(f)+.28*yi(s+4*nt(f),3*W(f))+e(-.032,.032)):0,m=t?c*.78+y:c;if(i.add(b*nt(f),m,b*W(f),h/a,c),o){let d=o*a+h,g=o*a+(h+1)%a;i.quad(d-a,d,g,g-a)}}}for(let o=1;o<a-1;o++){let c=(r-1)*a;i.idx.push(0,o,o+1,c,c+o+1,c+o)}return i.done()}function _d(s,t,e,i){let{solids:n}=i,r=Kt(322846),a=Vt({...s.g,tStone:st(s.assets.rock),tGrain:st(s.assets["rock-n"])},xd,qv,{side:se}),o=Vt(s.g,xd,Xv),c=(E,L=a)=>t.batch(E,L,{far:78,radius:1.43,cast:L===a}),l=c(yd(1)),h=c(yd(336,!0)),f=c(new Wo(1,1,1,2,.065)),u=c(new Rs(1,1,1,64)),p=c(new pr(1,.008,6,128),o),b=c(new dr(1),o),y=c(new Rs(1,.68,1,5)),m=K(0,1,0),d=K(0,0,1),g=[.661,.593,.476],_=[1.21,.679,.21],x=[.09,.995,1.32],M=(E=0,L=0,N=0)=>new Oe().setFromEuler(new Ui(E,L,N,"YXZ")),T=(E,L,N,C,O,B,z=M(),et=!0,X=g)=>{f.add(K(E,L,N),z,K(C,O,B),X),et&&n.box(E,L,N,C*.5,O*.5,B*.5)},v=(E,L,N,C=!1,O=-25.46,B=1)=>{let z=O;if(T(E,z+.34,L,2.35*B,.88,2.35*B,M(0,r(-.067,.065),0)),z+=.73,(C?h:l).add(K(E,z,L),M(0,r(0,Pt),0),K(B,N,B),g),n.box(E,z+N*(C?.389:.5),L,.716*B,N*(C?.389:.5),.716*B),!C){T(E,z+N+.15,L,2.34*B,.49,2.34*B);let X=7;for(let Q=0;Q<X;Q++){let it=Q/X*Pt;e.plant(K(E+nt(it),z+N+.35,L+W(it)),m,r(.53,1.23))}}for(let X=0;X<30;X++){let Q=r(0,Pt),it=K(nt(Q),.34,W(Q)).normalize(),St=r(),Ut=K(E+.706*B*it.x,z+.81+St*St*N*(C?.54:.768),L+.706*B*it.z);r()<.18&&e.plant(Ut,it,r(.38,.76))}for(let X=0;X<9;X++)e.plant(K(E+r(-1.04,1.04),z-.04,L+r(-1.04,1.04)),m,r(.49,1.13))},S=88,I=-68,R=-19.36;for(let E of[-1,1]){for(let L=0;L<6;L++){let N=-51.45-L*5.72,C=S+E*5.87,O=E===1?L!==1&&L!==5:L!==3;if(v(C,N,O?10.77:r(3.1,7.9),!O),E===-1&&(L===0||L===1||L===4)||E===1&&(L===2||L===3)){T(C,-13.32,N-2.86,1.97,.85,6.62),T(C,-12.81,N-2.86,2.27,.26,6.78);for(let B=0;B<6;B++)e.plant(K(C+r(-.67,.74),-12.71,N-r(.22,5.77)),m,1)}}for(let L=0;L<7;L++){let N=-53-L*4.52,C=S+E*r(10,16);v(C,N,r(4,14),L%3!==0);for(let O=0;O<6;O++)i.boulder(C+r(-4,4),N+r(-3,3),r(.61,2.2),17)}}for(let E=0;E<5;E++){let L=6.68-E*.57,N=-25.31+E*.313;u.add(K(S,N,I),M(),K(L,.44,L),g),n.box(S,N,I,L*.77,.22,L*.77)}for(let E=0;E<30;E++){let L=E*Pt/30,N=4.08,C=1.02,O=S+N*W(L),B=R+N*nt(L),z=M(0,0,-L);T(O,B,I,.854,C,1.19,z,!1,[.51,.53,.457]),n.box(O,B,I,.43,.46,.63),T(S+4.57*W(L),R+4.57*nt(L),I,.957,.17,1.39,z,!1),T(S+3.62*W(L),R+3.62*nt(L),I,.714,.19,1.43,z,!1),b.add(K(O,B,I+.62),z,K(.084,E%5===0?.29:.15,.062),E%5===0?x:_),E%2===0&&e.plant(K(S+4.61*W(L),R+4.61*nt(L),I+.17),K(W(L),nt(L)+.5,.21).normalize(),r(.39,1.07))}for(let E of[-1,1])for(let L of[3.47,4.39])p.add(K(S,R,I+E*.69),M(),L,L>4?_:x);for(let E=0;E<19;E++){let L=E*Pt/19,N=S+5.22*W(L),C=I+5.22*nt(L);e.plant(K(N,-24.53,C),m,r(.44,1.5))}for(let E=0;E<104;E++){let L=r(67,109),N=r(-87,-48),C=ce(L,N);Math.abs(L-88)<4.6||(T(L,C+r(-.22,.14),N,r(.54,2.27),r(.36,1.07),r(.69,2.13),M(r(-.26,.26),r(0,oe),r(-.3,.3)),!1,[.544,.518,.434]),E%2===0&&e.plant(K(L,C+.267,N),m,.72))}for(let E=0;E<6;E++)for(let L=-2;L<=2;L++){let N=S+1.36*L,C=-51-E*1.93;T(N,-25.21+r(-.073,.078),C,1.32,.2,1.86,M(r(-.07,.07),r(-.05,.05),r(-.06,.06)),!1)}for(let E=0;E<5;E++)v(75+E*6,-87,r(7.42,15.3),E%2===1)}var _i={tang:{title:"\u84DD\u523A\u5C3E\u9C7C",raw:"parrot",area:0,style:1,size:.43,tip:"\u5B83\u628A\u4E00\u62B9\u84DD\u7559\u5728\u73CA\u745A\u4E4B\u95F4\u3002\u8BA4\u51C6\u5C3E\u67C4\u4E0A\u90A3\u679A\u9C9C\u9EC4\u7684\u4E09\u89D2\u3002"},butterfly:{title:"\u6761\u7EB9\u8776\u9C7C",raw:"yellow",area:0,style:2,size:.38,tip:"\u5B83\u5E38\u7ED3\u4F34\u5728\u7901\u77F3\u95F4\u7A7F\u884C\u3002\u9ED1\u8272\u659C\u7EB9\u628A\u9C7C\u8EAB\u5206\u6210\u4E00\u675F\u675F\u4EAE\u9EC4\u3002"},idol:{title:"\u9570\u9C7C",raw:"idol",area:1,style:0,size:.41,tip:"\u957F\u957F\u7684\u767D\u8272\u80CC\u9CCD\u50CF\u4E00\u622A\u98D8\u5E26\uFF0C\u8F6C\u5F2F\u65F6\u4F1A\u5728\u8EAB\u540E\u753B\u51FA\u5F27\u7EBF\u3002"},anthias:{title:"\u91D1\u8272\u82B1\u9BA8",raw:"parrot",area:1,style:3,size:.34,tip:"\u987A\u7740\u73CA\u745A\u4E0A\u65B9\u7684\u6D45\u6D41\u6E38\u53BB\uFF0C\u6A59\u8272\u7684\u5C0F\u9C7C\u4F1A\u6210\u7FA4\u63A0\u8FC7\u8EAB\u8FB9\u3002"},lion:{title:"\u84D1\u9C89",raw:"lion",area:7,style:0,size:.62,tip:"\u5728\u77F3\u67F1\u6295\u4E0B\u7684\u9634\u5F71\u91CC\u6162\u6162\u627E\u3002\u5C55\u5F00\u7684\u6761\u7EB9\u80F8\u9CCD\u50CF\u4E24\u628A\u7FBD\u6247\u3002"},silver:{title:"\u6C99\u4E01\u9C7C",raw:"silver",area:3,style:4,size:.48,tip:"\u9C7C\u7FA4\u8F6C\u8EAB\u65F6\uFF0C\u9CDE\u7247\u540C\u65F6\u53CD\u5C04\u65E5\u5149\uFF0C\u6574\u6761\u6C34\u9053\u4EFF\u4F5B\u95EA\u8FC7\u4E00\u9053\u94F6\u5149\u3002"},ray:{title:"\u767D\u70B9\u9E70\u9CD0",raw:"ray",area:2,style:5,size:4.5,tip:"\u6DF1\u8272\u80CC\u90E8\u5E03\u6EE1\u6D45\u767D\u6591\u70B9\u3002\u5411\u4E0A\u671B\uFF0C\u8FD8\u80FD\u770B\u89C1\u7FFC\u4E0B\u63A0\u8FC7\u7684\u4EAE\u5149\u3002"},manta:{title:"\u8760\u9CBC",raw:"manta",area:2,style:6,size:6.3,tip:"\u5934\u90E8\u4E24\u4FA7\u5377\u8D77\u7684\u5934\u9CCD\u662F\u5B83\u7684\u6807\u5FD7\u3002\u5BBD\u5927\u7684\u80F8\u9CCD\u8212\u5C55\u5982\u7FFC\u3002"},jelly:{title:"\u661F\u706F\u6C34\u6BCD",area:4,style:10,size:1.76,tip:"\u6DF1\u6C34\u4E2D\u7684\u5FAE\u5149\u968F\u4F1E\u4F53\u4E00\u6536\u4E00\u653E\u3002\u8FD9\u662F\u9CB8\u9014\u6D77\u57DF\u7279\u6709\u7684\u5E7B\u60F3\u751F\u7269\u3002"},turtle:{title:"\u7EFF\u6D77\u9F9F",raw:"turtle",area:6,style:7,size:1.84,tip:"\u5B83\u62E8\u52A8\u4E24\u53EA\u524D\u9CCD\uFF0C\u6CBF\u7740\u85FB\u53F6\u95F4\u900F\u4E0B\u6765\u7684\u5149\u6162\u6162\u4E0A\u6D6E\u3002"},dolphin:{title:"\u5BBD\u543B\u6D77\u8C5A",raw:"dolphin",area:10,style:8,size:2.9,tip:"\u5728\u6CFB\u6E56\u7684\u767D\u6C99\u4E0A\u65B9\uFF0C\u6D77\u8C5A\u7528\u77ED\u4FC3\u7684\u54E8\u97F3\u547C\u5524\u540C\u4F34\u3002"},shark:{title:"\u9CB8\u9CA8",raw:"shark",area:9,style:9,size:9.8,tip:"\u5E9E\u5927\u8EAB\u5F71\u4ECE\u65AD\u5D16\u5916\u6D6E\u73B0\u3002\u80CC\u4E0A\u7684\u767D\u8272\u6591\u70B9\u50CF\u4E00\u5E45\u72EC\u7279\u7684\u661F\u56FE\u3002"},whale:{title:"\u5EA7\u5934\u9CB8",raw:"whale",area:8,style:11,size:14.8,tip:"\u5BBD\u9614\u7684\u5C3E\u9CCD\u4E0A\u4E0B\u6446\u52A8\uFF0C\u957F\u957F\u7684\u80F8\u9CCD\u5212\u8FC7\u6DF1\u84DD\u3002\u9CB8\u6B4C\u5728\u6D77\u6E7E\u91CC\u4E45\u4E45\u56DE\u8361\u3002"}},jv=bi+`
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
}`,Yv=fe+`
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
   float f=cos((p.z+p.y*.57)*17.2+.89*p.y*p.y);
   vec3 body=mix(vec3(.94,1.,1.),vec3(1.04,1.0,.031),smoothstep(.16,.48,p.y)+.54*smoothstep(.29,.55,-p.z));
   float mask=(1.-smoothstep(.4,.465,f))*smoothstep(-.63,-.38,p.z)*(1.-smoothstep(.39,.58,p.z));
   mask*=smoothstep(-.62,-.35,p.y);
   c=mix(body,vec3(.018,.031,.053),mask);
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
     float dots=(1.-smoothstep(.089,.169,D))*smoothstep(.17,.92,hash(cell+37.));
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
   float dots=(1.-smoothstep(.062,.113,D))*smoothstep(.21,.6,hash(cell+3.));
   c+=dots*.57*smoothstep(-.09,0.,p.y);
   scatter=.11;gleam=.13;
 #elif STYLE==11
   float marks=texture2D(uWave,p.xz*2.39+p.y).r;
   c+=max(0.,marks-.69)*.4;
   scatter=.12;gleam=.19;
 #endif
 #if STYLE==1 || STYLE==3 || STYLE==2
   float scales=.92+.054*cos(p.y*116.+sin(65.*p.z))+.059*sin(87.*p.z+.4*sin(111.*p.y));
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
   light+=vec3(.34,.55,.83)*(.15+flash*1.35);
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
     light=albedo*vec3(.75,.87,.95)*(.45+.99*SAT(dot(N,sunD)));
     light+=vec3(.024,.038,.059)+vec3(.121,.238,.344)*pow(SAT(R.y),1.75);
     light+=vec3(1.9,2.,2.2)*pow(SAT(dot(R,sunD)),81.)+vec3(.25,.411,.51)*rim;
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
   light=albedo*(.71+.84*SAT(dot(N,uSun)));
   light+=vec3(.032,.084,.125)*(.92+fres)+vec3(.43,.62,.78)*pow(SAT(reflect(-V,N).y),3.);
   light+=vec3(1.1,.98,.88)*pow(SAT(dot(reflect(-V,N),normalize(vec3(.268,.501,-.823)))),63.);
 }
 #endif
 gl_FragColor=vec4(fogged(light,vPos),1.);
}`;function Hl(s,t){let e=s.assets[t.raw];return Vt({...s.g,tSkin:st(e.map),tDetail:st(e.normal)},jv,Yv,{defines:{STYLE:t.style,...e.normal?{DETAIL:1}:{}},side:se})}var Kv=K(0,1,0),Jv=new qt,$v=new qt,qo=K(),Vl=K(),Sd=K(),Zv=K();function Qv(s,t,e,i){return qo.copy(s).normalize(),Vl.crossVectors(Kv,qo).normalize(),Sd.crossVectors(qo,Vl),$v.makeBasis(Vl,Sd,qo).multiply(Jv.makeRotationZ(i)).scale(Zv.setScalar(e)).setPosition(t)}var Xo=class{constructor(t){this.o=t,this.groups={},this.loops=[],this.shoals=[],this.seen=[],this.highlights={},this.r=Kt(174898);for(let[e,i]of Object.entries(_i)){if(!i.raw)continue;let n=i.size>=1.3?34:e==="silver"?700:340,r=Hl(t,i);this.groups[e]=t.assets[i.raw].geo.map(a=>{let o=new Qe(a,r,n);return o.instanceMatrix.setUsage(Tr),o.instanceColor=new ze(new Float32Array(n*3),3),e==="dolphin"&&o.layers.enable(3),o.frustumCulled=!1,o.count=0,t.scene.add(o),o})}this.populate()}school(t,e,i,n,r,a,o,c,l=1,h=0,f=0,u=0){let p=this.r,b=h||p(0,Pt),y=Array.from({length:c},(m,d)=>({phi:b+p.bell()*.51,off:p.bell()*.63,dx:p.bell()*.24,dz:p.bell()*.46,t:p()*Pt,hue:p(),size:(f||_i[t].size)*p(.69,1.32)}));this.shoals.push({id:t,x:e,y:i,z:n,rx:r,rz:a,dy:o,speed:l,fish:y,tilt:u})}orbit(t,e,i,n,r,a,o,c,l,h,f=0,u=0){this.loops.push({id:t,x:e,y:i,z:n,rx:r,rz:a,dy:o,phase:c,speed:l,size:h||_i[t].size,tilt:f,bank:u,hue:this.r()})}populate(){let t=this.r;for(let i=0;i<39;i++){let n=-i*2.62+10,r=Sn(n),a=t(-15.41,-9.1),o=["butterfly","tang","anthias","idol","tang","butterfly","anthias","tang"][i%8];this.school(o,r,a,n,Te(2.65,Go(-n)*.51),t(1.33,3.8),.52,t.int(6,13),t(.25,.46)*t.pick([-1,1])),i%4===0&&this.school("silver",r,t(-10.5,-5.8),n,4.8,4.1,.65,t.int(14,28),.33,0,.61)}this.school("tang",1.2,-11.55,-6.2,2.6,1.7,.5,7,.32,.34,.57),this.school("butterfly",1.65,-12.91,-5.62,2.4,1.13,.65,6,-.41,-.46,.49),this.school("anthias",-1.19,-12.3,-49.9,2.12,1.3,.53,6,.39,.7,.425),this.school("tang",-.63,-12.28,-50.3,1.72,1.76,.51,8,.42,1.2,.46);for(let i=0;i<4;i++)this.school("silver",2,-8.4-i*2.04,-92-i*6,11,6,1.15,32,.21,1.3*i,.55);for(let i=0;i<6;i++)this.school(t.pick(["tang","anthias","butterfly"]),t(-5,5),t(-17.23,-12),-88-t(1,6),5,5,1,15,.28);let e=this.r;this.r=Kt(77171),this.school("silver",.72,-10.17,-17.1,3.64,4.22,.96,23,.315,-.15,.63),this.school("silver",.24,-9.71,-30.6,4.13,3.87,1.16,20,-.271,-1.34,.62),this.school("silver",1.71,-13.26,-111.4,9.1,3.62,1.17,14,.197,-1.67,.53),this.school("butterfly",1.3,-13.79,-16.3,2.13,1.4,.32,7,-.36,1.7,.52),this.r=e;for(let[i,n,r,a,o,c,l,h,f,u,p]of[["ray",-.14,-10.48,-105.35,11,6.5,.73,oe,.171,4.18,.59],["ray",7.4,-6.66,-117.3,8,6.4,.91,.32,-.179,4.68,-1.04],["ray",-13.55,-4.27,-113.29,10.9,5.4,1.44,2.43,.19,4.7,.28],["manta",-4,-6.79,-108,11,8.8,1.24,.26,-.162,5.46,-.28],["ray",-1,-8,-105,10,7,1.5,4.73,-.148,4.37,.7],["ray",6,-12,-118,13,6,1.9,2.45,.144,4.7,-1.23],["manta",6,-7.3,-126,11,8,1.23,.24,-.134,4.9,-1],["ray",-2.9,-6.2,-101,11,6.2,1.5,5.58,-.17,4.5,.29],["ray",-4.84,-8.3,-123,12,6.2,.92,3.86,-.154,4.29,-.5]])this.orbit(i,n,r,a,o,c,l,h-24*f,f,u,0,p);for(let i=0;i<5;i++)this.orbit("turtle",-82+t(-9,6),-10.2+t(-2.4,2.5),-35+i*1.8,6+t(3,8),9,t(.8,3),i*1.9,.105,t(1.36,2.2),0,.22),this.orbit("dolphin",69,-4.4+i*.23,32-i*1.46,14.1+i,5.72+i*.87,1.08+i*.37,2.24+i*.388,.263,t(2.5,3.21),-.48,.16),this.orbit("lion",88+t(-5.3,5.3),-22+t(-1,2),-55-i*5,t(2.1,4.2),3,.67,i*.8,.22,t(.57,.87));this.orbit("turtle",-85.45,-11.25,-31.7,3.55,2.87,.97,-.47,.175,2.11,-.24,.29),this.orbit("whale",-105,-17.3,-159,15,11,2.4,.19,.139,15.4,.15,.14),this.orbit("whale",-105,-12.6,-162,17,10,2.01,-.78,.139,8.4,.15,.14),this.orbit("whale",-104,-26.2,-173,24,15,4,2.02,.093,17,.64,.27),this.orbit("shark",99,-17.7,-178,16,10.1,2.3,-.04,.106,11.6,.26,.18),this.orbit("shark",94,-28,-183,14,16,3,2.8,-.128,9.32,.34,.19);for(let[i,n,r]of[[-82,-12,-36],[88,-21,-67],[69,-6,32],[104,-24,-174],[-105,-23,-159]])for(let a=0;a<13;a++){let o=a*2.399,c=t(4,19),l=n<-22?"silver":t.pick(["silver","tang","butterfly","idol","anthias"]);this.school(l,i+W(o)*c,n+t(-1,3),r+nt(o)*c,5.68,4.1,.9,t.int(7,19),t(.13,.36),0,l==="silver"?.62:0)}for(let i=0;i<330;i++){let n=t(-183,183),r=t(-294,124);if(re(n)<25&&r<15||ge(n-88,r+67)<28)continue;let a=ce(n,r);a<-32&&i%5===0&&this.orbit(t.pick(["manta","ray","dolphin"]),n,t(-22,-10),r,11,12,3,t(0,Pt),.14),this.school(a<-29?"silver":t.pick(["silver","butterfly","idol","tang"]),n,zt(a+t(5,11),-38,-6),r,6,5,1.2,t.int(6,15),.26)}for(let i=0;i<36;i++){let n=i/36*Pt,r=147+nt(n)*39,a=11+W(n)*53;this.school(t.pick(["tang","butterfly","silver","idol","anthias"]),r,t(-7,-3),a,4.2,3,1.15,t.int(6,17),t(.18,.5))}this.orbit("turtle",106,-3.46,21,6.3,14.6,.96,.73,.138,1.8,.19,.14),this.orbit("turtle",183,-4.77,24,6.3,10,.79,.22,.155,1.65,.34,.2)}show(t,e,i,n,r,a,o,c){let l=this.o,h=l.cam.position,f=e.distanceTo(h);if(f>Te(79,31+n*8.5))return;let u=l.listener?e.distanceTo(l.listener):f;if(u<ne(24,n*3.4)&&this.seen.push({id:t,p:e.clone(),d:u,size:n}),!l.inView(e,n*.99+.15))return;let p=f/n/(l.quality===0?l.scale<.8?.36:.52:l.quality===1?.8:1),b=p<(n>1.4?7:11)?0:p<24?1:2,y=this.groups[t][b],m=y.count;if(m>=y.instanceMatrix.count)return;y.setMatrixAt(m,Qv(i,e,n*.523,r));let d=l.g.uPulse.value,g=(1-Rt(5,23,re(f-d.w)))*(1-Rt(24,36,d.w));y.instanceColor.setXYZ(m,a,o,ne(g*.35,this.highlights[t]||0)),y.count++}update(t){let e=this.o.cam.position,i=K(),n=K(),r=K();this.seen.length=0;for(let a of Object.values(this.groups))for(let o of a)o.count=0;for(let a of this.loops){if(Ae(a.x-e.x)+Ae(a.z-e.z)>Ae(82+a.rx+a.rz))continue;let o=t*a.speed+a.phase,c=nt(o),l=W(o),h=nt(a.tilt),f=W(a.tilt);i.set(a.x+h*a.rx*l-f*a.rz*c,a.y+a.dy*W(1.97*o+a.hue*2),a.z+h*a.rz*c+f*a.rx*l),n.set(h*a.rx*c+f*a.rz*l,1.97*a.dy*nt(1.97*o+a.hue*2),-h*a.rz*l+f*a.rx*c).multiplyScalar(Math.sign(a.speed)),a.id==="dolphin"&&(i.y=Te(-.77,i.y));let u=a.bank*(.91+.38*nt(o*2))+.09*W(t+a.phase);this.show(a.id,i,n,a.size,u,a.hue*Pt,a.hue,t)}for(let a of this.shoals)if(!(Ae(a.x-e.x)+Ae(a.z-e.z)+Ae(a.y-e.y)>Ae(43+a.rx)))for(let o of a.fish){let c=t*a.speed+o.phi,l=nt(c),h=W(c),f=t*.86+o.t;i.set(a.x+(a.rx+o.dx)*h+o.dx,a.y+a.dy*W(c*2+o.t)+o.off+.19*W(f),a.z+a.rz*l+o.dz),n.set(a.rx*l*a.speed,2*a.dy*nt(c*2+o.t)*a.speed+.155*nt(f),-a.rz*h*a.speed),r.subVectors(i,e);let u=r.length();if(u<2.68){u<.003&&r.set(0,1,0);let p=1-Rt(.03,2.68,u);r.normalize(),i.addScaledVector(r,.91*p),n.addScaledVector(r,p*2.2)}this.show(a.id,i,n,o.size,W(f*.75)*.12-a.speed*.16,o.t,o.hue,t)}this.visitors?.update(t);for(let a of Object.values(this.groups))for(let o of a)o.visible=o.count>0,o.visible&&(o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0)}};var tb=bi+`
uniform float uT;
varying vec3 vPos,vNormal,vColor,vLocal;
varying vec2 vUv;
void main(){
 mat4 m=modelMatrix*instanceMatrix;
 vec3 p=position;
 #ifdef CURRENT
 float phase=uT*1.53+m[3].x*1.03+m[3].z;
 p.x+=p.y*p.y*sin(phase+p.z*2.7+p.y*1.3)*.072;
 p.z+=p.y*p.y*cos(phase*.61+p.x*3.)*.095;
 #endif
 vPos=(m*vec4(p,1.)).xyz;
 vNormal=normalInst(m,normal);
 vColor=instanceColor;
 #ifdef USE_COLOR
 vColor*=color;
 #endif
 vUv=uv;
 vLocal=position;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,eb=fe+`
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
 float lines=sin(96.*vUv.x+3.*detail.b+sin(23.*vUv.y));
 c=mix(c*(.97+.092*lines),vec3(1.02,.91,.72),rim*.84);
 s=.16;
 #endif
 #endif
 vec3 radiance=lit(lin(c),N,vPos,ao,.135,s);
 float edge=pow(1.-SAT(dot(N,normalize(uEye-vPos))),2.6);
 radiance+=lin(c)*(.052+.17*edge)*(.55+.45*ao);
 radiance*=.78+.14*ao;
 gl_FragColor=vec4(fogged(radiance,vPos),1.);
}`;function rs(s,t,e,i,n,r,a,o,c=.97){let l=e.clone().sub(t),h=l.length();l.normalize();let f=K(0,0,1);re(l.z)>.93&&f.set(1,0,0),f.cross(l).normalize();let u=l.clone().cross(f),p=s.pos.length/3,b=o?3:2;for(let y=0;y<b;y++){let m=y===0?i:y===1?n:n*.57,d=y===0?0:y===1?1:1+n*.79/h,g=t.clone().lerp(e,d),_=a+(y===2?.39:y===1?.09:0),x=[_,_*(y===2?1.1:1),_];for(let M=0;M<r;M++){let T=M*Pt/r,v=f.clone().multiplyScalar(nt(T)).addScaledVector(u,W(T)*c),S=g.clone().addScaledVector(v,m);if(s.add(S.x,S.y,S.z,M/r,d,x),y===2&&v.addScaledVector(l,1.7),v.normalize(),s.nor.push(v.x,v.y,v.z),y){let I=p+r*y,R=I+M,E=I+(M+1)%r;s.quad(R-r,E-r,E,R)}}}if(o){let y=p+r*2;for(let m=1;m<r-1;m++)s.idx.push(y,y+m,y+m+1)}}function Wl(s,t,e){let i=Kt(s),n=ii(),r=t===1,a=t===2,o=e===0,c=e===1,l=K(0,-.15,0),h=K(0,.12,0);rs(n,l,h,.092,.061,o?6:c?4:3,.61,!1);function u(b,y,m,d){let g=d===0?m*.84:m*.72,_=b.clone().add(y),x=d===0;if(d>=e||d===0&&e===1&&r||d===1&&e===2&&!r){let T=o&&d>0?6:c&&d>0?4:3;if(rs(n,b,_,m,g,T,.57+_.y*.47,x&&o,r?.69:1),r&&d===0&&o)for(let v=-1;v<=1;v++){let S=Math.sin(57*_.x+24*_.y+v*7),I=y.clone().applyAxisAngle(K(0,0,1),v*.61+S*.24).multiplyScalar(.51+S*.19),R=_.clone().add(I);rs(n,_,R,g*.93,g*.48,3,.95+S*.094,!1);let E=I.clone().applyAxisAngle(K(0,0,1),.62*S-.45*v).multiplyScalar(.59);rs(n,R,R.clone().add(E),g*.56,g*.32,3,1.02,!1)}if(!r&&d>0&&o)for(let v=0;v<4;v++){let S=v*2.4+_.x*32,I=b.clone().lerp(_,.25+v*.2),R=I.clone().add(K(.82*nt(S),.95,.82*W(S)).multiplyScalar(m*1.72));rs(n,I,R,m*.45,m*.34,4,1.03,!0)}}if(x)return;let M=r?2:d>1?3:2;for(let T=0;T<M;T++){let v=T/M*Pt+.8*d+i(-.67,.67),S=y.clone().normalize();if(r){let I=(T===0?-1:1)*i(.28,.66),R=S.x*nt(I)-S.y*W(I),E=S.y*nt(I)+S.x*W(I);S.set(R,ne(E,0)+.18,i(-.18,.18))}else S.add(K(nt(v)*i(.71,1.34),i(.06,.68),W(v)*i(.71,1.34))),S.y=ne(.29,S.y);S.normalize().multiplyScalar(y.length()*i(.67,.9)),u(_.clone().addScaledVector(y,-i(.02,.29)),S,g,d-1)}}let p=e===3?r?8:7:r?9:a?10:7;for(let b=0;b<p;b++){let y=b*2.4,m=(b/(p-1)-.5)*2.76,d=.28+.73*b/p,g=r?K(W(m),nt(m)+.19,i(-.31,.31)):K(nt(y)*d,i(.3,1.24),W(y)*d);if(g.normalize().multiplyScalar(r?i(.225,.32):i(.215,.378)),e===3){let _=h.clone().addScaledVector(g,r?2.61:2.02);rs(n,h,_,.055,r?.018:.031,3,.86,!1);let x=h.clone().lerp(_,.45);_.x+=i(-.26,.23),_.y-=i(.01,.19),rs(n,x,_,.038,.019,3,.91,!1)}else u(h.clone().addScaledVector(K(0,1,0),i(-.046,.018)),g,r?.026:a?.037:.053,r?4:2)}return n.done()}function ib(s,t){let e=Kt(s),i=ii(),n=[61,28,12,9][t],r=[10,5,3,2][t],a=e.int(3,5);for(let o=0;o<a;o++){let c=e(.43,.8)*(1-o/a*.34),l=e(-.26,.26),h=e(-.27,.25),f=o*.111,u=i.pos.length/3;for(let p=0;p<=r;p++){let b=p/r;for(let y=0;y<n;y++){let m=Pt*y/n,d=c*b*(1+.15*W(3*m+s)+.072*W(7*m+o)+.044*nt(17*m-2*o)),g=f+(b-.6)*.107+b*(.046*W(m*2+f*15)+.019*W(m*9))+.14*b**4,_=.64+.39*b+W(m*19)*.075;if(i.add(l*b+nt(m)*d,g,h*b+W(m)*d,b,m/Pt,[_,_,_]),p){let x=u+n*p,M=x+y,T=x+(y+1)%n;i.quad(M-n,T-n,T,M)}}}}return i.done()}function Md(s,t,e=!1){let i=Kt(s),n=ii(),r=[36,20,11,6][t],a=[9,5,3,2][t];for(let o=0;o<r;o++){let c=i(-.31,.31),l=i(-.31,.31),h=i(.39,1.18),f=i(0,Pt),u=i(-.5,.47),p=e?i(.035,.078):i(.012,.032);for(let b=0;b<=a;b++){let y=b/a,m=p*(.36+.76*W(oe*(.04+y*.92)))*(1-.81*y**6),d=c+y*c*.95+W(y*3+.83)*u*y,g=l+y*l*.94+.13*y*W(f+y*3.4),_=.38+.81*y,x=n.add(d-m*nt(f+y),y*h-.09,g-m*W(f+y),0,y,[_*.93,_,_*.89]);n.add(d+m*nt(f+y),y*h-.09,g+m*W(f+y),1,y,[_,_*1.03,_]),b&&n.quad(x-2,x-1,x+1,x)}}return n.done()}var ql={horn:[[1.02,.73,.065],[1.02,.82,.265],[.94,.54,.17],[.95,.605,.53],[.985,.28,.238],[.86,.495,.835],[.71,.51,.93],[.435,.71,.98],[.94,.81,.77]],fan:[[.905,.158,.086],[1.02,.255,.149],[.966,.316,.232],[.92,.26,.34],[.985,.461,.38],[.654,.256,.722]],soft:[[.584,.22,.96],[.776,.443,.893],[.99,.607,.728],[.713,.358,.94],[.984,.493,.347],[.476,.391,.885],[.932,.818,.981]],plate:[[.477,.546,.345],[.458,.612,.514],[.632,.474,.296],[.594,.4,.53],[.733,.605,.389],[.515,.714,.733]],grass:[[.16,.49,.26],[.25,.437,.187],[.5,.49,.202],[.12,.47,.33],[.49,.572,.263]]},Xl=K(0,1,0),jo=class{constructor(t,e){let{g:i,assets:n}=t;this.r=Kt(96678);function r(f,u){return Vt({...i,tAlbedo:st(u?.map||n.rock),tRelief:st(u?.normal||n["rock-n"])},tb,eb,{side:se,vertexColors:!u,defines:f})}let a=r({POLYP:1}),o=r({PLATE:1}),c=r({CURRENT:1,POLYP:1}),l=r({CURRENT:1});this.batches={};let h=(f,u,p,b,y)=>{this.batches[f]=Array.from({length:u},(m,d)=>e.batch([0,1,2,3].map(g=>b(930+d*2741,g)),p,y))};h("horn",3,a,(f,u)=>Wl(f,0,u),{lod:[5.4,12],far:34}),h("soft",2,c,(f,u)=>Wl(f,2,u),{lod:[5.4,12],far:32}),h("fan",3,c,(f,u)=>Wl(f,1,u),{lod:[7.2,15],far:39}),h("plate",2,o,ib,{lod:[6,13],far:34}),h("grass",2,l,(f,u)=>Md(f,u),{lod:[4,12],far:25,cast:!1}),h("fern",2,l,(f,u)=>Md(f,u,!0),{lod:[5,13],far:29,cast:!1});for(let f of["sponge","brain","star","sprig","clam"]){let u=n[f];this.batches[f]=[e.batch(u.geo,r(u.normal?{NATURAL:1,DETAIL:1}:{NATURAL:1},u),{lod:[6,12],far:32})]}}drop(t,e,i,n,r){this.r.pick(this.batches[t]).add(e,i,n,r)}plant(t,e,i=1,n=0){let r=this.r,a=r.pick(["horn","horn","horn","fan","fan","soft","soft","soft","plate","sprig","sprig","sponge","brain","fern","grass","grass"]);n===1&&r()<.46&&(a="fern"),n===2&&r()<.51&&(a=r.pick(["horn","grass","grass","plate"])),e.y<.25&&r()<.29&&(a="plate");let o=r(0,Pt),c=zt(i*r(.3,1.06),.21,1.44),l=ql[a]?r.pick(ql[a]):[1,1,1],h=e.clone().lerp(Xl,.37).normalize(),f=1;switch(a){case"fan":c*=1.5,h=e.clone().lerp(Xl,.48).normalize();break;case"plate":c*=1.39,h=e.clone().lerp(Xl,.79).normalize();break;case"horn":c*=1.19;break;case"brain":c*=.618,l=r.pick([[.9,1.08,.88],[1.19,.82,.72],[.96,.98,.71],[1.14,.65,.46]]),f=.71;break;case"sprig":c*=.97,l=r.pick([[1.89,1.05,.76],[.96,.63,1.85],[1.48,.54,.91],[1.79,1.53,.56],[1.05,.75,1.91],[1.44,1.18,1.11]]);break;case"fern":case"grass":c*=a==="fern"?.91:.62,l=r.pick(ql.grass);break;case"sponge":c*=.49,l=r.pick([[1.4,.451,.28],[1.29,.82,.48],[1,.77,1],[.63,.73,.93]]),t=t.clone().addScaledVector(e,.38*c);break}let u=t.clone().addScaledVector(e,a==="brain"?-.06*c:-.035),p=Hn(h,o);if(this.drop(a,u,p,K(c,r(.83,1.15)*c*f,c*r(.76,1.05)),l),!["fan","plate","grass","sprig"].includes(a)&&r()<.29){let b=K(r(-.47,.47),0,r(-.47,.47)).applyQuaternion(p);this.drop(a,u.clone().addScaledVector(b,c),Hn(h,o+1.9),c*r(.35,.68),l)}}floor(t,e){let i=this.r,n=i()<.67,r=K(ce(t-.1,e)-ce(t+.1,e),.2,ce(t,e-.1)-ce(t,e+.1)).normalize(),a=K(t,ce(t,e),e),o=Hn(r,i(0,Pt));n?(o.multiply(new Oe().setFromAxisAngle(K(1,0,0),-oe/2)),this.drop("star",a.addScaledVector(r,.048),o,i(.128,.28),[1.22,.9,.77])):this.drop("clam",a.addScaledVector(r,.086),o,i(.175,.36),[.96,.9,.85])}};function Yo(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,a=0,o=Object.keys(s.attributes),c=[],l=new Map,h=[],f=["getX","getY","getZ","getW"],u=t*.5,p=Math.log10(1/t),b=Math.pow(10,p),y=u*b;for(let d=0;d<r;d++){let g=i?i.getX(d):d,_="";for(let x=0,M=o.length;x<M;x++){let T=o[x],v=s.getAttribute(T),S=v.itemSize;for(let I=0;I<S;I++)_+=`${Math.trunc(v[f[I]](g)*b+y)},`}_ in e?h.push(e[_]):(c.push(g),e[_]=a,h.push(a),a++)}let m=s.clone();for(let d in s.attributes)m.setAttribute(d,wd(s.attributes[d],c,l));for(let d in s.morphAttributes)m.morphAttributes[d]=s.morphAttributes[d].map(g=>wd(g,c,l));return m.setIndex(h),m}function wd(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,a=i?e.get(n):void 0;if(a===void 0){let c=new n.array.constructor(t.length*r);for(let l=0;l<t.length;l++)for(let h=0;h<r;h++)c[l*r+h]=n.array[t[l]*r+h];a=i?new n.constructor(c,r,n.meshPerAttribute):new s.constructor(c,s.itemSize,s.normalized,s.meshPerAttribute),a.setUsage(n.usage),i&&e.set(n,a)}let o=i?new s.constructor(a,s.itemSize,s.offset,s.normalized):a;return o.name=s.name,i||(o.gpuType=s.gpuType),o}var jl={x:148,z:11,extent:57};function Je(s,t){s-=148,t-=11;let e=s*.919-t*.394,i=s*.394+t*.919;return ge((e+.0071*i*i+2.1*W(i*.174))/21,i/34)+.037*W(.341*s+.225*t)+.024*W(.53*s-.12*t)}function Gi(s,t){let e=Je(s,t);if(e>1.98)return-39;let i=_n(s*.104,t*.104,0,4),n=_n(s*.06+.52,t*.058,.12,3),r=.135+(1-e)*4.7+i*.32;return r+=Rt(.88,.64,e)*(.42+1.86*n),r+=Rt(.846,.31,e)*(4.3+i*2.14),r+=Rt(1,.1,Math.hypot(s-159,t-4)/17)*(9.42+5*n),r-=Rt(1.01,1.74,e)**1.41*(22.7+i*6.19+n*4.2),r-=Rt(1.55,1.98,e)*14,r}function Td(s,t,e){if(Math.abs(s.x-148)>51||Math.abs(s.z-11)>68)return!1;let i=Gi(s.x,s.z)+t+.25;if(s.y>-.76&&i>-.09){let n=Je(s.x+.09,s.z)-Je(s.x-.09,s.z),r=Je(s.x,s.z+.09)-Je(s.x,s.z-.09),a=1/ne(1e-5,ge(n,r));n*=a,r*=a;let o=zt((i+.09)*.55,.082,1.1);if(s.x+=n*o,s.z+=r*o,e){let c=Te(0,n*e.x+r*e.z);e.x-=n*c,e.z-=r*c}return!0}if(s.y<i&&s.y<=-.76){if(i>-.76){let n=Je(s.x+.04,s.z)-Je(s.x-.04,s.z),r=Je(s.x,s.z+.04)-Je(s.x,s.z-.04),a=.34/ne(1e-4,ge(n,r));s.x+=n*a,s.z+=r*a}else s.y=i;return e&&(e.y=ne(0,e.y)),!0}return!1}var Ad=`
uniform sampler2D uReflection;
uniform mat4 uRefMatrix;
uniform float uCoast;
float shoreRadius(vec2 q){
 float x=q.x-148.,z=q.y-11.;
 float a=x*.919-z*.394,b=x*.394+z*.919;
 return length(vec2((a+.0071*b*b+2.1*sin(b*.174))/21.,b/34.))+.037*sin(.341*x+.225*z)+.024*sin(.53*x-.12*z);
}
`;var nb=bi+`
varying vec3 vPos,vNormal,vShade;
void main(){
  mat4 mat=modelMatrix*instanceMatrix;
  vPos=(mat*vec4(position,1.)).xyz;
  vNormal=normalInst(mat,normal);
  vShade=instanceColor;
  gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,sb=fe+`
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
 N=normalize(N+2.5*bump);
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
}`,rb=`
varying vec3 vPos,vNormal;
void main(){
 vPos=(modelMatrix*vec4(position,1.)).xyz;
 vNormal=normal;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,ab=fe+`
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
}`;function ob(s){let{g:t,assets:e}=s,i=Vt({...t,uSand:st(e.sand),uSandN:st(e["sand-n"]),uRock:st(e.rock)},rb,ab),n=new Map,r=32;function a(c,l){let h=s.quality!==0&&re(c)<2&&l>=-4&&l<=0?80:32,f=new Ke(r,r,h,h).rotateX(-oe/2).translate((c+.5)*r,0,(l+.5)*r),u=f.attributes.position;for(let b=0;b<u.count;b++){let y=u.getX(b),m=u.getZ(b),d=ce(y,m);h>32&&(Number.isInteger(y/r)||Number.isInteger(m/r))&&(Number.isInteger(y/r)?d=gi(ce(y,Math.floor(m)),ce(y,Math.ceil(m)),m-Math.floor(m)):d=gi(ce(Math.floor(y),m),ce(Math.ceil(y),m),y-Math.floor(y))),u.setY(b,d)}f.computeVertexNormals();let p=new ve(f,i);return p.layers.enable(1),s.scene.add(p),p}let o=null;return{update(){let c=s.cam.position,l=Math.floor(c.x/r),h=Math.floor(c.z/r),f=l+512*h+1e5*+(s.quality===0);if(f===o)return;o=f;for(let[p,b]of n)b.visible=!1;let u=s.quality===0?2:3;for(let p=l-u;p<=l+u;p++)for(let b=h-u;b<=h+u;b++){let y=p+512*b+1e5*+(s.quality===0);n.has(y)||n.set(y,a(p,b)),n.get(y).visible=!0}}}}function Ko(s,t,e,i){let n=re(s),r=re(t),a=re(e),o=.29*yi(s*1.76+i*7,t*1.61,e*1.87),c=_n(s*3.4,t*4.4+i*9,e*3.89,4,.53)*.143,l=.909/Math.pow(n**3.34+r**3.34+a**3.34,.299);return zt(l+o+c,.7,1.38)}function cb(s,t){let e=new Fn(1,t);e.deleteAttribute("uv"),e.deleteAttribute("normal");let i=Yo(e),n=i.attributes.position;for(let r=0;r<n.count;r++){let a=n.getX(r),o=n.getY(r),c=n.getZ(r),l=Ko(a,o,c,s);n.setXYZ(r,a*l,o*l,c*l)}return i.computeVertexNormals(),i}var Yl=class{constructor(){this.rocks=[],this.blocks=[],this.grid=new Map}add(t){this.rocks.push(t);let{p:e,sz:i}=t,n=ne(i.x,i.y,i.z)*1.42+1;for(let r=Math.floor((e.x-n)/10);r<=Math.floor((e.x+n)/10);r++)for(let a=Math.floor((e.z-n)/10);a<=Math.floor((e.z+n)/10);a++){let o=r+512*a;this.grid.has(o)||this.grid.set(o,[]),this.grid.get(o).push(t)}}box(t,e,i,n,r,a){this.blocks.push(new Oi(K(t-n,e-r,i-a),K(t+n,e+r,i+a)))}resolve(t,e=.56,i=null){let n=K(),r=K(),a=K(),o=this.grid.get(Math.floor(t.x/10)+512*Math.floor(t.z/10))||[],c=l=>{i&&i.dot(l)<0&&i.addScaledVector(l,-i.dot(l))};for(let l=0;l<3;l++){let h=Td(t,e,i),f=ce(t.x,t.z)+e+.21;t.y<f&&(t.y=f,h=!0,i&&(i.y=ne(0,i.y)));for(let u of o){n.subVectors(t,u.p).applyQuaternion(u.inv).divide(u.sz);let p=n.length();if(p>1.42+e/u.min)continue;r.copy(n).normalize();let b=Ko(r.x,r.y,r.z,u.seed),y=a.copy(r).divide(u.sz).length(),m=(p-b)/ne(1e-4,y);m>=e||(a.normalize().applyQuaternion(u.rot),t.addScaledVector(a,e-m+.025),c(a),h=!0)}for(let u of this.blocks){u.clampPoint(t,n),a.subVectors(t,n);let p=a.length();p>=e||(p>1e-4?a.normalize():(u.getCenter(n),a.subVectors(t,n).normalize()),t.addScaledVector(a,e-p+.02),c(a),h=!0)}if(!h)break}return t}};function Ed(s,t,e){let{g:i,assets:n}=s,r=Kt(29011),a=[],o=Vt({...i,uRock:st(n.rock),uRockN:st(n["rock-n"])},nb,sb),c=new Yl,l=Array.from({length:7},(m,d)=>{let g=d+.259;return a.push([16,7,3,1].map(_=>cb(g,_))),t.batch(a[d],o,{radius:1.42,lod:[8,19],far:91,rock:!0})}),h=(m,d,g,_,x,M,T={})=>{let v=r.int(0,6),S=K(m,d,g),I=K(_,x,M),R=new Oe().setFromEuler(new Ui(r(-.16,.16),r(-.29,.29),r(-.16,.16),"YXZ")),E=r(.69,1.13);if(l[v].add(S,R,I,[E*r(.76,1.17),E*r(.91,1.08),E*r(.91,1.1)]),ne(_,x,M)>.54&&T.collide!==!1&&c.add({p:S,rot:R,inv:R.clone().invert(),sz:I,min:Te(_,x,M),seed:v+.259}),!T.grow||d<-48)return;let L=a[v][0].attributes.position,N=a[v][0].attributes.normal;for(let C=0;C<T.grow;C++){let O=r.int(0,L.count-1),B=K().fromBufferAttribute(N,O).divide(I).normalize().applyQuaternion(R),z=K().fromBufferAttribute(L,O).multiply(I).applyQuaternion(R),et=z.clone().add(S);B.y<-.37||et.y>-.8||et.y<ce(et.x,et.z)-.15||et.y<-48||T.side&&z.x*T.side>0&&z.y<x*.46||!T.side&&B.y<-.04||e.plant(et,B,T.factor??1,T.theme||0)}},f=(m,d,g,_=12,x=0)=>{let M=ce(m,d);h(m,M+g*.12,d,g,r(.5,1.18)*g,g*r(.71,1.27),{grow:_,theme:x})};for(let m of[-1,1])for(let d=-19;d<87;d+=r(3.15,5.3)){if(m>0&&d>26&&d<31||m<0&&d>14&&d<20||m>0&&d>70&&d<75)continue;let g=Sn(-d),_=Go(d)+r(-.55,.44),x=zt(11.8+2.45*W(d*.243+m*2)+r(-2,2),7.6,14.7),M=ce(g+m*_,-d)-1,T=g+m*(_+3.66);h(T,M+x*.39,-d,4.05,x*.62,4.05,{grow:52,side:m}),h(T+m*.6,Te(-5.6,M+x*.82),-d+r(-.92,.92),r(2.35,4.6),r(2.3,4.3),r(2.4,4.3),{grow:45,side:m});for(let v=0;v<10;v++){let S=r(),I=r(.82,2.4),R=-d+r(-2.73,2.73),E=g+m*(_+I*.48+1.02*S+r(-.92,.72)),L=Te(-3.32,M+.6+S*(x-.52));h(E,L,R,I,I*r(.6,1.23),I*r(.76,1.55),{grow:Math.ceil(I*10),side:m,factor:r(.75,1.21)})}for(let v=0;v<9;v++){let S=r(.14,1.1);f(g+m*(_*S*.64+_*.27),-d+r(-3,3),S*S*r(.24,1.5)+.099,Math.ceil(S*10))}}function u(m,d,g,_,x=1,M=1){for(let T=0;T<17;T++){let v=T/16*oe,S=m+nt(v)*g,I=_-5.2*M+W(v)*5.2*M;h(S,I,d+r(-.42,.42)*x,r(1.52,2.53)*M,r(1.57,2.48)*M,2.33*x,{grow:18}),T%2===0&&h(S,I+.7,d+r(1.43,2.29)*x,1.4*M,1.5*M,1.16*x,{grow:12})}for(let T of[-1,1]){let v=m+T*g,S=ce(v,d),I=ne(2,(_-S)*.52);h(v,S+I*.66,d,2.25*M,I,3.66*x,{grow:35,side:T})}}u(-1.75,-65,5.68,-5.8,1.24),u(-60,-64,8.1,-10,1.35,1.32),u(98,-191,11,-13,2.12,2.5);for(let m=0;m<2100;m++){let d=r(-88,14),g=Sn(d)+r.pick([-1,1])*r()**.56*5.4,_=r(.024,.165);h(g,ce(g,d)+_*.17,d,_*1.1,_*.59,_*.83,{collide:!1}),m%33===0&&e.floor(g,d)}for(let m=0;m<520;m++){let d=r(-220,220),g=r(-342,152);if(re(d)<22&&g<24&&g>-223||ge(d-88,g+67)<30||ge(d+103,g+161)<41||ge(d-99,g+177)<23||Ie.slice(0,11).some(x=>ge(d-x.to[0],g-x.to[2])<13))continue;let _=r(1.1,6.6);f(d,g,_,Math.round(_*6));for(let x=0;x<r.int(2,5);x++)f(d+r(-_,_),g+r(-_,_),_*r(.18,.63),8)}for(let[m,d,g,_,x]of[[69,32,51,24,2],[-82,-36,40,26,1],[88,-67,32,25,2],[-8,7,37,31,0],[99,-177,29,32,1]])for(let M=0;M<g;M++){let T=r(0,Pt),v=r(1,4),S=r(_*.72,_*1.37),I=m+nt(T)*S,R=d+W(T)*S;re(I)<14&&R<20||Ie.slice(0,11).some(E=>ge(I-E.to[0],R-E.to[2])<7)||(f(I,R,v,Math.ceil(v*13),x),f(I+r(-3,3),R+r(-3,3),v*.62,14,x))}for(let m=0;m<24;m++){let d=m*2.3999,g=r(25,58),_=99+W(d)*g,x=-177+nt(d)*g,M=-ce(_,x),T=r(-30,-7.2);if(M+T<2||re(_-99)<9)continue;let v=r(2.2,6.9);h(_,(T-M)/2,x,v,(M+T)*.51,v*1.17,{grow:24});for(let S=0;S<5;S++)h(_+r(-.5,.5)*v,T-r(0,7),x+r(-.5,.5)*v,v*.69,v*.83,v*.75,{grow:18})}let p=Kt(38133);for(let m of[-1,1]){let d=c.rocks.filter(x=>re(x.p.x)<16&&x.p.x*m>-3&&x.p.z<12&&x.p.z>-96),g=K(),_=K();for(let x=0;x<1370;x++){let M=p(-86,8),T=p(-17.9,-5.9),S=Sn(M)+m*1.5,I=12,R;for(let C of d){let O=1.4*ne(C.sz.x,C.sz.y,C.sz.z);if(re(M-C.p.z)>O||re(T-C.p.y)>O)continue;let B=(C.p.x-S)*m;if(!(B-O>I))for(let z=ne(.18,B-O);z<Te(B+O,I);z+=.134){_.set(S+m*z,T,M),g.subVectors(_,C.p).applyQuaternion(C.inv).divide(C.sz);let et=g.length();if(!(et>1.38)&&(g.normalize(),et<Ko(g.x,g.y,g.z,C.seed))){I=z,R=C;break}}}if(!R||I>7.1||I<.51||(_.set(S+m*(I-.045),T,M),T<ce(_.x,M)))continue;let E=K(-m,p(.15,.74),p(-.52,.52)).normalize(),L=p(.38,1.24),N=p(.15,.42)*L;h(_.x,_.y-.14*L,_.z,N*.84,N,N*1.4,{collide:!1}),p()>.18&&e.plant(_.clone().addScaledVector(E,.114*L),E,L),p()>.45&&e.plant(_.clone().add(K(0,-.17*L,N*.77)),E,L*.61)}}let b=Kt(45132);for(let[m,d,g,_]of[[-1,-21,-13,154],[1,-34,-26,134],[-1,-50,-32,166],[1,-58,-47,122],[-1,-70,-57,92],[1,-80,-68,112],[-1,-82,-72,98],[1,-16,3,118]]){let x=c.rocks.filter(v=>re(v.p.x)<15&&v.p.z>d-9&&v.p.z<g+9),M=K(),T=K();for(let v=0;v<_;v++){let S=b(d,g),I=b(-18,-8.2),R=Sn(S),E=8;for(let C of x){let O=1.42*ne(C.sz.x,C.sz.y,C.sz.z);if(!(re(C.p.y-I)>O||re(C.p.z-S)>O||(C.p.x-R)*m+O<1))for(let B=ne(.01,(C.p.x-R)*m-O);B<E;B+=.125){M.set(R+B*m,I,S),T.subVectors(M,C.p).applyQuaternion(C.inv).divide(C.sz);let z=T.length();if(!(z>1.38)&&(T.normalize(),z<=Ko(T.x,T.y,T.z,C.seed))){E=B;break}}}if(E>=7.92||E<1.77||(M.set(R+m*(E-.023),I,S),I<ce(M.x,S)))continue;let L=K(-m,b(.17,.84),b(-.59,.52)).normalize(),N=b(.18,.49);h(M.x,M.y-N*.48,M.z,N*.84,N*.92,N*1.52,{collide:!1}),e.plant(M.clone().addScaledVector(L,N*.28),L,N*2.29);for(let C=0;C<2;C++){let O=M.clone().add(K(-m*N*.4,-N*.35,(C?1:-1)*N*.97));e.plant(O,L,N*b(.62,1.45))}}}let y=Kt(101328);for(let m=0;m<1824;m++){let d=y(104,193),g=y(-48,69),_=Je(d,g);if(_<1.157||_>1.68)continue;let x=Gi(d,g);if(x<ce(d,g)-.5||x>-2.3)continue;let M=y(.54,2.4);h(d,x,g,M,M*y(.61,1.19),M*y(.81,1.25),{grow:Math.round(M*16),theme:y()<.4?2:0})}return s.parts.push(ob(s)),{solids:c,body:o,place:h,boulder:f,arch:u}}var Rd=`
const vec3 sunAir=vec3(.268,.501,-.823);
vec3 skyColor(vec3 v,float bias){
 vec3 ray=normalize(vec3(v.x,max(0.,v.y)*1.855,v.z));
 vec2 uv=vec2(atan(ray.x,-ray.z)/TAU+.54425,acos(clamp(ray.y,0.,1.))*2./PI);
 vec3 raw=pow(texture2D(uSky,uv,bias).rgb/0.82353,vec3(2.77778));
 float white=smoothstep(.30,.96,raw.r/max(.001,raw.b));
 vec3 blue=raw*vec3(.145,.515,.915);
 vec3 cloud=raw*vec3(1.18,1.16,1.11);
 vec3 outc=mix(blue,cloud,pow(white,.78));
 // Preserve texture in sunlit clouds before the final highlight rolloff.
 vec3 extra=max(vec3(0.),outc-.58);
 outc=min(outc,vec3(.58))+extra/(1.+extra*.91);
 outc*=.958;
 outc=mix(vec3(.52,.76,.94),outc,smoothstep(-.024,.115,v.y)*.88+.12);
 float alignment=max(0.,dot(v,normalize(sunAir)));
 outc+=vec3(1.2,1.16,1.)*(.205*pow(alignment,58.)+1.5*pow(alignment,960.)+6.*smoothstep(.99991,.99997,alignment));
 return outc;
}
`,lb=fe.split("vec3 tangentNormal")[0]+`
centroid varying vec3 vPos;
centroid varying vec2 vSlope;
centroid varying float vFoam;
void wave(inout vec3 p,vec2 d,float s,float amp){
 float phase=dot(d,p.xz)+s*uT;
 p.y+=amp*sin(phase);
 vSlope+=amp*cos(phase)*d;
 vFoam+=amp*sin(phase)*length(d);
}
void main(){
 vec2 p=position.xy;
 float radius=max(abs(p.x),abs(p.y));
 float height=abs(uEye.y);
 float grid=.058+min(height,40.)*.009;
 vec2 offset=p*grid*120./max(.008,1.006-radius);
 vPos=vec3(uEye.x+offset.x,0.,uEye.z+offset.y);
 vSlope=vec2(0.);vFoam=0.;
 wave(vPos,vec2(.29,-.51),1.95,.24);
 wave(vPos,vec2(-.75,-.36),2.56,.135);
 wave(vPos,vec2(1.28,-1.14),3.34,.075);
 wave(vPos,vec2(-2.17,.58),4.41,.038);
 wave(vPos,vec2(3.48,1.9),5.6,.016);
 wave(vPos,vec2(-4.84,-4.31),7.7,.008);
 vPos.y-=.0000017*dot(offset,offset);
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}
`,hb=fe+Rd+Ad+`
uniform vec4 uWake,uRipples[6],uVisitors[3];
uniform float uFoaming;
centroid varying vec3 vPos;
centroid varying vec2 vSlope;
centroid varying float vFoam;
vec2 chop(vec2 p,float t){
 vec2 a=texture2D(uWave,p*.031+vec2(.019,-.012)*t).xy-.5;
 vec2 b=texture2D(uWave,vec2(p.x-p.y,p.x+p.y)*.081-vec2(.011,.024)*t).xy-.5;
 vec2 c=texture2D(uWave,p*.24+vec2(.044,-.018)*t).xy-.5;
 vec2 d=texture2D(uWave,p*.91+vec2(.115,.029)*t).xy-.5;
 return a*.52+b*.39+c*.29+d*.16;
}
void main(){
 vec3 E=uEye-vPos;float d=length(E);E/=d;
 vec2 p=vPos.xz;
 vec2 detail=chop(p,uT);
 vec2 slope=vSlope+detail*mix(.72,1.16,uAir);
 vec3 N=normalize(vec3(-slope.x,1.,-slope.y));
 vec3 C;
 if(uAir>.5){
    float nv=SAT(dot(N,E));
    vec3 reflectDir=reflect(-E,N);reflectDir.y=abs(reflectDir.y);
    vec3 env=skyColor(reflectDir,1.35);
    float F=.028+.972*pow(1.-nv,4.55);
    float sun=SAT(dot(reflectDir,normalize(sunAir)));
    float ridge=smoothstep(.05,.57,vFoam+dot(detail,vec2(.3)));
    float back=pow(SAT(dot(E.xz,-normalize(sunAir.xz))),4.);
    vec3 depth=mix(vec3(.0014,.048,.123),vec3(.003,.245,.323),SAT(.23+vPos.y*.7+ridge*.38+back*.23));
    depth+=vec3(.001,.085,.077)*max(0.,dot(N,sunAir));
    float shore=shoreRadius(p);
    float edge=1.-smoothstep(1.,1.69,shore);
    depth=mix(depth,vec3(.008,.528,.531)+vec3(.143,.174,.069)*(edge*.55+max(0.,dot(N,sunAir))*.44),edge);
    if(uCoast>.5){
       vec4 proj=uRefMatrix*vec4(p.x,.0,p.y,1.);
       vec2 uv=proj.xy/proj.w*.5+.5;
       uv+=vec2(-slope.x,slope.y)*vec2(.035,.156);
       vec4 reflection=texture2D(uReflection,uv);
       float limit=smoothstep(.0,.029,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
       env=mix(env,reflection.rgb,reflection.a*limit*step(0.,proj.w)*.96);
    }
    C=mix(depth,env,F);
    C+=vec3(1.,.99,.9)*(23.*pow(sun,1450.)+1.15*pow(sun,108.)+.16*pow(sun,15.))*(.28+F);
    float foam=texture2D(uWave,p*.27+uT*.029).b;
    float lace=texture2D(uWave,p*.946-uT*.043).b;
    float crest=smoothstep(.45,.69,vFoam+detail.y*.24+foam*.235);
    C=mix(C,vec3(.8,.94,.97),crest*smoothstep(.55,.86,foam+.36*lace)*.75);
    float breaker=1.-smoothstep(.04,.124,abs(shore-.994-.073*sin(1.8*uT+foam)));
    C=mix(C,vec3(.83,.94,.91),breaker*smoothstep(.36,.8,foam*.84+.5*lace+crest)*.95);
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
       float foamLight=0.;
       for(int k=0;k<6;k++){
         vec4 ring=uRipples[k];
         if(ring.z<0.)continue;
         vec2 delta=p-ring.xy;
         float radius=length(delta)+.35*(foam-.5);
         float age=ring.z;
         float center=exp(-radius*radius/(.19+age*.68));
         float crest=exp(-abs(radius-.23-1.42*age)*3.);
         float marks=.64+.56*smoothstep(.36,.73,lace*.83+foam*.42);
         foamLight+=(.81*crest+1.57*center)*marks*(1.-smoothstep(.17,2.78,age))*smoothstep(.0,.14,age);
       }
       C=mix(C,vec3(.73,1.12,1.25),SAT(foamLight)*.92);
    }
    if(uWake.w>0.){
       vec2 local=p-uWake.xy;
       vec2 H=vec2(sin(uWake.z),-cos(uWake.z));
       float along=dot(local,H);
       float width=abs(dot(local,vec2(-H.y,H.x)));
       float trailing=max(0.,-along);
       float foamF=texture2D(uWave,local*.67-uT*.23*H).b;
       float rim=.69+.201*trailing-trailing*.064*(1.-uWake.w);
       float dist=abs(width-rim-.26*(foamF-.5));
       float wash=exp(-dist*4.)*smoothstep(-1.4,.4,-along)*(1.-smoothstep(2.,5.+uWake.w*5.,trailing));
       wash+=.86*exp(-.42*trailing)*exp(-width*width*.97)*(1.-smoothstep(.61,2.26,along));
       float white=smoothstep(.24,.74,foamF*lace+foam*.46);
       C=mix(C,vec3(.265,.657,.744),wash*.46);
       C=mix(C,vec3(1.1,1.18,1.13),SAT(wash*white*(.83+uWake.w)));
    }
    C=mix(C,vec3(.41,.686,.874),1.-exp(-d*.0023));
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
`;function Cd(s,t,e=240){let i=new ve(new Ke(2,2),Vt(t,yn.replace("0.,1.);","1.,1.);"),fe+Fo+Rd+`
    void main(){
      vec3 rd=normalize(worldRay(vUv));
      gl_FragColor=vec4(uAir>.5?skyColor(rd,0.):deepWater(rd),1.);
    }`,{depthWrite:!1}));i.frustumCulled=!1,i.renderOrder=2,s.add(i);let n=new ve(new Ke(2,2,e,e),Vt(t,lb,hb,{side:se}));return n.renderOrder=1,n.frustumCulled=!1,s.add(n),n}function Pd(s,t){let e=new Se(t,t,{depthBuffer:!1,wrapS:Qi,wrapT:Qi,generateMipmaps:!0,minFilter:Yi});s.uCaustic.value=e.texture;let i=Vt(s,`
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
 }`,{blending:Ri,depthTest:!1,depthWrite:!1,side:se,transparent:!0,forceSinglePass:!0}),n=new ve(new Ke(2,2,180,180),i);return n.frustumCulled=!1,{target:e,grid:n}}var Id=fe+Fo+`
uniform sampler2D tDepth,tScene,tLight,tBloom,tSmall,tTiny;
uniform float uFocus,uAperture,uPhotoFX;
float viewDepth(vec2 q){return linearZ(textureLod(tDepth,q,0.).r);}
vec3 positionAt(vec2 q){return viewRay(q)*viewDepth(q);}
`,ub=Id+`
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
 float offset=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec3 stepD=rd*inc;
 vec3 at=uEye+stepD*offset;
 float sum=0.;
 for(int i=0;i<STEPS;++i){
   vec2 crossP=waterUV(at);
   float spread=max(.0,-at.y)*.015;
   float w=texture2DLodEXT(uWave,crossP*.019+vec2(.004,-.002)*uT,1.4+spread).b;
   float w2=texture2DLodEXT(uWave,crossP.yx*.042-vec2(.008,.002)*uT,1.75+spread).b;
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
 float plume=texture2D(uWave,vec2(B*.32-.002*uT+.01*uEye.x,.35+uT*.002+rd.y*.035)).b;
 float aperture=smoothstep(.28,.91,plume)*smoothstep(.05,.6,rd.y)*(1.-pow(dotS,42.));
 return tint*sum*inc*(1.+3.*aperture)*(.029+.155*pow(dotS,4.)+.054*max(0.,rd.y));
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
 float angle=hash(gl_FragCoord.xy)*TAU;
 vec2 dir=vec2(sin(angle),cos(angle));
 float total=0.;
 float radius=min(.16,.58/max(dz,.2));
 for(int i=0;i<12;i++){
   float t=(float(i)+.42)/12.;
   vec2 dv=(dir*vec2(uScreen.y/uScreen.x,1.))*(.022+t*t)*radius;
   vec3 r=positionAt(uv+dv)-p;
   float len=max(.0001,length(r));
   total+=max(0.,dot(n,r)/len-.105)*(1.-smoothstep(.18,1.12,len));
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 return 1.-min(.73,total*.21)*(1.-smoothstep(18.,47.,dz));
}
void main(){
 float z=viewDepth(vUv);
 vec3 v=beams(worldRay(vUv),z);
 gl_FragColor=vec4(v,ao(vUv,z));
}
`,db=`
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
`,fb=Id+`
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
   vec2 delta=texture2D(uWave,uv*.17+uT*.017).rg-.5;
   uv+=delta*(.0014+.0027*vignette);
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
 color+=(hash(gl_FragCoord.xy+fract(uT)*157.)-.5)*.009;
 gl_FragColor=vec4(color,1.);
}
`,Jo=class{constructor(t,e){this.g=t,this.hdr=e;let i=e?mi:pi,n=(o=!1)=>new Se(4,4,{type:i,depthBuffer:o});this.scene=n(!0),this.scene.depthTexture=new di(4,4,ti),this.blooms=[n(),n(),n()],this.light=n(),this.cam=new Zn,this.quad=new ve(new Ke(2,2)),this.quad.frustumCulled=!1;let r={...t,tScene:st(this.scene.texture),tDepth:st(this.scene.depthTexture),tLight:st(this.light.texture),tBloom:st(this.blooms[0].texture),tSmall:st(this.blooms[1].texture),tTiny:st(this.blooms[2].texture),uFocus:st(6),uAperture:st(0),uPhotoFX:st(0)},a={depthTest:!1,depthWrite:!1};this.vols=[9,16,28].map(o=>Vt(r,yn,ub,{...a,defines:{STEPS:o}})),this.blur=Vt({tInput:st(null),uPixel:st(new Wt),uThreshold:st(0)},yn,db,a),this.finish=Vt(r,yn,fb,a),this.params=r}set(t,e,i,n){let r=this.scene,a=n?4:0;a!==r.samples&&(r.dispose(),r.samples=a),r.setSize(t,e);let o=i===0?3:2;this.light.setSize(Math.ceil(t/o),Math.ceil(e/o)),this.blooms.forEach((c,l)=>c.setSize(Math.max(1,t>>l+2),Math.max(1,e>>l+2))),this.g.uScreen.value.set(t,e),this.g.uPixel.value.set(1/t,1/e),this.vol=this.vols[i]}draw(t){let e=(r,a)=>{t.setRenderTarget(r),this.quad.material=a,t.render(this.quad,this.cam)};e(this.light,this.vol);let i=this.blur.uniforms,n=this.scene;for(let r of this.blooms)i.tInput.value=n.texture,i.uPixel.value.set(1/n.width,1/n.height),i.uThreshold.value=n===this.scene?.77:0,e(r,this.blur),n=r;e(this.output||null,this.finish)}};var $o=class{constructor(t,e){this.canvas=t,this.renderer=new Fs({canvas:t,alpha:!1,powerPreference:"high-performance",stencil:!1,antialias:!1,depth:!0,preserveDrawingBuffer:!1});let i=this.renderer;i.setClearColor(new $t(0,0,0),1),i.info.autoReset=!1;let n=i.getContext();this.maxTextureSize=Math.min(i.capabilities.maxTextureSize,n.getParameter(n.MAX_RENDERBUFFER_SIZE)),this.hdr=!!i.extensions.get("EXT_color_buffer_float");let r=n.getExtension("WEBGL_debug_renderer_info"),a=r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):"";this.strong=/radeon rx|nvidia|geforce/i.test(a),this.software=/swiftshader|llvmpipe|software|microsoft basic|warp/i.test(a),this.assets=e,this.scene=new $n,this.cam=new Ge(65,1,.054,1400),this.cam.rotation.order="YXZ",this.frustum=new ji,this.bounds=new ui,this.projection=new qt;let o=this.g=od(e);o.uNear.value=this.cam.near,o.uFar.value=this.cam.far,this.water=Cd(this.scene,o),this.post=new Jo(o,this.hdr),this.caustic=Pd(o,512),this.highSea=this.water.geometry,this.highGrid=this.caustic.grid.geometry,this.lowSea=new Ke(2,2,132,132),this.lowGrid=new Ke(2,2,84,84),this.shadowScene(),this.parts=[],this.quality=this.strong?2:1,this.aa=this.strong,this.scale=1,this.time=0,this.frame=0,this.lastAir=!1,this.breachAt=-30,this.setSize(innerWidth,innerHeight)}shadowScene(){(this.sunCam=new kn(-34,34,34,-34,.5,192)).layers.set(1),this.sunDepth=new Se(2048,2048),this.sunDepth.depthTexture=new di(2048,2048,ti),this.g.uShadow.value=this.sunDepth.depthTexture,this.shadowMaterial=new Cs({side:se}),this.shadowMaterial.colorWrite=!1,this.lastShadow=K(0,80,0)}shadows(){let t=this.sunCam,e=this.cam.position,i=this.g,n=this.renderer,r=this.quality===0?1024:this.quality===1?2048:3072;if(this.sunDepth.width!==r&&(this.sunDepth.setSize(r,r),i.uShadowStep.value=1/r,this.lastShadow.y=90),e.distanceToSquared(this.lastShadow)<5.6)return;this.lastShadow.copy(e);let a=e.clone().round();t.position.copy(a).addScaledVector(i.uSun.value,91),t.lookAt(a),t.updateMatrixWorld();let o=68/r,c=K().applyMatrix4(t.matrixWorldInverse);t.translateX(c.x-Math.round(c.x/o)*o),t.translateY(c.y-Math.round(c.y/o)*o),t.updateMatrixWorld(),i.uShadowMat.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setRenderTarget(this.sunDepth),this.scene.overrideMaterial=this.shadowMaterial,n.render(this.scene,t),this.scene.overrideMaterial=null}setSize(t,e,i=null){let n=t/Math.max(1,e),r=[114e4,234e4,this.strong?8294400:44e5][this.quality],a=Math.min(devicePixelRatio,2,Math.sqrt(r/Math.max(1,t*e)))*this.scale,o=Math.min(i??a,this.maxTextureSize/Math.max(t,e,1));this.width=Math.max(2,Math.round(t*o)),this.height=Math.max(2,Math.round(e*o)),this.renderer.setSize(this.width,this.height,!1),this.cam.aspect=n,this.g.uQuality.value=this.quality,this.water.geometry=this.quality===0?this.lowSea:this.highSea,this.caustic.grid.geometry=this.quality===0?this.lowGrid:this.highGrid,this.post.set(this.width,this.height,this.quality,this.quality===2&&this.aa&&this.width*this.height<47e5)}setView([t,e,i,n,r,a=0,o=65]){let c=this.cam;c.position.set(t,e,i),c.rotation.set(r*ei,-n*ei,a*ei,"YXZ"),c.fov=o+Math.max(0,1.3-c.aspect)*15,c.updateProjectionMatrix(),c.updateMatrixWorld(),this.g.uView.value.copy(c.matrixWorld),this.frustum.setFromProjectionMatrix(this.projection.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),this.g.uInvProj.value.copy(c.projectionMatrixInverse),this.g.uEye.value.copy(c.position)}inView(t,e){return this.bounds.center.copy(t),this.bounds.radius=e,this.frustum.intersectsSphere(this.bounds)}render(t,e=0,i=!1){let n=this.g,r=this.cam.position,a=this.renderer;this.time=t,this.frame++;let o=r.y>an(r.x,r.z,t);i?(this.breachAt=-30,this.lastShadow.y=99):o&&!this.lastAir&&(this.breachAt=t),this.lastAir=o,n.uT.value=t,n.uAir.value=Number(o),n.uBreach.value=zt(2.5-t+this.breachAt,0,2.5),n.uKelps.value=Rt(54,16,ge(r.x+82,r.z+36)),n.uTrench.value=Rt(-104,-165,r.z)*Rt(-11,-26,r.y);for(let c of this.parts)c.update?.(t,e);a.info.reset(),this.shadows(),a.setRenderTarget(this.caustic.target),a.render(this.caustic.grid,this.cam),a.setRenderTarget(this.post.scene),a.render(this.scene,this.cam),this.post.draw(a)}};var Kl=bi+`
uniform float uT;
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
 float phase=uT*1.49+vP.x*1.2+vP.z*.98;
 float gust=.44+.31*cos(.48*uT+vP.x*.12+vP.z*.19);
 float flex=gust*uv.x*uv.x;
 vP+=vec3(.086*sin(1.4*phase)+.129,.122*cos(phase),.08*sin(phase+.3))*flex;
 #elif defined(STONE)
 vC=instanceColor;
 #else
 vC=vec3(1.);
 #endif
 gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);
}`,Jl=fe+`
uniform sampler2D tRock,tSand,tNormal;
uniform float uMirror;
varying vec3 vP,vN,vC;
varying vec2 vUv;
void main(){
 vec3 P=vP,N=normalize(vN),c;
 if(uMirror>.5&&P.y<.01)discard;
 vec3 Y=vec3(.0,1.,.0);
 vec3 V=normalize(uEye-P);
 float d=length(uEye-P);
 float shade=shadowSoft(P,N);
 float spec=0.;
 float trans=0.;
 #ifdef LEAVES
   if(!gl_FrontFacing)N=-N;
   vec3 veins=texture2D(uWave,vP.zx*.57+vP.y*.478).rgb;
   c=lin(vC)*(.79+.41*veins.b);
   float s=smoothstep(.06,.13,vUv.x);
   trans=s*.36*pow(SAT(dot(-V,uSun)),2.)*SAT(-dot(N,uSun));
   spec=.145*s*pow(SAT(dot(normalize(V+uSun),N)),19.);
 #else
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
     float herb=smoothstep(.88,2.68,P.y+a*1.48-.54);
     c=mix(rock,mix(sand,vec3(.035,.116,.013)*(.46+1.31*a)*(.27+.9*detail.b),herb),slope);
     c*=.69+.31*smoothstep(.05,.51,P.y+.23*a);
   #endif
 #endif
 float nl=SAT(dot(N,uSun));
 vec3 direct=vec3(1.34,1.22,1.01)*shade;
 vec3 ambient=mix(vec3(.16,.185,.162),vec3(.32,.47,.64),.5+.5*N.y);
 vec3 surface=c*(ambient+direct*(.12+nl+trans))+direct*spec;
 #ifdef LEAVES
 float treetop=smoothstep(1.2,7.5,P.y);
 surface+=c*vec3(.43,.41,.14)*(.44+.79*treetop);
 surface*=mix(vec3(1.),vec3(1.25,1.08,.93),treetop);
 surface+=lin(vC)*max(0.,dot(N,normalize(vec3(-.68,.51,.34))))*vec3(.74,.68,.31);
 #endif
 float sub=1.-smoothstep(-1.4,.12,P.y);
 surface=mix(surface,surface*vec3(.13,.63,.76),sub);
 vec3 atmosphere=mix(vec3(.31,.623,.892),vec3(.617,.813,.92),SAT(dot(-V,uSun)));
 vec3 col=mix(surface,atmosphere,1.-exp(-d*.00143));
 if(uAir<.5){
   col=fogged(mix(surface,lit(c,N,P,.924,.22,.04),sub),P);
 }
 gl_FragColor=vec4(col,1.);
}`;function pb(){let e=new Ke(100,132,228,264).rotateX(-oe/2).translate(jl.x,0,jl.z),i=e.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getZ(n);i.setY(n,Gi(r,a))}return e.computeVertexNormals(),e}function mb(s){let t=new Fn(1,8);t.deleteAttribute("uv"),t.deleteAttribute("normal");let e=Yo(t),i=e.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),a=i.getY(n),o=i.getZ(n),l=.928*(1/Math.pow(r**4+a**4+o**4,.25))*(1+_n(r*2.94+s*7,a*3.38,o*2.96,4)*.19);a*=l,i.setXYZ(n,r*l-.05*a,a+.025*W(22*a+r*3),o*l+r*.08)}return e.computeVertexNormals(),e}function Ld(s,t,e,i,n=o=>1,r=6,a=[.4,.29,.21]){let o=e.clone().sub(t).normalize(),c=o.clone().cross(K(.38,-.23,.86)).normalize(),l=o.clone().cross(c),h=s.pos.length/3;for(let f=0;f<=1;f++)for(let u=0;u<r;u++){let p=Pt*u/r,b=(f?e:t).clone().addScaledVector(c,i*nt(p)*n(f)).addScaledVector(l,i*W(p)*n(f));s.add(b.x,b.y,b.z,0,f,a),f&&s.quad(h+u,h+(u+1)%r,h+r+(u+1)%r,h+r+u)}}function gb(s){let t=Kt(s),e=ii(),i=t(.6,1.89),n=o=>K(o*i+.56*W(oe*o),6.13*o-.13,.5*o*o+.23*W(o*4.77));for(let o=0;o<31;o++){let c=o/31,l=t(.72,1.2);Ld(e,n(c-.003),n(c+.033),.144-.049*c+.062*Math.exp(-c*13),h=>1.057-.135*h,8,[.402*l,.343*l,.267*l])}let r=n(1),a=23;for(let o=0;o<a;o++){let c=o*2.39999+t(-.32,.32),l=o/a,h=K(W(c),0,nt(c)),f=K(-h.z,0,h.x),u=(1.47+1.43*l)*t(.81,1.18),p=1.8-2.24*l+t(-.48,.36),b=.021+t(.41,1.088),y=t(.34,.48)*u/2,m=_=>r.clone().addScaledVector(h,u*_).add(K(0,_*p+b*W(3.56*_),0)).addScaledVector(f,.26*W(_*3.3)),d=t(.71,1.18),g=o>18&&o%2===0?[.416,.321,.14]:[.183*d,.393*d,.058*d];for(let _=0;_<8;_++)Ld(e,m(_/8),m((_+1)/8),.04-.0037*_,x=>1-.1*x,3,[.386,.422,.105]);for(let _=0;_<29;_++){let x=(_+.27)/29,M=(.34+.66*W(oe*x))*(.94-.72*x**4);for(let T of[-1,1]){let v=m(x),S=M*y*t(.758,1.163),I=v.clone().addScaledVector(h,(.576+x*.61)*S).addScaledVector(f,T*S);I.y-=S*t(.31,.94);let R=t(.74,1.23)*(.58+.55*x),E=g.map(N=>N*R),L=e.pos.length/3;for(let N=0;N<=2;N++){let C=N/2,O=v.clone().lerp(I,C);O.y+=.14*W(oe*C);let B=.042*(1-.91*C**3)*t(.86,1.44);for(let z of[-1,1]){let et=O.clone().addScaledVector(h,B*z);e.add(et.x,et.y+z*.015,et.z,.48+x*.34+C*.22,z,E)}N&&e.quad(L+2*N-2,L+2*N-1,L+2*N+1,L+2*N)}}}}return e.done()}function vb(s){let t=ii(),e=Kt(s),i=e.pick([[.205,.414,.119],[.264,.436,.063],[.26,.38,.118],[.096,.33,.133],[.255,.405,.052]]),n=new Fn(.86,3).attributes.position;for(let r=0;r<n.count;r++){let a=K().fromBufferAttribute(n,r),o=1+.21*yi(a.x*3+s,a.y*3,a.z*3);a.multiplyScalar(o),t.add(a.x,a.y*.83+.22,a.z,.26,0,i.map(c=>c*(.52+.26*a.y))),r%3===2&&t.idx.push(r-2,r-1,r)}for(let r=0;r<280;r++){let a=e(0,Pt),o=e(-.55,.993),c=Math.sqrt(1-o*o),l=K(nt(a)*c,o*.86,W(a)*c),h=l.clone().multiplyScalar(.79+.174*yi(l.x*3+s,l.y*3,l.z*3));h.y+=.19;let f=a+e(-1,1),u=K(nt(f),o*.73+e(-.41,.23),W(f)).normalize(),p=K(-W(f),e(-.74,.74),nt(f)).normalize(),b=e(.19,.46),y=b*e(.178,.53),m=i.map(g=>g*(.78+.22*o)*e(.72,1.44)),d=t.pos.length/3;for(let[g,_]of[[0,0],[.39,-1],[.46,0],[.39,1],[1,0]]){let x=h.clone().addScaledVector(u,g*b).addScaledVector(p,_*y);x.y+=W(g*3.2)*.08+.023*Math.abs(_),t.add(x.x,x.y,x.z,g*.61,_,m.map(M=>M*(.62+.43*g)))}t.quad(d,d+1,d+2,d+3),t.quad(d+2,d+1,d+4,d+3)}return t.done()}var Zo=class{constructor(t){this.o=t;let e=t.g;this.group=new pn,t.scene.add(this.group);let i=2048;this.shadow=new Se(i,i),this.shadow.depthTexture=new di(i,i,ti),this.g={...e,tSand:st(t.assets.sand),tRock:st(t.assets.rock),tNormal:st(t.assets["rock-n"]),uSun:st(K(.268,.501,-.823).normalize()),uMirror:st(0),uShadow:st(this.shadow.depthTexture),uShadowStep:st(1/i),uShadowMat:st(new qt)},this.refCam=new Ge(60,1,.066,725),this.refCam.layers.set(2),this.refCam.layers.enable(3),this.ref=new Se(768,432,{depthBuffer:!0}),e.uReflection.value=this.ref.texture,this.refPoint=K(),this.built=!1}build(){this.built=!0;let t=Kt(23021),e=this.g,i=Vt(e,Kl,Jl,{side:se}),n=Vt(e,Kl,Jl,{side:se,vertexColors:!0,defines:{LEAVES:1}}),r=Vt(e,Kl,Jl,{defines:{STONE:1}}),a=m=>{m.layers.enable(2),this.group.add(m)};a(new ve(pb(),i));let o=new Ce,c=(m,d,g)=>{let _=new Qe(m,d,g);return _.count=0,a(_),(x,M,T,v,S,I,R,E,L=0)=>{_.count>=g||(o.rotation.set(0,R,L,"YXZ"),o.position.set(x,M,T),o.scale.set(v,S,I),o.updateMatrix(),_.setMatrixAt(_.count,o.matrix),_.setColorAt(_.count++,new $t(E,E,E)))}},l=Array.from({length:4},(m,d)=>c(mb(d+37),r,128)),h=Array.from({length:5},(m,d)=>c(vb(462+d*71),n,230)),f=Array.from({length:3},(m,d)=>c(gb(3521+d*49),n,54)),u=(m,d,g)=>{t.pick(f)(m,Gi(m,d)-.19,d,g,g*t(.8,1.29),g,t(0,Pt),t(.75,1.34),t(-.34,.35))};for(let m=0;m<66;m++){let d=t(139,162),g=t(-9,23),_=t(1.4,4.4),x=Gi(d,g);if(x<1.7)continue;let M=_*t(.69,2.18);if(t.pick(l)(d,x-1.3,g,_,M,_*t(.77,1.2),t(0,oe),t(.55,.96),t(-.3,.3)),M>3.7){let T=.52*_;t.pick(h)(d,x+M-1.68,g,T,T*.68,T,t(0,Pt),t(1,1.45))}}for(let m=0;m<71;m++){let d=t(119,174),g=t(-24,49);if(Je(d,g)>.985||Je(d,g)<.73)continue;let _=t(.28,1.25);for(let x=0;x<7;x++){let M=d+t(-2,2),T=g+t(-2,2),v=Gi(M,T);if(v<-.22)continue;let S=_*t(.28,1);t.pick(l)(M,v,T,S,S*t(.56,1.26),S*t(.75,1.2),t(0,oe),t(.68,1.24))}}for(let m=0;m<1510;m++){let d=t(121,173),g=t(-21,44),_=Je(d,g);if(_>.82||_<.08)continue;let x=Gi(d,g);if(x<.93)continue;let M=t(.61,2.12)*(.42+.69*Rt(.85,.58,_));t.pick(h)(d,x+M*.42,g,M,M*t(.87,1.48),M,t(0,oe),t(.76,1.36))}for(let m=0;m<427;m++){let d=t(119,175),g=t(-25,48),_=Je(d,g);_>.87||_<.64||Gi(d,g)<.65||u(d,g,t(.71,1.68))}let p=new kn(-43,43,43,-43,1,198);p.layers.set(2);let b=K(148,2,11);p.position.copy(b).addScaledVector(e.uSun.value,91),p.lookAt(b),p.updateMatrixWorld(),e.uShadowMat.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse);let y=this.o.renderer;y.setRenderTarget(this.shadow),this.o.scene.overrideMaterial=this.o.shadowMaterial,y.render(this.o.scene,p),this.o.scene.overrideMaterial=null,y.setRenderTarget(null)}update(){let t=this.o,e=t.g,i=t.cam.position,n=ge(i.x-148,i.z-11);this.group.visible=t.lastAir||n<103,e.uCoast.value=0;let r=t.cam.getWorldDirection(this.refPoint),a=(148-i.x)*r.x+(11-i.z)*r.z;this.group.visible=this.group.visible&&a>=-64,this.group.visible&&!this.built&&this.build();let o=this.group.visible&&n<=246&&a>=-46;if(!t.lastAir||t.quality===0||!o&&e.uFoaming.value===0)return;let c=this.refCam;c.position.copy(i),c.position.y=-i.y,c.up.set(0,-1,0).applyQuaternion(t.cam.quaternion),c.up.y*=-1,r.y=-r.y,c.lookAt(r.add(c.position)),c.aspect=t.cam.aspect,c.fov=t.cam.fov,c.updateProjectionMatrix(),c.updateMatrixWorld(),e.uRefMatrix.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);let l=t.renderer,h=t.quality;this.ref.setSize(h===2?960:640,Math.min(1250,Math.round((h===2?960:640)/c.aspect))),this.g.uMirror.value=e.uReflected.value=1,l.setRenderTarget(this.ref),l.setClearColor(0,0),l.render(t.scene,c),this.g.uMirror.value=e.uReflected.value=0,e.uCoast.value=1}};function bb(){let s=ii(),t=[.96,.969,.964],e=[.27,.312,.348],i=[.051,.07,.077];for(let r of[-1,1]){for(let o=0;o<=19;o++){let c=o/19,l=r*(.042+.816*c),h=.069+.078*W(.94*oe*c)-.16*c**3,f=(.118+.014*W(c*oe))*(1-.918*c**3.9),u=o>14?o>16?i:e:t;for(let p=0;p<=4;p++){let b=p/4,y=s.add(l,.03+.135*W(c*oe)-.091*c+.034*W(b*oe),h+f*(1-2*b),c,b,u);o&&p&&s.quad(y-6,y-5,y,y-1)}}let a=s.add(.015*r,0,-.101,0,0,e);s.add(.17*r,.017,-.481,0,0,t),s.add(.021*r,.048,-.312,0,0,t),s.idx.push(a,a+1,a+2)}let n=[[-.325,.014,.02],[-.19,.069,.029],[.04,.104,.048],[.158,.079,.065],[.224,.077,.077],[.265,.047,.07],[.292,.023,.063],[.417,.003,.038]];for(let r=0;r<n.length;r++){let[a,o,c]=n[r];for(let l=0;l<=9;l++){let h=l*Pt/9,f=r>5?[.97,.54,.14]:r>2&&W(h)>.04?i:t,u=s.add(o*nt(h),c+o*W(h),a,0,0,f);r&&l&&s.quad(u-11,u-10,u,u-1)}}return s.done()}var xb=bi+`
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
}`,yb=fe+`
varying vec3 vP,vN,vC;
void main(){
 vec3 n=normalize(vN);
 if(!gl_FrontFacing)n*=-1.;
 float d=length(uEye-vP);
 float s=SAT(dot(n,vec3(.268,.501,-.823)));
 vec3 c=lin(vC)*(vec3(.295,.359,.443)*(.85+n.y*.41)+s*vec3(1.,.99,.875));
 gl_FragColor=vec4(mix(c,vec3(.39,.69,.95),1.-exp(-d*.0031)),1.);
}`,Qo=class{constructor(t){this.o=t;let e=this.m=new Qe(bb(),Vt(t.g,xb,yb,{vertexColors:!0,side:se}),51);e.instanceColor=new ze(new Float32Array(153),3),e.frustumCulled=!1,this.object=new Ce,t.scene.add(e);let i=Kt(772390);this.flocks=[];for(let[n,r,a,o]of[[-6,-279,37,6],[122,41,27,10],[155,-6,26,8],[-93,-146,35,7],[26,-28,29,6],[-134,84,41,9]]){let c=i(0,Pt),l=i(.086,.132);for(let h=0;h<o;h++)this.flocks.push({x:n+i(-2.8,2.8),y:i(5.3,14.2)+(n>120?5:0),z:r+i(-5,5),r:a+i(-6,4),t:c+i(-.47,.59),speed:l*i(.97,1.036),shade:i(.83,1.24),pitch:i(),flap:i(0,Pt)})}}update(t){let e=this.m,i=this.o,n=this.object;if(e.visible=i.lastAir,!!e.visible){e.count=0;for(let r of this.flocks){let a=r.t+t*r.speed,o=r.x+r.r*nt(a),c=r.z+r.r*W(a),l=r.y+1.34*W(2.91*a+r.pitch*Pt)+.22*W(t*.68+r.pitch*Pt);ge(o-i.cam.position.x,c-i.cam.position.z)>174||(n.position.set(o,l,c),n.rotation.set(-.107*nt(a*2.91+r.pitch*Pt),-a,.27+.35*W(t*.72+r.pitch*Pt),"YXZ"),n.scale.setScalar(r.shade),n.updateMatrix(),e.setMatrixAt(e.count,n.matrix),e.instanceColor.setXYZ(e.count++,r.flap,r.pitch,1))}e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}}};var _b={play:'<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>',pause:'<path d="M8.3 5v14M15.7 5v14" stroke-width="3"/>',right:'<path d="m9 6 6 6-6 6"/>',back:'<path d="M20 12H4m6 6-6-6 6-6"/>',arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>',down:'<path d="M12 3v17M6 14l6 6 6-6"/>',up:'<path d="M12 21V4m-6 6 6-6 6 6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/>',gear:'<circle cx="12" cy="12" r="3.2"/><path d="m9.9 3.8.7-1.8h2.8l.7 1.8 2.2 1.1 1.8-.8 2 2-.8 1.8 1 2.2 1.7.6v2.7l-1.8.7-1 2.2.8 1.8-2 2-1.8-.8-2.2 1-.7 1.7h-2.7l-.7-1.8-2.2-1-1.8.8-2-2 .8-1.8-1-2.2-1.7-.7v-2.7l1.8-.7 1-2.2-.8-1.8 2-2 1.8.8Z"/>',camera:'<path d="M8 6.8 9.7 4h4.6L16 6.8h3.3c1.6 0 2.5 1 2.5 2.5v8c0 1.4-1 2.4-2.5 2.4H4.7c-1.5 0-2.5-1-2.5-2.4v-8c0-1.5 1-2.5 2.5-2.5Z"/><circle cx="12" cy="13" r="4.1"/>',map:'<path d="m2.6 5.4 6.1-2.2 6.6 2.5 6.1-2.1v15l-6.1 2.1-6.6-2.5-6.1 2.2Z M8.7 3.2v15m6.6 2.5v-15"/>',compass:'<circle cx="12" cy="12" r="8.65"/><path d="m15.9 8.1-2.5 5.3-5.3 2.5 2.5-5.3Z"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3"/>',atlas:'<path d="M12 6c-2.1-1.6-6.7-2.2-9.6-1.4v14C5.3 17.8 9.9 18.4 12 20c2.1-1.6 6.7-2.2 9.6-1.4v-14C18.7 3.8 14.1 4.4 12 6Zm0 0v14M5.4 8.2l3.3.5m-3.3 3 3.3.5"/>',sound:'<path d="M3 9h4l5-4v14l-5-4H3ZM16 8.7c2.2 1.6 2.2 5 0 6.6m2.8-9.6a8.3 8.3 0 0 1 0 12.6"/>',mute:'<path d="M3 9h4l5-4v14l-5-4H3Zm13.6.7 4.7 4.7m0-4.7-4.7 4.7"/>',full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',shrink:'<path d="M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5"/>',note:'<path d="M2 12h1.2l2-5 2.5 10.9L10.6 3l2.6 18 2.6-14.3 2 10.3 2.1-5H22"/>',diamond:'<path d="M12 1.5 20 12l-8 10.5L4 12Z"/><path d="m12 7 3.6 5-3.6 5-3.6-5Z" fill="currentColor" stroke-width=".5"/>',pin:'<circle cx="12" cy="9.8" r="2.7"/><path d="M12 21.6S4.4 14.5 4.4 10a7.6 7.6 0 1 1 15.2 0c0 4.5-7.6 11.6-7.6 11.6Z"/>',sonar:'<circle cx="12" cy="12" r="1.7" fill="currentColor"/><path d="M7.7 8a5.7 5.7 0 0 0 0 8M16.3 8a5.7 5.7 0 0 1 0 8M4.4 4.9a10.2 10.2 0 0 0 0 14.2M19.6 4.9a10.2 10.2 0 0 1 0 14.2"/>',film:'<rect x="2.8" y="4.4" width="18.4" height="15.2" rx="2"/><path d="m10 9 5.2 3-5.2 3Z" fill="currentColor"/>',wave:'<path d="M2 9q2.4 1.8 5 0t5 0 5 0 5 0M2 14q2.4 1.8 5 0t5 0 5 0 5 0M2 19q2.4 1.8 5 0t5 0 5 0 5 0"/>',check:'<path d="m4 12 5 5L20 6"/>',fast:'<path d="m5 7 5 5-5 5m7-10 5 5-5 5"/>',mouse:'<rect x="5.2" y="2" width="13.6" height="20" rx="6.8"/><path d="M12 6v3.3"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3.1 3.1 0 1 1 4.4 2.8 2.6 2.6 0 0 0-1.4 2.1M12 17v.1"/>',home:'<path d="m2 11 10-8 10 8m-18-1v11h6v-7h4v7h6V10"/>',eye:'<path d="M2 12c2.8-5 6.2-7 10-7s7.2 2 10 7c-2.8 5-6.2 7-10 7s-7.2-2-10-7Z"/><circle cx="12" cy="12" r="3"/>',headset:'<path d="M3 13V11a9 9 0 0 1 18 0v2M3 12h4v8H5c-1 0-2-1-2-2Zm18 0h-4v8h2c1 0 2-1 2-2Z"/>',horizon:'<path d="M1.7 14.5h20.6M6 14.5a6 6 0 0 1 12 0M12 2v3M3.5 6l2 2m15-2-2 2M5 18.2h14M9 21h6"/>'},Xt=(s,t=22)=>`<svg aria-hidden="true" class="ico i-${s}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${_b[s]||""}</svg>`,tc=(s,t,e=s,i="",n="")=>`<button type="button" data-do="${s}" class="icon-button ${i}" aria-label="${t}" data-hint="${t}${n?" \xB7 "+n:""}">${Xt(e)}</button>`,Nr=`<svg class="fluke" aria-hidden="true" viewBox="0 0 128 85" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
<path d="M35 26a32 32 0 0 1 58 0M28 55a39 39 0 0 1-1.8-20M100 55a39 39 0 0 0 1.8-20" stroke-width=".85"/>
<path d="M64 5v11M59 10.5l5 .2 5-.2M44 14v4m-2-2h4M85 16v4m-2-2h4M109 45v6m-3-3h6M19 39v6m-3-3h6" stroke-width="1.3"/>
<path d="M64 42C51 21 29 29 9 15c5 17 14 23 29 29 11 4 15 10 18 17m8-19c13-21 35-13 55-27-5 17-14 23-29 29-11 4-15 10-18 17" fill="currentColor" fill-opacity=".11" stroke-width="2"/>
<path d="M19 25c15 11 29 6 41 26M109 25C94 36 80 31 68 51M30 35c13 6 20 7 27 18m41-18C85 41 78 42 71 53"/>
<path d="M11 62c13-6 25 7 39 1 8-4 17-4 27 0 14 6 26-7 40-1M26 71c14 7 24-6 38-4 14-2 24 11 38 4M48 77q16-7 32 0" />
</svg>`,Dd=`<div class="brand">${Nr}<h1>\u9CB8\u9014</h1><div class="wordmark"><i></i><span>PELAGIA</span><i></i></div></div>`,Ji=(s,t)=>`<span class="bind"><kbd>${s}</kbd>${t}</span>`,Fr=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.floor(s%60)).padStart(2,"0");var Nd=new Set(["KeyW","KeyA","KeyS","KeyD","Space","KeyC","KeyQ","ControlLeft","ControlRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),$l={Escape:"back",KeyE:"ping",KeyM:"map",KeyJ:"atlas",KeyP:"photo",KeyF:"full",KeyH:"hide",KeyR:"auto",KeyV:"head",KeyK:"sound",KeyT:"tour",KeyL:"lock",KeyX:"waypoint",KeyB:"tourHold"},Sb=s=>re(s)<.16?0:(s-Math.sign(s)*.16)/.84,ec=class{constructor(t){this.game=t,this.down=new Set,this.pointers=new Map,this.stick={x:0,y:0},this.previousButtons=[],this.surface=t.o.canvas;let e=t.ui,i=(n,r=!1)=>{if((n.ctrlKey||n.metaKey||n.altKey)&&!["ControlLeft","ControlRight"].includes(n.code))return;let a=n.code;if(!(n.target.matches?.("input,select,textarea")&&!["Escape","KeyH","KeyP"].includes(a))){if((a==="Space"||a==="Enter")&&n.target?.tagName==="BUTTON"&&document.activeElement===n.target){if(t.panel||t.mode==="home")return;n.target.blur()}if((Nd.has(a)||$l[a]||a==="Enter"||a==="Space"||a==="Tab"&&!t.panel&&t.mode!=="home")&&n.preventDefault(),r){this.down.delete(a);return}if(!n.repeat){if(t.mode==="home"&&!t.panel&&(a==="Enter"||a==="Space")){t.action("play");return}if(t.mode==="photo"&&(a==="Enter"||a==="KeyE")){t.action("capture");return}t.panel&&a!=="Escape"&&a!=="KeyF"&&a!=="KeyM"&&a!=="KeyJ"&&a!=="KeyK"||(Nd.has(a)&&t.mode!=="home"&&(t.guided&&t.takeOver(),(a==="KeyS"||a==="KeyW")&&(t.auto=!1),t.touch()),this.down.add(a),$l[a]&&t.action($l[a]),a==="Tab"&&!t.panel&&t.mode!=="home"&&t.action("atlas"),a==="Enter"&&t.guided&&t.takeOver())}}};addEventListener("keydown",n=>i(n)),addEventListener("keyup",n=>{this.down.delete(n.code)}),addEventListener("blur",()=>this.clear()),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",document.pointerLockElement===this.surface),this.clear(),document.pointerLockElement||t.touch()}),this.surface.addEventListener("contextmenu",n=>n.preventDefault()),this.surface.addEventListener("dblclick",n=>{n.pointerType!=="touch"&&t.mode!=="home"&&!t.panel&&!t.guided&&this.lock()}),this.surface.addEventListener("wheel",n=>{t.mode==="photo"&&(n.preventDefault(),t.photo.fov=zt(t.photo.fov+Math.sign(n.deltaY)*3,23,94),e.syncPhoto(t.photo),t.touch())},{passive:!1}),document.addEventListener("pointerdown",n=>{if(!n.isPrimary&&n.pointerType==="mouse"||(n.pointerType==="touch"&&document.body.classList.add("touch"),t.panel||t.mode==="home")||n.target!==this.surface&&!n.target.closest("[data-hold]")&&!n.target.closest("#stick"))return;if(n.button===2){t.action("ping");return}t.touch();let r=n.target.closest("[data-hold]")?.dataset.hold,a=n.target.closest("#stick"),o=r?"hold":a?"stick":"look";t.guided&&o!=="look"&&t.takeOver(),o==="hold"&&this.down.add(r),o==="look"&&t.guided&&n.pointerType==="touch"&&t.touch(),o==="stick"&&(t.auto=!1);let c=a?.getBoundingClientRect();this.pointers.set(n.pointerId,{kind:o,hold:r,x:c?c.x+c.width/2:n.clientX,y:c?c.y+c.height/2:n.clientY}),n.target.setPointerCapture?.(n.pointerId),o==="stick"&&this.handle(n),n.preventDefault()},{passive:!1}),addEventListener("pointermove",n=>{t.panel||t.mode==="home"||(n.pointerType==="mouse"&&t.guided&&t.touch(),this.handle(n))});for(let n of["pointerup","pointercancel","lostpointercapture"])addEventListener(n,r=>{let a=this.pointers.get(r.pointerId);a&&(this.pointers.delete(r.pointerId),a.kind==="stick"&&this.axis(0,0),a.hold&&this.down.delete(a.hold))})}handle(t){let e=this.pointers.get(t.pointerId),i=document.pointerLockElement===this.surface;if(!e&&!i)return;let n=i?t.movementX:t.clientX-e.x,r=i?t.movementY:t.clientY-e.y;if(e?.kind==="hold")return;if(e?.kind==="stick"){this.axis(n,r);return}e&&(e.x=t.clientX,e.y=t.clientY);let a=this.game.prefs.look/100*(t.pointerType==="touch"?.00545:i?.00217:.00408);this.game.turn(n*a,-r*a*(this.game.prefs.invert?-1:1))}axis(t,e){let i=Math.max(1,ge(t,e)/39);this.stick.x=t/i/39,this.stick.y=e/i/39;let n=document.getElementById("knob");n&&(n.style.transform="translate("+t/i+"px,"+e/i+"px)")}clear(){this.down.clear(),this.axis(0,0),this.pointers.clear()}lock(){if(document.pointerLockElement){document.exitPointerLock?.();return}if(!this.surface.requestPointerLock){this.game.ui.note("\u53EF\u6309\u4F4F\u753B\u9762\u62D6\u52A8\u89C6\u89D2");return}try{this.surface.requestPointerLock()?.catch(()=>this.game.ui.note("\u53EF\u6309\u4F4F\u753B\u9762\u62D6\u52A8\u89C6\u89D2"))}catch{}}read(){let t=this.game,e;try{e=navigator.getGamepads?.()?.find?.(u=>u&&u.mapping==="standard")}catch{}let i=u=>e?.buttons[u]?.pressed||!1,n=u=>Number(this.down.has(u));if(e)for(let[u,p]of[[0,t.mode==="home"?"play":"ping"],[1,"back"],[2,"photo"],[3,"map"],[8,"atlas"],[9,"back"]])i(u)&&!this.previousButtons[u]&&t.action(p),this.previousButtons[u]=i(u);let r=u=>Sb(e?.axes[u]||0),a=n("KeyW")-n("KeyS")-this.stick.y-r(1),o=n("KeyD")-n("KeyA")+this.stick.x+r(0),c=n("Space")+Number(i(5))-Number(n("KeyC")||n("KeyQ")||n("ControlLeft")||n("ControlRight")||i(4)),l=n("ArrowRight")-n("ArrowLeft")+r(2),h=n("ArrowUp")-n("ArrowDown")-r(3),f=!!(n("ShiftLeft")||n("ShiftRight")||i(7));return t.guided&&!t.panel&&(o||c||a||l||h)&&t.takeOver(),{forward:t.auto?1:a,side:o,lift:c,fast:f,pan:l,tilt:h}}};var Ur=class{constructor(t){this.collision=t,this.pos=K(),this.v=K(),this.want=K(),this.last=K(),this.surge=0,this.speed=0,this.roll=0,this.bob=0,this.edge=!1}place([t,e,i,n=0,r=0]){this.pos.set(t,e,i),this.yaw=this.targetYaw=n*ei,this.pitch=this.targetPitch=zt(r,-87,87)*ei,this.surface=e>=-.06,this.v.set(0,0,0),this.surge=0,this.speed=0,this.roll=0,this.collision?.resolve(this.pos,.59)}look(t,e){this.targetYaw+=t,this.targetPitch=zt(this.targetPitch+e,-1.531,1.531)}state(){return[...this.pos.toArray(),this.yaw/ei,this.pitch/ei]}step(t,e,i,n,r=!1){let a=this.pos;this.last.copy(a);let{side:o,forward:c,lift:l,fast:h,pan:f,tilt:u}=t;this.look(f*e*1.63*n.look/100,u*e*1.4*n.look/100*(n.invert?-1:1));let p=Os(this.targetYaw-this.yaw);this.yaw+=p*(1-Math.exp(-21*e)),this.pitch=xi(this.pitch,this.targetPitch,21,e),this.roll=xi(this.roll,zt(-o*.038-p*.145,-.083,.083),6.5,e);let b=nt(this.yaw),y=W(this.yaw),m=nt(this.pitch),d=W(this.pitch);this.surface&&(l<-.1||d*c<-.258&&l<=0)&&(this.surface=!1);let g=r?h?5.5:2.38:h?11.4:5.42,_=this.surface||re(l)>.2&&re(c)<.05?1:m;this.want.set(b*o+y*c*_,l+(this.surface?0:d*c),y*o-b*c*_),this.want.clampLength(0,1).multiplyScalar(g),this.v.lerp(this.want,1-Math.exp(-(r?10.7:4.83)*e)),this.v.lengthSq()<2e-6&&this.v.set(0,0,0);let x=Math.max(1,Math.ceil(e/.018)),M=this.surface;this.edge=!1;for(let T=0;T<x;T++){let v=e/x;a.addScaledVector(this.v,v);let S=an(a.x,a.z,i);if(!this.surface&&this.want.y>.13&&a.y>-.41+S*.42&&(this.surface=!0),this.surface){let I=1.34+S*.58;a.y=xi(a.y,I,4.44,v),this.v.y=Math.min(0,this.v.y),a.y=Te(I+.41,a.y)}else this.want.y<-.09&&a.y>-.57?a.y-=v*ne(0,3.4+this.v.y):this.want.y<.13&&a.y>-.57&&(a.y=xi(a.y,-.87,5.1,v));a.x=zt(a.x,-ss.x,ss.x),a.z=zt(a.z,-84-ss.r,-84+ss.r),(re(a.x)>ss.x-2||re(a.z+84)>ss.r-2)&&(this.edge=!0),this.collision?.resolve(a,r?.38:.62,this.v)}return this.speed=this.v.length(),this.surge=xi(this.surge,h?Rt(4.2,10,this.speed):0,4,e),this.bob+=e*(1.12+this.speed*.28),a.distanceTo(this.last)}pose(t,e=!1){let i=this.state();return!e&&t.tilt&&(i[1]+=W(this.bob)*(.032+.044*Te(1,this.speed*.125)),i[4]+=.26*nt(this.bob)),[...i,e||!t.tilt?0:this.roll/ei+W(this.bob*.61)*.263,65+this.surge*7]}};var ic=class{constructor(t){this.o=t;let e=Hl(t,_i.whale);e.defines.CALF=1,Object.assign(e.uniforms,{uStroke:st(0),uPower:st(0),uBend:st(0)});let i=this.calf=new Qe(t.assets.whale.geo[0],e,1);i.instanceColor=new ze(new Float32Array([0,.6,0]),3),i.frustumCulled=!1,i.visible=!1,t.scene.add(i),this.dir=K(),this.up=K(),this.sample=K(),this.corrected=K(),this.camera=K(),this.pivot=K(),this.model=new Ce,this.arm=0,this.phase=0,this.init=!1}disable(){this.calf.visible=!1,this.init=!1,this.o.g.uWake.value.w=-1}view(t,e){let i=t.pose,n=t.o,r=t.pilot,a=r.pos,o=this.model,c=!this.init||t.cut;this.init=!0;let l=an(a.x,a.z,t.now),h=r.surface&&a.y>l-.08,f=Math.min(1,Math.hypot(r.v.x,r.v.z)/5);this.pivot.copy(a),this.pivot.y=h?l-.18:Math.min(l-.38,a.y);let u=r.yaw,p=h?zt(r.pitch,-.48,.71):r.pitch,b=u+zt(Os(Math.atan2(r.v.x,-r.v.z)-u),-.75,.75)*f*.72,y=Math.atan2(r.v.y,Math.hypot(r.v.x,r.v.z)+.002),m=h?0:r.pitch+zt(y-r.pitch,-.89,.89)*Rt(.52,4.2,r.speed)*.72;c&&(this.yaw=b,this.pitch=m,this.bank=0,this.power=0),this.yaw+=Os(b-this.yaw)*(1-Math.exp(-7.42*e)),this.pitch=xi(this.pitch,m,5.8,e);let d=zt(Os(this.yaw-u)*1.7,-1,1);this.bank=xi(this.bank,d*.32-r.roll*.89,5.3,e),this.power=xi(this.power,Rt(0,10,r.speed),6,e),this.phase+=e*(1.65+3.7*this.power);let g=this.calf.material.uniforms;g.uStroke.value=this.phase,g.uPower.value=this.power,g.uBend.value=d;let x=(h?6.85:5.98+1.03*r.surge)*(1+.22*Rt(1.2,.49,n.cam.aspect));this.dir.set(W(u)*nt(p),W(p),-nt(u)*nt(p)),this.up.set(-W(u)*W(p),nt(p),nt(u)*W(p));let M=this.camera.copy(this.pivot).addScaledVector(this.dir,-x);M.addScaledVector(this.up,h?2.75:2.5);let T=.856*nt(p);M.x+=nt(u)*T,M.z+=W(u)*T;let v=an(M.x,M.z,t.now);h?M.y=zt(M.y,1.18+v*.46,3.95):M.y=Math.min(M.y,v-.42);let S=this.pivot.distanceTo(M),I=S,R=this.sample,E=this.corrected;for(let O=.41;O<S+.354;O+=.355)if(R.lerpVectors(this.pivot,M,Te(1,O/S)),E.copy(R),n.reef.solids.resolve(E,.36),E.distanceToSquared(R)>5e-5){I=Math.max(0,O-.472);break}if(this.arm=c?I:Te(I,xi(this.arm,I,3.71,e)),this.calf.visible=this.arm>2.82,n.g.uWake.value.set(this.pivot.x,this.pivot.z,this.yaw,h&&this.calf.visible?.13+.87*this.power:-1),!this.calf.visible)return i;this.camera.lerpVectors(this.pivot,M,this.arm/S),o.position.copy(this.pivot),o.rotation.set(-this.pitch,Math.PI-this.yaw,-this.bank,"YXZ"),o.scale.setScalar(2.31),o.updateMatrix(),this.calf.setMatrixAt(0,o.matrix),this.calf.instanceMatrix.needsUpdate=!0;let L=this.sample.copy(this.pivot).sub(this.camera),N=Math.atan2(L.y,Math.hypot(L.x,L.z))/ei,C=h?zt(N+11.8+r.pitch/ei*.25,-55,38):N+8.5;return[...this.camera.toArray(),i[3]-Math.atan2(T,x)*.78/ei,C,i[5]*.48,i[6]]}};var nc=6.74,Zl=13.5,Ql=[{delay:2.04,reach:0,high:2.24,beam:16.2,size:2.99},{delay:2.48,reach:3.85,high:2.66,beam:18.1,size:3.19},{delay:2.84,reach:1.68,high:1.94,beam:15.2,size:2.54}];function th(s,t,e,i,n,r=K()){let a=Ql[i],o=(n-a.delay)*oe/nc,c=n>a.delay+nc*.5,l=n-a.delay-(c?nc:0),h=e+a.reach+(1-nt(o))*4.8,f=a.beam*W(o)+.28-i*.28,u=a.high*(c?.91:1)-4.905*l*l,p=u>=0?u:3.1*Math.tanh(u/3.1);return r.set(s.x+h*W(t)+f*nt(t),p,s.z-h*nt(t)+f*W(t))}function Mb(s,t,e){let i=K();if(Math.hypot(s.x-148,s.z-11)>83)return!0;for(let n=0;n<3;n++)for(let r=0;r<=64;r++)if(th(s,t,e,n,Zl*r/64,i),Je(i.x,i.z)<1.35)return!1;return!0}var wb=`
uniform vec4 uRipples[6];
uniform vec2 uScreen;
attribute vec3 aSeed;
varying vec2 vStrength;
void main(){
 vec4 burst=uRipples[int(aSeed.x)];
 float t=burst.z-aSeed.y*.205;
 vec3 q=vec3(burst.x,burst.w,burst.y)+position*t;
 q.y-=4.905*t*t;
 vec4 eye=viewMatrix*vec4(q,1.);
 float fade=smoothstep(0.,.055,t)*(1.-smoothstep(.27,1.15,t));
 float px=(.013+.051*aSeed.z*aSeed.z)*uScreen.y*projectionMatrix[1][1]/max(.36,-eye.z);
 gl_Position=projectionMatrix*eye;
 gl_PointSize=clamp(px,.95,57.);
 vStrength=vec2(fade*(.58+.39*aSeed.z)*smoothstep(.1,1.,px),aSeed.z);
 if(fade<.001)gl_Position=vec4(2.,2.,2.,1.);
}`,Tb=`
varying vec2 vStrength;
void main(){
 vec2 p=gl_PointCoord*2.-1.;
 float d=dot(p,p);
 if(d>1.)discard;
 float k=(1.-smoothstep(.13,.98,d))*vStrength.x;
 float spec=pow(max(0.,1.-length(p+vec2(.25,.43))),4.);
 vec3 c=mix(vec3(.64,.89,1.13),vec3(1.32,1.35,1.42),vStrength.y)+spec*1.93;
 gl_FragColor=vec4(c,k*.89);
}`,sc=class{constructor(t,e){this.o=t,this.sound=e,this.start=-100,this.elapsed=100,this.origin=K(),this.p=K(),this.dir=K(),this.tmp=K(),this.rings=t.g.uRipples.value,this.impacts=[];let i=[],n=[],r=Kt(62741);for(let c=0;c<6;c++)for(let l=0;l<512;l++){let h=r(0,Pt),f=r(.42,3.8),u=r(.64,1.04)*(c%2===0?1:1.19);i.push(nt(h)*f*u,(5.24-f*.76+r(-1.1,1.2))*u,W(h)*f*u),n.push(c,r(),r())}let a=new Pe;a.setAttribute("position",new Jt(i,3)),a.setAttribute("aSeed",new Jt(n,3));let o=this.spray=new vn(a,Vt(t.g,wb,Tb,{transparent:!0,depthWrite:!1}));o.frustumCulled=!1,o.visible=!1,o.renderOrder=7,t.scene.add(o)}get active(){return this.elapsed<Zl}stop(){this.start=-100,this.elapsed=100,this.spray.visible=!1,this.o.g.uFoaming.value=0}call(t,e){if(this.active||(this.origin.copy(t.pos),this.yaw=t.yaw,this.range=[10.85,8.25,13.5].find(i=>Mb(this.origin,this.yaw,i)),!this.range))return!1;this.start=e,this.elapsed=0,this.impacts.length=0;for(let i=0;i<2;i++)for(let n=0;n<3;n++){let r=Ql[n].delay+nc*i;for(let a of[-1,1]){let o=0,c=1.05,l=K();for(let h=0;h<12;h++){let f=(o+c)/2,u=r+f*a;th(this.origin,this.yaw,this.range,n,u,l),l.y>an(l.x,l.z,e+u)?o=f:c=f}this.impacts.push({at:r+a*o,atPoint:l,played:!1,slot:n*2+(a===1?1:0)})}}return this.sound.event("call"),!0}update(t){if(!this.active)return;let e=this.elapsed=t-this.start;if(e>=Zl||e<0){this.stop();return}let i=this.o;for(let r=0;r<3;r++){let a=Ql[r],o=this.p,c=this.dir,l=(f,u)=>th(this.origin,this.yaw,this.range,r,f,u);l(e,o),l(e+.016,c).sub(l(e-.016,this.tmp)).normalize(),o.y-=Rt(10.55,13.5,e)*4.15+(1-Rt(0,.86,e))*2.9,i.g.uVisitors.value[r].set(o.x,o.y,o.z,a.size);let h=W(3.6*e+r*1.24)*.182;i.fauna.show("dolphin",o,c,a.size,h,r*1.64,.44+r*.19,t)}this.rings.forEach(r=>r.z=-10);let n=!1;for(let r of this.impacts){let a=e-r.at,o=r.atPoint;if(!(a<-.096||a>2.72)&&(this.rings[r.slot].set(o.x,o.z,a+.08,o.y),n=!0,a>0&&!r.played)){r.played=!0;let c=(1-Rt(8,49,i.cam.position.distanceTo(o)))*(i.lastAir?.17:.075);this.sound.source("splash","effects",c,1.14+.053*r.slot)}}this.spray.visible=n&&i.lastAir,i.g.uFoaming.value=this.spray.visible?1:0}};var Fd={1:[[0,0]],2:[[-.25,-.25],[.25,.25]],4:[[.125,.375],[-.375,.125],[.375,-.125],[-.125,-.375]],8:[[-.4375,.0625],[.3125,.1875],[-.0625,-.1875],[.0625,.4375],[-.3125,-.3125],[.1875,-.4375],[-.1875,.3125],[.4375,-.0625]]},rc=class{constructor(t,e){if(!t.hdr||!Fd[e])throw Error("Exposure requires floating-point render targets and 1, 2, 4 or 8 samples.");this.o=t,this.taps=Fd[e];let i={depthTest:!1,depthWrite:!1},n="uniform sampler2D t;varying vec2 vUv;void main(){vec3 c=texture2D(t,vUv).rgb;";this.src=new Se(t.width,t.height,{depthBuffer:!1}),this.mix=new Se(t.width,t.height,{depthBuffer:!1,type:mi}),this.add=Vt({t:st(this.src.texture)},yn,n+"gl_FragColor=vec4(c*c,1.);}",{...i,transparent:!0,blending:Ri}),this.finish=Vt({t:st(this.mix.texture)},yn,n+"gl_FragColor=vec4(sqrt(c/"+e+".0),1.);}",i)}frame(t){let{o:e}=this,{renderer:i,width:n,height:r,post:a,cam:o}=e,c=(l,h)=>{i.setRenderTarget(l),a.quad.material=h,i.render(a.quad,a.cam)};a.output=this.src;try{for(let[l,[h,f]]of this.taps.entries())o.setViewOffset(n,r,h,f,n,r),t(l),i.autoClear=l===0,c(this.mix,this.add),i.autoClear=!0;c(null,this.finish)}finally{a.output=null,a.quad.material=a.finish,i.autoClear=!0,o.clearViewOffset()}}dispose(){for(let t of[this.src,this.mix,this.add,this.finish])t.dispose()}};var Le=[{region:0,name:"\u521D\u9E23",pos:[1.56,-12.85,-17.6],line:"\u7B2C\u4E00\u58F0\u4ECE\u77F3\u9699\u91CC\u4F20\u6765\u3002\u5C0F\u9CB8\u8BB0\u4F4F\u4E86\u8FD9\u7247\u73CA\u745A\u7684\u989C\u8272\u3002"},{region:2,name:"\u4E58\u6D41",pos:[2.1,-9.8,-105],line:"\u9E70\u9CD0\u8FCE\u7740\u592A\u9633\u6ED1\u7FD4\uFF0C\u5728\u6C34\u9762\u4E0B\u6295\u51FA\u4E00\u53CC\u7FC5\u8180\u3002"},{region:4,name:"\u661F\u706F",pos:[-2.26,-28.2,-186],line:"\u6C34\u6BCD\u4EAE\u8D77\u7684\u65F6\u5019\uFF0C\u6DF1\u6D77\u4E5F\u6709\u81EA\u5DF1\u7684\u661F\u7A7A\u3002"},{region:9,name:"\u661F\u56FE",pos:[99,-19.82,-174.8],line:"\u9CB8\u9CA8\u80CC\u4E0A\u7684\u661F\u70B9\u6162\u6162\u6E38\u8FDC\uFF0C\u6D77\u6D41\u9001\u6765\u719F\u6089\u7684\u4F4E\u97F3\u3002"},{region:7,name:"\u6F6E\u949F",pos:[88,-19.36,-68],line:"\u6C89\u6CA1\u7684\u77F3\u73AF\u91CC\uFF0C\u53E4\u8001\u7684\u6F6E\u58F0\u8FD8\u5728\u4E00\u5708\u5708\u56DE\u8361\u3002"},{region:10,name:"\u9010\u6D6A",pos:[68.5,-4.43,31],line:"\u6D77\u8C5A\u8DC3\u5165\u767D\u6C99\u4E0A\u65B9\u7684\u5149\u91CC\u3002\u8FD9\u4E00\u6B21\uFF0C\u5C0F\u9CB8\u542C\u89C1\u4E86\u56DE\u7B54\u3002"},{region:6,name:"\u5F52\u9014",pos:[-84.46,-11.42,-35.8],line:"\u6D77\u85FB\u671D\u540C\u4E00\u4E2A\u65B9\u5411\u5F2F\u4E0B\u8170\u3002\u6CBF\u7740\u6B4C\u58F0\u53BB\u627E\u9CB8\u7FA4\u5427\u3002"}],as=s=>Le.findIndex(t=>t.region===s);function Or(s,t){let e=1/0,i=-1;return Le.forEach((n,r)=>{if(t.notes.includes(r))return;let[a,o,c]=n.pos,l=Math.hypot(s.x-a,s.y-o,s.z-c);l<e&&(e=l,i=r)}),[i,e]}var Ab=`
varying vec3 vN,vPos;varying vec2 vUv;
void main(){
 vN=normalize(mat3(modelMatrix)*normal);
 vPos=(modelMatrix*vec4(position,1.)).xyz;
 vUv=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(vPos,1.);
}`,Eb=fe+`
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
}`,Rb=`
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
}`,Cb=`
varying vec2 vFog;
void main(){
 float d=length(gl_PointCoord-.5);
 float gain=exp(-d*d*19.)*(1.-smoothstep(.31,.5,d));
 gl_FragColor=vec4(mix(vec3(1.3,.52,.064),vec3(1.36,1.2,.56),vFog.y)*vFog.x*gain,1.);
}`,ac=class{constructor(t){this.o=t,this.collected=new Set,this.active=!1,this.burst=-1,this.at=-20;let e=Kt(5853),i=new Pe,n=[];for(let a=0;a<296;a++)n.push(e(),e(),e(),a<149?0:1);i.setAttribute("position",new Jt(new Float32Array(296*3),3)),i.setAttribute("seed",new Jt(n,4));let r=new fr(.232,32,16);this.orbs=Le.map(a=>{let o={...t.g,uNearness:st(1)},c=new ve(r,Vt(o,Ab,Eb)),l=new vn(i,Vt(o,Rb,Cb,{transparent:!0,blending:Ri,depthWrite:!1}));return l.renderOrder=6,l.frustumCulled=!1,c.add(l),t.scene.add(c),c.position.fromArray(a.pos),c})}animate(t){this.burst=t,this.at=this.o.time}update(t){let e=this.o.cam.position;this.orbs.forEach((i,n)=>{let r=t-this.at,a=this.burst===n&&r>=0&&r<1.43,o=i.position.distanceTo(e);if(i.visible=this.active&&o<43&&(!this.collected.has(n)||a),!i.visible)return;i.position.y=Le[n].pos[1]+W(t*1.76+n)*.143,i.rotation.y=t*.54;let c=a?Math.max(.009,1-r*1.08):1,l=.98+.067*nt(3.11*t);i.scale.setScalar(c*(o>15?1.34:1.11)*l),i.children[0].scale.setScalar(a?(1+r*3.27)/c:1),i.material.uniforms.uNearness.value=a?2.53*(1-Rt(.19,1.27,r)):Rt(43,21,o)*1.07})}};var Od="pelagia-journey-v1",Pb={quality:"auto",volume:85,env:78,music:62,mute:!1,head:!0,follow:!1,tilt:!0,look:100,invert:!1,reticle:!1,quiet:!1},Ud=(s,t)=>Array.isArray(s)?[...new Set(s.filter(e=>Number.isInteger(e)&&e>=0&&e<t))]:[];function oc(s){let t=s&&typeof s=="object"?s:{},e={...Pb};for(let a of["mute","head","follow","tilt","invert","reticle","quiet"])typeof t.prefs?.[a]=="boolean"&&(e[a]=t.prefs[a]);for(let a of["volume","env","music","look"])Number.isFinite(t.prefs?.[a])&&(e[a]=zt(t.prefs[a],a==="look"?30:0,a==="look"?210:100));["auto","low","mid","high"].includes(t.prefs?.quality)&&(e.quality=t.prefs.quality);let i=Array.isArray(t.last)&&t.last.length===5&&t.last.every(Number.isFinite)&&Math.abs(t.last[0])<=230&&Math.abs(t.last[2]+84)<=267&&t.last[1]>-130&&t.last[1]<4?[...t.last]:null,n=Ud(t.notes,Le.length),r=Array.isArray(t.log)?[...new Set(t.log.filter(a=>typeof a=="string"&&Object.hasOwn(_i,a)))]:[];return{prefs:e,last:i,notes:n,log:r,visited:Ud(t.visited,Ie.length),complete:!!t.complete&&n.length===Le.length,distance:Number.isFinite(t.distance)?zt(t.distance,0,1e8):0,seconds:Number.isFinite(t.seconds)?zt(t.seconds,0,1e8):0}}function zd(){try{return oc(JSON.parse(localStorage.getItem(Od)))}catch{return oc(null)}}function kd(s){try{return localStorage.setItem(Od,JSON.stringify(s)),!0}catch{return!1}}var os=(s,t,e,i=.19)=>s.setTargetAtTime(t,e.currentTime,i),cc=class{constructor(t){this.prefs=t,this.buffers={},this.buses={},this.loops={},this.whaleAt=-100,this.gullAt=-40,this.air=!1,this.elapsed=0,this.musicTime=0,this.keys=["tide","whale","depth","surface","splash","gulls"]}async prime(){let t=window.PELAGIA.files;this.sources={},await Promise.all(this.keys.map(async e=>{try{let i=await fetch(t[e+".mp3"]);this.sources[e]=await i.arrayBuffer(),this.ctx&&await this.decode(e)}catch{console.warn("Audio unavailable",e)}}))}async decode(t){if(this.buffers[t]||!this.sources[t]||!this.ctx)return;let e=this.sources[t];this.sources[t]=null;try{this.buffers[t]=await this.ctx.decodeAudioData(e),t==="tide"&&this.loop(t,"music",this.musicTime),(t==="surface"||t==="depth")&&this.loop(t,t)}catch(i){console.warn("Audio decoder",t,i.message)}}start(){if(!window.AudioContext&&!window.webkitAudioContext)return;if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}let t=this.ctx=new(window.AudioContext||window.webkitAudioContext),e=t.createDynamicsCompressor();e.threshold.value=-10,e.knee.value=14,e.ratio.value=4,e.attack.value=.006,e.release.value=.23,e.connect(t.destination);for(let i of["main","music","effects","depth","surface","calls"]){let n=this.buses[i]=t.createGain();n.gain.value=0,n.connect(i==="main"?e:i==="effects"||i==="music"?this.buses.main:this.buses.effects)}for(let i of this.keys)this.decode(i);this.apply(),t.resume().catch(()=>{})}apply(){if(!this.ctx)return;let t=this.ctx,e=this.prefs;os(this.buses.main.gain,e.mute?0:e.volume/100,t,.08),os(this.buses.music.gain,e.music/100*.85,t),os(this.buses.effects.gain,e.env/100,t)}source(t,e,i,n=1,r=!1,a=0,o=0){if(!this.ctx||!this.buffers[t])return;let c=this.ctx,l=c.createBufferSource(),h=c.createGain();return l.buffer=this.buffers[t],l.playbackRate.value=n,l.loop=r,h.gain.value=i,l.connect(h),h.connect(this.buses[e]),l.start(c.currentTime+o,a%l.buffer.duration),{s:l,b:h}}loop(t,e,i=0){this.stopLoop(t),this.loops[t]=this.source(t,e,1,1,!0,i)}stopLoop(t){let e=this.loops[t];if(e){let i=this.ctx;e.b.gain.setTargetAtTime(0,i.currentTime,.056),e.s.stop(i.currentTime+.38),delete this.loops[t]}}seek(t){this.musicTime=t,this.ctx&&this.buffers.tide&&this.loop("tide","music",t)}event(t,e=0){if(!this.ctx)return;let i=this.ctx,n=(r,a=.06,o=1.7,c=0,l=1,h="effects")=>{let f=i.currentTime+c,u=i.createOscillator(),p=i.createGain(),b=440*2**((r-69)/12);u.frequency.setValueAtTime(b,f),u.frequency.exponentialRampToValueAtTime(b*l,f+o),p.gain.setValueAtTime(1e-4,f),p.gain.exponentialRampToValueAtTime(a,f+.021),p.gain.exponentialRampToValueAtTime(1e-4,f+o),u.connect(p),p.connect(this.buses[h]),u.start(f),u.stop(f+o+.02)};if(t==="ping")n(50,.085,1.8,0,1.014),n(74,.054,1.4,0,.994),n(74,.023,1.35,.257,.998),n(86,.009,1,.461);else if(t==="call"){n(46,.117,3.24,0,1.27),n(58,.074,2.6,.045,1.21);for(let[r,a]of[[.86,1430],[1.07,1730]]){let o=i.createOscillator(),c=i.createGain(),l=i.currentTime+r;o.frequency.setValueAtTime(a,l),o.frequency.exponentialRampToValueAtTime(a*1.44,l+.128),o.frequency.exponentialRampToValueAtTime(a*1.12,l+.304),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(.023,l+.082),c.gain.exponentialRampToValueAtTime(1e-4,l+.329),o.connect(c),c.connect(this.buses.effects),o.start(l),o.stop(l+.37)}}else if(t==="found")n(78,.043,.79),n(81,.022,.77,.13),n(86,.016,1.29,.19);else if(t==="note"||t==="complete"){let r=[62,69,71,76,74,78,81],a=t==="complete"?r:[r[e%7],r[(e+2)%7]+12];for(let o=0;o<a.length;o++){let c=a[o];n(c,.072,3.1,o*.279),n(c-12,.039,3.5,o*.279+.043,1.004),n(c+12,.014,1.78,o*.279+.21)}}else t==="open"?(n(74,.021,.28),n(81,.019,.4,.043)):t==="click"?(n(69,.019,.21),n(76,.009,.31,.021)):t==="photo"?(n(83,.029,.09),n(65,.032,.12,.073)):t==="whale"&&(this.source("whale","calls",.94,.96),this.whaleAt=this.elapsed)}visible(t){this.ctx&&(t?this.ctx.suspend().catch(()=>{}):this.ctx.resume().catch(()=>{}))}update(t,e){if(!this.ctx)return;let i=this.ctx,n=e.o,r=n.cam.position,a=this.buses;this.elapsed+=t;let o=n.lastAir,c=Rt(-10,-50,r.y),l=1-Rt(15,91,Math.hypot(r.x+105,r.z+159)),h=e.panel?.kind?.length>0,f=h?.39:1;o!==this.air&&e.mode!=="home"&&(this.air=o,this.source("splash","effects",o?.43:.32,o?1.05:.65)),o&&this.elapsed-this.gullAt>32&&(this.gullAt=this.elapsed,this.source("gulls","effects",.27,.96,!1,0,.34)),!o&&e.mode!=="home"&&this.elapsed-this.whaleAt>Math.max(32,51-l*21)&&this.event("whale"),this.musicTime=(this.musicTime+t)%120,os(a.depth.gain,o?.02:f*(.213+.091*c+.17*n.g.uSwim.value),i,.22),os(a.surface.gain,o?.385*f:.002,i,.26),os(a.calls.gain,o?0:f*(.146+.13*l),i),os(a.music.gain,this.prefs.music/100*(e.tourPaused||e.scrubbing||e.guided&&h?0:h?.44:e.mode==="home"?.52:.816),i)}};var ih=(s,t)=>[(s+169)/338,(t+256)/337],Bd=(s,t)=>{let[e,i]=ih(s,t);return"left:"+zt(e*100,2.5,97.5)+"%;top:"+zt(i*100,3,97)+"%"},eh;function Ib(){let s=document.createElement("canvas"),t=s.getContext("2d"),e=s.width=s.height=660,i=t.createImageData(e,e),n=i.data,r=Kt(342),a=new Float32Array(e*e);for(let o=0,c=0;o<e;o++){let l=o/e*337-256;for(let h=0;h<e;h++,c++){let f=h/e*338-169;a[c]=-Math.max(ce(f,l),f>92&&l>-58?Gi(f,l):-150)}}for(let o=0,c=0;o<e;o++)for(let l=0;l<e;l++,c++){let h=a[c],f=Rt(80,8,h),u=zt(((a[c-e]??h)+(a[c-1]??h)-2*h)*.74,-1,1),p=Math.abs(h/5-Math.round(h/5)),b=Rt(.053,.012,p)*(.54+.41*f),y=(.52+.48*u)*f*f,m=r(-1.63,1.63);if(n[c*4]=5+7*f+9*y+b*36+m,n[c*4+1]=24+36*f+33*y+b*38+m,n[c*4+2]=40+33*f+27*y+b*36+m,h<1.5){let d=Rt(0,-3,h);n[c*4]=136-71*d+m,n[c*4+1]=151-35*d+m,n[c*4+2]=119-32*d+m}n[c*4+3]=255}t.putImageData(i,0,0),t.strokeStyle="#b8f0e922",t.lineWidth=1,t.fillStyle="#c6f6ea55";for(let o=0;o<=e;o+=e/10){t.fillRect(o,0,.45,e),t.fillRect(0,o,e,.45);for(let c=0;c<=e;c+=e/10)t.fillRect(o-1,c-1,2,2)}t.beginPath();for(let o=1;o<6;o++){let c=o*e/10;t.moveTo(e*.5+c,.5*e),t.arc(e*.5,.5*e,c,0,Pt)}t.stroke(),t.setLineDash([3.5,6]),t.strokeStyle="#f4dfafcc",t.lineWidth=2,t.beginPath();for(let o=0;o<=60;o+=.5){let[c,l,h]=ks(o),[f,u]=ih(c,h);t.lineTo(e*f,e*u)}return t.stroke(),s}function Gd(s,t,e){let i=t.record;eh||(eh=Ib()),s.appendChild(eh);let n='<span class="north">N<svg width="20" height="32" viewBox="0 0 20 32"><path d="M10 0 19 29 10 23 1 29Z" fill="none" stroke="currentColor"/><path d="M10 0 10 23 1 29Z" fill="currentColor"/></svg></span>';for(let o=0;o<Ie.length;o++){let{pos:[c,l,h],name:f}=Ie[o],u=i.visited.includes(o),p=as(o)>=0&&!i.notes.includes(as(o)),b=[1,4,7,9,10,11].includes(o);n+=`<button data-do="map" data-n="${o}" class="spot ${b?"left":""} ${u?"visited":""} ${o===e?"picked":""}" style="${Bd(c,h)}" aria-label="${f}" aria-pressed="${o===e}"><i></i><span>${f}${p?Xt("note",14):""}</span></button>`}let r=t.mode!=="home"||i.last,a=t.mode==="home"?i.last:t.pose;if(r){let[o,c,l,h]=a,[f,u]=ih(o,l);n+=`<div class="here" style="${Bd(o,l)};transform:translate(-50%,-50%) rotate(${h}deg)" aria-label="\u5F53\u524D\u4F4D\u7F6E"><svg width="27" height="27" viewBox="-14 -14 28 28"><path d="M0 -11 -7 9 0 5 7 9Z" fill="#abffef" stroke="#073341" stroke-width="1.5"/></svg></div>`,(f<0||u<0||f>1||u>1)&&(n+='<div class="offchart">\u5F53\u524D\u4F4D\u7F6E\u5728\u6D77\u56FE\u8303\u56F4\u5916</div>')}s.insertAdjacentHTML("beforeend",n)}var lc=class{constructor(t){this.o=t,this.scene=new $n,this.meshes={},this.cam=new Ge(34,1,.08,28),this.cam.position.z=4,this.r=new Fs({antialias:!0,alpha:!0}),this.r.setClearColor(0,0),this.canvas=this.r.domElement,this.canvas.ariaLabel="\u62D6\u52A8\u65CB\u8F6C\u751F\u7269\uFF0C\u6EDA\u8F6E\u7F29\u653E",this.transform=new Ce;let e=this.canvas;e.onpointerdown=i=>{this.drag=i.pointerId,this.x=i.clientX,this.y=i.clientY,e.setPointerCapture(i.pointerId)},e.onpointermove=i=>{i.pointerId===this.drag&&(this.yaw+=(i.clientX-this.x)*.014,this.tilt=zt(this.tilt+(i.clientY-this.y)*.013,-1.5,1.5),this.x=i.clientX,this.y=i.clientY)},e.onlostpointercapture=()=>{this.drag=null},e.onwheel=i=>{i.preventDefault(),this.zoom=zt(this.zoom-i.deltaY*.0013,.64,1.8)},e.ondblclick=()=>this.orient()}orient(){this.yaw=this.flat?-.5:-1.12,this.tilt=this.flat?.71:this.id==="turtle"?.34:this.id==="whale"?-.18:.129,this.zoom=1}build(t){let e=t==="jelly",i=e?this.o.parts.find(l=>l instanceof zs).batches[0]:this.o.fauna.groups[t][0],n=i.material,r={...n.uniforms,uEye:st(this.cam.position),uShadowMix:st(0),uShadow:st(null),uSun:st(K(-.485,.78,.393).normalize()),uT:st(0),uCaustic:st(null),uKelps:st(0),uTrench:st(0),uGlow:st(.16),uPulse:st(new de(0,0,0,-100))},a=e?n.fragmentShader.replace("vec4(clamp(rgb,0.,5.),1.)","vec4(sqrt(max(vec3(0.),rgb))*.66,clamp(emission,0.,.64))"):n.fragmentShader.replace("vec4(fogged(light,vPos),1.)","vec4(sqrt(max(vec3(0.),light*1.24)),1.)"),o=Vt(r,n.vertexShader,a,{side:se,defines:{...n.defines},vertexColors:e,depthWrite:!e,transparent:e,forceSinglePass:!0,blending:e?Ri:Bn,premultipliedAlpha:e}),c=new Qe(i.geometry,o,1);return c.instanceColor=new ze(new Float32Array(e?[.55,.39,1.91]:[.3,.63,0]),3),c.frustumCulled=!1,this.scene.add(c),c}show(t,e){this.mesh&&(this.mesh.visible=!1),this.id=t,this.flat=["ray","manta"].includes(t),this.orient(),this.mesh=this.meshes[t]??=this.build(t),this.mesh.visible=!0,this.slot=e,e.append(this.canvas),this.last=0,this.draw(performance.now())}draw(t){if(!this.canvas.isConnected||t-this.last<23)return;this.last=t;let e=this.slot.clientWidth,i=this.slot.clientHeight,n=Math.min(2,Math.max(1.35,devicePixelRatio*this.slot.getBoundingClientRect().width/Math.max(e,1)));if(!e||!i)return;let r=Math.floor(e*n),a=Math.floor(i*n);(this.canvas.width!==r||this.canvas.height!==a)&&(this.r.setSize(r,a,!1),this.cam.aspect=e/i,this.cam.updateProjectionMatrix());let o=t*.001,c=this.transform,l=this.id,h=l==="jelly",f=h?.74:this.flat?.98:l==="turtle"?.9:l==="whale"?1.48:["shark","dolphin","silver"].includes(l)?1.63:["idol","lion"].includes(l)?1.09:1.29,u=Math.min(f,this.cam.aspect*(h?.83:.91));c.position.set(0,(h?.29:l==="whale"||l==="turtle"?.097:0)+.043*W(o*.95),0),c.rotation.set(this.tilt+.042*nt(o*.58),this.yaw+.12*W(o*.42),.018*W(o*1.55),"XYZ"),c.scale.setScalar(this.zoom*u),c.updateMatrix();let p=this.mesh;p.setMatrixAt(0,c.matrix),p.instanceMatrix.needsUpdate=!0,p.material.uniforms.uT.value=o*.71,this.r.render(this.scene,this.cam)}};var zr=s=>String(s).padStart(2,"0"),Lb=s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"),Si=(s,t,e,i="",n=null)=>`<button type="button" class="act ${i}" data-do="${s}" ${n!=null?'data-n="'+n+'"':""}>${e?Xt(e,19):""}<span>${t}</span></button>`,Mn=(s,t,e,i="")=>`<button type="button" class="entry" data-do="${s}">${Xt(e,19)}<span>${t}</span>${i?" <kbd>"+i+"</kbd>":Xt("right",16)}</button>`,nh={pause:["\u6682\u505C","PAUSED"],settings:["\u8BBE\u7F6E","PREFERENCES"],help:["\u64CD\u4F5C\u6307\u5357","CONTROLS"],credits:["\u5236\u4F5C\u4E0E\u8BB8\u53EF","CREDITS"],reset:["\u91CD\u7F6E\u65C5\u7A0B","RESET PROGRESS"]},Vd=[["map","\u6D77\u56FE"],["atlas","\u751F\u7269\u56FE\u9274"],["song","\u9CB8\u6B4C"]],Db=s=>{let t=tc("back","\u8FD4\u56DE","close","","Esc");if(!nh[s])return`<header class="tabbar"><nav>${Vd.map(([n,r])=>`<button class="tab ${n===s?"selected":""}" data-do="${n}" aria-pressed="${n===s}">${Xt(n==="song"?"note":n,19)}${r}</button>`).join("")}</nav>${t}</header>`;let[e,i]=nh[s];return`<header class="tabbar"><div class="panel-title"><h2>${e}</h2><small>${i}</small></div>${t}</header>`};function Nb(s,t){let e=Ie[t],i=as(t),n=i>=0&&s.record.notes.includes(i),r=i===-1?"":`<span class="echo-status ${n?"lit":""}">${Xt(n?"check":"note",15)}\u56DE\u58F0 \xB7 ${Le[i].name}${n?"\u3000\u5DF2\u6536\u96C6":""}</span>`;return`<div class="map-layout">
    <div class="map-left">
     <div id="chart"></div>
     <div class="map-caption"><span><i class="tiny-ring"></i> \u5DF2\u63A2\u7D22 ${s.record.visited.length} / ${Ie.length}</span><span>${Xt("note",16)} \u56DE\u58F0</span><span><i class="dash"></i> \u5DE1\u6E38\u822A\u7EBF</span></div>
    </div>
    <div class="map-right">
     <div class="map-pic place-${t}" aria-hidden="true"></div>
     <div class="map-copy">
      <small>${zr(t+1)}\u3000${e.en}</small>
      <h3>${e.name}</h3>
      <p>${e.detail}</p>
      <div class="region-stats"><span>${Xt("wave",16)} ${t===5||t===11?"\u6D77\u9762":"\u6C34\u6DF1 "+Math.round(-e.to[1])+" m"}</span>${r}</div>
     </div>
     <div class="actions">
      ${Si("travel","\u5FEB\u901F\u62B5\u8FBE","fast","bright",t)}${Si("pin",s.target?.region===t?"\u91CD\u65B0\u6807\u8BB0":"\u6807\u8BB0","pin","",t)}
     </div>
     ${t<Vn.length?Si("jump","\u4ECE\u8FD9\u91CC\u5DE1\u6E38\u3000"+Fr(Vn[t]),"play","link",Vn[t]):""}
    </div>
 </div>`}var uc=Object.keys(_i);function Fb(s,t){let e=s.record.log,i=_i[t],n=e.includes(t);return`<div class="book-layout">
  <div class="book-index">
   <div class="book-count">\u5DF2\u8BB0\u5F55 <strong>${zr(e.length)} <em>/ ${uc.length}</em></strong></div>
   <div class="index-list">${uc.map((r,a)=>`<button data-do="atlas" data-n="${r}" class="${r===t?"selected":""} ${e.includes(r)?"lit":""}"><span>${zr(a+1)}</span>${_i[r].title}${Xt(e.includes(r)?"check":"sonar",16)}</button>`).join("")}</div>
  </div>
  <div class="specimen">
    <div class="turntable"><div id="viewer"></div><span class="rotate-prompt">\u62D6\u52A8\u65CB\u8F6C</span></div>
    <div class="spec-text">
     <div><small>NO. ${zr(uc.indexOf(t)+1)}\u3000 /\u3000${n?"\u5DF2\u8BB0\u5F55":"\u7B49\u5F85\u8046\u542C"}</small>
      <h3>${i.title}</h3></div>
     ${Si("travel",Ie[i.area].name,"pin","",i.area)}
     <p>${i.tip}</p>
     <div class="muted">${Xt("sonar",17)} \u5728\u9644\u8FD1\u53D1\u51FA\u58F0\u5450\uFF0C\u5373\u53EF\u8BB0\u5F55\u751F\u7269</div>
    </div>
  </div>
 </div>`}function Ub(s,t){let e=s.record.notes,i=e.length===Le.length,n=Le[t],r=e.includes(t);return`<div class="song-layout">
  <div class="melody">
   <div class="stars">${Nr}</div>
   <small>${i?"THE REUNION":"SONG OF THE SEA"}</small>
   <h3>${i?"\u4E0E\u9CB8\u7FA4\u91CD\u9022":"\u5BFB\u627E\u9CB8\u6B4C"}</h3>
   <p>${i?"\u4E03\u6BB5\u56DE\u58F0\u5DF2\u6C47\u6210\u5B8C\u6574\u7684\u65CB\u5F8B\u3002\u8DDF\u968F\u5EA7\u5934\u9CB8\uFF0C\u6E38\u5411\u6DF1\u6E7E\u3002":"\u8DDF\u968F\u91D1\u8272\u822A\u6807\u9760\u8FD1\u5149\u7403\uFF0C\u5728\u516D\u7C73\u5185\u53D1\u51FA\u58F0\u5450\u3002\u96C6\u9F50\u4E03\u6BB5\u56DE\u58F0\uFF0C\u89E3\u9501\u9CB8\u7FA4\u4F34\u6E38\u3002"}</p>
   <div class="stave">${Le.map((a,o)=>`<button class="tone ${e.includes(o)?"lit":""} ${o===t?"selected":""}" data-do="song" data-n="${o}" aria-label="${a.name}">${Xt("diamond",21)}</button>`).join("")}</div>
   ${i?Si("pod","\u9CB8\u7FA4\u4F34\u6E38\u300000:32","play","bright"):`<div class="score-number">${e.length} <em>/ 7</em></div>`}
  </div>
  <div class="lyrics">
    <div class="verse-list">${Le.map((a,o)=>`<button data-do="song" data-n="${o}" class="${e.includes(o)?"lit":""} ${o===t?"selected":""}"><span>${zr(o+1)}</span><strong>${a.name}</strong><span>${Ie[a.region].name}</span>${Xt(e.includes(o)?"note":"diamond",18)}</button>`).join("")}</div>
    <div class="verse-footer">
     <p>${r?n.line:"\u5728"+Ie[n.region].name+"\u5BFB\u627E\u300C"+n.name+"\u300D\u7684\u56DE\u58F0\u3002"}</p>
     <div class="actions">${Si("travel","\u5FEB\u901F\u62B5\u8FBE","fast",r?"":"bright",n.region)}
     ${r?Si("tone","\u91CD\u542C","note","",t):Si("pin","\u6807\u8BB0\u56DE\u58F0","pin","",n.region)}</div>
    </div>
  </div>
 </div>`}var cs=(s,t,e,i=!1)=>`<label class="row"><span>${e}</span><input type="checkbox" role="switch" data-pref="${t}" ${i?"data-invert":""} ${s.prefs[t]!==i?"checked":""}></label>`,hc=(s,t,e,i=0,n=100)=>`<label class="row"><span>${e}</span><input data-pref="${t}" type="range" min="${i}" max="${n}" value="${s.prefs[t]}"><output>${s.prefs[t]}%</output></label>`;function Ob(s){let t=s.record,e=s.prefs.quality;return`<div class="option-panes">
   <section><h4>\u753B\u9762</h4>
    <div class="choices">${Object.entries({auto:"\u81EA\u52A8",low:"\u6D41\u7545",mid:"\u6807\u51C6",high:"\u6781\u81F4"}).map(([i,n])=>`<button data-quality="${i}" aria-pressed="${i===e}">${n}</button>`).join("")}</div>
    <div id="render-stat"></div>
    ${cs(s,"follow","\u8DDF\u968F\u5C0F\u9CB8\u6E38\u52A8")}
    ${cs(s,"head","\u7B2C\u4E00\u89C6\u89D2\u663E\u793A\u9CB8\u5934")}
    ${cs(s,"tilt","\u6E38\u52A8\u65F6\u955C\u5934\u8D77\u4F0F")}
    ${cs(s,"reticle","\u663E\u793A\u4E2D\u5FC3\u70B9")}
    ${cs(s,"quiet","\u6307\u5F15\u9644\u8FD1\u7684\u56DE\u58F0",!0)}
   </section>
   <section><h4>\u58F0\u97F3</h4>
    ${cs(s,"mute","\u5F00\u542F\u58F0\u97F3",!0)}
    ${hc(s,"volume","\u4E3B\u97F3\u91CF")}
    ${hc(s,"music","\u97F3\u4E50")}
    ${hc(s,"env","\u73AF\u5883\u4E0E\u97F3\u6548")}
    <h4>\u63A7\u5236</h4>
    ${hc(s,"look","\u89C6\u89D2\u7075\u654F\u5EA6",30,210)}
    ${cs(s,"invert","\u53CD\u8F6C\u7EB5\u5411\u89C6\u89D2")}
   </section>
 </div>
 <footer class="option-footer">${Si("help","\u64CD\u4F5C\u6307\u5357","help","link")}${Si("credits","\u5236\u4F5C\u4E0E\u8BB8\u53EF",null,"link")}${Si("reset","\u91CD\u7F6E\u65C5\u7A0B",null,"link")}</footer>`}function zb(s){return`<div class="pause-wrap">
   ${Si("resume","\u7EE7\u7EED","play","bright")}
   ${s.guided?Mn("take","\u63A5\u7BA1\u6E38\u52A8","compass"):Mn("tour","\u91CD\u6E29\u5DE1\u6E38","film","T")}
   ${s.free?Mn("head","\u5207\u6362\u89C6\u89D2","eye","V"):""}
   ${Mn("map","\u6D77\u56FE","map","M")}
   ${Mn("atlas","\u751F\u7269\u56FE\u9274","atlas","J")}
   ${Mn("song","\u9CB8\u6B4C\u3000"+s.record.notes.length+" / 7","note")}
   ${Mn("settings","\u8BBE\u7F6E","gear")}
   ${Mn("help","\u64CD\u4F5C\u6307\u5357","help")}
   ${Mn("home","\u8FD4\u56DE\u4E3B\u83DC\u5355","home")}
   <div class="muted">${s.lastSaveOK?"\u65C5\u7A0B\u5DF2\u81EA\u52A8\u4FDD\u5B58\u5728\u672C\u673A":"\u672C\u6B21\u65C5\u7A0B\u672A\u5B58\u6863"}\u3000\xB7\u3000${Math.round(s.record.distance)} m</div>
 </div>`}function kb(){return`<div class="help-page"><div class="keys">${[["W A S D","\u524D\u540E\u5DE6\u53F3\u6E38\u52A8"],["\u62D6\u52A8 / \u65B9\u5411\u952E","\u8F6C\u52A8\u89C6\u89D2"],["\u7A7A\u683C / C","\u4E0A\u6D6E / \u4E0B\u6F5C"],["Shift","\u52A0\u901F\u6E38\u52A8"],["R","\u81EA\u52A8\u524D\u6E38"],["\u53CC\u51FB / L","\u9501\u5B9A\u9F20\u6807"],["E / \u53F3\u952E","\u58F0\u5450\u4E0E\u6536\u96C6\u56DE\u58F0"],["X","\u53D6\u6D88\u822A\u6807\u6216\u5207\u6362\u6307\u5F15"],["M / J","\u6D77\u56FE / \u751F\u7269\u56FE\u9274"],["T / B","\u5DE1\u6E38 / \u6682\u505C\u5DE1\u6E38"],["P / Enter","\u62CD\u7167\u6A21\u5F0F / \u4FDD\u5B58\u7167\u7247"],["H / V","\u9690\u85CF\u754C\u9762 / \u5207\u6362\u89C6\u89D2"],["F / K","\u5168\u5C4F / \u9759\u97F3"],["Esc","\u6682\u505C\u6216\u8FD4\u56DE"]].map(([t,e])=>`<div><kbd>${t}</kbd>${e}</div>`).join("")}</div>
 <p>\u89E6\u5C4F\u65F6\u7528\u5DE6\u4FA7\u6447\u6746\u6E38\u52A8\uFF0C\u62D6\u52A8\u753B\u9762\u8F6C\u5411\u3002\u53F3\u4E0B\u65B9\u63A7\u5236\u4E0A\u6D6E\u548C\u4E0B\u6F5C\uFF0C\u957F\u6309\u53CC\u7BAD\u5934\u52A0\u901F\u3002\u9690\u85CF\u754C\u9762\u540E\uFF0C\u8F7B\u89E6\u753B\u9762\u6062\u590D\u3002</p>
 <p>\u8DDF\u968F\u91D1\u8272\u822A\u6807\u627E\u5230\u5149\u7403\uFF0C\u5728\u516D\u7C73\u5185\u53D1\u51FA\u58F0\u5450\u6765\u6536\u96C6\u56DE\u58F0\u3002\u58F0\u5450\u4E5F\u4F1A\u8BB0\u5F55\u9644\u8FD1\u7684\u751F\u7269\u3002\u6D6E\u5230\u6D77\u9762\u518D\u6309 E \u6216\u8F7B\u89E6\u58F0\u5450\u952E\uFF0C\u53EF\u4EE5\u547C\u5524\u6D77\u8C5A\u3002\u6D77\u56FE\u652F\u6301\u5FEB\u901F\u62B5\u8FBE\u548C\u653E\u7F6E\u822A\u6807\u3002</p>
 <p>\u5DE1\u6E38\u4E2D\u6309\u79FB\u52A8\u952E\u5373\u53EF\u63A5\u7BA1\u3002\u81EA\u7531\u63A2\u7D22\u65F6\u53EF\u6309 V \u5207\u6362\u7B2C\u4E00\u89C6\u89D2\u3001\u8DDF\u968F\u89C6\u89D2\u548C\u7EAF\u51C0\u89C6\u89D2\u3002\u62CD\u7167\u65F6\u6D77\u6C34\u4E0E\u751F\u7269\u4F1A\u6682\u505C\uFF0C\u4ECD\u53EF\u79FB\u52A8\u76F8\u673A\u6216\u6EDA\u52A8\u8C03\u7126\u8DDD\uFF0C\u9000\u51FA\u540E\u56DE\u5230\u62CD\u7167\u524D\u7684\u4F4D\u7F6E\u3002</p></div>`}function Bb(){return`<div class="confirm-reset"><p>\u8FD9\u4F1A\u6E05\u9664\u672C\u673A\u7684\u63A2\u7D22\u4F4D\u7F6E\u3001\u56DE\u58F0\u3001\u56FE\u9274\u548C\u65C5\u7A0B\u8BB0\u5F55\u3002\u58F0\u97F3\u4E0E\u753B\u9762\u8BBE\u7F6E\u5C06\u4FDD\u7559\u3002\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002</p><div class="actions">${Si("back","\u53D6\u6D88","","bright")}${Si("resetConfirm","\u786E\u8BA4\u91CD\u7F6E","","danger")}</div></div>`}var dc=class{constructor(t){this.ui=t,this.g=t.g,this.modal=document.getElementById("modal")}open(t,e){let i=this.g,n=this.modal.dataset.page===t?this.modal.querySelector(".index-list,.verse-list")?.scrollTop:void 0,r={settings:()=>Ob(i),pause:()=>zb(i),help:kb,reset:Bb,credits:()=>`<div class="credits"><pre id="credits-text">${Lb(window.PELAGIA.credits||"\u6B63\u5728\u8BFB\u53D6\u2026")}</pre></div>`,map:()=>Nb(i,e),atlas:()=>Fb(i,e),song:()=>Ub(i,e)};if(t==="map"&&(e=e!=null?Number(e):i.target?.region??(i.mode==="home"?0:i.currentZone)),t==="atlas"&&(e=e||i.record.log.at(-1)||uc[0]),t==="song"&&(e!=null&&i.record.notes.includes(Number(e))&&i.sound.event("note",Number(e)),e=e!=null?Number(e):Math.max(0,Le.findIndex((o,c)=>!i.record.notes.includes(c)))),this.modal.dataset.page=t,this.modal.innerHTML=`<section class="panel ${t}" role="dialog" aria-modal="true" aria-label="${nh[t]?.[0]||Vd.find(o=>o[0]===t)[1]}">${Db(t)}<div class="panel-body">${r[t]()}</div></section>`,this.modal.hidden=!1,document.body.classList.add("modal-on"),this.ui.root.inert=!0,t==="map"&&Gd(this.modal.querySelector("#chart"),i,e),t==="atlas")try{this.guide??=new lc(i.o),this.guide.show(e,this.modal.querySelector("#viewer"))}catch{this.modal.querySelector("#viewer").classList.add("map-pic","place-"+_i[e].area),this.modal.querySelector(".rotate-prompt").hidden=!0}if(t==="credits"&&!window.PELAGIA.credits){let o=document.getElementById("credits-text");fetch("./credits.txt?v="+window.PELAGIA.version).then(c=>{if(!c.ok)throw Error(c.status);return c.text()}).then(c=>o.textContent=window.PELAGIA.credits=c).catch(()=>o.textContent="\u8BFB\u53D6\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u7F51\u7EDC\u8FDE\u63A5\u3002")}t==="settings"&&this.stats();let a=this.modal.querySelector(".index-list,.verse-list");if(a){n!=null&&(a.scrollTop=n);let o=a.querySelector(".selected");o&&o.scrollIntoView({block:"nearest",inline:"nearest"})}this.ui.icons()}stats(){let t=this.g.o,e=this.modal.querySelector("#render-stat");e&&(e.textContent=`${t.width} \xD7 ${t.height}\u3000\xB7\u3000${["\u6D41\u7545","\u6807\u51C6","\u6781\u81F4"][t.quality]}${this.g.fps?"\u3000\xB7\u3000"+this.g.fps+" FPS":""}`)}tick(t){this.g.panel?.kind==="atlas"&&this.guide?.draw(t)}close(){this.modal.hidden=!0,this.modal.dataset.page="",this.modal.replaceChildren(),this.ui.root.inert=!1,document.body.classList.remove("modal-on")}};var on=(s,t,e=s,i="")=>tc(s,t,e,"circle",i),Gb=`<div class="home-shade"></div>
 <div class="home-menu">
   ${Dd}
   <div class="home-actions">
     <button data-do="play" id="start" class="act bright"><span>\u81EA\u7531\u63A2\u7D22</span>${Xt("arrow",22)}</button>
     <button data-do="tour" id="cruise" class="act">${Xt("play",22)}<span>\u6C89\u6D78\u5DE1\u6E38</span><small>01:00</small></button>
     <nav>
       <button data-do="map">${Xt("map",17)}\u6D77\u56FE</button><i></i>
       <button data-do="atlas">${Xt("atlas",17)}\u56FE\u9274</button><i></i>
       <button data-do="song">${Xt("note",17)}\u9CB8\u6B4C</button>
     </nav>
   </div>
 </div>
 <div class="corner">
   ${on("sound","\u58F0\u97F3","sound","K")}${on("settings","\u8BBE\u7F6E","gear")}${on("full","\u5168\u5C4F","full","F")}
 </div>
 <button data-do="help" class="home-help">${Xt("help",18)}\u64CD\u4F5C\u6307\u5357</button>
 <span class="phones">${Xt("headset",18)}\u63A8\u8350\u4F69\u6234\u8033\u673A</span>`,Hd=`<div class="corner">
 ${on("map","\u6D77\u56FE","map","M")}${on("atlas","\u751F\u7269\u56FE\u9274","atlas","J")}
 ${on("photo","\u62CD\u7167","camera","P")}${on("pause","\u6682\u505C","pause","Esc")}
</div>`,Vb=`<div class="top-shade"></div>
 <div class="location">
  <button data-do="map" id="where"></button>
  <div class="depth">
    ${Xt("wave",16)}<span id="depth">0 m</span><i></i>
    <button data-do="song">${Xt("note",16)}<span id="notes">0 / 7</span></button>
  </div>
 </div>
 <div class="heading"><canvas id="bearing"></canvas><i></i></div>
 ${Hd}
 <div id="reticle"></div>
 <div id="destination"><span class="wp"><b></b></span><span id="wpLabel"></span></div>
 <div class="bottom-left">
   <button data-do="auto" id="run">${Xt("fast",18)}<span>\u81EA\u52A8\u524D\u6E38</span><kbd>R</kbd></button>
   <button data-do="waypoint" id="unpin">${Xt("pin",16)}\u53D6\u6D88\u6807\u8BB0<kbd>X</kbd></button>
 </div>
 <button data-do="ping" class="ping">${Xt("sonar",23)}<span id="listen">\u58F0\u5450</span><kbd>E</kbd></button>
 <div id="tutorial">
   <div class="desktop-tips">${Ji("W A S D","\u6E38\u52A8")}${Ji("\u62D6\u52A8","\u8F6C\u5411")}${Ji("\u7A7A\u683C","\u4E0A\u6D6E")}${Ji("C","\u4E0B\u6F5C")}${Ji("Shift","\u52A0\u901F")}${Ji("V","\u89C6\u89D2")}${Ji("H","\u9690\u85CF")}</div>
   <div class="touch-tips">\u5DE6\u4FA7\u6447\u6746\u6E38\u52A8\u3000\xB7\u3000\u6ED1\u52A8\u753B\u9762\u8F6C\u5411</div>
 </div>`,Hb=`<div id="stick"><div id="knob"></div></div>
 <div id="lift-controls">
   <button data-hold="Space" aria-label="\u4E0A\u6D6E">${Xt("up",23)}</button>
   <button data-hold="KeyC" aria-label="\u4E0B\u6F5C">${Xt("down",23)}</button>
   <button data-hold="ShiftLeft" aria-label="\u52A0\u901F">${Xt("fast",24)}</button>
 </div>`,Wb=`<div class="top-shade"></div><div class="tour-title">${Xt("film",23)} <span id="film-title"></span></div>
 ${Hd}
 <div class="film-bar">
  <div class="time-strip">
    <button data-do="tourHold" id="hold" aria-label="\u6682\u505C\u5DE1\u6E38">${Xt("pause",20)}</button>
    <span id="elapsed">00:00</span>
    <div class="time-line">
     <div id="ticks">${Vn.slice(1).map(s=>`<i style="left:${100*s/60}%"></i>`).join("")}</div>
     <input id="seek" type="range" min="0" max="60" value="0" step=".1" aria-label="\u5DE1\u6E38\u8FDB\u5EA6">
    </div>
    <span id="duration">01:00</span>
    <button data-do="take" class="take">\u63A5\u7BA1\u6E38\u52A8 ${Xt("arrow",17)}</button>
  </div>
 </div>`,kr=(s,t,e,i,n,r)=>`<label class="photo-slider"><span>${t}</span><input data-photo="${s}" data-unit="${r}" type="range" min="${e}" max="${i}" step="${n}"><output></output></label>`,qb=`<div class="top-shade"></div>
 <button data-do="photo" class="leave-photo">${Xt("back",20)}\u8FD4\u56DE</button>
 <div class="corner">
   ${on("compose","\u6784\u56FE\u7EBF","compass")}${on("hide","\u9690\u85CF\u754C\u9762","eye","H")}${on("adjust","\u8C03\u6574\u53C2\u6570","gear")}
   <button data-do="capture" class="act bright">${Xt("camera",20)}\u4FDD\u5B58\u7167\u7247</button>
 </div>
 <div class="thirds" hidden><i></i><i></i></div>
 <div class="camera-menu">
    <div class="camera-title">\u76F8\u673A<button data-do="clearPhoto">\u590D\u4F4D</button></div>
    ${kr("fov","\u89C6\u91CE",23,94,1,"\xB0")}
    ${kr("roll","\u503E\u659C",-45,45,1,"\xB0")}
    ${kr("exposure","\u66DD\u5149",38,195,1,"%")}
    ${kr("aperture","\u865A\u5316",0,100,1,"%")}
    ${kr("focus","\u7126\u70B9",.5,42,.5,"m")}
    <div class="choices filters">${["\u539F\u8272","\u6696\u9633","\u51B7\u8C03","\u9ED1\u767D"].map((s,t)=>`<button data-fx="${t}">${s}</button>`).join("")}</div>
 </div>
 <div class="photo-hint">${Ji("W A S D","\u53D6\u666F")}${Ji("\u6EDA\u8F6E","\u53D8\u7126")}${Ji("Enter","\u62CD\u7167")}</div>`,Wd=`<div id="ui">
 <div class="screen home-screen">${Gb}</div>
 <div class="screen hud">${Vb}</div>
 <div class="screen tour">${Wb}</div>
 <div class="screen mobile">${Hb}</div>
 <div class="screen photo-mode">${qb}</div>
 <div id="chapter"></div>
 <div id="notification"></div>
</div>
<div id="modal" hidden></div>
<div id="announcement" aria-live="polite"></div>
<div id="transition"></div>
<div id="shutter"></div>`;var he=s=>document.getElementById(s),fc=s=>document.querySelectorAll(s);function wn(s,t){s.textContent!==t&&(s.textContent=t)}function Bs(s,t){s.hidden===t&&(s.hidden=!t)}function sh(s,t="appear"){s.classList.remove(t),s.offsetWidth,s.classList.add(t)}var pc=class{constructor(t){this.g=t,document.body.insertAdjacentHTML("beforeend",Wd),this.root=he("ui"),this.menus=new dc(this),this.preview=new Image,this.preview.decoding="async",this.preview.fetchPriority="low",this.preview.src=window.PELAGIA.files["places.webp"],this.preview.decode?.().catch(()=>{}),this.info=he("announcement"),this.toast=he("notification"),this.chapter=he("chapter"),this.arrow=he("destination"),this.label=he("wpLabel"),this.projected=K(),this.heading=he("bearing").getContext("2d"),this.timeouts=new Map,matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),document.addEventListener("fullscreenchange",()=>this.icons()),document.addEventListener("click",i=>this.click(i)),document.addEventListener("input",i=>this.change(i)),document.addEventListener("keydown",i=>{if(i.code!=="Tab"||!t.panel)return;let n=Array.from(he("modal").querySelectorAll("button,input")).filter(a=>!!a.offsetWidth),r=n.indexOf(document.activeElement);(r===-1||i.shiftKey&&r===0||!i.shiftKey&&r===n.length-1)&&(i.preventDefault(),n[i.shiftKey?n.length-1:0]?.focus())}),document.addEventListener("pointerdown",i=>{!t.hud&&i.pointerType==="touch"&&i.target===t.o.canvas&&t.action("hide")}),document.addEventListener("change",i=>{i.target.type==="range"&&(i.target.id==="seek"&&t.finishSeek(),i.target.blur())});let e=he("seek");e.addEventListener("pointerdown",()=>{t.scrubbing=!0,t.touch()});for(let i of["pointerup","pointercancel","blur"])e.addEventListener(i,()=>{t.finishSeek(),e.blur()});addEventListener("blur",()=>t.finishSeek())}click(t){let e=this.g;if(t.target===he("modal")){e.action("back");return}let i=t.target.closest("button");if(!i||i.disabled)return;t.detail&&i.blur();let{do:n,n:r,quality:a,fx:o}=i.dataset;if(n!=="sound"&&n!=="back"&&e.sound.start(),a){e.setPref("quality",a),this.menus.stats(),fc("[data-quality]").forEach(c=>c.setAttribute("aria-pressed",c===i));return}if(o!=null&&e.photo){e.photo.fx=Number(o),this.syncPhoto(e.photo);return}if(["map","pause","settings","help","atlas","credits"].includes(n)&&r==null&&e.sound.event("open"),n==="tone"){e.sound.event("note",Number(r));return}if(n==="compose"){let c=document.querySelector(".thirds");c.hidden=!c.hidden,i.classList.toggle("on",!c.hidden);return}if(n==="adjust"){let c=document.querySelector(".camera-menu");c.hidden=!c.hidden,i.classList.toggle("on",!c.hidden);return}if(n==="clearPhoto"&&e.photo){Object.assign(e.photo,{exposure:100,fov:e.photo.hold.camera[6]||65,aperture:0,focus:7,roll:0,fx:0}),this.syncPhoto(e.photo);return}n&&e.action(n,r)}change(t){let e=t.target,{photo:i,pref:n}=e.dataset,r=this.g;if(e.id==="seek")r.seek(e.value,!0);else if(i&&r.photo)r.photo[i]=Number(e.value),this.syncPhoto(r.photo);else if(n){let a=e.type==="checkbox"?e.checked!==e.hasAttribute("data-invert"):+e.value;e.type==="range"&&(e.nextElementSibling.textContent=a+"%"),r.sound.start(),r.setPref(n,a)}}icons(){let t=this.g;for(let[e,i,n]of[["sound",t.prefs.mute?"mute":"sound",t.prefs.mute?"\u5F00\u542F\u58F0\u97F3":"\u9759\u97F3"],["full",document.fullscreenElement?"shrink":"full",document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F"]])for(let r of fc('button[data-do="'+e+'"]'))r.innerHTML=Xt(i),r.ariaLabel=n,r.dataset.hint=n+" \xB7 "+(e==="sound"?"K":"F");Bs(he("reticle"),t.prefs.reticle)}open(t,e){this.menus.open(t,e)}close(){this.menus.close()}panelTick(t){this.menus.tick(t)}mode(){let t=this.g;if(document.body.dataset.mode=t.mode,this.updateHUD(),t.mode==="home"&&wn(he("start").firstElementChild,t.record.last?"\u7EE7\u7EED\u63A2\u7D22":"\u81EA\u7531\u63A2\u7D22"),t.mode==="photo"){let e=innerWidth<850||innerHeight<540;document.querySelector(".photo-mode .camera-menu").hidden=e,document.querySelector('[data-do="adjust"]').classList.toggle("on",!e),this.syncPhoto(t.photo)}if(t.guided){wn(he("film-title"),t.mode==="tour"?"\u6C89\u6D78\u5DE1\u6E38":"\u9CB8\u7FA4\u4F34\u6E38");let e=t.mode==="tour"?60:32;he("seek").max=e,he("duration").textContent=Fr(e),Bs(he("ticks"),t.mode==="tour"),this.tourButtons()}this.icons()}tourButtons(){let t=he("hold");t.innerHTML=Xt(this.g.tourPaused?"play":"pause"),t.ariaLabel=this.g.tourPaused?"\u7EE7\u7EED\u5DE1\u6E38":"\u6682\u505C\u5DE1\u6E38"}updateHUD(){document.body.classList.toggle("clean",!this.g.hud),this.g.hud||this.clearNotes()}hideIn(t,e){clearTimeout(this.timeouts.get(t)),sh(t),e>0&&this.timeouts.set(t,setTimeout(()=>t.classList.remove("appear"),e*1e3))}clearNotes(){for(let[t,e]of this.timeouts)clearTimeout(e),t.classList.remove("appear");this.timeouts.clear()}notice(t,e=3.2){this.info.textContent=t,this.hideIn(this.info,e)}note(t){this.toast.textContent=t,this.hideIn(this.toast,2.65)}teach(){this.hideIn(he("tutorial"),7.7)}enterWater(){sh(he("transition"),"dive")}flash(){sh(he("shutter"),"flash")}discovered(t){this.toast.innerHTML=Xt("atlas",19)+"<span>\u65B0\u8BB0\u5F55\u3000"+t.slice(0,3).join(" \xB7 ")+(t.length>3?" \u7B49 "+t.length+" \u79CD":"")+"</span>",this.hideIn(this.toast,3.2)}collect(t){let e=Le[t];this.chapter.innerHTML=`<small>${Xt("note",18)}\u3000\u56DE\u58F0\u3000${this.g.record.notes.length} / 7</small><strong>${e.name}</strong><span>${e.line}</span>`,this.hideIn(this.chapter,3.67)}discoverRegion(t){let e=Ie[t];this.chapter.innerHTML=`<small>${e.en}</small><strong>${e.name}</strong>`,this.hideIn(this.chapter,2.9)}zone(t){wn(he("where"),Ie[t]?.name||"\u8FDC\u6D77")}resize(){let t=this.heading.canvas,e=Math.max(1,Math.min(innerWidth/1980,innerHeight/1110,2.5));document.documentElement.style.setProperty("--ui-scale",e.toFixed(4));let i=this.width=this.root.clientWidth||innerWidth,n=this.height=this.root.clientHeight||innerHeight,r=Math.min((devicePixelRatio||1)*innerWidth/i,2);this.ratio=r,this.cw=zt(i*.25,166,348),t.width=this.cw*r,t.height=34*r,this.lastYaw=-5e3}bearing(t){if(re(t-this.lastYaw)<.058)return;this.lastYaw=t;let e=this.heading,i=this.cw,n=i/100;e.setTransform(this.ratio,0,0,this.ratio,0,0),e.clearRect(0,0,i,34),e.fillStyle="#fff",e.textAlign="center",e.textBaseline="middle",e.font="12px Pelagia, Georgia, serif";let r=Math.round(t/5);for(let a=r-11;a<=r+11;a++){let o=i/2+(a*5-t)*n,c=Math.round(o)+.5;e.globalAlpha=(1-Math.pow(zt(re(2*o/i-1),0,1),2))*(a%9===0?.98:a%3===0?.86:.54),e.fillRect(c,a%9===0?16:a%3===0?19:22,1,a%9===0?11:a%3===0?8:5),a%9===0&&e.fillText(["N","NE","E","SE","S","SW","W","NW"][(a/9%8+8)%8],c,8)}}track(){let t=this.g,e=t.waypoint,i=this.arrow;if(!e){Bs(i,!1);return}let n=t.o.cam.position,[r,a,o]=e.pos,c=r-n.x,l=a-n.y,h=o-n.z,f=t.pilot.pos,u=Math.hypot(r-f.x,a-f.y,o-f.z);if(u<2.1){Bs(i,!1);return}let p=this.width,b=this.height,y=this.projected.set(r,a,o).applyMatrix4(t.o.cam.matrixWorldInverse),m=Oo(y.x,-y.z),d=Math.min(125,b*.275),g=p*.5-Math.min(82,p*.198),_=b*.5-d,x,M;y.z>-.05?(x=Math.sign(m||1)*g*3,M=-y.y/ne(.1,y.length())*_*2):(y.applyMatrix4(t.o.cam.projectionMatrix),x=p*.5*y.x,M=-b*.5*y.y);let T=ne(re(x)/g,re(M)/_),v=T>1;v&&(x/=T,M/=T);let S=u<=6.25&&e.note!=null&&!t.o.lastAir;i.style.transform="translate3d("+Math.round(p/2+x)+"px,"+Math.round(b/2+M)+"px,0)",i.classList.toggle("off",v),v&&i.style.setProperty("--angle",Oo(M,x)+Math.PI/2+"rad"),i.classList.toggle("near",S),i.classList.toggle("custom",!e.auto),wn(this.label,S?"\u53D1\u51FA\u58F0\u5450":e.name+"\u3000"+Math.round(u)+" m"),Bs(i,!0)}tick(){let t=this.g;if(!t.hud)return;if(t.guided){wn(he("elapsed"),Fr(t.t));let i=he("seek");t.scrubbing||(i.value=t.t),i.style.setProperty("--progress",Math.min(100,100*t.t/i.max)+"%");return}if(!t.free)return;this.zone(t.o.lastAir?t.zone===11?11:5:t.zone===5?-1:t.zone),wn(he("depth"),Math.max(0,-t.pose[1]).toFixed(1)+" m"),wn(he("notes"),t.record.notes.length+" / 7");let e=t.near>=0;wn(he("listen"),t.o.lastAir?t.dolphins.active?"\u6D77\u8C5A\u4F34\u6E38":"\u547C\u5524\u6D77\u8C5A":e?"\u6536\u96C6\u56DE\u58F0":"\u58F0\u5450"),he("listen").parentElement.classList.toggle("near",e),he("listen").parentElement.classList.toggle("cool",t.o.lastAir?t.dolphins.active:t.now-t.pulseAt<1.55&&!e),wn(he("run").querySelector("span"),t.auto?"\u505C\u6B62\u524D\u6E38":"\u81EA\u52A8\u524D\u6E38"),he("run").classList.toggle("on",t.auto),Bs(he("unpin"),!!t.target),this.bearing(t.pose[3]),this.track()}syncPhoto(t){for(let e of fc("[data-photo]")){let i=t[e.dataset.photo];e.value=Math.round(i*10)/10,e.nextElementSibling.textContent=e.value+e.dataset.unit}for(let e of fc("[data-fx]"))e.setAttribute("aria-pressed",Number(e.dataset.fx)===t.fx)}};var mc=class{constructor(t,e=zd()){this.o=t,this.record=e,this.prefs=e.prefs,this.lights=new ac(t),this.lights.collected=new Set(e.notes),t.parts.push(this.lights),this.sound=new cc(this.prefs),this.dolphins=t.fauna.visitors=new sc(t,this.sound),this.mode="home",this.panel=null,this.auto=!1,this.now=0,this.t=0,this.cut=!0,this.pulseAt=-100,this.history=[],this.scrubbing=!1,this.zone=-1,this.target=null,this.hud=!0,this.tourPaused=!1,this.wanderX=0,this.wanderY=0,this.idle=0,this.travelled=0,this.bufferSave=0,this.lastSaveOK=!0,this.active=!0,this.pending=null,this.frameDur=[],this.frameMark=0,this.fps=0,this.nextFrame=0,this.pilot=new Ur(t.reef.solids),this.follow=new ic(t),this.pilot.place(ks(0)),this.pose=Lr(0),this.ui=new pc(this),this.input=new ec(this),this.quality(),this.sound.prime(),this.ui.mode(),this.apply(),this.paint(0),addEventListener("resize",()=>this.resize()),addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{this.lastTime=null,this.active=!document.hidden,this.input.clear(),this.active||this.save(),this.sound.visible(!this.active)}),t.canvas.addEventListener("webglcontextlost",i=>{i.preventDefault(),this.save(),this.active=!1,this.ui.notice("\u56FE\u5F62\u8BBE\u5907\u5DF2\u6682\u505C\uFF0C\u6B63\u5728\u6062\u590D\u753B\u9762\u2026",0)}),t.canvas.addEventListener("webglcontextrestored",()=>{this.save(),location.reload()})}get guided(){return this.mode==="tour"||this.mode==="pod"}get currentZone(){if(this.free&&this.zone>=0)return this.zone;if(this.mode==="pod")return 8;let t=Vo(this.o.cam.position);return t>=0?t:this.guided?Math.max(0,Vn.filter(e=>this.t>=e).length-1):0}get free(){return this.mode==="free"}get waypoint(){let t=this.pilot.pos,e=this.target;if(e)if(e.note!=null&&this.record.notes.includes(e.note))this.target=null;else return e;if(this.prefs.quiet)return null;let[i,n]=Or(t,this.record);if(i<0)return null;let r=Le[i];return{pos:r.pos,name:r.name,note:i,region:r.region,auto:!0}}get near(){let[t,e]=Or(this.pilot.pos,this.record);return t>=0&&e<6.25?t:-1}quality(){let t=this.o,e=this.prefs.quality,i=matchMedia("(pointer:coarse)").matches;t.quality=e==="auto"?t.strong?2:i||t.software?0:1:{low:0,mid:1,high:2}[e],t.scale=e==="auto"&&t.software?.61:1,t.aa=e==="high"||e==="auto"&&t.strong,this.resize(),this.frameDur=[],this.warm=1.6}resize(){this.o.setSize(innerWidth,innerHeight),this.ui?.resize(),this.dirty=!0}apply(){this.sound.apply(),this.o.g.uGlow.value=0,this.ui.icons()}setPref(t,e){this.prefs[t]=e,t==="quality"&&this.quality(),this.apply(),this.dirty=!0,this.save()}save(){this.free&&!this.pending&&(this.record.last=this.pilot.state());let t=kd(this.record);!t&&this.lastSaveOK&&this.ui.notice("\u6B64\u6D4F\u89C8\u5668\u672A\u5F00\u653E\u672C\u5730\u5B58\u50A8\uFF0C\u672C\u6B21\u8FDB\u5EA6\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559\u3002",5),this.lastSaveOK=t}touch(){this.idle=0,document.body.classList.remove("idle")}turn(t,e){this.panel||this.mode==="home"||(this.guided?(this.wanderX=zt(this.wanderX+t,-2.95,2.95),this.wanderY=zt(this.wanderY+e,-1.34,1.34)):this.pilot.look(t,e),this.touch())}modeTo(t){document.exitPointerLock?.(),this.dolphins.stop(),this.mode=t,this.auto=!1,this.hud=!0,this.tourPaused=!1,this.wanderX=0,this.wanderY=0,this.pending=null,this.input.clear(),this.panel=null,this.history.length=0,this.zone=-1,this.scrubbing=!1,this.pendingFinal=null,this.nearEdge=!1,this.ui.close(),this.ui.mode(),this.ui.clearNotes(),this.touch(),this.dirty=!0}travel(t){let e=typeof t=="number"?Ie[t].to:t;this.modeTo("free"),this.pilot.place(e),this.pose=this.pilot.pose(this.prefs),this.o.g.uPulse.value.w=-101,this.pulseAt=-100,this.cut=!0,this.target=null,this.playTime=0,this.ui.enterWater(),this.paint(0),this.discover(),this.save()}start(t){if(this.sound.start(),t==="tour"||t==="pod")this.save(),this.modeTo(t),this.target=null,this.t=0,this.now=0,this.cut=!0,this.pulseAt=-100,this.pose=t==="tour"?ks(0):Bl(0),this.sound.seek(t==="tour"?0:38),t==="pod"&&(this.sound.event("complete"),this.sound.event("whale"),this.record.complete=!0,this.save()),this.ui.enterWater(),this.paint(0);else{let e=!this.record.last;this.travel(t==="new"||e?0:this.record.last),this.ui.teach()}}takeOver(){if(!this.guided)return;let t=this.pose.slice();this.modeTo("free"),this.pilot.place(t),this.playTime=0,this.cut=!1,this.discover(),this.save(),this.ui.note("\u5DF2\u8FDB\u5165\u81EA\u7531\u63A2\u7D22"),this.ui.teach()}toHome(){this.mode==="photo"&&this.endPhoto(),this.save(),this.modeTo("home"),this.t=0,this.now=0,this.pulseAt=-100,this.cut=!0,this.pose=Lr(0),this.ui.enterWater(),this.paint(0)}open(t,e){this.mode==="photo"&&this.endPhoto(),this.input.clear(),document.exitPointerLock?.();let i=n=>["atlas","map","song"].includes(n);if(this.panel&&t!==this.panel.kind&&!(i(t)&&i(this.panel.kind))){let n=this.history.findIndex(r=>r.kind===t);n<0?this.history.push(this.panel):this.history.length=n}t==="song"&&(this.pendingFinal=null),this.scrubbing=!1,this.panel={kind:t,selection:e},this.touch(),this.ui.open(t,e),this.save()}close(t=!1){if(this.panel){if(!t&&this.history.length){this.panel=this.history.pop(),this.ui.open(this.panel.kind,this.panel.selection),this.touch();return}this.panel=null,this.history.length=0,this.guided&&!this.tourPaused&&this.syncMusic(),this.ui.close(),this.touch(),this.input.clear(),this.lastTime=null}}selectTarget(t,e=null){this.free||(this.guided?this.takeOver():this.travel(this.record.last||0));let i=e!==null?Le[e]:null,n=Ie[t],r=i&&!this.record.notes.includes(e);this.target={region:t,note:r?e:null,pos:r?i.pos:n.to.slice(0,3),name:r?i.name:n.name},this.close(!0),this.ui.note("\u5DF2\u6807\u8BB0\u3000"+this.target.name)}clearSave(){let t=this.prefs;this.record=oc({prefs:t}),this.prefs=this.record.prefs,this.sound.prefs=this.prefs,this.lights.collected.clear(),this.target=null,this.modeTo("home"),this.t=this.now=0,this.pulseAt=-100,this.cut=!0,this.pose=Lr(0),this.save(),this.ui.note("\u65B0\u65C5\u7A0B\u5DF2\u51C6\u5907\u597D")}syncMusic(){this.sound.seek(this.t+(this.mode==="pod"?38:0))}sampleTour(){this.pose=this.mode==="tour"?ks(this.t):Bl(this.t),this.pose[3]+=this.wanderX/ei,this.pose[4]=zt(this.pose[4]+this.wanderY/ei,-88,88),this.prefs.tilt||(this.pose[5]=0)}seek(t,e=!1){this.guided&&(this.t=this.now=zt(Number(t),0,this.mode==="tour"?60:32),this.wanderX=this.wanderY=0,this.cut=!0,this.scrubbing=e,this.sampleTour(),!e&&!this.tourPaused&&this.syncMusic(),this.touch())}finishSeek(){this.scrubbing&&(this.scrubbing=!1,this.guided&&!this.tourPaused&&this.syncMusic(),this.touch())}action(t,e){if(t==="full"){document.fullscreenElement?document.exitFullscreen?.().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.ui.note("\u5F53\u524D\u6D4F\u89C8\u5668\u9650\u5236\u4E86\u5168\u5C4F\u6A21\u5F0F")):this.ui.note("\u53EF\u4F7F\u7528\u6D4F\u89C8\u5668\u7684\u5168\u5C4F\u529F\u80FD"),this.ui.icons();return}if(t==="back"){if(this.panel){this.close();return}if(!this.hud){this.hud=!0,this.ui.updateHUD();return}if(this.mode==="photo"){this.endPhoto();return}if(this.mode==="home"){this.open("settings");return}this.open("pause");return}if(t==="sound"){this.sound.start(),this.setPref("mute",!this.prefs.mute),this.panel?.kind==="settings"&&this.ui.open("settings");return}if(["play","new","tour","pod"].includes(t)){if(t==="pod"&&this.record.notes.length!==Le.length)return;if(t==="tour"&&this.mode==="tour"&&!this.panel){this.takeOver();return}this.mode==="photo"&&this.endPhoto(),this.start(t);return}if(t==="home"){this.toHome();return}if(t==="resume"){this.close(!0);return}if(t==="take"){this.close(!0),this.takeOver();return}if(t==="jump"){(!this.guided||this.panel&&this.mode==="pod")&&this.start("tour"),this.close(!0),this.seek(e);return}if(t==="tourHold"&&this.guided){this.tourPaused=!this.tourPaused,this.tourPaused||this.syncMusic(),this.ui.tourButtons(),this.touch();return}if(t==="travel"){this.mode==="photo"&&this.endPhoto(),this.sound.start(),this.travel(+e);return}if(t==="pin"){let i=as(+e);this.selectTarget(+e,i===-1?null:i);return}if(t==="resetConfirm"){this.clearSave();return}if(t==="head"){this.free?(this.prefs.follow?(this.prefs.follow=!1,this.prefs.head=!1):this.prefs.head?this.prefs.follow=!0:this.prefs.head=!0,this.ui.note(this.prefs.follow?"\u8DDF\u968F\u89C6\u89D2":this.prefs.head?"\u7B2C\u4E00\u89C6\u89D2":"\u7EAF\u51C0\u89C6\u89D2"),this.dirty=!0,this.apply(),this.save(),this.panel?.kind==="pause"&&this.close(!0)):(this.guided||this.mode==="home")&&this.setPref("head",!this.prefs.head);return}if(["map","atlas","song","settings","help","pause","reset","credits"].includes(t)){this.panel?.kind===t&&e==null?this.close():this.open(t,e);return}if(!(this.panel||this.mode==="home")){if(t==="hide"){this.hud=!this.hud,this.ui.updateHUD(),this.touch();return}if(t==="photo"){this.mode==="photo"?this.endPhoto():this.beginPhoto();return}if(t==="capture"&&this.mode==="photo"){this.capture();return}if(t==="lock"&&!this.guided){this.input.lock();return}if(t==="waypoint"){this.target?(this.target=null,this.ui.note("\u822A\u6807\u5DF2\u53D6\u6D88")):(this.setPref("quiet",!this.prefs.quiet),this.ui.note(this.prefs.quiet?"\u56DE\u58F0\u6307\u5F15\u5DF2\u9690\u85CF":"\u56DE\u58F0\u6307\u5F15\u5DF2\u5F00\u542F"));return}if(t==="auto"){this.guided&&this.takeOver(),this.auto=!this.auto,this.ui.note(this.auto?"\u81EA\u52A8\u524D\u6E38\u5DF2\u5F00\u542F":"\u5DF2\u505C\u6B62\u81EA\u52A8\u524D\u6E38");return}t==="ping"&&(this.guided&&this.takeOver(),this.free&&this.ping())}}ping(){if(this.o.lastAir){if(this.dolphins.active){this.ui.note("\u6D77\u8C5A\u8FD8\u5728\u9644\u8FD1");return}this.dolphins.call(this.pilot,this.now)?this.ui.note("\u524D\u65B9\u4F20\u6765\u6D77\u8C5A\u7684\u56DE\u5E94"):this.ui.note("\u8BF7\u9762\u5411\u5F00\u9614\u6D77\u9762\u547C\u5524\u6D77\u8C5A");return}let t=this.near;if(this.now-this.pulseAt<1.55&&t===-1){this.ui.note("\u7B49\u5F85\u56DE\u58F0\u8FD4\u56DE\u2026");return}this.pulseAt=this.now,this.o.g.uPulse.value.set(...this.pilot.pos.toArray(),0),this.sound.event("ping");let e=new Map;for(let n of this.o.fauna.seen)n.d<Math.max(15.5,n.size*2.3)&&(!e.has(n.id)||n.d<e.get(n.id).d)&&e.set(n.id,n);let i=[];for(let[n,r]of e)this.record.log.includes(n)||(i.push(_i[n].title),this.record.log.push(n)),this.o.fauna.highlights[n]=.86;if(t!==-1&&this.collect(t),i.length)this.sound.event("found"),this.ui.discovered(i),this.save();else if(t===-1){let[n,r]=Or(this.pilot.pos,this.record),a=n>=0&&r<65?"\u6700\u8FD1\u7684\u56DE\u58F0\u3000"+Math.round(r)+" m":e.size?"\u5DF2\u8BB0\u5F55\u9644\u8FD1\u7684\u751F\u7269":"\u9760\u8FD1\u751F\u7269\u540E\u518D\u6B21\u8046\u542C";this.ui.note(a)}}collect(t){t<0||this.record.notes.includes(t)||(this.record.notes.push(t),this.lights.collected.add(t),this.lights.animate(t),this.sound.event("note",t),this.save(),this.ui.collect(t),this.record.notes.length===Le.length&&(this.pendingFinal=3.66))}discover(){let t=Vo(this.pilot.pos);t!==this.zone?(this.zone=t,t>=0&&!this.record.visited.includes(t)&&(this.record.visited.push(t),this.record.visited.length>1&&this.ui.discoverRegion(t),this.save()),this.ui.zone(t)):t===-1&&this.ui.zone(-1)}beginPhoto(){this.input.clear(),this.auto=!1;let t={mode:this.mode,pose:this.pose.slice(),hud:this.hud,camera:this.cameraPose.slice(),pilot:this.pilot,follow:this.follow.calf.visible};this.photo={hold:t,fov:t.camera[6]||65,exposure:100,aperture:0,focus:7,fx:0,roll:0},this.pilot=new Ur(this.o.reef.solids),this.pilot.place(t.camera),this.pose=t.camera.slice(),this.mode="photo",this.hud=!0,this.ui.mode(),this.ui.clearNotes(),this.touch(),this.o.g.uPulse.value.w=-100,this.paint(0)}endPhoto(){let t=this.photo.hold;this.mode=t.mode,this.hud=t.hud,this.pilot=t.pilot,this.pose=t.pose,this.o.g.uExposure.value=1;let e=this.o.post.params;e.uAperture.value=0,e.uPhotoFX.value=0,this.input.clear(),this.ui.mode(),this.touch(),this.cut=!0,this.photo=null,this.paint(0),this.guided&&!this.tourPaused&&this.syncMusic()}async capture(){if(this.shooting||this.mode!=="photo")return;this.shooting=!0;let t=this.o,e={q:t.quality,aa:t.aa};try{let i=innerWidth,n=innerHeight,r=matchMedia("(pointer:coarse)").matches,a=Math.min(r?2160:3840,t.maxTextureSize);if(t.quality=2,t.aa=!1,t.setSize(i,n,a/Math.max(i,n)),!r&&t.strong&&t.hdr){let f=new rc(t,4);try{f.frame(()=>this.paint(0))}finally{f.dispose()}}else this.paint(0);let o=new Promise((f,u)=>t.canvas.toBlob(p=>p?f(p):u(Error()),"image/png"));this.sound.event("photo"),this.ui.flash();let c=await o,l=URL.createObjectURL(c),h=document.createElement("a");h.download="\u9CB8\u9014_"+(Ie[Vo(t.cam.position)]?.name||"\u8FDC\u6D77")+"_"+Date.now()+".png",h.href=l,document.body.append(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(l),6e4),this.ui.note("\u7167\u7247\u5DF2\u5BFC\u51FA\u3000"+a+" px")}catch{this.ui.note("\u7167\u7247\u5BFC\u51FA\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u4E0B\u8F7D\u6743\u9650")}finally{t.quality=e.q,t.aa=e.aa,this.resize(),this.paint(0),this.shooting=!1}}frame(t){let e=zt((t-(this.lastTime??t))/1e3,0,.12);if(this.lastTime=t,!this.active||this.shooting)return;let i=this.input.read();if(this.sound.update(e,this),this.idle+=e,this.panel){this.dirty&&(this.paint(0),this.dirty=!1),this.ui.panelTick(t);return}if(this.idle>2.5&&!this.tourPaused&&document.body.classList.add("idle"),this.adaptive(e),!this.tourPaused&&!this.scrubbing&&this.mode!=="photo"&&(this.now+=e,this.t+=e),this.mode==="home")this.pose=Lr(this.t);else if(this.guided){if(this.idle>1.29&&(this.wanderX=xi(this.wanderX,0,2.3,e),this.wanderY=xi(this.wanderY,0,2.3,e)),this.sampleTour(),!this.scrubbing&&!this.tourPaused&&this.t>=(this.mode==="tour"?60:32)){let n=this.mode==="pod";this.takeOver(),n?this.ui.notice("\u4E03\u6BB5\u9CB8\u6B4C\u5DF2\u6C47\u6210\u5B8C\u6574\u65CB\u5F8B\uFF0C\u968F\u65F6\u53EF\u4ECE\u300C\u9CB8\u6B4C\u300D\u91CD\u6E29\u3002",6):this.ui.note(document.body.classList.contains("touch")?"\u5DE1\u6E38\u7ED3\u675F\u3000\u5411\u4E0B\u6E38\u52A8\u6216\u6253\u5F00\u6D77\u56FE":"\u5DE1\u6E38\u7ED3\u675F\u3000\u6309 C \u4E0B\u6F5C\uFF0C\u6216\u6309 M \u6253\u5F00\u6D77\u56FE")}}else if(this.mode==="photo"){this.pilot.step(i,e,this.now,this.prefs,!0),this.pose=this.pilot.pose(this.prefs,!0),this.pose[5]=this.photo.roll,this.pose[6]=this.photo.fov;let n=this.o.post.params;this.o.g.uExposure.value=this.photo.exposure/100,n.uAperture.value=this.photo.aperture/100,n.uFocus.value=this.photo.focus,n.uPhotoFX.value=this.photo.fx}else{this.playTime=(this.playTime||0)+e,this.record.distance+=this.pilot.step(i,e,this.now,this.prefs),this.record.seconds+=e,this.pose=this.pilot.pose(this.prefs),this.discover(),this.bufferSave+=e,this.bufferSave>3&&(this.bufferSave=0,this.save()),this.pilot.edge&&!this.nearEdge&&this.ui.notice("\u5DF2\u5230\u8FDC\u6D77\u8FB9\u7F18\uFF0C\u8BF7\u8F6C\u5411\u6216\u6253\u5F00\u6D77\u56FE\u8FD4\u56DE\u3002",4),this.nearEdge=this.pilot.edge;let[n,r]=Or(this.pilot.pos,this.record);if(n>=0&&r<2.63&&this.collect(n),this.target&&this.target.note===null){let[a,o,c]=this.target.pos,l=this.pilot.pos;Math.hypot(a-l.x,o-l.y,c-l.z)<5&&(this.target=null,this.ui.note("\u5DF2\u62B5\u8FBE\u822A\u6807"))}this.pendingFinal!=null&&(this.pendingFinal-=e)<=0&&(this.pendingFinal=null,this.record.notes.length===Le.length&&this.open("song"))}this.paint(e),this.ui.tick()}paint(t){let e=this.o,i=this.free&&this.prefs.follow;e.rider.enabled=this.prefs.head&&(this.mode==="tour"||this.free&&!i),e.listener=i?this.pilot.pos:null,!i&&this.mode!=="photo"&&this.follow.disable(),this.mode==="photo"&&(this.follow.calf.visible=this.photo.hold.follow&&this.pilot.pos.distanceTo(this.follow.pivot)>.68),this.cameraPose=i?this.follow.view(this,t):this.pose,this.lights.active=this.free&&this.hud,e.g.uSwim.value=this.free?this.pilot.surge:0;let n=this.now-this.pulseAt;e.g.uPulse.value.w=n>=0&&n<2.38&&this.free?n*17.2:-100;for(let r of Object.keys(e.fauna.highlights))e.fauna.highlights[r]=this.free?(1-Rt(.7,2.6,n))*.43:0;e.setView(this.cameraPose),e.render(this.now,t,this.cut),this.cut=!1}adaptive(t){if(t<=0||this.panel)return;if(this.warm>0){this.warm-=t;return}if(this.frameDur.push(t),this.frameDur.length<55)return;let e=this.frameDur.sort((n,r)=>n-r);if(this.fps=Math.round(1/e[27]),this.frameDur.length=0,this.prefs.quality!=="auto"||this.fps>36)return;let i=this.o;if(i.aa)i.aa=!1;else if(i.quality>0)i.quality--;else if(i.scale>.58)i.scale=ne(.56,i.scale*.81);else return;this.resize(),this.warm=.76}};var Vs=document.getElementById("loading"),qd=document.getElementById("message");function Gs(s,t){document.getElementById("progress").style.transform="scaleX("+s+")",qd.textContent=t+"\u3000"+Math.round(s*100)+"%"}var gc=()=>new Promise(s=>requestAnimationFrame(s));async function Xb(){document.getElementById("symbol").innerHTML=Nr;let s=document.getElementById("sea");if(!window.WebGL2RenderingContext||!s.getContext("webgl2",{alpha:!1,antialias:!1,powerPreference:"high-performance"}))throw Error("webgl");let t=await md(l=>Gs(.02+l*.59,"\u6F5C\u5165\u6D77\u6D0B"));Gs(.64,"\u6784\u7B51\u73CA\u745A\u7901"),await gc();let e=new $o(s,t),i=new Ho(e),n=new jo(e,i),r=Ed(e,i,n);bd(e,i,n),_d(e,i,n,r),e.reef=r;let a=new Zo(e);e.parts.push(i,new Qo(e)),Gs(.78,"\u5524\u9192\u9C7C\u7FA4"),await gc(),e.fauna=new Xo(e),e.parts.push(e.fauna,a),e.parts.push(new zo(e)),e.parts.push(new zs(e)),gd(e),e.rider=new Bo(e),e.rider.enabled=!1,e.parts.push(e.rider),Gs(.86,"\u70B9\u4EAE\u6D77\u5E95"),await gc();let o=new mc(e);Gs(.98,"\u8046\u542C\u9CB8\u6B4C"),await gc(),await Promise.race([document.fonts.ready,new Promise(l=>setTimeout(l,1440))]),Gs(1,"\u51C6\u5907\u5C31\u7EEA"),document.body.classList.add("ready"),Vs.addEventListener("transitionend",l=>{l.target===Vs&&Vs.remove()}),setTimeout(()=>Vs.remove(),1600);function c(l){o.frame(l),requestAnimationFrame(c)}requestAnimationFrame(c)}Xb().catch(s=>{console.error(s),Vs.classList.add("failed"),qd.textContent=s.message==="webgl"?"\u8BF7\u5728\u652F\u6301 WebGL 2 \u7684\u6D4F\u89C8\u5668\u4E2D\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u540E\u91CD\u8BD5\u3002":"\u6D77\u57DF\u8F7D\u5165\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u6E38\u620F\u3002";let t=document.createElement("button");t.className="act",t.textContent="\u91CD\u65B0\u8F7D\u5165",t.addEventListener("click",()=>location.reload()),Vs.append(t)});})();
