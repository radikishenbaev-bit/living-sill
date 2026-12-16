var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,D=1026,O=1027,k=1028,A=1029,ee=1030,te=1031,ne=1033,j=33776,re=33777,M=33778,ie=33779,ae=35840,oe=35841,se=35842,ce=35843,le=36196,ue=37492,N=37496,de=37488,fe=37489,pe=37490,me=37491,he=37808,ge=37809,_e=37810,ve=37811,ye=37812,be=37813,xe=37814,Se=37815,Ce=37816,we=37817,Te=37818,Ee=37819,De=37820,Oe=37821,ke=36492,Ae=36494,je=36495,Me=36283,Ne=36284,Pe=36285,Fe=36286,P=2300,Ie=2301,Le=2302,Re=2303,F=2400,ze=2401,Be=2402,Ve=3200,He=`srgb`,Ue=`srgb-linear`,We=`linear`,Ge=`srgb`,Ke=7680,qe=35044,Je=35048,Ye=2e3;function Xe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ze(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Qe(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function $e(){let e=Qe(`canvas`);return e.style.display=`block`,e}var et={};function tt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function rt(...e){e=nt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function it(...e){let t=e.join(` `);t in et||(et[t]=!0,I(...e))}function at(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ot={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},st=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ct=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),lt=Math.PI/180,ut=180/Math.PI;function dt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ct[e&255]+ct[e>>8&255]+ct[e>>16&255]+ct[e>>24&255]+`-`+ct[t&255]+ct[t>>8&255]+`-`+ct[t>>16&15|64]+ct[t>>24&255]+`-`+ct[n&63|128]+ct[n>>8&255]+`-`+ct[n>>16&255]+ct[n>>24&255]+ct[r&255]+ct[r>>8&255]+ct[r>>16&255]+ct[r>>24&255]).toLowerCase()}function L(e,t,n){return Math.max(t,Math.min(n,e))}function ft(e,t){return(e%t+t)%t}function pt(e,t,n){return(1-n)*e+n*t}function mt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function ht(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gt(e,t){if(t.constructor===Float32Array)return e;let n=ht(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function _t(e,t){if(t.constructor===Float32Array)return e;let n=ht(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var vt=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(L(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bt.copy(this).projectOnVector(e),this.sub(bt)}reflect(e){return this.sub(bt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(L(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bt=new R,xt=new yt,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return it(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ct.makeScale(e,t)),this}rotate(e){return it(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ct.makeRotation(-e)),this}translate(e,t){return it(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ct.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ct=new St,wt=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tt=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Et(){let e={enabled:!0,workingColorSpace:Ue,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ot(e.r),e.g=Ot(e.g),e.b=Ot(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=kt(e.r),e.g=kt(e.g),e.b=kt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?We:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ue]:{primaries:t,whitePoint:r,transfer:We,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:r,transfer:Ge,toXYZ:wt,fromXYZ:Tt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),e}var Dt=Et();function Ot(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function kt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var At,jt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{At===void 0&&(At=Qe(`canvas`)),At.width=e.width,At.height=e.height;let t=At.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=At}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Qe(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ot(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ot(t[e]/255)*255):t[e]=Ot(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Mt=0,Nt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mt++}),this.uuid=dt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Pt(r[t].image)):e.push(Pt(r[t]))}else e=Pt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Pt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?jt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var Ft=0,It=new R,Lt=class e extends st{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ft++}),this.uuid=dt(),this.name=``,this.source=new Nt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(It).x}get height(){return this.source.getSize(It).y}get depth(){return this.source.getSize(It).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Lt.DEFAULT_IMAGE=null,Lt.DEFAULT_MAPPING=300,Lt.DEFAULT_ANISOTROPY=1;var Rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=L(this.x,e.x,t.x),this.y=L(this.y,e.y,t.y),this.z=L(this.z,e.z,t.z),this.w=L(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=L(this.x,e,t),this.y=L(this.y,e,t),this.z=L(this.z,e,t),this.w=L(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(L(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zt=class extends st{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Lt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Nt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Bt=class extends zt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Vt=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ht=class extends Lt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Wt.setFromMatrixColumn(e,0).length(),i=1/Wt.setFromMatrixColumn(e,1).length(),a=1/Wt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kt,e,qt)}lookAt(e,t,n){let r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Jt.crossVectors(n,Xt),Jt.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Jt.crossVectors(n,Xt)),Jt.normalize(),Yt.crossVectors(Xt,Jt),r[0]=Jt.x,r[4]=Yt.x,r[8]=Xt.x,r[1]=Jt.y,r[5]=Yt.y,r[9]=Xt.y,r[2]=Jt.z,r[6]=Yt.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],te=r[14],ne=r[3],j=r[7],re=r[11],M=r[15];return i[0]=a*x+o*T+s*k+c*ne,i[4]=a*S+o*E+s*A+c*j,i[8]=a*C+o*D+s*ee+c*re,i[12]=a*w+o*O+s*te+c*M,i[1]=l*x+u*T+d*k+f*ne,i[5]=l*S+u*E+d*A+f*j,i[9]=l*C+u*D+d*ee+f*re,i[13]=l*w+u*O+d*te+f*M,i[2]=p*x+m*T+h*k+g*ne,i[6]=p*S+m*E+h*A+g*j,i[10]=p*C+m*D+h*ee+g*re,i[14]=p*w+m*O+h*te+g*M,i[3]=_*x+v*T+y*k+b*ne,i[7]=_*S+v*E+y*A+b*j,i[11]=_*C+v*D+y*ee+b*re,i[15]=_*w+v*O+y*te+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Wt.set(r[0],r[1],r[2]).length(),o=Wt.set(r[4],r[5],r[6]).length(),s=Wt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Gt.copy(this);let c=1/a,l=1/o,u=1/s;return Gt.elements[0]*=c,Gt.elements[1]*=c,Gt.elements[2]*=c,Gt.elements[4]*=l,Gt.elements[5]*=l,Gt.elements[6]*=l,Gt.elements[8]*=u,Gt.elements[9]*=u,Gt.elements[10]*=u,t.setFromRotationMatrix(Gt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ye,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wt=new R,Gt=new Ut,Kt=new R(0,0,0),qt=new R(1,1,1),Jt=new R,Yt=new R,Xt=new R,Zt=new Ut,Qt=new yt,$t=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(L(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-L(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(L(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-L(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(L(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-L(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Zt.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zt,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qt.setFromEuler(this),this.setFromQuaternion(Qt,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER=`XYZ`;var en=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},tn=0,nn=new R,rn=new yt,an=new Ut,on=new R,sn=new R,cn=new R,ln=new yt,un=new R(1,0,0),dn=new R(0,1,0),fn=new R(0,0,1),pn={type:`added`},mn={type:`removed`},hn={type:`childadded`,child:null},gn={type:`childremoved`,child:null},_n=class e extends st{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tn++}),this.uuid=dt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new $t,r=new yt,i=new R(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new St}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new en,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.multiply(rn),this}rotateOnWorldAxis(e,t){return rn.setFromAxisAngle(e,t),this.quaternion.premultiply(rn),this}rotateX(e){return this.rotateOnAxis(un,e)}rotateY(e){return this.rotateOnAxis(dn,e)}rotateZ(e){return this.rotateOnAxis(fn,e)}translateOnAxis(e,t){return nn.copy(e).applyQuaternion(this.quaternion),this.position.add(nn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(un,e)}translateY(e){return this.translateOnAxis(dn,e)}translateZ(e){return this.translateOnAxis(fn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(an.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?on.copy(e):on.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?an.lookAt(sn,on,this.up):an.lookAt(on,sn,this.up),this.quaternion.setFromRotationMatrix(an),r&&(an.extractRotation(r.matrixWorld),rn.setFromRotationMatrix(an),this.quaternion.premultiply(rn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(rt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null):rt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mn),gn.child=e,this.dispatchEvent(gn),gn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),an.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),an.multiply(e.parent.matrixWorld)),e.applyMatrix4(an),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pn),hn.child=e,this.dispatchEvent(hn),hn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,e,cn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sn,ln,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};_n.DEFAULT_UP=new R(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=class extends _n{constructor(){super(),this.isGroup=!0,this.type=`Group`}},yn={type:`move`},bn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Sn={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function wn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=He){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Dt.workingColorSpace){if(e=ft(e,1),t=L(t,0,1),n=L(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=wn(i,r,e+1/3),this.g=wn(i,r,e),this.b=wn(i,r,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=He){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=He){let n=xn[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ot(e.r),this.g=Ot(e.g),this.b=Ot(e.b),this}copyLinearToSRGB(e){return this.r=kt(e.r),this.g=kt(e.g),this.b=kt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=He){return Dt.workingToColorSpace(Tn.copy(this),e),Math.round(L(Tn.r*255,0,255))*65536+Math.round(L(Tn.g*255,0,255))*256+Math.round(L(Tn.b*255,0,255))}getHexString(e=He){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Tn.copy(this),t);let n=Tn.r,r=Tn.g,i=Tn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Tn.copy(this),t),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=He){Dt.workingToColorSpace(Tn.copy(this),e);let t=Tn.r,n=Tn.g,r=Tn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Sn),this.setHSL(Sn.h+e,Sn.s+t,Sn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sn),e.getHSL(Cn);let n=pt(Sn.h,Cn.h,t),r=pt(Sn.s,Cn.s,t),i=pt(Sn.l,Cn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new z;z.NAMES=xn;var En=class extends _n{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new R,On=new R,kn=new R,An=new R,jn=new R,Mn=new R,Nn=new R,Pn=new R,Fn=new R,In=new R,Ln=new Rt,Rn=new Rt,zn=new Rt,Bn=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Dn.subVectors(r,t),On.subVectors(n,t),kn.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(On),s=Dn.dot(kn),c=On.dot(On),l=On.dot(kn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)!==null&&An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,An)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,An.x),s.addScaledVector(a,An.y),s.addScaledVector(o,An.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ln.setScalar(0),Rn.setScalar(0),zn.setScalar(0),Ln.fromBufferAttribute(e,t),Rn.fromBufferAttribute(e,n),zn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ln,i.x),a.addScaledVector(Rn,i.y),a.addScaledVector(zn,i.z),a}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),On.subVectors(e,t),Dn.cross(On).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Dn.cross(On).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;jn.subVectors(r,n),Mn.subVectors(i,n),Pn.subVectors(e,n);let s=jn.dot(Pn),c=Mn.dot(Pn);if(s<=0&&c<=0)return t.copy(n);Fn.subVectors(e,r);let l=jn.dot(Fn),u=Mn.dot(Fn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(jn,a);In.subVectors(e,i);let f=jn.dot(In),p=Mn.dot(In);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Mn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Nn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Nn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(jn,a).addScaledVector(Mn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Un):Un.fromBufferAttribute(r,t),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Wn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Wn.copy(e.boundingBox)),Wn.applyMatrix4(e.matrixWorld),this.union(Wn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zn),Qn.subVectors(this.max,Zn),Gn.subVectors(e.a,Zn),Kn.subVectors(e.b,Zn),qn.subVectors(e.c,Zn),Jn.subVectors(Kn,Gn),Yn.subVectors(qn,Kn),Xn.subVectors(Gn,qn);let t=[0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,0,-Xn.z,Xn.y,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,Xn.z,0,-Xn.x,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0,-Xn.y,Xn.x,0];return!tr(t,Gn,Kn,qn,Qn)||(t=[1,0,0,0,1,0,0,0,1],!tr(t,Gn,Kn,qn,Qn))?!1:($n.crossVectors(Jn,Yn),t=[$n.x,$n.y,$n.z],tr(t,Gn,Kn,qn,Qn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hn=[new R,new R,new R,new R,new R,new R,new R,new R],Un=new R,Wn=new Vn,Gn=new R,Kn=new R,qn=new R,Jn=new R,Yn=new R,Xn=new R,Zn=new R,Qn=new R,$n=new R,er=new R;function tr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){er.fromArray(e,a);let o=i.x*Math.abs(er.x)+i.y*Math.abs(er.y)+i.z*Math.abs(er.z),s=t.dot(er),c=n.dot(er),l=r.dot(er);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var nr=new R,rr=new vt,ir=0,ar=class extends st{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ir++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=qe,this.updateRanges=[],this.gpuType=_,this.version=0,this._normalizationScale=e===void 0?void 0:ht(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)rr.fromBufferAttribute(this,t),rr.applyMatrix3(e),this.setXY(t,rr.x,rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix3(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyMatrix4(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.applyNormalMatrix(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nr.fromBufferAttribute(this,t),nr.transformDirection(e),this.setXYZ(t,nr.x,nr.y,nr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?gt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?_t(e,this.array):Math.round(e*t)}},or=class extends ar{constructor(e,t,n){super(new Uint16Array(e),t,n)}},sr=class extends ar{constructor(e,t,n){super(new Uint32Array(e),t,n)}},cr=class extends ar{constructor(e,t,n){super(new Float32Array(e),t,n)}},lr=new Vn,ur=new R,dr=new R,fr=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ur,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(dr)),this.expandByPoint(ur.copy(e.center).sub(dr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pr=0,mr=new Ut,hr=new _n,gr=new R,_r=new Vn,vr=new Vn,yr=new R,br=class e extends st{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=dt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Xe(e)?sr:or)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new St().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mr.makeRotationFromQuaternion(e),this.applyMatrix4(mr),this}rotateX(e){return mr.makeRotationX(e),this.applyMatrix4(mr),this}rotateY(e){return mr.makeRotationY(e),this.applyMatrix4(mr),this}rotateZ(e){return mr.makeRotationZ(e),this.applyMatrix4(mr),this}translate(e,t,n){return mr.makeTranslation(e,t,n),this.applyMatrix4(mr),this}scale(e,t,n){return mr.makeScale(e,t,n),this.applyMatrix4(mr),this}lookAt(e){return hr.lookAt(e),hr.updateMatrix(),this.applyMatrix4(hr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new cr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];_r.setFromBufferAttribute(n),this.morphTargetsRelative?(yr.addVectors(this.boundingBox.min,_r.min),this.boundingBox.expandByPoint(yr),yr.addVectors(this.boundingBox.max,_r.max),this.boundingBox.expandByPoint(yr)):(this.boundingBox.expandByPoint(_r.min),this.boundingBox.expandByPoint(_r.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)rt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(_r.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vr.setFromBufferAttribute(n),this.morphTargetsRelative?(yr.addVectors(_r.min,vr.min),_r.expandByPoint(yr),yr.addVectors(_r.max,vr.max),_r.expandByPoint(yr)):(_r.expandByPoint(vr.min),_r.expandByPoint(vr.max))}_r.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)yr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(yr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)yr.fromBufferAttribute(a,t),o&&(gr.fromBufferAttribute(e,t),yr.add(gr)),r=Math.max(r,n.distanceToSquared(yr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ar(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let l=new R,u=new R,d=new R,f=new vt,p=new vt,m=new vt,h=new R,g=new R;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new R,b=new R,x=new R,S=new R;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ar(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yr.fromBufferAttribute(e,t),yr.normalize(),e.setXYZ(t,yr.x,yr.y,yr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ar(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xr=new R,Sr=new R,Cr=new St,wr=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xr.subVectors(n,t).cross(Sr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cr.getNormalMatrix(e),r=this.coplanarPoint(xr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tr=0,Er=class extends st{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=dt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ke,this.stencilZFail=Ke,this.stencilZPass=Ke,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new z().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new vt().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Dr=new R,Or=new R,kr=new R,Ar=new R,jr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dr.copy(this.origin).addScaledVector(this.direction,t),Dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Or.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(Or);let i=e.distanceTo(t)*.5,a=-this.direction.dot(kr),o=Ar.dot(this.direction),s=-Ar.dot(kr),c=Ar.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Or).addScaledVector(kr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Dr.subVectors(e.center,this.origin);let n=Dr.dot(this.direction),r=Dr.dot(Dr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Dr)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,te,ne;if(y>=b&&y>=x?(w=s,D=u,A=p,ne=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,te=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,te=_)):b>=x?(w=c,D=d,A=m,ne=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,te=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,te=v)):(w=l,D=f,A=h,ne=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,te=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,te=g)),w===0)return null;let j=S/w,re=C/w,M=1/w,ie=T-j*D,ae=E-re*D,oe=O-j*A,se=k-re*A,ce=ee-j*ne,le=te-re*ne,ue=ce*se-le*oe,N=ie*le-ae*ce,de=oe*ae-se*ie;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=M*(ue*D+N*A+de*ne);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mr=class extends Er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Nr=new Ut,Pr=new jr,Fr=new fr,Ir=new R,Lr=new R,Rr=new R,zr=new R,Br=new R,Vr=new R,Hr=new R,Ur=new R,Wr=class extends _n{constructor(e=new br,t=new Mr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Vr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Br.fromBufferAttribute(s,e),a?Vr.addScaledVector(Br,r):Vr.addScaledVector(Br.sub(t),r))}t.add(Vr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(i),Pr.copy(e.ray).recast(e.near),Fr.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere(Fr,Ir)===null||Pr.origin.distanceToSquared(Ir)>(e.far-e.near)**2)||(Nr.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(Nr),(n.boundingBox===null||Pr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Pr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Kr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Kr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Kr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Kr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Gr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ur.copy(s),Ur.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ur);return l<n.near||l>n.far?null:{distance:l,point:Ur.clone(),object:e}}function Kr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Lr),e.getVertexPosition(c,Rr),e.getVertexPosition(l,zr);let u=Gr(e,t,n,r,Lr,Rr,zr,Hr);if(u){let e=new R;Bn.getBarycoord(Hr,Lr,Rr,zr,e),i&&(u.uv=Bn.getInterpolatedAttribute(i,s,c,l,e,new vt)),a&&(u.uv1=Bn.getInterpolatedAttribute(a,s,c,l,e,new vt)),o&&(u.normal=Bn.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};Bn.getNormal(Lr,Rr,zr,t.normal),u.face=t,u.barycoord=e}return u}var qr=class extends Lt{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jr=new fr,Yr=new vt(.5,.5),Xr=new R,Zr=class{constructor(e=new wr,t=new wr,n=new wr,r=new wr,i=new wr,a=new wr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ye,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){return Jr.center.set(0,0,0),Jr.radius=.7071067811865476+Yr.distanceTo(e.center),Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xr.x=r.normal.x>0?e.max.x:e.min.x,Xr.y=r.normal.y>0?e.max.y:e.min.y,Xr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qr=new Ut,$r=class e{constructor(){this.coordinateSystem=Ye,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Qr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Zr),n[e].setFromProjectionMatrix(Qr,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Zr),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ei=class extends Er{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ti=new Ut,ni=new jr,ri=new fr,ii=new R,ai=class extends _n{constructor(e=new br,t=new ei){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ri.copy(n.boundingSphere),ri.applyMatrix4(r),ri.radius+=i,e.ray.intersectsSphere(ri)===!1)return;ti.copy(r).invert(),ni.copy(e.ray).applyMatrix4(ti);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ii.fromBufferAttribute(l,n),oi(ii,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ii.fromBufferAttribute(l,a),oi(ii,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function oi(e,t,n,r,i,a,o){let s=ni.distanceSqToPoint(e);if(s<n){let n=new R;ni.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var si=class extends Lt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ci=class extends Lt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},li=class extends Lt{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=D,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ui=class extends li{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=D){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},di=class extends Lt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},fi=class e extends br{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new cr(c,3)),this.setAttribute(`normal`,new cr(l,3)),this.setAttribute(`uv`,new cr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pi=class e extends br{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new vt;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new cr(a,3)),this.setAttribute(`normal`,new cr(o,3)),this.setAttribute(`uv`,new cr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},mi=class e extends br{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new cr(p,3)),this.setAttribute(`normal`,new cr(m,3)),this.setAttribute(`uv`,new cr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function hi(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_i(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_i(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gi(e){let t={};for(let n=0;n<e.length;n++){let r=hi(e[n]);for(let e in r)t[e]=r[e]}return t}function _i(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vi(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yi(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var bi={clone:hi,merge:gi},xi=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Si=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends Er{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xi,this.fragmentShader=Si,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hi(e.uniforms),this.uniformsGroups=vi(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new z().setHex(r.value);break;case`v2`:this.uniforms[n].value=new vt().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Rt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new St().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wi=class extends Ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ti=class extends Er{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ei=class extends Ti{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return L(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return it(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){it(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Di=class extends Er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ve,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oi=class extends Er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ki(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ai(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ji=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Mi=class extends ji{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:F,endingEnd:F}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ze:i=e,o=2*t-n;break;case Be:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ze:a=e,s=2*n-t;break;case Be:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ni=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Pi=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Fi=class extends ji{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Ri(n,t,g,y,r);i[p]=Ii(x,o,_,b,m)}return i}};function Ii(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Li(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Ri(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ii(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Li(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var zi=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ai(e.settings)&&(n.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ni(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mi(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fi(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case P:t=this.InterpolantFactoryMethodDiscrete;break;case Ie:t=this.InterpolantFactoryMethodLinear;break;case Le:t=this.InterpolantFactoryMethodSmooth;break;case Re:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return P;case this.InterpolantFactoryMethodLinear:return Ie;case this.InterpolantFactoryMethodSmooth:return Le;case this.InterpolantFactoryMethodBezier:return Re}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ai(this.settings)&&(Bi(this.settings.inTangents,e),Bi(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ai(this.settings)&&(Vi(this.settings.inTangents,e),Vi(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(rt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){rt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){rt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ze(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){rt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Le,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ai(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Bi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Vi(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}zi.prototype.ValueTypeName=``,zi.prototype.TimeBufferType=Float32Array,zi.prototype.ValueBufferType=Float32Array,zi.prototype.DefaultInterpolation=Ie;var Hi=class extends zi{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName=`bool`,Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=P,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}};Ui.prototype.ValueTypeName=`color`;var Wi=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}};Wi.prototype.ValueTypeName=`number`;var Gi=class extends ji{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)yt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ki=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Gi(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName=`quaternion`,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends zi{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName=`string`,qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=P,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends zi{constructor(e,t,n,r){super(e,t,n,r)}};Ji.prototype.ValueTypeName=`vector`;var Yi=class extends _n{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Xi=class extends Yi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new z(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zi=new Ut,Qi=new R,$i=new R,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qi.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qi),$i.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($i),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Zi.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Zi,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zi)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new R,na=new yt,ra=new R,ia=class extends _n{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ye,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,ra),ra.x===1&&ra.y===1&&ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ra.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ta,na,ra),ra.x===1&&ra.y===1&&ra.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,ra.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},aa=new R,oa=new vt,sa=new vt,ca=class extends ia{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ut*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ut*2*Math.atan(Math.tan(lt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){aa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(aa.x,aa.y).multiplyScalar(-e/aa.z),aa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(aa.x,aa.y).multiplyScalar(-e/aa.z)}getViewSize(e,t){return this.getViewBounds(e,oa,sa),t.subVectors(sa,oa)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},la=class extends ea{constructor(){super(new ca(90,1,.5,500)),this.isPointLightShadow=!0}},ua=class extends Yi{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new la}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},da=class extends ia{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fa=class extends ea{constructor(){super(new da(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends Yi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new fa}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ma=-90,ha=1,ga=class extends _n{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ca(ma,ha,e,t);r.layers=this.layers,this.add(r);let i=new ca(ma,ha,e,t);i.layers=this.layers,this.add(i);let a=new ca(ma,ha,e,t);a.layers=this.layers,this.add(a);let o=new ca(ma,ha,e,t);o.layers=this.layers,this.add(o);let s=new ca(ma,ha,e,t);s.layers=this.layers,this.add(s);let c=new ca(ma,ha,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},_a=class extends ca{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},va=`\\[\\]\\.:\\/`,ya=RegExp(`[\\[\\]\\.:\\/]`,`g`),ba=`[^\\[\\]\\.:\\/]`,xa=`[^`+va.replace(`\\.`,``)+`]`,Sa=`((?:WC+[\\/:])*)`.replace(`WC`,ba),Ca=`(WCOD+)?`.replace(`WCOD`,xa),wa=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ba),Ta=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ba),Ea=RegExp(`^`+Sa+Ca+wa+Ta+`$`),Da=[`material`,`materials`,`bones`,`map`],Oa=class{constructor(e,t,n){let r=n||ka.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ka=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ya,``)}static parseTrackName(e){let t=Ea.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Da.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){rt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){rt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){rt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){rt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){rt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){rt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){rt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){rt(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){rt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){rt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ka.Composite=Oa,ka.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ka.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ka.prototype.GetterByBindingType=[ka.prototype._getValue_direct,ka.prototype._getValue_array,ka.prototype._getValue_arrayElement,ka.prototype._getValue_toArray],ka.prototype.SetterByBindingTypeAndVersioning=[[ka.prototype._setValue_direct,ka.prototype._setValue_direct_setNeedsUpdate,ka.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ka.prototype._setValue_array,ka.prototype._setValue_array_setNeedsUpdate,ka.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ka.prototype._setValue_arrayElement,ka.prototype._setValue_arrayElement_setNeedsUpdate,ka.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ka.prototype._setValue_fromArray,ka.prototype._setValue_fromArray_setNeedsUpdate,ka.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Aa=new Ut,ja=class{constructor(e,t,n=0,r=1/0){this.ray=new jr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new en,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):rt(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Aa.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Aa),this}intersectObject(e,t=!0,n=[]){return Na(e,this,n,t),n.sort(Ma),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Na(e[r],this,n,t);return n.sort(Ma),n}};function Ma(e,t){return e.distance-t.distance}function Na(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Na(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Pa(e,t,n,r){let i=Fa(r);switch(n){case w:return e*t;case k:case A:return e*t/i.components*i.byteLength;case ee:case te:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:case ne:return e*t*4/i.components*i.byteLength;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ie:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case oe:case ce:return Math.max(e,16)*Math.max(t,8)/4;case ae:case se:return Math.max(e,8)*Math.max(t,8)/2;case le:case ue:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case pe:case me:case he:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _e:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Se:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ee:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case De:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Oe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ke:case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Pe:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fa(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Ia(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function La(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ra={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},B={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},za={basic:{uniforms:gi([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.fog]),vertexShader:Ra.meshbasic_vert,fragmentShader:Ra.meshbasic_frag},lambert:{uniforms:gi([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},envMapIntensity:{value:1}}]),vertexShader:Ra.meshlambert_vert,fragmentShader:Ra.meshlambert_frag},phong:{uniforms:gi([B.common,B.specularmap,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.fog,B.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ra.meshphong_vert,fragmentShader:Ra.meshphong_frag},standard:{uniforms:gi([B.common,B.envmap,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.roughnessmap,B.metalnessmap,B.fog,B.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ra.meshphysical_vert,fragmentShader:Ra.meshphysical_frag},toon:{uniforms:gi([B.common,B.aomap,B.lightmap,B.emissivemap,B.bumpmap,B.normalmap,B.displacementmap,B.gradientmap,B.fog,B.lights,{emissive:{value:new z(0)}}]),vertexShader:Ra.meshtoon_vert,fragmentShader:Ra.meshtoon_frag},matcap:{uniforms:gi([B.common,B.bumpmap,B.normalmap,B.displacementmap,B.fog,{matcap:{value:null}}]),vertexShader:Ra.meshmatcap_vert,fragmentShader:Ra.meshmatcap_frag},points:{uniforms:gi([B.points,B.fog]),vertexShader:Ra.points_vert,fragmentShader:Ra.points_frag},dashed:{uniforms:gi([B.common,B.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ra.linedashed_vert,fragmentShader:Ra.linedashed_frag},depth:{uniforms:gi([B.common,B.displacementmap]),vertexShader:Ra.depth_vert,fragmentShader:Ra.depth_frag},normal:{uniforms:gi([B.common,B.bumpmap,B.normalmap,B.displacementmap,{opacity:{value:1}}]),vertexShader:Ra.meshnormal_vert,fragmentShader:Ra.meshnormal_frag},sprite:{uniforms:gi([B.sprite,B.fog]),vertexShader:Ra.sprite_vert,fragmentShader:Ra.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ra.background_vert,fragmentShader:Ra.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Ra.backgroundCube_vert,fragmentShader:Ra.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ra.cube_vert,fragmentShader:Ra.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ra.equirect_vert,fragmentShader:Ra.equirect_frag},distance:{uniforms:gi([B.common,B.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ra.distance_vert,fragmentShader:Ra.distance_frag},shadow:{uniforms:gi([B.lights,B.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:Ra.shadow_vert,fragmentShader:Ra.shadow_frag}};za.physical={uniforms:gi([za.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Ra.meshphysical_vert,fragmentShader:Ra.meshphysical_frag};var Ba={r:0,b:0,g:0},Va=new Ut,Ha=new St;Ha.set(-1,0,0,0,1,0,0,0,1);function Ua(e,t,n,r,i,a){let o=new z(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Wr(new fi(1,1,1),new Ci({name:`BackgroundCubeMaterial`,uniforms:hi(za.backgroundCube.uniforms),vertexShader:za.backgroundCube.vertexShader,fragmentShader:za.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Va.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ha),l.material.toneMapped=Dt.getTransfer(i.colorSpace)!==Ge,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Wr(new mi(2,2),new Ci({name:`BackgroundMaterial`,uniforms:hi(za.background.uniforms),vertexShader:za.background.vertexShader,fragmentShader:za.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(i.colorSpace)!==Ge,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Ba,yi(e)),n.buffers.color.setClear(Ba.r,Ba.g,Ba.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Wa(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Ga(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ka(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function qa(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wr,s=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Ja=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new si(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fi(5,5,5),i=new Ci({name:`CubemapFromEquirect`,uniforms:hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Wr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ya=256,Xa=3,Za=20,Qa=256,$a=16,eo=3,to=new R,no=new z,ro=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ga(1,10,null),this._boxMesh=new Wr(new fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=to}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(no));let h=new ga(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ya,mt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ya:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=io(e,!1,!1),n=Math.log2(e)-Xa;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=io(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=uo()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lo()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=oo(),this._integrationMaterial=so());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/$a);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-eo)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Qa*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=co());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function io(e,t,n){return new Ja(e,{minFilter:u,generateMipmaps:t,type:v,colorSpace:Ue,depthBuffer:n})}function ao(e,t,n){return new Ci({name:e,uniforms:t,vertexShader:Ra.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function oo(){return ao(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qa}u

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
	`)}function so(){return ao(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$a}},`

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
	`)}function co(){return ao(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Za}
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
	`)}function lo(){return ao(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function uo(){return ao(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fo(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Ja(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ro(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ro(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function po(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&it(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mo(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?sr:or)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ho(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function go(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:rt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function _o(e,t,n){let r=new WeakMap,i=new Rt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Vt(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new vt(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function vo(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var yo={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bo(e,t,n,r,i,a){let o=new Bt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new br;u.setAttribute(`position`,new cr([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new cr([0,2,0,0,2,0],2));let d=new wi({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wr(u,d),p=new da(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,S=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new Bt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Bt(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new li(t,n),a===!0&&(l.format=O,l.type=x)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Dt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yo[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var xo=new Lt,So=new li(1,1),Co=new ui(1),wo=new Vt,To=new Ht,Eo=new si,Do=[],Oo=[],ko=new Float32Array(16),Ao=new Float32Array(9),jo=new Float32Array(4);function Mo(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Do[i];if(a===void 0&&(a=new Float32Array(i),Do[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function No(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Po(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Fo(e,t){let n=Oo[t];n===void 0&&(n=new Int32Array(t),Oo[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Io(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Lo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(No(n,t))return;e.uniform2fv(this.addr,t),Po(n,t)}}function Ro(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(No(n,t))return;e.uniform3fv(this.addr,t),Po(n,t)}}function zo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(No(n,t))return;e.uniform4fv(this.addr,t),Po(n,t)}}function Bo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(No(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Po(n,t)}else{if(No(n,r))return;jo.set(r),e.uniformMatrix2fv(this.addr,!1,jo),Po(n,r)}}function Vo(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(No(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Po(n,t)}else{if(No(n,r))return;Ao.set(r),e.uniformMatrix3fv(this.addr,!1,Ao),Po(n,r)}}function Ho(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(No(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Po(n,t)}else{if(No(n,r))return;ko.set(r),e.uniformMatrix4fv(this.addr,!1,ko),Po(n,r)}}function Uo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Wo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(No(n,t))return;e.uniform2iv(this.addr,t),Po(n,t)}}function Go(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(No(n,t))return;e.uniform3iv(this.addr,t),Po(n,t)}}function Ko(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(No(n,t))return;e.uniform4iv(this.addr,t),Po(n,t)}}function qo(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Jo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(No(n,t))return;e.uniform2uiv(this.addr,t),Po(n,t)}}function Yo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(No(n,t))return;e.uniform3uiv(this.addr,t),Po(n,t)}}function Xo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(No(n,t))return;e.uniform4uiv(this.addr,t),Po(n,t)}}function Zo(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Qo(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Zo(So):xo,n.setTexture2D(t||a,i)}function $o(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||To,i)}function es(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Zo(Co):Eo,n.setTextureCube(t||a,i)}function ts(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wo,i)}function ns(e){switch(e){case 5126:return Io;case 35664:return Lo;case 35665:return Ro;case 35666:return zo;case 35674:return Bo;case 35675:return Vo;case 35676:return Ho;case 5124:case 35670:return Uo;case 35667:case 35671:return Wo;case 35668:case 35672:return Go;case 35669:case 35673:return Ko;case 5125:return qo;case 36294:return Jo;case 36295:return Yo;case 36296:return Xo;case 35678:case 36198:case 36298:case 36306:case 35682:return Qo;case 35679:case 36299:case 36307:return $o;case 35680:case 36300:case 36308:case 36293:return es;case 36289:case 36303:case 36311:case 36292:return ts}}function rs(e,t){e.uniform1fv(this.addr,t)}function is(e,t){let n=Mo(t,this.size,2);e.uniform2fv(this.addr,n)}function as(e,t){let n=Mo(t,this.size,3);e.uniform3fv(this.addr,n)}function os(e,t){let n=Mo(t,this.size,4);e.uniform4fv(this.addr,n)}function ss(e,t){let n=Mo(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function cs(e,t){let n=Mo(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ls(e,t){let n=Mo(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function us(e,t){e.uniform1iv(this.addr,t)}function ds(e,t){e.uniform2iv(this.addr,t)}function fs(e,t){e.uniform3iv(this.addr,t)}function ps(e,t){e.uniform4iv(this.addr,t)}function ms(e,t){e.uniform1uiv(this.addr,t)}function hs(e,t){e.uniform2uiv(this.addr,t)}function gs(e,t){e.uniform3uiv(this.addr,t)}function _s(e,t){e.uniform4uiv(this.addr,t)}function vs(e,t,n){let r=this.cache,i=t.length,a=Fo(n,i);No(r,a)||(e.uniform1iv(this.addr,a),Po(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Zo(So):xo;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ys(e,t,n){let r=this.cache,i=t.length,a=Fo(n,i);No(r,a)||(e.uniform1iv(this.addr,a),Po(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||To,a[e])}function bs(e,t,n){let r=this.cache,i=t.length,a=Fo(n,i);No(r,a)||(e.uniform1iv(this.addr,a),Po(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Zo(Co):Eo;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function xs(e,t,n){let r=this.cache,i=t.length,a=Fo(n,i);No(r,a)||(e.uniform1iv(this.addr,a),Po(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wo,a[e])}function Ss(e){switch(e){case 5126:return rs;case 35664:return is;case 35665:return as;case 35666:return os;case 35674:return ss;case 35675:return cs;case 35676:return ls;case 5124:case 35670:return us;case 35667:case 35671:return ds;case 35668:case 35672:return fs;case 35669:case 35673:return ps;case 5125:return ms;case 36294:return hs;case 36295:return gs;case 36296:return _s;case 35678:case 36198:case 36298:case 36306:case 35682:return vs;case 35679:case 36299:case 36307:return ys;case 35680:case 36300:case 36308:case 36293:return bs;case 36289:case 36303:case 36311:case 36292:return xs}}var Cs=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ns(t.type)}},ws=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ss(t.type)}},Ts=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Es=/(\w+)(\])?(\[|\.)?/g;function Ds(e,t){e.seq.push(t),e.map[t.id]=t}function Os(e,t,n){let r=e.name,i=r.length;for(Es.lastIndex=0;;){let a=Es.exec(r),o=Es.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ds(n,l===void 0?new Cs(s,e,t):new ws(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ts(s),Ds(n,e)),n=e}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Os(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function As(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var js=37297,Ms=0;function Ns(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ps=new St;function Fs(e){Dt._getMatrix(Ps,Dt.workingColorSpace,e);let t=`mat3( ${Ps.elements.map(e=>e.toFixed(4))} )`;switch(Dt.getTransfer(e)){case We:return[t,`LinearTransferOETF`];case Ge:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Is(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ns(e.getShaderSource(t),r)}return i}function Ls(e,t){let n=Fs(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Rs={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function zs(e,t){let n=Rs[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Bs=new R;function Vs(){return Dt.getLuminanceCoefficients(Bs),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Bs.x.toFixed(4)}, ${Bs.y.toFixed(4)}, ${Bs.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Hs(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Gs).join(`
`)}function Us(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ws(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Gs(e){return e!==``}function Ks(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qs(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Js=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ys(e){return e.replace(Js,Xs)}function Xs(e,t){let n=Ra[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ys(n)}var Zs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qs(e){return e.replace(Zs,$s)}function $s(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ec(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var tc={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function nc(e){return tc[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var rc={302:`ENVMAP_MODE_REFRACTION`};function ic(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:rc[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ac={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function oc(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ac[e.combine]||`ENVMAP_BLENDING_NONE`}function sc(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=nc(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=ic(n),d=oc(n),f=Hs(n),p=Us(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Gs).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Gs).join(`
`),g.length>0&&(g+=`
`)):(h=[ec(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Gs).join(`
`),g=[ec(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ra.tonemapping_pars_fragment,n.toneMapping===0?``:zs(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ra.colorspace_pars_fragment,Ls(`linearToOutputTexel`,n.outputColorSpace),Vs(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Gs).join(`
`)),o=Ys(o),o=Ks(o,n),o=qs(o,n),s=Ys(s),s=Ks(s,n),s=qs(s,n),o=Qs(o),s=Qs(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=As(i,i.VERTEX_SHADER,v),x=As(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Is(i,b,`vertex`),n=Is(i,x,`fragment`);rt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new ks(i,m),w=Ws(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,js)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ms++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var cc=0,lc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uc(e),t.set(e,n)),n}},uc=class{constructor(e){this.id=cc++,this.code=e,this.usedTimes=0}};function dc(e){return e===1030||e===37490||e===36285}function fc(e,t,n,r,i,a){let o=new en,s=new lc,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=za[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),te=m.isInstancedMesh===!0,ne=m.isBatchedMesh===!0,j=!!i.map,re=!!i.matcap,M=!!b,ie=M&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,N=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:ne,batchingColor:ne&&m._colorsTexture!==null,instancing:te,instancingColor:te&&m.instanceColor!==null,instancingMorph:te&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:re,envMap:M,envMapMode:M&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?F.length-1:null,envMapSize:ie?F[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&dc(i.normalMap.format),metalnessMap:N,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:j&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:N&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(j||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&Dt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=za[t];n=bi.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new sc(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function pc(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function mc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hc(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gc(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||mc),r.length>1&&r.sort(t||hc),i.length>1&&i.sort(t||hc)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function _c(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new gc,e.set(t,[i])):n>=r.length?(i=new gc,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function vc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new R,color:new z};break;case`SpotLight`:n={position:new R,direction:new R,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function yc(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var bc=0;function xc(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sc(e){let t=new vc,n=yc(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new Ut,o=new Ut;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(xc);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=B.LTC_FLOAT_1,r.rectAreaLTC2=B.LTC_FLOAT_2):(r.rectAreaLTC1=B.LTC_HALF_1,r.rectAreaLTC2=B.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=bc++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Cc(e){let t=new Sc(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function wc(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Cc(e),t.set(n,[a])):r>=i.length?(a=new Cc(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Tc=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ec=`uniform sampler2D shadow_pass;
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
}`,Dc=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Oc=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],kc=new Ut,Ac=new R,jc=new R;function Mc(e,t,n){let r=new Zr,i=new vt,o=new vt,s=new Rt,l=new Di,u=new Oi,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:Tc,fragmentShader:Ec}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new br;y.setAttribute(`position`,new ar(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Wr(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){I(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new Bt(i.x,i.y,{format:ee,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new li(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=D,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new Ja(i.x),p.map.depthTexture=new ui(i.x,g)):(p.map=new Bt(i.x,i.y),p.map.depthTexture=new li(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=D,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==i.x||p.map.height!==i.y)&&p.map.setSize(i.x,i.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ac.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ac),jc.copy(e.position),jc.add(Dc[t]),e.up.copy(Oc[t]),e.lookAt(jc),e.updateMatrixWorld(),n.makeTranslation(-Ac.x,-Ac.y,-Ac.z),kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null?n.mapPass=new Bt(i.x,i.y,{format:ee,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Nc(e,t){function n(){let t=!1,n=new Rt,r=null,i=new Rt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?N(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ot[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?N(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,j=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ne=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(re)[1]),ne=j>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new Rt().fromArray(ae),ce=new Rt().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),N(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),N(e.CULL_FACE),_e(0);function N(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(N(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:rt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:rt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:rt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:rt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):N(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?N(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(N(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(N(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?N(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function Te(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ee(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){rt(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function F(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new z(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:N,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:Ve}}function Pc(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new vt,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):Qe(`canvas`)}function D(e,t,n){let r=1,i=Me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(t){e.generateMipmap(t)}function ee(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function te(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?We:Dt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ne(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function M(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ie(e){oe(e.target)}function ae(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ie),M(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,ae),M(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=f.get(t);if(t.isVideoTexture&&Ae(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let me={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},he={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,me[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,me[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,me[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,he[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,he[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ie),re(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ye(r.start,n.width,4),c=ye(t.start,n.width,4);r.start<=i+1&&s===c&&ye(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function xe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ve(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Dt.getPrimaries(Dt.workingColorSpace),r=n.colorSpace===``?null:Dt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=D(n.image,!1,p.maxTextureSize);t=je(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=te(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);_e(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=j(n,t);if(n.isDepthTexture)u=ne(n.format===O,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&be(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023){if(c!==null){if(g){if(v){if(n.layerUpdates.size>0){let t=Pa(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}}else if(n.isDataArrayTexture){if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v){if(n.layerUpdates.size>0){let r=Pa(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data)}else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_){if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Me(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Me(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);k(n)&&n.mipmapsAutoUpdate===!0&&A(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r){if(n.image.length!==6)return;let i=ve(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Dt.getPrimaries(Dt.workingColorSpace),s=n.colorSpace===``?null:Dt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=D(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=je(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=te(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=j(n,h);_e(e.TEXTURE_CUBE_MAP,n);let C;if(n.isDepthTexture){if(v=ne(n.format===O,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Me(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}k(n)&&n.mipmapsAutoUpdate===!0&&A(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=te(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Oe(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ne(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=te(a.internalFormat,o,s,a.normalized,a.colorSpace);ke(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?pe(n.depthTexture,0):fe(n.depthTexture,0);let s=a.__webglTexture,c=Oe(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)ke(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Te(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(n.__webglFramebuffer[0],t,0):Te(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),we(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),we(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let De=[];function Oe(e){return Math.min(p.maxSamples,e.samples)}function ke(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ae(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function je(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Dt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):rt(`WebGLTextures: Unsupported texture color space:`,n)),t}function Me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ae),re(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&ke(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=te(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),we(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),_e(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);k(n)?A(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),_e(s,i),Ce(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),k(i)&&A(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),_e(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);k(n)?A(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ke(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(De.length=0,De.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&De.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,De))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ke,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function Fc(e,t){function n(n,r=``){let i,a=Dt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Ic=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lc=`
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

}`,Rc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new di(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ci({vertexShader:Ic,fragmentShader:Lc,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wr(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zc=class extends st{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new Rc,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new vt,k=null,A=null,ee=new ca;ee.viewport=new Rt;let te=new ca;te.viewport=new Rt;let ne=[ee,te],j=new _a,re=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new bn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new bn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new bn,C[e]=t),t.getHandSpace()};function ie(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ae(){r.removeEventListener(`select`,ie),r.removeEventListener(`selectstart`,ie),r.removeEventListener(`selectend`,ie),r.removeEventListener(`squeeze`,ie),r.removeEventListener(`squeezestart`,ie),r.removeEventListener(`squeezeend`,ie),r.removeEventListener(`end`,ae),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}re=null,M=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,N.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(T.width,T.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ie),r.addEventListener(`selectstart`,ie),r.addEventListener(`selectend`,ie),r.addEventListener(`squeeze`,ie),r.addEventListener(`squeezestart`,ie),r.addEventListener(`squeezeend`,ie),r.addEventListener(`end`,ae),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?O:D,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Bt(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new li(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Bt(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),N.setContext(r),N.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=te.near=ee.near=t,j.far=te.far=ee.far=n,(re!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,M=j.far),j.layers.mask=e.layers.mask|6,ee.layers.mask=j.layers.mask&-5,te.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,j,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ut*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let le=null;function ue(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ne[n];o===void 0&&(o=new ca,o.layers.enable(n),o.viewport=new Rt,ne[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new di,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let N=new Ia;N.setAnimationLoop(ue),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},Bc=new Ut,Vc=new St;Vc.set(-1,0,0,0,1,0,0,0,1);function Hc(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,yi(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Bc.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Vc),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Uc(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Wc=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gc=null;function Kc(){return Gc===null&&(Gc=new qr(Wc,16,16,ee,v),Gc.name=`DFG_LUT`,Gc.minFilter=c,Gc.magFilter=c,Gc.wrapS=r,Gc.wrapT=r,Gc.generateMipmaps=!1,Gc.needsUpdate=!0),Gc}var qc=class{constructor(e={}){let{canvas:t=$e(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([ne,te,A]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,ee=[],j=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,ie=!1,ae=null,oe=null,se=null,ce=null;this._outputColorSpace=He;let le=0,ue=0,N=null,de=-1,fe=null,pe=new Rt,me=new Rt,he=null,ge=new z(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Rt(0,0,ve,ye),we=new Rt(0,0,ve,ye),Te=!1,Ee=new Zr,De=new $r,Oe=!1,ke=!1,Ae=new Ut,je=new R,Me=new Rt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return N===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,Be,Ve,Ue,We,Ge,Ke,qe,Je,Xe,Ze,Qe,et,nt,it,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ft,!1),t.addEventListener(`webglcontextrestored`,pt,!1),t.addEventListener(`webglcontextcreationerror`,mt,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),rt(`WebGLRenderer: `+e.message),e}function dt(){Le=new po(P),Le.init(),ct=new Fc(P,Le),Re=new Ka(P,Le,e,ct),F=new Nc(P,Le),Re.reversedDepthBuffer&&p&&F.buffers.depth.setReversed(!0),oe=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ze=new go(P),Be=new pc,Ve=new Pc(P,Le,F,Be,Re,ct,ze),Ue=new fo(M),We=new La(P),lt=new Wa(P,We),Ge=new mo(P,We,ze,lt),Ke=new vo(P,Ge,We,lt,ze),it=new _o(P,Re,Ve),Qe=new qa(Be),qe=new fc(M,Ue,Le,Re,lt,Qe),Je=new Hc(M,Be),Xe=new _c,Ze=new wc(Le),nt=new Ua(M,Ue,F,Ke,_,s),et=new Mc(M,Ke,Re),ut=new Uc(P,ze,Re,F),ot=new Ga(P,Le,ze),st=new ho(P,Le,ze),ze.programs=qe.programs,M.capabilities=Re,M.extensions=Le,M.properties=Be,M.renderLists=Xe,M.shadowMap=et,M.state=F,M.info=ze}S!==1009&&(re=new bo(S,t.width,t.height,o,r,i));let L=new zc(M,P);this.xr=L,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){L.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)rt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=nt.getClearColor(),r=nt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ae=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ft,!1),t.removeEventListener(`webglcontextrestored`,pt,!1),t.removeEventListener(`webglcontextcreationerror`,mt,!1),nt.dispose(),Xe.dispose(),Ze.dispose(),Ve.dispose(),Be.dispose(),Ue.dispose(),Ke.dispose(),Ge.dispose(),lt.dispose(),ut.dispose(),qe.dispose(),L.dispose(),L.removeEventListener(`sessionstart`,xt),L.removeEventListener(`sessionend`,St),Ct.stop()};function ft(e){e.preventDefault(),tt(`WebGLRenderer: Context Lost.`),ie=!0}function pt(){tt(`WebGLRenderer: Context Restored.`),ie=!1;let e=ze.autoReset,t=et.enabled,n=et.autoUpdate,r=et.needsUpdate,i=et.type;dt(),ze.autoReset=e,et.enabled=t,et.autoUpdate=n,et.needsUpdate=r,et.type=i}function mt(e){rt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ht(e){let t=e.target;t.removeEventListener(`dispose`,ht),gt(t)}function gt(e){_t(e),Be.remove(e)}function _t(e){let t=Be.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Ft(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ge.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=We.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?We.get(c).bytesPerElement:1,o=Be.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function vt(e,t,n,r){ae!==null&&e.isNodeMaterial&&ae.setObject(r,e),Oe===!0&&Qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ae!==null&&ae.renderStart(e,t,n),k=Ze.get(n),k.init(t),j.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),ae!==null&&ae.updateLights(k.state.lightsArray),ke=this.localClippingEnabled,Oe=Qe.init(this.clippingPlanes,ke),Oe===!0&&Qe.setGlobalState(this.clippingPlanes,t),ae!==null&&et.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),k=j.pop(),ae!==null&&ae.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=Be.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(e){yt&&yt(e)}function xt(){Ct.stop()}function St(){Ct.start()}let Ct=new Ia;Ct.setAnimationLoop(bt),typeof self<`u`&&Ct.setContext(self),this.setAnimationLoop=function(e){yt=e,L.setAnimationLoop(e),e===null?Ct.stop():Ct.start()},L.addEventListener(`sessionstart`,xt),L.addEventListener(`sessionend`,St),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){rt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ie===!0)return;ae!==null&&ae.renderStart(e,t);let n=L.enabled===!0&&L.isPresenting===!0,r=re!==null&&(N===null||n)&&re.begin(M,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(L.cameraAutoUpdate===!0&&L.updateCamera(t),t=L.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,N),k=Ze.get(e,j.length),k.init(t),k.state.textureUnits=Ve.getTextureUnits(),j.push(k),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,Ye,t.reversedDepth),ke=this.localClippingEnabled,Oe=Qe.init(this.clippingPlanes,ke),O=Xe.get(e,ee.length),O.init(),ee.push(O),this.info.render.frame++,L.enabled===!0&&L.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,M.sortObjects)}wt(e,t,0,M.sortObjects),O.finish(),ae!==null&&ae.updateLights(k.state.lightsArray),M.sortObjects===!0&&O.sort(xe,Se),Pe=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,Pe&&nt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&Qe.beginShadows();let i=k.state.shadowsArray;if(et.render(i,e,t),Oe===!0&&Qe.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Et(n,r,e,i[t]);Pe&&nt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(O,e,n,n.viewport)}}else r.length>0&&Et(n,r,e,t),Pe&&nt.render(e),Tt(O,e,t)}N!==null&&ue===0&&(Ve.updateMultisampleRenderTarget(N),Ve.updateRenderTargetMipmap(N)),r&&re.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),lt.resetDefaultState(),de=-1,fe=null,j.pop(),j.length>0?(k=j[j.length-1],Ve.setTextureUnits(k.state.textureUnits),Oe===!0&&Qe.setGlobalState(M.clippingPlanes,k.state.camera)):k=null,ee.pop(),O=ee.length>0?ee[ee.length-1]:null,ae!==null&&ae.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ke.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ke.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Me.z,s,t)}}else a.visible&&O.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Oe===!0&&Qe.setGlobalState(M.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new Bt(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ge),_e=M.getClearAlpha(),_e<1&&M.setClearColor(0xffffff,.5),M.clear(),Pe&&nt.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),Oe===!0&&Qe.setGlobalState(M.clippingPlanes,r),Ot(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),M.toneMapping=f}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){ae!==null&&i.isNodeMaterial&&ae.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Ne);let r=Be.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ue.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ht),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=qe.getUniforms(e),ae!==null&&e.isNodeMaterial&&ae.build(e,n,s),e.onBeforeCompile(s,M),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Qe.uniform),Pt(e,s),r.needsLights=Lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=Be.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=ks.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=Be.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Dt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ue.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Be.get(r),y=k.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;Qe.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Qe.numPlanes||v.numIntersection!==Qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),ae&&r.isNodeMaterial&&ae.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&it.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=Kc()),w){if(E.setValue(P,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&It(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}ks.upload(P,Nt(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(ks.upload(P,Nt(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,S),ut.bind(n,S)}}return S}function It(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=Be.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Be.get(e.texture).__webglTexture=t,Be.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Be.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=Be.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,Be.get(e.texture).__webglTexture,Be.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Be.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Be.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?Be.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=oe),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Be.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Be.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function zt(e){let t=Be.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=zt(o);if(u.__formatReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){rt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Be.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=zt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=N===null?null:Be.get(N).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await at(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Be.get(e),r=Be.get(t),h=Be.get(n.__renderTarget),g=Be.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Be.has(e)){let n=Be.get(e),r=Be.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){Be.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ye}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}},V=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],Jc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],H=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Yc=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Xc=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Zc=e=>Math.hypot(e[0],e[1],e[2]),Qc=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1],e[2]-t[2]),U=e=>{let t=Zc(e);return t>0?[e[0]/t,e[1]/t,e[2]/t]:[0,0,0]},$c=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n],el=e=>new R(e[0],e[1],e[2]),tl=e=>[e.x,e.y,e.z];function W(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}var G=(e,t,n,r=1)=>[e,t,n,r],nl=(e,t)=>[e[0]*t,e[1]*t,e[2]*t,e[3]*t];function K(e,t,n){let r=Math.max(0,Math.min(1,n));return[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r,e[2]+(t[2]-e[2])*r,e[3]+(t[3]-e[3])*r]}var rl=e=>new Ut().makeTranslation(e[0],e[1],e[2]),il=(e,t)=>new Ut().makeRotationAxis(el(U(t)),e),al=(e,t,n,r)=>new Ut().set(e[0],t[0],n[0],r[0],e[1],t[1],n[1],r[1],e[2],t[2],n[2],r[2],0,0,0,1),ol=(e,t)=>new yt().setFromAxisAngle(el(U(t)),e);function sl(e,t){return tl(el(t).applyQuaternion(e))}var cl=class e{positions=[];normals=[];uvs=[];indices=[];get isEmpty(){return this.indices.length===0}get vertexCount(){return this.positions.length/3}pos(e){return[this.positions[e*3],this.positions[e*3+1],this.positions[e*3+2]]}nrm(e){return[this.normals[e*3],this.normals[e*3+1],this.normals[e*3+2]]}pushPos(e){this.positions.push(e[0],e[1],e[2])}pushNrm(e){this.normals.push(e[0],e[1],e[2])}clone(){let t=new e;return t.positions=this.positions.slice(),t.normals=this.normals.slice(),t.uvs=this.uvs.slice(),t.indices=this.indices.slice(),t}append(e,t){let n=this.vertexCount,r=e.positions,i=e.normals;if(t){let e=t.elements;for(let t=0;t<r.length;t+=3){let n=r[t],i=r[t+1],a=r[t+2];this.positions.push(e[0]*n+e[4]*i+e[8]*a+e[12],e[1]*n+e[5]*i+e[9]*a+e[13],e[2]*n+e[6]*i+e[10]*a+e[14])}for(let t=0;t<i.length;t+=3){let n=i[t],r=i[t+1],a=i[t+2],o=e[0]*n+e[4]*r+e[8]*a,s=e[1]*n+e[5]*r+e[9]*a,c=e[2]*n+e[6]*r+e[10]*a,l=Math.hypot(o,s,c)||1;o/=l,s/=l,c/=l,this.normals.push(o,s,c)}}else{for(let e=0;e<r.length;e++)this.positions.push(r[e]);for(let e=0;e<i.length;e++)this.normals.push(i[e])}for(let t=0;t<e.uvs.length;t++)this.uvs.push(e.uvs[t]);for(let t=0;t<e.indices.length;t++)this.indices.push(e.indices[t]+n);return this}computeNormals(){let e=this.positions,t=this.indices,n=new Float64Array(e.length);for(let r=0;r+2<t.length;r+=3){let i=t[r]*3,a=t[r+1]*3,o=t[r+2]*3,s=e[a]-e[i],c=e[a+1]-e[i+1],l=e[a+2]-e[i+2],u=e[o]-e[i],d=e[o+1]-e[i+1],f=e[o+2]-e[i+2],p=c*f-l*d,m=l*u-s*f,h=s*d-c*u;n[i]+=p,n[i+1]+=m,n[i+2]+=h,n[a]+=p,n[a+1]+=m,n[a+2]+=h,n[o]+=p,n[o+1]+=m,n[o+2]+=h}let r=Array(e.length);for(let t=0;t<e.length;t+=3){let e=Math.hypot(n[t],n[t+1],n[t+2]);e>1e-12?(r[t]=n[t]/e,r[t+1]=n[t+1]/e,r[t+2]=n[t+2]/e):(r[t]=0,r[t+1]=1,r[t+2]=0)}return this.normals=r,this}flipped(e=0){let t=this.clone();if(t.normals=this.normals.map(e=>-e),e!==0)for(let n=0;n<t.positions.length;n++)t.positions[n]=this.positions[n]-this.normals[n]*e;for(let e=0;e+2<t.indices.length;e+=3){let n=t.indices[e+1];t.indices[e+1]=t.indices[e+2],t.indices[e+2]=n}return t}toGeometry(){return e.geometry([this]).geometry}static geometry(e){let t=0,n=0;for(let r of e)t+=r.vertexCount,n+=r.indices.length;let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*2),o=t>65535?new Uint32Array(n):new Uint16Array(n),s=new br,c=0,l=0;return e.forEach((e,t)=>{r.set(e.positions,c*3),e.normals.length===e.positions.length&&i.set(e.normals,c*3),e.uvs.length===e.vertexCount*2&&a.set(e.uvs,c*2);for(let t=0;t<e.indices.length;t++)o[l+t]=e.indices[t]+c;s.addGroup(l,e.indices.length,t),c+=e.vertexCount,l+=e.indices.length}),s.setAttribute(`position`,new ar(r,3)),s.setAttribute(`normal`,new ar(i,3)),s.setAttribute(`uv`,new ar(a,2)),s.setIndex(new ar(o,1)),s.computeBoundingSphere(),{geometry:s,triangles:n/3}}},ll=class{parts=new Map;order=[];add(e,t,n){let r=this.parts.get(e);r||(r=new cl,this.parts.set(e,r),this.order.push(e)),r.append(t,n)}get isEmpty(){for(let e of this.parts.values())if(!e.isEmpty)return!1;return!0}build(){let e=this.order.filter(e=>!(this.parts.get(e)?.isEmpty??!0));if(e.length===0)return null;let{geometry:t,triangles:n}=cl.geometry(e.map(e=>this.parts.get(e)));return{geometry:t,keys:e,triangles:n}}},q={lathe(e,t=40,n=1,r=!1){let i=new cl,a=e.length,o=[0];for(let t=1;t<a;t++){let n=e[t][0]-e[t-1][0],r=e[t][1]-e[t-1][1];o.push(o[t-1]+Math.sqrt(n*n+r*r))}let s=Math.max(o[o.length-1]??1,1e-5);for(let r=0;r<a;r++){let[a,c]=e[r];for(let e=0;e<=t;e++){let l=e/t*2*Math.PI;i.positions.push(Math.cos(l)*a,c,Math.sin(l)*a),i.uvs.push(e/t,o[r]/s*n)}}let c=t+1;for(let e=0;e<a-1;e++)for(let n=0;n<t;n++){let t=e*c+n,r=t+c;i.indices.push(t,r,t+1,t+1,r,r+1)}if(r&&a>0){let n=i.vertexCount;i.positions.push(0,e[0][1],0),i.uvs.push(.5,0);for(let e=0;e<t;e++)i.indices.push(n,e,e+1)}return i.computeNormals()},tube(e,t,n=7,r=!0){let i=new cl;if(e.length<2)return i;let a=null,o=0;for(let r=0;r<e.length;r++){let s;s=r===0?Jc(e[1],e[0]):r===e.length-1?Jc(e[r],e[r-1]):Jc(e[r+1],e[r-1]);let c=Zc(s)>1e-7?U(s):[0,1,0],l;l=a?Jc(a,H(c,Yc(a,c))):Math.abs(c[1])<.9?Xc(c,[0,1,0]):Xc(c,[1,0,0]),l=Zc(l)>1e-7?U(l):[1,0,0],a=l;let u=Xc(c,l);r>0&&(o+=Qc(e[r],e[r-1]));let d=t[Math.min(r,t.length-1)],f=e[r];for(let e=0;e<=n;e++){let t=e/n*2*Math.PI,r=Math.cos(t),a=Math.sin(t),s=l[0]*r+u[0]*a,c=l[1]*r+u[1]*a,p=l[2]*r+u[2]*a;i.positions.push(f[0]+s*d,f[1]+c*d,f[2]+p*d),i.normals.push(s,c,p),i.uvs.push(e/n,o*20)}}let s=n+1;for(let t=0;t<e.length-1;t++)for(let e=0;e<n;e++){let n=t*s+e,r=n+s;i.indices.push(n,r,n+1,n+1,r,r+1)}if(r){let r=e[e.length-1],a=i.vertexCount,c=U(Jc(e[e.length-1],e[e.length-2]));i.pushPos(V(r,H(c,t[Math.min(e.length-1,t.length-1)]*.5))),i.pushNrm(c),i.uvs.push(.5,o*20);let l=(e.length-1)*s;for(let e=0;e<n;e++)i.indices.push(l+e,a,l+e+1)}return i},disc(e,t=40,n=0,r=1,i){let a=new cl;a.positions.push(0,n,0),a.normals.push(0,1,0),a.uvs.push(.5,.5);for(let o=0;o<=t;o++){let s=o/t*2*Math.PI,c=e*(1+(i?i(s):0));a.positions.push(Math.cos(s)*c,n,Math.sin(s)*c),a.normals.push(0,1,0),a.uvs.push(.5+Math.cos(s)*.5*r,.5+Math.sin(s)*.5*r)}for(let e=1;e<=t;e++)a.indices.push(0,e+1,e);return a},ellipsoid(e,t=12,n=18){let r=new cl;for(let i=0;i<=t;i++){let a=i/t*Math.PI;for(let o=0;o<=n;o++){let s=o/n*2*Math.PI,c=Math.sin(a)*Math.cos(s),l=Math.cos(a),u=Math.sin(a)*Math.sin(s);r.positions.push(c*e[0],l*e[1],u*e[2]);let d=U([c/e[0],l/e[1],u/e[2]]);r.normals.push(d[0],d[1],d[2]),r.uvs.push(o/n,i/t)}}let i=n+1;for(let e=0;e<t;e++)for(let t=0;t<n;t++){let n=e*i+t,a=n+i;r.indices.push(n,n+1,a,n+1,a+1,a)}return r},box(e,t=1){let n=new cl,r=[e[0]/2,e[1]/2,e[2]/2];for(let[i,a,o]of[[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[-1,0,0],[0,1,0]],[[1,0,0],[0,0,-1],[0,1,0]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]]]){let s=n.vertexCount,c=[i[0]*r[0],i[1]*r[1],i[2]*r[2]],l=[a[0]*r[0],a[1]*r[1],a[2]*r[2]],u=[o[0]*r[0],o[1]*r[1],o[2]*r[2]],d=Zc([a[0]*e[0],a[1]*e[1],a[2]*e[2]]),f=Zc([o[0]*e[0],o[1]*e[1],o[2]*e[2]]);for(let[e,r]of[[-1,-1],[1,-1],[1,1],[-1,1]])n.pushPos(V(V(c,H(l,e)),H(u,r))),n.pushNrm(i),n.uvs.push((e+1)/2*d*t,(r+1)/2*f*t);n.indices.push(s,s+1,s+2,s,s+2,s+3)}return n},quad(e,t,n=[1,1]){let r=new cl,i=e/2,a=t/2;return r.positions=[-i,-a,0,i,-a,0,i,a,0,-i,a,0],r.normals=[0,0,1,0,0,1,0,0,1,0,0,1],r.uvs=[0,0,n[0],0,n[0],n[1],0,n[1]],r.indices=[0,1,2,0,2,3],r}},ul=null;function dl(e){ul??=new Mr;let t=e.geometry,n=new br;n.setAttribute(`position`,t.getAttribute(`position`)),t.index&&n.setIndex(t.index),n.boundingSphere=t.boundingSphere;let r=new Wr(n,ul);return r.name=`shadowProxy`,r.layers.set(2),r.castShadow=!0,r.receiveShadow=!1,e.castShadow=!1,e.add(r),r}var J={hash(e,t,n){let r=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)+Math.imul(n|0,-0x7a143589)|0;return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r&0xffffff)/0xffffff},smooth(e){return e*e*(3-2*e)},value(e,t,n=0){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=J.hash,c=s(r,i,n),l=s(r+1,i,n),u=s(r,i+1,n),d=s(r+1,i+1,n),f=a*a*(3-2*a),p=o*o*(3-2*o);return(c+(l-c)*f)*(1-p)+(u+(d-u)*f)*p},fbm(e,t,n=4,r=0){let i=0,a=.5,o=1,s=0;for(let c=0;c<n;c++)i+=J.value(e*o,t*o,r+c*131>>>0)*a,s+=a,a*=.5,o*=2.03;return i/s}},fl=class e{pixels;width;height;constructor(e,t,n=[0,0,0,1]){if(this.width=e,this.height=t,this.pixels=new Uint8Array(e*t*4),n[0]!==0||n[1]!==0||n[2]!==0||n[3]!==0)for(let r=0;r<t;r++)for(let t=0;t<e;t++)this.set(t,r,n)}set(e,t,n){let r=(t*this.width+e)*4,i=this.pixels;i[r]=Math.max(0,Math.min(1,n[0]))*255,i[r+1]=Math.max(0,Math.min(1,n[1]))*255,i[r+2]=Math.max(0,Math.min(1,n[2]))*255,i[r+3]=Math.max(0,Math.min(1,n[3]))*255}get(e,t){let n=(t*this.width+e)*4,r=this.pixels;return[r[n]/255,r[n+1]/255,r[n+2]/255,r[n+3]/255]}fill(e){let t=1/this.width,n=1/this.height;for(let r=0;r<this.height;r++){let i=(r+.5)*n;for(let n=0;n<this.width;n++)this.set(n,r,e((n+.5)*t,i,n,r))}return this}toTexture(e,t={}){let{width:r,height:i}=this,a=new Uint8Array(this.pixels.length),o=r*4;for(let e=0;e<i;e++)a.set(this.pixels.subarray(e*o,e*o+o),(i-1-e)*o);let s=new qr(a,r,i,E,d);s.colorSpace=e?He:``;let l=t.mipmaps??!0;return s.generateMipmaps=l,s.minFilter=l?u:c,s.magFilter=c,(t.repeat??!0)&&(s.wrapS=s.wrapT=n),s.anisotropy=4,s.needsUpdate=!0,s}static normalMap(t,n,r,i){let a=new Float32Array(t*n);for(let e=0;e<n;e++)for(let r=0;r<t;r++)a[e*t+r]=i((r+.5)/t,(e+.5)/n);let o=new e(t,n);for(let e=0;e<n;e++)for(let i=0;i<t;i++){let s=a[e*t+Math.max(0,i-1)],c=a[e*t+Math.min(t-1,i+1)],l=a[Math.max(0,e-1)*t+i],u=a[Math.min(n-1,e+1)*t+i],d=(s-c)*r,f=(l-u)*r,p=1,m=Math.hypot(d,f,p);d/=m,f/=m,p/=m,o.set(i,e,[d*.5+.5,f*.5+.5,p*.5+.5,1])}return o}};function pl(e,t=!0){let n=new ci(e);return n.colorSpace=t?He:``,n.generateMipmaps=!0,n.minFilter=u,n.anisotropy=4,n.needsUpdate=!0,n}function ml(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{canvas:n,ctx:n.getContext(`2d`)}}function hl(e,t,n,r,i){let a=e.expansion<.9&&e.senescence===0,o=t.morphology;return{species:t.id,chl:Math.round((a?Math.max(e.chlorophyll,.95):e.chlorophyll)*5),tip:Math.round(Math.min(4,e.tipBurn*6)),burn:Math.round(Math.min(3,e.burn*4)),chill:Math.round(Math.min(3,e.chill*4)),dust:Math.floor(Math.min(3,e.dust*3.5)),farina:o.farina>0?Math.round(Math.min(3,e.farina/Math.max(o.farina,.01)*3)):0,varieg:Math.round(Math.min(4,e.variegation*12)),variant:(e.shapeSeed>>>0)%3,young:e.expansion<.7&&e.ageHours<400,dried:e.dried,blush:o.stressTint==null?0:n>.55?2:+(n>.3),cotyledon:r,back:i,iv:Math.round(Math.min(3,(e.interveinal??0)*3.5)),purple:Math.round(Math.min(3,(e.purple??0)*3.5)),edge:Math.round(Math.min(3,(e.edgeBurn??0)*4))}}function gl(e){return`${e.species}|${e.chl}${e.tip}${e.burn}${e.chill}${e.dust}${e.farina}${e.varieg}${e.variant}${e.blush}|${+e.young}${+e.dried}${+e.cotyledon}${+e.back}|${e.iv}${e.purple}${e.edge}`}var _l=e=>[e.r,e.g,e.b,1],vl=e=>e-Math.trunc(e),yl={leaf(e,t,n=128){let r=new fl(n,n*2),i=t.morphology,a=e.variant*977+13>>>0,o=e.young?K(_l(i.leafColor),_l(i.leafColorYoung),.75):_l(i.leafColor),s=_l(i.veinColor),c=G(.86,.76,.26),l=G(.47,.32,.17),u=G(.9,.86,.68),d=G(.17,.13,.09),f=i.variegationColor?_l(i.variegationColor):o,p=e.chl/5,m=e.tip/4,h=e.burn/3,g=e.chill/3,_=e.dust/3,v=e.farina/3*i.farina,y=e.varieg/12,b=i.farina>.3?.15:e.cotyledon?.3:1,x=i.leafShape!==`spatulate`,S=i.leafShape===`heart`,C=i.stressTint?_l(i.stressTint):null,w=e.iv/3,T=e.purple/3,E=e.edge/3,D=G(.46,.16,.36);return r.fill((t,n)=>{let r=Math.abs(t-.5)*2,i=0,O=0,k=J.fbm(t*6,n*10,3,a),A=nl(o,.93+.14*k);if(A[3]=1,A=K(A,nl(A,1.08),r*.4),!e.dried){let e=W(.035,0,Math.abs(t-.5))*(1-n*.6),a=0;if(x){let e=vl((n+r*.32)/(S?.15:.085)+10);a=W(.09,0,Math.abs(e-.5)-.41)*W(1,.75,r)*W(0,.08,r),O=(1-W(.07,0,Math.abs(e-.5)-.38))*W(1,.8,r),S&&(a*=.45)}i=Math.min(1,e*1.6+O),A=K(A,s,(e*.85+a*.45)*b)}if(y>0){let e=n+r*.35,i=J.fbm(e*30,r*6,3,a+7>>>0),o=W(.74-y*.55,.8-y*.55,i),s=W(.82,.86,J.value(t*70,n*90,a+8>>>0))*y*2;A=K(A,nl(f,.95+.1*k),Math.min(1,o*.95+s))}if(p<.98){let e=.7+.3*r;A=K(A,nl(c,.9+.15*k),(1-p)*1.25*e)}if(w>0&&!e.dried){let e=.75+.25*J.fbm(t*9,n*12,2,a+51>>>0),r=x?i:.15;A=K(A,nl(G(.86,.8,.3),.92+.12*k),w*.85*e*(1-r))}if(T>0){let e=.5+.5*Math.max(r,W(.3,1,n));A=K(nl(A,1-.08*T),D,T*.6*e)}if(e.blush>0&&C){let t=Math.max(W(.65,1,n),W(.7,1,r));A=K(A,C,t*(.25+.3*e.blush))}if(h>0){let e=J.fbm(t*5+3,n*5,3,a+21>>>0),i=W(.75-h*.35,.8-h*.35,e)*W(1,.6,r);A=K(A,u,i),A=K(A,l,i*W(.85-h*.3,.95,e)*.7)}if(g>0){let e=J.fbm(t*7,n*9,2,a+33>>>0);A=K(A,d,W(.72-g*.25,.78-g*.25,e)*.85)}if(m>0||e.dried){let e=(J.value(t*14,n*3,a+5>>>0)-.5)*.08,i=1-m*.45+e,o=1-m*.25+e,s=Math.max(n-i,r-o)*8;A=K(A,c,W(-.6,0,s)*.6),A=K(A,nl(l,.85+.3*k),W(-.05,.25,s))}if(E>0&&!e.dried){let e=(J.value(t*18,n*22,a+61>>>0)-.5)*.1,i=(r-(1-E*.3+e))*9;A=K(A,c,W(-.7,0,i)*.55),A=K(A,nl(l,.8+.3*k),W(-.05,.3,i))}if(e.dried&&(A=K(A,nl(G(.62,.5,.33),.85+.3*k),.9)),v>0){let e=J.fbm(t*4,n*4,2,a+41>>>0);A=K(A,G(.74,.84,.86),v*(.14+.1*e))}if(_>0){let e=J.value(t*90,n*180,a+9>>>0);A=K(A,G(.72,.7,.66),_*(.22+.25*e))}return e.back&&(A=K(A,G(.78,.84,.66),.28)),A[3]=1,A}),r},leafNormal(e,t=128){let n=e.morphology,r=n.leafShape!==`spatulate`,i=n.leafShape===`heart`,a=n.farina>.3?.5:i?1.8:4;return fl.normalMap(t,t*2,a,(e,t)=>{let a=Math.abs(e-.5)*2,o=-W(.03,0,Math.abs(e-.5))*(1-t*.5);if(r){let e=vl((t+a*.32)/(i?.15:.085)+10);o-=W(.09,0,Math.abs(e-.5)-.41)*W(1,.7,a)*.6,o+=(1-Math.abs(e-.5)*2)*.15*Math.abs(n.midribFold)}return o})},wood(e=1,t=G(.62,.43,.27)){return new fl(512,128).fill((n,r)=>{let i=J.fbm(n*3,r*2,3,e)*6,a=Math.sin((r*22+i)*Math.PI)*.5+.5,o=J.value(n*220,r*12,e+3>>>0),s=nl(t,.82+.12*a+.08*o);return s=K(s,nl(t,.7),W(.75,.95,J.fbm(n*1.5,r*8,4,e+9>>>0))*.4),s[3]=1,s})},plaster(e=G(.93,.89,.82)){return new fl(256,256).fill((t,n)=>{let r=nl(e,.95+.08*J.fbm(t*8,n*8,4,77));return r[3]=1,r})},linen(e=G(.91,.87,.79)){return new fl(256,256).fill((t,n,r,i)=>{let a=((r>>1)+(i>>1))%2*.04,o=J.value(t*6,n*120,5)*.06+J.value(t*120,n*6,6)*.05,s=nl(e,.93+a+o);return s[3]=1,s})},terracotta(){let e=G(.74,.42,.28);return new fl(512,256).fill((t,n)=>{let r=J.fbm(t*10,n*6,4,31),i=J.value(t*300,n*150,32),a=nl(e,.88+.18*r);i>.93&&(a=K(a,G(.45,.25,.16),.5));let o=W(.25,0,n)*J.fbm(t*18,n*4,3,33);return a=K(a,G(.88,.84,.78),o*.5),a[3]=1,a})},glaze(e){return new fl(256,256).fill((t,n)=>{let r=J.fbm(t*6,n*12,3,51),i=J.value(t*260,n*260,52),a=nl(e,.94+.1*r);return i>.965&&(a=K(a,G(.35,.28,.22),.6)),n>.94&&(a=nl(G(.78,.68,.56),.9+.1*r)),a[3]=1,a})},soil(e,t,n=0){let r=[0,0,0,1],i=0;for(let[t,n]of e)(t.grain===`fine`||t.grain===`fibrous`)&&(r=[r[0]+t.color.r*n,r[1]+t.color.g*n,r[2]+t.color.b*n,1],i+=n);r=i>0?[r[0]/i,r[1]/i,r[2]/i,1]:G(.25,.17,.11);let a=e.filter(([e])=>e.grain!==`fine`&&e.grain!==`fibrous`);return new fl(256,256).fill((e,i)=>{let o=J.fbm(e*24,i*24,4,t),s=nl(r,.7+.5*o),c=0;for(let[n,r]of a){c=c+17>>>0;let a=n.grain===`granular`?70:n.grain===`chunky`?26:n.grain===`sandy`?160:60,o=J.value(e*a,i*a,t+c>>>0),l=1-r*.9;if(o>l){let r=.8+.3*J.value(e*a*3,i*a*3,t+c+1>>>0);s=K(s,nl(_l(n.color),r),W(l,l+.03,o))}}if(n>0){let r=W(.62-n*.12,.7-n*.12,J.fbm(e*7,i*7,3,t+91>>>0)),a=W(.9-n*.08,.93,J.value(e*120,i*120,t+92>>>0));s=K(s,G(.9,.89,.84),Math.min(.9,r*.55*n+a*.7))}return s[3]=1,s})},fur(e,t,n=512){return new fl(n,n).fill((e,t)=>{let n=J.value(e*220,t*40,71)*.12+J.fbm(e*8,t*8,3,72)*.1;{let r=J.value(e*300,t*60,75),i=J.fbm(e*5,t*5,3,76),a=K(G(.045,.04,.04),G(.1,.075,.06),i*.6);return a=K(a,G(.17,.15,.14),W(.82,1,r)*.6),a=nl(a,.85+n*1.2),a[3]=1,a}})},strandMask(e=512){let t=new fl(e,e),n=t.pixels;for(let t=0;t<e;t++)for(let r=0;r<e;r++){let i=Math.floor(J.hash(r,t,991)*255),a=(t*e+r)*4;n[a]=n[a+1]=n[a+2]=i,n[a+3]=255}return t},catIris(){return new fl(256,128).fill((e,t)=>{let n=e*2*Math.PI,r=t*Math.PI,i=[Math.sin(r)*Math.cos(n),Math.cos(r),Math.sin(r)*Math.sin(n)],a=Math.acos(Math.max(-1,Math.min(1,-i[0]))),o=G(.28,.2,.14);if(a<1){let e=J.value(Math.atan2(i[1],i[2])*18,a*6,5);if(o=K(G(.72,.74,.28),G(.86,.56,.14),W(.25,.85,a)),o=nl(o,.85+.3*e),o=K(o,G(.22,.14,.06),W(.85,1,a)),a<.85){let e=Math.abs(i[2])/.12+Math.max(0,Math.abs(i[1])-.35)*6;o=K(G(.02,.02,.02),o,W(.8,1.1,e))}}return o[3]=1,o})},sky(e,t,n){let r=n.size,i=W(-4,12,e),a=Math.max(0,1-Math.abs(e-2)/8),o=G(.03,.05,.13),s=G(.08,.1,.2),c=G(.38,.62,.92),l=G(.8,.88,.95),u=G(.62,.66,.71),d=G(.8,.82,.84),f=G(.98,.64,.42),p=1-t,m=K(K(o,c,i),u,p*i*.9),h=K(K(s,l,i),d,p*i*.9);h=K(h,f,a*.8),m=K(m,G(.42,.4,.62),a*.4);let g=K(K(G(.25,.27,.35),G(.97,.96,.94),i),f,a*.5),_=K(K(G(.07,.09,.12),G(.48,.56,.52),i),nl(d,.8),p*.4*i),v=.62-p*.35,y=512/r,b=G(.95,.8,.45);return new fl(r,r).fill((e,t,a,o)=>{let s=o*r+a,c=1-t,l=K(h,m,W(.2,1,c));if(c>.25){let e=W(v,v+.15,n.cloud[s])*W(.25,.5,c);e>0&&(l=K(l,g,e*.85))}if(i<.3){let e=n.star[s];e>.9975&&c>.35&&(l=K(l,G(1,1,.95),(1-i*3)*(e-.9975)*280*y))}let u=n.treeLine[a];return c<u&&(l=K(nl(_,.85+.15*n.ground[s]),l,W(u-.01,u,c))),c<n.roofs[a]&&(l=K(nl(_,.75),b,i<.3&&n.lit[s]?.9:0)),l[3]=1,l})},environment(e,t){let n=nl(G(.95,.88,.78),t),r=nl(K(G(.85,.92,1),G(1,.85,.65),e),t*2.2),i=nl(G(.45,.32,.22),t);return new fl(256,128).fill((e,t)=>{let a=K(n,i,W(.55,.75,t)),o=e+.25,s=W(.18,.05,Math.min(Math.abs(o-.5),1-Math.abs(o-.5)))*W(.62,.45,t)*W(.2,.32,t);return a=K(a,r,s),a[3]=1,a})}},bl=class{cloud;ground;star;lit;treeLine;roofs;size;constructor(e,t=3){this.size=e;let n=e*e;this.cloud=new Float32Array(n),this.ground=new Float32Array(n),this.star=new Float32Array(n),this.lit=new Uint8Array(n),this.treeLine=new Float32Array(e),this.roofs=new Float32Array(e);for(let n=0;n<e;n++){let r=(n+.5)/e;this.treeLine[n]=.3+J.fbm(r*7,.5,4,t+2)*.1,this.roofs[n]=J.value(r*9,1,t+4)>.55?.26:.18}for(let n=0;n<e;n++){let r=(n+.5)/e,i=1-r;for(let a=0;a<e;a++){let o=(a+.5)/e,s=n*e+a;i>.25&&(this.cloud[s]=J.fbm(o*3+1,r*6,5,t)),i<this.treeLine[a]&&(this.ground[s]=J.fbm(o*40,r*40,4,8)),this.star[s]=J.hash(Math.floor(o*512),Math.floor(r*512),9),this.lit[s]=+(J.hash(Math.floor(o*40),Math.floor(r*60),3)>.9)}}}},xl={clearcoat:!0,leafShader:!0},Sl=(e,t,n)=>new z().setRGB(e,t,n,He);function Cl(e){let t={color:e.color??new z(1,1,1),map:e.map??null,roughness:e.roughness??.6,metalness:e.metalness??0,side:e.side??0};return(e.clearcoat??0)>0&&xl.clearcoat?new Ei({...t,clearcoat:e.clearcoat,clearcoatRoughness:e.clearcoatRoughness??.1}):new Ti(t)}var wl={uSun:{value:new Rt(0,1,0,0)},uTime:{value:0}};function Tl(e,t){if(!xl.leafShader)return;let n={value:t};e.onBeforeCompile=e=>{e.uniforms.uSun=wl.uSun,e.uniforms.uTime=wl.uTime,e.uniforms.uThin=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          // uv.y = 1 at the leaf base, 0 at the tip: the tip sways more.
          float tip = 1.0 - uv.y;
          float w = tip * tip;
          float phase = dot(floor(position * 25.0), vec3(1.7, 3.1, 2.3));
          transformed += vec3(sin(uTime * 1.3 + phase), 0.6 * sin(uTime * 1.9 + phase * 1.3), cos(uTime * 1.1 + phase * 0.7)) * (0.0016 * w);
        }`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec4 uSun;
uniform float uThin;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        if (uSun.w > 0.001 && uThin > 0.001) {
          // Light through the blade, tinted by chlorophyll, when looking at the leaf against the sun (GPU Gems 3, ch. 16).
          vec3 V = normalize(vViewPosition);
          vec3 L = normalize((viewMatrix * vec4(uSun.xyz, 0.0)).xyz);
          float back = clamp(dot(V, -L), 0.0, 1.0);
          float amount = uSun.w * uThin * pow(back, 1.6);
          vec3 albedo = diffuseColor.rgb;
          totalEmissiveRadiance += min(albedo * vec3(1.5, 1.7, 0.75) * (amount * 2.0), albedo * 1.1);
        }`)},e.customProgramCacheKey=()=>`leaf-v1`}var El=class e{static _shared=null;static get shared(){return this._shared??=new e}textures=new Map;materials=new Map;leafMats=new Map;skyCache=new Map;skyFields=null;texture(e,t){let n=this.textures.get(e);return n||(n=t(),this.textures.set(e,n)),n}cached(e,t){let n=this.materials.get(e);return n||(n=t(),n.name=e,this.materials.set(e,n)),n}wood(e=0){return this.cached(`wood${e}`,()=>{let t=e===0?G(.66,.46,.29):e===1?G(.52,.34,.21):G(.93,.9,.84);return Cl({map:this.texture(`woodtex${e}`,()=>yl.wood(e+1,t).toTexture(!0)),roughness:e===2?.45:.55,clearcoat:.25,clearcoatRoughness:.35})})}plaster(e=G(.93,.89,.82),t=`plaster`){return this.cached(t,()=>Cl({map:this.texture(t+`tex`,()=>yl.plaster(e).toTexture(!0)),roughness:.92}))}linen(){return this.cached(`linen`,()=>Cl({map:this.texture(`linentex`,()=>yl.linen().toTexture(!0)),roughness:.95,side:2}))}solid(e,t,n,r,i=.6,a=0,o=0){return this.cached(`solid-`+e,()=>Cl({color:Sl(t,n,r),roughness:i,metalness:a,clearcoat:o,clearcoatRoughness:.1}))}glass(e=1,t=.12){return this.cached(`glass${e}-${t}`,()=>new Ti({color:Sl(.92*e,.97*e,.96*e),roughness:.04,metalness:0,transparent:!0,opacity:Math.min(1,t*1.6),depthWrite:!1,side:2}))}water(e){let t=Math.round(e*4);return this.cached(`water${t}`,()=>{let e=t/4;return new Ti({color:Sl(.55+.1*e,.7+.1*e,.62+.3*e),roughness:.05,transparent:!0,opacity:.5-.2*e,depthWrite:!1,side:2})})}sky(e,t){let n=Math.round(e/3),r=Math.round(t*4),i=`sky${n}-${r}`,a=this.skyCache.get(i);if(a)return this.skyCache.delete(i),this.skyCache.set(i,a),a;this.skyFields??=new bl(512);let o=new Mr({map:yl.sky(n*3,r/4,this.skyFields).toTexture(!0,{repeat:!1}),toneMapped:!1});for(o.name=i,this.skyCache.set(i,o);this.skyCache.size>4;){let[e,t]=this.skyCache.entries().next().value;this.skyCache.delete(e),t.map?.dispose(),t.dispose()}return o}pot(e,t){let n=e.colors.length===0?{r:.8,g:.8,b:.8}:e.colors[t%e.colors.length],r=`pot-${e.material}-${n.r}-${n.g}-${n.b}`;return e.material===`glass`?this.glass():this.cached(r,()=>{switch(e.material){case`terracotta`:return Cl({map:this.texture(`terracotta`,()=>yl.terracotta().toTexture(!0)),roughness:.88});case`glazedCeramic`:return Cl({map:this.texture(`glaze`+r,()=>yl.glaze(G(n.r,n.g,n.b)).toTexture(!0)),roughness:.22,clearcoat:.9,clearcoatRoughness:.08});default:return Cl({color:Sl(n.r,n.g,n.b),roughness:.42})}})}soil(e,t,n,r=0){let i=Math.round(Math.min(1.2,t)*5);return this.cached(`soil-${n}-${i}-${r}`,()=>{let t=this.texture(`soiltex-${n}-${r}`,()=>yl.soil(e,Dl(n)&65535,r).toTexture(!0)),a=1-.42*Math.min(1,i/5);return Cl({map:t,color:Sl(a,a,a),roughness:.95-.35*Math.min(1,i/5),clearcoat:i>=6?.6:0,clearcoatRoughness:.1})})}leaf(e,t){let n=`leaf-`+gl(e),r=this.leafMats.get(n);if(r)return r.refs++,r.value;let i=yl.leaf(e,t).toTexture(!0,{repeat:!1}),a=this.texture(`leafnormal-${t.id}`,()=>yl.leafNormal(t).toTexture(!1,{repeat:!1})),o=e.back?.15:t.morphology.gloss*(1-e.dust/4),s=Cl({map:i,roughness:e.dried?.9:.72-.45*o,clearcoat:o>.4&&!e.back&&!e.dried?o*.45:0,clearcoatRoughness:.12});return s.normalMap=a,s.normalScale=new vt(1,-1),s.name=n,Tl(s,e.dried?.1:t.morphology.leafThicknessCm>.2?.05:e.back?.9:1),this.leafMats.set(n,{value:s,refs:1}),s}releaseLeaf(e){let t=this.leafMats.get(e.name);t&&t.value===e&&(--t.refs>0||(this.leafMats.delete(e.name),e.map?.dispose(),e.dispose()))}stem(e,t=0){let n=Math.round(t*3);return this.cached(`stem-${e.id}-${n}`,()=>{let t=e.morphology.stemColor,r=1-.3*n/3;return Cl({color:Sl(t.r*r+.1*n/3,t.g*r,t.b*r),roughness:.55,clearcoat:.3,clearcoatRoughness:.1})})}root(e){let t=Math.round(e*3);return this.cached(`root${t}`,()=>{let e=t/3;return Cl({color:Sl(.55+.4*e,.42+.48*e,.3+.48*e),roughness:.5,clearcoat:.5})})}fur(e,t,n,r){return this.cached(`fur-${e}-${t}-${n}-${r}`,()=>{let i=n/Math.max(1,r),a=this.texture(`furtex-${e}-${t}`,()=>yl.fur(e,t,t?64:512).toTexture(!0)),o=t?n===0?.7:.78+.22*i:n===0?.45:.55+.45*i,s=new Ei({map:a,color:Sl(o,o,o),roughness:.75,specularIntensity:.25,sheen:1,sheenColor:new z().setRGB(.26,.23,.21,He),sheenRoughness:.55});return n>0&&(s.alphaMap=this.texture(`furmask`,()=>{let e=yl.strandMask(512).toTexture(!1,{mipmaps:!1});return e.repeat.set(2,2),e}),s.alphaTest=Math.floor((.1+.62*i)*20)/20,s.side=2),s})}catEye(){return this.cached(`catEye`,()=>Cl({map:this.texture(`catIris`,()=>yl.catIris().toTexture(!0,{repeat:!1})),roughness:.08}))}aoBand(e){let t=`ao-${Math.round(e*100)}`;return this.cached(t,()=>new Mr({color:0,alphaMap:this.texture(t+`tex`,()=>{let t=new fl(4,64);for(let n=0;n<64;n++){let r=(n+.5)/64,i=Math.floor(r*7),a=1;for(let t=i;t<7;t++){let n=e*(1-t/7)**2.2/7*2.2;a*=1-n}let o=1-a;for(let e=0;e<4;e++)t.set(e,n,[o,o,o,1])}return t.toTexture(!1,{repeat:!1,mipmaps:!1})}),transparent:!0,depthWrite:!1}))}contactShadow(){return this.cached(`contactShadow`,()=>new Mr({color:0,alphaMap:this.texture(`contactShadowTex`,()=>{let e=new fl(64,64);return e.fill((e,t)=>{let n=Math.hypot(e-.5,t-.5)*2,r=Math.max(0,1-n)**1.6*.55;return[r,r,r,1]}),e.toTexture(!1,{repeat:!1})}),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}))}canvasMaterial(e,t,n=.7){return this.cached(e,()=>Cl({map:this.texture(e+`tex`,()=>pl(t())),roughness:n}))}disposeAll(){for(let e of this.textures.values())e.dispose();for(let e of this.materials.values())e.dispose();for(let e of this.leafMats.values())e.value.map?.dispose(),e.value.dispose();for(let e of this.skyCache.values())e.map?.dispose(),e.dispose();this.textures.clear(),this.materials.clear(),this.leafMats.clear(),this.skyCache.clear()}};function Dl(e){let t=0x811c9dc5;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}var Ol=class{state;constructor(e){this.state=BigInt.asUintN(64,BigInt(e)*11400714819323198485n)}next(){let e=this.state;return e^=BigInt.asUintN(64,e<<13n),e^=e>>7n,e^=BigInt.asUintN(64,e<<17n),this.state=e,e}mod(e){return Number(this.next()%BigInt(e))}},kl=e=>e-Math.trunc(e),Al={floorPlanks(){return new fl(512,512).fill((e,t)=>{let n=Math.floor(e*6),r=e*6-n,i=J.hash(n,0,11)*3,a=Math.floor(t*2+i),o=.85+.25*J.hash(n,a,12),s=J.fbm(r*2+n,t*30,3,13),c=nl(G(.5,.33,.2),o*(.85+.25*s)),l=Math.min(r,1-r),u=Math.abs(kl(t*2+i));return(l<.012||Math.min(u,1-u)<.004)&&(c=nl(c,.45)),c[3]=1,c})},rug(){let e=[G(.86,.78,.64),G(.72,.52,.4),G(.6,.66,.52),G(.9,.84,.72)];return new fl(512,512).fill((t,n,r,i)=>{let a=Math.hypot(t-.5,n-.5)*2,o=Math.floor(a*14),s=e[o%e.length],c=Math.atan2(n-.5,t-.5),l=Math.sin(c*160+o*.7)*.5+.5;return s=nl(s,(.85+.15*l)*(.92+.08*J.value(r*.3,i*.3,21))),s[3]=1,s})},botanicalPrint(){let{canvas:e,ctx:t}=ml(384,512);t.translate(0,512),t.scale(1,-1),t.fillStyle=`rgb(240,230,204)`,t.fillRect(0,0,384,512);for(let e=0;e<40;e++){let n=J.hash(e,1,5)*384,r=J.hash(e,2,5)*512;t.fillStyle=`rgba(217,199,158,0.08)`,t.beginPath(),t.ellipse(n+20,r+15,20,15,0,0,Math.PI*2),t.fill()}t.strokeStyle=`rgb(51,66,41)`,t.fillStyle=`rgba(87,112,66,0.9)`,t.lineCap=`round`;let n={x:192,y:70},r={x:210,y:450};t.lineWidth=3,t.beginPath(),t.moveTo(n.x,n.y),t.quadraticCurveTo(150,260,r.x,r.y),t.stroke();for(let e=0;e<18;e++){let i=e/18,a=n.x+(r.x-n.x)*i-Math.sin(i*Math.PI)*30,o=n.y+(r.y-n.y)*i,s=90*(1-i*.85);for(let e of[-1,1]){let n=a+e*s,r=o+s*.35;t.beginPath(),t.moveTo(a,o),t.quadraticCurveTo(a+e*s*.5,o+s*.45,n,r),t.quadraticCurveTo(a+e*s*.5,o-s*.05,a,o),t.fill()}}return t.lineWidth=1.2,t.beginPath(),t.moveTo(120,40),t.lineTo(264,40),t.stroke(),t.strokeRect(18,18,348,476),e},skyline(e){let t=1024,n=new fl(t,256,[0,0,0,0]);for(let r=0;r<t;r++){let i=r/t,a=.32+J.fbm(i*9,.3,4,31)*.22,o=Math.floor(i*11),s=.28+J.hash(o,3,32)*.35,c=i*11-o,l=s+.08*(1-Math.abs(c-.5)*2)*(J.hash(o,4,32)>.5);for(let t=0;t<256;t++){let s=1-t/256,u=s<l&&c>.08&&c<.92,d=s<a,f=[0,0,0,0];if(u){f=e?G(.1,.11,.16):nl(G(.62,.6,.6),.9+.1*J.hash(o,5,33));let t=kl(c*6),n=kl(s*22);if(t>.35&&t<.7&&n>.3&&n<.7&&s<l-.05&&s>.04){let t=J.hash(Math.trunc(c*6)+o*10,Math.trunc(s*22),34)>.62;f=e?t?G(1,.82,.5):G(.06,.07,.1):G(.45,.5,.56)}f[3]=1}else if(d){let t=J.fbm(i*60,s*30,3,35);f=e?G(.04,.06,.07):K(G(.36,.48,.34),G(.5,.62,.44),t),f[3]=+(W(0,.015,a-s)>0)}n.set(r,t,f)}}return n},branch(e){let{canvas:t,ctx:n}=ml(512,512);n.translate(0,512),n.scale(1,-1);let r=new Ol(7),i=(t,a,o,s,c)=>{let l={x:t.x+Math.cos(a)*o,y:t.y+Math.sin(a)*o};if(n.lineCap=`round`,n.lineWidth=s,n.strokeStyle=`rgb(82,66,56)`,n.beginPath(),n.moveTo(t.x,t.y),n.quadraticCurveTo((t.x+l.x)/2,(t.y+l.y)/2-o*.12,l.x,l.y),n.stroke(),e&&c<=1)for(let e=0;e<5;e++){let i=(e+1)/6,o={x:t.x+(l.x-t.x)*i,y:t.y+(l.y-t.y)*i},s=a+(e%2==0?.9:-.9),c=9+r.mod(5),u=.42+r.mod(20)/100;n.fillStyle=`rgb(76.5,${u*255},45.9)`,n.save(),n.translate(o.x+Math.cos(s)*c,o.y+Math.sin(s)*c),n.rotate(s),n.beginPath(),n.ellipse(0,0,c,c*.6,0,0,Math.PI*2),n.fill(),n.restore()}if(!(c<=0)){for(let e of[-1,1]){let n=.4+r.mod(40)/100,u={x:t.x+(l.x-t.x)*n,y:t.y+(l.y-t.y)*n};i(u,a+e*(.5+r.mod(30)/100)+.25,o*.55,s*.6,c-1)}i(l,a+.15,o*.6,s*.7,c-1)}};return r=new Ol(7),i({x:520,y:470},Math.PI*1.06,230,9,3),r=new Ol(9),i({x:530,y:330},Math.PI*.98,170,6,3),t}};function jl(e,t,n){return Math.min(Math.max(e,t),n)}function Ml(e){return Math.min(Math.max(e,0),1)}function Nl(e,t,n){return e+(t-e)*n}function Pl(e,t,n){let r=Ml((n-e)/(t-e));return r*r*(3-2*r)}function Fl(e,t,n,r,i){return e<=t||e>=i?0:e<n?(e-t)/(n-t):e>r?(i-e)/(i-r):1}function Il(e){return .6108*Math.exp(17.27*e/(e+237.3))}function Ll(e,t){return Il(e)*(1-Ml(t))}var Rl={allCases:[`sill0`,`sill1`,`sill2`,`sill3`,`table0`,`table1`,`shelf0`,`shelf1`],zone(e){switch(e){case`sill0`:case`sill1`:case`sill2`:case`sill3`:return`sill`;case`table0`:case`table1`:return`table`;case`shelf0`:case`shelf1`:return`shelf`}},distanceFromWindow(e){switch(Rl.zone(e)){case`sill`:return .12;case`table`:return 1;case`shelf`:return 1.6}},sunPatch(e){switch(e){case`sill0`:case`sill3`:return .85;case`sill1`:case`sill2`:return 1;case`table0`:return .35;case`table1`:return .25;case`shelf0`:case`shelf1`:return .08}},catReachable(e){return Rl.zone(e)!==`shelf`},nameRu(e){switch(Rl.zone(e)){case`sill`:return`подоконник`;case`table`:return`стол у окна`;case`shelf`:return`высокая полка`}}},zl={init(e,t,n,r){return{ppfd:e,temperature:t,humidity:n,directSun:r,vpd:Ll(t,n)}}},Bl=class e extends Error{kind;constructor(e,t){super(t),this.name=`LoadError`,this.kind=e}static missingResource(t){return new e(`missingResource`,`Нет файла данных ${t}`)}static invalid(t){return new e(`invalid`,t)}},Vl=null;function Hl(e,t){if(e==null)throw Bl.missingResource(t);if(!Array.isArray(e))throw Bl.invalid(`Файл ${t}: ожидался массив`);return e}function Ul(e){let t=new Map;for(let n of e){if(t.has(n.id))throw Bl.invalid(`Повторяется id ${n.id}`);t.set(n.id,n)}return t}var Wl={init(e,t,n,r,i=[]){return{species:Ul(e),soilComponents:Ul(t),mixPresets:n,pots:Ul(r),speciesOrder:e.map(e=>e.id),componentOrder:t.map(e=>e.id),potOrder:r.map(e=>e.id),fertilizers:Ul(i),fertilizerOrder:i.map(e=>e.id)}},load(e){let t=Wl.init(Hl(e.species,`species`),Hl(e.soilComponents,`soil_components`),Hl(e.soilMixes,`soil_mixes`),Hl(e.pots,`pots`),e.fertilizers==null?[]:Hl(e.fertilizers,`fertilizers`));return Wl.validate(t),t},get shared(){if(!Vl)throw Error(`GameData.shared не задан: вызовите GameData.setShared(GameData.load(json))`);return Vl},setShared(e){Vl=e},validate(e){for(let t of e.mixPresets)for(let n of Object.keys(t.parts))if(!e.soilComponents.has(n))throw Bl.invalid(`Смесь ${t.id}: нет компонента ${n}`);for(let t of e.species.values()){if(!e.mixPresets.some(e=>e.id===t.soil.recommendedMixID))throw Bl.invalid(`Вид ${t.id}: нет смеси ${t.soil.recommendedMixID}`);if(t.light.dliOptLow>t.light.dliOptHigh||t.temperature.optLow>t.temperature.optHigh)throw Bl.invalid(`Вид ${t.id}: перепутаны границы диапазона`)}},preset(e,t){return e.mixPresets.find(e=>e.id===t)}},Gl=18446744073709551615n,Kl=11400714819323198485n,ql=1/0x20000000000000;function Jl(e){return BigInt.asUintN(64,typeof e==`bigint`?e:BigInt(e))}function Yl(e){return Jl(e).toString()}function Xl(e){return Number(Jl(e)&4294967295n)}var Zl=class e{state;constructor(e){this.state=Jl(e)}static fromState(t){return new e(t.state)}toState(){return{state:this.state.toString()}}next(){this.state=this.state+Kl&Gl;let e=this.state;return e=(e^e>>30n)*13787848793156543929n&Gl,e=(e^e>>27n)*10723151780598845931n&Gl,e^e>>31n}unit(){return Number(this.next()>>11n)*ql}range(e,t){return e+(t-e)*this.unit()}chance(e){return this.unit()<e}static hash(t,n=0n,r=0n){let i=new e(Jl(t)^Jl(n)*Kl&Gl^Jl(r)*14029467366897019727n&Gl);return i.next(),i.next()}static hashUnit(t,n=0n,r=0n){return Number(e.hash(t,n,r)>>11n)*ql}};function Ql(e){let t=Zl.fromState(e.rng),n=t.next();return e.rng=t.toState(),n}var $l={contains(e,t){return t>=e.low&&t<=e.high}},eu={leafMass(e,t){return t/e.growth.specificLeafArea},leafArea(e,t){let n=t*e.morphology.leafWidthRatio,r;switch(e.morphology.leafShape){case`heart`:r=.68;break;case`spatulate`:r=.62;break;case`ovate`:r=.66;break;case`kidney`:case`round`:r=.75}return r*t*n}},tu=[`N`,`P`,`K`,`Ca`,`Mg`,`Fe`],nu={N:{nameRu:`азот`,mobile:!0},P:{nameRu:`фосфор`,mobile:!0},K:{nameRu:`калий`,mobile:!0},Ca:{nameRu:`кальций`,mobile:!1},Mg:{nameRu:`магний`,mobile:!0},Fe:{nameRu:`железо`,mobile:!1}},ru={zero(){return{N:0,P:0,K:0,Ca:0,Mg:0,Fe:0,FeChelate:0}}},iu={full(){return{N:1,P:1,K:1,Ca:1,Mg:1,Fe:1}}},au={tap:{nameRu:`Из-под крана`,summary:`Жёсткая: кальций, магний и гидрокарбонаты. Со временем подщелачивает грунт и оставляет белый налёт.`,Ca:45,Mg:12,salts:160,alkalinity:1},filtered:{nameRu:`Фильтрованная`,summary:`Из кувшина-фильтра: солей и щёлочности примерно втрое меньше.`,Ca:15,Mg:4,salts:55,alkalinity:.3},distilled:{nameRu:`Дистиллированная`,summary:`Без солей вовсе, как дождевая. Не засоляет грунт, но и кальция с магнием не даёт.`,Ca:0,Mg:0,salts:0,alkalinity:0}},ou={plain(e=`tap`){return{water:e,fertilizerID:null,unitsPerL:0}}},su={N:22,P:3,K:22,Ca:9,Mg:2.2,Fe:.08},cu={N:.5,P:.08,K:.35,Mg:.05},lu={N:40,P:8,K:40,Ca:40,Mg:12,Fe:.8};function uu(e){switch(e){case`low`:return .4;case`medium`:return 1;case`high`:return 1.3}}function du(e){switch(e){case`low`:return 2.6;case`medium`:return 3;case`high`:return 3.5}}function fu(e,t){switch(e){case`Fe`:return 1-.8*Pl(6.3,7.6,t);case`P`:return Math.min(.4+.6*Pl(4.6,5.8,t),1-.6*Pl(7,8.2,t));case`Ca`:case`Mg`:return .5+.5*Pl(4.5,5.6,t);case`N`:case`K`:return .75+.25*Pl(4.5,5.6,t)}}var pu={N:1,P:.25,K:.8,Ca:.6,Mg:.7,Fe:.05,FeChelate:.8},mu=e=>jl(e,3.5,8.5),hu={fresh(e,t,n,r){return{id:e,ageHours:0,targetLengthCm:t,expansion:0,chlorophyll:.85,burn:0,tipBurn:0,chill:0,dust:0,farina:0,senescence:0,dried:!1,variegation:0,shapeSeed:n,side:r,interveinal:0,purple:0,edgeBurn:0,cupped:0}},lengthCm(e){return e.targetLengthCm*(.18+.82*e.expansion)},damage(e){return Math.min(1,e.burn+e.tipBurn*.6+e.chill+(e.edgeBurn??0)*.5)},isFunctional(e){return!e.dried}},Y={blank(e,t,n,r,i,a){return{id:e,speciesID:t,name:``,containerID:n,formSeed:i,origin:a,bornHour:r,stage:`juvenile`,nodes:[],hoursSinceNode:0,leafCounter:0,water:.85,energy:0,hoursWithoutWater:0,rootMass:0,rootHealth:1,rootRot:0,rootLayers:[.5,.35,.15],rootAdaptHours:0,waterRoots:[],cutting:null,dliHistory:[],dliToday:0,acclimation:.5,leanX:0,leanZ:0,stress:0,immunity:.8,peakLeafArea:0,isWilting:!1,isDormant:!1,flowerProgress:0,mistHours:0,dead:!1,deathCause:null,careLog:[],nutrition:iu.full(),shoots:[],apexRemoved:!1,budTimer:0,history:[]}},log(e,t,n,r=0){e.careLog.push({hour:n,kind:t,amount:r}),e.careLog.length>120&&e.careLog.splice(0,e.careLog.length-120)},allNodes(e){if(!e.shoots||e.shoots.length===0)return e.nodes;let t=[...e.nodes];for(let n of e.shoots)t.push(...n.nodes);return t},allLeaves(e){let t=[];for(let n of Y.allNodes(e))for(let e of n.leaves)t.push(e);return t},livingLeaves(e){let t=[];for(let n of Y.allNodes(e))for(let e of n.leaves)e.dried||t.push(e);return t},leafCount(e){return Y.livingLeaves(e).length},trueNodeCount(e){let t=0;for(let n of e.nodes)n.isCotyledon||t++;return t},stemLengthCm(e){return e.nodes.reduce((e,t)=>e+t.internodeCm,0)},averageDLI(e){return e.dliHistory.length===0?e.dliToday:e.dliHistory.reduce((e,t)=>e+t,0)/e.dliHistory.length},totalWaterRootCm(e){return e.waterRoots.reduce((e,t)=>e+t.lengthCm,0)},leafArea(e,t){return Y.livingLeaves(e).reduce((e,n)=>e+eu.leafArea(t,hu.lengthCm(n)),0)},functionalLeafArea(e,t){return Y.livingLeaves(e).reduce((e,n)=>{let r=eu.leafArea(t,hu.lengthCm(n)),i=n.chlorophyll*(1-hu.damage(n))*(1-.3*n.dust)*(1-.5*(n.interveinal??0));return e+r*Math.max(0,i)},0)},leafMass(e,t){return eu.leafMass(t,Y.leafArea(e,t))},stemMass(e,t){let n=Y.stemLengthCm(e);for(let t of e.shoots??[])for(let e of t.nodes)n+=e.internodeCm;return n*t.growth.stemMassPerCm},health(e,t){if(e.dead)return 0;let n=Y.functionalLeafArea(e,t),r=Ml(n/Math.max(e.peakLeafArea*.7,n,.5)),i=e.cutting?.inWater===!0?1-(e.cutting?.rot??0):e.rootHealth,a=Pl(.15,.6,e.water);return Ml(.55*r+.3*i+.15*a)},turgor(e){return Pl(.3,.75,e.water)}},gu={potID(e){return e.kind.kind===`pot`?e.kind.potID:null},isJar(e){return e.kind.kind===`jar`}},_u=3,X={layerCount:_u,init(e,t,n,r=.5){let i=Math.max(Object.values(e).reduce((e,t)=>e+t,0),1e-9),a=[];for(let t of Object.keys(e).sort()){let r=e[t];r!==void 0&&r>0&&n.soilComponents.has(t)&&a.push({componentID:t,fraction:r/i})}let o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0;for(let e of a){let t=n.soilComponents.get(e.componentID);o+=t.porosity*e.fraction,s+=t.fieldCapacity*e.fraction,c+=t.ph*e.fraction,l+=t.dryDensity*e.fraction,t.hydrophobicWhenDry&&(u+=e.fraction),d+=t.nutrients*e.fraction,f+=t.compactionPerYear*e.fraction,p+=(t.ca??0)*e.fraction,m+=(t.mg??0)*e.fraction}let h=a.find(e=>e.componentID===`sand`)?.fraction??0;o-=.15*h*(1-h);let g={parts:a,porosity:o,fieldCapacity:Math.min(s,o-.02),ph:c,dryDensity:l,hydrophobicShare:u,nutrients:d,nutr:{N:250*d*t,P:50*d*t,K:220*d*t,Ca:p*t,Mg:m*t,Fe:(.5+6*d)*t,FeChelate:0},salts:60*d*t,granules:[],layerWater:[],anaerobic:Array(_u).fill(0),compaction:0,compactionRate:f,volumeL:t},_=g.fieldCapacity*X.layerVolumeML(g);return g.layerWater=Array.from({length:_u},()=>_*r),g},layerVolumeML(e){return e.volumeL*1e3/_u},saturation(e,t){return X.effectivePorosity(e)*X.layerVolumeML(e)},capacity(e,t){let n=X.effectiveFieldCapacity(e)*X.layerVolumeML(e);return t===2?Math.min(X.saturation(e,t),n*1.3):n},effectivePorosity(e){return e.porosity*(1-e.compaction*.3)},effectiveFieldCapacity(e){return Math.min(e.fieldCapacity*(1+e.compaction*.2),X.effectivePorosity(e)-.01)},moistureRatio(e,t){return e.layerWater[t]/Math.max(X.capacity(e,t),1e-6)},airFraction(e,t){return Math.max(0,X.saturation(e,t)-e.layerWater[t])/X.layerVolumeML(e)},availability(e,t){return Ml((X.moistureRatio(e,t)-.12)/.43000000000000005)},totalWater(e){return e.layerWater.reduce((e,t)=>e+t,0)},ec(e){let t=e.nutr,n=e.salts+t.N*1.2+t.K+t.Ca*.25+t.Mg*.3+t.P*.3,r=X.totalCapacity(e)/1e3;return n/Math.max(r,.001)/640},totalCapacity(e){let t=0;for(let n=0;n<_u;n++)t+=X.capacity(e,n);return t}},vu={init(e=400){return{capacityML:e,waterML:e*.85,freshness:1,hoursSinceChange:0}},levelFraction(e){return e.waterML/e.capacityML}},yu={init(){return{place:{kind:`sillEnd`},activity:`sleeping`,untilHour:0,lastSniffed:[]}}},bu={init(e){return e>=79&&e<172?`spring`:e>=172&&e<266?`summer`:e>=266&&e<355?`autumn`:`winter`},nameRu(e){switch(e){case`spring`:return`весна`;case`summer`:return`лето`;case`autumn`:return`осень`;case`winter`:return`зима`}}},xu={difficultyAllCases:[`beginner`,`amateur`,`botanist`],init(e={}){return{latitude:e.latitude??55.75,windowAzimuth:e.windowAzimuth??90,plantsCannotDie:e.plantsCannotDie??!1,difficulty:e.difficulty??`beginner`}}},Su={isGrowthMoment(e){return e.kind===`newLeaf`||e.kind===`firstRoot`||e.kind===`germinated`}},Z={formatVersion:2,defaultStartDayOfYear:79,init(e,t,n=8){return{version:Z.formatVersion,seed:Yl(e),rng:new Zl(e).toState(),hour:n,startDayOfYear:Z.defaultStartDayOfYear,settings:t,containers:[],plants:[],seedPackets:[],cat:yu.init(),events:[],nextID:1,compostedMassG:0}},makeID(e){let t=e.nextID;return e.nextID+=1,t},dayIndex(e){return Math.trunc(e.hour/24)},hourOfDay(e){return e.hour%24},dayOfYear(e){return(e.startDayOfYear+Z.dayIndex(e))%365},season(e){return bu.init(Z.dayOfYear(e))},plant(e,t){return e.plants.find(e=>e.id===t)},container(e,t){return e.containers.find(e=>e.id===t)},plantIndex(e,t){let n=e.plants.findIndex(e=>e.id===t);return n<0?void 0:n},containerIndex(e,t){let n=e.containers.findIndex(e=>e.id===t);return n<0?void 0:n},plantsIn(e,t){return e.plants.filter(e=>e.containerID===t)},containerAt(e,t){return e.containers.find(e=>e.spot===t)},freeSpots(e){return Rl.allCases.filter(t=>Z.containerAt(e,t)===void 0)},emit(e,t,n=null,r=null){let i={id:Z.makeID(e),hour:e.hour,kind:t,plantID:n,containerID:r};e.events.push(i),e.events.length>400&&e.events.splice(0,e.events.length-400)},eventsSince(e,t){return e.events.filter(e=>e.hour>=t)}},Cu=Math.PI/180,wu={deg:Cu,declination(e){return 23.44*Math.sin(2*Math.PI*(284+e)/365)},sun(e,t,n){let r=wu.declination(e)*Cu,i=n*Cu,a=15*(t-12)*Cu,o=Math.sin(i)*Math.sin(r)+Math.cos(i)*Math.cos(r)*Math.cos(a),s=Math.asin(jl(o,-1,1)),c=(Math.sin(r)-Math.sin(s)*Math.sin(i))/Math.max(Math.cos(s)*Math.cos(i),1e-6),l=Math.acos(jl(c,-1,1))/Cu;return t>12&&(l=360-l),{elevationDeg:s/Cu,azimuthDeg:l}},dayLength(e,t){let n=wu.declination(e)*Cu,r=-Math.tan(t*Cu)*Math.tan(n);return r<=-1?24:r>=1?0:2*Math.acos(r)/Cu/15},clearness(e,t){let n=Zl.hashUnit(e.seed,BigInt(t),49421n),r=(e.startDayOfYear+t)%365,i=.5+.25*Math.sin(2*Math.PI*(r-100)/365);return jl(n*.6+i*.6-.05,.35,1)},outdoorPPFD(e,t){return e.elevationDeg>0?2e3*Math.sin(e.elevationDeg*Cu)**1.15*t:0},outdoorTemperature(e){return 5.8+12.5*Math.sin(2*Math.PI*(e-110)/365)},isHeatingSeason(e){return wu.outdoorTemperature(e)<8},microclimate(e,t,n){let r=Math.trunc(n/24),i=n%24+.5,a=(e.startDayOfYear+r)%365,o=wu.sun(a,i,e.settings.latitude),s=wu.clearness(e,r),c=wu.outdoorPPFD(o,s),l=Math.abs(o.azimuthDeg-e.settings.windowAzimuth)%360;l>180&&(l=360-l);let u=o.elevationDeg>3&&l<85?Math.cos(l*Cu)*Math.min(1,(o.elevationDeg-3)/10):0,d=.8*s,f=.2+.3*(1-s),p=.5/(1+(Rl.distanceFromWindow(t)/.6)**2),m=Rl.sunPatch(t),h=c*.75*(d*u*m+f*p),g=wu.outdoorTemperature(a),_=wu.isHeatingSeason(a),v=i>=7&&i<22,y,b;if(_)y=v?22:20,b=.3;else{let e=Math.max(0,g-12)*.5;y=(v?21.5:19.5)+e,b=.5}switch(Rl.zone(t)){case`sill`:_&&(y-=v?2:3.5,b-=.05),y+=4*(u*m*s);break;case`table`:y+=+u*m*s;break;case`shelf`:y+=1}return zl.init(Math.max(0,h),y,jl(b,.15,.9),u*m>.3&&s>.6)}},Tu=.9,Eu=.757,Du=1.517,Ou={wallZ:-.3,glassZ:-.4,window:{x0:-.5,x1:.5,y0:.95,y1:2.25},sillTop:Tu,tableTop:Eu,shelfTop:Du,leftWallX:-1.3,rightWallX:1.6,position(e){switch(e){case`sill0`:return[-.33,Tu,-.17];case`sill1`:return[-.11,Tu,-.17];case`sill2`:return[.11,Tu,-.17];case`sill3`:return[.33,Tu,-.17];case`table0`:return[.76,Eu,.4];case`table1`:return[1.07,Eu,.58];case`shelf0`:return[-1.19,Du,1.25];case`shelf1`:return[-1.19,Du,1.58]}},zone(e){return Rl.zone(e)},surfaceDrop(e){switch(Rl.zone(e)){case`sill`:return .9;case`table`:return .757;case`shelf`:return 1.5}},viewDirection(e){switch(Rl.zone(e)){case`sill`:return U([.1,0,1]);case`table`:return U([-.1,0,1]);case`shelf`:return U([1,0,.1])}},CatSpot:{sillEnd:[.54,Tu,-.16],tableCorner:[1.16,Eu,.76],cushion:[1.04,.792,.26],floorRadiator:[.06,0,-.05]},views:[`sill`,`table`,`shelf`],View:{title(e){return e===`sill`?`Подоконник`:e===`table`?`Стол`:`Полка`},eye(e){return e===`sill`?[.1,1.04,.92]:e===`table`?[.98,1.34,1.32]:[-.3,1.7,1.42]},target(e){return e===`sill`?[.1,.72,-.2]:e===`table`?[.92,.84,.46]:[-1.19,1.62,1.42]},horizontalFOV(e){return e===`sill`?50:e===`table`?44:46},zone(e){return e}}},ku=null;function Au(){if(ku)return ku;let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,0,16,16,16);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.45,`rgba(255,255,255,0.8)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,32,32),ku=new ci(e)}var ju=class{points;pos;col;vel;age;life;count=0;carry=0;killBelowY=null;o;constructor(e){this.o=e,this.pos=new Float32Array(e.max*3),this.col=new Float32Array(e.max*3),this.vel=new Float32Array(e.max*3),this.age=new Float32Array(e.max),this.life=new Float32Array(e.max);let t=new br;t.setAttribute(`position`,new ar(this.pos,3).setUsage(Je)),t.setAttribute(`color`,new ar(this.col,3).setUsage(Je)),t.setDrawRange(0,0);let n=new ei({size:e.size,map:Au(),vertexColors:!0,transparent:!0,opacity:e.opacity??1,depthWrite:!1,blending:e.additive?2:1,sizeAttenuation:!0,toneMapped:!1});this.points=new ai(t,n),this.points.frustumCulled=!1,this.points.renderOrder=5}get alive(){return this.count}emit(e,t,n){if(this.count>=this.o.max)return;let r=this.count++;this.pos.set([e.x,e.y,e.z],r*3),this.vel.set([t.x,t.y,t.z],r*3),this.age[r]=0,this.life[r]=n}emitRate(e,t,n){this.carry+=e*t;let r=new R,i=new R;for(;this.carry>=1;){--this.carry;let e=n(r,i);this.emit(r,i,e)}e<=0&&(this.carry=0)}update(e){let{pos:t,vel:n,age:r,life:i,col:a}=this,o=this.o.gravity??0,s=this.o.noise??0,c=this.o.color,l=0;for(;l<this.count;){if(r[l]+=e,this.killBelowY!==null&&t[l*3+1]<this.killBelowY&&n[l*3+1]<0&&(r[l]=i[l]),r[l]>=i[l]){let e=--this.count;l!==e&&(t.copyWithin(l*3,e*3,e*3+3),n.copyWithin(l*3,e*3,e*3+3),r[l]=r[e],i[l]=i[e]);continue}let u=l*3;s>0&&(n[u]+=(Math.random()-.5)*s*e,n[u+1]+=(Math.random()-.5)*s*e,n[u+2]+=(Math.random()-.5)*s*e),n[u+1]+=o*e,t[u]+=n[u]*e,t[u+1]+=n[u+1]*e,t[u+2]+=n[u+2]*e;let d=r[l]/i[l],f=this.o.fade?Math.sin(Math.min(1,d)*Math.PI):1;a[u]=c.r*f,a[u+1]=c.g*f,a[u+2]=c.b*f,l++}let u=this.points.geometry;u.setDrawRange(0,this.count),u.attributes.position.needsUpdate=!0,u.attributes.color.needsUpdate=!0,this.points.visible=this.count>0}dispose(){this.points.geometry.dispose(),this.points.material.dispose()}},Mu=class{parts=new Map;add(e,t,n){let r=this.parts.get(t);r||(r=new cl,this.parts.set(t,r)),r.append(e,n)}build(e,t){let n=[...this.parts.keys()];if(n.length===0)return null;let{geometry:r}=cl.geometry(n.map(e=>this.parts.get(e))),i=new Wr(r,n);return i.name=e,i.castShadow=t,i.receiveShadow=!0,i}},Nu=(e,t,n)=>new z().setRGB(e,t,n,He),Pu=class{root=new vn;sun=new pa(0xffffff,0);windowFill=new pa(0xffffff,0);bounce=new Xi(0xffffff,0xffffff,0);ceiling=new ua(0xffffff,0,6,2);lamp=new ua(0xffffff,0,4,2);sky;dust=new ju({max:160,size:.0028,color:Nu(1,.95,.85).multiplyScalar(.7),additive:!0,fade:!0,noise:.006});skylineDay;skylineNight;branchLeafy;branchBare;lastNight=null;lastBranchK=-1;solid=new Mu;noShadow=new Mu;constructor(){this.root.name=`room`,this.sky=new Wr(q.quad(7,5).toGeometry()),this.build()}box(e,t,n,r=1,i=!0){(i?this.solid:this.noShadow).add(q.box(e,r),n,rl(t))}aoStrip(e,t,n,r,i=new yt){let a=new Wr(q.quad(e,t).toGeometry(),El.shared.aoBand(r));a.position.set(n[0],n[1],n[2]),a.quaternion.copy(i),a.renderOrder=1,this.root.add(a)}outdoor(e,t,n){let r=new Mr({map:e,alphaTest:.5,toneMapped:!1}),i=new Wr(q.quad(t[0],t[1]).toGeometry(),r);return i.position.set(n[0],n[1],n[2]),this.root.add(i),i}build(){let e=El.shared,t=e.plaster(),n=e.plaster(G(.72,.76,.66),`plasterSage2`),r=e.wood(0),i=e.wood(1),a=e.wood(2),o=Ou.window,s=Ou.wallZ,c=.12,l=Ou.leftWallX,u=Ou.rightWallX;this.box([o.x0-l,2.7,c],[(l+o.x0)/2,1.35,s-c/2],t),this.box([u-o.x1,2.7,c],[(u+o.x1)/2,1.35,s-c/2],t),this.box([o.x1-o.x0,o.y0,c],[0,o.y0/2,s-c/2],t),this.box([o.x1-o.x0,2.7-o.y1,c],[0,(2.7+o.y1)/2,s-c/2],t),this.box([.05,2.7,3.2],[l-.025,1.35,1.3],n),this.box([.05,2.7,3.2],[u+.025,1.35,1.3],t);let d=e.cached(`floorPlanks`,()=>new Ei({map:e.texture(`floorPlanksTex`,()=>Al.floorPlanks().toTexture(!0)),roughness:.5,clearcoat:.35,clearcoatRoughness:.3}));this.box([u-l,.02,3.4],[.15,-.01,1.3],d,.8,!1),this.box([u-l,.08,.015],[.15,.04,s+.008],a);let f=.05,p=Ou.glassZ;this.box([o.x1-o.x0,f,.06],[0,o.y1-f/2,p],a),this.box([o.x1-o.x0,f,.06],[0,o.y0+f/2,p],a),this.box([f,o.y1-o.y0,.06],[o.x0+f/2,(o.y0+o.y1)/2,p],a),this.box([f,o.y1-o.y0,.06],[o.x1-f/2,(o.y0+o.y1)/2,p],a),this.box([.04,o.y1-o.y0,.05],[0,(o.y0+o.y1)/2,p],a),this.box([o.x1-o.x0,.035,.05],[0,1.86,p],a),this.box([.01,o.y1-o.y0,.12],[o.x0-.005,(o.y0+o.y1)/2,s-.06],t),this.box([.01,o.y1-o.y0,.12],[o.x1+.005,(o.y0+o.y1)/2,s-.06],t),this.box([o.x1-o.x0,.01,.12],[0,o.y1+.005,s-.06],t);let m=new Wr(q.quad(o.x1-o.x0,o.y1-o.y0).toGeometry(),e.glass(1,.06));m.position.set(0,(o.y0+o.y1)/2,p-.005),m.name=`glass`,m.renderOrder=3,this.root.add(m),this.box([1.5,.035,.4],[0,Ou.sillTop-.0175,-.22],r,1.2),this.solid.add(q.tube([[-.75,Ou.sillTop-.0175,-.02],[.75,Ou.sillTop-.0175,-.02]],[.0175,.0175],16,!1),r);let h=e.solid(`radiatorMatte`,.9,.88,.83,.68,0,.08),g=new cl,_=s+.085;for(let e=0;e<9;e++){let t=-.38+e*.093;for(let e of[-.026,.026])g.append(q.tube([[t,.2,_+e],[t,.65,_+e]],[.019,.019],10,!1));g.append(q.box([.012,.45,.05]),rl([t,.425,_])),g.append(q.box([.07,.05,.095]),rl([t,.2,_])),g.append(q.box([.07,.05,.095]),rl([t,.65,_]))}for(let e of[.2,.65])g.append(q.tube([[-.42,e,_],[.40399999999999997,e,_]],[.03,.03],14));g.append(q.tube([[-.46,0,_],[-.46,.2,_],[-.41000000000000003,.2,_]],[.012,.012,.012],10)),this.solid.add(g,h),this.aoStrip(1.5,.32,[0,Ou.sillTop-.035-.16,s+.002],.9);let v=e.linen();for(let e of[-.7,.7]){let t=new cl;for(let e=0;e<=24;e++)for(let n=0;n<=48;n++){let r=n/48,i=e/24,a=.82+.18*(1-i),o=(r-.5)*.36*a,s=r*Math.PI*7+Math.sin(r*11)*.6,c=Math.sin(s)*(.03+.025*(1-i))+J.value(r*5,i*3,41)*.01;t.positions.push(o,i*1.75,c),t.uvs.push(r*2,(1-i)*4)}for(let e=0;e<24;e++)for(let n=0;n<48;n++){let r=e*49+n,i=r+49;t.indices.push(r,r+1,i,r+1,i+1,i)}t.computeNormals(),this.solid.add(t,v,rl([e,.62,s+.06]))}this.box([1.9,.018,.018],[0,2.4,s+.07],e.solid(`rod`,.55,.42,.28,.4,.6));let y=[.92,Ou.tableTop,.5];this.box([.82,.035,.62],[y[0],y[1]-.0175,y[2]],i,1.2);for(let e of[-.36,.36])for(let t of[-.26,.26])this.box([.04,Ou.tableTop-.035,.04],[y[0]+e,(Ou.tableTop-.035)/2,y[2]+t],i);let b=Ou.CatSpot.cushion;this.solid.add(q.ellipsoid([.13,.03,.11],10,24),e.solid(`cushion`,.8,.62,.55,.95),rl([b[0],b[1]-.012,b[2]]));let x=[1.27,Ou.tableTop,.24];this.solid.add(q.lathe([[.05,0],[.05,.01],[.012,.02],[.008,.26],[0,.27]],24),e.solid(`lampbase`,.85,.78,.62,.3,0,.6),rl(x)),this.solid.add(q.lathe([[.11,0],[.07,.13]],30),v,rl([x[0],x[1]+.2,x[2]])),this.lamp.color=Nu(1,.78,.52),this.lamp.position.set(x[0],x[1]+.24,x[2]),this.root.add(this.lamp);let S=[-1.19,Ou.shelfTop,1.42];this.box([.22,.03,.85],[S[0],S[1]-.015,S[2]],r);for(let t of[-.32,.32])this.box([.02,.12,.02],[-1.285,Ou.shelfTop-.09,S[2]+t],e.solid(`bracket`,.25,.22,.2,.4,.8));let C=[[.55,.3,.25,.2],[.35,.45,.38,.23],[.85,.75,.55,.18],[.3,.36,.52,.21]],w=1.78;C.forEach((t,n)=>{let r=.025+n%2*.01;this.box([.15,t[3],r],[-1.2,Ou.shelfTop+t[3]/2,w],e.solid(`book${n}`,t[0],t[1],t[2],.8)),w-=r+.003}),this.sky.material=e.sky(30,.8),this.sky.position.set(0,1.6,-3.2),this.root.add(this.sky),this.sun.color=Nu(1,.93,.82),this.sun.castShadow=!0;let T=this.sun.shadow;T.mapSize.set(2048,2048);let E=T.camera;E.left=-1.25,E.right=1.25,E.top=1.25,E.bottom=-1.25,E.near=.5,E.far=8,T.bias=-4e-4,T.normalBias=.004,T.radius=2,E.layers.enable(2),this.root.add(this.sun,this.sun.target),this.windowFill.color=Nu(.85,.9,1),this.windowFill.position.set(0,1.9,-.6),this.windowFill.target.position.set(0,.6,1.5),this.root.add(this.windowFill,this.windowFill.target),this.bounce.color=Nu(.85,.9,1),this.bounce.groundColor=Nu(1,.86,.7),this.root.add(this.bounce),this.ceiling.color=Nu(1,.82,.6),this.ceiling.position.set(.3,2.45,.9),this.root.add(this.ceiling),this.decorate(e,i);let D=this.solid.build(`roomStatic`,!0);D&&(dl(D),this.root.add(D));let O=this.noShadow.build(`roomStaticNoShadow`,!1);O&&this.root.add(O),this.root.add(this.dust.points)}decorate(e,t){let n=Ou.wallZ,r=Ou.leftWallX,i=Ou.rightWallX,a=e.solid(`handle`,.96,.96,.94,.3,0,.5);for(let e of[-.045,.045])this.box([.018,.03,.02],[e,1.42,Ou.glassZ+.035],a),this.box([.014,.11,.014],[e,1.37,Ou.glassZ+.05],a);this.aoStrip(i-r,.3,[.15,.002,n+.15],.35,ol(-Math.PI/2,[1,0,0]).multiply(ol(Math.PI,[0,0,1]))),this.aoStrip(3,.3,[r+.15,.002,1.3],.35,ol(Math.PI/2,[0,1,0]).multiply(ol(-Math.PI/2,[1,0,0])).multiply(ol(Math.PI,[0,0,1]))),this.aoStrip(.85,.18,[r+.002,Ou.shelfTop-.03-.09,1.42],.4,ol(Math.PI/2,[0,1,0]));let o=e.cached(`rug`,()=>new Ti({map:e.texture(`rugTex`,()=>Al.rug().toTexture(!0,{repeat:!1})),roughness:.98}));this.noShadow.add(q.disc(.55,64,.004),o,rl([.92,0,.55]));let s=e.canvasMaterial(`print`,()=>Al.botanicalPrint(),.7),c=(e,n)=>{let r=.4,i=.022,a=new Ut().compose(new R(...e),n,new R(1,1,1));this.noShadow.add(q.quad(.3,r),s,a.clone().multiply(rl([0,0,.004])));let o=[[[.344,i,.02],[0,.21100000000000002,.01]],[[.344,i,.02],[0,-.2-i/2,.01]],[[i,r,.02],[-.15-i/2,0,.01]],[[i,r,.02],[.161,0,.01]]];for(let[e,n]of o)this.solid.add(q.box(e),t,a.clone().multiply(rl(n)))};c([1.08,1.42,n+.002],new yt),c([r+.002,1.88,1.42],ol(Math.PI/2,[0,1,0]));let l=rl([-1.19,Ou.shelfTop,1.42]);this.solid.add(q.lathe([[0,0],[.026,0],[.026,.05],[0,.05]],24,1,!0),e.solid(`wax`,.95,.9,.8,.6),l);let u=new Wr(q.lathe([[.03,0],[.031,.075],[.029,.075]],24,1,!0).toGeometry(),e.glass(.95,.14));u.position.set(-1.19,Ou.shelfTop,1.42),u.renderOrder=2,this.root.add(u),this.box([.16,.025,.11],[-1.19,Ou.shelfTop+.0125,1.1],e.solid(`bookA`,.62,.36,.3,.8)),this.box([.14,.02,.1],[-1.19,Ou.shelfTop+.035,1.1],e.solid(`bookB`,.4,.48,.4,.8));let d=(t,n)=>e.texture(t,n);this.skylineDay=this.outdoor(d(`skylineDay`,()=>Al.skyline(!1).toTexture(!0,{repeat:!1})),[6,1.5],[0,1,-2.8]),this.skylineNight=this.outdoor(d(`skylineNight`,()=>Al.skyline(!0).toTexture(!0,{repeat:!1})),[6,1.5],[0,1,-2.8]),this.skylineNight.visible=!1;let f=e=>{let t=new ci(Al.branch(e));return t.colorSpace=He,t};this.branchLeafy=this.outdoor(d(`branchLeafy`,()=>f(!0)),[1.1,1.1],[.42,1.95,-.95]),this.branchBare=this.outdoor(d(`branchBare`,()=>f(!1)),[1.1,1.1],[.42,1.95,-.95])}updateOutdoor(e,t,n){let r=e<.3;r!==this.lastNight&&(this.lastNight=r,this.skylineDay.visible=!r,this.skylineNight.visible=r),this.branchLeafy.visible=t,this.branchBare.visible=!t;let i=Math.floor((.12+.88*e)*20),a=i!==this.lastBranchK;this.lastBranchK=i;for(let e of[this.branchLeafy,this.branchBare])a&&e.material.color.setRGB(i/20,i/20,i/20,He),e.visible&&(e.rotation.z=Math.sin(n*.6)*.015+Math.sin(n*1.7)*.006)}},Fu={ellipsoid(e,t,n,r,i){let a=(e-r[0])/i[0],o=(t-r[1])/i[1],s=(n-r[2])/i[2],c=Math.sqrt(a*a+o*o+s*s),l=Math.sqrt((a/i[0])**2+(o/i[1])**2+(s/i[2])**2);return l>1e-6?c*(c-1)/l:-Math.min(i[0],i[1],i[2])},capsule(e,t,n,r,i,a,o){let s=e-r[0],c=t-r[1],l=n-r[2],u=i[0]-r[0],d=i[1]-r[1],f=i[2]-r[2],p=Math.max(0,Math.min(1,(s*u+c*d+l*f)/(u*u+d*d+f*f)));return Math.hypot(s-u*p,c-d*p,l-f*p)-(a+(o-a)*p)},sphere(e,t,n,r,i){return Math.hypot(e-r[0],t-r[1],n-r[2])-i},smin(e,t,n){let r=Math.max(n-Math.abs(e-t),0)/n;return Math.min(e,t)-r*r*n*.25},ssub(e,t,n){let r=Math.max(n-Math.abs(-t-e),0)/n;return Math.max(e,-t)+r*r*n*.25}},Iu=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],Lu=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],Ru={mesh(e,t,n,r){let i=Math.ceil((t[0]-e[0])/n)+1,a=Math.ceil((t[1]-e[1])/n)+1,o=Math.ceil((t[2]-e[2])/n)+1,s=(e,t,n)=>(n*a+t)*i+e,c=new Float32Array(i*a*o);for(let t=0;t<o;t++)for(let o=0;o<a;o++)for(let a=0;a<i;a++)c[s(a,o,t)]=r(e[0]+a*n,e[1]+o*n,e[2]+t*n);let l=new cl,u=new Int32Array(i*a*o).fill(-1),d=new Float32Array(8),f=0;for(let t=0;t<o-1;t++)for(let o=0;o<a-1;o++)for(let a=0;a<i-1;a++){let i=0;for(let e=0;e<8;e++){let n=Iu[e];d[e]=c[s(a+n[0],o+n[1],t+n[2])],d[e]<0&&i++}if(i===0||i===8)continue;let p=0,m=0,h=0,g=0;for(let[e,t]of Lu){if(d[e]<0==d[t]<0)continue;let n=d[e]/(d[e]-d[t]),r=Iu[e],i=Iu[t];p+=r[0]+(i[0]-r[0])*n,m+=r[1]+(i[1]-r[1])*n,h+=r[2]+(i[2]-r[2])*n,g++}let _=e[0]+(a+p/g)*n,v=e[1]+(o+m/g)*n,y=e[2]+(t+h/g)*n;u[s(a,o,t)]=f++,l.positions.push(_,v,y);let b=n*.5,x=r(_+b,v,y)-r(_-b,v,y),S=r(_,v+b,y)-r(_,v-b,y),C=r(_,v,y+b)-r(_,v,y-b),w=Math.hypot(x,S,C);w>1e-9?(x/=w,S/=w,C/=w):(x=0,S=1,C=0),l.normals.push(x,S,C)}let p=(e,t,n,r,i)=>{let a=u[e],o=u[t],s=u[n],c=u[r];a<0||o<0||s<0||c<0||(i?l.indices.push(a,s,o,a,c,s):l.indices.push(a,o,s,a,s,c))};for(let e=1;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=0;n<i-1;n++){let r=c[s(n,t,e)],i=c[s(n+1,t,e)];r<0!=i<0&&p(s(n,t-1,e-1),s(n,t,e-1),s(n,t,e),s(n,t-1,e),!(r<0))}for(let e=1;e<o-1;e++)for(let t=0;t<a-1;t++)for(let n=1;n<i-1;n++){let r=c[s(n,t,e)],i=c[s(n,t+1,e)];r<0!=i<0&&p(s(n-1,t,e-1),s(n-1,t,e),s(n,t,e),s(n,t,e-1),!(r<0))}for(let e=0;e<o-1;e++)for(let t=1;t<a-1;t++)for(let n=1;n<i-1;n++){let r=c[s(n,t,e)],i=c[s(n,t,e+1)];r<0!=i<0&&p(s(n-1,t-1,e),s(n,t-1,e),s(n,t,e),s(n-1,t,e),!(r<0))}let m=l.positions,h=l.normals,g=l.indices;for(let e=0;e+2<g.length;e+=3){let t=g[e]*3,n=g[e+1]*3,r=g[e+2]*3,i=m[n]-m[t],a=m[n+1]-m[t+1],o=m[n+2]-m[t+2],s=m[r]-m[t],c=m[r+1]-m[t+1],l=m[r+2]-m[t+2],u=a*l-o*c,d=o*s-i*l,f=i*c-a*s,p=h[t]+h[n]+h[r],_=h[t+1]+h[n+1]+h[r+1],v=h[t+2]+h[n+2]+h[r+2];if(u*p+d*_+f*v<0){let t=g[e+1];g[e+1]=g[e+2],g[e+2]=t}}return l}},zu={front:{upper:.088,lower:.084},hind:{upper:.096,lower:.098},paw:.011},{ellipsoid:Bu,capsule:Vu,smin:Hu,ssub:Uu,sphere:Wu}=Fu,Gu=new Map;function Ku(e,t){let n=Gu.get(e);return n||(n=t(),Gu.set(e,n)),n}var qu=e=>new z().setRGB(e,e,e,He).r;function Ju(e,t){let n=El.shared;return n.cached(`furshell-${e}-${t}`,()=>{let r=new Ei({map:n.texture(`furtex-${e}-${t}`,()=>yl.fur(e,t,t?64:512).toTexture(!0)),alphaMap:n.texture(`furmask`,()=>{let e=yl.strandMask(512).toTexture(!1,{mipmaps:!1});return e.repeat.set(2,2),e}),vertexColors:!0,roughness:.75,specularIntensity:.25,side:2,alphaTest:.01,sheen:1,sheenColor:new z().setRGB(.26,.23,.21,He),sheenRoughness:.55});return r.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float shellCut;
varying float vShellCut;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShellCut = shellCut;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vShellCut;`).replace(`#include <alphatest_fragment>`,`if (diffuseColor.a < vShellCut) discard;`)},r.customProgramCacheKey=()=>`furshell-v1`,r})}var Yu=2.3,Xu=1.8,Zu={bodySDF(e){return e===`loaf`?(e,t,n)=>{let r=Math.abs(n),i=Bu(e,t,n,[-.01,.07,0],[.13,.07,.09]);return i=Hu(i,Bu(e,t,n,[-.08,.074,0],[.075,.074,.094]),.04),i=Hu(i,Bu(e,t,n,[.075,.064,0],[.065,.06,.076]),.035),i=Hu(i,Vu(e,t,n,[.1,.075,0],[.13,.09,0],.038,.032),.025),i=Hu(i,Bu(e,t,r,[.135,.015,.028],[.03,.015,.02]),.016),Math.max(i,-t)}:(e,t,n)=>{let r=Math.abs(n),i=Bu(e,t,n,[-.045,.066,0],[.08,.066,.074]);return i=Hu(i,Bu(e,t,r,[-.032,.058,.042],[.068,.056,.04]),.03),i=Hu(i,Vu(e,t,n,[-.04,.07,0],[.03,.168,0],.062,.048),.04),i=Hu(i,Bu(e,t,n,[.045,.152,0],[.046,.06,.05]),.03),i=Hu(i,Vu(e,t,n,[.042,.19,0],[.058,.228,0],.036,.031),.025),i=Hu(i,Vu(e,t,r,[.06,.14,.022],[.075,.016,.022],.018,.014),.02),i=Hu(i,Bu(e,t,r,[.086,.012,.022],[.022,.012,.016]),.012),i=Hu(i,Bu(e,t,r,[.012,.012,.05],[.045,.013,.019]),.02),Math.max(i,-t)}},walkTorsoSDF(){return(e,t,n)=>{let r=Math.abs(n),i=Bu(e,t,n,[.085,.168,0],[.082,.066,.06]);return i=Hu(i,Bu(e,t,n,[-.015,.166,0],[.11,.06,.064]),.05),i=Hu(i,Bu(e,t,n,[-.115,.17,0],[.072,.066,.066]),.05),i=Hu(i,Bu(e,t,r,[.1,.15,.03],[.04,.05,.03]),.03),i=Hu(i,Bu(e,t,r,[-.12,.15,.034],[.05,.055,.032]),.03),i=Hu(i,Vu(e,t,n,[.13,.19,0],[.18,.232,0],.044,.036),.04),i=Uu(i,Bu(e,t,n,[-.05,.085,0],[.06,.03,.08]),.03)}},walkTorsoMesh(){return Ku(`walk-torso`,()=>{let e=Ru.mesh([-.21,.07,-.1],[.23,.28,.1],.0055,Zu.walkTorsoSDF());for(let t=0;t<e.positions.length;t+=3)e.positions[t]*=Zu.walkTorsoScaleX,e.positions[t+1]+=Zu.walkTorsoLift;return e})},walkTorsoScaleX:.86,walkTorsoLift:.032,legSegmentMesh(e,t,n,r){return Ku(`leg-${e}-${t}-${n}-${r}`,()=>{let i=zu.paw,a=(a,o,s)=>{let c=Vu(a,o,s,[0,0,0],[0,-e,0],t,n);return r&&(c=Hu(c,Bu(a,o,s,[.007,-e-i*.15,0],[.016,i,.013]),.012)),c},o=[-t-.01,-e-.03,-t-.01],s=[t+.035,t+.01,t+.01];return Ru.mesh(o,s,.0042,a)})},eyeCenter:[.031,.008,.0185],eyeRadius:.0101,headSDF(e){let t=Zu.eyeCenter,n=Zu.eyeRadius,r=[t[0]+.001,t[1],t[2]];return(t,i,a)=>{let o=Math.abs(a),s=Bu(t,i,a,[-.004,.004,0],[.043,.038,.042]);return s=Hu(s,Bu(t,i,o,[.012,-.012,.019],[.027,.023,.022]),.012),s=Hu(s,Bu(t,i,a,[.034,0,0],[.019,.012,.011]),.01),s=Hu(s,Bu(t,i,o,[.041,-.013,.009],[.015,.012,.012]),.008),s=Hu(s,Bu(t,i,a,[.03,-.027,0],[.014,.009,.013]),.008),s=Hu(s,Vu(t,i,a,[-.012,-.02,0],[-.04,-.045,0],.03,.032),.02),e&&(s=Uu(s,Wu(t,i,o,r,n*1.02),.003)),s}},bodyMesh(e){return Ku(`body-${e}`,()=>e===`loaf`?Ru.mesh([-.19,-.006,-.115],[.2,.16,.115],.0058,Zu.bodySDF(`loaf`)):Ru.mesh([-.14,-.006,-.1],[.13,.26,.1],.0055,Zu.bodySDF(`sit`)))},headMesh(e){return Ku(`head-${e}`,()=>Ru.mesh([-.075,-.08,-.06],[.06,.055,.06],.0028,Zu.headSDF(e)))},cylindricalUV(e,t,n,r){return[(Math.atan2(e[2],e[1]-t)+Math.PI)/(2*Math.PI),1-(e[0]-n)/(r-n)]},fixSeam(e){let t=new Map;for(let n=0;n+2<e.indices.length;n+=3){let r=[e.indices[n],e.indices[n+1],e.indices[n+2]],i=r.map(t=>e.uvs[t*2]);if(!(Math.max(...i)-Math.min(...i)<=.5))for(let a=0;a<3;a++){if(i[a]>=.5)continue;let o=r[a],s=t.get(o);if(s!==void 0){e.indices[n+a]=s;continue}let c=e.vertexCount;e.positions.push(e.positions[o*3],e.positions[o*3+1],e.positions[o*3+2]),e.normals.push(e.normals[o*3],e.normals[o*3+1],e.normals[o*3+2]),e.uvs.push(e.uvs[o*2]+1,e.uvs[o*2+1]),t.set(o,c),e.indices[n+a]=c}}},furred(e,t,n,r){let i={...t,length:t.length*Yu,shells:t.shells>0?Math.round(t.shells*Xu):0},a=e.clone();if(n){a.uvs=[];for(let e=0;e<a.vertexCount;e++)a.uvs.push(...n(a.pos(e)))}Zu.fixSeam(a);let o=[],s=[];for(let e=0;e+2<a.indices.length;e+=3){let t=a.indices[e],n=a.indices[e+1],i=a.indices[e+2];(r(H(V(V(a.pos(t),a.pos(n)),a.pos(i)),1/3),U(V(V(a.nrm(t),a.nrm(n)),a.nrm(i))))?s:o).push(t,n,i)}let c=El.shared,l=new vn,u=e=>{let t=e.clone();t.indices=o;let n=e.clone();return n.indices=s,[t,n]};{let[e,t]=u(a),n=new Wr(cl.geometry([e,t]).geometry,[c.fur(i.kind,!1,0,i.shells),c.fur(i.kind,!0,0,i.shells)]);n.receiveShadow=!0,(i.castsShadow??!0)&&dl(n),n.name=`furBase`,l.add(n)}if(i.shells<=0)return l;let d=a.vertexCount,f=i.shells,p=new Float32Array(d*3*f),m=new Float32Array(d*3*f),h=new Float32Array(d*2*f),g=new Float32Array(d*3*f),_=new Float32Array(d*f),v=[];for(let e=0;e<d;e++){let t=a.nrm(e),n=Jc(i.comb,H(t,Yc(i.comb,t)));Zc(n)>1e-5&&(n=U(n)),v.push(n)}let y=new Uint8Array(d);for(let e of s)y[e]=1;for(let e=1;e<=f;e++){let t=e/f,n=i.length*t,r=i.length*.7*t*t,o=Math.floor((.1+.62*t)*20)/20,s=qu(.55+.45*t),c=qu(.78+.22*t),l=(e-1)*d;for(let e=0;e<d;e++){let t=a.pos(e),i=a.nrm(e),u=v[e],d=(l+e)*3;p[d]=t[0]+i[0]*n+u[0]*r,p[d+1]=t[1]+i[1]*n+u[1]*r,p[d+2]=t[2]+i[2]*n+u[2]*r,m[d]=i[0],m[d+1]=i[1],m[d+2]=i[2],h[(l+e)*2]=a.uvs[e*2],h[(l+e)*2+1]=a.uvs[e*2+1];let f=y[e]?c:s;g[d]=g[d+1]=g[d+2]=f,_[l+e]=o}}let b=[];for(let e of[o,s])for(let t=0;t<f;t++)for(let n of e)b.push(n+t*d);let x=new br;x.setAttribute(`position`,new ar(p,3)),x.setAttribute(`normal`,new ar(m,3)),x.setAttribute(`uv`,new ar(h,2)),x.setAttribute(`color`,new ar(g,3)),x.setAttribute(`shellCut`,new ar(_,1)),x.setIndex(d*f>65535?new ar(new Uint32Array(b),1):new ar(new Uint16Array(b),1)),x.addGroup(0,o.length*f,0),x.addGroup(o.length*f,s.length*f,1),x.computeBoundingSphere();let S=new Wr(x,[Ju(i.kind,!1),Ju(i.kind,!0)]);return S.name=`furShells`,S.castShadow=!1,l.add(S),l},eye(){return new Wr(new cl().append(q.ellipsoid([Zu.eyeRadius,Zu.eyeRadius,Zu.eyeRadius],16,24),il(Math.PI,[0,1,0])).toGeometry(),El.shared.catEye())},ear(e){let t=new cl;for(let e=0;e<=8;e++){let n=e/8*.94,r=.021*(1-n)*(1-.15*n),i=.036*n;for(let e=0;e<=14;e++){let a=Math.PI*.5+e/14*Math.PI;t.positions.push(Math.cos(a)*r*.75,i,Math.sin(a)*r),t.uvs.push(e/14,n)}}for(let e=0;e<8;e++)for(let n=0;n<14;n++){let r=e*15+n,i=r+15;t.indices.push(r,i,r+1,r+1,i,i+1)}if(t.computeNormals(),t.normals[0]>0&&(t=t.flipped()),e)return t;let n=t.flipped(.0022);for(let e=0;e<n.positions.length;e+=3)n.positions[e]*=.74,n.positions[e+1]=n.positions[e+1]*.84+.002,n.positions[e+2]*=.74;return n},whiskers(e){let t=new cl;for(let n=0;n<5;n++){let r=[.041,-.011-n*.0022,e*(.013+n%2*.002)],i=(n-2)*.12,a=.058+n*7%3*.006,o=[];for(let t=0;t<=6;t++){let n=t/6,s=[.25-.55*n,-.08*n*n+i*.4,e*(1-.1*n)];o.push(V(V(r,H(U(s),a*n)),[0,-.006*n*n,0]))}t.append(q.tube(o,o.map((e,t)=>4e-4*(1-t/7)+8e-5),4,!1))}for(let n=0;n<2;n++){let r=[.034,.02+n*.004,e*.02],i=[0,1,2,3,4].map(t=>{let n=t/4;return V(r,[.003*n,.014*n,e*.008*n])});t.append(q.tube(i,i.map((e,t)=>3e-4*(1-t/5)+6e-5),4,!1))}return t},head(e,t){let n=El.shared,r=new vn;r.add(Zu.furred(Zu.headMesh(e),{kind:`head`,length:.0035,shells:t,comb:[-1,.1,0]},e=>Zu.cylindricalUV(e,-.005,-.075,.06),(e,t)=>e[0]>.024&&e[1]<-.008||e[0]>.03&&e[1]<0&&Math.abs(e[2])<.022&&t[0]>.2));let i=[],a=[],o=new ll,s=Zu.eyeCenter;for(let c of[-1,1]){if(e){let e=Zu.eye();e.position.set(s[0],s[1],s[2]*c),e.quaternion.copy(ol(c*.42,[0,1,0]).multiply(ol(.08,[0,0,1]))),r.add(e),i.push(e)}else{let e=[s[0]+.004,s[1]-.001,s[2]*c],t=[0,1,2,3,4,5,6].map(t=>{let n=t/6-.5;return V(e,[-Math.abs(n)*.004-n*n*.006,-n*n*.006,c*n*.016*-1])});o.add(`lid`,q.tube(t,t.map(()=>7e-4),5))}let l=new vn;l.position.set(-.008,.033,.024*c),l.quaternion.copy(ol(-c*.16,[1,0,0]).multiply(ol(-.08,[0,0,1]))),l.scale.setScalar(1.12),l.add(Zu.furred(Zu.ear(!0),{kind:`head`,length:.0028,shells:Math.min(2,t),comb:[0,-1,0],castsShadow:!1},e=>[.5+e[2]*4,.45+e[1]*2],()=>!1));let u=new ll;u.add(`inner`,Zu.ear(!1));let d=new cl;for(let e=0;e<4;e++){let t=[.002,.006+e*.004,c*.002*(e%2)];d.append(q.tube([t,V(t,[.004,.005,0])],[35e-5,8e-5],3,!1))}u.add(`tuft`,d);let f=u.build();l.add(new Wr(f.geometry,[n.solid(`catEarInner`,.24,.17,.17,.75),n.solid(`catTuft`,.1,.09,.09,.6)])),r.add(l),a.push(l),o.add(`whisker`,Zu.whiskers(c))}o.add(`nose`,q.ellipsoid([.0055,.0042,.0075],8,12),new Ut().makeTranslation(.0505,-.004,0));let c=new cl;c.append(q.tube([[.049,-.008,0],[.048,-.013,0]],[5e-4,5e-4],4));for(let e of[-1,1])c.append(q.tube([[.048,-.013,0],[.047,-.0155,e*.004],[.045,-.0145,e*.008]],[5e-4,5e-4,4e-4],4));o.add(`mouth`,c);let l={lid:n.solid(`catLid`,.03,.03,.03,.6),whisker:n.solid(`whisker`,.96,.95,.9,.3),nose:n.solid(`catNose`,.16,.13,.13,.3),mouth:n.solid(`catMouth`,.25,.14,.11,.6)},u=o.build();return r.add(new Wr(u.geometry,u.keys.map(e=>l[e]))),{root:r,eyes:i,ears:a}},tail(e,t){let n=q.tube(e,e.map((t,n)=>.016-n/e.length*.004),12,!0),r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Qc(e[t],e[t-1]));let i=Math.max(r[r.length-1]??1,1e-4);for(let t=0;t<n.vertexCount;t++){let a=Math.min(Math.floor(t/13),e.length-1);n.uvs[t*2+1]=r[a]/i}return Zu.furred(n,{kind:`tail`,length:.007,shells:t,comb:U(Jc(e[0],e[e.length-1]))},null,()=>!1)}},Qu=new R(.162,.112,.004),$u=new R(.072,.246,0),ed=new R(.176,.276,0),td=4,nd=2,rd=.3,id=.24,ad=.62,od=2.4,sd=(e,t)=>e+Math.random()*(t-e),cd=e=>Math.atan2(Math.sin(e),Math.cos(e)),ld=(e,t)=>Math.atan2(-t,e),ud=e=>e===`sill`?Ou.sillTop:Ou.tableTop,dd=e=>e.y>(Ou.sillTop+Ou.tableTop)/2?`sill`:`table`,fd=-.055,pd=.3,md=1.21,hd=.63,gd=-.05,_d=.27,vd=class{root=new vn;loaf=new vn;sit=new vn;walk=new vn;rig=new vn;loafBody;sitBody;walkBody;sitHead;loafHead;walkHead;loafTail;sitTail;walkTail;legs=[];eyes=[];ears=[];furShells=[];shellsOn=!0;time=0;twitchTimer=2;blinkTimer=3;blink=0;flickTimer=5;flick=0;pose=`loaf`;shown=`loaf`;target=new R;targetYaw=0;yaw=0;steps=[];stepT=0;gait=0;activity=`sleeping`;pickBox=new Vn(new R(-.18,-.02,-.11),new R(.18,.22,.11));constructor(){this.root.name=`cat`,this.build(),this.buildWalk(),this.root.add(this.loaf,this.sit,this.walk),this.sit.visible=!1,this.walk.visible=!1,this.root.traverse(e=>{e.name===`furShells`&&this.furShells.push(e)})}build(){let e=Zu.furred(Zu.bodyMesh(`loaf`),{kind:`body`,length:.0045,shells:td,comb:[-1,-.35,0]},e=>Zu.cylindricalUV(e,.07,-.19,.2),(e,t)=>e[0]>.11&&e[1]<.033||e[0]>.125&&t[0]>.55&&e[1]<.085);this.loaf.add(e),this.loafBody=e;let t=Zu.head(!1,3);t.root.position.copy(Qu),t.root.quaternion.copy(ol(-.22,[0,0,1]).multiply(ol(.12,[1,0,0]))),this.loaf.add(t.root),this.loafHead=t.root;for(let e of t.ears)this.ears.push({ear:e,base:e.quaternion.clone(),until:-1});let n=[];for(let e=0;e<=16;e++){let t=Math.PI*(.98-.56*e/16),r=e<3?.04-e*.008:.016;n.push([Math.cos(t)*.15-.01,r,Math.sin(t)*.1])}this.loafTail=Zu.tail(n,td),this.loaf.add(this.loafTail);let r=Zu.furred(Zu.bodyMesh(`sit`),{kind:`body`,length:.0045,shells:td,comb:[-.4,-1,0]},e=>[(Math.atan2(e[2],-e[0])+Math.PI)/(2*Math.PI),1-e[1]/.26],(e,t)=>e[0]>.04&&e[1]>.06&&e[1]<.215&&Math.abs(e[2])<.04&&t[0]>.35||e[1]<.03&&e[0]>.045||e[1]<.02&&e[0]>.03);this.sit.add(r),this.sitBody=r;let i=Zu.head(!0,3);i.root.position.copy($u),i.root.quaternion.copy(ol(-.08,[0,0,1])),this.sit.add(i.root),this.sitHead=i.root,this.eyes=i.eyes;for(let e of i.ears)this.ears.push({ear:e,base:e.quaternion.clone(),until:-1});let a=[];for(let e=0;e<=16;e++){let t=Math.PI*(1-.85*e/16),n=e<3?.03-e*.006:.016;a.push([Math.cos(t)*.12-.01,n,Math.sin(t)*.1])}this.sitTail=Zu.tail(a,td),this.sit.add(this.sitTail)}buildWalk(){this.walk.add(this.rig);let e=Zu.furred(Zu.walkTorsoMesh(),{kind:`body`,length:.0045,shells:td,comb:[-1,-.3,0]},e=>Zu.cylindricalUV(e,.197,-.18,.2),(e,t)=>e[1]<.155&&e[0]>-.05||e[0]>.11&&t[0]>.3&&e[1]<.235&&Math.abs(e[2])<.035);this.rig.add(e),this.walkBody=e;let t=Zu.head(!0,3);t.root.position.copy(ed),t.root.quaternion.copy(ol(-.12,[0,0,1])),this.rig.add(t.root),this.walkHead=t.root,this.eyes.push(...t.eyes);for(let e of t.ears)this.ears.push({ear:e,base:e.quaternion.clone(),until:-1});let n=[];for(let e=0;e<=16;e++){let t=e/16;n.push([-.07*Math.sin(t*1.6)+.03*t*t,.2*t-.04*t*t*t,.008*Math.sin(t*3)])}let r=new vn;r.position.set(-.158,.222,0),r.add(Zu.tail(n,td)),this.rig.add(r),this.walkTail=r;for(let e of[{front:!0,side:1,phase:.25,x:.084},{front:!0,side:-1,phase:.75,x:.084},{front:!1,side:1,phase:0,x:-.1},{front:!1,side:-1,phase:.5,x:-.1}]){let t=e.front?zu.front:zu.hind,n=e.front?-.08:.42,r=e.front?.1:-.95,i=t.upper*Math.cos(n)+t.lower*Math.cos(n+r)+zu.paw,a=new vn;a.position.set(e.x,i,e.side*(e.front?.034:.038));let o=Zu.furred(Zu.legSegmentMesh(t.upper,e.front?.024:.034,e.front?.017:.02,!1),{kind:`body`,length:.004,shells:nd,comb:[0,-1,0]},e=>[.5+Math.atan2(e[2],e[0])/(2*Math.PI),-e[1]/.2],t=>e.front&&t[0]>.004&&t[1]>-.03);a.add(o);let s=new vn;s.position.set(0,-t.upper,0);let c=Zu.furred(Zu.legSegmentMesh(t.lower,e.front?.016:.017,.012,!0),{kind:`body`,length:.0035,shells:nd,comb:[0,-1,0]},e=>[.5+Math.atan2(e[2],e[0])/(2*Math.PI),.4-e[1]/.2],n=>n[1]<-t.lower+.014||e.front&&n[0]>.006);s.add(c),a.add(s),this.rig.add(a),this.legs.push({hip:a,knee:s,front:e.front,phase:e.phase,upper:t.upper,lower:t.lower,a1:n,a2:r,pivotY:i})}}setPose(e){this.pose=e,this.steps.length===0&&this.shown!==e&&this.show(e)}show(e){this.shown=e,this.loaf.visible=e===`loaf`,this.sit.visible=e===`sit`,this.walk.visible=e===`walk`}get isWalking(){return this.steps.length>0}move(e,t,n=!1){let r=new R(e[0],e[1],e[2]);n?(this.root.position.copy(r),this.yaw=t,this.root.quaternion.copy(ol(t,[0,1,0])),this.target.copy(r),this.targetYaw=t,this.steps=[],this.show(this.pose)):r.distanceTo(this.target)<=.01&&Math.abs(cd(t-this.targetYaw))<=.01||(this.target.copy(r),this.targetYaw=t,this.plan())}plan(){let e=this.root.position.clone(),t=[];this.steps.length>0&&this.shown===`walk`||t.push({kind:`rise`,dur:this.shown===`loaf`?.7:.4});let n=e,r=this.yaw;for(let i of this.route(e,this.target)){let e=i.to.clone().sub(n),a=ld(e.x,e.z);if(i.jump)Math.abs(cd(a-r))>.2&&t.push({kind:`turn`,to:a}),t.push({kind:`crouch`,dur:.4}),t.push({kind:`jump`,a:n.clone(),b:i.to.clone(),dur:.5,apex:.07}),t.push({kind:`land`,dur:.32});else{if(Math.hypot(e.x,e.z)<.012){n=i.to;continue}Math.abs(cd(a-r))>.35&&t.push({kind:`turn`,to:a}),t.push({kind:`walk`,a:n.clone(),b:i.to.clone()})}r=a,n=i.to}t.push({kind:`turn`,to:this.targetYaw}),t.push({kind:`settle`,dur:.45}),this.steps=t,this.stepT=0,this.show(`walk`)}route(e,t){let n=[],r=(e,t,n)=>new R(e,t,n),i=ud(`sill`),a=ud(`table`),o=(e,t)=>{Math.abs(e.x-t.x)>.06&&(e.z<-.08499999999999999&&n.push({to:r(e.x,i,fd),jump:!1}),n.push({to:r(t.x,i,fd),jump:!1})),n.push({to:t.clone(),jump:!1})},s=(e,t)=>{e.z>.5?n.push({to:r(md,e.y,e.z),jump:!1},{to:r(md,a,pd),jump:!1}):Math.abs(e.z-pd)>.05&&n.push({to:r(e.x,a,pd),jump:!1}),t.z>.5?n.push({to:r(md,a,pd),jump:!1},{to:r(md,a,t.z),jump:!1}):Math.abs(t.z-pd)>.05&&n.push({to:r(t.x,a,pd),jump:!1}),n.push({to:t.clone(),jump:!1})},c=dd(e),l=dd(t),u=r(hd,i,gd),d=r(hd,a,_d);return c===l?c===`sill`?o(e,t):s(e,t):c===`sill`?(o(e,u),n.push({to:d,jump:!0}),s(d,t)):(s(e,d),n.push({to:u,jump:!0}),o(u,t)),n}updateDetail(e){let t=e.distanceTo(this.root.position)<2.2;if(t!==this.shellsOn){this.shellsOn=t;for(let e of this.furShells)e.visible=t}}poseLegs(e,t,n,r){let i=0;for(let a of this.legs){let o=((e+a.phase)%1+1)%1,s=a.upper+a.lower,c,l=0;if(o<ad)c=1-2*o/ad;else{let e=(o-ad)/.38;c=-1+2*W(0,1,e),l=Math.sin(e*Math.PI)}let u=id*ad*.5*c*t/s,d=a.a1+Math.asin(Math.max(-.9,Math.min(.9,u))),f=a.a2,p=l*t;a.front?(d+=p*.3,f-=p*.85):(d+=p*.3,f-=p*.55),n>0?a.front?(d-=n*.55,f+=n*1.15):(d+=n*.45,f-=n*.85):n<0&&(f*=1+.6*n),r!==0&&(d+=a.front?r*.9:-r*.8),a.hip.rotation.set(0,0,d),a.knee.rotation.set(0,0,f);let m=a.upper*Math.cos(d)+a.lower*Math.cos(d+f)+zu.paw;i+=a.pivotY-m-(r===0?l*t*.012:0)}this.rig.position.y=r===0?-Math.max(0,i/this.legs.length):0}stepMotion(e){let t=e,n=0,r=0,i=0,a=0;for(;t>1e-6&&this.steps.length>0;){let e=this.steps[0],o=t,s=!1;switch(e.kind){case`rise`:case`crouch`:case`land`:case`settle`:{let n=this.stepT;this.stepT=Math.min(e.dur,this.stepT+t),o=this.stepT-n;let i=W(0,1,this.stepT/e.dur);e.kind===`rise`?r=1-i:e.kind===`crouch`?(r=i*.9,a=-i*.06):r=e.kind===`land`?.7*(1-i):i*.9,s=this.stepT>=e.dur;break}case`turn`:{let r=cd(e.to-this.yaw),i=od*t;Math.abs(r)<=i?(this.yaw=e.to,o=Math.abs(r)/od,s=!0):this.yaw+=Math.sign(r)*i,this.gait+=od*o*.1/id,n=.5;break}case`walk`:{let r=e.a.distanceTo(e.b),i=this.stepT;this.stepT=Math.min(r,this.stepT+rd*t),o=(this.stepT-i)/rd,this.gait+=(this.stepT-i)/id,this.root.position.copy(e.a).lerp(e.b,r>0?this.stepT/r:1);let a=e.b.clone().sub(e.a);this.yaw+=cd(ld(a.x,a.z)-this.yaw)*Math.min(1,t*8),n=Math.min(1,.4+this.stepT/.08,.4+(r-this.stepT)/.08),s=this.stepT>=r;break}case`jump`:{let n=this.stepT;this.stepT=Math.min(e.dur,this.stepT+t),o=this.stepT-n;let c=this.stepT/e.dur,l=Math.max(e.a.y,e.b.y)+e.apex-e.a.y;this.root.position.copy(e.a).lerp(e.b,c),this.root.position.y=e.a.y+this.arcY(c,l,e.b.y-e.a.y),i=Math.sin(c*Math.PI),r=-i*.8,a=(.5-c)*.5,s=this.stepT>=e.dur;break}}t-=Math.max(o,1e-4),s&&(this.steps.shift(),this.stepT=0,this.steps.length===0&&(this.root.position.copy(this.target),this.yaw=this.targetYaw,this.show(this.pose)))}if(this.yaw=cd(this.yaw),this.root.quaternion.copy(ol(this.yaw,[0,1,0])),this.shown===`walk`){this.poseLegs(this.gait,n,r,i),this.rig.rotation.z=a;let e=Math.sin(this.gait*Math.PI*4)*.003*n;this.rig.position.y+=e,this.walkHead.position.set(ed.x,ed.y-e*.6-r*.012,ed.z),this.walkTail.rotation.set(Math.sin(this.gait*Math.PI*2)*.12*n,0,-.2*Math.max(0,r)-i*.5)}}arcY(e,t,n){let r=2*(t+Math.sqrt(Math.max(0,t*(t-n))));return(n-r)*e*e+r*e}update(e){this.time+=e;let t=this.time;this.steps.length>0&&this.stepMotion(e);let n=this.activity===`sleeping`,r=Math.sin(t*(n?1.5:2.3));this.loafBody.scale.set(1,1+r*.022,1+r*.012),this.sitBody.scale.set(1+r*.008,1+r*.01,1+r*.008),this.walkBody.scale.set(1,1+r*.006,1+r*.006),this.loafHead.position.set(Qu.x,Qu.y+r*.0015,Qu.z),this.flickTimer-=e,this.flickTimer<0&&(this.flickTimer=sd(4,10),this.flick=1),this.flick=Math.max(0,this.flick-e*1.2);let i=Math.sin(t*.9)*.02+Math.sin(this.flick*Math.PI*3)*this.flick*.08;if(this.loafTail.quaternion.copy(ol(i*(n?.4:1),[0,1,0])),this.sitTail.quaternion.copy(ol(i,[0,1,0])),this.twitchTimer-=e,this.twitchTimer<0){this.twitchTimer=sd(2,6);let e=this.ears[Math.floor(Math.random()*this.ears.length)];e&&(e.ear.quaternion.copy(e.base).multiply(ol(.4,[1,0,0])),e.until=t+.15)}for(let e of this.ears)e.until>0&&t>=e.until&&(e.ear.quaternion.copy(e.base),e.until=-1);this.blinkTimer-=e,this.blinkTimer<0&&(this.blinkTimer=sd(2.5,6),this.blink=1),this.blink=Math.max(0,this.blink-e*7);let a=1-Math.sin(this.blink*Math.PI)*.9;for(let e of this.eyes)e.scale.set(1,a,1);let o;switch(this.activity){case`snorted`:o=.8*Math.sin(Math.min(1,t%3)*Math.PI);break;case`watchingJar`:o=Math.sin(t*.7)*.25;break;default:o=Math.sin(t*.23)*.18}this.sitHead.quaternion.copy(ol(o,[0,1,0]).multiply(ol(-.08+Math.sin(t*.31)*.04,[0,0,1])))}},yd=class e{root=new vn;pivot=new vn;stream=new ju({max:260,size:.0032,color:new z().setRGB(.86,.93,1,He),additive:!1,opacity:.8,gravity:-9.8});splash=new ju({max:160,size:.0034,color:new z().setRGB(.9,.95,1,He),additive:!1,opacity:.75,gravity:-9.8});streamMesh;wetSpot;wetness=0;time=0;flowSmooth=0;spoutTip=[.17,.115,0];flow=0;static speed=.55;target=null;home=new R;constructor(){this.root.name=`can`;let e=El.shared,t=e.solid(`canEnamel`,.55,.66,.56,.25,0,.8),n=e.solid(`canBrass`,.82,.64,.36,.3,.9);this.root.add(this.pivot);let r=new ll;r.add(`enamel`,q.lathe([[0,0],[.055,0],[.058,.01],[.06,.08],[.05,.095],[.02,.1],[0,.101]],32,1,!1)),r.add(`enamel`,q.tube([[.04,.02,0],[.09,.05,0],[.14,.09,0],this.spoutTip],[.012,.009,.007,.006],10)),r.add(`brass`,q.lathe([[.006,0],[.016,.012],[.016,.014]],16),rl(this.spoutTip).multiply(il(-Math.PI/2.6,[0,0,1])));let i=[];for(let e=0;e<=12;e++){let t=e/12*Math.PI;i.push([-.035+Math.cos(t)*-.04,.1+Math.sin(t)*.05,0])}r.add(`enamel`,q.tube(i,i.map(()=>.006),8));let a=r.build(),o=new Wr(a.geometry,a.keys.map(e=>e===`brass`?n:t));o.castShadow=!0,this.pivot.add(o),this.root.visible=!1;let s=bd();this.streamMesh=new Wr(new br,new Ei({color:new z().setRGB(.92,.97,1,He),alphaMap:s,transparent:!0,opacity:.88,roughness:.03,metalness:0,emissive:new z().setRGB(.12,.15,.18,He),sheen:0,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2.2,depthWrite:!1,side:2})),this.streamMesh.frustumCulled=!1,this.streamMesh.renderOrder=3,this.streamMesh.visible=!1,this.wetSpot=new Wr(new pi(1,40).rotateX(-Math.PI/2),new Ei({color:new z().setRGB(.05,.035,.025,He),transparent:!0,opacity:0,alphaMap:xd(),roughness:.2,clearcoat:1,clearcoatRoughness:.08,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.wetSpot.renderOrder=1,this.wetSpot.visible=!1}get visible(){return this.root.visible}set visible(e){this.root.visible=e}place(e,t,n=null){this.root.scale.setScalar(.8);let r=ol(t,[0,1,0]),i=sl(r,[-.12,-.01,0]);this.root.position.set(e[0]+i[0],e[1]+i[1],e[2]+i[2]),this.root.quaternion.copy(r),this.home.copy(this.root.position),this.target=n?new R(...n):null,this.stream.killBelowY=n?n[1]:null,this.splash.killBelowY=n?n[1]-.002:null,this.wetness=0,n&&this.wetSpot.position.set(n[0],n[1]+.0015,n[2]),this.target&&this.aim(1,1)}landing(){if(!this.target)return null;this.root.updateMatrixWorld(!0);let t=this.pivot.matrixWorld,n=new R(...this.spoutTip).applyMatrix4(t),r=new R(1,-.2,0).transformDirection(t).multiplyScalar(e.speed),i=n.y-this.target.y,a=(r.y+Math.sqrt(Math.max(0,r.y*r.y+19.6*i)))/9.8;return{tip:n,at:new R(n.x+r.x*a,this.target.y,n.z+r.z*a)}}aim(e,t=8){let n=this.landing();if(!n||!this.target)return;let r=new R(this.target.x-n.at.x,0,this.target.z-n.at.z),i=this.root.position.clone().addScaledVector(r,Math.min(1,e*t)).clone().sub(this.home);i.y=0,i.length()>.12&&i.setLength(.12),this.root.position.set(this.home.x+i.x,this.home.y,this.home.z+i.z)}set(e,t){this.pivot.quaternion.copy(ol(-e*.9,[0,0,1])),this.flow=t}update(t){this.time+=t;let n=this.root.visible;n&&this.target&&this.aim(t),this.flowSmooth+=((n?this.flow:0)-this.flowSmooth)*Math.min(1,t*10);let r=this.flowSmooth,i=n&&r>.02?this.landing():null;if(i&&this.target){this.buildStream(i.tip,r),this.pivot.updateWorldMatrix(!0,!1);let n=new R(1,-.2,0).transformDirection(this.pivot.matrixWorld);this.stream.emitRate(40*r,t,(t,r)=>(t.copy(i.tip),r.copy(n).multiplyScalar(e.speed*(.9+Math.random()*.2)).add(new R((Math.random()-.5)*.06,(Math.random()-.5)*.06,(Math.random()-.5)*.06)),.6));let a=i.at;this.splash.emitRate(160*r,t,(e,t)=>{let n=Math.random()*Math.PI*2,i=Math.random()*.006;e.set(a.x+Math.cos(n)*i,a.y+.001,a.z+Math.sin(n)*i);let o=.12+Math.random()*.25*r;return t.set(Math.cos(n)*o,.25+Math.random()*.45*r,Math.sin(n)*o),.3}),this.wetness=Math.min(1,this.wetness+t*(.25+.6*r)),this.wetSpot.position.set(a.x,this.target.y+.0015,a.z)}else this.streamMesh.visible=!1,this.wetness=Math.max(0,this.wetness-t*.18);let a=this.wetness;if(this.wetSpot.visible=a>.01&&!!this.target,this.wetSpot.visible){let e=.012+.03*Math.sqrt(a);this.wetSpot.scale.set(e,1,e),this.wetSpot.material.opacity=.55*Math.min(1,a*2)}let o=this.streamMesh.material;o.alphaMap&&(o.alphaMap.offset.y=-this.time*3.2),this.stream.update(t),this.splash.update(t)}buildStream(t,n){if(!this.target)return;let r=this.pivot.matrixWorld,i=new R(1,-.2,0).transformDirection(r).multiplyScalar(e.speed),a=t.y-this.target.y,o=(i.y+Math.sqrt(Math.max(0,i.y*i.y+19.6*a)))/9.8,s=.0018+.0026*Math.sqrt(n),c=[],l=[];for(let e=0;e<=14;e++){let n=o*e/14;c.push(new R(t.x+i.x*n,t.y+i.y*n-4.9*n*n,t.z+i.z*n)),l.push(new R(i.x,i.y-9.8*n,i.z).normalize())}let u=new Float32Array(360),d=new Float32Array(u.length),f=new Float32Array(240),p=[],m=new R(0,1,0);for(let e=0;e<=14;e++){let t=l[e],n=new R().crossVectors(t,m);n.lengthSq()<1e-6&&n.set(1,0,0),n.normalize();let r=new R().crossVectors(t,n).normalize(),i=e/14,a=s*(1-.45*i)*(1+.12*Math.sin(this.time*37+i*19));for(let t=0;t<=7;t++){let o=t/7*Math.PI*2,s=n.clone().multiplyScalar(Math.cos(o)).addScaledVector(r,Math.sin(o)),l=(e*8+t)*3;u[l]=c[e].x+s.x*a,u[l+1]=c[e].y+s.y*a,u[l+2]=c[e].z+s.z*a,d[l]=s.x,d[l+1]=s.y,d[l+2]=s.z;let p=(e*8+t)*2;f[p]=t/7,f[p+1]=i*2}}for(let e=0;e<14;e++)for(let t=0;t<7;t++){let n=e*8+t,r=n+7+1;p.push(n,r,n+1,n+1,r,r+1)}let h=this.streamMesh.geometry;h.setAttribute(`position`,new ar(u,3)),h.setAttribute(`normal`,new ar(d,3)),h.setAttribute(`uv`,new ar(f,2)),h.setIndex(p),this.streamMesh.visible=!0}};function bd(){let e=new Uint8Array(16384);for(let t=0;t<128;t++)for(let n=0;n<32;n++){let r=t/128,i=n/32,a=.5+.5*Math.sin(r*Math.PI*2*16+Math.sin(i*Math.PI*2)*2.5),o=Math.abs(Math.sin(i*Math.PI)),s=Math.round(255*(.62+.18*a+.2*(1-o))),c=(t*32+n)*4;e[c]=e[c+1]=e[c+2]=s,e[c+3]=255}let t=new qr(e,32,128);return t.wrapS=t.wrapT=n,t.magFilter=c,t.needsUpdate=!0,t}function xd(){let e=new Uint8Array(16384);for(let t=0;t<64;t++)for(let n=0;n<64;n++){let r=(n+.5)/64*2-1,i=(t+.5)/64*2-1,a=Math.atan2(i,r),o=.78+.1*Math.sin(a*5)+.06*Math.sin(a*11+1.3),s=Math.hypot(r,i)/o,c=Math.round(255*Math.max(0,Math.min(1,(1-s)*3))),l=(t*64+n)*4;e[l]=e[l+1]=e[l+2]=c,e[l+3]=255}let t=new qr(e,64,64);return t.magFilter=c,t.needsUpdate=!0,t}var Sd=class{root=new vn;wet;dry;constructor(){let e=El.shared;this.dry=new Wr(q.box([.006,.2,.006]).toGeometry(),e.solid(`stickDry`,.86,.74,.55,.8)),this.wet=new Wr(q.box([.0062,.1,.0062]).toGeometry(),e.solid(`stickWet`,.42,.3,.2,.6)),this.dry.castShadow=this.wet.castShadow=!0,this.root.add(this.dry,this.wet),this.root.visible=!1}show(e,t,n,r){this.root.visible=!0,this.dry.position.set(0,.1,0);let i=Math.max(.001,t*n);this.wet.scale.set(1,i/.1,1),this.wet.position.set(0,i/2,0),this.wet.visible=n>.02,this.root.position.set(e[0]+.025,e[1]+(r?.06:-t),e[2]+.01)}hide(){this.root.visible=!1}};function Cd(e,t){e.geometry&&e.geometry.dispose(),e.geometry=t}var wd=class{id;root=new vn;body=new Wr;soil=new Wr;support=new Wr;supportKey=``;saucerWater=new Wr;water=new Wr;dome=new Wr;plantAnchor=new vn;seeds=new Wr;granules=new Wr;contact;plants=new Map;plantSignatures=new Map;get supportAt(){return[0,0,-this.radius*.42]}soilY=0;radius=.05;height=.1;isJar=!1;lookKey=``;soilKey=``;waterKey=``;granuleKey=``;seedKey=``;domeBuilt=!1;constructor(e,t){this.id=e.id,this.root.name=`container:${e.id}`;for(let e of[this.body,this.soil,this.saucerWater,this.water,this.dome,this.seeds,this.granules,this.support])e.visible=!1,this.root.add(e);this.root.add(this.plantAnchor);let n=q.quad(1,1);this.contact=new Wr(new cl().append(n,il(-Math.PI/2,[1,0,0])).toGeometry(),El.shared.contactShadow()),this.contact.position.y=.0015,this.contact.renderOrder=1,this.root.add(this.contact),this.rebuildBody(e,t)}pickBox(){let e=this.radius*1.05,t=this.body.position.y;return new Vn(new R(-e,t,-e),new R(e,t+this.height,e))}rebuildBody(e,t){let n=El.shared,r=e.kind.kind===`pot`?e.kind.potID:null,i=`${r??`jar`}-${e.colorIndex}`;if(i!==this.lookKey){if(this.lookKey=i,e.kind.kind===`jar`){this.isJar=!0,this.radius=.042,this.height=.14;let e=q.lathe([[.036,0],[.042,.006],[.043,.1],[.036,.125],[.034,.14],[.031,.14]],36,1,!0);e.append(e.flipped(.002)),Cd(this.body,e.toGeometry()),this.body.material=n.glass(.98,.16),this.body.castShadow=!1,this.body.receiveShadow=!1,this.body.renderOrder=2,this.body.position.set(0,0,0),this.soilY=0,this.plantAnchor.position.set(0,.06,0)}else{let i=t.pots.get(r);if(!i)return;this.isJar=!1;let a=i.diameterCm*.005,o=i.heightCm*.01;this.radius=a,this.height=o;let s=i.material===`plastic`,c=s?1.02:1.07,l=s?.006:.011,u=[[a*.74,0],[a*.76,.004],[a*.76,.004],[a*.97,o*.86],[a*c,o*.87],[a*c,o*.87],[a*c,o],[a*c,o],[a*c-l,o],[a*c-l,o],[a-l*1.2,o*.86],[a*.7,o*.1]],d=q.lathe(u,48,1,!0);if(i.saucerFraction>0){let e=a*.98;d.append(q.lathe([[0,0],[e*.85,0],[e*.88,0],[e,.018],[e*.97,.018],[e*.86,.005],[0,.005]],48),rl([0,-.006,0]))}Cd(this.body,d.toGeometry()),this.body.material=n.pot(i,e.colorIndex),this.body.castShadow=i.material!==`glass`,this.body.receiveShadow=!0,this.body.position.set(0,i.saucerFraction>0?.012:0,0),this.soilY=this.body.position.y+o*.84,this.plantAnchor.position.set(0,this.soilY,0)}this.contact.scale.setScalar(this.radius*(this.isJar?2.6:3)),this.body.visible=!0,this.body.name=`container:${e.id}`}}rebuildGranules(e,t){let n=e.soil,r=new Zl(Jl(Jl(e.id)*7919n+17n)),i=new ll,a=new Map,o=El.shared,s=this.radius-.012;for(let e of n.parts){let n=t.soilComponents.get(e.componentID);if(!n)continue;let c,l,u;if(n.grain===`granular`)[c,l,u]=[.0012,.0026,.8];else if(n.grain===`chunky`)[c,l,u]=[.003,.0065,.35];else continue;let d=Math.floor(e.fraction*s*s*16e4),f=new cl;for(let e=0;e<Math.min(d,140);e++){let e=r.range(0,2*Math.PI),t=s*Math.sqrt(r.unit()),n=r.range(c,l),i=q.ellipsoid([n,n*u*r.range(.7,1.2),n*r.range(.6,1.1)],4,6),a=rl([Math.cos(e)*t,n*u*.3,Math.sin(e)*t]).multiply(il(r.range(0,6.28),[0,1,0])).multiply(il(r.range(-.4,.4),[1,0,0]));f.append(i,a)}f.isEmpty||(i.add(n.id,f),a.set(n.id,o.solid(`granule-${n.id}`,n.color.r,n.color.g,n.color.b,n.id===`perlite`?.95:.85)))}let c=i.build();c?(Cd(this.granules,c.geometry),this.granules.material=c.keys.map(e=>a.get(e)),this.granules.visible=!0):this.granules.visible=!1}update(e,t){this.rebuildBody(e,t);let n=El.shared,r=e.soil;if(r){let i=X.moistureRatio(r,0),a=i<.1?.955:1,o=r.parts.map(e=>`${e.componentID}${Math.floor(e.fraction*20)}`).join(``),s=r.nutr?X.ec(r):0,c=i>.8?0:s>4.5?2:+(s>3.3),l=`${o}-${Math.floor(Math.min(1.2,i)*5)}-${a}-${c}`;if(l!==this.soilKey){this.soilKey=l;let e=(this.radius-.008)*a,s=q.disc(e,40,0,e/.06,e=>Math.sin(e*7)*.006+Math.sin(e*13)*.004);Cd(this.soil,s.toGeometry());let u=[];for(let e of r.parts){let n=t.soilComponents.get(e.componentID);n&&u.push([n,e.fraction])}this.soil.material=n.soil(u,i,o,c),this.soil.receiveShadow=!0,this.soil.position.set(0,this.soilY,0),this.soil.visible=!0}if(o!==this.granuleKey&&(this.granuleKey=o,this.rebuildGranules(e,t)),this.granules.position.set(0,this.soilY,0),e.saucerML>3){let t=`${Math.floor(e.saucerML/10)}`;t!==this.waterKey&&(this.waterKey=t,Cd(this.saucerWater,q.disc(this.radius*.9,36).toGeometry()),this.saucerWater.material=n.water(1)),this.saucerWater.visible=!0,this.saucerWater.position.set(0,.002+Math.min(1,e.saucerML/120)*.008,0)}else this.saucerWater.visible=!1;if(e.dome){if(!this.domeBuilt){this.domeBuilt=!0;let e=this.radius,t=q.lathe([[e*1.02,0],[e,.035],[e*.85,.065],[e*.45,.085],[0,.09]],40);t.append(t.flipped(.001)),Cd(this.dome,t.toGeometry()),this.dome.material=n.glass(1,.18),this.dome.renderOrder=2}this.dome.visible=!0,this.dome.position.set(0,this.soilY+.012,0)}else this.dome.visible=!1;let u=e.sowings.filter(e=>e.depthCm<.2&&!e.failed),d=u.map(e=>e.id).join(`,`);if(d!==this.seedKey){if(this.seedKey=d,u.length>0){let e=new cl,t=q.ellipsoid([.00156,.0012*.7,.0012],6,8);for(let n of u)e.append(t,rl([n.x*(this.radius-.012),8e-4,n.z*(this.radius-.012)]));Cd(this.seeds,e.toGeometry()),this.seeds.material=n.solid(`seed`,.12,.1,.08,.6),this.seeds.visible=!0}else this.seeds.visible=!1}this.seeds.position.set(0,this.soilY,0)}let i=`${e.support??`none`}-${this.radius.toFixed(3)}`;if(i!==this.supportKey){this.supportKey=i;let t=this.supportAt;if(e.support===`stick`){let e=q.tube([[t[0],-.06,t[2]],[t[0],.32,t[2]]],[.003,.0025],8);for(let n of[.1,.2])e.append(q.ellipsoid([.0045,.0018,.0045],4,8),rl([t[0],n,t[2]]));Cd(this.support,e.toGeometry()),this.support.material=n.solid(`bamboo`,.74,.62,.38,.55),this.support.visible=!0}else if(e.support===`mossPole`){let e=q.tube([[t[0],-.08,t[2]],[t[0],.36,t[2]]],[.017,.016],14);e.append(q.ellipsoid([.017,.006,.017],4,14),rl([t[0],.36,t[2]])),Cd(this.support,e.toGeometry()),this.support.material=n.solid(`mossPole`,.36,.38,.2,.98),this.support.visible=!0}else this.support.visible=!1;this.support.castShadow=!0,this.support.receiveShadow=!0}this.support.position.set(0,this.soilY,0);let a=e.jar;if(a){let e=vu.levelFraction(a)*.118,t=`${Math.floor(e*400)}-${Math.floor(a.freshness*4)}`;if(t!==this.waterKey){this.waterKey=t;let r=q.lathe([[0,.004],[.035,.004],[.038,.008],[.039,e]],32);r.append(q.disc(.039,32,e)),Cd(this.water,r.toGeometry()),this.water.material=n.water(a.freshness),this.water.renderOrder=1,this.water.visible=!0}}}dispose(){for(let e of this.plants.values())e.dispose();this.plants.clear();for(let e of[this.body,this.soil,this.saucerWater,this.water,this.dome,this.seeds,this.granules,this.contact])e.geometry?.dispose();this.root.removeFromParent()}},Td=12,Ed=20;function Dd(e,t){let n=Math.max(0,Math.min(1,t));switch(e){case`heart`:return(n+.15)**.55*(1-n)**1.15;case`ovate`:return(n+.03)**.65*(1-n)**.85;case`spatulate`:return(n+.08)**.7*(1-n)**.42*(1-.25*W(.88,1,n));case`kidney`:case`round`:return(n+.05)**.5*(1-n)**.45}}var Od=new Map;for(let e of[`heart`,`ovate`,`spatulate`,`kidney`,`round`]){let t=0;for(let n=0;n<=200;n++)t=Math.max(t,Dd(e,n/200));Od.set(e,t||1)}function kd(e,t){return Dd(e,t)/(Od.get(e)??1)}function Ad(e,t,n,r=0){let i=kd(e.shape,n)*(1+e.asymmetry*t),a=e.width/2*i,o=t*a,s=n*e.length,c=e.fold*Math.abs(t)**1.4*a+r;if(e.shape!==`spatulate`&&(c+=.05*a*Math.abs(t)*Math.sin(t*3.1+n*9+e.seed%13)),e.shape===`heart`&&(s-=e.length*.07*t*t*(1-W(0,.34,n))),e.ruffle>0&&(c+=e.width*.035*e.ruffle*Math.sin(n*13+e.seed%7)*Math.abs(t)**3),e.rolled>0){let n=t*Math.PI*.95*e.rolled,r=a/Math.max(.3,Math.PI*.95*e.rolled);o=(1-e.rolled)*o+e.rolled*Math.sin(n)*r,c+=e.rolled*(1-Math.cos(n))*r}c-=e.curl*e.length*n*n*.5,s*=1-.15*Math.min(1,Math.abs(e.curl))*n*n;let l=e.twist*n;return[o*Math.cos(l)-c*Math.sin(l),o*Math.sin(l)+c*Math.cos(l),s]}var jd={nu:Td,nv:Ed,thin(e){let t=new cl;for(let n=0;n<=Ed;n++){let r=n/Ed;for(let n=0;n<=Td;n++){let i=n/Td*2-1;t.pushPos(Ad(e,i,r)),t.uvs.push((i+1)/2,1-r)}}for(let e=0;e<Ed;e++)for(let n=0;n<Td;n++){let r=e*13+n,i=r+13;t.indices.push(r,i,r+1,r+1,i,i+1)}return t.computeNormals(),t.normals[1]<0&&t.normals[Math.floor(t.vertexCount/2)*3+1]<0&&(t=t.flipped()),{front:t,back:t.flipped(2e-4)}},thick(e,t){let n=new cl,r=(e,n)=>t*Math.sqrt(Math.max(0,1-e*e))*(1-n**3)*(.75+.25*(1-n));for(let t of[.35,-.65])for(let i=0;i<=Ed;i++){let a=i/Ed;for(let i=0;i<=Td;i++){let o=i/Td*2-1;n.pushPos(Ad(e,o,a,t*r(o,a))),n.uvs.push((o+1)/2,1-a)}}for(let e=0;e<Ed;e++)for(let t=0;t<Td;t++){let r=e*13+t,i=r+13;n.indices.push(r,i,r+1,r+1,i,i+1);let a=273+r,o=273+i;n.indices.push(a,a+1,o,a+1,o+1,o)}return n.computeNormals()}},Md=[0,1,0],Nd={build(e,t,n,r){let i=new vn;i.name=`plant:${e.id}`;let a=new ll,o=new Map,s=[],c=El.shared,l=new Zl(e.formSeed),u=e.dead?.1:Y.turgor(e),d=t.morphology,f=d.growthForm,p=e.nodes.length,m=Math.min(1,Y.trueNodeCount(e)/Math.max(1,t.growth.maturityNodes)),h=e=>{let n=`leaf-`+gl(e);if(!o.has(n)){let r=c.leaf(e,t);o.set(n,r),s.push(r)}return n},g=[],_=0,v=f===`vine`?n.potRadius*.45:.004,y=l.range(0,2*Math.PI),b=[Math.cos(y)*v*l.range(.3,1),0,Math.sin(y)*v*l.range(.3,1)];r&&(b=[0,0,0]),f===`rosette`&&!r&&(_=n.rimAbove*.45);let x=Md,S=l.range(0,2*Math.PI);if(n.zone===`sill`&&!r){let e=S+n.potRotation;Math.cos(e)<.2&&(S=-n.potRotation+l.range(-.6,.6))}let C=[Math.sin(S),0,Math.cos(S)],w=n.support===`stick`&&f===`upright`&&!r,T=n.support===`mossPole`&&f===`vine`&&!r?n.supportAt??[0,0,0]:null,E=0;b[1]+=_;let D=[[b[0],-.01,b[2]],[...b]],O=d.stemRadiusCm*.01*(.35+.65*m);e.nodes.forEach((e,t)=>{let i=e.internodeCm*.01,a=[e.leanX,0,e.leanZ],o;if(f===`upright`){let e=w?.3:1,n=(1-u)*.9*t*e/Math.max(1,p);o=U(V(V(V(H(Md,1-n),H(a,1.1*e)),H(C,n*.6)),[l.range(-.06,.06),0,l.range(-.06,.06)]))}else if(f===`vine`){if(r)o=U(V(Md,H(C,.25)));else if(T&&b[1]<.34){let e=[T[0]-b[0],0,T[2]-b[2]],t=Math.hypot(e[0],e[2]),n=U(V(Xc(Md,V(e,[1e-4,0,0])),[1e-4,0,0]));o=U(V(V(Md,H(e,t>.022?14:0)),H(n,t<.03?.25:0)))}else if(T)o=U(V(H(C,.8),[0,-.6,0]));else{let e=Math.hypot(b[0],b[2]),t=U(V(V(H(C,.7),H(a,.8)),[1e-4,0,0]));if(e<n.potRadius+.005&&b[1]>-.005){let e=Math.min(1.5,.9+E/.05);o=U(V(H(t,Math.sin(e)),H(Md,Math.cos(e))))}else o=b[1]<-n.dropBelow+.01?U(V(t,[0,-.05,0])):U(V(V(H(t,.25),[0,-1,0]),[l.range(-.1,.1),0,l.range(-.1,.1)]))}}else o=U(V(Md,H(a,.25)));x=U(V(H(x,.35),H(o,.65)));let s=V(b,H(x,i*.5));b=V(b,H(x,i)),b[1]<-n.dropBelow&&(b[1]=-n.dropBelow+.002),E+=i,D.push(s,[...b]),g.push({position:[...b],tangent:x})});let k=D.map((e,t)=>O*(1-.5*(t/Math.max(1,D.length-1))));if(p>0&&(f!==`rosette`||Y.stemLengthCm(e)>2.5)){let n=f===`rosette`?Math.max(2,D.length-14):D.length;a.add(`stem`,q.tube(D.slice(0,n),k.slice(0,n),f===`rosette`?10:7)),o.set(`stem`,c.stem(t,f===`upright`?e.stage===`fruiting`?1:.3:0))}if(f===`vine`){for(let e of g)a.add(`stem`,q.ellipsoid([O*1.12,O*1.25,O*1.12],5,8),rl(e.position));e.nodes.forEach((e,t)=>{if(e.aerialRoot<=.15)return;let n=g[t],r=e.aerialRoot*.012,i=U(Jc(H(U(V(Xc(n.tangent,Md),[1e-4,0,0])),.6),H(Md,.8)));a.add(`aerial`,q.tube([n.position,V(n.position,H(i,r*.5)),V(n.position,H(i,r))],[O*.45,O*.35,O*.25],5))}),o.set(`aerial`,c.solid(`aerial`,.42,.3,.18,.8))}let A=new Map,ee=.02,te=[0,0,0],ne=0,j=(n,i,o,s)=>{let c=i.tangent,l=U(Xc(c,Math.abs(c[1])<.95?Md:[1,0,0])),p=Xc(c,l),m=o/Math.max(1,s-1),g=f===`vine`&&!r&&Yc(c,Md)<.3;for(let s of n.leaves){let _=n.angleDeg*Math.PI/180+(s.side===1?Math.PI:0);g&&(_=(s.side===1?.4:-.4)+(o%2==0?.5:-.5));let v=U(V(H(l,Math.cos(_)),H(p,Math.sin(_))));g&&(v=U(V(V(v,H(Md,.6)),H(C,.4))));let y=hu.lengthCm(s),b=y*.01,x=y/Math.max(.1,d.leafLengthCm),S=s.dried?0:u,w=1-S,T=s.expansion,E=i.position,D;if(f===`rosette`){E=V(E,H(v,d.stemRadiusCm*.008));let e=(12+58*m**1.25)*Math.PI/180;e+=(1-T)*.5,s.dried&&(e=-.25),e-=w*.25,D=U(V(H(U(V([v[0],0,v[2]],[1e-4,0,0])),Math.cos(e)),H(Md,Math.sin(e))))}else if(f===`vine`&&!r&&!g){let e=d.petioleCm*.01*Math.max(.35,x),t=U(V([v[0],0,v[2]],[1e-4,0,0])),n=U(V(V(H(t,.7),H(Md,.55-w*.6)),H(c,.3))),r=V(E,H(n,e));if(e>.003){let t=Jc(r,H(Md,e*.1*(1+w)));a.add(`stem`,q.tube([E,V($c(E,t,.5),H(Md,e*.12)),r],[O*.45,O*.38,O*.32],5,!1))}E=r,D=U(V(V(H(t,.65),H(c,.5)),H(Md,s.dried?-1.2:.05-w*.8)))}else{let e=n.isCotyledon?.002:d.petioleCm*.01*Math.max(.35,x),t=(n.isCotyledon?25:40)*Math.PI/180;t+=(1-T)*.5,t-=w*.9;let r=U(V(H(v,Math.cos(t)),H(Md,Math.sin(t)))),i=V(E,H(r,e));if(e>.003){let t=Jc(i,H(Md,e*.15*(1+w)));a.add(`stem`,q.tube([E,V($c(E,t,.5),H(Md,e*.08)),i],[O*.45,O*.38,O*.32],5,!1))}E=i;let o=t-(f===`upright`?.55:.2);o-=w*.7,o=Math.max(o,-.95),s.dried&&(o=-.75),D=U(V(H(v,Math.cos(o)),H(Md,Math.sin(o)))),g&&!s.dried&&(D=U(V(V(H(U(V([v[0],0,v[2]],[1e-4,0,0])),.55),H(C,.3)),[0,-.7-w*.4,0])))}let k=Xc(D,Md);Zc(k)<1e-4&&(k=l),k=U(k);let j=U(Xc(k,D)),re=al(k,j,D,E),M=n.isCotyledon?d.cotyledonShape:d.leafShape;n.isCotyledon&&M===`heart`&&(M=`kidney`);let ie=n.isCotyledon?1.2:d.leafWidthRatio,ae=new Zl(s.shapeSeed),oe=s.dried?.5:f===`vine`?Math.max(0,1-T/.6)*.9:0,se=f===`rosette`?-.22:f===`upright`?.45:.25,ce={shape:M,length:b,width:b*ie*(s.dried?.7:1),fold:d.midribFold*(1+w*.8)+(s.cupped??0)*.35,curl:Math.min(.9,se+w*.8+(s.dried?.5:0)),twist:ae.range(-.2,.2)*(1+w*.3),ruffle:(f===`upright`?.6:0)+(s.cupped??0)*1.6,rolled:oe,asymmetry:ae.range(-.08,.08),seed:s.shapeSeed>>>0};T<1&&f!==`vine`&&(ce.fold+=(1-T)*(f===`rosette`?.45:.25));let le=hl(s,t,e.acclimation,n.isCotyledon,!1),ue=h(le);if(d.leafThicknessCm>.2&&!n.isCotyledon){let e=d.leafThicknessCm*.015*(.55+.45*S)*Math.max(.5,x)*(s.dried?.3:1);a.add(ue,jd.thick(ce,e),re)}else{let{front:e,back:t}=jd.thin(ce),n=h({...le,back:!0});a.add(ue,e,re),a.add(n,t,re)}let N=V(E,H(D,b*.5));A.set(s.id,N),ee=Math.max(ee,N[1]+b*.3),te=V(te,N),ne+=1}};e.nodes.forEach((e,t)=>j(e,g[t],t,p));for(let r of e.shoots??[]){let i=g[r.parentNode],s=e.nodes[r.parentNode];if(!i||!s||r.nodes.length===0)continue;let l=i.tangent,d=U(Xc(l,Math.abs(l[1])<.95?Md:[1,0,0])),p=Xc(l,d),m=s.angleDeg*Math.PI/180+(r.side===1?Math.PI:0),h=U(V(H(d,Math.cos(m)),H(p,Math.sin(m)))),_=[...i.position],v=U(f===`vine`?V(H(h,.8),H(l,.5)):V(H(h,.6),H(Md,.8))),y=[[..._]],b=[];r.nodes.forEach(e=>{let t=e.internodeCm*.01,r;if(f===`vine`){let e=U(V([_[0],0,_[2]],[1e-4,0,0]));r=Math.hypot(_[0],_[2])<n.potRadius+.01&&_[1]>-.005?U(V(e,[0,.1,0])):_[1]<-n.dropBelow+.01?e:U(V(H(e,.25),[0,-1,0]))}else r=U(V(V(H(Md,.9-(1-u)*.5),H(h,.3)),[e.leanX,0,e.leanZ]));v=U(V(H(v,.45),H(r,.55))),_=V(_,H(v,t)),_[1]<-n.dropBelow&&(_[1]=-n.dropBelow+.002),y.push([..._]),b.push({position:[..._],tangent:v})}),a.add(`stem`,q.tube(y,y.map((e,t)=>O*.6*(1-.4*(t/Math.max(1,y.length-1)))),6)),o.has(`stem`)||o.set(`stem`,c.stem(t,.3)),r.nodes.forEach((e,t)=>j(e,b[t],t,r.nodes.length))}let re=new Set((e.shoots??[]).filter(e=>e.nodes.length>0).map(e=>e.parentNode));if(f===`upright`&&p>3&&!e.dead)for(let n=1;n<p-2;n++){if(e.nodes[n].isCotyledon||re.has(n))continue;let r=g[n],i=r.tangent,o=U(Xc(i,Math.abs(i[1])<.95?Md:[1,0,0])),s=Xc(i,o),c=Math.min(1,e.nodes[n].ageHours/600);for(let i=0;i<2;i++){let l=e.nodes[n].angleDeg*Math.PI/180+(i===1?Math.PI:0),u=U(V(H(U(V(H(o,Math.cos(l)),H(s,Math.sin(l)))),.6),H(Md,.8))),f=d.leafLengthCm*.01*(.12+.22*c),p=V(r.position,H(u,f*.5));a.add(`stem`,q.tube([r.position,p],[O*.4,O*.3],5));for(let r=0;r<2;r++){let c=l+Math.PI/2+r*Math.PI,u=U(V(H(U(V(H(o,Math.cos(c)),H(s,Math.sin(c)))),.7),H(Md,.5))),m=Xc(u,Md);Zc(m)<1e-4&&(m=o),m=U(m);let g=U(Xc(m,u)),_={shape:d.leafShape,length:f,width:f*d.leafWidthRatio,fold:.3,curl:.3,twist:0,ruffle:.4,rolled:0,asymmetry:0,seed:n*7+i*3+r},{front:v,back:y}=jd.thin(_),b=al(m,g,u,p),x={...hl(e.nodes[n].leaves[0]??hu.fresh(0,1,0,0),t,e.acclimation,!1,!1),young:!0,tip:0,burn:0,chill:0};a.add(h(x),v,b),a.add(h({...x,back:!0}),y,b)}}}let M=d.flowerColor,ie=g[g.length-1];if(e.flowerProgress>0&&M&&ie){let n=Math.min(1,e.flowerProgress)*.07+.01,r=Math.floor(n/.009),i=new cl;a.add(`stem`,q.tube([ie.position,V(ie.position,H(Md,n))],[O*.6,O*.3],6));let s=q.ellipsoid([.0016,.0024,.0016],5,6);for(let e=0;e<Math.max(1,r);e++){let t=V(ie.position,H(Md,e*.009+.006));for(let n=0;n<6;n++){let r=n/6*2*Math.PI+e*.5;i.append(s,rl(V(t,H([Math.cos(r),.6,Math.sin(r)],.004))))}}a.add(`flower`,i),o.set(`flower`,c.solid(`flower-${t.id}`,M.r,M.g,M.b,.7)),ee=Math.max(ee,ie.position[1]+n)}if(r&&e.waterRoots.length>0){o.set(`root`,c.root(1-(e.cutting?.rot??0)));let t=[0,.005,0];e.waterRoots.forEach((n,r)=>{let i=new Zl(Jl(Jl(e.formSeed)+BigInt(r)*7919n)),o=n.angleDeg*Math.PI/180,s=U([Math.cos(o)*.35,-1,Math.sin(o)*.35]),c=V(t,H([Math.cos(o),0,Math.sin(o)],.003)),l=[c],u=n.lengthCm*.01,d=Math.max(2,Math.floor(u/.006));for(let e=0;e<d;e++){s=U(V(s,[i.range(-.25,.25),i.range(-.05,.05),i.range(-.25,.25)])),s[1]=Math.min(s[1],-.55),s=U(s),c=V(c,H(s,u/d)),c[1]<-.052&&(c[1]=-.052,s[1]=0);let e=Math.hypot(c[0],c[2]);e>.033&&(c[0]=c[0]/e*.033,c[2]=c[2]/e*.033),l.push([...c])}a.add(`root`,q.tube(l,l.map((e,t)=>9e-4*(1-.6*t/l.length)),5));for(let e=0;e<n.laterals;e++){let t=Math.min(l.length-1,2+e*2),n=i.range(0,2*Math.PI),r=U([Math.cos(n),-.4,Math.sin(n)]),o=i.range(.004,.011);a.add(`root`,q.tube([l[t],V(l[t],H(r,o*.5)),V(V(l[t],H(r,o)),[0,-o*.3,0])],[4e-4,3e-4,2e-4],4))}})}let ae=null,oe=0,se=a.build();if(se){let e=se.keys.map(e=>o.get(e)??c.solid(`fallback`,.5,.5,.5));ae=new Wr(se.geometry,e),ae.name=`plantmesh`,ae.receiveShadow=!0,dl(ae),i.add(ae),oe=se.triangles}let ce=ne>0?H(te,1/ne):[0,.05,0];return{object:i,mesh:ae,nodeFrames:g,leafCenters:A,height:ee,center:ce,triangles:oe,dispose(){ae?.traverse(e=>e.geometry?.dispose());for(let e of s)c.releaseLeaf(e);s.length=0}}}},Pd=1/6e3,Fd=class e{renderer;scene=new En;camera=new ca(40,390/844,.01,20);room=new Pu;cat=new vd;liftedDome=null;can=new yd;stick=new Sd;sparkle=new ju({max:64,size:.005,color:new z().setRGB(1,.97,.75,He).multiplyScalar(1.6),additive:!0,fade:!0,gravity:.02});containers=new Map;containerSpot=new Map;mode={kind:`overview`,view:`sill`};userYaw=0;userPitch=0;userZoom=1;viewport={width:390,height:844};shadowEvery=1;eye=Ou.View.eye(`sill`);look=Ou.View.target(`sill`);fov=50;time=0;frameIndex=0;swayImpulse=new Map;pulse=new Map;lastSkyKey=``;lastSunKey=``;sunInWindow=!1;pmrem;envCache=new Map;envLevel=-1;constructor(e){this.renderer=new qc({canvas:e,antialias:!0,powerPreference:`high-performance`,alpha:!1});let t=this.renderer;t.outputColorSpace=He,t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,t.setClearColor(2105376,1),this.pmrem=new ro(t),this.scene.add(this.room.root,this.cat.root,this.can.root,this.stick.root,this.camera),this.scene.add(this.can.stream.points,this.can.splash.points,this.can.streamMesh,this.can.wetSpot,this.sparkle.points),this.cat.move(Ou.CatSpot.sillEnd,Math.PI,!0),this.setEnvironment(1),this.resize(e.clientWidth||390,e.clientHeight||844,typeof window<`u`?window.devicePixelRatio:1)}resize(e,t,n){this.viewport.width=Math.max(1,e),this.viewport.height=Math.max(1,t),this.renderer.setPixelRatio(Math.min(2,Math.max(1,n))),this.renderer.setSize(this.viewport.width,this.viewport.height,!1),this.camera.aspect=this.viewport.width/this.viewport.height,this.applyFov()}sync(t,n=Wl.shared){let r=new Set(t.containers.map(e=>e.id));for(let[e,t]of this.containers)r.has(e)||(t.dispose(),this.containers.delete(e),this.containerSpot.delete(e));for(let r of t.containers){let i=this.containers.get(r.id);i||(i=new wd(r,n),this.containers.set(r.id,i),this.scene.add(i.root)),this.containerSpot.set(r.id,r.spot);let a=Ou.position(r.spot),o=r.rotationDeg*Math.PI/180;i.root.position.set(a[0],a[1],a[2]),i.root.quaternion.copy(ol(o,[0,1,0])),i.update(r,n),this.liftedDome===r.id&&(i.dome.visible=!1);let s=Z.plantsIn(t,r.id),c=new Set(s.map(e=>e.id));for(let[e,t]of i.plants)c.has(e)||(t.object.removeFromParent(),t.dispose(),i.plants.delete(e),i.plantSignatures.delete(e));for(let t of s){let a=n.species.get(t.speciesID);if(!a)continue;let s=e.signature(t)+`|`+(r.support??`none`);if(i.plantSignatures.get(t.id)===s)continue;let c=i.plants.get(t.id);c&&(c.object.removeFromParent(),c.dispose());let l={zone:Ou.zone(r.spot),potRotation:o,potRadius:i.radius,rimAbove:i.height*.16,dropBelow:i.soilY,support:r.support??`none`,supportAt:i.supportAt},u=Nd.build(t,a,l,i.isJar);i.plantAnchor.add(u.object),i.plants.set(t.id,u),i.plantSignatures.set(t.id,s)}}this.syncCat(t),this.scene.updateMatrixWorld(),this.shadowsDirty=!0}static signature(e){let t=(e,t)=>Math.trunc(e*t),n=[e.nodes.length,+e.dead,t(Y.turgor(e),10),t(e.leanX,20),t(e.leanZ,20),t(e.flowerProgress,10),t(e.acclimation,3)];for(let r of e.nodes){n.push(`n`,t(r.internodeCm,5),t(r.aerialRoot,4));for(let e of r.leaves)n.push(e.id,t(e.expansion,10),t(e.chlorophyll,5),t(e.tipBurn,6),t(e.burn,4),t(e.chill,4),t(e.dust,3.5),t(e.farina,6),+e.dried)}for(let r of e.shoots??[]){n.push(`s`,r.parentNode,r.side);for(let e of r.nodes){n.push(`n`,t(e.internodeCm,5));for(let r of e.leaves)n.push(r.id,t(r.expansion,10),t(r.chlorophyll,5),t(r.tipBurn,6),+r.dried)}}for(let r of Y.allNodes(e))for(let e of r.leaves)n.push(t(e.interveinal??0,3.5),t(e.purple??0,3.5),t(e.edgeBurn??0,4),t(e.cupped??0,4));for(let r of e.waterRoots)n.push(`r`,t(r.lengthCm,2),r.laterals);return n.push(t(e.cutting?.rot??0,3)),n.join(`,`)}syncCat(e){let t=e.cat;switch(this.cat.activity=t.activity,this.cat.setPose(t.activity===`sleeping`?`loaf`:`sit`),t.place.kind){case`sillEnd`:this.cat.move(Ou.CatSpot.sillEnd,Math.PI*.92);break;case`tableCorner`:this.cat.move(Ou.CatSpot.tableCorner,Math.PI*.75);break;case`cushion`:this.cat.move(Ou.CatSpot.cushion,Math.PI*1.1);break;case`floorByRadiator`:this.cat.move(Ou.CatSpot.floorRadiator,.12,!0);break;case`nearContainer`:{let n=Z.container(e,t.place.containerID);if(!n)break;let r=Ou.position(n.spot),i=n.spot===`sill3`||n.spot===`table1`?-1:1;this.cat.move(V(r,[.15*i,0,.04]),i>0?Math.PI:0);break}}}shadowsDirty=!0;frame(e,t,n){this.time+=e,this.frameIndex++,wl.uTime.value=this.time,this.updateSun(t,n,e),this.cat.update(e),this.updatePlantsMotion(e),this.updateCamera(e),this.cat.updateDetail(this.camera.position),this.can.update(e),this.sparkle.update(e);let r=this.renderer.shadowMap;r.needsUpdate=this.sunInWindow&&(this.shadowsDirty||this.frameIndex%Math.max(1,this.shadowEvery)===0),this.shadowsDirty=!1,this.renderer.render(this.scene,this.camera)}setEnvironment(e){let t=Math.round(e*4);if(t===this.envLevel)return;this.envLevel=t;let n=this.envCache.get(t);if(!n){let e=t/4,r=yl.environment(.2,1),i=yl.environment(1,.35);for(let t=0;t<r.pixels.length;t++)r.pixels[t]=i.pixels[t]+(r.pixels[t]-i.pixels[t])*e;let a=r.toTexture(!0,{repeat:!1,mipmaps:!1});a.mapping=303,n=this.pmrem.fromEquirectangular(a),a.dispose(),this.envCache.set(t,n)}this.scene.environment=n.texture}updateSun(e,t,n){let r=Math.floor(t/24),i=t-r*24,a=(e.startDayOfYear+r)%365,o=wu.sun(a,i,e.settings.latitude),s=wu.clearness(e,r),c=o.elevationDeg,l=o.azimuthDeg-e.settings.windowAzimuth;for(;l>180;)l-=360;for(;l<-180;)l+=360;let u=l*Math.PI/180,d=c*Math.PI/180,f=[Math.sin(u)*Math.cos(d),Math.sin(d),-Math.cos(u)*Math.cos(d)],p=W(-6,10,c),m=c>2&&Math.abs(l)<85?Math.max(0,Math.cos(u))**.6*W(2,10,c)*s**1.6:0,h=[0,1,.2],g=this.room,_=V(h,H(f,4));g.sun.position.set(_[0],_[1],_[2]),g.sun.target.position.set(h[0],h[1],h[2]);let v=1-W(5,25,c);g.sun.color.setRGB(1,.95-.2*v,.86-.35*v,He),g.sun.intensity=19e3*m*Pd*2.6,g.windowFill.intensity=450*p*(.55+.45*s)*Pd*4,g.bounce.intensity=(260*p*(.5+.5*s)+120*m)*Pd*4,g.ceiling.intensity=p<.3?2.2*(1-p/.3):0,g.lamp.intensity=p<.35?.9*(1-p/.35):0,g.updateOutdoor(p,a>=125&&a<=285,this.time),wl.uSun.value.set(f[0],f[1],f[2],m),this.setEnvironment(p),this.scene.environmentIntensity=2**(-1.3+.85*p)*1.15;let y=`${Math.trunc(c/3)}-${Math.trunc(s*4)}`;y!==this.lastSkyKey&&(this.lastSkyKey=y,g.sky.material=El.shared.sky(c,s));let b=this.sunInWindow;this.sunInWindow=m>.001;let x=f.map(e=>Math.round(e*300)).join(`,`);(x!==this.lastSunKey||this.sunInWindow!==b)&&(this.lastSunKey=x,this.shadowsDirty=!0);let S=m>.15?14*m:0;g.dust.emitRate(S,n,(e,t)=>(e.set(0+(Math.random()-.5)*.9,1.45+(Math.random()-.5)*1.1,-.05+(Math.random()-.5)*.6),t.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(.004+(Math.random()-.5)*.006),9)),g.dust.update(n)}updatePlantsMotion(e){for(let t of this.containers.values())for(let[n,r]of t.plants){let t=this.swayImpulse.get(n)??0,i=Math.sin(this.time*1.3+n)*(.004+t*.05);r.object.quaternion.copy(ol(i,[1,0,.3])),t>0&&this.swayImpulse.set(n,Math.max(0,t-e*.8));let a=this.pulse.get(n)??0;a>0?(this.pulse.set(n,Math.max(0,a-e/2.5)),r.object.scale.setScalar(1+Math.sin((1-a)*Math.PI)*.035)):r.object.scale.x!==1&&r.object.scale.setScalar(1)}}nudge(e){this.swayImpulse.set(e,1)}celebrate(e,t){this.pulse.set(e,1);let n=this.plantEntity(e);if(!n)return;let[r,i]=n,a=tl(r.root.getWorldPosition(new R)),o=V(a,[0,r.soilY+i.height*.6,0]);if(t!=null){let e=i.leafCenters.get(t);e&&(o=this.toWorld(i.object,e))}r.isJar&&(o=V(a,[0,.05,0]));let s=new R,c=new R;for(let e=0;e<40;e++)c.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),s.set(o[0],o[1],o[2]).addScaledVector(c,Math.random()*.015),this.sparkle.emit(s,c.clone().multiplyScalar(.03),1.4)}plantEntity(e){for(let t of this.containers.values()){let n=t.plants.get(e);if(n)return[t,n]}return null}toWorld(e,t){return e.updateWorldMatrix(!0,!1),tl(el(t).applyMatrix4(e.matrixWorld))}focusPoint(e){let t=this.containers.get(e);if(!t)return null;t.root.updateWorldMatrix(!0,!0);let n=tl(t.root.getWorldPosition(new R)),r=.08,i=V(n,[0,t.soilY+.05,0]),a=null;for(let e of t.plants.values())(!a||e.height>a.height)&&(a=e);a&&(r=Math.max(.05,a.height),i=this.toWorld(t.plantAnchor,a.center),i[1]=Math.max(i[1],n[1]+t.soilY+r*.45)),t.isJar&&(i=V(n,[0,.08,0]),r=.14);let o=Math.max(.22,Math.min(.8,.12+r*1.45+t.radius*1.2)),s=this.viewport.height/Math.max(1,this.viewport.width);s<2&&(o*=1+(2-s)*.9);let c=this.containerSpot.get(e)??`sill1`;return{center:i,distance:o,viewDir:Ou.viewDirection(c)}}containerInfo(e){let t=this.containers.get(e);if(!t)return null;let n=tl(t.root.position),r=new $t().setFromQuaternion(t.root.quaternion,`YXZ`).y;return{root:n,soilY:t.soilY,soilTop:V(n,[0,t.soilY,0]),height:t.height,radius:t.radius,isJar:t.isJar,yaw:r}}desiredPose(){let e=this.mode;switch(e.kind){case`overview`:{let t=e.view,n=Ou.View.eye(t),r=Ou.View.target(t),i=U(Jc(n,r));return{eye:V(r,H(sl(ol(this.userYaw*.35,[0,1,0]),i),Qc(n,r)/Math.max(.6,Math.min(1.6,this.userZoom)))),target:r,fov:Ou.View.horizontalFOV(t)}}case`focus`:{let t=this.focusPoint(e.containerID);if(!t)return{eye:this.eye,target:this.look,fov:this.fov};let n=Math.atan2(t.viewDir[0],t.viewDir[2])+this.userYaw,r=Math.max(-.15,Math.min(1.2,.32+this.userPitch)),i=t.distance/Math.max(.5,Math.min(2.5,this.userZoom)),a=t.center;if(this.can.visible){let e=this.can.root.position;a=[t.center[0]+(e.x-t.center[0])*.4,t.center[1],t.center[2]+(e.z-t.center[2])*.4],i*=1.3}let o=V(a,H([Math.sin(n)*Math.cos(r),Math.sin(r),Math.cos(n)*Math.cos(r)],i)),s=this.viewport.height/Math.max(1,this.viewport.width),c=[0,-i*(s<2?.38:.3),0];return{eye:V(o,c),target:V(a,c),fov:48}}case`leaf`:{let t=this.plantEntity(e.plantID),n=t?.[1].leafCenters.get(e.leafID);if(!t||!n)return{eye:this.eye,target:this.look,fov:this.fov};let[r,i]=t,a=this.toWorld(i.object,n),o=tl(r.root.getWorldPosition(new R)),s=[a[0]-o[0],0,a[2]-o[2]];return s=Zc(s)>1e-4?U(s):[0,0,1],{eye:V(a,H(e.back?U(V(H(s,.6),[0,-.8,0])):U(V(H(s,.5),[0,.9,0])),.11/Math.max(.6,Math.min(2,this.userZoom)))),target:a,fov:42}}case`tour`:return{eye:e.eye,target:e.target,fov:46}}}applyFov(){let e=Math.tan(this.fov*Math.PI/360);this.camera.fov=2*Math.atan(e/this.camera.aspect)*180/Math.PI,this.camera.updateProjectionMatrix()}applyCamera(){this.camera.position.set(this.eye[0],this.eye[1],this.eye[2]),this.camera.up.set(0,1,0),this.camera.lookAt(this.look[0],this.look[1],this.look[2]),this.applyFov(),this.camera.updateMatrixWorld()}updateCamera(e){let t=this.desiredPose(),n=1-Math.exp(-e*3.2);this.eye=V(this.eye,H(Jc(t.eye,this.eye),n)),this.look=V(this.look,H(Jc(t.target,this.look),n)),this.fov+=(t.fov-this.fov)*n,this.applyCamera()}snapCamera(){this.scene.updateMatrixWorld();let e=this.desiredPose();this.eye=e.eye,this.look=e.target,this.fov=e.fov,this.applyCamera()}project(e){let t=el(e);return-t.clone().applyMatrix4(this.camera.matrixWorldInverse).z<=.01?null:(t.project(this.camera),{x:(t.x+1)/2*this.viewport.width,y:(1-t.y)/2*this.viewport.height})}isHiddenBehindPot(e,t){let n=this.containers.get(t);if(!n||n.isJar)return!1;let r=tl(n.root.position),i=r[1]+n.soilY+n.height*.16;return e[1]>=i||Math.hypot(e[0]-r[0],e[2]-r[2])>=n.radius*1.6?!1:Qc(e,this.eye)>Qc(V(r,[0,n.soilY,0]),this.eye)}nodePoints(e){let t=this.plantEntity(e);if(!t)return[];let n=t[1];return n.nodeFrames.map((e,t)=>({node:t,world:this.toWorld(n.object,e.position)}))}nodeFrames(e){let t=this.plantEntity(e);if(!t)return[];let n=t[1].object;n.updateWorldMatrix(!0,!1);let r=new St().setFromMatrix4(n.matrixWorld);return t[1].nodeFrames.map(e=>({position:this.toWorld(n,e.position),tangent:tl(el(e.tangent).applyMatrix3(r).normalize())}))}leafWorld(e,t){let n=this.plantEntity(e),r=n?.[1].leafCenters.get(t);return n&&r?this.toWorld(n[1].object,r):null}get cameraEye(){return[...this.eye]}pick(e,t){this.scene.updateMatrixWorld();let n=new ja;n.setFromCamera(new vt(e,t),this.camera);let r={kind:`nothing`},i=1/0,a=(e,t)=>{let r=e.matrixWorld.clone().invert(),i=n.ray.clone().applyMatrix4(r).intersectBox(t,new R);return i?i.applyMatrix4(e.matrixWorld).distanceTo(n.ray.origin):1/0};for(let e of this.containers.values()){let t=a(e.root,e.pickBox());t<i&&(i=t,r={kind:`container`,id:e.id});for(let[t,a]of e.plants)for(let[e,o]of a.leafCenters){let s=el(o).applyMatrix4(a.object.matrixWorld),c=n.ray.intersectSphere(new fr(s,.018),new R);if(!c)continue;let l=c.distanceTo(n.ray.origin);l<i&&(i=l,r={kind:`leaf`,plantID:t,leafID:e})}}if(this.cat.root.visible){let e=a(this.cat.root,this.cat.pickBox);e<i&&(i=e,r={kind:`cat`})}return r}pickAt(e,t){return this.pick(e/this.viewport.width*2-1,1-t/this.viewport.height*2)}stats(){let e=this.renderer.info;return{drawCalls:e.render.calls,triangles:e.render.triangles,geometries:e.memory.geometries,textures:e.memory.textures,programs:e.programs?.length??0}}leafCount(e){return this.plantEntity(e)?.[1].leafCenters.size??0}dispose(){for(let e of this.containers.values())e.dispose();this.containers.clear();for(let e of this.envCache.values())e.dispose();this.envCache.clear(),this.pmrem.dispose(),this.sparkle.dispose(),this.can.stream.dispose(),this.can.splash.dispose(),this.room.dust.dispose(),this.scene.traverse(e=>{e.isMesh&&e.geometry.dispose()}),El.shared.disposeAll(),this.renderer.dispose()}},Id={wallEvaporation(e){switch(e){case`terracotta`:return .35;case`glazedCeramic`:case`plastic`:case`glass`:return 0}}},Ld={topAreaCm2(e){return Math.PI*(e.diameterCm*.46)**2},wallAreaCm2(e){return Math.PI*e.diameterCm*.92*e.heightCm}},Rd=.005,zd=X.layerCount;function Bd(e,t,n=1){if(!(t>0)||!e.nutr)return;let r=.7*t/(X.totalWater(e)+t),i=e.saucerSol??={nutr:{N:0,P:0,K:0,Ca:0,Mg:0,Fe:0,FeChelate:0},salts:0};for(let t of Object.keys(e.nutr)){let a=e.nutr[t]*r*pu[t];e.nutr[t]-=a,i.nutr[t]+=a*n}let a=e.salts*r;e.salts-=a,i.salts+=a*n}function Vd(e,t){let n=e.saucerSol;if(!n||!(t>0))return;let r=Math.min(1,t);for(let t of Object.keys(n.nutr))e.nutr[t]+=n.nutr[t]*r,n.nutr[t]-=n.nutr[t]*r;e.salts+=n.salts*r,n.salts-=n.salts*r}function Hd(e,t,n,r,i,a){let o=0,s=r,c=i;if(t.hasDrainage){for(let t=0;t<zd;t++){let n=Math.max(0,X.saturation(e,t)-e.layerWater[t]),r=Math.min(n,s);e.layerWater[t]+=r,s-=r}c+=s,o=c}else for(let t=zd-1;t>=0;t--){let n=Math.max(0,X.saturation(e,t)-e.layerWater[t]),r=Math.min(n,s);e.layerWater[t]+=r,s-=r}let l=s>0&&!t.hasDrainage?s:0,u=0;if(c>0){let e=t.saucerFraction*t.volumeL*1e3,r=Math.max(0,e-n.value);u=Math.min(r,c),n.value+=u,l+=c-u}return Bd(e,o,o>0?u/o:0),{toSaucer:u,overflow:l,ranThrough:a}}var Ud={surfaceEvaporation:Rd,addFromTop(e,t,n,r){let i=r,a=!1;if(e.hydrophobicShare>.4&&X.moistureRatio(e,0)<.15){let r=i*.5;i-=r,a=!0;let o=t.hasDrainage?r:0;if(t.hasDrainage)return Hd(e,t,n,i,o,a);i+=r,a=!1}return Hd(e,t,n,i,0,a)},step(e,t,n,r,i){let a=jl(.35+Math.max(.05,X.effectivePorosity(e)-X.effectiveFieldCapacity(e)),.2,.95),o=e.layerWater;for(let t=0;t<zd-1;t++){let n=o[t]-X.capacity(e,t);if(!(n>0))continue;let r=Math.max(0,X.saturation(e,t+1)-o[t+1]),i=Math.min(n*a,r);o[t]-=i,o[t+1]+=i}let s=0;if(t.hasDrainage){let r=o[zd-1]-X.capacity(e,zd-1);if(r>0){let e=r*a;o[zd-1]-=e,s=e;let i=t.saucerFraction*t.volumeL*1e3;n.value=Math.min(i,n.value+e)}if(n.value>0){let t=.15+.4*X.effectiveFieldCapacity(e),r=X.saturation(e,zd-1)*.95,a=Math.min(n.value,t*Math.max(0,r-o[zd-1]));Vd(e,a/Math.max(n.value,1e-6)),o[zd-1]+=a,n.value-=a,n.value=Math.max(0,n.value-.02*i.vpd)}}Bd(e,s);for(let t=zd-1;t>0;t--){let n=X.moistureRatio(e,t),r=X.moistureRatio(e,t-1);if(n>r+.05){let i=.05*(n-r)*X.capacity(e,t-1),a=Math.min(i,Math.max(0,o[t]-.1*X.capacity(e,t)));o[t]-=a,o[t-1]+=a}}let c=i.vpd,l=1+i.ppfd/800,u=Pl(.05,.8,X.moistureRatio(e,0)),d=Rd*Ld.topAreaCm2(t)*c*l*u*(r?.2:1);o[0]=Math.max(0,o[0]-d);let f=Id.wallEvaporation(t.material);if(f>0)for(let n=0;n<zd;n++){let r=Pl(.05,.8,X.moistureRatio(e,n)),i=Rd*Ld.wallAreaCm2(t)/zd*f*c*r;o[n]=Math.max(0,o[n]-i)}let p=2**((i.temperature-20)/10);for(let t=0;t<zd;t++){let n=X.airFraction(e,t);n<.08?e.anaerobic[t]+=(.08-n)/.08*p:e.anaerobic[t]*=.96}e.compaction=Math.min(1,e.compaction+e.compactionRate/8760)},potMass(e,t,n){return t.massG+e.dryDensity*e.volumeL+X.totalWater(e)+n},wateredPotMass(e,t){return t.massG+e.dryDensity*e.volumeL+X.totalCapacity(e)}};function Wd(e,t,n){for(let r of Object.keys(t.perUnit))e.nutr[r]+=t.perUnit[r]*n;e.salts+=t.saltsPerUnit*n;let r=t.perUnit.N*n*t.acidifying;e.ph=mu(e.ph-8e-4*r/e.volumeL*Math.max(0,e.ph-4.5)/2)}function Gd(e,t){let n=e.nutrition;switch(t){case`N`:return n.n;case`P`:return n.p/.5;case`K`:return n.k/.8;default:return uu(n.demand)}}function Kd(e,t){return su[t]*Gd(e,t)}var qd={applySolution(e,t,n,r){if(!e.nutr||!(n>0))return;let i=n/1e3,a=au[t.water];e.nutr.Ca+=a.Ca*i,e.nutr.Mg+=a.Mg*i,e.salts+=a.salts*i,e.ph=mu(e.ph+.025*a.alkalinity*i/e.volumeL*Math.max(0,8-e.ph));let o=t.fertilizerID==null?void 0:r.fertilizers.get(t.fertilizerID);o&&o.form===`liquid`&&t.unitsPerL>0&&Wd(e,o,t.unitsPerL*i)},addGranules(e,t,n){if(!(n>0))return;let r=e.granules.find(e=>e.fertilizerID===t);r?r.grams+=n:e.granules.push({fertilizerID:t,grams:n})},stepSoil(e,t,n){if(!e.nutr)return;let r=Pl(.1,.6,X.moistureRatio(e,0)),i=2**((t-21)/10);for(let t of e.granules){let a=n.fertilizers.get(t.fertilizerID);if(!a)continue;let o=t.grams/((a.releaseDays??90)*24)*i*(.3+.7*r)*1.6,s=Math.min(t.grams,o);t.grams-=s,Wd(e,a,s)}e.granules=e.granules.filter(e=>e.grams>.005);let a=.25+e.nutrients;for(let[t,n]of Object.entries(cu))e.nutr[t]+=n*a*e.volumeL*i*(.3+.7*r)/24;let o=e.nutr.FeChelate/960;e.nutr.FeChelate-=o,e.nutr.Fe+=o},supply(e,t,n){let r=Gd(t,n);return(e.nutr[n]*fu(n,e.ph)+(n===`Fe`?e.nutr.FeChelate:0))/Math.max(1e-6,e.volumeL*lu[n]*r)},stepPlant(e,t,n){let r=e.nutrition??=iu.full(),i=0;for(let t=0;t<X.layerCount;t++)i+=e.rootLayers[t]*Pl(.05,.4,X.moistureRatio(n,t));let a=(.3+.7*e.rootHealth)*(.4+.6*i);for(let e of tu){let i=Math.min(1.2,qd.supply(n,t,e)*a),o=e===`Ca`||e===`Fe`?120:168,s=i>r[e]?1/(o*.6):1/o;r[e]+=(i-r[e])*s}return qd.growthFactor(e)},growthFactor(e){let t=e.nutrition;return t?Math.min(Pl(.1,.6,t.N),Pl(.05,.45,t.P),Pl(.05,.45,t.K),.5+.5*Pl(.05,.4,t.Ca),.6+.4*Pl(.05,.4,t.Mg)):1},consume(e,t,n){if(e.nutr&&n>0)for(let r of tu){let i=Kd(t,r)*n;if(r===`Fe`){let t=Math.min(e.nutr.FeChelate,i);e.nutr.FeChelate-=t,i-=t}e.nutr[r]=Math.max(0,e.nutr[r]-i)}},saltExcess(e,t){return e.nutr?Math.max(0,X.ec(e)/du(t.nutrition.demand)-1):0},worst(e){let t=e.nutrition;return t?Ml(Math.min(...tu.map(e=>t[e]))):1}},Jd=class e extends Error{kind;reason;constructor(e,t=null){super(t??e),this.name=`ActionError`,this.kind=e,this.reason=t}static notFound(){return new e(`notFound`)}static spotOccupied(){return new e(`spotOccupied`)}static noFreeSpot(){return new e(`noFreeSpot`)}static notAllowed(t){return new e(`notAllowed`,t)}},Yd={water(e,t,n,r=!1,i=!0,a=Wl.shared,o=ou.plain()){let s=Z.containerIndex(e,t);if(s===void 0||!(n>0))return{absorbedML:0,toSaucerML:0,overflowML:0,ranThrough:!1};let c=e.containers[s],l=c.jar;if(l!=null){let e=l.capacityML-l.waterML,t=Math.min(e,n);return l.waterML+=t,l.freshness=Math.min(1,l.freshness+(1-l.freshness)*t/Math.max(l.capacityML,1)*.5),{absorbedML:t,toSaucerML:0,overflowML:n-t,ranThrough:!1}}let u=c.soil,d=gu.potID(c),f=d==null?void 0:a.pots.get(d);if(u==null||f===void 0)return{absorbedML:0,toSaucerML:0,overflowML:n,ranThrough:!1};let p={value:c.saucerML},m=X.totalWater(u);r?qd.applySolution(u,o,Math.min(n,f.saucerFraction*f.volumeL*1e3),a):qd.applySolution(u,o,n,a);let h;if(r&&f.hasDrainage&&f.saucerFraction>0){let e=f.saucerFraction*f.volumeL*1e3,t=Math.min(e-p.value,n);p.value+=t,h={absorbedML:0,toSaucerML:t,overflowML:n-t,ranThrough:!1}}else{let e=Ud.addFromTop(u,f,p,n);h={absorbedML:X.totalWater(u)-m,toSaucerML:e.toSaucer,overflowML:e.overflow,ranThrough:e.ranThrough}}if(c.saucerML=p.value,i&&Yd.logWatering(e,t,n,r),i&&o.fertilizerID!=null&&o.unitsPerL>0)for(let n of e.plants)n.containerID===t&&Y.log(n,`fed`,e.hour,o.unitsPerL);return h.ranThrough&&Z.emit(e,`waterRunsThrough`,null,t),h.overflowML>1&&Z.emit(e,`overflow`,null,t),h},logWatering(e,t,n,r){for(let i of e.plants)i.containerID===t&&Y.log(i,r?`wateredSaucer`:`watered`,e.hour,n)},emptySaucer(e,t){let n=Z.container(e,t);n&&(n.saucerML=0,n.soil?.saucerSol&&(n.soil.saucerSol=void 0))},changeJarWater(e,t){let n=Z.container(e,t);if(n&&n.jar!=null){n.jar.waterML=n.jar.capacityML*.85,n.jar.freshness=1,n.jar.hoursSinceChange=0;for(let n of e.plants)n.containerID===t&&Y.log(n,`waterChanged`,e.hour)}},mist(e,t){let n=Z.plant(e,t);n&&(n.mistHours=2,Y.log(n,`misted`,e.hour))},wipeLeaves(e,t,n=Wl.shared){let r=Z.plant(e,t),i=r?n.species.get(r.speciesID):void 0;if(!r||!i)return`nothingToClean`;let a=i.specialRules.includes(`farinaRubsOff`),o=!1;for(let e of r.nodes)for(let t of e.leaves)t.dust>.05&&(o=!0),t.dust=0,a&&(t.farina*=.35);return Y.log(r,`wiped`,e.hour),a?`farinaDamaged`:o?`cleaned`:`nothingToClean`},rotatePot(e,t,n){let r=Z.container(e,t);if(r){r.rotationDeg=(r.rotationDeg+n)%360;for(let r of e.plants)r.containerID===t&&Y.log(r,`rotated`,e.hour,n)}},move(e,t,n){let r=Z.container(e,t);if(!r)return;let i=r.spot,a=e.containers.find(e=>e.spot===n&&e.id!==t);a&&(a.spot=i),r.spot=n;for(let n of e.plants)n.containerID===t&&Y.log(n,`moved`,e.hour)},rename(e,t,n){let r=Z.plant(e,t);r&&(r.name=Xd(n,24),Y.log(r,`renamed`,e.hour))},setPotColor(e,t,n){let r=Z.container(e,t);r&&(r.colorIndex=Math.max(0,n))},toggleDome(e,t){let n=Z.container(e,t);n&&n.soil!=null&&(n.dome=!n.dome)}};function Xd(e,t){let n=Intl.Segmenter;if(n){let r=``,i=0;for(let{segment:a}of new n(`ru`,{granularity:`grapheme`}).segment(e)){if(i++>=t)break;r+=a}return r}return Array.from(e).slice(0,t).join(``)}var Zd=X.layerCount,Qd=6;function $d(e,t){return t.cannotDie}var ef={rootFillPerLiter:Qd,step(e,t,n,r,i){let a={uptakeByLayer:Array(Zd).fill(0),events:[]};if(e.dead)return a;let o=n.climate,s=o.temperature,c=o.ppfd,l=o.humidity;e.mistHours>0&&(l=Math.min(.9,l+.15),--e.mistHours);let u=Ll(s,l),d=2**((s-20)/10),f=1,p=1,m=t.lifecycle.dormancy;if(m!=null){let t=s<m.belowTemp||n.dayLength<m.belowDayLength;e.isDormant=t,t&&(f=m.growthFactor,p=m.waterFactor)}let h=Y.leafArea(e,t),g=h/1e4,_=Y.functionalLeafArea(e,t),v=_/1e4;e.peakLeafArea=Math.max(e.peakLeafArea,_);let y=.15+.85*Pl(.2,.8,e.water),b=t.water.cam?c<5?1:.12:.25+.75*c/(c+300),x=t.water.transpiration*g*u*y*b*p,S=Math.max(.4,t.water.tissueReserve*g+.05*Y.stemLengthCm(e)),C=x+(1-e.water)*S*.25,w=0,T=1,E=0;if(r.kind===`soil`&&r.soil.nutr&&(T=qd.stepPlant(e,t,r.soil),E=qd.saltExcess(r.soil,t)),r.kind===`soil`){let n=r.soil,i=Array(Zd).fill(0),o=0;for(let t=0;t<Zd;t++)i[t]=e.rootLayers[t]*X.availability(n,t),o+=i[t];let s=e.rootAdaptHours>0?.5+.5*(1-e.rootAdaptHours/168):1;e.rootAdaptHours>0&&--e.rootAdaptHours;let c=1/(1+1.5*E),l=e.rootMass*t.water.rootUptakePerGram*e.rootHealth*s*o*c;if(w=Math.min(C,l),o>0){for(let e=0;e<Zd;e++)a.uptakeByLayer[e]=Math.min(n.layerWater[e],w*i[e]/o);w=a.uptakeByLayer.reduce((e,t)=>e+t,0)}}else w=r.submerged?C*(.6+.4*Math.min(1,Y.totalWaterRootCm(e)/5))*(r.freshness>.2?1:.7):C*.15;e.water=Ml(e.water+(w-x)/S),n.cannotDie&&(e.water=Math.max(e.water,.1)),e.hoursWithoutWater=e.water<.12?e.hoursWithoutWater+1:0;let D=Y.turgor(e)<.45&&h>.5;D!==e.isWilting&&(a.events.push(D?`wilting`:`recovered`),e.isWilting=D),e.dliToday+=c*3600/1e6;let O=Y.averageDLI(e),k=Ml((t.light.dliOptLow-O)/t.light.dliOptLow);if(e.acclimation+=(Ml(O/t.light.dliOptHigh)-e.acclimation)/336,c>5){let r=t.morphology.growthForm===`rosette`?.5:1,i=n.directionality*(.4+.6*k)*r,a=n.windowLocalX*i,o=n.windowLocalZ*i;e.leanX+=(a-e.leanX)*.003,e.leanZ+=(o-e.leanZ)*.003}let A=Fl(s,t.temperature.damageBelow-4,t.temperature.optLow,t.temperature.optHigh,t.temperature.stressAbove+6),ee=Pl(.3,.85,e.water),te=l>=t.humidity.optLow&&l<=t.humidity.optHigh?1:.85,ne=t.growth.pmax*v*c/(c+t.light.halfSaturationPPFD)*A*ee*te*(.35+.65*T),j=Y.leafMass(e,t),re=.5+.5*e.acclimation,M=ne-t.growth.maintenancePerDay/24*(j+.3*Y.stemMass(e,t)+.8*e.rootMass)*d*(e.isDormant?.6:1)*re,ie=r.kind===`soil`,ae=ie?e.rootMass/(n.potVolumeL*Qd):0;if(M>0&&ie){let n=t.growth.rootShare;e.water<.6&&(n*=1.5),ae>1&&(n*=.15);let i=M*n;e.rootMass+=i*.75,r.kind===`soil`&&qd.consume(r.soil,t,i*.75),e.energy+=M-i}else e.energy+=M;if(ie){let t=Ml(ae),n=[.5-.2*t,.35,.15+.2*t];for(let t=0;t<Zd;t++)e.rootLayers[t]+=(n[t]-e.rootLayers[t])*.002}if(e.energy<-.03*Math.max(j,.01)){let n=ef.oldestLeaf(e);if(n){let r=e.nodes[n[0]].leaves[n[1]],i=eu.leafMass(t,eu.leafArea(t,hu.lengthCm(r)));r.chlorophyll=Math.min(r.chlorophyll,.3),r.senescence=Math.max(r.senescence,.7),e.energy+=i*.4}}if(r.kind===`soil`){let i=r.soil,a=0;for(let t=0;t<Zd;t++)a+=e.rootLayers[t]*i.anaerobic[t];a>30?e.rootRot+=(a-30)/30*.004*t.water.rootRotSensitivity*d:a<8&&(e.rootRot=Math.max(0,e.rootRot-5e-4)),e.rootRot=Math.min(e.rootRot,3),e.rootRot>.05?e.rootHealth-=.0015*e.rootRot:ee>.5&&e.rootHealth<1&&(e.rootHealth+=6e-4*A),E>.3&&(e.rootHealth-=.0012*(E-.3)*d),e.rootHealth=jl(e.rootHealth,n.cannotDie?.2:0,1)}let oe=ae>1.2?.6:1;e.hoursSinceNode+=A*f*oe*(.25+.75*T);let se=e.stage===`flowering`?2:1,ce=e.stage!==`fruiting`&&Y.trueNodeCount(e)<t.growth.maxNodes&&e.water>.5&&!e.apexRemoved,le=e.cutting;if(le!=null&&(!le.hasNode&&(t.propagation.waterCutting?.requiresNode??!0)&&(ce=!1),le.inWater&&Y.totalWaterRootCm(e)<6&&(ce=!1)),ce&&e.hoursSinceNode>=t.growth.plastochronHours*se){let o=ef.planNode(e,t,k,O,i);if(n.support===`mossPole`&&t.morphology.growthForm===`vine`)for(let e of o.node.leaves)e.targetLengthCm*=1.3;let s=k>.3?.9*k*o.cost:0;e.energy+s>=o.cost&&(e.energy-=o.cost,e.nodes.push(o.node),r.kind===`soil`&&qd.consume(r.soil,t,o.cost),e.leafCounter+=o.node.leaves.length,e.hoursSinceNode=0,a.events.push(`newLeaf`))}le!=null&&le.inWater||tf.step(e,t,{growth:A*f*oe*(.25+.75*T),etiol:k,avgDLI:O,hour:n.hour,soil:r.kind===`soil`?r.soil:null,flowerSlowdown:se},i,a.events);let ue=.05+.5*j;e.energy>ue&&(ie&&ae<1&&(e.rootMass+=(e.energy-ue)*.5,r.kind===`soil`&&qd.consume(r.soil,t,(e.energy-ue)*.5)),e.energy=ue);let N=e.nodes.length,de=t.growth.leafLifespanDays*24*(t.lifecycle.annual&&e.stage===`fruiting`?.6:1),fe=t.light.burnPPFD*(.6+.8*e.acclimation),pe=!1,me=!1,he=0,ge=e.hoursWithoutWater>0&&Math.trunc(e.hoursWithoutWater)%(t.water.cam?240:24)==0,_e=Y.allNodes(e),ve=1;for(let e of _e)for(let t of e.leaves)t.dried||(ve=Math.max(ve,t.ageHours));let ye=e.nutrition;for(let n=0;n<_e.length;n++){let r=_e[n];r.ageHours+=1,r.internodeCm<r.targetInternodeCm&&(r.internodeCm=Math.min(r.targetInternodeCm,r.internodeCm+r.targetInternodeCm/t.growth.leafExpandHours*Math.max(.2,A*ee))),r.ageHours<200&&(r.leanX+=(e.leanX-r.leanX)*.01,r.leanZ+=(e.leanZ-r.leanZ)*.01),t.morphology.growthForm===`vine`&&r.ageHours>900&&!r.isCotyledon&&(r.aerialRoot=Math.min(1,r.aerialRoot+4e-4));let i=n<N?.5+.5*(n+1)/Math.max(N,1):1;for(let n of r.leaves){if(n.dried)continue;if(n.ageHours+=1,n.expansion<1){let e=r.isCotyledon?72:t.growth.leafExpandHours;n.expansion=Math.min(1,n.expansion+1/e*A*(.3+.7*ee)*f)}let a=1-.45*k;e.rootHealth<.8&&(a-=(.8-e.rootHealth)*.9),n.ageHours>de&&(n.senescence=Math.min(1,n.senescence+1/240));let o=Pl(.25,.9,n.ageHours/ve),u=n.expansion<1||n.ageHours<400;if(ye&&ie&&(a-=Math.max(0,1-ye.N)*(.25+.75*o)*.9,ef.nutrientSigns(n,ye,o,u,E)),n.senescence>0&&(a=Math.min(a,1-n.senescence)),n.chlorophyll+=(a-n.chlorophyll)*(n.senescence>0?.01:.004),c>fe&&n.expansion>.5){let e=n.burn;n.burn+=.04*(c/fe-1)*(2-ee)*i,e<.1&&n.burn>=.1&&(pe=!0)}if(e.water<.3&&(n.tipBurn+=.006*(.3-e.water)/.3),l<t.humidity.min&&(n.tipBurn+=t.humidity.lowHumidityTipBurn*.0015*(t.humidity.min-l)/t.humidity.min),s<t.temperature.damageBelow){let e=n.chill;n.chill+=.015*(t.temperature.damageBelow-s)/4,e<.1&&n.chill>=.1&&(me=!0)}n.dust=Math.min(1,n.dust+1/2880)}}if(ge){let t=ef.oldestLeaf(e);if(t){let n=e.nodes[t[0]].leaves[t[1]];n.tipBurn+=.6,n.chlorophyll*=.5}}let be=t.specialRules.includes(`lowerLeavesDryNaturally`);for(let e=0;e<_e.length;e++){let t=_e[e].leaves,n=0;for(;n<t.length;){let e=t[n];!e.dried&&(e.chlorophyll<.12||hu.damage(e)>=1)?(be?(e.dried=!0,n+=1):t.splice(n,1),he+=1):n+=1}}$d(e,n)&&Y.livingLeaves(e).length===0&&ef.reviveOneLeaf(e),he>0&&a.events.push(`leafDropped`),pe&&a.events.push(`sunburn`),me&&a.events.push(`chillDamage`);let xe=Y.trueNodeCount(e);e.stage===`seedling`?xe>=3&&(e.stage=`juvenile`):e.stage===`juvenile`&&xe>=Math.max(3,Math.trunc(t.growth.maturityNodes/2))&&(e.stage=`mature`),t.lifecycle.floweringAfterNodes>0&&(e.stage===`mature`||e.stage===`juvenile`)&&xe>=t.lifecycle.floweringAfterNodes&&n.dayLength>=t.lifecycle.floweringMinDayLength&&(e.stage=`flowering`,a.events.push(`flowering`)),e.stage===`flowering`&&(e.flowerProgress+=A/504,e.flowerProgress>=1&&(e.stage=`fruiting`));let Se=1-Pl(.35,.8,e.water),Ce=1-A,we=Ml((t.light.dliSurvival-O)/t.light.dliSurvival);if(e.stress=Math.max(Se,Ce,we,Ml(e.rootRot)),e.immunity+=(1-e.stress-e.immunity)/120,!n.cannotDie){let n=t.water.cam?1080:96,r=null;e.hoursWithoutWater>n?r=e.rootHealth<.3?`rootRot`:`drought`:Y.livingLeaves(e).length===0&&e.cutting==null&&e.energy<=0&&(r=e.rootHealth<.3?`rootRot`:O<t.light.dliSurvival?`noLight`:s<t.temperature.damageBelow?`cold`:`exhausted`),r!=null&&(e.dead=!0,e.deathCause=r,a.events.push(`died`))}return a},nutrientSigns(e,t,n,r,i){let a=Math.max(0,.75-t.Mg)/.75*n*1.3,o=r?Math.max(0,.75-t.Fe)/.75*1.3:0,s=e.interveinal??0,c=Math.min(1,Math.max(a,o,r?0:s*.98));e.interveinal=s+(c-s)*(c>s?.004:.0015);let l=e.purple??0;e.purple=l+(Math.max(0,.7-t.P)/.7*n-l)*.003;let u=e.edgeBurn??0;t.K<.5&&(u+=.0012*(.5-t.K)/.5*n),i>.15&&(u+=.0015*(i-.15)*(.4+.6*n)),e.edgeBurn=Math.min(1,u),r&&t.Ca<.5&&(e.cupped=Math.min(1,(e.cupped??0)+.004*(.5-t.Ca)/.5),e.tipBurn+=.0015*(.5-t.Ca)/.5)},oldestLeaf(e){let t=null,n=-1;for(let r=0;r<e.nodes.length;r++){let i=e.nodes[r];for(let e=0;e<i.leaves.length;e++){let a=i.leaves[e];if(a.dried)continue;let o=a.ageHours+(i.isCotyledon?1e6:0);o>n&&(n=o,t=[r,e])}}return t},reviveOneLeaf(e){if(e.nodes.length===0)return;let t=e.nodes[e.nodes.length-1];if(t.leaves.length>0){let e=t.leaves[t.leaves.length-1];e.dried=!1,e.chlorophyll=Math.max(.3,e.chlorophyll),e.tipBurn=Math.min(e.tipBurn,.5),e.burn=Math.min(e.burn,.3),e.chill=0}else e.leafCounter+=1,t.leaves.push(hu.fresh(e.leafCounter,1.5,Xl(e.formSeed),0))},planNode(e,t,n,r,i){let a=e.nodes.length>0?e.nodes[e.nodes.length-1]:null,o=(a==null?i.range(0,360):a.angleDeg)+t.morphology.divergenceDeg+i.range(-8,8),s=Math.min(1,(Y.trueNodeCount(e)+1)/Math.max(1,t.growth.maturityNodes)),c=1-.4*n,l=t.morphology.growthForm===`vine`?.45:.3,u=t.morphology.leafLengthCm*(l+(1-l)*s)*c*i.range(.88,1.12),d=t.growth.internodeCm*(1+t.light.etiolationGain*n)*i.range(.85,1.15)*(.55+.45*s),f=t.morphology.phyllotaxis===`opposite`?2:1,p=[];for(let n=0;n<f;n++){let a=hu.fresh(e.leafCounter+n+1,u*i.range(.94,1.06),Xl(i.next()),n);if(a.farina=t.morphology.farina,t.morphology.variegationColor!=null){let e=t.specialRules.includes(`variegationFadesInLowLight`)?.2+.8*Ml(r/t.light.dliOptLow):1;a.variegation=i.range(.08,.35)*e}p.push(a)}let m=p.reduce((e,n)=>e+eu.leafMass(t,eu.leafArea(t,n.targetLengthCm)),0);return{node:{internodeCm:d*.1,targetInternodeCm:d,ageHours:0,angleDeg:o%360,leanX:e.leanX,leanZ:e.leanZ,leaves:p,isCotyledon:!1,aerialRoot:0},cost:m+d*t.growth.stemMassPerCm*(.12+.88*s*s)}}},tf={removeApex(e,t){e.apexRemoved||(e.apexRemoved=!0,e.budTimer=t.range(5,9)*24)},breakBuds(e,t,n,r){let i=e.shoots??=[],a=new Set(i.map(e=>`${e.parentNode}:${e.side}`)),o=[];for(let t=e.nodes.length-1;t>=0&&o.length<2;t--)e.nodes[t].isCotyledon||o.push(t);let s=0,c=t.morphology.phyllotaxis===`opposite`;return o.forEach((t,o)=>{if(o===1&&(c||r.unit()>.5))return;let l=c?[0,1]:[0];for(let o of l)a.has(`${t}:${o}`)||(i.push({id:e.leafCounter+1e3+i.length,parentNode:t,side:o,nodes:[],hoursSinceNode:r.range(0,40),apexRemoved:!1,bornHour:n}),s++)}),s},step(e,t,n,r,i){if(t.morphology.growthForm===`rosette`)return;e.apexRemoved&&(e.budTimer??0)>0&&(e.budTimer=(e.budTimer??0)-n.growth,e.budTimer<=0&&(e.budTimer=-1,tf.breakBuds(e,t,n.hour,r)));let a=e.shoots;if(!a||a.length===0||e.water<=.5||e.stage===`fruiting`)return;let o=Math.max(3,Math.round(t.growth.maxNodes*.6));for(let s of a){if(s.apexRemoved||s.nodes.length>=o||(s.hoursSinceNode+=n.growth,s.hoursSinceNode<t.growth.plastochronHours*1.1*n.flowerSlowdown))continue;let a=tf.planShootNode(e,t,s,n.etiol,n.avgDLI,r);e.energy<a.cost||(e.energy-=a.cost,s.nodes.push(a.node),e.leafCounter+=a.node.leaves.length,s.hoursSinceNode=0,n.soil&&qd.consume(n.soil,t,a.cost),i.push(`newLeaf`))}},planShootNode(e,t,n,r,i,a){let o=e.nodes[n.parentNode],s=Math.round(Math.min(Y.trueNodeCount(e),t.growth.maturityNodes)*.5),c=(o?.angleDeg??0)+(n.side===1?270:90)-t.morphology.divergenceDeg,l=Array.from({length:s},()=>({internodeCm:0,targetInternodeCm:0,ageHours:0,angleDeg:c,leanX:0,leanZ:0,leaves:[],isCotyledon:!1,aerialRoot:0})),u={...e,nodes:[...l,...n.nodes]};return ef.planNode(u,t,r,i,a)},pinch(e,t,n=Wl.shared){let r=Z.plant(e,t),i=r?n.species.get(r.speciesID):void 0;if(!r||!i||r.dead||i.morphology.growthForm===`rosette`)return`nothing`;let a=Zl.fromState(e.rng),o=`nothing`;if((r.stage===`flowering`||r.stage===`fruiting`)&&r.flowerProgress>0)r.flowerProgress=0,r.stage=`mature`,tf.removeApex(r,a),o=`flowerRemoved`;else if(r.apexRemoved){let e=(r.shoots??[]).filter(e=>!e.apexRemoved&&e.nodes.length>0).sort((e,t)=>t.nodes.length-e.nodes.length)[0];if(e){let t=e.nodes[e.nodes.length-1];t&&e.nodes.length>1&&t.leaves.every(e=>e.expansion<.9)&&e.nodes.pop(),e.apexRemoved=!0,o=`shootPinched`}}else{let e=r.nodes[r.nodes.length-1];e&&r.nodes.length>2&&e.leaves.every(e=>e.expansion<.9)&&r.nodes.pop(),tf.removeApex(r,a),o=`mainPinched`}return e.rng=a.toState(),o!==`nothing`&&Y.log(r,`pinched`,e.hour),o},removeDriedLeaves(e,t){let n=Z.plant(e,t);if(!n)return 0;let r=0;for(let e of Y.allNodes(n)){let t=e.leaves.length;e.leaves=e.leaves.filter(e=>!e.dried),r+=t-e.leaves.length}return r>0&&Y.log(n,`driedRemoved`,e.hour,r),r},recordDay(e,t,n=Wl.shared){if(t.dead)return;let r=n.species.get(t.speciesID),i=Z.container(e,t.containerID);if(!r||!i)return;let a=i.soil,o=t.history??=[];o.push({day:Math.trunc(e.hour/24)-1,heightCm:Math.round(Y.stemLengthCm(t)*10)/10,leaves:Y.leafCount(t),health:Math.round(Y.health(t,r)*100)/100,moisture:a?Math.round(X.moistureRatio(a,0)*100)/100:+!!gu.isJar(i),dli:Math.round(t.dliToday*10)/10,nutrition:Math.round(qd.worst(t)*100)/100,ec:a?.nutr?Math.round(X.ec(a)*100)/100:0,ph:a?Math.round(a.ph*10)/10:7}),o.length>365&&o.splice(0,o.length-365)}};function nf(e){return{...e,leaves:e.leaves.map(e=>({...e}))}}var rf={takeCutting(e,t,n,r=null,i=Wl.shared){let a=Z.plantIndex(e,t),o=a===void 0?void 0:i.species.get(e.plants[a].speciesID);if(a===void 0||!o)throw Jd.notFound();let s=o.propagation.methods;if(!(s.includes(`waterCutting`)||s.includes(`soilCutting`)))throw Jd.notAllowed(`Этот вид так не размножается`);if(e.plants[a].cutting?.inWater===!0)throw Jd.notAllowed(`Это уже черенок`);let c,l=r==null?void 0:Z.containerIndex(e,r);if(r!=null&&l!==void 0&&gu.isJar(e.containers[l])&&Z.plantsIn(e,r).length<3)c=r;else{let t=e=>[Rl.zone(e)===`sill`?0:1,e],n=Z.freeSpots(e).sort((e,n)=>{let r=t(e),i=t(n);return r[0]===i[0]?r[1]<i[1]?-1:+(r[1]>i[1]):r[0]-i[0]})[0];if(n===void 0)throw Jd.noFreeSpot();let r=Z.makeID(e);e.containers.push({id:r,kind:{kind:`jar`},spot:n,rotationDeg:0,colorIndex:0,soil:null,jar:vu.init(),saucerML:0,dome:!1,sowings:[]}),c=r}let u=e.plants[a],d,f=!0,p=1,m;switch(n.kind){case`stem`:{let t=n.nodeIndex;if(!(t>=1&&t<u.nodes.length))throw Jd.notAllowed(`Здесь срезать нельзя`);if(d=u.nodes.slice(t).map(nf),!d.some(e=>e.leaves.some(e=>!e.dried)))throw Jd.notAllowed(`На этом отрезке нет живых листьев`);m=()=>{u.nodes.splice(t),u.shoots&&=u.shoots.filter(e=>e.parentNode<t);let n=Zl.fromState(e.rng);tf.removeApex(u,n),e.rng=n.toState()},p=Math.max(.1,n.stubCm),d[0].internodeCm=p,d[0].targetInternodeCm=p;break}case`leafOnly`:{let e=n.nodeIndex,t=n.leafIndex;if(!(e>=0&&e<u.nodes.length&&t>=0&&t<u.nodes[e].leaves.length))throw Jd.notFound();let r={...u.nodes[e].leaves[t]};m=()=>{u.nodes[e].leaves.splice(t,1)},r.expansion=Math.max(r.expansion,.6),d=[{internodeCm:0,targetInternodeCm:0,ageHours:0,angleDeg:0,leanX:0,leanZ:0,leaves:[r],isCotyledon:!1,aerialRoot:0}],f=!1,p=0;break}}for(let e of d)e.leanX=0,e.leanZ=0,e.aerialRoot=0;m(),Y.log(u,`cut`,e.hour);let h=Zl.fromState(e.rng),g=Z.makeID(e),_=Y.blank(g,o.id,c,e.hour,Yl(h.next()),{kind:`cutting`,parentID:t});_.nodes=d;let v=null;for(let e of d)for(let t of e.leaves)v=v==null?t.id:Math.max(v,t.id);_.leafCounter=v??0,_.water=Math.max(.5,u.water),_.energy=.01,_.stage=`juvenile`,_.dliHistory=[...u.dliHistory],_.acclimation=u.acclimation;let y=o.propagation.waterCutting;return _.cutting={hasNode:f,stubCm:p,rootingDays:0,requiredDays:(y?.rootingDays??14)*h.range(.8,1.3),rot:0,inWater:!0},e.rng=h.toState(),Y.log(_,`cut`,e.hour),e.plants.push(_),g},plantCutting(e,t,n,r,i=0,a=Wl.shared){let o=Z.plantIndex(e,t),s=o===void 0?null:e.plants[o].cutting,c=a.pots.get(n);if(o===void 0||s==null||!s.inWater||c===void 0)throw Jd.notFound();let l={...s},u=e.plants[o].containerID,d=Z.container(e,u)?.spot,f=Z.plantsIn(e,u).length===1,p,m=Z.freeSpots(e)[0];if(f&&d!==void 0)e.containers=e.containers.filter(e=>e.id!==u),p=d;else if(m!==void 0)p=m;else throw Jd.noFreeSpot();let h=Z.makeID(e),g=X.init(r,c.volumeL,a,.6);e.containers.push({id:h,kind:{kind:`pot`,potID:n},spot:p,rotationDeg:0,colorIndex:i,soil:g,jar:null,saucerML:0,dome:!1,sowings:[]});let _=e.plants[o];return _.containerID=h,_.rootMass=Math.max(.004,Y.totalWaterRootCm(_)*.004),_.rootHealth=1-l.rot,_.rootAdaptHours=168,_.rootLayers=[.6,.4,0],_.waterRoots=[],l.hasNode?_.cutting=null:(l.inWater=!1,_.cutting=l),Y.log(_,`planted`,e.hour),h},sow(e,t,n,r,i,a,o,s=0,c=null,l=Wl.shared){let u=l.species.get(t),d=l.pots.get(i);if(!u||u.propagation.seed==null||!d)throw Jd.notFound();let f=e.seedPackets.findIndex(e=>e.speciesID===t&&e.count>0);if(f<0)throw Jd.notAllowed(`Нет семян`);let p=c??Z.freeSpots(e)[0];if(p===void 0)throw Jd.noFreeSpot();if(Z.containerAt(e,p)!==void 0)throw Jd.spotOccupied();let m=e.seedPackets[f],h=Math.max(1,Math.min(n,m.count,6));m.count-=h;let g=m.viability,_=u.propagation.seed?.optimalDepthCm??.5,v=Zl.fromState(e.rng),y=[];for(let n=0;n<h;n++){let i=v.chance(g),a=i;_>0&&r>2*_&&(a=i&&v.chance(Ml(1-(r/_-2)/3)));let o=n/h*2*Math.PI+v.range(-.3,.3),s=h===1?0:v.range(.25,.55);y.push({id:Z.makeID(e),speciesID:t,depthCm:Math.max(0,r),willEmerge:a,imbibed:!1,progress:0,dryHours:0,failed:!1,x:Math.cos(o)*s,z:Math.sin(o)*s})}e.rng=v.toState();let b=Z.makeID(e),x=X.init(a,d.volumeL,l,.35);return e.containers.push({id:b,kind:{kind:`pot`,potID:i},spot:p,rotationDeg:0,colorIndex:s,soil:x,jar:null,saucerML:0,dome:o,sowings:y}),b},thin(e,t){let n=Z.plant(e,t);if(!n)throw Jd.notFound();if(n.stage!==`seedling`)throw Jd.notAllowed(`Прореживают только проростки`);e.plants=e.plants.filter(e=>e.id!==t)},compost(e,t,n=Wl.shared){let r=Z.plant(e,t);if(!r)return;let i=n.species.get(r.speciesID);i&&(e.compostedMassG+=Y.leafMass(r,i)+Y.stemMass(r,i)+r.rootMass),e.plants=e.plants.filter(e=>e.id!==t);let a=Z.container(e,r.containerID);a&&Z.plantsIn(e,a.id).length===0&&(a.sowings.every(e=>e.failed)||gu.isJar(a))&&(e.containers=e.containers.filter(e=>e.id!==a.id))},clearContainer(e,t){Z.plantsIn(e,t).length>0||(e.containers=e.containers.filter(e=>e.id!==t))}},af={allCases:[`boneDry`,`dry`,`slightlyMoist`,`moist`,`wet`,`soggy`],init(e){return e<.12?`boneDry`:e<.3?`dry`:e<.55?`slightlyMoist`:e<.95?`moist`:e<1.12?`wet`:`soggy`}},of={allCases:`healthy.newGrowth.drooping.crispyTips.yellowLower.yellowMany.pale.burnSpots.chillSpots.stretched.leaning.dusty.farinaRubbed.lowerLeavesDried.flowering.rootsInJar.noRootsYet.waterMurky.waterLow.softStem.noGrowthAfterRooting.rootsCircling.saucerWater.dormant.dead.interveinalYoung.interveinalOld.purpleTint.edgeScorch.deformedNew.saltCrust.stunted.branching`.split(`.`)},sf=new Set([`drooping`,`crispyTips`,`yellowLower`,`yellowMany`,`pale`,`burnSpots`,`chillSpots`,`stretched`,`softStem`,`waterMurky`,`rootsCircling`,`interveinalYoung`,`interveinalOld`,`purpleTint`,`edgeScorch`,`deformedNew`,`saltCrust`,`stunted`]),cf={soilReading(e,t,n=Wl.shared){let r=Z.container(e,t);if(!r||r.soil==null)return null;let i=gu.potID(r),a=i==null?void 0:n.pots.get(i);if(!a)return null;let o=r.soil,s=Z.plantsIn(e,t).reduce((e,t)=>{let r=n.species.get(t.speciesID);return r?e+(Y.leafMass(t,r)+Y.stemMass(t,r)+t.rootMass)*8:e},0),c=[];for(let e=0;e<X.layerCount;e++)c.push(X.moistureRatio(o,e));let l=[];for(let e=0;e<X.layerCount;e++)l.push(o.layerWater[e]/X.layerVolumeML(o)*100);return{finger:af.init(c[0]),stick:c,weightG:Ud.potMass(o,a,0)+s,wateredWeightG:Ud.wateredPotMass(o,a)+s,saucerML:r.saucerML,hasDrainage:a.hasDrainage,volumetricPercent:l}},observations(e,t,n=Wl.shared){let r=Z.plant(e,t),i=r?n.species.get(r.speciesID):void 0,a=r?Z.container(e,r.containerID):void 0;if(!r||!i||!a)return[];if(r.dead)return[`dead`];let o=[],s=Y.livingLeaves(r);s.some(e=>e.expansion<.9)&&o.push(`newGrowth`),Y.turgor(r)<.6&&o.push(`drooping`),s.some(e=>e.tipBurn>.15)&&o.push(`crispyTips`);let c=s.filter(e=>e.chlorophyll<.6),l=s[0];c.length>Math.max(2,Math.trunc(s.length/2))?o.push(`yellowMany`):l!==void 0&&l.chlorophyll<.6&&o.push(`yellowLower`);let u=s.length===0?1:s.map(e=>e.chlorophyll).reduce((e,t)=>e+t,0)/s.length;u<.75&&u>=.6&&o.push(`pale`),s.some(e=>e.burn>.1)&&o.push(`burnSpots`),s.some(e=>e.chill>.1)&&o.push(`chillSpots`);let d=r.nodes.slice(-3).filter(e=>!e.isCotyledon);d.length>0&&d.map(e=>e.targetInternodeCm).reduce((e,t)=>e+t,0)/d.length>i.growth.internodeCm*1.5&&o.push(`stretched`),Math.hypot(r.leanX,r.leanZ)>.35&&o.push(`leaning`),s.some(e=>e.dust>.4)&&o.push(`dusty`),i.morphology.farina>0&&s.some(e=>e.farina<i.morphology.farina*.6)&&o.push(`farinaRubbed`),Y.allNodes(r).some(e=>e.leaves.some(e=>e.dried))&&o.push(`lowerLeavesDried`),(r.stage===`flowering`||r.stage===`fruiting`)&&o.push(`flowering`),r.isDormant&&o.push(`dormant`);let f=r.cutting;f!=null&&(f.inWater&&(o.push(r.waterRoots.length===0?`noRootsYet`:`rootsInJar`),f.rot>.25&&o.push(`softStem`)),!f.hasNode&&(f.rootingDays>f.requiredDays*3||!f.inWater)&&o.push(`noGrowthAfterRooting`)),a.jar!=null&&(a.jar.freshness<.35&&o.push(`waterMurky`),vu.levelFraction(a.jar)<.45&&o.push(`waterLow`));let p=gu.potID(a),m=(p==null?void 0:n.pots.get(p)?.volumeL)??1;a.soil!=null&&r.rootMass/(m*ef.rootFillPerLiter)>1.1&&o.push(`rootsCircling`),a.saucerML>5&&o.push(`saucerWater`);let h=s.filter(e=>e.ageHours<500),g=s.filter(e=>e.ageHours>=500);h.some(e=>(e.interveinal??0)>.25)&&o.push(`interveinalYoung`),g.some(e=>(e.interveinal??0)>.25)&&o.push(`interveinalOld`),s.some(e=>(e.purple??0)>.3)&&o.push(`purpleTint`),s.some(e=>(e.edgeBurn??0)>.15)&&o.push(`edgeScorch`),h.some(e=>(e.cupped??0)>.25)&&o.push(`deformedNew`),a.soil?.nutr&&X.ec(a.soil)>3.3&&X.moistureRatio(a.soil,0)<.8&&o.push(`saltCrust`);let _=r.history??[];if(!r.isDormant&&_.length>=21&&r.stage!==`fruiting`){let e=_[_.length-21];!Y.allNodes(r).some(e=>e.leaves.some(e=>e.expansion<.95))&&Y.leafCount(r)<=e.leaves&&_[_.length-1].nutrition<.5&&o.push(`stunted`)}return(r.shoots??[]).some(t=>t.nodes.length>0&&e.hour-t.bornHour<720)&&o.push(`branching`),o.some(e=>sf.has(e))||o.unshift(`healthy`),o},leafObservation(e,t,n){let r=Z.plant(e,t);if(!r)return null;for(let e of Y.allNodes(r)){let t=e.leaves.find(e=>e.id===n);if(t){let e,n=t.chlorophyll;return e=t.dried?`brown`:n<.3?`yellow`:n<.6?`yellowing`:n<.8?`paleGreen`:n<.95?`green`:`deepGreen`,{color:e,tipBurn:t.tipBurn,burnSpots:t.burn,chillSpots:t.chill,dust:t.dust,farina:t.farina,ageDays:t.ageHours/24,lengthCm:hu.lengthCm(t),firm:Y.turgor(r)>.6,variegation:t.variegation,interveinal:t.interveinal??0,purple:t.purple??0,edgeBurn:t.edgeBurn??0,cupped:t.cupped??0}}}return null},vitals(e,t,n=Wl.shared){let r=Z.plant(e,t),i=r?n.species.get(r.speciesID):void 0,a=r?Z.container(e,r.containerID):void 0;if(!r||!i||!a)return null;let o=wu.microclimate(e,a.spot,e.hour);return{ppfdNow:o.ppfd,dliAverage:Y.averageDLI(r),temperature:o.temperature,humidity:o.humidity,leafAreaCm2:Y.leafArea(r,i),leafCount:Y.leafCount(r),stemLengthCm:Y.stemLengthCm(r),ageDays:(e.hour-r.bornHour)/24}},microclimateAt(e,t){return wu.microclimate(e,t,e.hour)},expectedDLI(e,t){let n=0,r=Z.dayIndex(e)*24;for(let i=r;i<r+168;i++)n+=wu.microclimate(e,t,i).ppfd*3600/1e6;return n/7}};function lf(e,t,n,r,i,a,o=Wl.shared){let s=o.pots.get(t);if(!s)throw Error(`Нет горшка ${t}`);let c=Wl.preset(o,n)?.parts??{peat:1},l=Z.makeID(e);return e.containers.push({id:l,kind:{kind:`pot`,potID:t},spot:r,rotationDeg:0,colorIndex:i,soil:X.init(c,s.volumeL,o,a),jar:null,saucerML:0,dome:!1,sowings:[],support:`none`}),l}var uf={newGame(e,t=xu.init(),n=Wl.shared){let r=Z.init(e,t),i=lf(r,`ceramic_12`,`aroid`,`table0`,0,.7,n);[11,9,7].forEach((e,t)=>{let a=uf.makeEstablished(`epipremnum_aureum`,e,i,r,n);a.name=t===0?`Бабушкин`:``,r.plants.push(a)}),Z.container(r,i)?.soil?.granules.push({fertilizerID:`slow_release`,grams:1.5});let a=lf(r,`terracotta_10`,`succulent`,`sill1`,0,.4,n);Z.container(r,a)?.soil?.granules.push({fertilizerID:`slow_release`,grams:.3});let o=uf.makeEstablished(`echeveria_elegans`,26,a,r,n);return r.plants.push(o),r.seedPackets.push({id:Z.makeID(r),speciesID:`ocimum_basilicum`,count:30,viability:n.species.get(`ocimum_basilicum`)?.propagation.seed?.viability??.85}),r},singlePlant(e,t,n,r,i,a,o=xu.init(),s=Wl.shared){let c=Z.init(e,o),l=lf(c,r,i,a,0,.7,s),u=uf.makeEstablished(t,n,l,c,s);return c.plants.push(u),[c,u.id]},makeEstablished(e,t,n,r,i=Wl.shared){let a=i.species.get(e);if(!a)throw Error(`Нет вида ${e}`);let o=Z.makeID(r),s=Y.blank(o,e,n,r.hour-t*Math.trunc(a.growth.plastochronHours),Yl(Ql(r)),{kind:`starter`}),c=new Zl(s.formSeed),l=c.range(0,360);for(let e=0;e<t;e++){let n=a.morphology.growthForm===`rosette`?.9+.1*e/Math.max(1,t):Math.min(1,(e+1)/Math.max(1,a.growth.maturityNodes)),r=a.morphology.growthForm===`vine`?.45:.3,i=a.morphology.leafLengthCm*(r+(1-r)*n)*c.range(.9,1.1),o=a.growth.internodeCm*c.range(.85,1.15)*(.55+.45*n),u=(t-e)*a.growth.plastochronHours,d=a.morphology.phyllotaxis===`opposite`?2:1,f=[];for(let t=0;t<d;t++){s.leafCounter+=1;let n=hu.fresh(s.leafCounter,i,Xl(c.next()),t);n.ageHours=u,n.expansion=Math.min(1,u/a.growth.leafExpandHours),n.chlorophyll=.95,n.farina=a.morphology.farina,n.dust=Math.min(.3,u/2880),a.morphology.variegationColor!=null&&(n.variegation=c.range(.1,.3)),a.specialRules.includes(`lowerLeavesDryNaturally`)&&e<2&&(n.dried=!0),f.push(n)}l+=a.morphology.divergenceDeg+c.range(-8,8),s.nodes.push({internodeCm:o,targetInternodeCm:o,ageHours:u,angleDeg:l%360,leanX:0,leanZ:0,leaves:f,isCotyledon:!1,aerialRoot:a.morphology.growthForm===`vine`&&u>900?.4:0})}s.stage=t>=Math.trunc(a.growth.maturityNodes/2)?`mature`:`juvenile`,s.rootMass=Math.max(.05,Y.leafMass(s,a)*.5);let u=Z.container(r,n),d=u?gu.potID(u):null,f=d==null?void 0:i.pots.get(d);f&&(s.rootMass=Math.min(s.rootMass,f.volumeL*ef.rootFillPerLiter*.7)),s.rootLayers=[.35,.35,.3],s.peakLeafArea=Y.functionalLeafArea(s,a);let p=u?cf.expectedDLI(r,u.spot):a.light.dliOptLow;return s.dliHistory=Array(7).fill(p),s.acclimation=Ml(p/a.light.dliOptHigh),s.energy=.02,s.water=.85,s.hoursSinceNode=a.growth.plastochronHours*.5,s}},df={addGranules(e,t,n,r,i=Wl.shared){let a=Z.container(e,t),o=i.fertilizers.get(n);if(!a||!a.soil||!o||o.form!==`granules`)throw Jd.notFound();qd.addGranules(a.soil,n,r);for(let n of Z.plantsIn(e,t))Y.log(n,`granules`,e.hour,r)},rootReport(e,t,n=Wl.shared){let r=Z.container(e,t),i=r?.soil,a=r?gu.potID(r):null,o=a==null?void 0:n.pots.get(a);if(!r||!i||!o)return null;let s=Z.plantsIn(e,t).filter(e=>!e.dead),c=s.reduce((e,t)=>e+t.rootMass,0),l=c/(o.volumeL*ef.rootFillPerLiter),u=0;for(let e of s)u=Math.max(u,Ml(.6*e.rootRot/1.2+.8*(1-e.rootHealth)));let d=i.anaerobic.reduce((e,t)=>e+t,0)/i.anaerobic.length,f=Math.min(...s.map(e=>{let t=n.species.get(e.speciesID);return t?du(t.nutrition.demand):2.2}),3);return{fill:l,rotShare:u,sourSmell:d>25||u>.35,dryBall:X.totalWater(i)/X.totalCapacity(i)<.18,saltCrust:X.ec(i)>f*.9||i.salts>400*i.volumeL,rootsThroughDrainage:o.hasDrainage&&l>.95,rootMassG:c}},inspectRoots(e,t,n=Wl.shared){let r=df.rootReport(e,t,n);if(!r)throw Jd.notAllowed(`Корни можно осмотреть только у растения в горшке`);for(let n of Z.plantsIn(e,t))n.rootHealth=Math.max(0,n.rootHealth-.01),n.rootAdaptHours=Math.max(n.rootAdaptHours,24),Y.log(n,`rootsInspected`,e.hour);return r},trimRoots(e,t){let n=Z.container(e,t);if(!n||!n.soil)throw Jd.notFound();for(let r of Z.plantsIn(e,t)){if(r.dead)continue;let t=Ml(.6*r.rootRot/1.2+.8*(1-r.rootHealth)),i=t>.1?Math.min(.85,t*.9):.25;r.rootMass=Math.max(.01,r.rootMass*(1-i)),r.rootRot*=.15,r.rootHealth=Math.max(r.rootHealth,.75),r.rootAdaptHours=Math.max(r.rootAdaptHours,96);for(let e=0;e<n.soil.anaerobic.length;e++)n.soil.anaerobic[e]=0;Y.log(r,`rootsTrimmed`,e.hour,i)}},repot(e,t,n,r,i,a=Wl.shared){let o=Z.container(e,t),s=a.pots.get(n);if(!o||!o.soil||!s)throw Jd.notFound();let c=o.soil.volumeL;o.kind={kind:`pot`,potID:n},o.soil=X.init(r,s.volumeL,a,.55),o.saucerML=0,o.colorIndex=i,o.sowings=[];for(let n of Z.plantsIn(e,t)){if(n.dead)continue;n.rootHealth=Math.max(0,n.rootHealth-.03),n.rootAdaptHours=Math.max(n.rootAdaptHours,72);let t=Math.min(1,c/s.volumeL);n.rootLayers=[.3+.2*t,.4,.3-.2*t],Y.log(n,`repotted`,e.hour)}},divide(e,t,n,r,i,a=Wl.shared){let o=Z.plant(e,t),s=a.pots.get(n);if(!o||!s)throw Jd.notFound();let c=Z.container(e,o.containerID);if(!c?.soil||Z.plantsIn(e,c.id).length<2)throw Jd.notAllowed(`В горшке одно растение — его можно просто пересадить`);let l=Z.freeSpots(e)[0];if(l===void 0)throw Jd.noFreeSpot();let u=Z.makeID(e);return e.containers.push({id:u,kind:{kind:`pot`,potID:n},spot:l,rotationDeg:0,colorIndex:i,soil:X.init(r,s.volumeL,a,.55),jar:null,saucerML:0,dome:!1,sowings:[],support:`none`}),o.rootMass*=.85,o.rootHealth=Math.max(0,o.rootHealth-.06),o.rootAdaptHours=Math.max(o.rootAdaptHours,120),o.rootLayers=[.5,.4,.1],o.containerID=u,Y.log(o,`repotted`,e.hour),u},setSupport(e,t,n){let r=Z.container(e,t);if(!r||!r.soil)throw Jd.notFound();r.support=n;for(let n of Z.plantsIn(e,t))Y.log(n,`supported`,e.hour)}},ff={overwater:{title:`Перелив, корням не хватает воздуха`,check:`Палочка тёмная по всей глубине несколько дней подряд, горшок тяжёлый, в поддоне вода. Осмотрите корни: гнилые — бурые и мягкие, ком пахнет болотом.`},drought:{title:`Пересушка`,check:`Палец и палочка сухие до дна, горшок лёгкий. После полива листья поднимаются за несколько часов.`},rootRot:{title:`Гниль корней`,check:`Если грунт влажный, а растение всё равно вянет — выньте ком и посмотрите корни.`},nitrogen:{title:`Нехватка азота`,check:`Желтеют равномерно и начиная со старых листьев, рост медленный. Вспомните, когда была последняя подкормка (дневник), и проверьте, давно ли пересаживали.`},magnesium:{title:`Нехватка магния`,check:`Желтизна между жилками на старых листьях, жилки зелёные. Бывает при поливе мягкой или дистиллированной водой и при перекорме калием.`},iron:{title:`Железо недоступно (часто из-за щелочного грунта)`,check:`Желтизна между жилками на молодых листьях. Проверьте pH грунта: выше 7 железо почти не усваивается. Жёсткая водопроводная вода со временем подщелачивает грунт.`},phosphorus:{title:`Нехватка фосфора`,check:`Старые листья тусклые, с пурпурным оттенком, рост замедлен. Бывает в очень кислом или щелочном грунте и в холоде.`},potassium:{title:`Нехватка калия`,check:`Бурая кайма по краю старых листьев, при этом грунт не засолен (анализ грунта: соли в норме).`},calcium:{title:`Нехватка кальция`,check:`Молодые листья скручены и деформированы, кончики отмирают. Чаще при поливе только мягкой водой без подкормок.`},salts:{title:`Засоление: перекорм или жёсткая вода`,check:`Белый налёт на грунте и стенках горшка, бурые края листьев. Анализ грунта покажет много солей. Помогает промывка: пролить через горшок 3 объёма чистой воды и слить поддон.`},lowLight:{title:`Мало света`,check:`Междоузлия вытягиваются, новые листья мельче и бледнее, растение тянется к окну. В карточке растения видно, сколько света за день.`},sunburn:{title:`Солнечный ожог`,check:`Выцветшие пятна только на листьях, обращённых к стеклу, после переноса на солнце.`},cold:{title:`Холод или сквозняк`,check:`Тёмные водянистые пятна после холодной ночи или проветривания.`},dryAir:{title:`Сухой воздух`,check:`Подсыхают только кончики, зимой при работающих батареях.`},dust:{title:`Пыль`,check:`Протрите лист: под пылью он темнее и ярче.`},rootbound:{title:`Тесно корням`,check:`Корни лезут из дренажа, грунт сохнет за день-два, рост остановился. Выньте ком: если он оплетён корнями — пора в горшок побольше.`},aging:{title:`Естественное старение`,check:`Если желтеет один-два самых старых листа, а остальное здорово — это нормально.`},flowering:{title:`Цветение`,check:`Базилик после цветения слабеет. Прищипка цветоносов продлевает сбор листьев.`},starved:{title:`Грунт истощён`,check:`Давно не было подкормок или пересадки: посмотрите дневник.`}},pf={drooping:{what:`Листья поникли, потеряли упругость.`,causes:[ff.drought,ff.overwater,ff.rootRot,ff.salts]},crispyTips:{what:`Кончики листьев сухие и коричневые.`,causes:[ff.dryAir,ff.drought,ff.salts,ff.calcium]},yellowLower:{what:`Желтеют нижние, самые старые листья.`,causes:[ff.aging,ff.nitrogen,ff.overwater,ff.lowLight]},yellowMany:{what:`Желтеет много листьев сразу.`,causes:[ff.overwater,ff.rootRot,ff.nitrogen,ff.lowLight]},pale:{what:`Листья бледные, без глубокого цвета.`,causes:[ff.nitrogen,ff.lowLight,ff.iron]},burnSpots:{what:`Светлые выцветшие пятна.`,causes:[ff.sunburn]},chillSpots:{what:`Тёмные водянистые пятна.`,causes:[ff.cold]},stretched:{what:`Стебель вытягивается, листья реже и мельче.`,causes:[ff.lowLight]},dusty:{what:`На листьях пыль.`,causes:[ff.dust]},rootsCircling:{what:`Корни показались из дренажных отверстий.`,causes:[ff.rootbound]},interveinalYoung:{what:`Молодые листья желтеют между жилками, жилки зелёные.`,causes:[ff.iron,ff.overwater]},interveinalOld:{what:`Старые листья желтеют между жилками.`,causes:[ff.magnesium,ff.potassium]},purpleTint:{what:`Листья тусклые, с пурпурным оттенком.`,causes:[ff.phosphorus,ff.cold]},edgeScorch:{what:`Бурая сухая кайма по краю листьев.`,causes:[ff.salts,ff.potassium,ff.drought]},deformedNew:{what:`Молодые листья скручены, искривлены.`,causes:[ff.calcium,ff.dryAir]},saltCrust:{what:`Белый налёт на поверхности грунта.`,causes:[ff.salts]},stunted:{what:`Рост почти остановился.`,causes:[ff.starved,ff.rootbound,ff.lowLight,ff.overwater]},flowering:{what:`Растение цветёт.`,causes:[ff.flowering]}},mf={findings(e,t,n=Wl.shared){let r=[];for(let i of cf.observations(e,t,n)){let e=pf[i];e&&r.push({sign:i,what:e.what,causes:e.causes})}return r},soilTest(e,t,n=Wl.shared){let r=Z.container(e,t),i=r?.soil;if(!r||!i?.nutr||!gu.potID(r))return null;let a=Z.plantsIn(e,t),o=a[0]?n.species.get(a[0].speciesID):void 0,s=o?du(o.nutrition.demand):3,c=X.ec(i),l=c/s;return{phStrip:Math.round(i.ph*2)/2,ec:c,salts:l<.25?`low`:l<1?`ok`:l<1.4?`high`:`veryHigh`}}},hf={stepSowing(e,t,n,r,i){let a=t.propagation.seed;if(e.failed||a==null)return`waiting`;let o=e.depthCm<=1.5?0:1,s=X.moistureRatio(n,o);if(e.depthCm<.2&&!i&&(s*=.8),!e.imbibed)return s>=.45&&(e.imbibed=!0),`waiting`;if(s<.15)return e.dryHours+=1,e.dryHours>18?(e.failed=!0,`failedDry`):`waiting`;if(e.dryHours=Math.max(0,e.dryHours-.5),!(s>=.3))return`waiting`;let c=Math.max(0,r.temperature-a.baseTemp)/24/a.degreeDays;switch(a.light){case`required`:e.depthCm>.2?c=0:c*=r.ppfd>5?2:0;break;case`dark`:e.depthCm<.3&&(c*=.3)}if(e.progress+=c,e.progress>=1){if(e.willEmerge)return`germinated`;e.failed=!0}return`waiting`},seedling(e,t,n,r,i,a){let o=new Zl(a),s=Math.max(.6,t.morphology.leafLengthCm*.22),c=o.range(0,360),l=[0,1].map(e=>{let t=hu.fresh(e+1,s*o.range(.92,1.08),Xl(o.next()),e);return t.expansion=.1,t.chlorophyll=.7,t}),u={internodeCm:.2,targetInternodeCm:t.morphology.growthForm===`rosette`?.15:1.2,ageHours:0,angleDeg:c,leanX:0,leanZ:0,leaves:l,isCotyledon:!0,aerialRoot:0},d=Y.blank(n,t.id,r,i,Yl(a),{kind:`seed`});return d.stage=`seedling`,d.nodes=[u],d.leafCounter=2,d.energy=t.propagation.seed?.seedReserve??.001,d.rootMass=.002,d.rootLayers=[.9,.1,0],d.water=.9,d.hoursSinceNode=0,d},stepJar(e,t){e.waterML=Math.max(0,e.waterML-.25*t.vpd),e.freshness=Math.max(0,e.freshness-1/240*2**((t.temperature-20)/10)),e.hoursSinceChange+=1},stepCuttingRoots(e,t,n,r,i,a,o){if(e.cutting==null||!e.cutting.inWater||e.dead)return[];let s={...e.cutting},c=[],l=t.propagation.waterCutting??{requiresNode:!0,rootingDays:14,rootGrowthCmPerDay:.4,readyRootCm:3},u=Fl(r.temperature,t.temperature.damageBelow-2,t.temperature.optLow+2,t.temperature.optHigh,t.temperature.stressAbove+4),d=n.freshness,f=vu.levelFraction(n)>.35,p=s.stubCm>=.3?1:.7;f&&(s.rootingDays+=u*(.5+.5*d)*p/24);let m=s.hasNode?7:2,h=s.requiredDays*(s.hasNode?1:2.5);if(s.rootingDays>=h&&e.waterRoots.length<m){let t=e.waterRoots.length>0?e.waterRoots[e.waterRoots.length-1].bornHour:-(2**53-1);if(e.waterRoots.length===0||i-t>Math.trunc(o.range(36,72))){let t={lengthCm:.15,angleDeg:o.range(0,360),laterals:0,bornHour:i};e.waterRoots.push(t),c.push(e.waterRoots.length===1?`firstRoot`:`newRoot`)}}if(f)for(let t of e.waterRoots){let e=l.rootGrowthCmPerDay/24*u*(.5+.5*d);t.lengthCm=Math.min(18,t.lengthCm+e),t.laterals=Math.trunc(Math.max(0,t.lengthCm-3)/1.2)}if(e.rootMass=Y.totalWaterRootCm(e)*.004,e.rootHealth=1-s.rot,d<.3){let e=s.rot;s.rot+=.02*(.3-d)/.3*(s.stubCm>3?1.5:1)*2**((r.temperature-20)/10),e<.3&&s.rot>=.3&&c.push(`cuttingRotting`)}return a&&(s.rot=Math.min(s.rot,.9)),s.rot>=1&&(e.dead=!0,e.deathCause=`cuttingRot`,c.push(`died`)),e.cutting=s,c}},gf={sleepsByRadiator:!0},_f={step(e,t){if(gf.sleepsByRadiator){e.cat.place={kind:`floorByRadiator`},e.cat.activity=`sleeping`;return}if(!(e.hour>=e.cat.untilHour))return;let n=e.cat,r=Zl.fromState(e.rng),i=Z.hourOfDay(e),a=wu.microclimate(e,`sill1`,e.hour).directSun,o=e.containers.filter(e=>Rl.catReachable(e.spot)),s=o.filter(e=>gu.isJar(e)),c=e.plants.filter(e=>!e.dead&&o.some(t=>t.id===e.containerID)).filter(t=>!n.lastSniffed.some(n=>n.plantID===t.id&&e.hour-n.hour<168)),l=r.unit(),u=i<7||i>=23,d=c[0],f=s[0];if(u)n.activity=`sleeping`,n.place={kind:`cushion`},n.untilHour=e.hour+Math.trunc(r.range(2,5));else if(d!==void 0&&l<.25){let r=t.species.get(d.speciesID);n.place={kind:`nearContainer`,containerID:d.containerID},n.lastSniffed.push({plantID:d.id,hour:e.hour}),n.lastSniffed.length>40&&n.lastSniffed.shift(),r?.toxicity.cats===`toxic`?(n.activity=`snorted`,Z.emit(e,`catSniffedToxic`,d.id,d.containerID)):(n.activity=`sniffing`,Z.emit(e,`catSniffed`,d.id,d.containerID)),n.untilHour=e.hour+1}else f!==void 0&&l<.4?(n.activity=`watchingJar`,n.place={kind:`nearContainer`,containerID:f.id},n.untilHour=e.hour+Math.trunc(r.range(1,3))):a||l<.75?(n.activity=l<.6?`sleeping`:`grooming`,n.place={kind:`sillEnd`},n.untilHour=e.hour+Math.trunc(r.range(2,6))):(n.activity=l<.9?`sitting`:`grooming`,n.place={kind:`tableCorner`},n.untilHour=e.hour+Math.trunc(r.range(1,4)));e.rng=r.toState(),e.cat=n}},vf={step(e,t=Wl.shared){let n=e.hour,r=Z.dayOfYear(e),i=wu.dayLength(r,e.settings.latitude),a=Zl.fromState(e.rng),o=[],s=e.containers.length;for(let r=0;r<s;r++){let s=e.containers[r],c=wu.microclimate(e,s.spot,n),l=s.rotationDeg*Math.PI/180,u=Math.sin(l),d=-Math.cos(l),f;switch(Rl.zone(s.spot)){case`sill`:f=.7;break;case`table`:f=.55;break;case`shelf`:f=.4}let p=gu.potID(s),m=(p==null?void 0:t.pots.get(p)?.volumeL)??.4,h={hour:n,climate:c,dayLength:i,windowLocalX:u,windowLocalZ:d,directionality:f,potVolumeL:m,cannotDie:e.settings.plantsCannotDie,support:s.support??`none`},g=[];e.plants.forEach((e,t)=>{e.containerID===s.id&&g.push(t)});let _=p==null?void 0:t.pots.get(p);if(s.jar!=null){let r=s.jar;hf.stepJar(r,c);for(let i of g){let l=e.plants[i],u=t.species.get(l.speciesID);if(!u)continue;let d={kind:`jar`,freshness:r.freshness,submerged:vu.levelFraction(r)>.35},f=ef.step(l,u,h,d,a),p=hf.stepCuttingRoots(l,u,r,c,n,h.cannotDie,a);for(let e of[...f.events,...p])o.push([e,l.id,s.id])}}else if(s.soil!=null&&_!==void 0){let r=s.soil;for(let n of g){let i=e.plants[n],c=t.species.get(i.speciesID);if(!c)continue;let l=ef.step(i,c,h,{kind:`soil`,soil:r},a);for(let e=0;e<X.layerCount;e++)r.layerWater[e]=Math.max(0,r.layerWater[e]-l.uptakeByLayer[e]);for(let e of l.events)o.push([e,i.id,s.id])}let i={value:s.saucerML};Ud.step(r,_,i,s.dome,c),qd.stepSoil(r,c.temperature,t),s.saucerML=i.value;let l=s.sowings,u=0;for(;u<l.length;){let i=l[u],d=t.species.get(i.speciesID);if(!d)u+=1;else switch(hf.stepSowing(i,d,r,c,s.dome)){case`germinated`:{let t=Z.makeID(e),r=hf.seedling(i,d,t,s.id,n,a.next());Y.log(r,`germinated`,n),e.plants.push(r),o.push([`germinated`,t,s.id]),l.splice(u,1);break}case`failedDry`:o.push([`seedFailedDry`,null,s.id]),u+=1;break;case`waiting`:u+=1}}}}e.rng=a.toState();for(let[t,n,r]of o)Z.emit(e,t,n,r);if(_f.step(e,t),e.hour+=1,e.hour%24==0){for(let n of e.plants)tf.recordDay(e,n,t);for(let t of e.plants)t.dliHistory.push(t.dliToday),t.dliHistory.length>7&&t.dliHistory.shift(),t.dliToday=0}},run(e,t,n=Wl.shared,r){for(let i=0;i<Math.max(0,t);i++)r?.(e),vf.step(e,n)}},yf=class extends Error{constructor(e){super(e),this.name=`SaveFormatError`}};function bf(e){return JSON.stringify(e)}function xf(e){let t;try{t=JSON.parse(e)}catch(e){throw new yf(`Сохранение повреждено: ${e.message}`)}if(typeof t!=`object`||!t)throw new yf(`Сохранение повреждено: не объект`);let n=t;if(typeof n.version!=`number`)throw new yf(`Сохранение повреждено: нет версии`);if(n.version>Z.formatVersion)throw new yf(`Сохранение новее игры (версия ${n.version})`);for(let e of[`seed`,`rng`,`hour`,`settings`,`containers`,`plants`,`seedPackets`,`cat`,`events`,`nextID`])if(n[e]===void 0)throw new yf(`Сохранение повреждено: нет поля ${e}`);let r=n;return r.version<2&&Sf(r),r}function Sf(e){for(let t of e.containers){t.support??=`none`;let n=t.soil;if(n&&!n.nutr){let r={};for(let e of n.parts)r[e.componentID]=e.fraction;let i=X.init(r,n.volumeL,Wl.shared);n.nutr=i.nutr;for(let e of Object.keys(n.nutr))n.nutr[e]*=.5;n.salts=i.salts,n.granules=e.plants.some(e=>e.containerID===t.id&&e.origin.kind===`starter`)?[{fertilizerID:`slow_release`,grams:.5*n.volumeL}]:[]}}for(let t of e.plants)t.nutrition??=iu.full(),t.shoots??=[],t.apexRemoved??=!1,t.budTimer??=0,t.history??=[];e.version=2}var Cf=t({ActionError:()=>Jd,Branching:()=>tf,CareActions:()=>Yd,CatModel:()=>_f,CatOptions:()=>gf,CatState:()=>yu,Container:()=>gu,Diagnosis:()=>mf,ELEMENTS:()=>tu,ElementInfo:()=>nu,EnvironmentModel:()=>wu,GameData:()=>Wl,GameWorld:()=>wf,JarState:()=>vu,Leaf:()=>hu,LoadError:()=>Bl,Microclimate:()=>zl,NutrientPools:()=>ru,NutrientStatus:()=>iu,Nutrients:()=>qd,Plant:()=>Y,PlantModel:()=>ef,PotDefinition:()=>Ld,PotMaterial:()=>Id,PropagationActions:()=>rf,PropagationModel:()=>hf,Readings:()=>cf,RoomSpot:()=>Rl,SaveFormatError:()=>yf,Season:()=>bu,SeededRandom:()=>Zl,Simulator:()=>vf,SoilFeel:()=>af,SoilState:()=>X,SoilWaterModel:()=>Ud,Solution:()=>ou,Species:()=>eu,SpeciesRange:()=>$l,Stage2Actions:()=>df,VisibleSign:()=>of,WaterProfiles:()=>au,WorldCore:()=>Z,WorldEvent:()=>Su,WorldFactory:()=>uf,WorldSettings:()=>xu,addPot:()=>lf,clamp:()=>jl,clamp01:()=>Ml,clampPH:()=>mu,decodeWorld:()=>xf,demandScale:()=>uu,ecLimit:()=>du,encodeWorld:()=>bf,leach:()=>Bd,leachShare:()=>pu,lerp:()=>Nl,mineralizationPerLDay:()=>cu,nextFromState:()=>Ql,phAvailability:()=>fu,saturationVaporPressure:()=>Il,smoothstep:()=>Pl,sufficientPerL:()=>lu,tdsPerEC:()=>640,tissueContent:()=>su,toU64:()=>Jl,trapezoid:()=>Fl,truncatingU32:()=>Xl,u64String:()=>Yl,vaporPressureDeficit:()=>Ll}),wf={...Z,addPot:lf,...Yd,...rf,...cf,...df,pinch:tf.pinch,removeDriedLeaves:tf.removeDriedLeaves,findings:mf.findings,soilTest:mf.soilTest},Tf=JSON.parse(`[{"id":"epipremnum_aureum","nameRu":"Эпипремнум золотистый","latinName":"Epipremnum aureum","family":"Ароидные (Araceae)","origin":"Остров Муреа, острова Общества, Французская Полинезия","summary":"Лиана с сердцевидными листьями в золотистых штрихах. Терпит полутень, легко укореняется в воде. Почти никогда не цветёт в комнате.","category":"foliage","light":{"dliSurvival":0.8,"dliOptLow":3,"dliOptHigh":10,"burnPPFD":700,"halfSaturationPPFD":80,"etiolationGain":1.2,"photoperiod":"neutral"},"temperature":{"damageBelow":10,"optLow":18,"optHigh":29,"stressAbove":33},"humidity":{"min":0.30,"optLow":0.40,"optHigh":0.70,"lowHumidityTipBurn":0.2},"ph":{"low":6.0,"high":6.8},"water":{"style":"dryTopThenWater","waterWhenTopBelow":0.45,"transpiration":50,"tissueReserve":150,"cam":false,"rootUptakePerGram":8,"rootRotSensitivity":1.0},"soil":{"recommendedMixID":"aroid","minAeration":0.2},"nutrition":{"demand":"medium","n":1.0,"p":0.5,"k":0.8},"growth":{"pmax":0.55,"specificLeafArea":220,"stemMassPerCm":0.02,"plastochronHours":120,"leafExpandHours":240,"leafLifespanDays":500,"internodeCm":4.5,"rootShare":0.25,"maturityNodes":14,"maxNodes":36,"maintenancePerDay":0.008},"lifecycle":{"annual":false,"floweringAfterNodes":0,"floweringMinDayLength":0,"dormancy":null},"propagation":{"methods":["waterCutting","soilCutting","airLayer"],"seed":null,"waterCutting":{"requiresNode":true,"rootingDays":10,"rootGrowthCmPerDay":0.45,"readyRootCm":3}},"vulnerabilities":["mealybug","scale","spider_mite","thrips","fungus_gnat","root_rot"],"toxicity":{"cats":"toxic","dogs":"toxic","humans":"mild","note":"Нерастворимые оксалаты кальция: жжение во рту, слюнотечение, рвота."},"morphology":{"growthForm":"vine","phyllotaxis":"alternate","divergenceDeg":180,"leafShape":"heart","leafLengthCm":12,"leafWidthRatio":0.74,"petioleCm":5,"leafThicknessCm":0.05,"gloss":0.75,"pubescence":0,"farina":0,"midribFold":0.14,"leafColor":{"r":0.11,"g":0.36,"b":0.08},"leafColorYoung":{"r":0.30,"g":0.55,"b":0.13},"variegationColor":{"r":0.94,"g":0.87,"b":0.52},"veinColor":{"r":0.32,"g":0.54,"b":0.18},"stressTint":null,"stemColor":{"r":0.36,"g":0.54,"b":0.20},"stemRadiusCm":0.34,"flowerColor":null,"cotyledonShape":"heart"},"specialRules":["variegationFadesInLowLight"],"careTips":["Поливать, когда верхние 2–3 см грунта сухие.","Яркий рассеянный свет. Прямое летнее солнце обжигает листья.","Черенок укореняется в воде только с узлом.","Ядовит для кошек и собак — ставьте выше."],"needsReview":["light.dliOptLow","light.dliOptHigh","ph","growth.plastochronHours"],"sources":["ASPCA Toxic and Non-Toxic Plants: Golden Pothos (Epipremnum aureum)","Plants of the World Online (Kew): Epipremnum aureum — родина острова Общества","Missouri Botanical Garden Plant Finder: Epipremnum aureum"]},{"id":"echeveria_elegans","nameRu":"Эхеверия изящная","latinName":"Echeveria elegans","family":"Толстянковые (Crassulaceae)","origin":"Мексика, полупустынные высокогорья штата Идальго","summary":"Плотная голубоватая розетка с восковым налётом. Любит солнце и редкий полив. В тени вытягивается и теряет форму.","category":"succulent","light":{"dliSurvival":4,"dliOptLow":12,"dliOptHigh":30,"burnPPFD":900,"halfSaturationPPFD":350,"etiolationGain":4.0,"photoperiod":"neutral"},"temperature":{"damageBelow":2,"optLow":15,"optHigh":27,"stressAbove":35},"humidity":{"min":0.10,"optLow":0.20,"optHigh":0.55,"lowHumidityTipBurn":0},"ph":{"low":6.0,"high":7.0},"water":{"style":"soakAndDry","waterWhenTopBelow":0.1,"transpiration":9,"tissueReserve":2500,"cam":true,"rootUptakePerGram":10,"rootRotSensitivity":2.5},"soil":{"recommendedMixID":"succulent","minAeration":0.3},"nutrition":{"demand":"low","n":0.4,"p":0.4,"k":0.6},"growth":{"pmax":0.8,"specificLeafArea":45,"stemMassPerCm":0.15,"plastochronHours":168,"leafExpandHours":900,"leafLifespanDays":220,"internodeCm":0.12,"rootShare":0.3,"maturityNodes":18,"maxNodes":40,"maintenancePerDay":0.002},"lifecycle":{"annual":false,"floweringAfterNodes":0,"floweringMinDayLength":0,"dormancy":{"belowTemp":14,"belowDayLength":10.5,"growthFactor":0.3,"waterFactor":0.5}},"propagation":{"methods":["leafCutting","offset","seed"],"seed":{"baseTemp":10,"degreeDays":160,"optimalDepthCm":0,"light":"required","viability":0.6,"seedReserve":0.00005},"waterCutting":null},"vulnerabilities":["mealybug","aphid","root_rot"],"toxicity":{"cats":"none","dogs":"none","humans":"none","note":"Считается нетоксичной для кошек и собак. Не съедобна."},"morphology":{"growthForm":"rosette","phyllotaxis":"spiral","divergenceDeg":137.5,"leafShape":"spatulate","leafLengthCm":4.6,"leafWidthRatio":0.6,"petioleCm":0,"leafThicknessCm":0.55,"gloss":0.1,"pubescence":0,"farina":0.85,"midribFold":0.18,"leafColor":{"r":0.42,"g":0.6,"b":0.62},"leafColorYoung":{"r":0.62,"g":0.76,"b":0.70},"variegationColor":null,"veinColor":{"r":0.55,"g":0.68,"b":0.66},"stressTint":{"r":0.86,"g":0.46,"b":0.52},"stemColor":{"r":0.55,"g":0.58,"b":0.44},"stemRadiusCm":0.6,"flowerColor":{"r":0.95,"g":0.52,"b":0.36},"cotyledonShape":"round"},"specialRules":["farinaRubsOff","lowerLeavesDryNaturally"],"careTips":["Поливать обильно, когда грунт полностью просох.","Чем больше солнца, тем плотнее розетка. В тени вытягивается.","Не протирать листья: восковой налёт стирается навсегда.","Нижние листья со временем засыхают — это нормально."],"needsReview":["ph","propagation.seed.baseTemp","propagation.seed.degreeDays","light.burnPPFD"],"sources":["ASPCA Toxic and Non-Toxic Plants: Hen and Chickens (Echeveria elegans) — нетоксична","Plants of the World Online (Kew): Echeveria elegans — Мексика","Royal Horticultural Society: Echeveria elegans, уход"]},{"id":"ocimum_basilicum","nameRu":"Базилик душистый","latinName":"Ocimum basilicum","family":"Яснотковые (Lamiaceae)","origin":"Тропики и субтропики Старого Света, давно в культуре в Индии","summary":"Однолетняя пряная трава. Быстро растёт на ярком свету, любит тепло и ровно влажный грунт. Прищипка задерживает цветение.","category":"edible","light":{"dliSurvival":4,"dliOptLow":12,"dliOptHigh":25,"burnPPFD":1200,"halfSaturationPPFD":250,"etiolationGain":1.5,"photoperiod":"longDay"},"temperature":{"damageBelow":10,"optLow":20,"optHigh":30,"stressAbove":35},"humidity":{"min":0.30,"optLow":0.40,"optHigh":0.70,"lowHumidityTipBurn":0.1},"ph":{"low":6.0,"high":7.5},"water":{"style":"keepMoist","waterWhenTopBelow":0.55,"transpiration":100,"tissueReserve":90,"cam":false,"rootUptakePerGram":12,"rootRotSensitivity":1.3},"soil":{"recommendedMixID":"universal","minAeration":0.2},"nutrition":{"demand":"high","n":1.2,"p":0.6,"k":1.0},"growth":{"pmax":2.2,"specificLeafArea":420,"stemMassPerCm":0.012,"plastochronHours":96,"leafExpandHours":168,"leafLifespanDays":70,"internodeCm":2.4,"rootShare":0.25,"maturityNodes":6,"maxNodes":18,"maintenancePerDay":0.012},"lifecycle":{"annual":true,"floweringAfterNodes":10,"floweringMinDayLength":13,"dormancy":null},"propagation":{"methods":["seed","waterCutting"],"seed":{"baseTemp":10.9,"degreeDays":85,"optimalDepthCm":0.5,"light":"neutral","viability":0.85,"seedReserve":0.0015},"waterCutting":{"requiresNode":true,"rootingDays":7,"rootGrowthCmPerDay":0.6,"readyRootCm":2.5}},"vulnerabilities":["aphid","whitefly","spider_mite","downy_mildew","damping_off"],"toxicity":{"cats":"none","dogs":"none","humans":"none","note":"Съедобен. Безопасен для кошек и собак."},"morphology":{"growthForm":"upright","phyllotaxis":"opposite","divergenceDeg":90,"leafShape":"ovate","leafLengthCm":6.5,"leafWidthRatio":0.68,"petioleCm":1.1,"leafThicknessCm":0.03,"gloss":0.55,"pubescence":0.05,"farina":0,"midribFold":-0.3,"leafColor":{"r":0.22,"g":0.54,"b":0.15},"leafColorYoung":{"r":0.36,"g":0.66,"b":0.20},"variegationColor":null,"veinColor":{"r":0.30,"g":0.58,"b":0.20},"stressTint":null,"stemColor":{"r":0.34,"g":0.54,"b":0.22},"stemRadiusCm":0.22,"flowerColor":{"r":0.97,"g":0.95,"b":0.92},"cotyledonShape":"kidney"},"specialRules":["pinchToDelayFlowering","chillingInjury"],"careTips":["Грунт должен быть ровно влажным, но не мокрым.","Нужно много света: подоконник на солнечной стороне.","Ниже 10 °C на листьях появляются тёмные пятна.","Черенки быстро дают корни в воде."],"needsReview":["propagation.seed.baseTemp","propagation.seed.degreeDays","growth.plastochronHours"],"sources":["ASPCA Toxic and Non-Toxic Plants: Basil (Ocimum basilicum) — нетоксичен","Michigan State University Extension: DLI для производства пряных трав","University of Minnesota Extension: Growing basil — посев, температура"]}]`),Ef=[{id:`peat`,nameRu:`Торф`,summary:`Держит много воды, кислый. Пересохший плохо впитывает.`,porosity:.9,fieldCapacity:.6,ph:4,dryDensity:100,compactionPerYear:.15,hydrophobicWhenDry:!0,nutrients:.2,color:{r:.24,g:.16,b:.1},grain:`fibrous`,ca:20,mg:10},{id:`peat_limed`,nameRu:`Торф раскислённый`,summary:`Торф с доломитовой мукой и стартовым удобрением, как в магазинном грунте. Кислотность близка к нейтральной.`,porosity:.88,fieldCapacity:.58,ph:6,dryDensity:110,compactionPerYear:.15,hydrophobicWhenDry:!0,nutrients:.5,ca:350,mg:70,color:{r:.26,g:.18,b:.11},grain:`fibrous`},{id:`coco`,nameRu:`Кокосовый субстрат`,summary:`Похож на торф, но легче намокает и почти нейтральный.`,porosity:.88,fieldCapacity:.55,ph:6,dryDensity:90,compactionPerYear:.08,hydrophobicWhenDry:!1,nutrients:.1,color:{r:.4,g:.24,b:.14},grain:`fibrous`,ca:30,mg:20},{id:`perlite`,nameRu:`Перлит`,summary:`Белые лёгкие гранулы. Добавляет воздух, почти не держит воду.`,porosity:.7,fieldCapacity:.18,ph:7,dryDensity:100,compactionPerYear:.01,hydrophobicWhenDry:!1,nutrients:0,color:{r:.94,g:.93,b:.9},grain:`granular`,ca:0,mg:0},{id:`vermiculite`,nameRu:`Вермикулит`,summary:`Золотистые чешуйки. Держит воду и питание.`,porosity:.8,fieldCapacity:.5,ph:7,dryDensity:100,compactionPerYear:.1,hydrophobicWhenDry:!1,nutrients:.1,color:{r:.72,g:.58,b:.34},grain:`granular`,ca:40,mg:120},{id:`bark`,nameRu:`Кора`,summary:`Крупные куски. Много воздуха, медленно разлагается.`,porosity:.7,fieldCapacity:.22,ph:5,dryDensity:250,compactionPerYear:.05,hydrophobicWhenDry:!1,nutrients:.05,color:{r:.42,g:.26,b:.16},grain:`chunky`,ca:40,mg:10},{id:`sand`,nameRu:`Песок`,summary:`Тяжёлый. Мелкий песок забивает поры, крупный улучшает дренаж.`,porosity:.38,fieldCapacity:.1,ph:7,dryDensity:1500,compactionPerYear:.02,hydrophobicWhenDry:!1,nutrients:0,color:{r:.8,g:.7,b:.52},grain:`sandy`,ca:0,mg:0},{id:`pumice`,nameRu:`Пемза`,summary:`Пористый камень. Воздух и немного воды, не уплотняется.`,porosity:.72,fieldCapacity:.22,ph:7,dryDensity:650,compactionPerYear:0,hydrophobicWhenDry:!1,nutrients:0,color:{r:.82,g:.8,b:.74},grain:`granular`,ca:10,mg:5},{id:`sphagnum`,nameRu:`Сфагнум`,summary:`Мох. Держит очень много воды, кислый.`,porosity:.92,fieldCapacity:.72,ph:4,dryDensity:40,compactionPerYear:.2,hydrophobicWhenDry:!1,nutrients:0,color:{r:.62,g:.58,b:.38},grain:`fibrous`,ca:10,mg:5},{id:`biohumus`,nameRu:`Биогумус`,summary:`Тёмный и рыхлый, богат питанием. Держит воду.`,porosity:.75,fieldCapacity:.45,ph:7,dryDensity:500,compactionPerYear:.12,hydrophobicWhenDry:!1,nutrients:1,color:{r:.14,g:.1,b:.08},grain:`fine`,ca:400,mg:80}],Df=[{id:`universal`,nameRu:`Универсальный`,summary:`Магазинный грунт на раскислённом торфе с удобрением. Для большинства комнатных растений и зелени.`,parts:{peat_limed:.55,coco:.1,perlite:.2,biohumus:.15}},{id:`aroid`,nameRu:`Для ароидных`,summary:`Рыхлый, с корой: для эпипремнума, монстеры, филодендрона.`,parts:{coco:.3,bark:.3,perlite:.25,biohumus:.1,sphagnum:.05}},{id:`succulent`,nameRu:`Для суккулентов`,summary:`Минеральный и быстро сохнущий.`,parts:{peat:.2,pumice:.4,sand:.15,perlite:.25}},{id:`seedling`,nameRu:`Для посева`,summary:`Мелкий, влажный, без лишнего питания.`,parts:{coco:.5,vermiculite:.3,perlite:.2}},{id:`acid`,nameRu:`Кислый торфяной`,summary:`Сырой верховой торф без извести. Очень кислый: железо доступно, но многим растениям не подходит.`,parts:{peat:.7,perlite:.3}}],Of=[{id:`terracotta_10`,nameRu:`Терракота, маленький`,material:`terracotta`,volumeL:.5,diameterCm:10,heightCm:9.5,hasDrainage:!0,saucerFraction:.15,massG:300,colors:[{r:.74,g:.42,b:.28}]},{id:`terracotta_14`,nameRu:`Терракота, средний`,material:`terracotta`,volumeL:1.3,diameterCm:14,heightCm:13,hasDrainage:!0,saucerFraction:.15,massG:650,colors:[{r:.74,g:.42,b:.28}]},{id:`ceramic_12`,nameRu:`Глазурованная керамика`,material:`glazedCeramic`,volumeL:1,diameterCm:12,heightCm:11,hasDrainage:!0,saucerFraction:.15,massG:550,colors:[{r:.62,g:.7,b:.58},{r:.93,g:.89,b:.8},{r:.9,g:.68,b:.64},{r:.6,g:.72,b:.84},{r:.95,g:.85,b:.55}]},{id:`cachepot_12`,nameRu:`Кашпо без отверстия`,material:`glazedCeramic`,volumeL:1,diameterCm:12,heightCm:11,hasDrainage:!1,saucerFraction:0,massG:600,colors:[{r:.93,g:.89,b:.8},{r:.9,g:.68,b:.64},{r:.6,g:.72,b:.84}]},{id:`plastic_9`,nameRu:`Пластиковый горшок`,material:`plastic`,volumeL:.5,diameterCm:9,heightCm:9,hasDrainage:!0,saucerFraction:.15,massG:40,colors:[{r:.2,g:.21,b:.2},{r:.9,g:.9,b:.87}]},{id:`seedling_cup`,nameRu:`Стаканчик для рассады`,material:`plastic`,volumeL:.2,diameterCm:7,heightCm:7,hasDrainage:!0,saucerFraction:.15,massG:10,colors:[{r:.92,g:.92,b:.9}]}],kf=[{id:`universal_liquid`,nameRu:`Жидкое универсальное`,label:`NPK 7-3-6 + микроэлементы`,form:`liquid`,summary:`Для лиственных и зелени. Норма — 5 мл на литр воды раз в 1–2 недели весной и летом.`,perUnit:{N:70,P:13,K:50,Ca:0,Mg:5,Fe:.5,FeChelate:.3},saltsPerUnit:40,doseUnitsPerL:5,unit:`мл`,acidifying:1},{id:`succulent_liquid`,nameRu:`Для кактусов и суккулентов`,label:`NPK 4-6-9`,form:`liquid`,summary:`Мало азота, больше калия. Норма — 5 мл на литр раз в 3–4 недели в сезон роста, зимой не кормить.`,perUnit:{N:40,P:26,K:75,Ca:0,Mg:3,Fe:.3,FeChelate:.2},saltsPerUnit:120,doseUnitsPerL:5,unit:`мл`,acidifying:.6},{id:`iron_chelate`,nameRu:`Хелат железа`,label:`Fe 3 %`,form:`liquid`,summary:`Железо, которое корни берут даже в щелочном грунте. Помогает при пожелтении молодых листьев между жилками. Норма — 2 мл на литр.`,perUnit:{N:0,P:0,K:0,Ca:0,Mg:0,Fe:0,FeChelate:30},saltsPerUnit:20,doseUnitsPerL:2,unit:`мл`,acidifying:0},{id:`calmag`,nameRu:`Кальций и магний`,label:`Ca 5 % · Mg 1,5 %`,form:`liquid`,summary:`Для полива мягкой, фильтрованной или дистиллированной водой, в которой нет своих кальция и магния. Норма — 2 мл на литр.`,perUnit:{N:30,P:0,K:0,Ca:50,Mg:15,Fe:0,FeChelate:0},saltsPerUnit:90,doseUnitsPerL:2,unit:`мл`,acidifying:.3},{id:`slow_release`,nameRu:`Гранулы длительного действия`,label:`NPK 15-9-12, 3 месяца`,form:`granules`,summary:`Гранулы в оболочке, понемногу отдают питание при каждом поливе, быстрее в тепле. Норма — 2 г на литр грунта раз в сезон.`,perUnit:{N:150,P:39,K:100,Ca:0,Mg:12,Fe:1.5,FeChelate:0},saltsPerUnit:120,doseUnitsPerL:2,unit:`г`,releaseDays:90,acidifying:.8}];function Af(){let e=Wl.load({species:Tf,soilComponents:Ef,soilMixes:Df,pots:Of,fertilizers:kf});return Wl.setShared(e),e}var jf=(()=>{let e=window.Telegram?.WebApp;return e&&e.initData?e:null})();function Mf(e){return!!jf&&jf.isVersionAtLeast(e)}function Nf(e){jf&&(jf.ready(),jf.expand(),Mf(`7.7`)&&jf.disableVerticalSwipes?.(),Mf(`6.1`)&&(jf.setHeaderColor?.(`#2b2620`),jf.setBackgroundColor?.(`#2b2620`)),Mf(`7.10`)&&jf.setBottomBarColor?.(`#2b2620`),jf.onEvent(`deactivated`,e))}var Pf=null;function Ff(e){let t=jf&&Mf(`6.1`)?jf.BackButton:void 0;t&&(Pf&&t.offClick(Pf),Pf=e,e?(t.onClick(e),t.show()):t.hide())}var If=jf&&Mf(`6.9`)&&jf.CloudStorage?jf.CloudStorage:null,Lf=jf&&Mf(`6.1`)&&jf.HapticFeedback?jf.HapticFeedback:null,Rf=new class{enabled=!0;waterTimer=null;waterFlow=0;liftTimer=null;impact(e,t=12){this.enabled&&(Lf?Lf.impactOccurred(e):navigator.vibrate?.(t))}tap(){this.impact(`light`,8)}leaf(){Lf&&this.enabled?Lf.selectionChanged():this.impact(`soft`,6)}pull(){this.impact(`medium`,18)}cut(){this.impact(`rigid`,14),setTimeout(()=>this.impact(`rigid`,10),70)}success(){this.enabled&&(Lf?Lf.notificationOccurred(`success`):navigator.vibrate?.([10,40,14]))}growth(){this.impact(`soft`,10),setTimeout(()=>this.impact(`light`,8),140),setTimeout(()=>this.impact(`soft`,6),300)}purr(){let e=0,t=window.setInterval(()=>{this.impact(`soft`,5),++e>10&&clearInterval(t)},90)}soil(e){let t=2+Math.round(e*4);for(let n=0;n<t;n++)setTimeout(()=>this.impact(e>.6?`rigid`:`soft`,6),n*55)}startWater(){if(this.waterTimer!==null)return;let e=()=>{this.waterFlow>.05&&this.impact(this.waterFlow>.6?`medium`:`light`,6),this.waterTimer=window.setTimeout(e,260-this.waterFlow*170)};e()}setWater(e){this.waterFlow=e}stopWater(){this.waterTimer!==null&&clearTimeout(this.waterTimer),this.waterTimer=null,this.waterFlow=0}startLift(e){this.stopLift(),this.impact(e>.5?`heavy`:`medium`,20);let t=0;this.liftTimer=window.setInterval(()=>{this.impact(e>.5?`medium`:`soft`,8),++t>6&&this.stopLift()},160-e*60)}stopLift(){this.liftTimer!==null&&clearInterval(this.liftTimer),this.liftTimer=null}},zf=new class{ctx=null;node=null;pending={};_enabled=!0;get enabled(){return this._enabled}set enabled(e){this._enabled=e,this.set({master:e?.8:0})}async start(){if(this.ctx)this.ctx.state===`suspended`&&this.ctx.resume();else try{let e=new AudioContext({latencyHint:`playback`});this.ctx=e,await e.audioWorklet.addModule(`./synth-worklet.js`);let t=new AudioWorkletNode(e,`living-sill-synth`,{numberOfInputs:0,outputChannelCount:[2]});t.connect(e.destination),this.node=t,this.set({...this.pending,master:this._enabled?.8:0})}catch{this.ctx=null}}suspend(){this.ctx?.suspend()}set(e){this.node?this.node.port.postMessage({type:`set`,values:e}):Object.assign(this.pending,e)}setWater(e){this.set({water:e})}setPurr(e){this.set({purr:e})}setAmbience(e){this.set({ambience:.25+.2*e,birds:e>.5?(e-.5)*2:0})}chime(e=1){this.node?.port.postMessage({type:`chime`,freqs:[523.25*e,659.25*e,783.99*e]})}snip(){this.node?.port.postMessage({type:`snip`})}crunch(e){this.node?.port.postMessage({type:`crunch`,amount:.15+e*.35})}},Bf=`living-sill-save`,Vf=`save_meta`,Hf=4e3;function Uf(){try{let e=localStorage.getItem(Bf);return e?JSON.parse(e):null}catch{return null}}function Wf(e){try{localStorage.setItem(Bf,JSON.stringify(e))}catch{}}function Gf(){try{localStorage.removeItem(Bf)}catch{}}async function Kf(e){let t=new Blob([e]).stream().pipeThrough(new CompressionStream(`gzip`)),n=new Uint8Array(await new Response(t).arrayBuffer()),r=``;for(let e=0;e<n.length;e+=32768)r+=String.fromCharCode(...n.subarray(e,e+32768));return btoa(r)}async function qf(e){let t=atob(e),n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);let r=new Blob([n]).stream().pipeThrough(new DecompressionStream(`gzip`));return await new Response(r).text()}function Jf(e){return new Promise(t=>{if(!If)return t({});If.getItems(e,(e,n)=>t(e||!n?{}:n))})}function Yf(e,t){return new Promise(n=>{if(!If)return n(!1);If.setItem(e,t,e=>n(!e))})}var Xf=!1;async function Zf(e){if(If&&!Xf){Xf=!0;try{let t=await Kf(e.world),n=Math.ceil(t.length/Hf),r=e.savedAt%2==0?`a`:`b`;for(let e=0;e<n;e++)if(!await Yf(`save_${r}${e}`,t.slice(e*Hf,(e+1)*Hf)))return;await Yf(Vf,JSON.stringify({formatVersion:e.formatVersion,savedAt:e.savedAt,lastSeenHour:e.lastSeenHour,gen:r,n}))}catch{}finally{Xf=!1}}}async function Qf(){if(!If)return null;try{let e=(await Jf([Vf]))[Vf];if(!e)return null;let t=JSON.parse(e),n=Array.from({length:t.n},(e,n)=>`save_${t.gen}${n}`),r=[];for(let e=0;e<n.length;e+=20){let t=await Jf(n.slice(e,e+20));for(let i of n.slice(e,e+20)){if(t[i]===void 0)return null;r.push(t[i])}}let i=await qf(r.join(``));return{formatVersion:t.formatVersion,savedAt:t.savedAt,lastSeenHour:t.lastSeenHour,world:i}}catch{return null}}async function $f(){If&&await new Promise(e=>If.removeItems([Vf],()=>e()))}async function ep(){let e=Uf(),t=await Qf();return e&&t?t.savedAt>e.savedAt?t:e:e??t}var tp={healthy:`выглядит бодро`,newGrowth:`есть молодой прирост`,drooping:`листья поникли`,crispyTips:`сухие кончики`,yellowLower:`желтеют нижние листья`,yellowMany:`желтеют многие листья`,pale:`листья бледноваты`,burnSpots:`светлые пятна на листьях`,chillSpots:`тёмные пятна на листьях`,stretched:`вытягивается, междоузлия длинные`,leaning:`тянется в одну сторону`,dusty:`листья в пыли`,farinaRubbed:`налёт стёрт пятнами`,lowerLeavesDried:`нижние листья засохли`,flowering:`цветёт`,rootsInJar:`в воде видны корни`,noRootsYet:`корней пока нет`,waterMurky:`вода мутная`,waterLow:`воды мало`,softStem:`срез потемнел и размяк`,noGrowthAfterRooting:`нового роста нет`,rootsCircling:`корни лезут из дренажа`,saucerWater:`в поддоне стоит вода`,dormant:`отдыхает, рост замедлился`,dead:`погибло`,interveinalYoung:`молодые листья желтеют между жилками`,interveinalOld:`старые листья желтеют между жилками`,purpleTint:`листья с пурпурным оттенком`,edgeScorch:`бурая кайма по краю листьев`,deformedNew:`молодые листья скручены`,saltCrust:`белый налёт на грунте`,stunted:`рост почти остановился`,branching:`растут боковые побеги`},np=new Set([`drooping`,`crispyTips`,`yellowLower`,`yellowMany`,`pale`,`burnSpots`,`chillSpots`,`stretched`,`softStem`,`waterMurky`,`rootsCircling`,`dead`,`noGrowthAfterRooting`,`waterLow`,`interveinalYoung`,`interveinalOld`,`purpleTint`,`edgeScorch`,`deformedNew`,`saltCrust`,`stunted`]),rp={observation:e=>tp[e]??e,isWorrying:e=>np.has(e),leafColor:e=>({deepGreen:`насыщенно-зелёный`,green:`зелёный`,paleGreen:`бледно-зелёный`,yellowing:`желтеет`,yellow:`жёлтый`,brown:`засохший, коричневый`})[e]??e,toxicity:e=>({none:`не ядовит`,mild:`слабо ядовит`,toxic:`ядовит`})[e]??e,window(e){return e>=45&&e<135?`восток`:e>=135&&e<225?`юг`:e>=225&&e<315?`запад`:`север`},careKind:e=>({watered:`полив`,wateredSaucer:`полив через поддон`,misted:`опрыскивание`,wiped:`протёрли листья`,rotated:`повернули горшок`,moved:`переставили`,planted:`посадка`,cut:`черенкование`,waterChanged:`смена воды`,renamed:`новое имя`,sown:`посев`,germinated:`всход`,fed:`подкормка`,granules:`гранулы удобрения`,repotted:`пересадка`,rootsInspected:`осмотр корней`,rootsTrimmed:`обрезка корней`,pinched:`прищипка`,pruned:`обрезка`,supported:`опора`,driedRemoved:`убрали сухие листья`})[e]??e,stageName:e=>({seed:`семя`,seedling:`проросток`,juvenile:`молодое`,mature:`взрослое`,flowering:`цветёт`,fruiting:`отцветает, завязывает семена`,dormant:`покой`})[e]??e};function ip(e){return e.replace(/(^|[\s«])(\p{L})/gu,(e,t,n)=>t+n.toUpperCase())}var{GameWorld:Q,Simulator:ap,WorldFactory:op,EnvironmentModel:sp,RoomSpot:cp,Container:lp,SoilState:up}=Cf;Af();var dp=25,fp=`living-sill-prefs`;function pp(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function mp(e,t,n){let r=[e.viewDir[0],e.viewDir[1]+t,e.viewDir[2]],i=Math.hypot(r[0],r[1],r[2])||1;return[e.center[0]+r[0]/i*e.distance*n,e.center[1]+r[1]/i*e.distance*n,e.center[2]+r[2]/i*e.distance*n]}var hp=class{data=Wl.shared;world;worldVersion=0;timeMode=`cozy`;speed=1;paused=!1;hourAccumulator=0;clockMinute=0;view=`sill`;focused=null;inspected=null;inspectBack=!1;tool={kind:`none`};sheet=null;confirm=null;pourTilt=0;pouring=!1;viaSaucer=!1;pouredML=0;can=ou.plain();pourBuffer=0;moreTools=!1;soilResult=null;stickState=`idle`;stickCanPull=!1;toasts=[];banner=null;tour=[];tourCaption=null;tourTimer=0;momentTimer=0;momentReturn=null;lastEventID=0;lastToastKinds=new Map;purrTimer=0;autosaveTimer=0;toastSeq=0;lastSeenHour=0;hapticsOn=!0;soundOn=!0;needsNewGame=!1;listeners=[];scene;constructor(e){this.scene=e,this.world=op.newGame(1);try{let e=JSON.parse(localStorage.getItem(fp)??`{}`);(e.timeMode===`cozy`||e.timeMode===`realTime`)&&(this.timeMode=e.timeMode),typeof e.haptics==`boolean`&&(this.hapticsOn=e.haptics),typeof e.sound==`boolean`&&(this.soundOn=e.sound),(e.water===`tap`||e.water===`filtered`||e.water===`distilled`)&&(this.can.water=e.water)}catch{}Rf.enabled=this.hapticsOn,zf.enabled=this.soundOn}onChange(e){this.listeners.push(e)}changed(){for(let e of this.listeners)e()}worldChanged(){this.worldVersion++,this.changed()}savePrefs(){try{localStorage.setItem(fp,JSON.stringify({timeMode:this.timeMode,haptics:this.hapticsOn,sound:this.soundOn,water:this.can.water}))}catch{}}get difficulty(){return this.world.settings.difficulty}async load(){let e=await ep(),t=null;if(e)try{t=xf(e.world)}catch{t=null}if(e&&t){if(this.world=t,this.lastSeenHour=e.lastSeenHour,this.lastEventID=t.events.at(-1)?.id??0,this.scene.sync(t),this.timeMode===`realTime`){let t=Math.floor((Date.now()-e.savedAt)/36e5);t>0?this.catchUp(Math.min(t,2880)):this.startTour()}else this.startTour()}else this.needsNewGame=!0,this.sheet={kind:`newGame`},this.scene.sync(this.world);this.scene.mode={kind:`overview`,view:this.view},this.scene.snapCamera(),this.worldChanged()}save(){if(this.needsNewGame)return;this.lastSeenHour=this.world.hour;let e={formatVersion:Q.formatVersion,savedAt:Date.now(),lastSeenHour:this.lastSeenHour,world:bf(this.world)};Wf(e),Zf(e)}startNewGame(e,t,n){let r=String(Math.floor(Math.random()*2**52)+1);this.world=op.newGame(r,xu.init({windowAzimuth:e,plantsCannotDie:n,difficulty:t})),this.lastEventID=0,this.lastSeenHour=this.world.hour,this.hourAccumulator=0,this.focused=null,this.tool={kind:`none`},this.needsNewGame=!1,this.sheet=null,this.scene.sync(this.world),this.view=`sill`,this.scene.mode={kind:`overview`,view:`sill`},this.save(),this.toast(`Возьмите черенок эпипремнума и поставьте его в воду — это лучший первый шаг.`,`leaf`,`welcome`),this.worldChanged()}catchUp(e){let t=this.world.hour;this.paused=!0;let n=e,r=()=>{let i=Math.min(n,120);ap.run(this.world,i),n-=i,n>0?setTimeout(r,0):(this.paused=!1,this.scene.sync(this.world),this.lastEventID=this.world.events.at(-1)?.id??0,this.sheet={kind:`away`,hours:e,lines:this.summaryLines(t)},this.startTour(),this.worldChanged())};setTimeout(r,0)}get fractionalHour(){return this.world.hour+this.hourAccumulator}tick(e){let t=Math.min(e,.1);if(!this.paused&&this.tour.length===0&&!this.needsNewGame){let e=this.timeMode===`cozy`?dp/this.speed:3600;this.hourAccumulator+=t/e;let n=0;for(;this.hourAccumulator>=1&&n<48;)--this.hourAccumulator,ap.step(this.world,this.data),n++;n>0&&(this.scene.sync(this.world),this.processEvents(),this.worldChanged())}this.updatePour(t),this.updateTour(t),this.updateMoment(t),this.scene.frame(t,this.world,this.fractionalHour),this.clockMinute=Math.floor(this.fractionalHour*60);let n=this.fractionalHour%24;zf.setAmbience(+(n>6&&n<21)),this.purrTimer>0&&(this.purrTimer-=t,this.purrTimer<=0&&zf.setPurr(0)),this.autosaveTimer+=t,this.autosaveTimer>60&&(this.autosaveTimer=0,this.save())}processEvents(){let e=this.world.events.filter(e=>e.id>this.lastEventID),t=e.at(-1);if(t){this.lastEventID=t.id;for(let t of e)this.handle(t)}}plantName(e){let t=e==null?void 0:Q.plant(this.world,e);return t?t.name?`«${t.name}»`:this.data.species.get(t.speciesID)?.nameRu.toLowerCase()??`растение`:`растение`}handle(e){let t=this.difficulty===`beginner`,n=this.plantName(e.plantID);switch(e.kind){case`newLeaf`:this.growthMoment(e,`Новый лист: ${n}`,`leaf.fill`);break;case`firstRoot`:this.growthMoment(e,`Первый корешок у черенка ${n}`,`drop.fill`);break;case`germinated`:this.growthMoment(e,`Взошло! ${ip(n)}`,`sparkles`);break;case`catSniffedToxic`:this.toast(`Кот понюхал ${n}, фыркнул и ушёл. Это растение ядовито для кошек — лучше переставить его на высокую полку.`,`pawprint.fill`,`cat${e.plantID??0}`);break;case`died`:this.toast(`${ip(n)} погибло. Если остался живой кусочек — возьмите черенок. Остальное можно отправить в компост.`,`heart.slash`,`died`);break;case`waterRunsThrough`:this.toast(`Вода прошла насквозь: пересохший торф плохо впитывает. Полейте ещё раз понемногу или через поддон.`,`drop.triangle`,`through`);break;case`overflow`:this.toast(this.viaSaucer?`Поддон полон — вода переливается через край. Подождите, пока грунт впитает.`:`Вода переливается через край.`,`drop.triangle`,`overflow`);break;case`wilting`:t&&this.toast(`Листья ${n} поникли. Проверьте грунт: он сухой или мокрый?`,`exclamationmark.circle`,`wilt${e.plantID??0}`);break;case`seedFailedDry`:t&&this.toast(`Набухшие семена пересохли и погибли. Держите верх грунта влажным до всходов.`,`exclamationmark.circle`,`seeddry`);break;case`cuttingRotting`:t&&this.toast(`Вода в банке помутнела, срез начал загнивать. Смените воду.`,`exclamationmark.circle`,`rot`);break;case`sunburn`:t&&this.toast(`На листьях ${n} появились светлые пятна — похоже на ожог солнцем.`,`sun.max`,`burn${e.plantID??0}`);break;case`chillDamage`:t&&this.toast(`Похоже, ${n} замёрз: на листьях тёмные пятна.`,`thermometer.snowflake`,`chill`);break;case`flowering`:this.toast(`${ip(n)} зацвёл.`,`camera.macro`,`flower${e.plantID??0}`)}}growthMoment(e,t,n){if(!this.tour.length){if(this.banner={text:t,icon:n},zf.chime(e.kind===`newLeaf`?1:1.2),Rf.growth(),e.plantID!=null){let t=Q.plant(this.world,e.plantID)?.nodes.at(-1)?.leaves.at(-1)?.id??null;if(this.scene.celebrate(e.plantID,e.kind===`newLeaf`?t:null),this.focused===null&&this.tool.kind===`none`&&e.containerID!=null){let t=this.scene.focusPoint(e.containerID);t&&(this.momentReturn=this.scene.mode,this.scene.mode={kind:`tour`,target:[...t.center],eye:mp(t,.45,.75)},this.momentTimer=3.2)}}setTimeout(()=>{this.banner?.text===t&&(this.banner=null,this.changed())},3500)}}updateMoment(e){this.momentTimer<=0||(this.momentTimer-=e,this.momentTimer<=0&&this.momentReturn&&(this.focused===null&&(this.scene.mode=this.momentReturn),this.momentReturn=null))}toast(e,t,n){let r=this.lastToastKinds.get(n);if(r!==void 0&&Date.now()-r<2e4)return;this.lastToastKinds.set(n,Date.now());let i={id:++this.toastSeq,text:e,icon:t,kind:n};this.toasts.push(i),this.toasts.length>3&&this.toasts.shift(),this.changed(),setTimeout(()=>{this.toasts=this.toasts.filter(e=>e.id!==i.id),this.changed()},6e3)}summaryLines(e){let t=[],n=new Set;for(let r of Q.eventsSince(this.world,e)){let e=this.plantName(r.plantID),i=null;switch(r.kind){case`newLeaf`:i=`Новый лист у ${e}`;break;case`firstRoot`:i=`Черенок ${e} пустил корни`;break;case`germinated`:i=`Взошли семена: ${e}`;break;case`wilting`:i=`${ip(e)} поник`;break;case`leafDropped`:i=`${ip(e)} сбросил лист`;break;case`flowering`:i=`${ip(e)} зацвёл`;break;case`died`:i=`${ip(e)} погиб`}i&&!n.has(i)&&(n.add(i),t.push(i))}return t.slice(0,8)}startTour(){let e=[],t=new Set;for(let n of[...Q.eventsSince(this.world,this.lastSeenHour)].reverse()){let r=n.containerID;if(r==null||!Q.container(this.world,r)||t.has(r))continue;let i=this.plantName(n.plantID),a=null;switch(n.kind){case`newLeaf`:a=`Новый лист у ${i}`;break;case`firstRoot`:case`newRoot`:a=`Корни в банке подросли`;break;case`germinated`:a=`Взошли семена`;break;case`wilting`:a=`${ip(i)} поник`;break;case`leafDropped`:a=`${ip(i)} сбросил лист`;break;case`flowering`:a=`${ip(i)} цветёт`;break;case`died`:a=`${ip(i)} погиб`;break;case`cuttingRotting`:a=`Вода в банке помутнела`}if(a&&(t.add(r),e.push({containerID:r,caption:a})),e.length>=5)break}e.length&&(this.tour=e,this.tourTimer=0,this.showTourStop())}showTourStop(){let e=this.tour[0],t=e?this.scene.focusPoint(e.containerID):null;!e||!t?this.endTour():(this.tourCaption=e.caption,this.scene.mode={kind:`tour`,target:[...t.center],eye:mp(t,.5,.9)},this.tourTimer=2.8,this.changed())}updateTour(e){this.tour.length&&(this.tourTimer-=e,this.tourTimer<=0&&(this.tour.shift(),this.tour.length?this.showTourStop():this.endTour()))}endTour(){this.tour=[],this.tourCaption=null,this.lastSeenHour=this.world.hour,this.scene.mode=this.focused===null?{kind:`overview`,view:this.view}:{kind:`focus`,containerID:this.focused},this.changed()}cycleSpeed(){this.paused?(this.paused=!1,this.speed=1):this.speed===1?this.speed=4:this.speed===4?this.speed=16:this.paused=!0,this.changed()}setView(e){this.view=e,this.scene.userYaw=0,this.scene.userZoom=1,this.focused===null&&(this.scene.mode={kind:`overview`,view:e}),this.changed()}handleTap(e){if(this.tour.length)this.endTour();else switch(e.kind){case`container`:this.focused!==e.id&&this.focus(e.id);break;case`leaf`:{let t=Q.plant(this.world,e.plantID);if(!t)return;this.focused===t.containerID?this.tool.kind===`none`&&(this.inspected={plant:e.plantID,leaf:e.leafID},this.inspectBack=!1,this.scene.mode={kind:`leaf`,plantID:e.plantID,leafID:e.leafID,back:!1},this.scene.userZoom=1,Rf.leaf(),this.scene.nudge(e.plantID),this.changed()):this.focus(t.containerID);break}case`cat`:Rf.purr(),zf.setPurr(.7),this.purrTimer=2.5}}focus(e){this.focused=e,this.inspected=null,this.tool={kind:`none`},this.scene.can.visible=!1,this.liftDome(null),this.soilResult=null,this.scene.userYaw=0,this.scene.userPitch=0,this.scene.userZoom=1,this.scene.mode={kind:`focus`,containerID:e};let t=Q.container(this.world,e);t&&(this.view=cp.zone(t.spot)),Rf.tap();for(let t of Q.plantsIn(this.world,e))this.scene.nudge(t.id);this.changed()}unfocus(){this.stopPour(),this.stick(`idle`),this.focused=null,this.inspected=null,this.tool={kind:`none`},this.scene.can.visible=!1,this.liftDome(null),this.soilResult=null,this.scene.userYaw=0,this.scene.userZoom=1,this.scene.mode={kind:`overview`,view:this.view},this.changed()}closeInspection(){this.inspected=null,this.focused!==null&&(this.scene.mode={kind:`focus`,containerID:this.focused}),this.changed()}flipLeaf(){let e=this.inspected;e&&(this.inspectBack=!this.inspectBack,this.scene.mode={kind:`leaf`,plantID:e.plant,leafID:e.leaf,back:this.inspectBack},Rf.leaf(),this.changed())}select(e){this.stopPour(),this.stick(`idle`),this.soilResult=null,this.tool=JSON.stringify(this.tool)===JSON.stringify(e)?{kind:`none`}:e,this.tool.kind===`water`&&this.focused!==null&&this.placeCan()?(this.scene.can.visible=!0,this.scene.can.set(0,0),this.pouredML=0):(this.scene.can.visible=!1,this.liftDome(null)),this.changed()}placeCan(){let e=this.focused===null?null:this.scene.focusPoint(this.focused),t=this.focused===null?null:this.scene.containerInfo(this.focused);if(!e||this.focused===null)return!1;let n=Math.atan2(e.viewDir[0],e.viewDir[2])+this.scene.userYaw,r=t?.root??e.center,i=r[1]+(t?.soilY??.1),a=r[1]+(t?.height??.1),o=[r[0],Math.max(i+.02,a+.07),r[2]],s=t?t.radius*.5:0,c=[r[0]-Math.cos(n)*s,i,r[2]+Math.sin(n)*s];if(this.viaSaucer&&t&&!t.isJar){let e=t.radius*1.08;c=[r[0]-Math.cos(n)*e,r[1]+.008,r[2]+Math.sin(n)*e]}else t?.isJar&&(c=[r[0],r[1]+.1,r[2]]);this.scene.can.place(o,n,c);let l=Q.container(this.world,this.focused);return this.liftDome(l?.dome&&!this.viaSaucer?this.focused:null),!0}liftDome(e){this.scene.liftedDome!==e&&(this.scene.liftedDome=e,this.scene.sync(this.world))}setViaSaucer(e){this.viaSaucer=e,this.tool.kind===`water`&&this.placeCan(),this.changed()}openSheet(e){this.sheet=e,this.changed()}closeSheet(){this.sheet?.kind!==`newGame`&&(this.sheet=null,this.changed())}closeConfirm(){this.confirm=null,this.changed()}beginPour(){this.focused===null||this.pouring||(this.pouring=!0,Rf.startWater())}stopPour(){if(!(!this.pouring&&this.pourTilt<=0)&&(this.pouring=!1,this.pourTilt=0,this.flushPour(),this.scene.can.set(0,0),Rf.stopWater(),zf.setWater(0),this.focused!==null&&this.pouredML>1)){Q.logWatering(this.world,this.focused,this.pouredML,this.viaSaucer);let e=this.can.fertilizerID?this.data.fertilizers.get(this.can.fertilizerID):void 0;if(e&&this.can.unitsPerL>0){for(let e of Q.plantsIn(this.world,this.focused))Y.log(e,`fed`,this.world.hour,this.can.unitsPerL);this.can={...this.can,fertilizerID:null,unitsPerL:0},this.toast(`Подкормили: «${e.nameRu}». В лейке снова чистая вода.`,`leaf`,`fed`),this.worldChanged()}}}get flow(){return this.pouring?pp(.12,.8,this.pourTilt):0}updatePour(e){if(!this.pouring||this.focused===null)return;let t=this.flow;this.scene.can.set(this.pourTilt,t),Rf.setWater(t),zf.setWater(t);let n=t*40*e;this.pourBuffer+=n,this.pouredML+=n,this.pourBuffer>=8&&this.flushPour()}flushPour(){this.focused===null||this.pourBuffer<=.5?this.pourBuffer=0:(Q.water(this.world,this.focused,this.pourBuffer,this.viaSaucer,!1,this.data,this.can),this.pourBuffer=0,this.scene.sync(this.world),this.processEvents(),this.worldChanged())}setCan(e){this.can=e,this.savePrefs(),this.changed()}fertilizers(){return this.data.fertilizerOrder.map(e=>this.data.fertilizers.get(e))}fertilizer(e){return this.data.fertilizers.get(e)}feedLiquid(e,t){this.can={...this.can,fertilizerID:e,unitsPerL:t},this.sheet=null,this.tool.kind===`water`?this.changed():this.select({kind:`water`})}feedGranules(e,t,n){Q.addGranules(this.world,e,t,n),this.sheet=null,this.scene.sync(this.world),Rf.soil(.6),zf.crunch(.4),this.toast(`Гранулы рассыпаны по грунту. Они будут понемногу отдавать питание при каждом поливе около трёх месяцев.`,`aqi.low`,`granules`),this.worldChanged()}inspectRoots(e){try{let t=Q.inspectRoots(this.world,e);Rf.pull(),this.sheet={kind:`roots`,id:e,report:t,trimmed:!1}}catch(e){this.toast(e?.reason??`Корни так не осмотреть.`,`exclamationmark.circle`,`roots`)}this.worldChanged()}trimRoots(e){Q.trimRoots(this.world,e),Rf.cut(),zf.snip();let t=Q.rootReport(this.world,e);t&&this.sheet?.kind===`roots`&&(this.sheet={...this.sheet,report:t,trimmed:!0}),this.worldChanged()}repot(e,t,n,r){try{Q.repot(this.world,e,t,n,r),this.sheet=null,this.scene.sync(this.world),Rf.success(),this.toast(`Пересажено в свежий грунт. Несколько дней растение будет привыкать — поливайте умеренно.`,`arrow.down.to.line`,`repot`)}catch{this.toast(`Пересадить не получилось.`,`exclamationmark.circle`,`repot`)}this.worldChanged()}divide(e,t,n,r){try{let i=Q.divide(this.world,e,t,n,r);this.sheet=null,this.scene.sync(this.world),Rf.success(),this.focus(i),this.toast(`Растение отсажено в свой горшок.`,`arrow.down.to.line`,`divide`)}catch(e){let t=e;this.toast(t?.kind===`noFreeSpot`?`Нет свободного места для нового горшка.`:t?.reason??`Не получилось.`,`exclamationmark.circle`,`divide`)}this.worldChanged()}setSupport(e,t){Q.setSupport(this.world,e,t),this.sheet=null,this.scene.sync(this.world),Rf.tap(),t===`mossPole`?this.toast(`Опора со мхом. Подвязанные побеги пойдут вверх, а новые листья станут крупнее. Мох можно опрыскивать.`,`leaf`,`support`):t===`stick`&&this.toast(`Стебель подвязан к палочке: не будет полегать.`,`leaf`,`support`),this.worldChanged()}pinch(){if(this.focused===null)return;let e=`nothing`;for(let t of Q.plantsIn(this.world,this.focused)){let n=Q.pinch(this.world,t.id);n!==`nothing`&&(e=n)}this.scene.sync(this.world),e===`nothing`?this.toast(`Прищипывать здесь нечего.`,`exclamationmark.circle`,`pinch`):(Rf.cut(),zf.snip(),this.toast(e===`flowerRemoved`?`Цветонос удалён. Базилик снова будет наращивать листья, а через неделю проснутся боковые почки.`:e===`mainPinched`?`Верхушка прищипнута. Через 5–9 дней проснутся почки в пазухах верхних листьев — куст станет гуще.`:`Прищипнут боковой побег.`,`scissors`,`pinch`)),this.worldChanged()}canPinch(e){return e.some(e=>{let t=this.data.species.get(e.speciesID);return!t||e.dead||e.cutting||t.morphology.growthForm===`rosette`||e.nodes.length<3?!1:!e.apexRemoved||(e.shoots??[]).some(e=>!e.apexRemoved&&e.nodes.length>0)||e.flowerProgress>0})}hasDriedLeaves(e){return e.some(e=>Y.allNodes(e).some(e=>e.leaves.some(e=>e.dried)))}removeDried(){if(this.focused===null)return;let e=0;for(let t of Q.plantsIn(this.world,this.focused))e+=Q.removeDriedLeaves(this.world,t.id);this.scene.sync(this.world),Rf.leaf(),this.toast(e>0?`Сухие листья убраны: под ними не заведутся вредители и гниль.`:`Сухих листьев нет.`,`leaf`,`dried`),this.worldChanged()}soilTest(){if(this.focused===null)return;let e=Q.soilTest(this.world,this.focused);if(!e)return;Rf.tap();let t=`Развели щепоть грунта водой. Полоска: pH около ${e.phStrip.toFixed(1).replace(`.`,`,`)} (${e.phStrip<5.5?`кислый`:e.phStrip<=6.5?`слабокислый`:e.phStrip<=7.2?`нейтральный`:`щелочной`}). Солемер: ${{low:`солей мало: питания почти не осталось`,ok:`солей в меру`,high:`солей многовато`,veryHigh:`солей очень много: корни страдают`}[e.salts]}.`;this.difficulty===`botanist`&&(t+=` EC ${e.ec.toFixed(1).replace(`.`,`,`)} мСм/см.`),this.soilResult=t,this.changed()}diagnose(e){return Q.findings(this.world,e)}fingerCheck(){if(this.focused===null)return;let e=Q.soilReading(this.world,this.focused);if(!e)return;let t={boneDry:1,dry:.8,slightlyMoist:.5,moist:.3,wet:.05,soggy:.05}[e.finger]??.5;Rf.soil(t),zf.crunch(t);let n={boneDry:`На глубину фаланги грунт сухой и рассыпчатый.`,dry:`Верхние 2–3 см сухие.`,slightlyMoist:`Чуть влажный, прохладный.`,moist:`Влажный, палец слегка пачкается.`,wet:`Мокрый, грунт липнет к пальцу.`,soggy:`Хлюпает. Вода стоит, пахнет сыростью.`}[e.finger]??``;if(this.difficulty===`botanist`&&(n+=` Влажность верхнего слоя ${Math.round(e.volumetricPercent[0])}% объёма.`),this.difficulty===`beginner`){let t=Q.plantsIn(this.world,this.focused)[0],r=t?this.data.species.get(t.speciesID):void 0;r&&(n+=` `+(e.stick[0]<r.water.waterWhenTopBelow?`Для этого растения пора поливать.`:`Поливать пока рано.`))}this.soilResult=n,this.changed()}stickTimer=null;stick(e){this.stickState=e;let t=this.focused,n=t===null?null:this.scene.containerInfo(t),r=t===null?null:Q.soilReading(this.world,t);if(e!==`inserted`&&this.stickTimer!==null&&(clearTimeout(this.stickTimer),this.stickTimer=null),!n||!r){this.scene.stick.hide(),this.changed();return}let i=[n.root[0],n.root[1]+n.soilY,n.root[2]],a=n.height*.75,o=r.stick.length,s=0;if(r.stick.forEach((e,t)=>{e>.35&&(s=Math.max(s,(o-t)/o))}),e===`idle`)this.scene.stick.hide();else if(e===`inserted`)this.scene.stick.show(i,a,0,!1),Rf.soil(1-Math.min(1,r.stick[0])),this.soilResult=`Палочка в грунте. Подождите пару секунд и выньте.`,this.stickCanPull=!1,this.stickTimer=window.setTimeout(()=>{this.stickCanPull=!0,this.changed()},2e3);else{this.scene.stick.show(i,a,s,!0),Rf.pull();let e;e=s===0?`Палочка сухая по всей длине: грунт просох до дна.`:s<.4?`Тёмная только нижняя часть: влажно у дна, выше сухо.`:s<.75?`Потемнела нижняя половина: в глубине ещё влажно.`:`Палочка тёмная почти до верха: грунт влажный по всей глубине.`,this.difficulty===`botanist`&&(e+=` `+r.volumetricPercent.map(e=>`${Math.round(e)}%`).join(` / `)),this.soilResult=e}this.changed()}weighStart(){if(this.focused===null)return;let e=Q.soilReading(this.world,this.focused);if(!e)return;let t=e.weightG/Math.max(1,e.wateredWeightG);Rf.startLift(Math.max(0,(t-.6)/.4));let n=t<.78?`Горшок лёгкий — грунт сильно просох.`:t<.88?`Легче, чем после полива: грунт подсыхает.`:t<.96?`Довольно тяжёлый: воды ещё достаточно.`:`Тяжёлый, как сразу после полива.`;this.soilResult=n+(this.difficulty===`botanist`?` ${Math.round(e.weightG)} г из ${Math.round(e.wateredWeightG)} г после полива.`:``),this.changed()}weighEnd(){Rf.stopLift()}rotatePot(){this.focused!==null&&(Q.rotatePot(this.world,this.focused,90),this.scene.sync(this.world),Rf.tap(),this.toast(`Горшок повёрнут на четверть оборота. Новые побеги выправятся к свету за несколько дней.`,`arrow.clockwise`,`rotate`),this.worldChanged())}wipe(){if(this.focused===null)return;let e=`nothingToClean`;for(let t of Q.plantsIn(this.world,this.focused))e=Q.wipeLeaves(this.world,t.id);this.scene.sync(this.world),Rf.leaf(),e===`cleaned`?this.toast(`Листья протёрты, пыль больше не мешает свету.`,`sparkles`,`wipe`):e===`farinaDamaged`?this.toast(`Ой: восковой налёт эхеверии стирается от прикосновений и не восстанавливается. Её листья лучше не трогать.`,`hand.raised`,`farina`):this.toast(`Листья и так чистые.`,`sparkles`,`wipe`),this.worldChanged()}mist(){if(this.focused!==null){for(let e of Q.plantsIn(this.world,this.focused))Q.mist(this.world,e.id);Rf.soil(0),zf.setWater(.25),setTimeout(()=>zf.setWater(this.pouring?this.flow:0),500),this.toast(`Опрыскали. Влажность у листьев поднимется ненадолго — на пару часов.`,`humidity`,`mist`),this.worldChanged()}}move(e,t){Q.move(this.world,e,t),this.scene.sync(this.world),this.view=cp.zone(t),this.sheet=null,Rf.pull(),this.scene.mode=this.focused===null?{kind:`overview`,view:this.view}:{kind:`focus`,containerID:e},this.worldChanged()}emptySaucer(){this.focused!==null&&(Q.emptySaucer(this.world,this.focused),this.scene.sync(this.world),Rf.tap(),this.worldChanged())}changeWater(){this.focused!==null&&(Q.changeJarWater(this.world,this.focused),this.scene.sync(this.world),Rf.soil(0),zf.setWater(.6),setTimeout(()=>zf.setWater(0),900),this.toast(`Вода свежая.`,`drop`,`fresh`),this.worldChanged())}toggleDome(){this.focused!==null&&(Q.toggleDome(this.world,this.focused),this.scene.sync(this.world),Rf.tap(),this.worldChanged())}rename(e,t){Q.rename(this.world,e,t),this.worldChanged()}setPotColor(e,t){Q.setPotColor(this.world,e,t),this.scene.sync(this.world),this.worldChanged()}thin(e){try{Q.thin(this.world,e)}catch{}this.scene.sync(this.world),Rf.pull(),this.worldChanged()}askCompost(e){this.confirm={title:`Отправить в компост?`,message:`Растение уберут из горшка. Это не отменить.`,ok:`В компост`,cancel:`Оставить`,action:()=>this.compost(e)},this.changed()}askReset(){this.confirm={title:`Начать новую игру?`,message:`Текущий подоконник будет заменён.`,ok:`Начать заново`,cancel:`Отмена`,action:()=>{this.sheet={kind:`newGame`},this.changed()}},this.changed()}compost(e){let t=Q.plant(this.world,e)?.containerID;Q.compost(this.world,e),this.scene.sync(this.world),t!==void 0&&!Q.container(this.world,t)&&this.unfocus(),this.toast(`Остатки отправлены в компост.`,`arrow.3.trianglepath`,`compost`),this.worldChanged()}clearPot(e){Q.clearContainer(this.world,e),this.scene.sync(this.world),this.unfocus(),this.worldChanged()}cut(e,t){try{let n=Q.takeCutting(this.world,e,t);Rf.cut(),zf.snip(),this.tool={kind:`none`},this.scene.sync(this.world);let r=Q.plant(this.world,n)?.containerID;r!==void 0&&this.focus(r),t.kind===`stem`?this.toast(`Черенок в банке с водой. Меняйте воду раз в несколько дней — корни будут видны сквозь стекло.`,`scissors`,`cut`):this.toast(`Срезан лист без узла. Он может дать корни, но новый побег растёт только из узла.`,`scissors`,`cutleaf`)}catch(e){let t=e;t?.kind===`noFreeSpot`?this.toast(`Нет свободного места для банки. Освободите место в комнате.`,`exclamationmark.circle`,`nospot`):t?.kind===`notAllowed`?this.toast(t.reason??`Здесь срезать не получится.`,`exclamationmark.circle`,`cutfail`):this.toast(`Здесь срезать не получится.`,`exclamationmark.circle`,`cutfail`)}this.worldChanged()}plantCutting(e,t,n,r){try{let i=Q.plantCutting(this.world,e,t,n,r);this.sheet=null,this.scene.sync(this.world),Rf.success(),this.focus(i),this.toast(`Черенок посажен. Первую неделю водным корням непривычно в грунте — не переливайте.`,`leaf`,`planted`)}catch{this.toast(`Нет свободного места для горшка.`,`exclamationmark.circle`,`nospot`)}this.worldChanged()}sow(e,t,n,r,i,a,o,s){try{let c=Q.sow(this.world,e,t,n,r,i,a,o,s);this.sheet=null,this.scene.sync(this.world),Rf.success(),this.focus(c),this.toast(`Семена посеяны. Полейте: сухие семена не набухнут.`,`aqi.low`,`sown`)}catch(e){let t=e;t?.kind===`notAllowed`?this.toast(t.reason??`Посеять не получилось.`,`exclamationmark.circle`,`sowfail`):this.toast(`Это место занято.`,`exclamationmark.circle`,`sowfail`)}this.worldChanged()}setTimeMode(e){this.timeMode=e,this.savePrefs(),this.changed()}setDifficulty(e){this.world.settings.difficulty=e,this.worldChanged()}setCannotDie(e){this.world.settings.plantsCannotDie=e,this.worldChanged()}setHaptics(e){this.hapticsOn=e,Rf.enabled=e,this.savePrefs()}setSound(e){this.soundOn=e,zf.enabled=e,this.savePrefs()}async eraseSaves(){Gf(),await $f()}get dateText(){let e=Q.dayOfYear(this.world),t=new Date(Date.UTC(2025,0,1+e)),n=new Intl.DateTimeFormat(`ru-RU`,{day:`numeric`,month:`long`,timeZone:`UTC`}).format(t),r=Math.floor(this.clockMinute/60)%24,i=this.clockMinute%60;return`${n}, ${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`}get weatherIcon(){let e=sp.clearness(this.world,Q.dayIndex(this.world)),t=Q.hourOfDay(this.world),n=t<6||t>=21;return e>.8?n?`moon.stars`:`sun.max`:e>.55?n?`cloud.moon`:`cloud.sun`:`cloud`}lightLabel(e){let t=Q.expectedDLI(this.world,e),n=t<2?`мало света`:t<6?`средне`:t<12?`светло`:`очень светло`;return this.difficulty===`botanist`?`${n}, ${t.toFixed(1).replace(`.`,`,`)} моль/м²·сут`:n}container(e){return Q.container(this.world,e)}plant(e){return Q.plant(this.world,e)}plantsIn(e){return Q.plantsIn(this.world,e)}species(e){return this.data.species.get(e)}pot(e){return this.data.pots.get(e)}potOrder(){return[...this.data.potOrder]}isJar(e){return lp.isJar(e)}potIDOf(e){return lp.potID(e)}preset(e){return Wl.preset(this.data,e)}mixPresets(){return this.data.mixPresets}componentOrder(){return[...this.data.componentOrder]}soilComponent(e){return this.data.soilComponents.get(e)}soilProperties(e){let t=up.init(e,1,this.data);return{fieldCapacity:t.fieldCapacity,porosity:t.porosity,ph:t.ph}}seedPackets(){return this.world.seedPackets.filter(e=>e.count>0)}hasSeeds(){return this.seedPackets().length>0}freeSpots(){return Q.freeSpots(this.world)}allSpots(){return[...cp.allCases]}containerAt(e){return Q.containerAt(this.world,e)}spotZone(e){return cp.zone(e)}spotCatReachable(e){return cp.catReachable(e)}spotTitle(e){let t=cp.allCases.filter(t=>cp.zone(t)===cp.zone(e)),n=cp.nameRu(e);return`${n.charAt(0).toUpperCase()}${n.slice(1)}${t.length>1?` `+(t.indexOf(e)+1):``}`}containersInZone(e){return this.world.containers.filter(t=>cp.zone(t.spot)===e).length}observationsFor(e){let t=new Set;for(let n of e)for(let e of Q.observations(this.world,n.id))t.add(e);return[...t].sort()}leafObservation(e,t){return Q.leafObservation(this.world,e,t)??null}vitals(e){return Q.vitals(this.world,e)??null}totalWaterRootCm(e){return Y.totalWaterRootCm(e)}leafCount(e){return Y.leafCount(e)}containerTitle(e,t){let n=t.find(e=>e.name);return n?n.name:lp.isJar(e)?`Банка с черенком`:t.length?this.data.species.get(t[0].speciesID)?.nameRu??`Растение`:`Горшок с посевом`}stageText(e){return e.dead?`погибло`:e.cutting?e.cutting.inWater?`черенок в воде`:`лист без узла`:e.isDormant?`покой`:rp.stageName(e.stage)}beginnerTip(e){let t=e[0];return t?t.cutting?.inWater?Y.totalWaterRootCm(t)>8?`Корни окрепли — черенок можно сажать в горшок.`:`Меняйте воду раз в 3–5 дней, держите банку на светлом месте без прямого солнца.`:`Касание листа — осмотр. Свайп вращает растение, щипок приближает.`:`Держите грунт влажным до всходов. Коснитесь «Грунт», чтобы проверить.`}canCutAny(e){return e.some(e=>{if(e.dead||e.cutting)return!1;let t=this.data.species.get(e.speciesID);if(!t)return!1;let n=t.propagation.methods;return(n.includes(`waterCutting`)||n.includes(`soilCutting`))&&e.nodes.length>=3})}};function $(e,t,...n){let[r,...i]=e.split(`.`),a=document.createElement(r||`div`);if(i.length&&(a.className=i.join(` `)),t)for(let[e,n]of Object.entries(t))n!=null&&n!==!1&&(e===`style`?typeof n==`string`?a.setAttribute(`style`,n):Object.assign(a.style,n):e===`class`?a.className=[a.className,String(n)].filter(Boolean).join(` `):e.startsWith(`on`)&&typeof n==`function`?a.addEventListener(e.slice(2).toLowerCase(),n):e===`html`?a.innerHTML=String(n):n===!0?a.setAttribute(e,``):a.setAttribute(e,String(n)));return gp(a,n),a}function gp(e,t){for(let n of t)n!=null&&n!==!1&&(Array.isArray(n)?gp(e,n):n instanceof Node?e.appendChild(n):e.appendChild(document.createTextNode(String(n))))}function _p(e,t,n){if(e.dataset.key===t)return;e.dataset.key=t,e.replaceChildren();let r=n();r&&(Array.isArray(r)?e.append(...r):e.append(r))}var vp={flask:`<path d="M9 3h6"/><path d="M10 3v6L5 18a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 14h9"/>`,"chart.line":`<path d="M4 20V4"/><path d="M4 20h16"/><path d="M7 15l4-5 3 3 5-6"/>`,bottle:`<path d="M10 3h4v3l2 3v11a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V9l2-3z"/><path d="M8 13h8"/>`,roots:`<path d="M12 3v7"/><path d="M12 10c-1 3-4 4-6 8"/><path d="M12 10c1 3 4 4 6 8"/><path d="M12 10v10"/><path d="M9 14l-3 1M15 14l3 1"/>`,stake:`<path d="M12 2v20"/><path d="M12 8c-3 0-4 2-6 2M12 14c3 0 4 2 6 2"/>`,pinch:`<path d="M7 4l5 8 5-8"/><path d="M12 12v9"/><path d="M8 17c2-1 6-1 8 0"/>`,"chevron.right":`<path d="M9 5l7 7-7 7"/>`,ellipsis:`<circle cx="6" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18" cy="12" r="1.3" fill="currentColor"/>`,"leaf.dry":`<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M8 16l3-1M10 13l3-1M12 10l3-1"/>`,leaf:`<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19l8-8"/>`,"leaf.fill":`<path fill="currentColor" d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path stroke="#fff" d="M6 18l7-7"/>`,drop:`<path d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z"/>`,"drop.fill":`<path fill="currentColor" d="M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z"/>`,"drop.triangle":`<path d="M10 4c3 4 5 6.8 5 9.5a5 5 0 0 1-10 0C5 10.8 7 8 10 4z"/><path d="M18 12l3.5 7h-7z"/>`,sparkles:`<path d="M10 3l1.6 4.4L16 9l-4.4 1.6L10 15l-1.6-4.4L4 9l4.4-1.6z"/><path d="M18 14l.8 2.2L21 17l-2.2.8L18 20l-.8-2.2L15 17l2.2-.8z"/>`,"pawprint.fill":`<g fill="currentColor" stroke="none"><ellipse cx="7" cy="9" rx="1.8" ry="2.4"/><ellipse cx="11" cy="6.5" rx="1.8" ry="2.4"/><ellipse cx="15.5" cy="7" rx="1.8" ry="2.4"/><ellipse cx="18.5" cy="11" rx="1.7" ry="2.2"/><path d="M8 17c0-3 2.5-5 5-5s5 2 5 4.5c0 2.5-2 3-3.5 2.5-1-.3-2-.3-3 0C9.8 19.6 8 19.5 8 17z"/></g>`,"heart.slash":`<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/><path d="M4 4l16 16"/>`,"exclamationmark.circle":`<circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><path d="M12 16.5v.5"/>`,"sun.max":`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,"thermometer.snowflake":`<path d="M9 14V5a2 2 0 0 1 4 0v9a3.5 3.5 0 1 1-4 0z"/><path d="M18 4v6M15.5 5.5l5 3M20.5 5.5l-5 3"/>`,"camera.macro":`<path d="M12 21v-6"/><path d="M12 15c-3 0-5-2-5-5 2 0 4 1 5 3 1-2 3-3 5-3 0 3-2 5-5 5z"/><path d="M12 13c-1.5-1-2-3-2-5 1 0 1.5.5 2 1 .5-.5 1-1 2-1 0 2-.5 4-2 5z"/>`,"arrow.clockwise":`<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M19 4v4h-4"/>`,"arrow.counterclockwise":`<path d="M5 12a7 7 0 1 0 2.1-5"/><path d="M5 4v4h4"/>`,"hand.raised":`<path d="M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v8c0 4-2.5 7-6 7-3 0-4.5-1.5-6-4l-1.5-3a1.5 1.5 0 0 1 2.6-1.5L8 14"/>`,humidity:`<path d="M8 4c2 2.6 3.5 4.5 3.5 6.3a3.5 3.5 0 0 1-7 0C4.5 8.5 6 6.6 8 4z"/><path d="M16 11c2 2.6 3.5 4.5 3.5 6.3a3.5 3.5 0 0 1-7 0c0-1.8 1.5-3.7 3.5-6.3z"/>`,"arrow.3.trianglepath":`<path d="M12 4l3 5M12 4L9 9M12 4v0"/><path d="M5 18l-2-4.5M5 18h5"/><path d="M19 18h-5M19 18l2-4.5"/><path d="M9.5 6.5L4 15.5M14.5 6.5l5.5 9M8 19h8"/>`,scissors:`<circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5L20 18M8 15.5L20 6"/>`,"aqi.low":`<circle cx="6" cy="8" r="1.2"/><circle cx="12" cy="6" r="1.2"/><circle cx="18" cy="9" r="1.2"/><circle cx="8" cy="14" r="1.2"/><circle cx="15" cy="14" r="1.2"/><circle cx="11" cy="19" r="1.2"/><circle cx="18" cy="18" r="1.2"/>`,gearshape:`<circle cx="12" cy="12" r="3"/><path d="M12 2.5l1.6 2.3 2.7-.8.6 2.7 2.7.7-.8 2.7 2.3 1.6-2.3 1.6.8 2.7-2.7.7-.6 2.7-2.7-.8L12 21.5l-1.6-2.3-2.7.8-.6-2.7-2.7-.7.8-2.7L2.9 12l2.3-1.6-.8-2.7 2.7-.7.6-2.7 2.7.8z"/>`,"pause.fill":`<path fill="currentColor" stroke="none" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>`,"play.fill":`<path fill="currentColor" stroke="none" d="M8 5l11 7-11 7z"/>`,"chevron.left":`<path d="M15 5l-7 7 7 7"/>`,"book.closed":`<path d="M6 3h11a1 1 0 0 1 1 1v16H7a2 2 0 0 1-2-2V5a2 2 0 0 1 1-2z"/><path d="M5 18a2 2 0 0 1 2-2h11"/><path d="M9 7h5"/>`,"arrow.triangle.2.circlepath":`<path d="M19 9a7 7 0 0 0-12.5-2.5L5 8"/><path d="M5 4v4h4"/><path d="M5 15a7 7 0 0 0 12.5 2.5L19 16"/><path d="M19 20v-4h-4"/>`,"arrow.down.to.line":`<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>`,"hand.point.down":`<path d="M10 21v-7a1.5 1.5 0 0 0-3 0v-1"/><path d="M10 14V5a1.5 1.5 0 0 1 3 0v6l4 .8a2 2 0 0 1 1.6 2.2l-.6 4c-.3 2-1.9 3-3.8 3H10"/>`,"hand.point.down.fill":`<path fill="currentColor" d="M10 21v-7a1.5 1.5 0 0 0-3 0v-1M10 14V5a1.5 1.5 0 0 1 3 0v6l4 .8a2 2 0 0 1 1.6 2.2l-.6 4c-.3 2-1.9 3-3.8 3H10z"/>`,tray:`<path d="M3 13l3-8h12l3 8v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 13h5l1.5 2.5h5L16 13h5"/>`,"circle.dashed":`<circle cx="12" cy="12" r="8.5" stroke-dasharray="3 3"/>`,move:`<path d="M12 3v18M3 12h18"/><path d="M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>`,trash:`<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>`,"arrow.up":`<path d="M12 20V5M6 11l6-6 6 6"/>`,"arrow.down":`<path d="M12 4v15M6 13l6 6 6-6"/>`,xmark:`<path d="M6 6l12 12M18 6L6 18"/>`,scalemass:`<path d="M8 8h8l3 12H5z"/><circle cx="12" cy="5.5" r="2.5"/>`,"slider.horizontal.3":`<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="7" cy="18" r="2" fill="#fff"/>`,"checkmark.circle.fill":`<circle cx="12" cy="12" r="9" fill="currentColor"/><path stroke="#fff" d="M8 12.5l3 3 5-6"/>`,"moon.stars":`<path d="M15 4a8 8 0 1 0 5 13A7 7 0 0 1 15 4z"/><path d="M19 3v3M17.5 4.5h3"/>`,"cloud.moon":`<path d="M7 19h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 19z"/><path d="M17 4a4 4 0 0 0 3.5 6"/>`,"cloud.sun":`<circle cx="8" cy="8" r="3"/><path d="M8 2v1.5M2 8h1.5M3.8 3.8l1 1M12.2 3.8l-1 1"/><path d="M9 20h8a3.5 3.5 0 0 0 0-7 5 5 0 0 0-9.5 1.7A2.7 2.7 0 0 0 9 20z"/>`,cloud:`<path d="M7 19h10a4 4 0 0 0 0-8 6 6 0 0 0-11.5 2A3 3 0 0 0 7 19z"/>`};function yp(e,t=20){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return n.setAttribute(`viewBox`,`0 0 24 24`),n.setAttribute(`width`,String(t)),n.setAttribute(`height`,String(t)),n.setAttribute(`fill`,`none`),n.setAttribute(`stroke`,`currentColor`),n.setAttribute(`stroke-width`,`1.8`),n.setAttribute(`stroke-linecap`,`round`),n.setAttribute(`stroke-linejoin`,`round`),n.setAttribute(`aria-hidden`,`true`),n.innerHTML=vp[e]??vp.leaf,n}var bp=class{top=$(`div.row`);toasts=$(`div#toasts`);bottom=$(`div`);clockText=$(`span.clock`);weather=$(`span`,{style:`display:flex`});speedBtn=$(`button.capsule.speed`,{"aria-label":`Скорость времени`});pourBar=null;pourText=null;pourAmount=null;pourArrow=null;store;constructor(e,t){this.store=t,this.speedBtn.addEventListener(`click`,()=>{t.cycleSpeed(),Rf.tap()});let n=$(`button.round`,{"aria-label":`Настройки`,onclick:()=>t.openSheet({kind:`settings`})},yp(`gearshape`));this.top.append($(`div.capsule`,null,this.weather,this.clockText),this.speedBtn,$(`div.grow`),n),e.append(this.top,this.toasts,$(`div.spacer`),this.bottom)}frame(){let e=this.store;this.clockText.textContent=e.dateText;let t=e.weatherIcon;this.weather.dataset.icon!==t&&(this.weather.dataset.icon=t,this.weather.replaceChildren(yp(t,20))),this.speedBtn.hidden=e.timeMode!==`cozy`;let n=e.paused?`pause`:String(e.speed);if(this.speedBtn.dataset.v!==n&&(this.speedBtn.dataset.v=n,this.speedBtn.replaceChildren(yp(e.paused?`pause.fill`:`play.fill`,16),e.paused?`пауза`:`×${e.speed}`)),this.pourBar){let t=e.pourTilt;this.pourBar.style.height=`${Math.max(8,t*94)}px`,this.pourText.textContent=e.pouring?Tp(e.flow):`Держите и ведите вверх — лейка наклонится`,this.pourArrow.style.opacity=e.pouring?`0.3`:`0.8`,this.pourAmount.textContent=Ep(e)}}render(){let e=this.store;_p(this.toasts,e.toasts.map(e=>e.id).join(`,`)+`|`+(e.banner?.text??``),()=>[...e.toasts.map(e=>$(`div.toast`,null,yp(e.icon,18),$(`p`,null,e.text))),...e.banner?[$(`div.banner`,null,yp(e.banner.icon,22),e.banner.text)]:[]]);let t=this.bottomKey();this.bottom.dataset.key!==t&&(this.pourBar=this.pourText=this.pourAmount=this.pourArrow=null,_p(this.bottom,t,()=>this.buildBottom()))}bottomKey(){let e=this.store;return e.tourCaption?`tour:`+e.tourCaption:e.inspected?`inspect:${e.inspected.plant}:${e.inspected.leaf}:${e.inspectBack}:${e.worldVersion}`:e.focused===null?`overview:${e.view}:${e.worldVersion}`:[`focus`,e.focused,JSON.stringify(e.tool),e.soilResult??``,e.stickState,e.stickCanPull,e.viaSaucer,e.worldVersion,e.difficulty,e.moreTools,JSON.stringify(e.can)].join(`|`)}buildBottom(){let e=this.store;return e.tourCaption?this.tour(e.tourCaption):e.inspected?this.inspect():e.focused===null?this.overview():this.focus()}tour(e){return $(`div.card`,null,$(`div.row`,null,$(`div.grow`,null,$(`div.note`,null,`Утренний обход`),$(`div.title`,{style:`font-size:19px`},e)),xp(`Дальше`,()=>this.store.endTour())))}overview(){let e=this.store,t=[[`sill`,`Подоконник`],[`table`,`Стол`],[`shelf`,`Полка`]],n=e.containersInZone(e.view);return $(`div.card.tight`,null,$(`div.seg`,null,t.map(([t,n])=>$(`button`,{class:e.view===t?`on`:``,onclick:()=>{e.setView(t),Rf.tap()}},n))),$(`div.row`,{style:`margin-top:10px`},$(`div.note.grow`,null,n===0?`Здесь пока пусто`:`Коснитесь горшка, чтобы подойти`),e.hasSeeds()?xp(`Посеять`,()=>e.openSheet({kind:`sow`}),`aqi.low`,!0):null))}focus(){let e=this.store,t=e.container(e.focused);if(!t)return null;let n=e.plantsIn(t.id),r=n[0],i=r?e.species(r.speciesID):void 0,a=e.containerTitle(t,n),o=null;i&&r?o=`${a===i.nameRu?i.latinName:i.nameRu} · ${e.stageText(r)}${n.length>1?` · ${n.length} шт.`:``}`:t.sowings.length&&(o=`посев · ${t.sowings.filter(e=>!e.failed).length} семян ждут всходов`);let s=[$(`div.row`,{style:`align-items:flex-start`},$(`button.round.deep`,{"aria-label":`Назад в комнату`,onclick:()=>e.unfocus()},yp(`chevron.left`)),$(`div.grow`,null,$(`div.title.ellipsis`,null,a),o?$(`div.note.ellipsis`,null,o):null),$(`button.round.deep`,{"aria-label":`Карточка растения`,onclick:()=>e.openSheet({kind:`details`,id:t.id})},yp(`book.closed`)))];if(e.tool.kind===`none`){let t=e.observationsFor(n);t.length&&s.push($(`div.chips`,null,t.map(e=>$(`span.chip`,{class:rp.isWorrying(e)?`worry`:``},rp.observation(e)))));let r=e.difficulty===`beginner`?e.beginnerTip(n):null;r&&s.push($(`div.note`,null,r))}switch(e.tool.kind){case`water`:s.push(this.water(t));break;case`soil`:s.push(this.soil(e.tool.soil));break;case`cut`:s.push($(`div.row`,null,$(`div.grow`,null,$(`div.title.mid`,null,`Черенок`),$(`div.note`,null,`Проведите пальцем поперёк стебля чуть ниже узла. Срез по черешку отделит только лист.`)),xp(`Отмена`,()=>e.select({kind:`none`}))));break;default:s.push(this.toolbar(t,n))}return $(`div.card`,{style:`padding:12px;display:flex;flex-direction:column;gap:10px`},s)}toolbar(e,t){let n=this.store,r=(e,t,n,r)=>$(`button.tool`,{"aria-label":e,onclick:n},$(`span.disc`,{style:r?`background:var(--paper-deep);color:${r}`:``},yp(t,21)),$(`span`,null,e)),i=[];if(n.isJar(e)){i.push(r(`Сменить воду`,`arrow.triangle.2.circlepath`,()=>n.changeWater())),i.push(r(`Долить`,`drop`,()=>n.select({kind:`water`})));let e=t[0];e&&e.cutting?.inWater&&i.push(r(`Посадить`,`arrow.down.to.line`,()=>n.openSheet({kind:`plantCutting`,id:e.id}),`var(--terracotta)`))}else{let a=t.filter(e=>!e.dead),o=[];i.push(r(`Полить`,`drop.fill`,()=>n.select({kind:`water`}),`var(--water)`)),i.push(r(`Грунт`,`hand.point.down`,()=>n.select({kind:`soil`,soil:`finger`}))),a.length&&i.push(r(`Кормить`,`bottle`,()=>n.openSheet({kind:`feed`,id:e.id}),`var(--sage)`)),n.canPinch(a)&&i.push(r(`Прищипка`,`pinch`,()=>n.pinch(),`var(--terracotta)`)),n.canCutAny(t)&&i.push(r(`Черенок`,`scissors`,()=>n.select({kind:`cut`}),`var(--terracotta)`)),a.length&&i.push(r(`Диагноз`,`flask`,()=>n.openSheet({kind:`diagnose`,id:a[0].id}))),e.saucerML>5&&i.push(r(`Слить поддон`,`tray`,()=>n.emptySaucer())),a.length&&(o.push(r(`Повернуть`,`arrow.clockwise`,()=>n.rotatePot())),o.push(r(`Протереть`,`sparkles`,()=>n.wipe())),o.push(r(`Опрыскать`,`humidity`,()=>n.mist())),o.push(r(`Корни`,`roots`,()=>n.inspectRoots(e.id))),n.species(a[0].speciesID)?.morphology.growthForm!==`rosette`&&o.push(r(`Опора`,`stake`,()=>n.openSheet({kind:`support`,id:e.id}))),n.hasDriedLeaves(a)&&o.push(r(`Сухие листья`,`leaf.dry`,()=>n.removeDried())),o.push(r(`Дневник`,`chart.line`,()=>n.openSheet({kind:`diary`,id:a[0].id})))),(t.length===0||t.every(e=>e.stage===`seedling`))&&o.push(r(e.dome?`Снять крышку`:`Тепличка`,`circle.dashed`,()=>n.toggleDome())),o.push(r(`Переставить`,`move`,()=>n.openSheet({kind:`move`,id:e.id})));let s=t.find(e=>e.dead);return s&&i.push(r(`Компост`,`arrow.3.trianglepath`,()=>n.askCompost(s.id))),t.length===0&&e.sowings.every(e=>e.failed)&&i.push(r(`Убрать`,`trash`,()=>n.clearPot(e.id))),n.moreTools&&i.push(...o),i.push(r(n.moreTools?`Меньше`:`Ещё`,`ellipsis`,()=>{n.moreTools=!n.moreTools,n.changed()})),$(`div.tools`,null,i)}n.canCutAny(t)&&i.push(r(`Черенок`,`scissors`,()=>n.select({kind:`cut`}),`var(--terracotta)`)),i.push(r(`Переставить`,`move`,()=>n.openSheet({kind:`move`,id:e.id})));let a=t.find(e=>e.dead);return a&&i.push(r(`Компост`,`arrow.3.trianglepath`,()=>n.askCompost(a.id))),$(`div.tools`,null,i)}water(e){let t=this.store;this.pourArrow=$(`div`,{style:`display:flex;justify-content:center`},yp(`arrow.up`,22)),this.pourText=$(`div.body`,{style:`font-size:14px`}),this.pourBar=$(`div.bar`),this.pourAmount=$(`span.note`,{style:`font-variant-numeric:tabular-nums`});let n=$(`div.pad`,{"aria-label":`Полив: удерживайте и ведите вверх`},$(`div`,null,this.pourArrow,this.pourText),this.pourBar),r=0;n.addEventListener(`pointerdown`,e=>{try{n.setPointerCapture(e.pointerId)}catch{}r=e.clientY,t.beginPour(),t.pourTilt=0}),n.addEventListener(`pointermove`,e=>{t.pouring&&(t.pourTilt=Math.max(0,Math.min(1,-(e.clientY-r)/95)))});let i=()=>t.stopPour();n.addEventListener(`pointerup`,i),n.addEventListener(`pointercancel`,i);let a=t.potIDOf(e)?t.pot(t.potIDOf(e)):void 0;return $(`div`,{style:`display:flex;flex-direction:column;gap:8px`},$(`div.row`,null,$(`div.title.mid.grow`,null,`Лейка`),this.pourAmount,$(`button`,{style:`color:var(--sage);font-weight:600;min-width:44px;min-height:44px`,onclick:()=>t.select({kind:`water`})},`Готово`)),n,t.isJar(e)?null:$(`button.option`,{onclick:()=>t.openSheet({kind:`can`})},yp(`drop`,18),$(`span.grow`,{style:`text-align:left;font-size:14px`},wp(t)),yp(`chevron.right`,16)),!t.isJar(e)&&a&&a.saucerFraction>0?Sp(`Лить в поддон — грунт напьётся снизу`,t.viaSaucer,e=>t.setViaSaucer(e)):null)}soil(e){let t=this.store,n=$(`div.seg`,null,[[`finger`,`Палец`],[`stick`,`Палочка`],[`weight`,`Вес`],[`test`,`Анализ`]].map(([n,r])=>$(`button`,{class:e===n?`on`:``,style:`font-size:14px`,onclick:()=>t.select({kind:`soil`,soil:n})},r)),$(`button.round.deep`,{style:`flex:none`,"aria-label":`Закрыть`,onclick:()=>t.select({kind:`none`})},yp(`xmark`))),r;if(e===`finger`)r=Cp(`Прижмите палец к грунту`,`hand.point.down.fill`,()=>t.fingerCheck(),()=>{});else if(e===`test`)r=Cp(`pH-полоска и солемер`,`flask`,()=>t.soilTest(),()=>{});else if(e===`weight`)r=Cp(`Удерживайте, чтобы приподнять горшок`,`scalemass`,()=>t.weighStart(),()=>t.weighEnd());else{let e=t.stickState===`inserted`,n=xp(`Вынуть`,()=>{e&&t.stickCanPull&&t.stick(`pulled`)},`arrow.up`,e&&t.stickCanPull);n.style.opacity=e&&t.stickCanPull?`1`:`0.5`,r=$(`div.row`,null,xp(`Воткнуть`,()=>t.stick(`inserted`),`arrow.down`,!e),n)}return $(`div`,{style:`display:flex;flex-direction:column;gap:8px`},n,r,t.soilResult?$(`div.body`,{style:`font-size:14px`},t.soilResult):null)}inspect(){let e=this.store,t=e.inspected,n=e.leafObservation(t.plant,t.leaf);if(!n)return null;let r=[];if(e.inspectBack)r.push(`Изнанка светлее, жилки выступают.`),r.push(n.dust>.3?`По краям немного пыли.`:`Чисто, ничего подозрительного не видно.`),r.push(n.firm?`Лист упругий.`:`Лист мягкий, вялый.`);else{r.push(`Цвет: ${rp.leafColor(n.color)}${n.variegation>.05?`, с золотистыми штрихами`:``}.`),n.tipBurn>.15&&r.push(n.tipBurn>.5?`Кончик и края сухие, коричневые, хрустят.`:`Кончик подсох, тонкая бурая кайма.`),n.burnSpots>.1&&r.push(`Светлые выцветшие пятна там, куда падало солнце.`),n.chillSpots>.1&&r.push(`Тёмные водянистые пятна.`),n.dust>.4&&r.push(`Слой пыли — лист хуже ловит свет.`),n.farina>0&&n.farina<.5&&r.push(`Восковой налёт местами стёрт.`),n.interveinal>.2&&r.push(n.interveinal>.6?`Между жилками жёлтое, сами жилки зелёные — словно сетка.`:`Между жилками лист чуть желтоватый.`),n.purple>.25&&r.push(`Тусклый, с пурпурно-бурым оттенком.`),n.edgeBurn>.12&&r.push(n.edgeBurn>.45?`По краю широкая бурая сухая кайма.`:`Край листа подсох тонкой бурой полоской.`),n.cupped>.2&&r.push(`Лист скручен, края загнуты, форма неровная.`),r.push(n.firm?`Лист упругий.`:`Лист обвис, на ощупь мягкий.`);let t=Math.floor(n.ageDays);r.push(t<10?`Молодой лист.`:t<120?`Лист в расцвете.`:`Старый лист.`),e.difficulty===`botanist`&&r.push(`Длина ${n.lengthCm.toFixed(1).replace(`.`,`,`)} см, возраст ${t} сут.`)}return $(`div.card`,{style:`display:flex;flex-direction:column;gap:8px`},$(`div.row`,null,$(`div.title.mid.grow.ellipsis`,null,e.inspectBack?`Изнанка`:`Лицо листа`),xp(`Перевернуть`,()=>e.flipLeaf(),`arrow.triangle.2.circlepath`),$(`button.round.deep`,{"aria-label":`Закончить осмотр`,onclick:()=>e.closeInspection()},yp(`xmark`))),r.map(e=>$(`div.row`,{style:`align-items:flex-start;gap:6px`},$(`span.warn`,null,`·`),$(`div.small`,{style:`font-size:14px`},e))))}};function xp(e,t,n,r=!1){return $(`button.pill`,{class:r?`prominent`:``,onclick:t},n?yp(n,18):null,e)}function Sp(e,t,n){let r=$(`button.toggle`,{class:t?`on`:``,role:`switch`,"aria-checked":String(t)},$(`span.grow`,{style:`text-align:left`},e),$(`span.sw`));return r.addEventListener(`click`,()=>{let e=!r.classList.contains(`on`);r.classList.toggle(`on`,e),r.setAttribute(`aria-checked`,String(e)),Rf.tap(),n(e)}),r}function Cp(e,t,n,r){let i=$(`div.press`,null,yp(t,22),$(`span`,{style:`font-size:14px`},e));i.addEventListener(`pointerdown`,e=>{try{i.setPointerCapture(e.pointerId)}catch{}i.classList.add(`on`),n()});let a=()=>{i.classList.contains(`on`)&&(i.classList.remove(`on`),r())};return i.addEventListener(`pointerup`,a),i.addEventListener(`pointercancel`,a),i}function wp(e){let t={tap:`вода из-под крана`,filtered:`фильтрованная вода`,distilled:`дистиллированная вода`}[e.can.water],n=e.can.fertilizerID?e.fertilizer(e.can.fertilizerID):void 0;return n?`В лейке: ${t} + ${n.nameRu.toLowerCase()}`:`В лейке: ${t}`}function Tp(e){return e<.05?`Наклоните сильнее`:e<.4?`Тонкая струйка`:e<.8?`Ровная струя`:`Сильная струя`}function Ep(e){return e.difficulty===`botanist`?`${Math.round(e.pouredML)} мл`:e.pouredML<1?``:e.pouredML<60?`чуть-чуть`:e.pouredML<180?`немного`:`щедро`}var Dp=e=>e.toFixed(1).replace(`.`,`,`),Op=(e,...t)=>e.replaceChildren(...t.filter(e=>e!==null));function kp(e,t,n){switch(t.kind){case`can`:return Ap(e,n);case`feed`:return Mp(e,t.id);case`roots`:return Pp(e,t.id,t.report,t.trimmed);case`repot`:return Fp(e,t.id,t.plantID);case`support`:return Ip(e,t.id);case`diagnose`:return Lp(e,t.id);case`diary`:return zp(e,t.id);case`encyclopedia`:return Vp(e,t.page);default:return $(`div`)}}function Ap(e,t){let n=e.can.fertilizerID?e.fertilizer(e.can.fertilizerID):void 0;return $(`div.stack`,null,Up(`В лейке`,`Какой водой поливать`),...[`tap`,`filtered`,`distilled`].map(n=>qp(e.can.water===n,()=>{e.setCan({...e.can,water:n}),t()},$(`div.grow`,{style:`text-align:left`},$(`div`,{style:`font-weight:600`},au[n].nameRu),$(`div.small.soft`,null,au[n].summary)))),Wp(`Подкормка`),n?$(`div.row`,null,$(`div.grow.body`,null,`${n.nameRu}, ${Dp(e.can.unitsPerL)} ${n.unit} на литр — на один полив.`),xp(`Убрать`,()=>{e.setCan({...e.can,fertilizerID:null,unitsPerL:0}),t()})):$(`div.note`,null,`Без удобрения. Развести подкормку можно кнопкой «Подкормить» у растения.`),Gp(xp(`Готово`,()=>e.closeSheet(),void 0,!0)))}function jp(e,t){let n=-1;for(let e of t)for(let t of e.careLog)(t.kind===`fed`||t.kind===`granules`)&&t.hour>n&&(n=t.hour);return n<0?null:Math.floor((e.world.hour-n)/24)}function Mp(e,t){let n=e.container(t),r=e.plantsIn(t),i=r[0]?e.species(r[0].speciesID):void 0,a=n?.soil?.volumeL??1,o={dose:1},s=$(`div.stack`),c=(e.world.startDayOfYear+Math.floor(e.world.hour/24))%365,l=c>=75&&c<=270,u=jp(e,r),d=i?{low:`ест мало: подкормки редкие и слабые`,medium:`ест умеренно: подкормка раз в 1–2 недели в сезон`,high:`прожорлив: кормить часто в сезон роста`}[i.nutrition.demand]:``,f=()=>Op(s,Up(`Подкормка`,i?`${i.nameRu} ${d}.`:``),$(`div.note`,null,`${l?`Сейчас сезон роста.`:`Сейчас зима: большинство растений отдыхают, подкормки не нужны или вполсилы.`} `+(u===null?`Это растение ещё не кормили.`:u===0?`Сегодня уже кормили.`:`Последняя подкормка ${u} дн. назад.`)),Wp(`Доза`),$(`div.seg`,null,[[.5,`Половина`],[1,`Норма`],[2,`Двойная`]].map(([e,t])=>$(`button`,{class:o.dose===e?`on`:``,onclick:()=>{o.dose=e,f()}},t))),o.dose>1?$(`div.note.warn`,null,`Больше нормы — больше солей в грунте. Корни могут обжечься.`):null,Wp(`Жидкие: разводятся в лейке`),...e.fertilizers().filter(e=>e.form===`liquid`).map(t=>$(`div.option`,{style:`flex-direction:column;align-items:stretch;gap:6px`},$(`div.row`,null,$(`div.grow`,{style:`font-weight:600`},t.nameRu),$(`span.small.soft`,null,t.label)),$(`div.small.soft`,null,t.summary),$(`div`,null,xp(`Развести ${Dp(t.doseUnitsPerL*o.dose)} ${t.unit}/л`,()=>e.feedLiquid(t.id,t.doseUnitsPerL*o.dose),`drop.fill`,!0)))),Wp(`Гранулы: насыпать на грунт`),...e.fertilizers().filter(e=>e.form===`granules`).map(n=>{let r=Math.round(n.doseUnitsPerL*o.dose*a*10)/10;return $(`div.option`,{style:`flex-direction:column;align-items:stretch;gap:6px`},$(`div.row`,null,$(`div.grow`,{style:`font-weight:600`},n.nameRu),$(`span.small.soft`,null,n.label)),$(`div.small.soft`,null,n.summary),$(`div`,null,xp(`Насыпать ${Dp(r)} г`,()=>e.feedGranules(t,n.id,r),`aqi.low`,!0)))}));return f(),s}function Np(e){let t=`http://www.w3.org/2000/svg`,n=document.createElementNS(t,`svg`);n.setAttribute(`viewBox`,`0 0 200 150`),n.setAttribute(`style`,`width:100%;max-height:170px`);let r=document.createElementNS(t,`path`);r.setAttribute(`d`,`M40 20 L160 20 L150 130 Q100 142 50 130 Z`),r.setAttribute(`fill`,e.dryBall?`#8c6a4c`:`#4b3526`),n.append(r);let i=Math.round(10+50*Math.min(1.3,e.fill)),a=7,o=()=>(a=a*16807%0x7fffffff,a/0x7fffffff);for(let r=0;r<i;r++){let r=o()<e.rotShare,i=document.createElementNS(t,`path`),a=60+o()*80,s=`M${a} 22`,c=a,l=22,u=4+Math.floor(o()*5);for(let t=0;t<u;t++)c+=(o()-.5)*26,l+=10+o()*12,e.fill>1&&(c=c<100?Math.min(c,52+l*.08):Math.max(c,148-l*.08)),s+=` L${c.toFixed(1)} ${Math.min(128,l).toFixed(1)}`;i.setAttribute(`d`,s),i.setAttribute(`fill`,`none`),i.setAttribute(`stroke`,r?`#6b4a2b`:`#efe6d2`),i.setAttribute(`stroke-width`,r?`2.2`:String(1+o()*1.2)),i.setAttribute(`stroke-linecap`,`round`),i.setAttribute(`opacity`,`0.9`),n.append(i)}if(e.saltCrust){let e=document.createElementNS(t,`path`);e.setAttribute(`d`,`M42 21 L158 21`),e.setAttribute(`stroke`,`#f2efe6`),e.setAttribute(`stroke-width`,`4`),e.setAttribute(`stroke-dasharray`,`6 3`),n.append(e)}return n}function Pp(e,t,n,r){let i=e.plantsIn(t).filter(e=>!e.dead),a=[];return a.push(n.fill<.35?`Корней мало, ком рассыпается: корни ещё молодые или горшок великоват.`:n.fill<.8?`Корни оплели ком, но свободного грунта ещё хватает.`:n.fill<1.05?`Ком плотно оплетён корнями — скоро станет тесно.`:`Корни идут кольцами по стенкам и лезут из дренажа: горшок мал.`),a.push(n.rotShare<.1?`Корни светлые и упругие, кончики живые.`:n.rotShare<.35?`Часть корней потемнела и размякла.`:`Много бурых мягких корней, кожица слезает при нажатии — это гниль.`),n.sourSmell&&a.push(`Ком пахнет кисло, болотом: в грунте застаивалась вода.`),n.dryBall&&a.push(`Ком пересох и отстал от стенок горшка.`),n.saltCrust&&a.push(`На поверхности и по краю горшка белая корка солей.`),r&&a.push(`Корни подрезаны чистыми ножницами. Теперь — свежий грунт и умеренный полив.`),e.difficulty===`botanist`&&a.push(`Масса корней ${Dp(n.rootMassG)} г сухого веса, заполнение кома ${Math.round(n.fill*100)}%.`),$(`div.stack`,null,Up(`Корни`,`Растение вынуто из горшка`),Np(n),...a.map(e=>$(`div.row`,{style:`align-items:flex-start;gap:6px`},$(`span.warn`,null,`·`),$(`div.small`,{style:`font-size:14px`},e))),$(`div.row`,{style:`flex-wrap:wrap;justify-content:center`},!r&&n.rotShare>=.1?xp(`Обрезать гнилые`,()=>e.trimRoots(t),`scissors`,!0):null,!r&&n.rotShare<.1&&n.fill>1?xp(`Подрезать корни`,()=>e.trimRoots(t),`scissors`):null,xp(`Пересадить`,()=>e.openSheet({kind:`repot`,id:t,plantID:null}),`arrow.down.to.line`,n.rotShare>=.1||n.fill>.95),i.length>1?xp(`Отсадить одно`,()=>e.openSheet({kind:`repot`,id:t,plantID:i[0].id}),`leaf`):null,xp(`Вернуть в горшок`,()=>e.closeSheet())))}function Fp(e,t,n){let r=e.container(t),i=e.plantsIn(t).filter(e=>!e.dead),a=i[0]?e.species(i[0].speciesID):void 0,o=r&&e.potIDOf(r)?e.pot(e.potIDOf(r)):void 0,s=e.potOrder().filter(t=>e.pot(t).hasDrainage),c=s.find(t=>e.pot(t).volumeL>(o?.volumeL??0)*1.15)??e.potIDOf(r)??s[0],l={potID:n===null?c:e.potIDOf(r)??`ceramic_12`,color:r?.colorIndex??0,parts:{...a?e.preset(a.soil.recommendedMixID)?.parts??{}:{}},plant:n},u=$(`div.stack`),d=()=>Op(u,Up(n===null?`Пересадка`:`Отсадка`,n===null?o?`Сейчас: ${o.nameRu.toLowerCase()}, ${Dp(o.volumeL)} л`:``:`Одно растение — в свой горшок`),n===null?null:Wp(`Какое растение`),...n===null?[]:i.map((t,n)=>qp(l.plant===t.id,()=>{l.plant=t.id,d()},$(`span.grow`,{style:`font-weight:600`},t.name||`${a?.nameRu??`Растение`} ${n+1}`),$(`span.small.soft`,null,`${e.leafCount(t)} листьев`))),Wp(`Горшок`),em(e,l.potID,l.color,(e,t)=>{l.potID=e,l.color=t,d()}),$(`div.note`,null,`В слишком большом горшке грунт долго не просыхает. Обычно берут на 2–3 см шире прежнего.`),Wp(`Свежий грунт`),tm(e,l.parts,()=>d()),Gp(Jp(n===null?`Пересадить`:`Отсадить`,Zp(l.parts)<.01,()=>{n!==null&&l.plant!==null?e.divide(l.plant,l.potID,l.parts,l.color):e.repot(t,l.potID,l.parts,l.color)},`arrow.down.to.line`)));return d(),u}function Ip(e,t){let n=e.container(t),r=e.plantsIn(t)[0],i=r?e.species(r.speciesID):void 0,a=n?.support??`none`,o=i?.morphology.growthForm===`vine`;return $(`div.stack`,null,Up(`Опора`,o?`Лиана в природе взбирается по стволам деревьев`:`Чтобы высокий стебель не полегал`),qp(a===`none`,()=>e.setSupport(t,`none`),$(`span.grow`,null,`Без опоры`)),qp(a===`stick`,()=>e.setSupport(t,`stick`),$(`div.grow`,{style:`text-align:left`},$(`div`,{style:`font-weight:600`},`Бамбуковая палочка`),$(`div.small.soft`,null,`Стебель подвязывают шпагатом. Держит прямостоячие растения.`))),qp(a===`mossPole`,()=>e.setSupport(t,`mossPole`),$(`div.grow`,{style:`text-align:left`},$(`div`,{style:`font-weight:600`},`Столбик со мхом`),$(`div.small.soft`,null,`Для лиан: воздушные корни цепляются за мох, побеги идут вверх, листья у взбирающейся лианы крупнее.`))),i&&!o&&i.morphology.growthForm===`rosette`?$(`div.note`,null,`Розетке опора не нужна.`):null)}function Lp(e,t){let n=e.plant(t),r=e.diagnose(t),i=[Up(`Диагностика`,n?e.containerTitle(e.container(n.containerID),[n]):``),$(`div.note`,null,`Здесь — что видно и что могло это вызвать. Причину выясняйте сами: палец и палочка, вес, анализ грунта, корни, дневник.`)];r.length===0&&i.push($(`div.body`,null,`Явных признаков беды не видно.`));for(let e of r)i.push($(`div.card`,{style:`background:var(--paper-deep);display:flex;flex-direction:column;gap:6px;padding:12px`},$(`div`,{style:`font-weight:600`},e.what),...e.causes.map(e=>$(`div`,null,$(`div.small`,{style:`font-weight:600`},`· `+e.title),$(`div.small.soft`,{style:`padding-left:10px`},e.check)))));if(n){let r=n.containerID,a=e.container(r);i.push($(`div.row`,{style:`flex-wrap:wrap;justify-content:center`},a&&a.soil?xp(`Анализ грунта`,()=>{e.closeSheet(),e.focus(r),e.select({kind:`soil`,soil:`test`}),e.soilTest()},`flask`):null,a&&a.soil?xp(`Осмотреть корни`,()=>e.inspectRoots(r),`roots`):null,xp(`Дневник`,()=>e.openSheet({kind:`diary`,id:t}),`chart.line`)))}return $(`div.stack`,null,i)}function Rp(e,t,n,r,i={}){let a=`http://www.w3.org/2000/svg`,o=document.createElementNS(a,`svg`);if(o.setAttribute(`viewBox`,`0 0 320 92`),o.setAttribute(`style`,`width:100%;height:92px`),n.length<2)return $(`div`,null,$(`div.small`,{style:`font-weight:600`},e),$(`div.note`,null,`Записей пока мало — дневник ведётся раз в сутки.`));let s=i.min??Math.min(...n),c=Math.max(i.max??-1/0,...n,s+1e-6),l=t[0],u=t[t.length-1],d=e=>4+(e-l)/Math.max(1,u-l)*312,f=e=>88-(e-s)/(c-s)*84;if(i.band){let e=document.createElementNS(a,`rect`),t=f(Math.min(c,i.band[1])),n=f(Math.max(s,i.band[0]));e.setAttribute(`x`,`4`),e.setAttribute(`width`,`312`),e.setAttribute(`y`,String(t)),e.setAttribute(`height`,String(Math.max(0,n-t))),e.setAttribute(`fill`,`rgb(110 138 92 / 0.12)`),o.append(e)}for(let e of i.marks??[]){if(e<l||e>u)continue;let t=document.createElementNS(a,`line`);t.setAttribute(`x1`,String(d(e))),t.setAttribute(`x2`,String(d(e))),t.setAttribute(`y1`,`4`),t.setAttribute(`y2`,`88`),t.setAttribute(`stroke`,`rgb(92 148 184 / 0.35)`),o.append(t)}let p=document.createElementNS(a,`path`);p.setAttribute(`d`,n.map((e,n)=>`${n?`L`:`M`}${d(t[n]).toFixed(1)} ${f(e).toFixed(1)}`).join(` `)),p.setAttribute(`fill`,`none`),p.setAttribute(`stroke`,r),p.setAttribute(`stroke-width`,`2.2`),p.setAttribute(`stroke-linejoin`,`round`),o.append(p);let m=i.fmt??(e=>String(Math.round(e)));return $(`div`,null,$(`div.row`,null,$(`div.small.grow`,{style:`font-weight:600`},e),$(`span.small.soft`,null,`сейчас ${m(n[n.length-1])}`)),o,$(`div.row`,null,$(`span.small.soft.grow`,null,`день ${l+1}`),$(`span.small.soft`,null,`день ${u+1}`)))}function zp(e,t){let n=e.plant(t);if(!n)return $(`div`);let r=e.species(n.speciesID),i=(n.history??[]).slice(-90),a=i.map(e=>e.day),o=n.careLog.filter(e=>e.kind===`watered`||e.kind===`wateredSaucer`).map(e=>Math.floor(e.hour/24)),s=n.careLog.filter(e=>e.kind===`fed`||e.kind===`granules`).map(e=>Math.floor(e.hour/24)),c=[Up(n.name||r?.nameRu||`Растение`,`Дневник: последние 90 дней`)];c.push(Rp(`Листья`,a,i.map(e=>e.leaves),`var(--sage)`)),c.push(Rp(r?.morphology.growthForm===`vine`?`Длина побега, см`:`Высота, см`,a,i.map(e=>e.heightCm),`var(--sage)`,{fmt:e=>Dp(e)})),c.push(Rp(`Здоровье`,a,i.map(e=>e.health*100),`var(--terracotta)`,{min:0,max:100,fmt:e=>`${Math.round(e)}%`})),c.push(Rp(`Влажность верха грунта (линии — поливы)`,a,i.map(e=>e.moisture*100),`var(--water)`,{min:0,max:120,marks:o,fmt:e=>`${Math.round(e)}%`})),c.push(Rp(`Свет за день, моль/м²`,a,i.map(e=>e.dli),`#c9a227`,{min:0,fmt:e=>Dp(e),band:r?[r.light.dliOptLow,r.light.dliOptHigh]:void 0})),e.container(n.containerID)?.soil&&(c.push(Rp(`Питание (линии — подкормки)`,a,i.map(e=>e.nutrition*100),`#7a5c9e`,{min:0,max:120,marks:s,fmt:e=>`${Math.round(e)}%`})),e.difficulty!==`beginner`&&(c.push(Rp(`Соли (EC), мСм/см`,a,i.map(e=>e.ec),`#8a8378`,{min:0,fmt:e=>Dp(e)})),c.push(Rp(`Кислотность грунта, pH`,a,i.map(e=>e.ph),`#5c7f9e`,{min:4,max:8.5,fmt:e=>Dp(e),band:r?[r.ph.low,r.ph.high]:void 0})))),c.push(Wp(`Записи ухода`));let l=n.careLog.slice().sort((e,t)=>t.hour-e.hour).slice(0,30);l.length||c.push($(`div.note`,null,`Пока пусто.`));for(let e of l)c.push($(`div.row`,null,$(`span.small.soft`,{style:`width:64px`},`день ${Math.floor(e.hour/24)+1}`),$(`span`,{style:`font-size:14px`},rp.careKind(e.kind))));return $(`div.stack`,null,c)}function Bp(e,t){let n=e=>e<3?`тень`:e<8?`полутень`:e<14?`яркий свет`:`солнце`,r={keepMoist:`держать ровно влажным`,dryTopThenWater:`поливать, когда просох верх`,soakAndDry:`пролить и дать просохнуть полностью`}[t.water.style],i={low:`мало`,medium:`умеренно`,high:`много`}[t.nutrition.demand],a={seed:`семенами`,waterCutting:`черенками в воде`,soilCutting:`черенками в грунте`,leafCutting:`листом`,offset:`детками`,division:`делением`,airLayer:`воздушными отводками`,bulb:`луковицами`},o=e.preset(t.soil.recommendedMixID);return $(`div.stack`,null,$(`div`,null,xp(`Все разделы`,()=>e.openSheet({kind:`encyclopedia`,page:null}),`chevron.left`)),Up(t.nameRu,`${t.latinName} · ${t.family}`),$(`div.body`,null,t.summary),Kp(`Родина`,t.origin),Kp(`Свет`,`${n(t.light.dliOptLow)} — ${n(t.light.dliOptHigh)}`),Kp(`Тепло`,`${t.temperature.optLow}–${t.temperature.optHigh} °C, вред ниже ${t.temperature.damageBelow} °C`),Kp(`Влажность`,`${Math.round(t.humidity.optLow*100)}–${Math.round(t.humidity.optHigh*100)}%`),Kp(`Полив`,r),Kp(`Грунт`,o?`${o.nameRu.toLowerCase()}: ${o.summary.toLowerCase()}`:t.soil.recommendedMixID),Kp(`Питание`,`ест ${i}; pH ${Dp(t.ph.low)}–${Dp(t.ph.high)}`),Kp(`Размножение`,t.propagation.methods.map(e=>a[e]??e).join(`, `)),Kp(`Кошкам`,rp.toxicity(t.toxicity.cats)),t.toxicity.note?$(`div.note`,null,t.toxicity.note):null,Wp(`Советы`),...t.careTips.map(e=>$(`div.small`,{style:`font-size:14px`},`· `+e)),t.needsReview.length?$(`div.note`,null,`Часть цифр для этого вида ещё уточняется: они взяты из общих источников и подобраны по поведению в игре.`):null,Wp(`Источники`),...t.sources.map(e=>$(`div.small.soft`,null,e)))}function Vp(e,t){let n=$(`div`,null,xp(`Все разделы`,()=>e.openSheet({kind:`encyclopedia`,page:null}),`chevron.left`));if(t?.startsWith(`species:`)){let n=e.species(t.slice(8));if(n)return Bp(e,n)}return t===`soils`?$(`div.stack`,null,n,Up(`Грунты`,`Из чего смешивают`),...e.componentOrder().map(t=>{let n=e.soilComponent(t);return $(`div`,null,$(`div`,{style:`font-weight:600`},n.nameRu),$(`div.small.soft`,null,n.summary),$(`div.small`,null,`воздух ${Math.round((n.porosity-n.fieldCapacity)*100)}%, держит воду ${Math.round(n.fieldCapacity*100)}%, pH ${Dp(n.ph)}`))}),Wp(`Готовые смеси`),...e.mixPresets().map(e=>$(`div`,null,$(`div`,{style:`font-weight:600`},e.nameRu),$(`div.small.soft`,null,e.summary)))):t===`fertilizers`?$(`div.stack`,null,n,Up(`Удобрения и вода`,`Что даёт растению питание и что — соли`),...e.fertilizers().map(e=>$(`div`,null,$(`div`,{style:`font-weight:600`},`${e.nameRu} · ${e.label}`),$(`div.small.soft`,null,e.summary))),Wp(`Вода`),...[`tap`,`filtered`,`distilled`].map(e=>$(`div`,null,$(`div`,{style:`font-weight:600`},au[e].nameRu),$(`div.small.soft`,null,au[e].summary))),Wp(`Соли`),$(`div.small`,null,`Удобрение и жёсткая вода оставляют в грунте соли. Растение забирает питание, а балласт копится. Когда солей много, корням трудно пить, края листьев буреют, на грунте появляется белый налёт. Помогает промывка: пролить через горшок примерно три его объёма чистой воды и слить поддон.`)):t===`signs`?$(`div.stack`,null,n,Up(`Признаки питания`,`Где смотреть — подсказывает, чего не хватает`),$(`div.small`,null,`Подвижные элементы (азот, фосфор, калий, магний) растение умеет забирать из старых листьев — нехватка видна снизу. Неподвижные (кальций, железо) остаются на месте — страдают молодые листья.`),...[[`Желтеют старые листья целиком`,`азот: растение перебрасывает его из старых листьев в молодые`],[`Старые желтеют между жилками`,`магний`],[`Молодые желтеют между жилками`,`железо; часто его хватает, но в щелочном грунте оно недоступно`],[`Бурая кайма на старых листьях`,`калий или засоление`],[`Тусклые, с пурпурным оттенком`,`фосфор, особенно в холоде`],[`Молодые листья скручены`,`кальций — при поливе мягкой водой без подкормок`],[`Белый налёт на грунте`,`соли от жёсткой воды и удобрений`]].map(([e,t])=>Kp(e,t)),$(`div.note`,null,`Похожие признаки дают перелив, холод и больные корни. Сначала проверьте воду и корни, потом питание.`)):$(`div.stack`,null,Up(`Энциклопедия`,`Растения, грунты, питание`),Wp(`Растения`),...[...e.data.speciesOrder].map(t=>{let n=e.species(t);return qp(!1,()=>e.openSheet({kind:`encyclopedia`,page:`species:`+t}),$(`span.grow`,{style:`font-weight:600;text-align:left`},n.nameRu),$(`span.small.soft`,null,n.latinName))}),Wp(`Уход`),qp(!1,()=>e.openSheet({kind:`encyclopedia`,page:`soils`}),$(`span.grow`,{style:`text-align:left`},`Грунты и смеси`)),qp(!1,()=>e.openSheet({kind:`encyclopedia`,page:`fertilizers`}),$(`span.grow`,{style:`text-align:left`},`Удобрения, вода и соли`)),qp(!1,()=>e.openSheet({kind:`encyclopedia`,page:`signs`}),$(`span.grow`,{style:`text-align:left`},`Признаки нехватки питания`)))}var Hp=class{current=null;layer;store;constructor(e,t){this.layer=e,this.store=t}render(){let e=this.store,t=e.sheet?JSON.stringify(e.sheet):e.confirm?`confirm:`+e.confirm.title:null;if(t===this.current)return;if(this.current=t,this.layer.replaceChildren(),this.layer.classList.toggle(`open`,t!==null),e.confirm){let t=e.confirm;this.layer.append($(`div.scrim`,{onclick:()=>e.closeConfirm()}),$(`div.dialog`,null,$(`div.title.mid`,null,t.title),$(`div.small.soft`,{style:`margin-top:6px`},t.message),$(`div.row`,null,xp(t.cancel,()=>e.closeConfirm()),$(`button.pill`,{style:`background:var(--terracotta);color:#fff`,onclick:()=>{e.closeConfirm(),t.action()}},t.ok))));return}if(!e.sheet)return;let n=e.sheet,r=n.kind!==`newGame`,i=()=>{r&&e.closeSheet()},a=this.build(n),o=$(`div.sheet`,null,$(`div.grabber`),a);this.layer.append($(`div.scrim`,{onclick:i}),o);let s=null;o.addEventListener(`touchstart`,e=>{o.scrollTop<=0&&(s=e.touches[0].clientY)},{passive:!0}),o.addEventListener(`touchend`,e=>{s!==null&&e.changedTouches[0].clientY-s>90&&i(),s=null})}build(e){switch(e.kind){case`sow`:return this.sow();case`plantCutting`:return this.plantCutting(e.id);case`move`:return this.move(e.id);case`details`:return this.details(e.id);case`settings`:return this.settings();case`newGame`:return this.newGame();case`away`:return this.away(e.hours,e.lines);default:return kp(this.store,e,()=>{this.current=null,this.render()})}}sow(){let e=this.store,t=e.seedPackets(),n={species:t[0]?.speciesID??`ocimum_basilicum`,count:4,depth:.5,potID:`ceramic_12`,color:0,parts:{...e.preset(`seedling`)?.parts??{}},dome:!0,spot:e.freeSpots().find(t=>e.spotZone(t)===`sill`)??e.freeSpots()[0]??null},r=$(`div.stack`),i=()=>{r.replaceChildren(Up(`Посев`,`Семена, горшок, грунт и место`),Wp(`Семена`),...t.map(t=>qp(n.species===t.speciesID,()=>{n.species=t.speciesID,i()},$(`span.grow`,{style:`font-weight:600`},e.species(t.speciesID)?.nameRu??t.speciesID),$(`span.small.soft`,null,`осталось ${t.count}`))),Yp(`Семян в горшок: ${n.count}`,()=>{n.count=Math.max(1,n.count-1),i()},()=>{n.count=Math.min(6,n.count+1),i()}),Wp(`Глубина посева`),Xp(n.depth,0,3,.1,e=>{n.depth=e,a.textContent=o()}),a,Wp(`Горшок`),em(e,n.potID,n.color,(e,t)=>{n.potID=e,n.color=t,i()}),Wp(`Грунт`),tm(e,n.parts,()=>i()),Sp(`Накрыть тепличкой: верх не пересохнет`,n.dome,e=>{n.dome=e}),Wp(`Место`),nm(e,n.spot,e=>{n.spot=e,i()}),Gp(Jp(`Посеять`,!n.spot||Zp(n.parts)<.01,()=>{n.spot&&e.sow(n.species,n.count,n.depth,n.potID,n.parts,n.dome,n.color,n.spot)},`aqi.low`)))},a=$(`div.note`),o=()=>{let t=`${n.depth.toFixed(1).replace(`.`,`,`)} см`,r=e.species(n.species)?.propagation.seed?.optimalDepthCm;return e.difficulty!==`beginner`||r===void 0?t:n.depth>r*2.5?`${t} — глубоко: росток может не пробиться.`:n.depth<.2?`${t} — на поверхности: семена быстро пересыхают.`:`${t} — хорошо для этих семян.`};return a.textContent=o(),i(),r}plantCutting(e){let t=this.store,n=t.plant(e),r=n?t.species(n.speciesID):void 0,i={potID:`ceramic_12`,color:0,parts:{...r?t.preset(r.soil.recommendedMixID)?.parts??{}:{}}},a=$(`div.stack`),o=``;if(n){let e=t.totalWaterRootCm(n);o=e<3?`Корней почти нет — в грунте черенок может не прижиться.`:`Корни ${n.waterRoots.length} шт., общая длина около ${Math.round(e)} см.`}let s=()=>a.replaceChildren(Up(`Посадка черенка`,o),Wp(`Горшок`),em(t,i.potID,i.color,(e,t)=>{i.potID=e,i.color=t,s()}),Wp(`Грунт`),tm(t,i.parts,()=>s()),Gp(Jp(`Посадить`,Zp(i.parts)<.01,()=>t.plantCutting(e,i.potID,i.parts,i.color),`arrow.down.to.line`)));return s(),a}move(e){let t=this.store,n=t.container(e)?.spot??null,r=$(`div.stack`),i=()=>r.replaceChildren(Up(`Переставить`,`Свет на месте — прогноз на ближайшую неделю`),nm(t,n,e=>{n=e,i()},!0,e),Gp(Jp(`Переставить`,!n,()=>{n&&t.move(e,n)})));return i(),r}details(e){let t=this.store,n=t.plantsIn(e),r=n[0],i=r?t.species(r.speciesID):void 0;if(!r||!i)return $(`div.stack`,null,Up(`Посев`,`Семена ещё не взошли`),$(`div.body`,null,`Держите верхний слой влажным, но не мокрым. Тепличка помогает.`));let a=t.container(e),o=[Up(i.nameRu,i.latinName),$(`div.row`,{style:`flex-wrap:wrap`},xp(`Дневник`,()=>t.openSheet({kind:`diary`,id:r.id}),`chart.line`),xp(`Диагностика`,()=>t.openSheet({kind:`diagnose`,id:r.id}),`flask`),xp(`О виде`,()=>t.openSheet({kind:`encyclopedia`,page:`species:`+i.id}),`book.closed`)),$(`div.body`,null,i.summary),Wp(n.length>1?`Имена`:`Имя`)];for(let e of n){let n=$(`input.field`,{placeholder:`Дайте имя`,value:e.name,maxlength:`40`});n.addEventListener(`change`,()=>t.rename(e.id,n.value.trim())),n.addEventListener(`keydown`,e=>{e.key===`Enter`&&n.blur()}),o.push(n)}let s=t.potIDOf(a)?t.pot(t.potIDOf(a)):void 0;if(s&&s.colors.length>1&&o.push(Wp(`Горшочек`),$(`div.row`,null,s.colors.map((n,r)=>$(`button.swatch`,{class:a.colorIndex===r?`on`:``,"aria-label":`Цвет ${r+1}`,onclick:()=>{t.setPotColor(e,r),this.current=null,this.render()}},$(`i`,{style:`background:${Qp(n)}`}))))),o.push(Wp(`Про вид`),Kp(`Родина`,i.origin),Kp(`Кошкам`,rp.toxicity(i.toxicity.cats)),Kp(`Собакам`,rp.toxicity(i.toxicity.dogs)),Kp(`Людям`,rp.toxicity(i.toxicity.humans))),i.toxicity.cats!==`none`&&o.push($(`div.note`,null,i.toxicity.note)),t.difficulty!==`botanist`)o.push(Wp(`Советы`),...i.careTips.map(e=>$(`div.small`,{style:`font-size:14px`},`· `+e)));else{let e=t.vitals(r.id);e&&o.push(Wp(`Показатели`),Kp(`Свет сейчас`,`${Math.round(e.ppfdNow)} мкмоль/м²·с`),Kp(`Свет за неделю`,`${(e=>e.toFixed(1).replace(`.`,`,`))(e.dliAverage)} моль/м²·сут`),Kp(`Воздух`,`${Math.round(e.temperature)} °C, ${Math.round(e.humidity*100)}%`),Kp(`Листья`,`${e.leafCount}, ${Math.round(e.leafAreaCm2)} см²`),Kp(`Стебель`,`${Math.round(e.stemLengthCm)} см`))}o.push(Wp(`История ухода`));let c=n.flatMap(e=>e.careLog).sort((e,t)=>t.hour-e.hour).slice(0,12);c.length||o.push($(`div.note`,null,`Пока пусто.`));for(let e of c){let n=e.amount>1&&(e.kind===`watered`||e.kind===`wateredSaucer`)&&t.difficulty===`botanist`?`, ${Math.round(e.amount)} мл`:``;o.push($(`div.row`,null,$(`span.small.soft`,{style:`width:64px`},`день ${Math.floor(e.hour/24)+1}`),$(`span`,{style:`font-size:14px`},rp.careKind(e.kind)+n)))}let l=n.filter(e=>e.stage===`seedling`);if(l.length>1){o.push(Wp(`Проростки`),$(`div.note`,null,`Слабые всходы мешают сильным. Можно прорядить.`));for(let e of l)o.push($(`div.row`,null,$(`span.grow`,{style:`font-size:14px`},`Проросток: ${t.leafCount(e)} листа`),xp(`Убрать`,()=>{t.thin(e.id),this.current=null,this.render()})))}let u=n.find(e=>e.dead);return u&&o.push(xp(`Отправить в компост`,()=>{t.closeSheet(),t.askCompost(u.id)},`arrow.3.trianglepath`)),$(`div.stack`,null,o)}settings(){let e=this.store,t=$(`div.stack`),n=()=>t.replaceChildren(Up(`Настройки`,`Окно смотрит на ${rp.window(e.world.settings.windowAzimuth)}`),Wp(`Время`),qp(e.timeMode===`cozy`,()=>{e.setTimeMode(`cozy`),n()},$(`span`,null,`Уютный: день за 10 минут`)),qp(e.timeMode===`realTime`,()=>{e.setTimeMode(`realTime`),n()},$(`span`,null,`Реальное время`)),$(`div.note`,null,e.timeMode===`cozy`?`Пока игра закрыта, время стоит.`:`Растения живут и без вас. При входе — короткая сводка.`),Wp(`Сложность`),$p(e.difficulty,t=>{e.setDifficulty(t),n()}),Sp(`Растения не погибают`,e.world.settings.plantsCannotDie,t=>e.setCannotDie(t)),Wp(`Ощущения`),Sp(`Вибрация`,e.hapticsOn,t=>e.setHaptics(t)),Sp(`Звук`,e.soundOn,t=>e.setSound(t)),Wp(`Игра`),$(`div.row`,{style:`flex-wrap:wrap`},xp(`Энциклопедия`,()=>e.openSheet({kind:`encyclopedia`,page:null}),`book.closed`),xp(`Начать заново`,()=>e.askReset(),`arrow.counterclockwise`)),$(`div.note`,{style:`padding-top:8px`},`Живой подоконник · веб-версия, этап 2: питание, пересадка, обрезка, диагностика. Все растения, текстуры и звуки создаются программой, без чужих ассетов.`));return n(),t}newGame(){let e=this.store,t={window:90,difficulty:`beginner`,cannotDie:!1},n=$(`div.stack`),r=(e,n,r)=>$(`button.option`,{class:t.window===n?`on`:``,style:`flex-direction:column;align-items:flex-start;min-height:76px;gap:2px`,onclick:()=>{t.window=n,a()}},$(`span`,{style:`font-weight:600;font-size:16px`},e),$(`span.small.soft`,{style:`font-size:12px`},r)),i=e=>e===`beginner`?`Подсказки и мягкие пояснения.`:e===`amateur`?`Без подсказок, показатели словами.`:`Точные числа: миллилитры, проценты, свет в моль/м²·сут.`,a=()=>n.replaceChildren(Up(`Живой подоконник`,`Комната, окно, кот и три растения`),$(`div.body`,null,`На столе — бабушкин эпипремнум, на подоконнике — эхеверия, в ящике — пакет семян базилика. Растения живут по-настоящему: им важны свет, вода и воздух.`),Wp(`Куда смотрит окно`),$(`div.grid2`,null,r(`Север`,0,`мягкий свет без солнца`),r(`Восток`,90,`утреннее солнце`),r(`Юг`,180,`много солнца`),r(`Запад`,270,`вечернее солнце`)),Wp(`Сложность`),$p(t.difficulty,e=>{t.difficulty=e,a()}),$(`div.note`,null,i(t.difficulty)),Sp(`Растения не погибают`,t.cannotDie,e=>{t.cannotDie=e}),Gp(xp(`Начать`,()=>e.startNewGame(t.window,t.difficulty,t.cannotDie),`leaf`,!0)));return a(),n}away(e,t){let n=this.store,r=Math.floor(e/24),i=e%24;return $(`div.stack`,null,Up(`Пока вас не было`,r>0?`Прошло ${r} сут. ${i} ч`:`Прошло ${i} ч`),t.length?t.map(e=>$(`div.body`,null,`· `+e)):$(`div.body`,null,`Всё спокойно. Растения ждут.`),Gp(xp(`К растениям`,()=>n.closeSheet(),void 0,!0)))}syncBack(){let e=this.store;e.confirm?Ff(()=>e.closeConfirm()):e.sheet&&e.sheet.kind!==`newGame`?Ff(()=>e.closeSheet()):e.inspected?Ff(()=>e.closeInspection()):e.focused===null?Ff(null):Ff(()=>e.unfocus())}};function Up(e,t){return $(`div`,null,$(`div.title.big`,null,e),t?$(`div.note`,{style:`font-size:14px`},t):null)}function Wp(e){return $(`div.section`,null,e)}function Gp(e){return $(`div`,{style:`display:flex;justify-content:center;padding-top:4px`},e)}function Kp(e,t){return $(`div.info`,null,$(`span.k`,null,e),$(`span`,null,t))}function qp(e,t,...n){return $(`button.option`,{class:e?`on`:``,onclick:()=>{Rf.tap(),t()}},...n)}function Jp(e,t,n,r){let i=xp(e,n,r,!0);return i.disabled=t,i}function Yp(e,t,n){return $(`div.stepper`,null,$(`span.grow.body`,null,e),$(`button`,{"aria-label":`Меньше`,onclick:t},`−`),$(`button`,{"aria-label":`Больше`,onclick:n},`+`))}function Xp(e,t,n,r,i){let a=$(`input`,{type:`range`,min:String(t),max:String(n),step:String(r),value:String(e)});return a.addEventListener(`input`,()=>i(Number(a.value))),a}function Zp(e){return Object.values(e).reduce((e,t)=>e+t,0)}function Qp(e){return`rgb(${Math.round(e.r*255)} ${Math.round(e.g*255)} ${Math.round(e.b*255)})`}function $p(e,t){return $(`div.seg`,null,[[`beginner`,`Новичок`],[`amateur`,`Любитель`],[`botanist`,`Ботаник`]].map(([n,r])=>$(`button`,{class:e===n?`on`:``,onclick:()=>t(n)},r)))}function em(e,t,n,r){let i=e.pot(t);return $(`div`,{style:`display:flex;flex-direction:column;gap:8px`},$(`div.hscroll`,null,e.potOrder().map(n=>{let i=e.pot(n);return $(`button.option`,{class:t===n?`on`:``,style:`flex-direction:column;align-items:flex-start;gap:2px;width:auto;min-height:54px`,onclick:()=>r(n,0)},$(`span`,{style:`font-weight:600;font-size:14px`},i.nameRu),$(`span`,{style:`font-size:12px;color:${i.hasDrainage?`var(--ink-soft)`:`var(--terracotta)`}`},`${i.volumeL.toFixed(1).replace(`.`,`,`)} л · ${i.hasDrainage?`с дренажом`:`без отверстия`}`))})),i&&i.colors.length>1?$(`div.row`,null,i.colors.map((e,i)=>$(`button.swatch`,{class:n===i?`on`:``,"aria-label":`Цвет ${i+1}`,onclick:()=>r(t,i)},$(`i`,{style:`background:${Qp(e)}`})))):null)}function tm(e,t,n){let r=$(`div`,{style:`display:flex;flex-direction:column;gap:8px`}),i=!1,a=$(`div`,{style:`display:flex;flex-direction:column;gap:6px`}),o=()=>{if(Zp(t)<=.01){a.replaceChildren($(`div.note.warn`,null,`Добавьте хотя бы один компонент.`));return}let n=e.soilProperties(t),r=n.porosity-n.fieldCapacity,i=(e,t)=>$(`div.meter`,null,$(`div`,{style:`font-size:11px;color:var(--ink-soft)`},e),$(`div.track`,null,$(`div.fill`,{style:`width:${Math.max(5,Math.min(100,t*100))}%`}))),o=r<.15?`Плотная, долго остаётся мокрой — опасно без дренажа.`:n.fieldCapacity<.3?`Лёгкая и быстро сохнущая — для суккулентов.`:n.ph<5.2?`Кислая: торф или сфагнум без раскислителя.`:`Рыхлая, держит воду и пропускает воздух.`;a.replaceChildren($(`div.row`,{style:`gap:14px;align-items:flex-end`},i(`Держит воду`,n.fieldCapacity/.7),i(`Воздух`,r/.5),$(`div`,null,$(`div`,{style:`font-size:11px;color:var(--ink-soft)`},`pH`),$(`div`,{style:`font-weight:600`},n.ph.toFixed(1).replace(`.`,`,`)))),$(`div.note`,null,o))},s=(e,t)=>{let n=new Set([...Object.keys(e),...Object.keys(t)]);for(let r of n)if(Math.abs((e[r]??0)-(t[r]??0))>1e-9)return!1;return!0},c=()=>{r.replaceChildren($(`div.hscroll`,null,e.mixPresets().map(e=>$(`button.pill`,{style:s(t,e.parts)?`background:rgb(110 138 92 / .3)`:``,onclick:()=>{for(let e of Object.keys(t))delete t[e];Object.assign(t,e.parts),i=!1,n()}},e.nameRu)),$(`button.pill`,{style:i?`background:rgb(110 138 92 / .3)`:``,onclick:()=>{i=!i,c()}},yp(`slider.horizontal.3`,18),`Своя смесь`)),...i?e.componentOrder().map(n=>{let r=e.soilComponent(n),i=$(`input`,{type:`range`,min:`0`,max:`1`,step:`0.01`,value:String(t[n]??0)});return i.addEventListener(`input`,()=>{t[n]=Number(i.value),o()}),$(`div.row`,null,$(`i`,{style:`width:14px;height:14px;border-radius:50%;flex:none;background:${Qp(r.color)}`}),$(`span`,{style:`font-size:14px;width:110px;flex:none`},r.nameRu),i)}):[],a),o()};return c(),r}function nm(e,t,n,r=!1,i){return $(`div`,{style:`display:flex;flex-direction:column;gap:6px`},e.allSpots().map(a=>{let o=e.containerAt(a);return o&&o.id!==i&&!r?null:qp(t===a,()=>n(a),$(`div.grow`,null,$(`div`,{style:`font-weight:600`},e.spotTitle(a)),$(`div`,{style:`font-size:12px;color:var(--ink-soft)`},e.lightLabel(a)+(e.spotCatReachable(a)?` · кот достаёт`:` · коту не достать`))),o&&o.id!==i?$(`span`,{style:`font-size:12px;color:var(--terracotta)`},`поменять местами`):null,t===a?$(`span`,{style:`color:var(--sage);display:flex`},yp(`checkmark.circle.fill`,22)):null)}))}var rm=class{ctx;stroke=[];active=!1;canvas;store;constructor(e,t){this.canvas=e,this.store=t,this.ctx=e.getContext(`2d`),e.addEventListener(`pointerdown`,t=>{try{e.setPointerCapture(t.pointerId)}catch{}this.stroke=[{x:t.clientX,y:t.clientY}]}),e.addEventListener(`pointermove`,e=>{this.stroke.length&&this.stroke.push({x:e.clientX,y:e.clientY})}),e.addEventListener(`pointerup`,()=>{this.stroke.length>1&&this.finish(this.segments()),this.stroke=[]}),e.addEventListener(`pointercancel`,()=>{this.stroke=[]})}frame(){let e=this.store,t=e.tool.kind===`cut`&&e.focused!==null;if(t!==this.active&&(this.active=t,this.canvas.hidden=!t,this.stroke=[]),!t)return;let n=Math.min(2,window.devicePixelRatio||1),r=window.innerWidth,i=window.innerHeight;(this.canvas.width!==Math.round(r*n)||this.canvas.height!==Math.round(i*n))&&(this.canvas.width=Math.round(r*n),this.canvas.height=Math.round(i*n));let a=this.ctx;a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,r,i);for(let e of this.segments()){if(e.leafIndex!==null)continue;let t={x:e.a.x+(e.b.x-e.a.x)*.8,y:e.a.y+(e.b.y-e.a.y)*.8};a.beginPath(),a.arc(t.x,t.y,5,0,Math.PI*2),a.fillStyle=`rgba(255,255,255,0.85)`,a.fill(),a.lineWidth=1.5,a.strokeStyle=`rgb(191,112,79)`,a.stroke()}if(this.stroke.length>1){a.beginPath(),a.moveTo(this.stroke[0].x,this.stroke[0].y);for(let e of this.stroke.slice(1))a.lineTo(e.x,e.y);a.setLineDash([8,6]),a.lineCap=`round`,a.lineWidth=3,a.strokeStyle=`#fff`,a.stroke(),a.setLineDash([])}}segments(){let e=this.store,t=e.focused;if(t===null)return[];let n=[];for(let r of e.plantsIn(t)){if(r.cutting||!r.nodes.length)continue;let i=e.scene.nodePoints(r.id).map(e=>e.world);if(i.length===r.nodes.length){for(let a=1;a<i.length;a++){if(e.scene.isHiddenBehindPot(i[a],t))continue;let o=e.scene.project(i[a-1]),s=e.scene.project(i[a]);o&&s&&n.push({plant:r.id,node:a,leafIndex:null,a:o,b:s,lengthCm:r.nodes[a].internodeCm})}r.nodes.forEach((a,o)=>{a.leaves.forEach((a,s)=>{if(a.dried||e.scene.isHiddenBehindPot(i[o],t))return;let c=e.scene.leafWorld(r.id,a.id),l=e.scene.project(i[o]),u=c?e.scene.project(c):null;l&&u&&n.push({plant:r.id,node:o,leafIndex:s,a:l,b:u,lengthCm:0})})})}}return n}finish(e){let t=this.stroke,n=null;for(let r=1;r<t.length;r++)for(let i of e){let e=im(t[r-1],t[r],i.a,i.b);if(e===null)continue;let a=i.leafIndex===null?0:1;(!n||a<(n.seg.leafIndex===null?0:1))&&(n={seg:i,t:e})}if(!n){this.store.toast(`Линия не пересекла стебель. Проведите поперёк него.`,`scissors`,`miss`);return}let{seg:r,t:i}=n;r.leafIndex===null?this.store.cut(r.plant,{kind:`stem`,nodeIndex:r.node,stubCm:Math.max(.1,(1-i)*r.lengthCm)}):this.store.cut(r.plant,{kind:`leafOnly`,nodeIndex:r.node,leafIndex:r.leafIndex})}};function im(e,t,n,r){let i={x:t.x-e.x,y:t.y-e.y},a={x:r.x-n.x,y:r.y-n.y},o=i.x*a.y-i.y*a.x;if(Math.abs(o)<1e-6)return null;let s={x:n.x-e.x,y:n.y-e.y},c=(s.x*i.y-s.y*i.x)/o,l=(s.x*a.y-s.y*a.x)/o;return l<0||l>1||c<0||c>1?null:c}var am=`1797417864204`;async function om(e){try{let t=await fetch(`./version.json?t=${Date.now()}`,{cache:`no-store`});if(!t.ok)return;let{build:n}=await t.json();if(!n||n===am)return;let r=new URL(location.href);if(r.searchParams.get(`v`)===n)return;await e(),r.searchParams.set(`v`,n),location.replace(r.toString())}catch{}}var sm=document.getElementById(`scene`),cm=new Fd(sm),lm=new hp(cm),um=new bp(document.getElementById(`hud`),lm),dm=new Hp(document.getElementById(`sheet-layer`),lm),fm=new rm(document.getElementById(`cut`),lm),pm=!0;lm.onChange(()=>{pm=!0});function mm(){cm.resize(window.innerWidth,window.innerHeight,Math.min(2,window.devicePixelRatio||1))}window.addEventListener(`resize`,mm),mm(),Nf(()=>{lm.stopPour(),lm.save()}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(lm.stopPour(),lm.save(),zf.suspend()):zf.start()}),window.addEventListener(`pagehide`,()=>lm.save()),window.addEventListener(`pointerdown`,()=>{zf.start()},{once:!1,passive:!0});var hm=new Map,gm=null,_m=null;function vm(){let[e,t]=[...hm.values()];return Math.hypot(e.x-t.x,e.y-t.y)}sm.addEventListener(`pointerdown`,e=>{try{sm.setPointerCapture(e.pointerId)}catch{}hm.set(e.pointerId,{x:e.clientX,y:e.clientY}),hm.size===1?gm={x0:e.clientX,y0:e.clientY,yaw:cm.userYaw,pitch:cm.userPitch,moved:!1}:hm.size===2&&(_m={d0:vm(),zoom:cm.userZoom},gm&&(gm.moved=!0))}),sm.addEventListener(`pointermove`,e=>{if(!hm.has(e.pointerId))return;if(hm.set(e.pointerId,{x:e.clientX,y:e.clientY}),_m&&hm.size>=2){cm.userZoom=Math.max(.6,Math.min(2.5,_m.zoom*(vm()/Math.max(1,_m.d0))));return}if(!gm)return;let t=e.clientX-gm.x0,n=e.clientY-gm.y0;!gm.moved&&Math.hypot(t,n)<10||(gm.moved=!0,lm.tool.kind!==`cut`&&lm.tool.kind!==`water`&&(cm.userYaw=gm.yaw-t*.012,lm.focused!==null&&(cm.userPitch=gm.pitch+n*.004)))});function ym(e){if(!hm.has(e.pointerId)||(hm.delete(e.pointerId),hm.size<2&&(_m=null),hm.size>0||!gm))return;let t=gm;gm=null;let n=e.clientX-t.x0;if(!t.moved){let t=e.clientX/window.innerWidth*2-1,n=-(e.clientY/window.innerHeight)*2+1;lm.handleTap(cm.pick(t,n))}else if(lm.tool.kind!==`cut`&&lm.tool.kind!==`water`&&lm.focused===null){let e=[`sill`,`table`,`shelf`],t=e.indexOf(lm.view);n<-70&&t+1<e.length?lm.setView(e[t+1]):n>70&&t>0?lm.setView(e[t-1]):cm.userYaw=0}}sm.addEventListener(`pointerup`,ym),sm.addEventListener(`pointercancel`,ym);var bm=performance.now();function xm(e){let t=(e-bm)/1e3;bm=e,lm.tick(t),um.frame(),fm.frame(),pm&&(pm=!1,um.render(),dm.render(),dm.syncBack()),requestAnimationFrame(xm)}om(()=>{}),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`visible`&&om(()=>lm.save())}),lm.load().then(()=>{document.getElementById(`loading`)?.classList.add(`gone`),requestAnimationFrame(e=>{bm=e,xm(e)})});